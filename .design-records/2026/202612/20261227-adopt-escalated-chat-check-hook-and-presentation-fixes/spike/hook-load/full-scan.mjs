import fs from "node:fs";
const t0 = process.hrtime.bigint();
const s = fs.readFileSync(process.argv[2], "utf8");
let n = 0, last = -1; const ls = s.split("\n");
for (let i = 0; i < ls.length; i++) { if (ls[i].includes('"isCompactSummary":true')) last = i; }
for (let i = last; i < ls.length; i++) { if (ls[i]) { try { JSON.parse(ls[i]); n++; } catch {} } }
console.log(JSON.stringify({ lines: ls.length, after: n, ms: Number(process.hrtime.bigint() - t0) / 1e6 }));
