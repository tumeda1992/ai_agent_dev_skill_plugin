import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { validateTopicPresentation, CHECK_ITEM_NAMES, bashCandidates } from "./validate-topic-presentation.mjs";

const hooksDirectory = dirname(fileURLToPath(import.meta.url));
const pluginRoot = resolve(hooksDirectory, "..");
const guide = join(pluginRoot, "hooks", "validate-topic-presentation.md");
const plugin = rel => join(pluginRoot, rel);

const CATALOG = "docs/development_standards/development_flow/comparison_with_existing.md";
const REFERENT = "docs/documentation_standards/referent_explicitness.md";
const EVERYDAY = "docs/documentation_standards/everyday_wording.md";
const PROPOSAL_TYPES = "skills/task-design/facilitate-discussion/templates/proposal-sections/README.md";
const OPTIONS = "docs/think_standards/making_and_choosing_options.md";
const CAUSE = "skills/task-design/facilitate-discussion/route-to-cause-owner.md";
const NAMING = "docs/development_standards/naming/README.md";
const BASE_READS = [CATALOG, REFERENT, EVERYDAY, PROPOSAL_TYPES].map(plugin);
const MARKER = "[tumeda-dev: 論点の示し方の照らし]";

function topicText({ n = 1, title = "テスト題", weight = "確かめるだけ", judged, kind = "TBDヒアリング", iteration = 0, proposal = "案は一つ。", considering, mark = "" }) {
  const judgedRound = judged ?? iteration;
  const prior = iteration === 0 ? (considering ?? "##### 過去の作業の決定（script で探した結果）\n\n- 探した語: テスト\n- 当たった件数: 0 件\n") : (considering ?? "調べた。");
  const weightLine = weight === null ? "" : `**重さ:** ${weight}（全部小: 試験。判定した回: イテレーション${judgedRound}）\n\n`;
  return `## 論点${n}: ${title}\n\n**ステータス:** 応答待ち\n\n**種別:** ${kind}\n\n${weightLine}### イテレーション${iteration}（論点${n}）: 問う\n\n${mark}#### 提案${iteration}（論点${n}）\n\n${proposal}\n\n#### 検討記録（論点${n}・イテレーション${iteration}）\n\n${prior}\n\n#### 提案${iteration}へのフィードバック（論点${n}）\n\n`;
}

function setup({ topics = [{}], chat = "論点1を示す。ok で決める。", reads = BASE_READS, bashes = [], context, withRecords = true, boundaryAfterReads = false, feedback = false, feedbackAsMeta = false, extraLines = [], mismatch = false, noTranscript = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), "hook-")), work = join(root, ".design-records/2099/209901/20990101-check");
  if (withRecords) { mkdirSync(work, { recursive: true }); writeFileSync(join(work, "task-design-discussion.md"), `# 議論記録\n\n${topics.map(topicText).join("\n")}`); }
  else mkdirSync(join(root, "docs"), { recursive: true });
  if (context !== undefined) { mkdirSync(join(root, ".agents/skills"), { recursive: true }); writeFileSync(join(root, ".agents/skills/tumeda-dev-plugin-context.md"), context); }
  const old = "2020-01-01T00:00:00.000Z", early = "2020-01-01T00:01:00.000Z";
  const lines = [{ type: "queue-operation", timestamp: old }];
  const toolLines = [...reads.map(file_path => ({ type: "assistant", cwd: root, message: { role: "assistant", content: [{ type: "tool_use", name: "Read", input: { file_path } }] } })), ...bashes.map(command => ({ type: "assistant", cwd: root, message: { role: "assistant", content: [{ type: "tool_use", name: "Bash", input: { command } }] } }))];
  lines.push({ type: "user", promptId: "p1", timestamp: early, cwd: root, message: { role: "user", content: "依頼" } });
  lines.push(...toolLines);
  if (boundaryAfterReads) lines.push({ type: "system", subtype: "compact_boundary", timestamp: early });
  if (feedback) lines.push({ type: "user", ...(feedbackAsMeta ? { isMeta: true, rowSource: "hook", hookFeedback: { event: "Stop" } } : {}), message: { role: "user", content: `Stop hook feedback:\n${MARKER} 論点を示す chat が、次の決まりから外れた。` } });
  lines.push(...extraLines);
  lines.push({ type: "assistant", message: { role: "assistant", content: [{ type: "text", text: mismatch ? "別の文" : chat }] } });
  mkdirSync(join(root, ".design-records"), { recursive: true });
  let transcript = join(root, ".design-records/session.jsonl");
  if (!noTranscript) writeFileSync(transcript, lines.map(l => JSON.stringify(l)).join("\n") + "\n"); else transcript = join(root, ".design-records/none.jsonl");
  const input = { transcript_path: transcript, cwd: root, prompt_id: "p1", last_assistant_message: chat };
  return { root, work, transcript, input, run: (locations = {}) => validateTopicPresentation(input, { pluginRoot, repositoryRoots: [root], ...locations }), done: () => rmSync(root, { recursive: true, force: true }) };
}
function check(options, assertion) { const s = setup(options); try { assertion(s.run(), s); } finally { s.done(); } }
const blocks = output => output?.decision === "block";
const reasonOf = output => output?.reason ?? "";

test("項目の名前の一覧は六つ", () => { assert.equal(CHECK_ITEM_NAMES.length, 6); });

// ---- 選択肢の記号 ----
for (const [label, chat] of [["ローマ数字", "論点1の案。\nii. 二つ目の案"], ["丸数字", "論点1の案。\n① 一つ目"], ["太字のⅰ", "論点1の案。\n- **ⅰ 案"]]) {
  test(`記号で止める: ${label}`, () => check({ chat }, output => {
    assert.ok(blocks(output));
    const reason = reasonOf(output);
    assert.ok(reason.split("\n")[0].startsWith(MARKER));
    assert.match(reason, /項目「選択肢の記号」/u);
    assert.match(reason, /論点1/u);
    assert.ok(reason.includes(guide));
  }));
}
for (const [label, chat] of [["a.", "論点1の案。\na. 案\nb. 案"], ["1.", "論点1。\n1. 問い"], ["引用の ii.", "論点1。\n> ii. 利用者の言葉"], ["i.e.", "論点1。\ni.e. 例えば"], ["code fence の中", "論点1。\n```\nii. 例\n```"]]) {
  test(`記号で通す: ${label}`, () => check({ chat }, output => assert.equal(output, null)));
}

// ---- 論点を示す chat の見分け ----
test("論点を示す chat でない時は、何も出さない", () => check({ topics: [] , chat: "ii. 案", withRecords: true }, output => assert.equal(output, null)));
test(".design-records/ が無ければ、何も出さない", () => check({ withRecords: false, chat: "ii. 案" }, output => assert.equal(output, null)));

// ---- 一度だけ止める ----
test("最後の利用者の発言の後に止めた理由の文があれば、止めずに知らせる", () => {
  check({ chat: "論点1。\nii. 案", feedback: true }, output => {
    assert.equal(output.decision, undefined);
    assert.match(output.systemMessage, /^tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: 選択肢の記号（論点1）/u);
  });
});

test("Claude Code が書く形のまま（isMeta: true、rowSource: hook）の理由の行でも、止めずに知らせる", () => {
  check({ chat: "論点1。\nii. 案", feedback: true, feedbackAsMeta: true }, output => {
    assert.equal(output.decision, undefined);
    assert.match(output.systemMessage, /^tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: 選択肢の記号（論点1）/u);
  });
});

// ---- 照らせない時 ----
test("記録の最後の返答が last_assistant_message と違えば、記録を読む項目を照らせないとして知らせ、他は照らす", () => {
  check({ mismatch: true }, output => { assert.match(output.systemMessage, /次の項目を照らせなかった/u); assert.match(output.systemMessage, /既にある物との比べ方/u); });
  check({ mismatch: true, chat: "論点1。\nii. 案" }, output => { assert.ok(blocks(output)); assert.match(reasonOf(output), /照らせなかった項目/u); });
});
test("要約の境目が無いまま 50 MB を超える記録は、記録を読む項目を照らせない", () => {
  const s = setup();
  try {
    const filler = JSON.stringify({ type: "attachment", note: "x".repeat(1000) }) + "\n";
    const chunk = filler.repeat(1024);
    const lines = fsModule.readFileSync(s.transcript, "utf8").split("\n");
    // 先頭の二行の後ろに詰め物を足し、最後の返答は末尾に残す
    fsModule.writeFileSync(s.transcript, lines.slice(0, 2).join("\n") + "\n" + chunk.repeat(52) + lines.slice(2).join("\n"));
    assert.match(s.run().systemMessage, /50 MB/u);
  } finally { s.done(); }
});
import * as fsModule from "node:fs";

test("script の誤りは、止めずに知らせる", () => {
  const s = setup();
  try {
    const output = validateTopicPresentation(s.input, { pluginRoot, repositoryRoots: "x" });
    assert.equal(output.decision, undefined);
    assert.match(output.systemMessage, /script の誤り/u);
  } finally { s.done(); }
});
test("入口は終了 code 0 で、標準入力の JSON を読む", () => {
  const s = setup({ chat: "論点1。\nii. 案" });
  try {
    const result = spawnSync("node", [join(hooksDirectory, "validate-topic-presentation.mjs")], { input: JSON.stringify(s.input), encoding: "utf8" });
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim() === "" || JSON.parse(result.stdout) !== null, true);
    const bad = spawnSync("node", [join(hooksDirectory, "validate-topic-presentation.mjs")], { input: "not json", encoding: "utf8" });
    assert.equal(bad.status, 0);
    assert.match(JSON.parse(bad.stdout).systemMessage, /script の誤り/u);
  } finally { s.done(); }
});

// ---- 開いた file の数え方 ----
test("開いたの数え方: Read、変数を使う Bash、cd の後の相対 path、install 先の写し", () => {
  const rel = OPTIONS;
  const reads = [...BASE_READS];
  const proposal = "a. 案\nb. 案\n\n##### 比べる基準\n\n基準。";
  const chat = "論点1。比べる基準で示す。";
  check({ topics: [{ proposal }], chat, reads }, output => assert.match(reasonOf(output), /making_and_choosing_options\.md を、最後の要約の後に開いていない/u));
  check({ topics: [{ proposal }], chat, reads, bashes: [`P=${pluginRoot}; sed -n 1,5p $P/${rel}`] }, output => assert.equal(output, null));
  check({ topics: [{ proposal }], chat, reads, bashes: [`cd ${join(pluginRoot, "docs/think_standards")} && cat making_and_choosing_options.md`] }, output => assert.equal(output, null));
  check({ topics: [{ proposal }], chat, reads: [...reads, `/home/u/.claude/plugins/cache/tumeda-dev-plugins/tumeda-dev/10.5.0/${rel}`] }, output => assert.equal(output, null));
});
test("開いたの数え方: 中身を出さない command と、最後の要約の前に開いた物は数えない", () => {
  const proposal = "a. 案\nb. 案\n\n##### 比べる基準\n\n基準。";
  const chat = "論点1。比べる基準で示す。";
  check({ topics: [{ proposal }], chat, bashes: [`ls ${plugin(OPTIONS)}`, `wc -l ${plugin(OPTIONS)}`] }, output => assert.ok(blocks(output)));
  check({ topics: [{ proposal }], chat, reads: [...BASE_READS, plugin(OPTIONS)], boundaryAfterReads: true }, output => assert.ok(blocks(output)));
  assert.deepEqual(bashCandidates("ls /a/b.md", "/", []), []);
});

// ---- 重さと一往復に示す数 ----
test("重さ: 判定した回が示す回と違えば止める", () => check({ topics: [{ judged: 3 }] }, output => assert.match(reasonOf(output), /項目「重さと一往復に示す数」[^\n]*判定した回/u)));
test("重さ: 重さの行が無ければ止める", () => check({ topics: [{ weight: null }] }, output => assert.match(reasonOf(output), /「\*\*重さ:\*\*」の行が無い/u)));
test("重さ: 確かめるだけを 6 つは止め、5 つは通す", () => {
  const six = Array.from({ length: 6 }, (_, i) => ({ n: i + 1 }));
  check({ topics: six }, output => assert.match(reasonOf(output), /6つ示した/u));
  check({ topics: six.slice(0, 5) }, output => assert.equal(output, null));
});
test("重さ: 一つずつ考えるを他と一緒に示すと止める", () => check({ topics: [{ n: 1, weight: "一つずつ考える" }, { n: 2 }] }, output => assert.match(reasonOf(output), /一つずつ考える論点が、他の論点/u)));
test("重さ: まとめて考えるは 3 つまで", () => {
  const three = [1, 2, 3].map(n => ({ n, weight: "まとめて考える" }));
  check({ topics: three }, output => assert.equal(output, null));
  check({ topics: [...three, { n: 4 }] }, output => assert.match(reasonOf(output), /上限は3つ/u));
});
test("重さ: 回を重ねた論点を他の論点と一緒に示すと止め、横展開の印があれば通す", () => {
  const repeated = { n: 2, iteration: 1, considering: "調べた。" };
  check({ topics: [{ n: 1 }, repeated] }, output => assert.match(reasonOf(output), /回を重ねた論点が、他の論点/u));
  check({ topics: [{ n: 1, iteration: 1, considering: "調べた。" }, { ...repeated, mark: "**横展開:** 論点1 の応答で決まった修正を当てる\n\n" }] }, output => assert.equal(output, null));
});

// ---- 前の作業の決定 ----
const sectionOf = (words, count, lines = "") => `##### 過去の作業の決定（script で探した結果）\n\n- 探した語: ${words}\n- 当たった件数: ${count} 件\n${lines}`;
test("前の決定: 節が無い・題の語が欠けた・行が違う・括弧が空で止め、合う節で通す", () => {
  check({ topics: [{ considering: "調べた。" }] }, output => assert.match(reasonOf(output), /節が無い/u));
  check({ topics: [{ title: "テスト題とモジュール", considering: sectionOf("テスト", 0) }] }, output => assert.match(reasonOf(output), /欠けている（モジュール）/u));
  check({ topics: [{ considering: sectionOf("テスト", 1, "- `x.md` の論点1「題」: 使う（何か）\n") }] }, output => assert.match(reasonOf(output), /走らせ直した上位 10 件/u));
  check({ topics: [{ considering: sectionOf("テスト", 0) }] }, output => assert.equal(output, null));
});
test("前の決定: 行の括弧が空なら止める。示す回が 1 以上の論点は照らさない", () => {
  const s = setup({ topics: [{ title: "テスト題" }] });
  try {
    const other = join(s.root, ".design-records/2098/209801/20980101-old");
    mkdirSync(other, { recursive: true });
    writeFileSync(join(other, "task-design-discussion.md"), "# 記録\n\n## 論点1: 昔の題\n\n### 決定（論点1）\n\nテストを決めた。\n");
    const path = ".design-records/2098/209801/20980101-old/task-design-discussion.md";
    const write = verdict => writeFileSync(join(s.work, "task-design-discussion.md"), `# 議論記録\n\n${topicText({ considering: sectionOf("テスト", 1, `- \`${path}\` の論点1「昔の題」: ${verdict}\n`) })}`);
    write("使う（）");
    assert.match(reasonOf(s.run()), /括弧の中が空/u);
    write("使う（前の決定に倣う）");
    assert.equal(s.run(), null);
  } finally { s.done(); }
  check({ topics: [{ iteration: 1, considering: "調べた。" }] }, output => assert.equal(output, null));
});

// ---- 既にある物との比べ方 ----
const CONTEXT = "# 文脈\n\n## task-design\n\n### 新しい物と比べる、既にある物の path\n\n| 物の種類（カタログの種類の名前） | 比べる既にある物の path |\n| --- | --- |\n| table | `db/schema.rb` |\n\n### 次\n";
const tableConsidering = (rows) => `${sectionOf("テスト", 0)}\n##### 案に出る名前と、比べた既にある物\n\n| 名前 | 何の名前か | 比べるために読んだ既にある物 |\n| --- | --- | --- |\n${rows}\n`;
const TABLE_READS = [...BASE_READS, plugin(NAMING), plugin("docs/development_standards/entity_modeling/README.md")];
const comparedProposal = "案。\n\n既にある同じ種類の物と比べた結果\n\n| a | b |\n";
test("既にある物: 表に無い名前は止める", () => check({ topics: [{}], chat: "論点1。`new_table` を作る。" }, output => assert.match(reasonOf(output), /表に無い名前|表の「名前」に無い/u)));
test("既にある物: 全てが合えば通る", () => {
  const s = setup({ topics: [{ proposal: comparedProposal, considering: tableConsidering("| `new_table` | table | `db/schema.rb` |") }], chat: "論点1。`new_table` を作る。", reads: [...TABLE_READS, join("/tmp/x", "db/schema.rb")], context: CONTEXT });
  try {
    writeFileSync(s.transcript, readLines(s.transcript).concat([]).join("\n"));
    const withSchema = setupWithReads(s, [join(s.root, "db/schema.rb")]);
    assert.equal(withSchema, null);
  } finally { s.done(); }
});
function readLines(path) { return fsModule.readFileSync(path, "utf8").split("\n").filter(Boolean); }
function setupWithReads(s, extra) {
  const lines = readLines(s.transcript);
  const insert = extra.map(file_path => JSON.stringify({ type: "assistant", cwd: s.root, message: { role: "assistant", content: [{ type: "tool_use", name: "Read", input: { file_path } }] } }));
  lines.splice(2, 0, ...insert);
  fsModule.writeFileSync(s.transcript, lines.join("\n") + "\n");
  return s.run();
}
test("既にある物: 六つの照らしごとに止める", () => {
  const base = { topics: [{ proposal: comparedProposal, considering: tableConsidering("| `new_table` | table | `db/schema.rb` |") }], chat: "論点1。`new_table` を作る。", context: CONTEXT };
  const run = (mutate, reads = TABLE_READS, extra = [file => join(file, "db/schema.rb")]) => { const s = setup({ ...base, ...mutate, reads }); try { return setupWithReads(s, extra.map(f => f(s.root))); } finally { s.done(); } };
  assert.match(reasonOf(run({}, TABLE_READS, [])), /比べた物（db\/schema\.rb）を、この往復で開いていない/u);
  assert.match(reasonOf(run({}, BASE_READS.concat(plugin(NAMING)))), /種類「table」の標準/u);
  assert.match(reasonOf(run({ topics: [{ proposal: "案。", considering: tableConsidering("| `new_table` | table | `db/schema.rb` |") }] })), /比べた結果」の表が無い/u);
  assert.match(reasonOf(run({ topics: [{ proposal: comparedProposal, considering: `${tableConsidering("| `new_table` | table | `db/schema.rb` |")}\n決定で変わる \`design.md\` の節: 操作フロー\n` }] })), /「処理の流れ」の行が無い/u);
  assert.match(reasonOf(run({}, TABLE_READS.filter(f => !f.endsWith("everyday_wording.md")))), /everyday_wording\.md を、最後の要約の後に開いていない/u);
  assert.match(reasonOf(run({ topics: [{ proposal: comparedProposal, considering: tableConsidering("| `new_table` | 謎の種類 | — |") }] })), /カタログの種類のどれでもない/u);
});
test("既にある物: 文脈に節が無い時は、止めずに通して知らせる", () => {
  const s = setup({ topics: [{ proposal: comparedProposal, considering: tableConsidering("| `new_table` | table | — |") }], chat: "論点1。`new_table` を作る。", reads: TABLE_READS, context: "# 文脈\n" });
  try {
    const output = s.run();
    assert.equal(output.decision, undefined);
    assert.match(output.systemMessage, /path を照らせない/u);
  } finally { s.done(); }
});

// ---- 比べる基準 ----
const twoOptions = "a. 案一\nb. 案二\n";
test("比べる基準: 節・chat の語・標準を開いたかで止め、揃えば通る", () => {
  const withCriteria = `${twoOptions}\n##### 比べる基準\n\n基準。`;
  check({ topics: [{ proposal: twoOptions }], chat: "論点1。比べる基準で示す。", reads: [...BASE_READS, plugin(OPTIONS)] }, output => assert.match(reasonOf(output), /「##### 比べる基準」の節が無い/u));
  check({ topics: [{ proposal: withCriteria }], chat: "論点1。", reads: [...BASE_READS, plugin(OPTIONS)] }, output => assert.match(reasonOf(output), /chat に「比べる基準」の語が無い/u));
  check({ topics: [{ proposal: withCriteria }], chat: "論点1。比べる基準で示す。" }, output => assert.match(reasonOf(output), /making_and_choosing_options\.md/u));
  check({ topics: [{ proposal: withCriteria }], chat: "論点1。比べる基準で示す。", reads: [...BASE_READS, plugin(OPTIONS)] }, output => assert.equal(output, null));
  check({ topics: [{ proposal: "案は一つ。" }] }, output => assert.equal(output, null));
});

// ---- 再発防止の案の作り方 ----
test("再発防止の案: 認識齟齬の論点で route-to-cause-owner.md を開いていなければ止める", () => {
  check({ topics: [{ kind: "認識齟齬" }] }, output => assert.match(reasonOf(output), /項目「再発防止の案の作り方」/u));
  check({ topics: [{ kind: "認識齟齬" }], reads: [...BASE_READS, plugin(CAUSE)] }, output => assert.equal(output, null));
  check({ topics: [{ kind: "TBDヒアリング" }] }, output => assert.equal(output, null));
});
