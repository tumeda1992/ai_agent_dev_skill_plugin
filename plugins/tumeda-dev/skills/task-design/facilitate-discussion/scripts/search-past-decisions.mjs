#!/usr/bin/env node
// 論点の題の語で、前の作業の決定を引く読取専用script。node標準moduleだけで書く。
import { readFileSync, readdirSync } from "node:fs";
import { resolve, join, relative, sep, basename } from "node:path";
import { fileURLToPath } from "node:url";

const KANJI = "[一-龥々〆ヶ]";
const STOP = "のをにがはでともへやかうくすつぬふむる";
const OKURI = [..."ぁあぃいぅぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろゎわをん"]
  .filter(c => !STOP.includes(c)).join("");
const TERM_PATTERN = new RegExp(
  `\`([^\`]+)\`|(${KANJI}+(?:[${OKURI}]${KANJI}+)+)|(${KANJI}{2,})|([ァ-ヶー]{2,})|([A-Za-z][A-Za-z0-9_\\-]+)`, "gu");

// 題から語を取る。出てきた順に、重ならないように返す。
export function extractTerms(title) {
  const out = [];
  for (const match of String(title).matchAll(TERM_PATTERN)) {
    const word = match.slice(1).find(group => group);
    if (word && !out.includes(word)) out.push(word);
  }
  return out;
}

function markdownFiles(directory) {
  const found = [];
  let entries;
  try { entries = readdirSync(directory, { withFileTypes: true }); } catch { return found; }
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) found.push(...markdownFiles(path));
    else if (entry.isFile() && entry.name.endsWith(".md")) found.push(path);
  }
  return found;
}

// 一つのfileから、決定（論点N）の節と、論点の題を取る。code fenceの中の見出しは数えない。
function readDecisions(text, path) {
  const titles = new Map(), decisions = [];
  let fence = null, current = null;
  for (const line of text.split(/\r?\n/u)) {
    const fenceMatch = /^\s*(`{3,}|~{3,})/u.exec(line);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0];
      else if (fenceMatch[1][0] === fence) fence = null;
      if (current) current.lines.push(line);
      continue;
    }
    if (!fence) {
      const title = /^## 論点(\d+): (.*)$/u.exec(line);
      if (title) titles.set(title[1], title[2]);
      if (/^## /u.test(line) || /^### /u.test(line)) {
        if (current) decisions.push(current);
        current = null;
        const decision = /^### 決定（論点(\d+)）/u.exec(line);
        if (decision) current = { path, topic: Number(decision[1]), lines: [] };
        continue;
      }
    }
    if (current) current.lines.push(line);
  }
  if (current) decisions.push(current);
  return decisions.map(d => ({ path: d.path, topic: d.topic, title: titles.get(String(d.topic)) ?? "", body: d.lines.join("\n").trim() }));
}

// 前の決定を、珍しい語ほど重く数えて並べる。
export function searchPastDecisions({ root, exclude, terms }) {
  const base = resolve(root);
  const excluded = [exclude ?? []].flat().map(e => resolve(root, e));
  const wanted = [...new Set(terms)];
  const decisions = [];
  for (const path of markdownFiles(join(base, ".design-records")).sort()) {
    const name = basename(path);
    if (!name.includes("discussion") && name !== "implementation_review.md") continue;
    if (excluded.some(e => path === e || path.startsWith(e + sep))) continue;
    let text; try { text = readFileSync(path, "utf8"); } catch { continue; }
    for (const d of readDecisions(text, relative(base, path).split(sep).join("/"))) decisions.push(d);
  }
  const total = decisions.length;
  const weight = new Map();
  for (const term of wanted) {
    const hits = decisions.filter(d => d.body.includes(term) || d.title.includes(term)).length;
    weight.set(term, hits ? Math.log(total / hits) : 0);
  }
  const ranked = [];
  for (const d of decisions) {
    const inBody = wanted.filter(t => d.body.includes(t)), inTitle = wanted.filter(t => d.title.includes(t));
    if (!inBody.length && !inTitle.length) continue;
    const score = inBody.reduce((s, t) => s + weight.get(t), 0) + inTitle.reduce((s, t) => s + weight.get(t), 0);
    ranked.push({ path: d.path, topic: d.topic, title: d.title, matchedTerms: wanted.filter(t => inBody.includes(t) || inTitle.includes(t)), body: d.body, score, bodyHits: inBody.length });
  }
  ranked.sort((a, b) => (b.score - a.score) || (b.bodyHits - a.bodyHits) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0) || (a.topic - b.topic));
  return { terms: wanted, count: ranked.length, ranked: ranked.map(({ bodyHits, ...rest }) => rest) };
}

export const TOP_COUNT = 10;

export function formatResult(result) {
  const lines = [`探した語: ${result.terms.join("、")}`, `当たった件数: ${result.count} 件`, ""];
  const top = result.ranked.slice(0, TOP_COUNT), rest = result.ranked.slice(TOP_COUNT);
  lines.push(`## 上位 ${top.length} 件`, "");
  top.forEach((r, i) => {
    lines.push(`### ${i + 1}. \`${r.path}\` の論点${r.topic}「${r.title}」`, `当たった語: ${r.matchedTerms.join("、")}`, "", r.body, "");
  });
  if (rest.length) {
    lines.push(`## 11 件目から（${rest.length} 件）`, "");
    for (const r of rest) lines.push(`- \`${r.path}\` の論点${r.topic}「${r.title}」（当たった語: ${r.matchedTerms.join("、")}）`);
    lines.push("");
  }
  lines.push("## 検討記録に貼る節の下書き（各行の末尾に「使う（何に）」か「関係しない（理由）」を書く）", "",
    "##### 過去の作業の決定（script で探した結果）", "",
    `- 探した語: ${result.terms.join("、")}`, `- 当たった件数: ${result.count} 件`);
  for (const r of top) lines.push(`- \`${r.path}\` の論点${r.topic}「${r.title}」: `);
  return lines.join("\n") + "\n";
}

export function parseArguments(argv) {
  const options = { root: process.cwd(), exclude: [], terms: [], title: null };
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (["--root", "--exclude", "--term"].includes(key)) {
      const value = argv[++i];
      if (value === undefined) throw new Error(`${key} の値が無い`);
      if (key === "--root") options.root = value; else if (key === "--exclude") options.exclude.push(value); else options.terms.push(value);
    } else if (key.startsWith("--")) throw new Error(`無効引数: ${key}`);
    else options.title = key;
  }
  return options;
}

export function run(argv) {
  const options = parseArguments(argv);
  if (!options.title) throw new Error("使い方: node search-past-decisions.mjs [--root <path>] [--exclude <path>]... [--term <語>]... \"<論点の題>\"");
  const terms = [...extractTerms(options.title), ...options.terms];
  return formatResult(searchPastDecisions({ root: options.root, exclude: options.exclude, terms }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.stdout.write(run(process.argv.slice(2))); }
  catch (error) { process.stderr.write(`search-past-decisions: ${error.message}\n`); process.exitCode = 1; }
}
