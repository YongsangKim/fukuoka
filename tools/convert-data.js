// data.js 를 새 항목 형식으로 변환한다. normalizeSchedule 은 index.html 에서 그대로 꺼내 쓴다(원본 한 곳).
// 사용: node tools/convert-data.js            (data.js 읽어서 data.js 다시 씀)
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");

function loadNormalize() {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const a = html.indexOf("function normalizeSchedule(s){");
  const b = html.indexOf("\n}\n", a);
  if (a < 0 || b < 0) throw new Error("index.html 에서 normalizeSchedule 을 못 찾음");
  const ctx = {};
  vm.runInNewContext(html.slice(a, b + 2) + "\nthis.f=normalizeSchedule;", ctx);
  return ctx.f;
}

function writeDataJs(s, file) {
  const j = (x) => JSON.stringify(x);
  const days = s.DAYS.map((d) => {
    const head = Object.keys(d).filter((k) => k !== "items").map((k) => "   " + j(k) + ": " + j(d[k]));
    const items = d.items.map((it) => "    " + j(it)).join(",\n");
    return "  {\n" + head.join(",\n") + ",\n   \"items\": [\n" + items + "\n   ]\n  }";
  });
  let out = "// 일정 데이터(새 형식). 항목 하나에 핀·바로가기·대안·이동이 다 들어 있다. DB(fk_board)가 원본이고 이 파일은 tools/export-data.js 로 만든 백업이다\n";
  out += "var DAYS=[\n" + days.join(",\n") + "\n];\n";
  out += "var PL={\n" + Object.keys(s.PL).map((k) => " " + j(k) + ": " + j(s.PL[k])).join(",\n") + "\n};\n";
  out += "var ROUTES=" + j(s.ROUTES) + ";\n";
  out += "var FOODK=" + j(s.FOODK) + ";\n";
  out += "var COORDS=" + j(s.COORDS) + ";\n";
  fs.writeFileSync(file, out);
}

module.exports = { loadNormalize, writeDataJs };

if (require.main === module) {
  const file = path.join(root, "data.js");
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(file, "utf8") + "\nthis.o={DAYS:DAYS,PL:PL,ROUTES:ROUTES,FOODK:FOODK,COORDS:COORDS,PINS:typeof PINS==='undefined'?null:PINS,SUBMAP:typeof SUBMAP==='undefined'?null:SUBMAP,ALT:typeof ALT==='undefined'?null:ALT,MOVES:typeof MOVES==='undefined'?null:MOVES};", ctx);
  const n = loadNormalize()(ctx.o);
  writeDataJs(n, file);
  console.log("변환 완료:", n.DAYS.map((d) => d.items.length).join("/"), "항목");
}
