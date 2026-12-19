// Supabase fk_board(id='schedule') 를 읽기 전용으로 받아 normalize 한 뒤 data.js 백업을 다시 쓴다. DB 에는 쓰지 않는다.
// 사용: node tools/export-data.js
const fs = require("fs"), path = require("path");
const { loadNormalize, writeDataJs } = require("./convert-data.js");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const url = html.match(/var SB_URL="([^"]+)"/)[1], key = html.match(/var SB_KEY="([^"]+)"/)[1];

fetch(url + "/rest/v1/fk_board?select=id,data&id=eq.schedule", { headers: { apikey: key } })
  .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then((rows) => {
    if (!rows.length || !rows[0].data || !Array.isArray(rows[0].data.DAYS)) throw new Error("schedule 데이터가 비어 있음");
    const n = loadNormalize()(rows[0].data);
    delete n.v;
    writeDataJs(n, path.join(__dirname, "..", "data.js"));
    console.log("data.js 갱신:", n.DAYS.map((d) => d.items.length).join("/"), "항목");
  })
  .catch((e) => { console.error("실패:", e.message); process.exit(1); });
