import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const script = fileURLToPath(new URL("./validate-wrap-up-review.mjs", import.meta.url));
function fixture(t) { const path = mkdtempSync(join(tmpdir(), "wrap-up-review-")); t.after(() => rmSync(path, { recursive: true, force: true })); return path; }
function run(directory, ...args) { const result = spawnSync(process.execPath, [script, "--directory", directory, ...args], { encoding: "utf8" }); return result; }
function topic(number, reply, heading = `提案0へのフィードバック（論点${number}）`) {
  return `## 論点${number}: 問い${number}\n\n**ステータス:** 決定\n\n### イテレーション0（論点${number}）: 案\n\n#### 提案0（論点${number}）\n\n本文\n\n#### ${heading}\n\n> ${reply}\n\n### 決定（論点${number}）\n\nok\n\n`;
}
function record(directory, name, topics) { writeFileSync(join(directory, name), "# 記録\n\n" + topics.join("")); }
function table(title, rows) {
  const head = "| # | 記録 | 論点 | 応答の見出し | 訂正の中身 | 原因の種類 | 扱った先 |\n| --- | --- | --- | --- | --- | --- | --- |\n";
  return `# 締めくくり\n\n## ${title}\n\n説明。\n\n${head}${rows.map((r, i) => `| ${r[5] ?? i + 1} | ${r[0]} | ${r[1]} | ${r[2]} | 中身 | ${r[3] ?? "訂正でない"} | 先 |`).join("\n")}\n`;
}
const heading1 = "提案0へのフィードバック（論点1）";

test("印の付いた応答が全て表にあり、値が一覧にあり、余分な行が無ければ終了code 0", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "名前を直して"), topic(2, "ok")]);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["discussion.md", "1", heading1]]));
  const r = run(d, "--stage", "design"); assert.equal(r.status, 0, r.stdout + r.stderr); assert.match(r.stdout, /並べた応答: 1 件/u);
});
test("表に行の無い応答があると、その応答を出して終了code 1", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "名前を直して")]);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", []));
  const r = run(d, "--stage", "design"); assert.equal(r.status, 1); assert.match(r.stdout, /discussion\.md 論点1 提案0へのフィードバック（論点1）: 名前を直して/u);
});
test("値の一覧に無い原因の種類の行があると、その行を出して終了code 1", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "名前を直して")]);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["discussion.md", "1", heading1, "依頼の読み違い", ]]));
  const r = run(d, "--stage", "design"); assert.equal(r.status, 1); assert.match(r.stdout, /行1: 依頼の読み違い/u);
});
test("並べた応答に無い行（okだけの応答の行）があると、その行を出して終了code 1", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "名前を直して"), topic(2, "ok")]);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["discussion.md", "1", heading1], ["discussion.md", "論点2", "提案0へのフィードバック（論点2）"]]));
  const r = run(d, "--stage", "design"); assert.equal(r.status, 1); assert.match(r.stdout, /並べた応答に無い行:\n- 行2: discussion\.md/u);
});
test("一つの応答に二行あっても両方が対応し、`で囲んだ値も読める", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "名前を直して")]);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["`discussion.md`", "1", heading1, "`構造上の問題`", 1], ["discussion.md", "論点1", heading1, "一度だけ外れた", 2]]));
  assert.equal(run(d, "--stage", "design").status, 0);
});
test("並べる応答が無ければ、wrap-up-review.md が無くても終了code 0", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "ok")]);
  const r = run(d, "--stage", "design"); assert.equal(r.status, 0); assert.match(r.stdout, /並べた応答: 0 件/u);
});
test("stage ごとに読む記録と照らす表の見出しを選ぶ", t => {
  const d = fixture(t); record(d, "task-design-discussion.md", [topic(1, "直して")]); record(d, "implementation_review.md", [topic(1, "別の訂正")]);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["task-design-discussion.md", "1", heading1]]) + "\n" + table("実装の終わりの訂正", [["implementation_review.md", "1", heading1]]).replace("# 締めくくり\n", ""));
  const design = run(d, "--stage", "design"); assert.equal(design.status, 0, design.stdout); assert.match(design.stdout, /並べた応答: 1 件/u);
  const implementation = run(d, "--stage", "implementation"); assert.equal(implementation.status, 0, implementation.stdout); assert.match(implementation.stdout, /並べた応答: 1 件/u);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["implementation_review.md", "1", heading1]]));
  assert.equal(run(d, "--stage", "implementation").status, 1);
});
test("分けた形の記録は、範囲の file 名を書いた行が対応する", t => {
  const d = fixture(t), target = join(d, "discussion"); mkdirSync(target);
  writeFileSync(join(target, "discussion.md"), "# 記録\n\n## 論点一覧\n");
  writeFileSync(join(target, "discussion-1-5.md"), "# 記録\n\n" + topic(1, "直して"));
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["discussion-1-5.md", "1", heading1]]));
  assert.equal(run(d, "--stage", "design").status, 0);
  writeFileSync(join(d, "wrap-up-review.md"), table("設計の終わりの訂正", [["discussion.md", "1", heading1]]));
  assert.equal(run(d, "--stage", "design").status, 1);
});
test("表の列が欠けている時、引数の誤り、記録の新旧の共存で終了code 1", t => {
  const d = fixture(t); record(d, "discussion.md", [topic(1, "直して")]);
  writeFileSync(join(d, "wrap-up-review.md"), "## 設計の終わりの訂正\n\n| # | 記録 |\n| --- | --- |\n| 1 | a |\n");
  const missing = run(d, "--stage", "design"); assert.equal(missing.status, 1); assert.match(missing.stderr, /列が欠けている/u);
  assert.equal(run(d).status, 1); assert.equal(run(d, "--stage", "other").status, 1);
  mkdirSync(join(d, "discussion")); writeFileSync(join(d, "discussion/discussion.md"), "# x\n");
  const both = run(d, "--stage", "design"); assert.equal(both.status, 1); assert.match(both.stderr, /共存/u);
});
