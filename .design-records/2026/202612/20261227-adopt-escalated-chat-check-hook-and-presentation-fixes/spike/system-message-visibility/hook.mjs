import fs from "node:fs";
import path from "node:path";
const dir = path.dirname(new URL(import.meta.url).pathname);
let raw = "";
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  const input = JSON.parse(raw || "{}");
  fs.appendFileSync(path.join(dir, "hook-log.jsonl"), JSON.stringify({ at: new Date().toISOString(), stop_hook_active: input.stop_hook_active, last: (input.last_assistant_message || "").slice(0, 80) }) + "\n");
  if (!input.stop_hook_active) {
    process.stdout.write(JSON.stringify({ decision: "block", reason: "試しの hook: 答えの末尾に「（答え直し）」を付けて、もう一度答えて。" }));
  } else {
    process.stdout.write(JSON.stringify({ systemMessage: "試しの hook: 止めずに通した。この一行が利用者に見えるかを確かめる。" }));
  }
});
