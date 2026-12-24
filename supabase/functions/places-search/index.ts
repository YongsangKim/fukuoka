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

async function resolveGoogleMapsUrl(raw: string) {
  const urlMatch = raw.match(/https?:\/\/[^\s]+/i);
  if (!urlMatch) return null;
  const url = urlMatch[0];
  try {
    const r = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "ko-KR,ko;q=0.9,ja;q=0.8" },
    });
    const finalUrl = r.url || url;
    const html = await r.text();
    let name = "";
    const ogTitle = html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i)
      || html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:title"/i);
    if (ogTitle) name = ogTitle[1].replace(/\s*·\s*Google.*$/i, "").replace(/\s*-\s*Google.*$/i, "").trim();
    if (!name) {
      const pm = finalUrl.match(/\/maps\/place\/([^/@?]+)/);
      if (pm) name = decodeURIComponent(pm[1].replace(/\+/g, " "));
    }
    const ogDesc = html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i)
      || html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:description"/i);
    const address = ogDesc ? ogDesc[1].trim() : "";
    const pidMatch = html.match(/ChIJ[A-Za-z0-9_-]{20,}/);
    return {
      id: pidMatch ? pidMatch[0] : url,
      name: name || "구글 지도 장소",
      address,
      uri: url,
    };
  } catch {
    return { id: url, name: "구글 지도 장소", address: "", uri: url };
  }
}

async function searchOSM(query: string, city: string, cc: string) {
  const headers = {
    "User-Agent": "fukuoka-trip-board/1.0 (https://yongsangkim.github.io/fukuoka/)",
    "Accept-Language": "ko,ja;q=0.8,en;q=0.5",
  };
  const fetchNom = async (q: string) => {
    const u = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&addressdetails=1"
      + (cc ? "&countrycodes=" + cc : "")
      + "&q=" + encodeURIComponent(q);
    const r = await fetch(u, { headers });
    if (!r.ok) return [];
    const arr = await r.json();
    return Array.isArray(arr) ? arr : [];
  };
  let rows = city ? await fetchNom(query + " " + city) : [];
  if (!rows.length) rows = await fetchNom(query);

  return rows.map((x: Record<string, unknown>) => {
    const name = String(x.name || String(x.display_name || "").split(",")[0] || "").trim();
    const disp = String(x.display_name || "").trim();
    return {
      id: "",
      name,
      address: disp,
      uri: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((name + " " + city).trim()),
      lat: Number(x.lat),
      lon: Number(x.lon),
    };
  }).filter((p: { name: string }) => p.name);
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

  let body: { query?: string; city?: string; country?: string } = {};
  try {
    body = await req.json();
  } catch {
    return json({ error: "잘못된 요청이에요" }, 400);
  }
  const query = String(body.query || "").trim();
  if (!query) return json({ places: [], v: 2 });
  const city = String(body.city || "").trim().slice(0, 40);
  const cc = /^[a-z]{2}$/.test(String(body.country || "")) ? String(body.country) : "";

  // 1) If user pasted a Google Maps URL, resolve it directly
  if (/https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|www\.google\.com\/maps|maps\.google\.com)/i.test(query)) {
    const resolved = await resolveGoogleMapsUrl(query);
    return json({ places: resolved ? [resolved] : [], provider: "url", v: 2 });
  }

  // 2) If Google API key is configured, use Google Places API (New)
  const gKey = Deno.env.get("GOOGLE_MAPS_API_KEY");
  if (gKey) {
    const gRes = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": gKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.googleMapsUri,places.location",
      },
      body: JSON.stringify({
        textQuery: city && !query.includes(city) ? query + " " + city : query,
        languageCode: "ko",
        maxResultCount: 6,
        ...(cc ? { regionCode: cc.toUpperCase() } : {}),
      }),
    });
    if (gRes.ok) {
      const gData = await gRes.json();
      const places = (gData.places || []).map((p: Record<string, unknown>) => ({
        id: String(p.id || ""),
        name: String((p.displayName as { text?: string } | undefined)?.text || ""),
        address: String(p.formattedAddress || ""),
        uri: String(p.googleMapsUri || ""),
        lat: (p.location as { latitude?: number } | undefined)?.latitude,
        lon: (p.location as { longitude?: number } | undefined)?.longitude,
      }));
      return json({ places, provider: "google", v: 2 });
    }
  }

  // 3) Free fallback: OpenStreetMap Nominatim
  const places = await searchOSM(query, city, cc);
  return json({ places, provider: "osm", v: 2 });
});
