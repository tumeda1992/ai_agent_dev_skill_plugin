#!/usr/bin/env node
// 論点を示す chat を、応答の終わりに決まりと照らす Stop hook。照らして止めるだけで、議論の記録も chat も書き換えない。
// 照らす項目と、止められた時の直し方は validate-topic-presentation.md が持つ。node の標準 module だけで書く。
import { readFileSync, readdirSync, statSync, existsSync, openSync, readSync, fstatSync, closeSync } from "node:fs";
import { resolve, join, dirname, basename, relative, sep } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { listResponses } from "../skills/task-design/facilitate-discussion/scripts/inspect-discussion.mjs";
import { extractTerms, searchPastDecisions } from "../skills/task-design/facilitate-discussion/scripts/search-past-decisions.mjs";

export const CHECK_ITEM_NAMES = ["重さと一往復に示す数", "前の作業の決定", "既にある物との比べ方", "比べる基準", "選択肢の記号", "再発防止の案の作り方"];

const MARKER = "[tumeda-dev: 論点の示し方の照らし]";
const REASON_HEAD = `${MARKER} 論点を示す chat が、次の決まりから外れた。`;
const FD = "skills/task-design/facilitate-discussion";
const CATALOG = "docs/development_standards/development_flow/comparison_with_existing.md";
const REFERENT = "docs/documentation_standards/referent_explicitness.md";
const EVERYDAY = "docs/documentation_standards/everyday_wording.md";
const PROPOSAL_TYPES = `${FD}/templates/proposal-sections/README.md`;
const OPTIONS = "docs/think_standards/making_and_choosing_options.md";
const CAUSE_OWNER = `${FD}/route-to-cause-owner.md`;
const NAMING_README = "docs/development_standards/naming/README.md";
const CONTEXT_FILE = ".agents/skills/tumeda-dev-plugin-context.md";
const CONTEXT_SECTION = "### 新しい物と比べる、既にある物の path";

// 項目ごとの、決まりの在りか（plugin の root からの path と見出し）。説明の file の表と同じ。
export const RULES = {
  "重さと一往復に示す数": [`${FD}/round-trip.md`, "論点に重さを付ける"],
  "前の作業の決定": [`${FD}/round-trip.md`, "根拠にする前例を探す"],
  "既にある物との比べ方": [CATALOG, "物の種類と、比べる既にある物"],
  "比べる基準": [OPTIONS, "補助: 提案には、相手が答えるのに要る情報を全て載せる"],
  "選択肢の記号": [OPTIONS, "補助: a/b/c または 1/2/3 で答えられる形式"],
  "再発防止の案の作り方": [CAUSE_OWNER, "再発防止の案を、誤りが起きた場面の一つずつから作る"],
};

const TRANSCRIPT_CHUNK = 1024 * 1024;
const TRANSCRIPT_LIMIT = 50 * 1024 * 1024;
const NONCONTENT_COMMANDS = new Set(["ls", "find", "stat", "wc", "test", "[", "mkdir", "touch", "cp", "mv", "rm", "ln", "chmod", "du", "cd", "echo", "true", "export"]);

// ---------- session の記録 ----------

function parseLine(text) { try { return JSON.parse(text); } catch { return null; } }

export function readTranscript(path) {
  const fd = openSync(path, "r");
  try {
    const size = fstatSync(fd).size;
    let sessionStart = null;
    const headBuffer = Buffer.alloc(Math.min(size, 256 * 1024));
    readSync(fd, headBuffer, 0, headBuffer.length, 0);
    for (const raw of headBuffer.toString("utf8").split("\n")) {
      const object = parseLine(raw);
      if (object?.timestamp) { sessionStart = Date.parse(object.timestamp); break; }
    }
    let position = size, carry = Buffer.alloc(0), readBytes = 0, boundary = false;
    const collected = [];
    while (position > 0 && !boundary && readBytes < TRANSCRIPT_LIMIT) {
      const length = Math.min(TRANSCRIPT_CHUNK, position);
      position -= length;
      const buffer = Buffer.alloc(length);
      readSync(fd, buffer, 0, length, position);
      readBytes += length;
      const all = Buffer.concat([buffer, carry]);
      let start = 0;
      if (position > 0) {
        const newline = all.indexOf(10);
        if (newline < 0) { carry = all; continue; }
        carry = all.subarray(0, newline);
        start = newline + 1;
      } else carry = Buffer.alloc(0);
      const lines = all.subarray(start).toString("utf8").split("\n");
      for (let i = lines.length - 1; i >= 0; i--) {
        if (!lines[i].trim()) continue;
        const object = parseLine(lines[i]);
        if (!object) continue;
        collected.push(object);
        if (object.type === "system" && object.subtype === "compact_boundary") { boundary = true; break; }
      }
    }
    return { lines: collected.reverse(), sessionStart, reachedBoundaryOrStart: boundary || position === 0 };
  } finally { closeSync(fd); }
}

function userText(object, { includeMeta = false } = {}) {
  if (object.type !== "user" || (object.isMeta && !includeMeta) || object.isSidechain) return null;
  const content = object.message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    if (content.some(block => block.type === "tool_result")) return null;
    return content.filter(block => block.type === "text").map(block => block.text).join("\n");
  }
  return null;
}
const isFeedback = text => text.startsWith("Stop hook feedback:");
function assistantTexts(object) {
  if (object.type !== "assistant") return [];
  const content = object.message?.content;
  if (typeof content === "string") return [content];
  return Array.isArray(content) ? content.filter(block => block.type === "text").map(block => block.text) : [];
}

function lastRealUserIndex(lines) {
  for (let i = lines.length - 1; i >= 0; i--) { const text = userText(lines[i]); if (text !== null && !isFeedback(text)) return i; }
  return -1;
}
function alreadyStopped(lines) {
  const from = lastRealUserIndex(lines);
  // hook の理由の行は、Claude Code が isMeta: true を付けて記録に書く。最後の利用者の発言を探す時は飛ばすが、一度止めたかを見分ける時は読む。
  return lines.slice(from + 1).some(object => { const text = userText(object, { includeMeta: true }); return text !== null && isFeedback(text) && text.includes(MARKER); });
}
function lastReplyMatches(lines, lastMessage) {
  const from = lastRealUserIndex(lines);
  const wanted = String(lastMessage ?? "").trim();
  return lines.slice(from + 1).some(object => assistantTexts(object).some(text => text.trim() === wanted));
}

// ---------- 開いた file の数え方 ----------

function expandVariables(text, variables) {
  let out = text;
  for (let i = 0; i < 3; i++) out = out.replace(/\$\{(\w+)\}|\$(\w+)/gu, (all, a, b) => variables.get(a ?? b) ?? all);
  return out;
}
function stripQuotes(token) { return token.replace(/^["']|["']$/gu, ""); }

export function bashCandidates(command, cwd, roots) {
  const variables = new Map();
  for (const match of command.matchAll(/(?:^|[\s;&|])([A-Za-z_]\w*)=("[^"]*"|'[^']*'|[^\s;&|]+)/gu)) variables.set(match[1], stripQuotes(match[2]));
  const candidates = new Set();
  let current = cwd;
  for (const raw of command.split(/&&|\|\||;|\||\n/u)) {
    let segment = expandVariables(raw.trim(), variables);
    segment = segment.replace(/^(?:[A-Za-z_]\w*=(?:"[^"]*"|'[^']*'|\S+)\s+)+/u, "");
    if (!segment) continue;
    const tokens = segment.split(/\s+/u).map(stripQuotes).filter(Boolean);
    const first = tokens[0];
    if (first === "cd" && tokens[1]) { current = resolve(current, tokens[1]); continue; }
    if (NONCONTENT_COMMANDS.has(first)) continue;
    for (const token of tokens.slice(1)) {
      if (token.startsWith("-") || !/[./]/u.test(token)) continue;
      if (token.startsWith("/")) candidates.add(resolve(token));
      else { candidates.add(resolve(current, token)); for (const root of roots) candidates.add(resolve(root, token)); }
    }
  }
  return [...candidates];
}

function openedPaths(lines, roots, fallbackCwd) {
  const paths = new Set();
  for (const object of lines) {
    if (object.type !== "assistant" || !Array.isArray(object.message?.content)) continue;
    for (const block of object.message.content) {
      if (block.type !== "tool_use") continue;
      if (block.name === "Read" && block.input?.file_path) paths.add(resolve(block.input.file_path));
      else if (block.name === "Bash" && typeof block.input?.command === "string") for (const path of bashCandidates(block.input.command, object.cwd ?? fallbackCwd, roots)) paths.add(path);
    }
  }
  return paths;
}

// target: { plugin: rel } | { plugin: rel, dir: true } | { abs } | { absDir }
function wasOpened(paths, target) {
  for (const path of paths) {
    if (target.abs && path === target.abs) return true;
    if (target.absDir && path.startsWith(target.absDir.replace(/\/?$/u, "/"))) return true;
    if (target.plugin) {
      if (target.dir) { const marker = `/${target.plugin.replace(/\/?$/u, "/")}`; const index = path.indexOf(marker); if (index >= 0 && path.slice(0, index).includes("tumeda-dev")) return true; }
      else if (path.endsWith(`/${target.plugin}`) && path.slice(0, path.length - target.plugin.length - 1).includes("tumeda-dev")) return true;
    }
  }
  return false;
}

// ---------- repository と議論の記録 ----------

function gitRoot(directory) {
  if (!directory || !existsSync(directory)) return null;
  const result = spawnSync("git", ["-C", directory, "rev-parse", "--show-toplevel"], { encoding: "utf8" });
  return result.status === 0 ? result.stdout.trim() : null;
}

function findRepositoryRoots(input, lines) {
  const directories = new Set([input.cwd]);
  for (const object of lines) {
    if (object.type !== "assistant" || !Array.isArray(object.message?.content)) continue;
    for (const block of object.message.content) {
      if (block.type !== "tool_use") continue;
      if (block.name === "Read" && block.input?.file_path) directories.add(dirname(block.input.file_path));
      if (block.name === "Bash" && typeof block.input?.command === "string") for (const match of block.input.command.matchAll(/(\/[\w.\-/]+)/gu)) directories.add(existsSync(match[1]) && statSync(match[1]).isDirectory() ? match[1] : dirname(match[1]));
    }
  }
  const roots = new Set();
  const cache = new Map();
  for (const directory of directories) {
    let root = null;
    for (let d = directory; d && d !== dirname(d); d = dirname(d)) { if (cache.has(d)) { root = cache.get(d); break; } if (existsSync(d)) { root = gitRoot(d); cache.set(d, root); break; } }
    if (root) roots.add(root);
  }
  return [...roots].filter(root => existsSync(join(root, ".design-records")));
}

function markdownFiles(directory, out = []) {
  let entries; try { entries = readdirSync(directory, { withFileTypes: true }); } catch { return out; }
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) markdownFiles(path, out); else if (entry.isFile() && entry.name.endsWith(".md")) out.push(path);
  }
  return out;
}

function headingsOf(lines) {
  const headings = []; let fence = null;
  lines.forEach((line, index) => {
    const mark = /^\s*(`{3,}|~{3,})/u.exec(line);
    if (mark) { if (!fence) fence = mark[1][0]; else if (mark[1][0] === fence) fence = null; return; }
    if (fence) return;
    const heading = /^(#{1,6})\s+(.*?)\s*$/u.exec(line);
    if (heading) headings.push({ line: index, depth: heading[1].length, title: heading[2] });
  });
  return headings;
}
function sectionLines(lines, headings, heading) {
  const next = headings.find(h => h.line > heading.line && h.depth <= heading.depth);
  return lines.slice(heading.line + 1, next ? next.line : lines.length);
}

function recordOf(file) {
  const parent = dirname(file);
  if (existsSync(join(parent, `${basename(parent)}.md`))) return { directory: dirname(parent), name: `${basename(parent)}.md`, work: dirname(parent) };
  return { directory: parent, name: basename(file), work: parent };
}

// 示した論点を見分ける。exchangeStart・sessionStart はミリ秒。
function findPresented(roots, chat, exchangeStart, sessionStart) {
  const named = new Set([...chat.matchAll(/論点(\d+)/gu)].map(m => Number(m[1])));
  const presented = [], problems = [];
  const cache = new Map();
  for (const root of roots) {
    for (const file of markdownFiles(join(root, ".design-records"))) {
      let mtime; try { mtime = statSync(file).mtimeMs; } catch { continue; }
      if (sessionStart !== null && mtime < sessionStart) continue;
      const record = recordOf(file);
      const key = `${record.directory}\0${record.name}`;
      if (!cache.has(key)) { try { cache.set(key, listResponses(record.directory, record.name)); } catch (error) { cache.set(key, null); problems.push(`議論の記録を読めない（${relative(root, file)}: ${error.message}）`); } }
      const responses = cache.get(key);
      if (!responses) continue;
      const own = responses.filter(r => r.file === basename(file) && r.original === "");
      const latest = new Map();
      for (const response of own) { const before = latest.get(response.topic); if (!before || (response.iteration ?? -1) >= (before.iteration ?? -1)) latest.set(response.topic, response); }
      for (const response of latest.values()) {
        const inExchange = exchangeStart === null || mtime >= exchangeStart;
        if (inExchange || named.has(response.topic)) presented.push({ root, file, record, topic: response.topic, iteration: response.iteration ?? 0, heading: response.heading });
      }
    }
  }
  return { presented, problems };
}

// 論点の節を読む。
function readTopic(presented) {
  const lines = readFileSync(presented.file, "utf8").split(/\r?\n/u);
  const headings = headingsOf(lines);
  const topicHeading = headings.find(h => h.depth <= 3 && new RegExp(`^論点${presented.topic}[:：]`, "u").test(h.title));
  if (!topicHeading) return null;
  const topicLines = sectionLines(lines, headings, { ...topicHeading, depth: 2 });
  const body = topicLines.join("\n");
  const sub = headingsOf(topicLines);
  const metadata = (label) => new RegExp(`^\\*\\*${label}[:：]\\*\\*\\s*(.*)$`, "mu").exec(body)?.[1]?.trim() ?? null;
  const iterationPattern = `イテレーション${presented.iteration}`;
  const round = sub.find(h => h.depth === 3 && h.title.startsWith(`${iterationPattern}（論点${presented.topic}）`));
  const roundText = round ? sectionLines(topicLines, sub, round).join("\n") : "";
  const kindMatch = /^(提案|認識合わせ|変更内容|提示)(\d*)へ/u.exec(presented.heading);
  const proposalHeading = kindMatch && sub.find(h => h.depth >= 4 && h.title.startsWith(`${kindMatch[1]}${kindMatch[2]}（論点${presented.topic}`));
  const proposal = proposalHeading ? sectionLines(topicLines, sub, proposalHeading).join("\n") : "";
  const consideringHeading = sub.find(h => h.depth >= 4 && h.title.includes("検討記録") && h.title.includes(`論点${presented.topic}`) && h.title.includes(iterationPattern));
  const consideringLines = consideringHeading ? sectionLines(topicLines, sub, consideringHeading) : [];
  return {
    title: new RegExp(`^論点${presented.topic}[:：]\\s*(.*)$`, "u").exec(topicHeading.title)?.[1] ?? "",
    weight: metadata("重さ"), kind: metadata("種別"), proposal, proposalKind: kindMatch?.[1] ?? "提案",
    roundText, considering: consideringLines.join("\n"), consideringLines, hasProposal: Boolean(proposalHeading),
  };
}

// ---------- 項目 ----------

const STAGES = ["一つずつ考える", "まとめて考える", "確かめるだけ"];

function checkWeight(items) {
  const findings = [];
  const units = [];
  for (const item of items) {
    const stage = STAGES.find(s => item.info.weight?.startsWith(s));
    const judged = /判定した回[:：]\s*イテレーション(\d+)/u.exec(item.info.weight ?? "");
    if (!item.info.weight) findings.push({ item: "重さと一往復に示す数", at: item, text: "論点に「**重さ:**」の行が無い" });
    else if (!stage) findings.push({ item: "重さと一往復に示す数", at: item, text: `「**重さ:**」の段が、一つずつ考える・まとめて考える・確かめるだけのどれでもない` });
    else if (!judged) findings.push({ item: "重さと一往復に示す数", at: item, text: "「**重さ:**」に「判定した回: イテレーションI」が無い" });
    else if (Number(judged[1]) !== item.presented.iteration) findings.push({ item: "重さと一往復に示す数", at: item, text: `判定した回（イテレーション${judged[1]}）が、示す回（イテレーション${item.presented.iteration}）と違う` });
    item.stage = stage ?? "まとめて考える";
  }
  const spread = new Map(); // 元の論点 → 波及先
  const grouped = new Set();
  for (const item of items) {
    const mark = /\*\*横展開[:：]\*\*\s*論点(\d+)/u.exec(item.info.roundText);
    const origin = mark && items.find(other => other.presented.topic === Number(mark[1]) && other !== item);
    if (origin) { grouped.add(item); if (!spread.has(origin)) spread.set(origin, []); spread.get(origin).push(item); }
  }
  for (const item of items) if (!grouped.has(item)) units.push({ item, repeated: item.presented.iteration >= 1 || spread.has(item) });
  const total = units.length;
  const names = items.map(i => `論点${i.presented.topic}`).join("・");
  const repeated = units.find(u => u.repeated && total > 1);
  const alone = units.find(u => u.item.stage === "一つずつ考える" && !u.repeated && total > 1);
  const hasMulti = units.some(u => u.item.stage === "まとめて考える");
  if (repeated) findings.push({ item: "重さと一往復に示す数", at: repeated.item, text: `回を重ねた論点が、他の論点（${names}）と一緒に示された` });
  else if (alone) findings.push({ item: "重さと一往復に示す数", at: alone.item, text: `一つずつ考える論点が、他の論点（${names}）と一緒に示された` });
  else if (hasMulti && total > 3) findings.push({ item: "重さと一往復に示す数", at: units[0].item, text: `まとめて考える論点を含む往復に、${total}つ示した（上限は3つ。${names}）` });
  else if (total > 5) findings.push({ item: "重さと一往復に示す数", at: units[0].item, text: `${total}つ示した（上限は5つ。${names}）` });
  return findings;
}

function parseTable(lines) {
  const rows = [];
  let inTable = false;
  for (const line of lines) {
    if (/^\s*\|/u.test(line)) {
      inTable = true;
      const cells = line.trim().replace(/^\||\|$/gu, "").split("|").map(c => c.trim());
      if (cells.every(c => /^:?-{2,}:?$/u.test(c))) continue;
      rows.push(cells);
    } else if (inTable) break;
  }
  return rows.slice(1); // 見出しの行を除く
}

function checkPreviousDecisions(item, root) {
  const findings = [];
  const where = { item: "前の作業の決定", at: item };
  if (item.presented.iteration !== 0) return findings;
  const lines = item.info.consideringLines;
  const index = lines.findIndex(l => /^#{5,6}\s+過去の作業の決定（script で探した結果）/u.test(l));
  if (index < 0) return [{ ...where, text: "検討記録に「過去の作業の決定（script で探した結果）」の節が無い" }];
  const rest = lines.slice(index + 1);
  const end = rest.findIndex(l => /^#{1,6}\s/u.test(l));
  const section = end < 0 ? rest : rest.slice(0, end);
  const termsLine = section.find(l => /^-\s*探した語[:：]/u.test(l));
  const searched = termsLine ? termsLine.replace(/^-\s*探した語[:：]\s*/u, "").split(/[、,]/u).map(s => s.trim()).filter(Boolean) : [];
  const required = extractTerms(item.info.title);
  const missing = required.filter(term => !searched.includes(term));
  if (!termsLine) findings.push({ ...where, text: "節に「探した語」の行が無い" });
  else if (missing.length) findings.push({ ...where, text: `「探した語」に、論点の題から取れる語が欠けている（${missing.join("、")}）` });
  const decisionLines = section.filter(l => /^-\s*`[^`]+`\s*の論点\d+/u.test(l));
  const listed = decisionLines.map(l => { const m = /^-\s*`([^`]+)`\s*の論点(\d+)/u.exec(l); return `${m[1]}#${m[2]}`; });
  const rerun = searchPastDecisions({ root, exclude: item.presented.record.work, terms: searched.length ? searched : required });
  const wanted = rerun.ranked.slice(0, 10).map(r => `${r.path}#${r.topic}`);
  if (wanted.length !== listed.length || wanted.some(w => !listed.includes(w))) findings.push({ ...where, text: `節の行が、「探した語」で script を走らせ直した上位 10 件（${wanted.length} 件）と違う` });
  for (const line of decisionLines) {
    const verdict = /:\s*(使う|関係しない)（([^）]*)）\s*$/u.exec(line);
    if (!verdict || !verdict[2].trim()) { findings.push({ ...where, text: "節の行に「使う（…）」か「関係しない（…）」が無いか、括弧の中が空" }); break; }
  }
  return findings;
}

function loadCatalog(pluginRoot) {
  const path = join(pluginRoot, CATALOG);
  if (!existsSync(path)) return null;
  const rows = parseTable(readFileSync(path, "utf8").split(/\r?\n/u).slice(readFileSync(path, "utf8").split(/\r?\n/u).findIndex(l => l.startsWith("## 物の種類"))));
  const kinds = rows.map(cells => {
    const short = cells[0].replace(/（.*$/u, "").trim();
    const links = [...(cells[3] ?? "").matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/gu)].map(m => relative(pluginRoot, resolve(dirname(path), m[1])).split(sep).join("/"));
    return { short, full: cells[0], links };
  });
  return kinds;
}

function loadRepositoryPaths(root) {
  const path = join(root, CONTEXT_FILE);
  if (!existsSync(path)) return null;
  const lines = readFileSync(path, "utf8").split(/\r?\n/u);
  const start = lines.findIndex(l => l.trim() === CONTEXT_SECTION);
  if (start < 0) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex(l => /^#{1,3}\s/u.test(l));
  const rows = parseTable(end < 0 ? rest : rest.slice(0, end));
  const map = new Map();
  for (const cells of rows) {
    const paths = [...(cells[1] ?? "").matchAll(/`([^`]+)`/gu)].map(m => m[1]);
    map.set(cells[0].replace(/（.*$/u, "").trim(), paths);
  }
  return map;
}

function existsInRepository(root, name) {
  if (existsSync(join(root, name))) return true;
  const result = spawnSync("git", ["-C", root, "grep", "-F", "-q", "-e", name, "--", ".", ":!.design-records"], { encoding: "utf8" });
  if (result.status === 0) return true;
  if (result.status === 1) return false;
  return walkFor(root, name);
}
function walkFor(directory, needle) {
  let entries; try { entries = readdirSync(directory, { withFileTypes: true }); } catch { return false; }
  for (const entry of entries) {
    if ([".git", "node_modules", ".design-records"].includes(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) { if (walkFor(path, needle)) return true; }
    else { try { if (statSync(path).size < 2_000_000 && readFileSync(path, "utf8").includes(needle)) return true; } catch { /* 読めない file は飛ばす */ } }
  }
  return false;
}

function codeNames(text) {
  const stripped = text.replace(/^\s*(`{3,}|~{3,})[\s\S]*?^\s*\1\s*$/gmu, "");
  const names = new Set();
  for (const match of stripped.matchAll(/`([^`\s]+)`/gu)) {
    const name = match[1];
    if (/[<>{}*$|()\[\]]/u.test(name) || name.startsWith("-") || /^\d[\d.]*$/u.test(name) || name.length < 2) continue;
    names.add(name);
  }
  return [...names];
}

function pathTokens(cell) {
  const backticked = [...cell.matchAll(/`([^`]+)`/gu)].map(m => m[1]);
  const tokens = backticked.length ? backticked : cell.split(/[、,]/u).map(s => s.trim());
  return tokens.filter(t => /[/.]/u.test(t) && !/\s/u.test(t));
}

function repoTarget(root, token) {
  const abs = token.startsWith("/") ? resolve(token) : resolve(root, token);
  return token.endsWith("/") ? { absDir: abs } : { abs };
}

function checkCatalog(item, ctx) {
  const findings = [], notices = [];
  const where = { item: "既にある物との比べ方", at: item };
  const { root, pluginRoot, chat, exchangeOpened, summaryOpened, catalog } = ctx;
  if (!catalog) { notices.push({ item: "既にある物との比べ方", text: "カタログの file を読めない" }); return { findings, notices }; }
  const names = codeNames(`${chat}\n${item.info.proposal}`).filter(name => !existsInRepository(root, name));
  const heading = item.info.consideringLines.findIndex(l => /^#{4,6}\s+案に出る名前と、比べた既にある物/u.test(l));
  let rows = [];
  if (heading >= 0) rows = parseTable(item.info.consideringLines.slice(heading + 1));
  else {
    const loose = item.info.considering.split(/\r?\n/u);
    const at = loose.findIndex(l => l.includes("案に出る名前と、比べた既にある物"));
    if (at >= 0) rows = parseTable(loose.slice(at + 1));
  }
  const tableNames = new Set(rows.map(r => r[0].replace(/`/gu, "").trim()));
  if (names.length && heading < 0 && !rows.length) findings.push({ ...where, text: `検討記録に「案に出る名前と、比べた既にある物」の表が無い（表に無い名前: ${names.join("、")}）` });
  else { const absent = names.filter(n => !tableNames.has(n)); if (absent.length) findings.push({ ...where, text: `案に出る新しい名前が、表の「名前」に無い（${absent.join("、")}）` }); }
  const repositoryPaths = loadRepositoryPaths(root);
  let usedCatalogKind = false, flowRow = false, nonExternal = false;
  for (const row of rows) {
    const label = row[1] ?? "";
    if (/採らなかった案|repository の外/u.test(label)) { if (/採らなかった案/u.test(label)) { /* 比べる物は無い */ } continue; }
    nonExternal = true;
    const outside = /カタログに無い種類/u.test(label);
    const kind = ctx.catalog.find(k => label.startsWith(k.short));
    if (!kind && !outside) { findings.push({ ...where, text: `表の「${row[0]}」の種類「${label}」が、カタログの種類のどれでもない` }); continue; }
    if (kind) {
      usedCatalogKind = true;
      if (kind.short === "処理の流れ") flowRow = true;
      for (const rel of kind.links) {
        if (!rel) continue;
        const isReadme = rel.endsWith("README.md");
        const target = isReadme ? { plugin: dirname(rel), dir: true } : { plugin: rel };
        if (!wasOpened(summaryOpened, target)) { findings.push({ ...where, text: `種類「${kind.short}」の標準（${rel}）を、最後の要約の後に開いていない` }); }
      }
      if (repositoryPaths === null) notices.push({ item: "既にある物との比べ方", text: "repository の文脈に「新しい物と比べる、既にある物の path」の節が無く、その path を照らせない" });
      else if (!repositoryPaths.has(kind.short)) notices.push({ item: "既にある物との比べ方", text: `repository の文脈に種類「${kind.short}」の行が無く、その path を照らせない` });
      else for (const path of repositoryPaths.get(kind.short)) if (!wasOpened(exchangeOpened, repoTarget(root, path))) findings.push({ ...where, text: `種類「${kind.short}」の repository の path（${path}）を、この往復で開いていない` });
    }
    for (const token of pathTokens(row[2] ?? "")) if (!wasOpened(exchangeOpened, repoTarget(root, token))) findings.push({ ...where, text: `表の「${row[0]}」が比べた物（${token}）を、この往復で開いていない` });
  }
  if (usedCatalogKind && !/既にある同じ種類の物と比べた結果/u.test(item.info.proposal)) findings.push({ ...where, text: "提案に「既にある同じ種類の物と比べた結果」の表が無い" });
  if (/決定で変わる[^\n]*design\.md[^\n]*操作フロー/u.test(item.info.considering) && !flowRow) findings.push({ ...where, text: "決定で変わる節が操作フローなのに、表に「処理の流れ」の行が無い" });
  if (nonExternal && !wasOpened(summaryOpened, { plugin: NAMING_README })) findings.push({ ...where, text: `${NAMING_README} を、最後の要約の後に開いていない` });
  for (const rel of [CATALOG, REFERENT, EVERYDAY, PROPOSAL_TYPES]) if (!wasOpened(summaryOpened, { plugin: rel })) findings.push({ ...where, text: `${rel} を、最後の要約の後に開いていない` });
  return { findings, notices };
}

function optionCount(proposal) {
  return proposal.split(/\r?\n/u).filter(l => /^(?:[-*]\s+\*\*|#{5}\s+)?\(?[a-z]\.\s/u.test(l.trim()) || /^(?:[-*]\s+\*\*|#{5}\s+)[a-z]\.\s/u.test(l.trim())).length;
}

function checkCriteria(item, ctx) {
  const where = { item: "比べる基準", at: item };
  if (item.info.proposalKind !== "提案" || optionCount(item.info.proposal) < 2) return [];
  const findings = [];
  if (!/^#{5,6}\s+比べる基準/mu.test(item.info.proposal)) findings.push({ ...where, text: "案が二つ以上あるのに、提案に「##### 比べる基準」の節が無い" });
  if (!ctx.chat.includes("比べる基準")) findings.push({ ...where, text: "案が二つ以上あるのに、chat に「比べる基準」の語が無い" });
  if (!wasOpened(ctx.summaryOpened, { plugin: OPTIONS })) findings.push({ ...where, text: `${OPTIONS} を、最後の要約の後に開いていない` });
  return findings;
}

const ROMAN = /^[\s]*(?:[-*]\s+)?(?:\*\*)?\s*((?:x|ix|iv|v?i{1,3}|x{1,2}i{0,3})\.\s|[ⅰ-ⅹⅠ-Ⅹ]|[①-⑳])/u;
function checkSymbols(items, chat) {
  const findings = [];
  let fence = null, current = null;
  for (const line of chat.split(/\r?\n/u)) {
    const mark = /^\s*(`{3,}|~{3,})/u.exec(line);
    if (mark) { if (!fence) fence = mark[1][0]; else if (mark[1][0] === fence) fence = null; continue; }
    if (fence || /^\s*>/u.test(line)) continue;
    const named = /論点(\d+)/u.exec(line);
    if (named) current = Number(named[1]);
    const hit = ROMAN.exec(line);
    if (hit) {
      const symbol = hit[1].trim();
      const topic = current ?? items[0]?.presented.topic;
      const target = items.find(i => i.presented.topic === topic) ?? items[0];
      findings.push({ item: "選択肢の記号", at: target, text: `行の頭に打てない記号「${symbol}」がある（${line.trim().slice(0, 30)}）` });
    }
  }
  return findings;
}

function checkRecurrence(item, ctx) {
  if (!/認識齟齬/u.test(item.info.kind ?? "")) return [];
  if (wasOpened(ctx.summaryOpened, { plugin: CAUSE_OWNER })) return [];
  return [{ item: "再発防止の案の作り方", at: item, text: `種別が認識齟齬の論点で、${CAUSE_OWNER} を最後の要約の後に開いていない` }];
}

// ---------- 入口 ----------

function describe(at) { return `論点${at.presented.topic}・${at.info.proposalKind}${at.presented.iteration}`; }

function buildReason(findings, unavailable, pluginRoot) {
  const lines = [REASON_HEAD];
  for (const f of findings) {
    const [file, heading] = RULES[f.item];
    lines.push(`- 項目「${f.item}」（${describe(f.at)}）: ${f.text}。決まり: ${join(pluginRoot, file)} の「${heading}」`);
  }
  if (unavailable.length) lines.push(`照らせなかった項目: ${unavailable.map(u => `${u.item}（${u.text}）`).join("、")}`);
  lines.push(`直し方: ${join(pluginRoot, "hooks", "validate-topic-presentation.md")} の「止められた時の直し方」を読み、外れた項目の決まりを開いて読み直し、議論の記録と chat を直して答え直す。`);
  return lines.join("\n");
}

function unavailableMessage(unavailable) {
  return `tumeda-dev の hook: 次の項目を照らせなかった: ${unavailable.map(u => `${u.item}（${u.text}）`).join("、")}`;
}

export function validateTopicPresentation(input, locations) {
  const pluginRoot = locations.pluginRoot;
  try {
    const chat = input.last_assistant_message ?? "";
    let transcript = null;
    try { transcript = input.transcript_path && existsSync(input.transcript_path) ? readTranscript(input.transcript_path) : null; }
    catch (error) { return { systemMessage: unavailableMessage([{ item: "全部", text: `session の記録を読めない: ${error.message}` }]) }; }
    const lines = transcript?.lines ?? [];
    const roots = locations.repositoryRoots ?? findRepositoryRoots(input, lines);
    if (!roots.length) return null;
    // 探す repository は、.design-records/ を持つ物だけ
    const searchable = roots.filter(root => existsSync(join(root, ".design-records")));
    if (!searchable.length) return null;

    const unavailable = [];
    const readable = transcript && transcript.reachedBoundaryOrStart && lastReplyMatches(lines, chat);
    let exchangeIndex = lines.findIndex(o => o.promptId && o.promptId === input.prompt_id);
    if (exchangeIndex < 0) exchangeIndex = Math.max(0, lastRealUserIndex(lines));
    const exchangeLines = lines.slice(exchangeIndex);
    const exchangeStart = lines.slice(exchangeIndex).find(o => o.timestamp)?.timestamp;
    const exchangeMs = exchangeStart ? Date.parse(exchangeStart) : null;
    const { presented, problems } = findPresented(searchable, chat, exchangeMs, transcript?.sessionStart ?? null);
    if (!presented.length) return problems.length ? { systemMessage: unavailableMessage([{ item: "全部", text: problems[0] }]) } : null;

    const items = [];
    for (const p of presented) { try { const info = readTopic(p); if (info) items.push({ presented: p, info }); else problems.push(`論点${p.topic}の節を読めない`); } catch (error) { problems.push(`論点${p.topic}の節を読めない（${error.message}）`); } }
    if (!items.length) return { systemMessage: unavailableMessage([{ item: "全部", text: problems[0] ?? "議論の記録を読めない" }]) };

    const findings = [];
    findings.push(...checkWeight(items));
    for (const item of items) findings.push(...checkPreviousDecisions(item, item.presented.root));
    let summaryOpened = null, exchangeOpened = null;
    if (readable) { summaryOpened = openedPaths(lines, searchable, input.cwd); exchangeOpened = openedPaths(exchangeLines, searchable, input.cwd); }
    else for (const name of ["既にある物との比べ方", "比べる基準", "再発防止の案の作り方"]) unavailable.push({ item: name, text: !transcript ? "session の記録が無い" : !transcript.reachedBoundaryOrStart ? "要約の境目が無いまま 50 MB を超えた" : "記録の最後の返答が last_assistant_message と違う" });
    const catalog = loadCatalog(pluginRoot);
    for (const item of items) {
      if (readable) {
        const ctx = { root: item.presented.root, pluginRoot, chat, summaryOpened, exchangeOpened, catalog };
        const result = checkCatalog(item, ctx);
        findings.push(...result.findings);
        for (const notice of result.notices) if (!unavailable.some(u => u.text === notice.text)) unavailable.push(notice);
        findings.push(...checkCriteria(item, ctx));
        findings.push(...checkRecurrence(item, ctx));
      }
    }
    findings.push(...checkSymbols(items, chat));
    for (const text of problems) unavailable.push({ item: "議論の記録を読む項目", text });

    if (findings.length) {
      if (alreadyStopped(lines)) return { systemMessage: `tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: ${[...new Set(findings.map(f => `${f.item}（論点${f.at.presented.topic}）`))].join("、")}` };
      return { decision: "block", reason: buildReason(findings, unavailable, pluginRoot) };
    }
    if (unavailable.length) return { systemMessage: unavailableMessage(unavailable) };
    return null;
  } catch (error) {
    return { systemMessage: unavailableMessage([{ item: "全部", text: `script の誤り: ${error.message}` }]) };
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let output = null;
  try {
    const input = JSON.parse(readFileSync(0, "utf8"));
    output = validateTopicPresentation(input, { pluginRoot: resolve(dirname(fileURLToPath(import.meta.url)), "..") });
  } catch (error) {
    output = { systemMessage: unavailableMessage([{ item: "全部", text: `script の誤り: ${error.message}` }]) };
  }
  if (output) process.stdout.write(`${JSON.stringify(output)}\n`);
  process.exitCode = 0;
}
