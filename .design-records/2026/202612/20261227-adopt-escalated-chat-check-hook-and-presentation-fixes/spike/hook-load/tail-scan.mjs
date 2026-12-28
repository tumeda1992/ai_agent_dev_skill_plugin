import fs from "node:fs";
const p = process.argv[2];
const t0 = process.hrtime.bigint();
const fd = fs.openSync(p, "r");
const size = fs.fstatSync(fd).size;
const chunk = 1 << 20;
let pos = size, buf = "", lines = [], found = -1, readBytes = 0;
while (pos > 0 && found < 0) {
  const len = Math.min(chunk, pos); pos -= len;
  const b = Buffer.alloc(len); fs.readSync(fd, b, 0, len, pos); readBytes += len;
  buf = b.toString("utf8") + buf;
  const parts = buf.split("\n"); buf = parts.shift();
  for (let i = parts.length - 1; i >= 0; i--) {
    const l = parts[i]; if (!l) continue;
    lines.unshift(l);
    if (l.includes('"isCompactSummary":true')) { found = lines.length; break; }
  }
}
let parsed = 0;
for (const l of lines) { try { JSON.parse(l); parsed++; } catch {} }
const t1 = process.hrtime.bigint();
console.log(JSON.stringify({ sizeMB: (size/1e6).toFixed(1), readMB: (readBytes/1e6).toFixed(1), linesAfterSummary: lines.length, parsed, ms: Number(t1 - t0) / 1e6 }));
