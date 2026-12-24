// 여행 사진: 멤버가 올린 사진을 관리자의 구글 드라이브(drive.file 권한)에 저장하고 보여 준다.
// 필요한 비밀 값: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const SCOPE = "https://www.googleapis.com/auth/drive.file";
const FILES = "https://www.googleapis.com/drive/v3/files";
const MAX = 30 * 1024 * 1024;
const TYPES = /^image\/(jpeg|png|webp|gif|heic|heif)$/;
const env = (k: string) => Deno.env.get(k) || "";

class Fail extends Error {
  status: number;
  constructor(status: number, msg: string) {
    super(msg);
    this.status = status;
  }
}
function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });
}

// 서버 권한으로 표를 읽고 쓴다. 부르기 전에 반드시 멤버 확인을 마친다.
async function db(path: string, method = "GET", body?: unknown, prefer = "return=representation") {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  const r = await fetch(`${env("SUPABASE_URL")}/rest/v1/${path}`, {
    method,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: prefer },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!r.ok) {
    console.error("db", method, path.split("?")[0], r.status, (await r.text()).slice(0, 200));
    throw new Fail(500, "서버에 저장하지 못했어요");
  }
  const t = await r.text();
  return t ? JSON.parse(t) : [];
}

async function caller(req: Request) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) throw new Fail(401, "로그인이 필요해요");
  const headers = { apikey: env("SUPABASE_ANON_KEY"), Authorization: auth, "Content-Type": "application/json" };
  const ask = async (name: string) => {
    const r = await fetch(`${env("SUPABASE_URL")}/rest/v1/rpc/${name}`, { method: "POST", headers, body: "{}" });
    return r.ok && (await r.json()) === true;
  };
  const u = await fetch(`${env("SUPABASE_URL")}/auth/v1/user`, { headers });
  if (!u.ok) throw new Fail(401, "로그인이 필요해요");
  const uid = String((await u.json()).id || "");
  if (!uid || !(await ask("fk_is_member"))) throw new Fail(403, "여행 멤버만 쓸 수 있어요");
  return { uid, isAdmin: () => ask("fk_is_admin") };
}

let cached = { refresh: "", token: "", until: 0 };
async function google(): Promise<string> {
  const row = (await db("fk_drive?select=refresh_token&id=eq.1"))[0];
  if (!row) throw new Fail(503, "구글 드라이브가 아직 연결되지 않았어요");
  if (cached.refresh === row.refresh_token && Date.now() < cached.until) return cached.token;
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: env("GOOGLE_CLIENT_ID"),
      client_secret: env("GOOGLE_CLIENT_SECRET"),
      grant_type: "refresh_token",
      refresh_token: row.refresh_token,
    }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) {
    console.error("google token", r.status, d.error);
    throw new Fail(503, d.error === "invalid_grant" ? "구글 연결이 끊겼어요. 관리자가 다시 연결해 주세요" : "구글에 연결하지 못했어요. 잠시 뒤 다시 해 주세요");
  }
  cached = { refresh: row.refresh_token, token: d.access_token, until: Date.now() + (Number(d.expires_in || 3600) - 120) * 1000 };
  return cached.token;
}
function drive(token: string, url: string, init: RequestInit = {}) {
  return fetch(url, { ...init, headers: { ...(init.headers as Record<string, string> || {}), Authorization: `Bearer ${token}` } });
}
async function driveFail(r: Response): Promise<never> {
  const t = await r.text();
  console.error("drive", r.status, t.slice(0, 300));
  throw new Fail(502, /storageQuotaExceeded/.test(t) ? "구글 드라이브 용량이 가득 찼어요" : "구글 드라이브가 응답하지 않아요. 잠시 뒤 다시 해 주세요");
}

const JSON_TYPE = { "Content-Type": "application/json; charset=UTF-8" };
function trash(token: string, id: string) {
  return drive(token, `${FILES}/${encodeURIComponent(id)}`, { method: "PATCH", headers: JSON_TYPE, body: JSON.stringify({ trashed: true }) });
}
async function folderFor(token: string, trip: { id: string; title: string }): Promise<string> {
  const q = `fk_drive_folder?trip_id=eq.${encodeURIComponent(trip.id)}`;
  const row = (await db(`${q}&select=folder_id`))[0];
  if (row) {
    const r = await drive(token, `${FILES}/${encodeURIComponent(row.folder_id)}?fields=trashed`);
    if (r.ok && !(await r.json()).trashed) return row.folder_id;
    if (!r.ok && r.status !== 404) await driveFail(r);
    await db(`${q}&folder_id=eq.${encodeURIComponent(row.folder_id)}`, "DELETE");
  }
  const r = await drive(token, `${FILES}?fields=id`, {
    method: "POST",
    headers: JSON_TYPE,
    body: JSON.stringify({ name: trip.title || "여행 사진", mimeType: "application/vnd.google-apps.folder" }),
  });
  if (!r.ok) await driveFail(r);
  const id = (await r.json()).id;
  // 두 사람이 동시에 첫 사진을 올리면 먼저 저장된 폴더를 같이 쓴다
  await db("fk_drive_folder?on_conflict=trip_id", "POST", { trip_id: trip.id, folder_id: id }, "resolution=ignore-duplicates,return=minimal");
  const now = (await db(`${q}&select=folder_id`))[0].folder_id;
  if (now !== id) await trash(token, id);
  return now;
}

async function upload(req: Request, u: URL, uid: string) {
  const p = (k: string, n: number) => (u.searchParams.get(k) || "").trim().slice(0, n);
  const id = p("id", 40), day = p("day", 10), mime = (req.headers.get("content-type") || "").split(";")[0].toLowerCase();
  if (!/^[a-z0-9]{8,40}$/.test(id) || (day && !/^\d{4}-\d\d-\d\d$/.test(day))) throw new Fail(400, "잘못된 요청이에요");
  if (!TYPES.test(mime)) throw new Fail(415, "사진 파일만 올릴 수 있어요");
  if (Number(req.headers.get("content-length") || 0) > MAX) throw new Fail(413, "한 장에 30MB까지 올릴 수 있어요");
  const old = (await db(`fk_photo?select=*&id=eq.${id}`))[0];
  if (old) return json({ photo: old });
  const trip = (await db(`fk_trips?select=id,title&id=eq.${encodeURIComponent(p("trip", 80))}`))[0];
  if (!trip) throw new Fail(404, "여행을 찾지 못했어요");
  const bytes = await req.arrayBuffer();
  if (!bytes.byteLength) throw new Fail(400, "빈 파일이에요");
  if (bytes.byteLength > MAX) throw new Fail(413, "한 장에 30MB까지 올릴 수 있어요");

  const token = await google(), folder = await folderFor(token, trip), name = p("name", 120) || "사진";
  const start = await drive(token, "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id", {
    method: "POST",
    headers: { ...JSON_TYPE, "X-Upload-Content-Type": mime, "X-Upload-Content-Length": String(bytes.byteLength) },
    body: JSON.stringify({ name, mimeType: mime, parents: [folder] }),
  });
  const to = start.headers.get("location");
  if (!start.ok || !to) await driveFail(start);
  const done = await drive(token, to!, { method: "PUT", headers: { "Content-Type": mime }, body: bytes });
  if (!done.ok) await driveFail(done);
  const file = (await done.json()).id;
  try {
    const rows = await db("fk_photo", "POST", {
      id, trip_id: trip.id, file_id: file, name, mime, day: day || null, taken: p("taken", 19), by_name: p("by", 30), uid,
    });
    return json({ photo: rows[0] });
  } catch (e) {
    await trash(token, file);
    throw e;
  }
}

async function photoRow(id: string) {
  const row = /^[a-z0-9]{8,40}$/.test(id) ? (await db(`fk_photo?select=*&id=eq.${id}`))[0] : null;
  if (!row) throw new Fail(404, "사진을 찾지 못했어요");
  return row;
}
async function show(u: URL) {
  const row = await photoRow(u.searchParams.get("id") || ""), size = u.searchParams.get("s"), token = await google();
  const at = `${FILES}/${encodeURIComponent(row.file_id)}`;
  let r: Response | null = null;
  if (size !== "full") {
    const m = await drive(token, `${at}?fields=thumbnailLink,trashed`);
    if (m.status === 404) throw new Fail(404, "드라이브에서 지워진 사진이에요");
    if (!m.ok) await driveFail(m);
    const d = await m.json();
    if (d.trashed) throw new Fail(404, "드라이브에서 지워진 사진이에요");
    if (d.thumbnailLink) {
      r = await drive(token, String(d.thumbnailLink).replace(/=s\d+[^=/]*$/, size === "lg" ? "=s1600" : "=s400"));
      if (!r.ok) r = null;
    }
    if (!r && /hei[cf]$/.test(row.mime)) throw new Fail(425, "구글이 미리보기를 만드는 중이에요");
  }
  if (!r) r = await drive(token, `${at}?alt=media`);
  if (r.status === 404) throw new Fail(404, "드라이브에서 지워진 사진이에요");
  if (!r.ok) await driveFail(r);
  const type = r.headers.get("content-type") || "";
  return new Response(r.body, {
    headers: { ...CORS, "Content-Type": type.startsWith("image/") ? type : row.mime, "Cache-Control": "private, max-age=3600", "X-Content-Type-Options": "nosniff" },
  });
}

async function connect(b: Record<string, string>) {
  if (!env("GOOGLE_CLIENT_ID") || !env("GOOGLE_CLIENT_SECRET")) throw new Fail(503, "Supabase 비밀 값에 구글 키가 아직 없어요");
  if (b.a === "auth") {
    const q = new URLSearchParams({
      client_id: env("GOOGLE_CLIENT_ID"), redirect_uri: String(b.redirect), response_type: "code", scope: SCOPE,
      access_type: "offline", prompt: "consent", state: String(b.state),
    });
    return json({ url: `https://accounts.google.com/o/oauth2/v2/auth?${q}` });
  }
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: env("GOOGLE_CLIENT_ID"), client_secret: env("GOOGLE_CLIENT_SECRET"),
      grant_type: "authorization_code", code: String(b.code), redirect_uri: String(b.redirect),
    }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    console.error("google code", r.status, d.error);
    throw new Fail(502, `구글 연결에 실패했어요 (${String(d.error || r.status)})`);
  }
  if (!String(d.scope || "").split(" ").includes(SCOPE)) throw new Fail(400, "구글 화면에서 드라이브 사용을 허용해 주세요");
  if (!d.refresh_token) throw new Fail(502, "구글이 연결 정보를 주지 않았어요. 다시 연결해 주세요");
  await db("fk_drive?on_conflict=id", "POST", { id: 1, refresh_token: d.refresh_token, updated_at: new Date().toISOString() }, "resolution=merge-duplicates,return=minimal");
  return json({ ok: true });
}

export async function handle(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const u = new URL(req.url), me = await caller(req);
    if (req.method === "GET") return await show(u);
    if (req.method !== "POST") throw new Fail(405, "Method not allowed");
    if (u.searchParams.get("a") === "up") return await upload(req, u, me.uid);
    const b = await req.json().catch(() => ({}));
    if (b.a === "del") {
      const row = await photoRow(String(b.id || ""));
      if (row.uid !== me.uid && !(await me.isAdmin())) throw new Fail(403, "올린 사람과 관리자만 지울 수 있어요");
      const r = await trash(await google(), row.file_id);
      if (!r.ok && r.status !== 404) await driveFail(r);
      await db(`fk_photo?id=eq.${row.id}`, "DELETE");
      return json({ ok: true });
    }
    if (!(await me.isAdmin())) throw new Fail(403, "관리자 권한이 없어요");
    if (b.a === "auth" || b.a === "code") return await connect(b);
    if (b.a === "off") {
      const row = (await db("fk_drive?select=refresh_token&id=eq.1"))[0];
      if (row) await fetch("https://oauth2.googleapis.com/revoke", { method: "POST", body: new URLSearchParams({ token: row.refresh_token }) }).catch(() => null);
      await db("fk_drive?id=eq.1", "DELETE");
      return json({ ok: true });
    }
    if (b.a === "status") {
      const key = !!(env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET")), on = (await db("fk_drive?select=id")).length > 0;
      let err = "";
      if (key && on) await google().catch((e) => { err = e.message; });
      return json({ key, on, err });
    }
    throw new Fail(400, "잘못된 요청이에요");
  } catch (e) {
    if (e instanceof Fail) return json({ error: e.message }, e.status);
    console.error(e);
    return json({ error: "잠시 뒤 다시 해 주세요" }, 500);
  }
}
Deno.serve(handle);
