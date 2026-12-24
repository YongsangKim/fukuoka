import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

async function callGemini(key: string, model: string, prompt: string, useSearch: boolean, disableThinking: boolean) {
  const m = model.startsWith("models/") ? model : `models/${model}`;
  const url = `https://generativelanguage.googleapis.com/v1beta/${m}:generateContent?key=${encodeURIComponent(key)}`;
  const generationConfig: Record<string, unknown> = { temperature: 0.3, maxOutputTokens: 2048 };
  if (disableThinking) generationConfig.thinkingConfig = { thinkingBudget: 0 };
  const body: Record<string, unknown> = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig,
  };
  if (useSearch) body.tools = [{ google_search: {} }];
  return await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function discoverFlashModels(key: string): Promise<string[]> {
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
    if (!r.ok) return [];
    const d = await r.json();
    const list = (d.models || [])
      .filter((m: { supportedGenerationMethods?: string[]; name?: string }) =>
        Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent")
      )
      .map((m: { name: string }) => m.name.replace(/^models\//, ""));
    const flash = list.filter((n: string) => /flash/i.test(n) && !/thinking|image|audio|tts|exp|vision/i.test(n));
    return [...flash.reverse(), ...list.filter((n: string) => !flash.includes(n))].slice(0, 8);
  } catch {
    return [];
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const auth = req.headers.get("authorization") || "";
  const apikey = req.headers.get("apikey") || Deno.env.get("SUPABASE_ANON_KEY") || "";
  const sbUrl = Deno.env.get("SUPABASE_URL") || "";

  if (!auth.startsWith("Bearer ")) return json({ error: "로그인이 필요해요" }, 401);

  const admRes = await fetch(`${sbUrl}/rest/v1/fk_admins?select=email`, {
    headers: { apikey, Authorization: auth },
  });
  if (!admRes.ok) return json({ error: "관리자 인증 확인 실패" }, 401);
  const admins = await admRes.json();
  if (!Array.isArray(admins) || admins.length === 0) {
    return json({ error: "관리자 권한이 없어요" }, 403);
  }

  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) {
    return json({ error: "GEMINI_API_KEY 시크릿이 아직 등록되지 않았어요" }, 503);
  }

  let body: { title?: string; address?: string; city?: string; country?: string } = {};
  try {
    body = await req.json();
  } catch {
    return json({ error: "잘못된 요청이에요" }, 400);
  }
  const title = String(body.title || "").trim();
  const address = String(body.address || "").trim();
  const where = [body.country, body.city].map((x) => String(x || "").trim().slice(0, 40)).filter(Boolean).join(" ");
  if (!title) return json({ error: "장소 이름을 먼저 입력해 주세요" }, 400);

  const prompt = [
    `${where ? where + " " : ""}여행 일정 카드에 넣을 짧은 안내 문구를 작성해 줘.`,
    `장소: ${title}` + (address ? ` (주소 참고: ${address})` : ""),
    `형식: 한 줄의 자연스러운 한국어 문단으로 "·" 구분자를 써서 아래 순서대로 정리:`,
    `영업시간 · 위치/좌석·금연 여부 · 추천 메뉴/포인트 · 결제(카드/현금) 또는 이용 팁`,
    `규칙:`,
    `- 120~180자 정도로 문장이 중간에 끊기지 않게 완성된 문장으로 작성`,
    `- 마크다운(**, #, 줄바꿈 목록) 금지, 순수 텍스트만 출력`,
    `- 확인되지 않은 정보는 절대 지어내지 말고 생략하거나 "현장 확인"으로 적기`,
  ].join("\n");

  const discovered = await discoverFlashModels(key);
  const base = ["gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-2.0-flash-lite", "gemini-2.0-flash", "gemini-flash-latest"];
  const models = [...new Set([...base, ...discovered])].slice(0, 7);

  let gRes: Response | null = null;
  let lastErr = "";

  for (const model of models) {
    let r = await callGemini(key, model, prompt, true, true);
    if (!r.ok && r.status === 400) r = await callGemini(key, model, prompt, true, false);
    if (!r.ok && (r.status === 400 || r.status === 429)) r = await callGemini(key, model, prompt, false, true);
    if (!r.ok && r.status === 400) r = await callGemini(key, model, prompt, false, false);
    if (r.ok) {
      gRes = r;
      break;
    }
    lastErr = `${model}:${r.status} ${(await r.text()).slice(0, 160)}`;
    if (r.status === 401 || r.status === 403) {
      gRes = r;
      break;
    }
  }

  if (!gRes || !gRes.ok) {
    return json({ error: "Gemini API 오류: " + lastErr }, 502);
  }

  const gData = await gRes.json();
  const parts = gData?.candidates?.[0]?.content?.parts || [];
  const tip = parts
    .filter((p: { thought?: boolean; text?: string }) => !p.thought && p.text)
    .map((p: { text?: string }) => p.text || "")
    .join("")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!tip) return json({ error: "AI 응답이 비어 있어요" }, 502);

  return json({ tip });
});
