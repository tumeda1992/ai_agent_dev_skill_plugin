import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { extractTerms, searchPastDecisions } from "./search-past-decisions.mjs";

const script = join(dirname(fileURLToPath(import.meta.url)), "search-past-decisions.mjs");

function repo() { return mkdtempSync(join(tmpdir(), "past-decisions-")); }
function record(root, work, file, topics) {
  const path = join(root, ".design-records/2026/202601", work, file);
  mkdirSync(dirname(path), { recursive: true });
  const text = topics.map(t => `## 論点${t.n}: ${t.title}\n\n### 提案0\n\n案の本文\n\n### 決定（論点${t.n}）\n\n${t.body}\n`).join("\n");
  writeFileSync(path, `# 議論\n\n${text}`);
  return path;
}

test("extractTerms は技術検証の三つの題から、README の語の列を返す", () => {
  assert.deepEqual(extractTerms("調査の結果の没年月日を、人物の登録で残すか"), ["調査", "結果", "没年月日", "人物", "登録"]);
  assert.deepEqual(extractTerms("Rails で繰り返す時、一つの runner の job で何人も続けて調べるか、一人ごとに調査の workflow を起こすか"),
    ["Rails", "繰り返", "runner", "job", "何人", "一人", "調査", "workflow"]);
  assert.deepEqual(extractTerms("置き場の範囲を照らす規範の file の名前"), ["置き場", "範囲", "規範", "file", "名前"]);
});

test("extractTerms は code と片仮名を取り、重ならずに返す", () => {
  assert.deepEqual(extractTerms("`inspect-discussion.mjs` の テンプレート と テンプレート"), ["inspect-discussion.mjs", "テンプレート"]);
});

const cases = [
  { title: "調査の結果の没年月日を、人物の登録で残すか", rare: "没年月日", common: "調査" },
  { title: "Rails で繰り返す時、一つの runner の job で何人も続けて調べるか、一人ごとに調査の workflow を起こすか", rare: "runner", common: "調査" },
  { title: "置き場の範囲を照らす規範の file の名前", rare: "規範", common: "名前" },
];
for (const { title, rare, common } of cases) {
  test(`珍しい語の決定が、ありふれた語だけの決定より上に来る: ${title.slice(0, 12)}`, () => {
    const root = repo();
    try {
      const fillers = Array.from({ length: 14 }, (_, i) => ({ n: i + 1, title: `別の論点${i}`, body: `${common}について決めた（${i}）` }));
      record(root, "20260101-filler", "task-design-discussion.md", fillers);
      record(root, "20260102-needed", "task-design-discussion.md", [{ n: 1, title: "要った決定", body: `${rare}を使う。${common}も含む。` }]);
      const { ranked } = searchPastDecisions({ root, terms: extractTerms(title) });
      assert.ok(ranked.slice(0, 10).some(r => r.path.includes("20260102-needed")), "要った決定が上位 10 件に入る");
      assert.equal(ranked[0].path.includes("20260102-needed"), true);
      assert.ok(ranked[0].score > ranked[1].score);
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
}

test("exclude の下の決定を並べない", () => {
  const root = repo();
  try {
    const mine = record(root, "20260101-mine", "task-design-discussion.md", [{ n: 1, title: "t", body: "語Aを決めた" }]);
    record(root, "20260102-other", "task-design-discussion.md", [{ n: 1, title: "t", body: "語Aを決めた" }]);
    const { ranked, count } = searchPastDecisions({ root, exclude: dirname(mine), terms: ["語A"] });
    assert.equal(count, 1);
    assert.ok(ranked[0].path.includes("20260102-other"));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("相対の exclude は root から解き、root と違う directory から走らせても今の作業を除く", () => {
  const root = repo();
  try {
    record(root, "20260101-mine", "task-design-discussion.md", [{ n: 1, title: "t", body: "語Aを決めた" }]);
    record(root, "20260102-other", "task-design-discussion.md", [{ n: 1, title: "t", body: "語Aを決めた" }]);
    const result = spawnSync("node", [script, "--root", root, "--exclude", ".design-records/2026/202601/20260101-mine", "--term", "語A", "語A"], { cwd: tmpdir(), encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    assert.ok(result.stdout.includes("20260102-other"));
    assert.ok(!result.stdout.includes("20260101-mine"));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("点が同じなら、本文に出た語の数、path、論点の番号の順に並ぶ", () => {
  const root = repo();
  try {
    // 本文に一語だけ出る決定と、題に一語・本文に一語出る決定は、語の重さ次第で点が変わるため、同じ語・同じ本文で比べる。
    record(root, "20260103-c", "task-design-discussion.md", [{ n: 2, title: "t", body: "語Bを決めた" }, { n: 1, title: "t", body: "語Bを決めた" }]);
    record(root, "20260101-a", "task-design-discussion.md", [{ n: 1, title: "t", body: "語Bを決めた" }]);
    const { ranked } = searchPastDecisions({ root, terms: ["語B"] });
    assert.deepEqual(ranked.map(r => [r.path.split("/")[3], r.topic]), [["20260101-a", 1], ["20260103-c", 1], ["20260103-c", 2]]);
    // 本文に出た語の数が多い方が先
    const other = repo();
    try {
      record(other, "20260101-x", "task-design-discussion.md", [{ n: 1, title: "語Cを含む題", body: "語Dのみ" }]);
      record(other, "20260102-y", "task-design-discussion.md", [{ n: 1, title: "題", body: "語Cと語D" }]);
      for (let i = 0; i < 3; i++) record(other, `2026020${i}-z`, "task-design-discussion.md", [{ n: 1, title: "題", body: "無関係" }]);
      const result = searchPastDecisions({ root: other, terms: ["語C", "語D"] });
      assert.equal(result.ranked[0].score >= result.ranked[1].score, true);
    } finally { rmSync(other, { recursive: true, force: true }); }
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("語が一つも出ない決定を並べず、.design-records が無ければ空", () => {
  const root = repo();
  try {
    assert.deepEqual(searchPastDecisions({ root, terms: ["語E"] }), { terms: ["語E"], count: 0, ranked: [] });
    record(root, "20260101-a", "task-design-discussion.md", [{ n: 1, title: "t", body: "関係しない" }]);
    assert.equal(searchPastDecisions({ root, terms: ["語E"] }).count, 0);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("code fence の中の見出しは決定として数えず、discussion でない file は読まない", () => {
  const root = repo();
  try {
    const path = join(root, ".design-records/2026/202601/20260101-a/task-design-discussion.md");
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, "## 論点1: t\n\n```markdown\n### 決定（論点9）\n語Fの例\n```\n\n### 決定（論点1）\n\n語Fを決めた\n");
    record(root, "20260102-b", "design.md", [{ n: 1, title: "t", body: "語Fを決めた" }]);
    const { ranked } = searchPastDecisions({ root, terms: ["語F"] });
    assert.equal(ranked.length, 1);
    assert.equal(ranked[0].topic, 1);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("入口は DoD の順で出し、題が無ければ終了 code 1", () => {
  const root = repo();
  try {
    for (let i = 1; i <= 12; i++) record(root, `202601${String(i).padStart(2, "0")}-w`, "task-design-discussion.md", [{ n: 1, title: `題${i}`, body: "語Gを決めた" }]);
    const ok = spawnSync("node", [script, "--root", root, "--term", "語G", "論点の題"], { encoding: "utf8" });
    assert.equal(ok.status, 0);
    const out = ok.stdout;
    const order = ["探した語:", "当たった件数: 12 件", "## 上位 10 件", "## 11 件目から", "##### 過去の作業の決定（script で探した結果）"].map(s => out.indexOf(s));
    assert.ok(order.every(i => i >= 0) && order.every((v, i) => i === 0 || v > order[i - 1]), `順: ${order}`);
    assert.match(out, /- 探した語: 論点、語G/u);
    assert.equal(out.split("\n").filter(l => /^- `.*` の論点\d+「.*」: $/u.test(l)).length, 10);
    const bad = spawnSync("node", [script, "--root", root], { encoding: "utf8" });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /使い方/u);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
