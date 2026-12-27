#!/usr/bin/env node
// 締めくくりの表（wrap-up-review.md）が、議論の記録の応答を覆っているかを照らす。
// 議論の記録の読み方は facilitate-discussion の helper（listResponses）に一つだけ置き、この script は表の形と照らし方だけを持つ。
// 読み方をここへ写すと二か所に持つことになる。directory を移すとこの相対 path の読み込みが壊れ、test が落ちる。
import { readFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { listResponses } from "../../facilitate-discussion/scripts/inspect-discussion.mjs";

// 並びと文字は prevent-recurring-corrections.md の「行ごとに原因と扱う先を決める」の二問目と同じにする（validate-plugin.mjs が照らす）。
export const causeKinds = ["codeを読めば分かる", "codeを読んでも分からない", "設計processの不足", "repositoryを問わず使えるcodeの構成", "構造上の問題", "一度だけ外れた", "確かめていない", "訂正でない"];

const stages = {
  design: { records: ["task-design-discussion.md", "discussion.md"], title: "設計の終わりの訂正" },
  implementation: { records: ["discussion.md", "implementation_review.md"], title: "実装の終わりの訂正" }
};
const columns = ["#", "記録", "論点", "応答の見出し", "訂正の中身", "原因の種類", "扱った先"];

function fail(message) { throw new Error(message); }
function parseArguments(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 2) {
    const key = argv[index], value = argv[index + 1];
    if (!["--directory", "--stage"].includes(key) || !value || value.startsWith("--") || key.slice(2) in options) fail(`引数の誤り: ${key ?? ""}`);
    options[key.slice(2)] = value;
  }
  if (!options.directory || !options.stage) fail("--directory と --stage が必要");
  if (!stages[options.stage]) fail("--stage は design か implementation");
  return options;
}
const clean = value => value.trim().replace(/`/gu, "").trim();
function cells(line) { return line.trim().replace(/^\|/u, "").replace(/\|$/u, "").split("|").map(cell => cell.trim()); }
// 見出しの後の最初の Markdown の表を読む。見出し・表が無ければ null。
function readTable(path, title) {
  if (!existsSync(path)) return null;
  const lines = readFileSync(path, "utf8").split(/\r?\n/u);
  let start = -1, depth = 0, fence = false;
  for (let index = 0; index < lines.length; index++) {
    if (/^\s*(```|~~~)/u.test(lines[index])) { fence = !fence; continue; }
    if (fence) continue;
    const heading = /^(#{2,4})\s+(.+?)\s*$/u.exec(lines[index]);
    if (heading && heading[2] === title) { start = index + 1; depth = heading[1].length; break; }
  }
  if (start < 0) return null;
  let first = -1;
  for (let index = start; index < lines.length; index++) {
    const heading = /^(#{1,6})\s/u.exec(lines[index]);
    if (heading && heading[1].length <= depth) return null;
    if (/^\s*\|/u.test(lines[index])) { first = index; break; }
  }
  if (first < 0) return null;
  const rows = [];
  for (let index = first; index < lines.length && /^\s*\|/u.test(lines[index]); index++) rows.push(cells(lines[index]));
  const header = rows[0].map(cell => cell.replace(/`/gu, "").trim());
  const missing = columns.filter(column => !header.includes(column));
  if (missing.length) fail(`表の列が欠けている: ${missing.join("、")}`);
  const at = Object.fromEntries(columns.map(column => [column, header.indexOf(column)]));
  return rows.slice(1).filter(row => !row.every(cell => /^:?-{2,}:?$/u.test(cell) || cell === "")).map(row => Object.fromEntries(columns.map(column => [column, row[at[column]] ?? ""])));
}

export function validate(directory, stage) {
  const { records, title } = stages[stage];
  const root = resolve(directory);
  const responses = records.flatMap(name => listResponses(root, name)).filter(response => response.needsReview);
  const rows = readTable(join(root, "wrap-up-review.md"), title) ?? [];
  const rowTopic = row => /\d+/u.exec(row["論点"])?.[0] ?? "";
  const matches = (row, response) => clean(row["記録"]) === response.file && rowTopic(row) === String(response.topic) && clean(row["応答の見出し"]) === response.heading;
  const uncovered = responses.filter(response => !rows.some(row => matches(row, response)));
  const badCause = rows.filter(row => !causeKinds.includes(clean(row["原因の種類"])));
  const orphan = rows.filter(row => !responses.some(response => matches(row, response)));
  return { responses, uncovered, badCause, orphan };
}

export function report(result) {
  const list = (items, format) => items.length ? items.map(item => `- ${format(item)}`) : ["- なし"];
  return [
    `並べた応答: ${result.responses.length} 件`,
    "表に行の無い応答:", ...list(result.uncovered, r => `${r.file} 論点${r.topic} ${r.heading}: ${r.original.split("\n")[0]}`),
    "決められた値でない原因の種類の行:", ...list(result.badCause, row => `行${row["#"]}: ${row["原因の種類"]}`),
    "並べた応答に無い行:", ...list(result.orphan, row => `行${row["#"]}: ${row["記録"]} 論点${row["論点"]} ${row["応答の見出し"]}`)
  ].join("\n") + "\n";
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const options = parseArguments(process.argv.slice(2));
    const result = validate(options.directory, options.stage);
    process.stdout.write(report(result));
    process.exitCode = result.uncovered.length || result.badCause.length || result.orphan.length ? 1 : 0;
  } catch (error) {
    process.stderr.write(`validate-wrap-up-review: ${error.message}\n`);
    process.exitCode = 1;
  }
}
