import { existsSync, lstatSync, readFileSync, readdirSync, readlinkSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "../..");
const pluginRoot = "plugins/tumeda-dev";
const failures = [];

function read(relativePath) {
  try {
    return readFileSync(resolve(root, relativePath), "utf8");
  } catch (error) {
    failures.push(`${relativePath}: 読み込み失敗: ${error.message}`);
    return "";
  }
}

function readJson(relativePath) {
  const source = read(relativePath);
  if (!source) return undefined;

  try {
    return JSON.parse(source);
  } catch (error) {
    failures.push(`${relativePath}: JSON parse失敗: ${error.message}`);
    return undefined;
  }
}

function requireText(relativePath, expected, label = expected) {
  const source = read(relativePath);
  if (!source.includes(expected)) {
    failures.push(`${relativePath}: 必須項目「${label}」がない`);
  }
}

function requirePattern(relativePath, pattern, label) {
  const source = read(relativePath);
  if (!pattern.test(source)) {
    failures.push(`${relativePath}: 必須項目「${label}」がない`);
  }
}

function forbidText(relativePath, forbidden, label = forbidden) {
  const source = read(relativePath);
  if (source.includes(forbidden)) {
    failures.push(`${relativePath}: 禁止項目「${label}」が残っている`);
  }
}

function requireOrderedText(relativePath, expectedItems, label) {
  const source = read(relativePath);
  let previousIndex = -1;
  for (const expected of expectedItems) {
    const index = source.indexOf(expected);
    if (index === -1 || index <= previousIndex) {
      failures.push(`${relativePath}: 必須順序「${label}」を満たさない`);
      return;
    }
    previousIndex = index;
  }
}

function requireExists(relativePath) {
  if (!existsSync(resolve(root, relativePath))) {
    failures.push(`${relativePath}: 必須pathが存在しない`);
  }
}

function requireAbsent(relativePath) {
  if (existsSync(resolve(root, relativePath))) {
    failures.push(`${relativePath}: 削除済みであるべき旧pathが残っている`);
  }
}

function requireFrontmatter(relativePath, expected) {
  const source = read(relativePath);
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---/u)?.[1] ?? "";
  if (!frontmatter.includes(expected)) {
    failures.push(`${relativePath}: frontmatter必須項目「${expected}」がない`);
  }
}

function requireFields(relativePath, value, fields) {
  if (!value) return;
  for (const field of fields) {
    if (!(field in value)) {
      failures.push(`${relativePath}: 必須field「${field}」がない`);
    }
  }
}

const codexManifestPath = `${pluginRoot}/.codex-plugin/plugin.json`;
const claudeManifestPath = `${pluginRoot}/.claude-plugin/plugin.json`;
const codexManifest = readJson(codexManifestPath);
const claudeManifest = readJson(claudeManifestPath);
const marketplace = readJson(".claude-plugin/marketplace.json");
const codexMarketplace = readJson(".agents/plugins/marketplace.json");
const expectedRelease = "10.5.0";
const claudePlugin = marketplace?.plugins?.find(
  (plugin) => plugin.name === "tumeda-dev",
);
const codexPlugin = codexMarketplace?.plugins?.find(
  (plugin) => plugin.name === "tumeda-dev",
);

if (codexManifest && claudeManifest && marketplace && claudePlugin) {
  const versions = [
    codexManifest.version,
    claudeManifest.version,
    marketplace.version,
    claudePlugin.version,
  ];
  if (versions.some((version) => typeof version !== "string")) {
    failures.push("manifest: version宣言が4箇所すべてstringではない");
  } else if (new Set(versions).size !== 1) {
    failures.push(`manifest: version不一致: ${versions.join(", ")}`);
  } else if (versions[0] !== expectedRelease) {
    failures.push(
      `manifest: release期待値は${expectedRelease}、実際は${versions[0]}`,
    );
  }
}

if (codexManifest?.name !== "tumeda-dev") {
  failures.push(`${codexManifestPath}: nameはtumeda-devでなければならない`);
}
if (codexManifest?.skills !== "./skills/") {
  failures.push(`${codexManifestPath}: skillsは./skills/でなければならない`);
}
if (claudeManifest?.name !== "tumeda-dev") {
  failures.push(`${claudeManifestPath}: nameはtumeda-devでなければならない`);
}
if (!claudePlugin) {
  failures.push(".claude-plugin/marketplace.json: name: tumeda-devのentryがない");
} else if (claudePlugin.source !== "./plugins/tumeda-dev") {
  failures.push(".claude-plugin/marketplace.json: tumeda-dev sourceは./plugins/tumeda-devでなければならない");
}
if (!codexPlugin) {
  failures.push(".agents/plugins/marketplace.json: name: tumeda-devのentryがない");
} else if (codexPlugin.source?.path !== "./plugins/tumeda-dev") {
  failures.push(".agents/plugins/marketplace.json: tumeda-dev source pathは./plugins/tumeda-devでなければならない");
}
for (const legacyPath of [
  ".codex-plugin/plugin.json",
  ".claude-plugin/plugin.json",
  "skills",
]) {
  if (existsSync(resolve(root, legacyPath))) {
    failures.push(`${legacyPath}: 旧root pathが残っている`);
  }
}

// skill の directory は、skills/ の直下か、群（SKILL.md を持たない directory）の下にある。名前から directory を引く。
const skillsRootPath = resolve(root, pluginRoot, "skills");
const skillDirs = new Map();
const skillGroupNames = [];
for (const entry of readdirSync(skillsRootPath, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
  if (existsSync(resolve(skillsRootPath, entry.name, "SKILL.md"))) {
    skillDirs.set(entry.name, entry.name);
    continue;
  }
  skillGroupNames.push(entry.name);
  for (const child of readdirSync(resolve(skillsRootPath, entry.name), { withFileTypes: true })) {
    if (child.isDirectory() && !child.name.startsWith(".") && existsSync(resolve(skillsRootPath, entry.name, child.name, "SKILL.md"))) {
      skillDirs.set(child.name, `${entry.name}/${child.name}`);
    }
  }
}
const skillPath = (relativePath) => {
  const [name, ...rest] = relativePath.split("/");
  return [`${pluginRoot}/skills/${skillDirs.get(name) ?? name}`, ...rest].join("/");
};
// Claude Code は既定の skills/ を 1 階層しか見ないため、群は manifest の skills に並べる。群を足したら manifest にも足す。
{
  const claudeManifest = JSON.parse(readFileSync(resolve(root, pluginRoot, ".claude-plugin/plugin.json"), "utf8"));
  const listed = (Array.isArray(claudeManifest.skills) ? claudeManifest.skills : claudeManifest.skills ? [claudeManifest.skills] : [])
    .map((path) => path.replace(/^\.\/skills\//, "").replace(/\/$/, ""));
  for (const group of skillGroupNames) {
    if (!listed.includes(group)) failures.push(`${pluginRoot}/.claude-plugin/plugin.json: skillsに群 ./skills/${group}/ が無い`);
  }
  for (const group of listed) {
    if (!skillGroupNames.includes(group)) failures.push(`${pluginRoot}/.claude-plugin/plugin.json: skillsの ./skills/${group}/ に対応する群が無い`);
  }
}
// hook は Claude Code だけで動かす。設定は plugin.json の hooks が名指す file に置き、Codex が既定で読む hooks/hooks.json は置かない。
{
  const claudeManifest = JSON.parse(readFileSync(resolve(root, pluginRoot, ".claude-plugin/plugin.json"), "utf8"));
  if (typeof claudeManifest.hooks !== "string") failures.push(`${pluginRoot}/.claude-plugin/plugin.json: hooks が hook の設定 file を名指していない`);
  else if (!existsSync(resolve(root, pluginRoot, claudeManifest.hooks))) failures.push(`${pluginRoot}/.claude-plugin/plugin.json: hooks が名指す ${claudeManifest.hooks} が無い`);
  if (existsSync(resolve(root, pluginRoot, "hooks/hooks.json"))) failures.push(`${pluginRoot}/hooks/hooks.json: Codex が既定で読むため置かない。hook の設定は plugin.json の hooks が名指す file に置く`);
}
// hook の説明の file と、hook の script と、決まりの file の対応（項目の一対一、link 先の file と見出し、決まりのそばの戻る一行）。
{
  const guidePath = `${pluginRoot}/hooks/validate-topic-presentation.md`;
  const guideText = existsSync(resolve(root, guidePath)) ? readFileSync(resolve(root, guidePath), "utf8") : "";
  const { CHECK_ITEM_NAMES } = await import(pathToFileURL(resolve(root, pluginRoot, "hooks/validate-topic-presentation.mjs")).href);
  const guideLines = guideText.split(/\r?\n/u);
  const tableStart = guideLines.findIndex((line, index) => index > guideLines.findIndex((l) => l.trim() === "## 項目の一覧") && line.startsWith("|"));
  const tableRows = [];
  for (let i = tableStart; i >= 0 && i < guideLines.length && guideLines[i].startsWith("|"); i++) {
    const cells = guideLines[i].trim().replace(/^\||\|$/gu, "").split("|").map((cell) => cell.trim());
    if (!cells.every((cell) => /^:?-{2,}:?$/u.test(cell))) tableRows.push(cells);
  }
  const guideItems = tableRows.slice(1).map((cells) => cells[0]);
  if (JSON.stringify([...guideItems].sort()) !== JSON.stringify([...CHECK_ITEM_NAMES].sort())) {
    failures.push(`${guidePath}: 「項目の一覧」の項目 [${guideItems.join("、")}] が、script の CHECK_ITEM_NAMES [${CHECK_ITEM_NAMES.join("、")}] と一対一でない`);
  }
  const githubAnchor = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/gu, "-");
  for (const cells of tableRows.slice(1)) {
    for (const match of (cells[2] ?? "").matchAll(/\]\(([^)#]+)(?:#([^)]*))?\)/gu)) {
      const target = resolve(root, dirname(guidePath), match[1]);
      const display = relative(root, target);
      if (!existsSync(target)) { failures.push(`${guidePath}: 項目「${cells[0]}」の link 先 ${display} が無い`); continue; }
      const targetText = readFileSync(target, "utf8");
      let scope = targetText;
      if (match[2]) {
        let fence = false;
        const sections = [];
        const lines = targetText.split(/\r?\n/u);
        lines.forEach((line, index) => {
          if (/^\s*(```|~~~)/u.test(line)) fence = !fence;
          const heading = !fence && /^(#{1,6})\s+(.*?)\s*$/u.exec(line);
          if (heading) sections.push({ anchor: githubAnchor(heading[2]), depth: heading[1].length, index });
        });
        const wanted = decodeURIComponent(match[2]);
        const at = sections.findIndex((section) => section.anchor === wanted);
        if (at < 0) { failures.push(`${guidePath}: 項目「${cells[0]}」の link 先 ${display} に見出し #${match[2]} が無い`); continue; }
        const next = sections.find((section, i) => i > at && section.depth <= sections[at].depth);
        scope = lines.slice(sections[at].index, next ? next.index : lines.length).join("\n");
      }
      const back = scope.split(/\r?\n/u).some((line) => line.includes("validate-topic-presentation.md") && line.includes("hook"));
      if (!back) failures.push(`${display}: ${match[2] ? `見出し #${match[2]} の節に、` : ""}hook の説明（hooks/validate-topic-presentation.md）へ戻る一行が無い（項目「${cells[0]}」の決まり）`);
    }
  }
}
const docPath = (relativePath) => `${pluginRoot}/docs/${relativePath}`;
// file から file への相対 link。skill の群を組み直しても、検査の文字列を直さずに済む。
const relativeLink = (from, to) => relative(dirname(from), to);
const thinkStandardsPath = (relativePath) =>
  docPath(`think_standards/${relativePath}`);

requireText(skillPath("doc-enricher/SKILL.md"), "モジュール構想（Module Concept）");
requireText(skillPath("doc-enricher/SKILL.md"), "命名意図（Naming Intent）");
requireText(skillPath("doc-enricher/SKILL.md"), "進化の種（Evolution Seed）");
requireText(skillPath("doc-enricher/SKILL.md"), "設計意図メモ（Design Intent Note）");
requireText(
  skillPath("doc-enricher/SKILL.md"),
  "広げた範囲の中に、成り立たない実例が一つでもあれば、その範囲では成り立たない。",
);
requireText(
  skillPath("doc-enricher/SKILL.md"),
  "置き場所は文書ではなく、この作業の記録になる。",
);

// doc-enricher: 払った手間を起点に、範囲を測り、repositoryの状態で変更の種類を決める。
const docEnricherSkill = skillPath("doc-enricher/SKILL.md");
for (const expected of [
  "候補は、払った手間から作る。「まだ書かれていないこと」からは作らない",
  "一件も挙がらなければ、「提案なし」を返して終える。",
  "**今回の成果物が入った後のrepositoryで、同じ種類の作業をする人は、同じ手間を払うか。**",
  "書くのは、これからも成り立つこと（決まり、性質、関係、理由）である。",
  "狭い段で止まってよい。狭いことを理由に捨てない。",
  "判断の問い: 「この範囲で成り立つと確かめた、今回とは別の実例のpathを書けるか」",
  "| 書かれているが、辿り着けなかった |",
  "| 読んでいたのに、守れなかった |",
  "| 書かれた内容が誤っている・古い |",
  "読んでいないfileを「書かれていない」の根拠にしない。",
  "本体の置き場所と導線を、別々に決める。",
  "合わない文書へは足さない。",
  "「まだ書かれていない」ことは、候補にする理由にならない。",
  "[置き場所の一覧](place-map.md)",
  "[提案の形](templates/proposal.md)",
  "[moduleのREADMEの雛形](templates/module-readme.md)",
]) {
  requireText(docEnricherSkill, expected);
}
forbidText(docEnricherSkill, "迷ったら、まず**抽象レベルを上げる**", "範囲を広げてGateを通す指示");
forbidText(docEnricherSkill, "README優先", "置き場所の既定値");
const docEnricherPlaceMap = skillPath("doc-enricher/place-map.md");
const docEnricherProposal = skillPath("doc-enricher/templates/proposal.md");
requireExists(docEnricherPlaceMap);
requireExists(docEnricherProposal);
requireExists(skillPath("doc-enricher/templates/module-readme.md"));
requireText(docEnricherPlaceMap, "| 置き場所 | 約束する範囲 | 読まれる時 |");
requireText(docEnricherPlaceMap, "中身を読んで推し量らない。");
for (const expected of [
  "| 払った手間 |",
  "| 次の作業者も払う理由 |",
  "| 当てはまる範囲 |",
  "| repositoryの今の状態 |",
  "| 本体の置き場所 |",
  "| 導線 |",
  "### 足す・直す文面",
  "## 捨てた候補",
]) {
  requireText(docEnricherProposal, expected);
}
requirePattern(
  skillPath("task-design/SKILL.md"),
  /component(?:の)?input[\s\S]{0,120}供給元/,
  "UI component inputと供給元",
);

const discussionSkill = skillPath("facilitate-discussion/SKILL.md");

const discussionIteration = skillPath("facilitate-discussion/iteration.md");

const discussionRecovery = skillPath("facilitate-discussion/record-recovery.md");

const discussionCauseOwner = skillPath("facilitate-discussion/route-to-cause-owner.md");

const discussionMetadata = skillPath("facilitate-discussion/agents/openai.yaml");

const discussionTemplate = skillPath("facilitate-discussion/templates/discussion_entry.md");

const discussionInternalTemplate = skillPath("facilitate-discussion/templates/internal_record.md");

const discussionSupportingFiles = [
  "templates/proposal-sections/README.md",
  "templates/proposal-sections/compact-options.md",
  "templates/proposal-sections/complete-state.md",
  "templates/proposal-sections/detailed-options.md",
  "templates/proposal-sections/document-heading-outline.md",
  "templates/proposal-sections/element-correspondence.md",
  "templates/proposal-sections/existing-file-local-diff.md",
  "templates/proposal-sections/file-change-set.md",
  "templates/proposal-sections/process-flow.md",
  "templates/proposal-sections/structure-tree.md",
  "templates/consideration-records/README.md",
  "templates/consideration-records/research.md",
  "templates/consideration-records/judgment.md",
  "templates/consideration-records/alignment.md",
  "templates/consideration-records/verification.md",
  "templates/consideration-records/diagnosis.md",
  "templates/consideration-records/generalization.md"
].map((name) => skillPath("facilitate-discussion/" + name));

for (const p of [discussionSkill, discussionIteration, discussionRecovery, discussionCauseOwner, discussionMetadata, discussionTemplate, discussionInternalTemplate, ...discussionSupportingFiles]) requireExists(p);

for (const p of ["task-design/templates/discussion_entry.md", "steering/templates/discussion_entry.md", "steering/templates/implementation_review.md"]) requireAbsent(skillPath(p));

requireFrontmatter(discussionSkill, "name: facilitate-discussion");

requireFrontmatter(discussionSkill, "description:");

for (const expected of [
  "discussion_directory",
  "discussion_file_name",
  "defaultは `discussion.md`",
  "既存directory",
  "pathを含まないbasename",
  "legacyな `### 論点N:`",
  "最大値+1",
  "self-contained",
  "その回の問いを判断できる",
  "templateの任意`仮決定`",
  "templateの`再開条件`",
  "固定の`ネクストアクション`fieldはentryへ置かない",
  "親論点",
  "自己参照ではない",
  "循環しない",
  "一つのleaf論点を一つのdecision",
  "activeな論点を作らない",
  "`独立論点` は現在のdiscussion目的には属する",
  "作成済み論点がscope外と判明した場合は履歴を削除しない",
  "通常の質問、説明、短い相談から暗黙起動してはならない",
  "## workflow全体で守る不変条件",
  "## 実行経路",
  "## discussion fileを解決する",
  "## 対象論点を選ぶ",
  "## 選択した論点を進める",
  "### 合意したdecisionを確定する",
  "### 論点をreparentする",
  "### scope外の既存論点を取り下げる",
  "### 返却の完了gate",
  "一つの論点でdecisionを確定するたびに",
  "複数論点のdecisionをまとめてから返さない",
  "consumerがdecisionを適用して全体状態を再評価",
  "skill起動、論点選択、iterationを無前提な兄弟分岐として扱わない"
]) requireText(discussionSkill, expected);
requireText(discussionSkill, "提案に図・表・構成や変更の一覧を含める時は、その一行ずつに、その行を消すか別の値にしても論点の問いへの答えとして提案が成り立つかを問う。");
requireText(discussionSkill, "一続きの例も同じである。例えば、問いの示し方、返事の読み方、記録の仕方を一つの例で通して見せると、例が一つなので問いも一つに見える。");
requireText(discussionSkill, "利用者の発言から推して書いた行も同じである。");
requireText(skillPath("task-design/SKILL.md"), "同じ主題を過去に決めた作業の決定と理由。骨格を書く前に、前の決定を引くscript（`facilitate-discussion/scripts/search-past-decisions.mjs`）を依頼の題で走らせ、上位10件の決定を読む");
requireText(skillPath("task-design/SKILL.md"), "多くの対象に一つの書き方・手順を当てる作業（既にあるものの書き起こし、一括の移行、全件の置き換え等）では、書き方を論点にする前に、対象の全体を種類ごとに洗い出し、種類ごとの性質を確かめる。");
requireText(skillPath("task-design/SKILL.md"), "洗い出しを、tasklistの実行へ回さない。");
requireText(skillPath("facilitate-discussion/round-trip.md"), "設計の骨格と、骨格が立つ前提を問う論点（`task-design`のStep 2）は、波及を大にする。");
requireText(skillPath("facilitate-discussion/round-trip.md"), "正しい判断のための問い: 「この論点の答えを置き換えたら、骨格の上に立つ論点の多くが変わるか」");
requireText(skillPath("facilitate-discussion/round-trip.md"), "並べる順で前にある論点の案がまだ無い（調査中）時は、その論点の調査を進めて案を作り、その論点から示す。案のできた後ろの論点を先に示さない。");
requireText(skillPath("facilitate-discussion/round-trip.md"), "論点を示す時は、まとめて示す時も一つの論点を示す時も、答え方を毎回一文で添える。");
requireText(skillPath("facilitate-discussion/round-trip.md"), "一つの論点を示した時の「ok」は、推す案（仮決め）への合意として読む。");
requireText(skillPath("facilitate-discussion/round-trip.md"), "repositoryのrootで、今の作業の設計の記録のdirectoryを除いて、論点の題で走らせる");
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "実行環境が、作業directoryの外への移動を保たない時");
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "plugin repositoryをsessionの作業directoryに加えてから移る。");

for (const expected of [
  "templates/proposal-sections/README.md",
  "固定候補ではなくその回の結果が分かる短い",
  "同じdecision scope",
  "feedbackを受けた時は、iterationを追加する前に必ずこの分類をやり直す",
  "### 作成中の回と検討記録を用意する",
  "discussion scopeへ属する理由、別decisionとして分けた理由等",
  "## 既存提示への応答を扱う",
  "## 入る前に引き継ぐ状態",
  "別decisionなら回を足さずhandlerへ戻る",
  "skill起動済みという前提やtarget fileの解決を毎回分岐させない"
]) requireText(discussionIteration, expected);

for (const expected of [
  "#### 提案Iへのフィードバック（論点N）"
]) requireText(discussionTemplate, expected);

for (const forbidden of [
  "## 入口を選ぶ",
  "## skillを起動する手順",
  "## 新規論点を開始する手順",
  "## feedback iterationを追記する手順",
  "## 合意したdecisionを確定する手順",
  "## 決定済み論点を再開する手順",
  "## 論点をreparentする手順",
  "## scope外の既存論点を取り下げる手順"
]) forbidText(discussionSkill, forbidden, "root直下へ平坦化した旧entry見出し");

// 保存形だけを持つfile。本文内の見出し例を外側の部品として数えない。

function requireSavedForms(relativePath, headings) {
  const source = read(relativePath);
  const withoutFences = source.replace(/^```markdown\n[\s\S]*?^```\s*$/gmu, "");
  const actual = [...withoutFences.matchAll(/^## (.+)$/gmu)].map((m) => m[1]);
  const count = [...source.matchAll(/^```markdown$/gmu)].length;
  if (JSON.stringify(actual) !== JSON.stringify(headings) || count !== headings.length) failures.push(relativePath + ": 保存形の名前・順序・code block数が不一致");
  forbidText(relativePath, "<!--", "templateへ埋め込まれた適用制御");
}

requireSavedForms(discussionTemplate, ["論点metadata","回の骨子","提案本文","空の提案応答欄","認識合わせ本文","空の認識合わせ回答欄","受領応答の本文","仮決定","再開条件","決定","変更内容","現在の変更"]);

requireSavedForms(discussionInternalTemplate, ["論点の骨子","回の骨子","記録単位"]);

for (const expected of [
  "## 論点N: {判断内容を表すタイトル}",
  "**ステータス:** {調査中 / 応答待ち / 依存先待ち / 子論点待ち / 決定 / 保留 / 分解済み}",
  "**親論点:** 論点M",
  "**種別:**",
  "### イテレーションI（論点N）:",
  "#### 検討記録（論点N・イテレーションI）",
  "#### 提案I（論点N）",
  "#### 提案Iへのフィードバック（論点N）",
  "#### 認識合わせI（論点N）",
  "#### 認識合わせIへの回答（論点N）",
  "**結果:** {その回の結果が分かる短い表現}",
  "### 仮決定（論点N）",
  "### 再開条件（論点N）",
  "### 決定（論点N）",
]) requireText(discussionTemplate, expected);

for (const forbidden of [
  "**起点となった原文:**",
  "### 現在の合意対象",
  "#### 根本原因0 + 提案0",
  "##### 論点routingの判断",
  "**決定:**",
  "**ネクストアクション:**"
]) forbidText(discussionTemplate, forbidden, "廃止したdiscussion entry固定field");

for (const expected of [
  "internal-records/{D}.topic-{N}.md",
  "同じownerがsingle writer",
  "expression_notation.md",
  "提示済みか不明"
]) requireText(discussionSkill, expected);

for (const expected of [
  "making_and_choosing_options.md",
  "該当fileを全文読む",
  "入力",
  "次actionより前",
  "内部logを開かずに理解・判断・応答",
  "提示済みか不明"
]) requireText(discussionIteration, expected);

for (const expected of [
  "未提示の具体案への合意へ変換しない",
  "事後記録",
  "実施前保存の履歴を作らない",
  "通常経路の代替ではない"
]) requireText(discussionRecovery, expected);

for (const expected of [
  "<a id=\"iteration-I\"></a>",
  "<a id=\"iteration-I-record-R\"></a>",
  "**discussion:**",
  "**論点:** 論点N",
  "## 開始context"
]) requireText(discussionInternalTemplate, expected);

// discussion単体で履歴を引き継ぎ、Codexの副産物を共通の作成工程にしない契約。
for (const expected of ["discussion fileを検討経緯・判断context・応答・decisionの正本", "Codexの検討過程で生じる副産物", "共通workflowに内部logの作成・準備・更新工程を設けない", "Git管理対象外", "内部logがなくても"]) requireText(discussionSkill, expected);
for (const expected of ["起きた順序と理由が分かる本文", "成立しなかった案とその理由", "内部logへのlinkで説明を代替しない"]) requireText(discussionIteration, expected);
// 議論の提案をchatへ示す直前に、指示対象と普段の言葉の標準を当てる。chatはdocument-reviewを通らない。
requireText(discussionIteration, "chatは`document-review`を通らないため、示す直前のこの確かめだけが、利用者の読めない語を止める。");
requireText(skillPath("facilitate-discussion/read-discussion.md"), "内部logを根拠として使わない場合は`--log`を省略する");
forbidText(discussionTemplate, "{内部log相対path}#iteration-I", "Git管理外logへの必須link");
for (const p of [discussionSkill, discussionIteration, discussionRecovery, skillPath("facilitate-discussion/split-discussion.md"), skillPath("facilitate-discussion/round-trip.md"), skillPath("facilitate-discussion/templates/consideration-records/README.md"), skillPath("facilitate-discussion/templates/consideration-records/alignment.md"), skillPath("task-design/SKILL.md")]) {
  for (const forbidden of ["必要な場合だけ準備する", "長い調査の作業控え", "必要な場合だけ作業控えとして使う", "必要な場合だけ内部logにも記録する", "内部logへ論点・開始context・同じ回の骨子を準備する"]) forbidText(p, forbidden, "内部logの共通作成工程");
}
requireText(discussionInternalTemplate, "新規logの作成templateとしては使わない");
for (const p of [skillPath("prepare-design-record/.gitignore.sample"), ".design-records/.gitignore"]) requireText(p, "**/internal-records/");

requireOrderedText(discussionIteration, ["### 作成中の回と検討記録を用意する", "### 判断材料を確かめ、検討記録を育てる", "### 提案または認識合わせを形にする", "### 保存した回を提示可能にする"], "提示準備の実行順");

requireText(discussionMetadata, "allow_implicit_invocation: false");

const discussionConsumers = ["task-design/SKILL.md", "advance-roadmap/SKILL.md", "task-design/templates/tasklist.md"].map(skillPath);

for (const p of discussionConsumers) requireText(p, "facilitate-discussion");

const taskDesignSkill = skillPath("task-design/SKILL.md");
const taskDesignTemplate = skillPath("task-design/templates/design.md");
const outcomeSectionPath = (fileName) =>
  skillPath(`task-design/templates/outcome-sections/${fileName}`);
const taskDesignHandoffContract = skillPath(
  "task-design/work-handoff-contracts.md",
);
const taskDesignHandoffExtractor = skillPath(
  "task-design/scripts/extract-handoff-input.mjs",
);
const taskDesignHandoffTest =
  "scripts/verification/test-task-design-handoff.mjs";
for (const relativePath of [
  taskDesignHandoffContract,
  taskDesignHandoffExtractor,
  taskDesignHandoffTest,
]) {
  requireExists(relativePath);
}
for (const expected of [
  "対象は、別agentまたはownershipの連続性を確認できない新しい`task-design`実行",
  "`advance-roadmap`固有の段取りの引き継ぎ、任意workflowのhandoff、skill間result handoff、tasklist実行の再開は対象外",
  "scripts/extract-handoff-input.mjs",
  "current design、全decision、activeまたは停止中topic",
  "canonical file digest",
  "`attempt-[0-9]{3}.md`だけ",
]) {
  requireText(taskDesignHandoffContract, expected);
}
for (const expected of [
  "#### 既存designのhandoff gate",
  "[`work-handoff-contracts.md`](work-handoff-contracts.md)",
  "task-design/scripts/extract-handoff-input.mjs",
  "current-state coverage、差分分類",
  "exactなactive topicと次の一問",
]) {
  requireText(taskDesignSkill, expected);
}
requireOrderedText(
  taskDesignSkill,
  [
    "### PrepareStep 2. 配置先確定",
    "#### 既存designのhandoff gate",
    "### PrepareStep 3. 設計前調査",
  ],
  "working directory確定後かつ設計前調査前のhandoff gate",
);
for (const fileName of [
  "README.md",
  "catalog.md",
  "caller-contracts.md",
  "code-structure.md",
  "contract-preservation.md",
  "data.md",
  "documentation.md",
  "file-deliverables.md",
  "infrastructure.md",
  "interaction-flow.md",
  "research-findings.md",
  "runtime-and-configuration.md",
  "screen.md",
  "skill-policy.md",
  "workflow.md",
]) {
  requireExists(outcomeSectionPath(fileName));
}
requireAbsent(outcomeSectionPath("public-contracts.md"));
// インフラの構成の section は、catalog で選べ、README の並べ方に位置を持ち、費用の判断基準から書く場所へ辿れる。
requireText(outcomeSectionPath("catalog.md"), "| `infrastructure.md` |");
requireText(outcomeSectionPath("README.md"), "`infrastructure.md`は、同じ部品を扱う`interaction-flow.md`と`runtime-and-configuration.md`より前へ置く。");
requireText("plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md", "`### インフラの構成`の料金の欄に書く");
for (const expected of [
  "outcome-sections/catalog.md",
  "outcome-sections/README.md",
  "完成後の姿はtask-design全体で一つ",
  "### 設計中に反映を終えた変更",
  "### 設計中に反映する、他の判断を待っている変更",
  "### tasklist・roadmapに載せて実行する変更",
  "### 分類保留（設計中のみ）",
  "| 対象 | 掲載理由 | 参照するdesign section |",
  "本番application coding / 段階実行 / ユーザー指定",
  "## リスクと対策",
  "## （付録）前提とする既存仕様",
]) {
  requireText(taskDesignTemplate, expected);
}
for (const forbidden of [
  "## 設計判断",
  "### 選択した原則と理由",
  "### 代替案と棄却理由",
]) {
  forbidText(taskDesignTemplate, forbidden, "撤去済みの固定設計判断format");
}
requireText(taskDesignSkill, "discussion_file_name=task-design-discussion.md");
// 新しい作業では、設計前調査の前に初期化skillを呼ぶ（論点5）。
requireText(taskDesignSkill, "新しい作業では、設計前調査を始める前に、pluginの`initialize-repository-for-plugin` skillを明示適用し");
// 読むと定めたfileが読めない時は、そのfileを使う工程へ進まずに止まる（論点9、論点20）。
requireText(taskDesignSkill, "このSKILL.mdが読むと定めたfile（雛形、catalog、選んだsectionのfile、長さのために分けた手順のfile等）のどれかが読めない時は、そのfileを使う工程へ進まずに止まる。");
requireText(taskDesignSkill, "- 判断の問い: 「いま書いている見出しと観点は、読んだ雛形とsectionのfileから来たか」");
for (const expected of [
  "### Step 3. 未解消の設計判断を解消する",
  "### PrepareStep 2. 配置先確定",
  "### PrepareStep 3. 設計前調査",
  "`working_dir`を確定した後、初稿を書く前に",
  "GraphQL mutationまたはCommand",
  "関連moduleのREADMEを先に読み",
  "pluginの`visual-inspector`をchildとして使い",
  "#### investigation.mdのlifecycle",
  "調査目的、未確定の判断、確認方法、終了条件",
  "#### requirements.mdの切り出し",
  "独立fileにするとreview可能性が上がる場合だけ",
  "`working_dir`: 省略可能。既にある作業を再開する時だけ",
  "`branch_from_basename`: 省略可能なboolean。defaultは`false`",
  "pluginの`prepare-design-record` skillを明示適用し",
  "`.design-records/`の外にディレクトリを作らない",
  "推測で別の置き場所を作らない",
  "技術検証実装が必要になった時だけ作成する",
  "discussion内部processをtask-design側で再定義しない",
  "設計目的と完了条件",
  "現在の`design.md`",
  "templates/outcome-sections/catalog.md",
  "必要なsectionを一つ以上選ぶ",
  "task-designは`topic_id`",
  "discussion fileの作成・継続利用は",
  "一つの論点でdecisionを確定するたびにtask-designへ返す",
  "複数論点のdecisionを溜めて最後に一括反映しない",
  "一つのdecisionまたは事実を反映・分類するたびに",
  "本番application coding",
  "補助tool code",
  "分類保留",
  "設計中に反映する、他の判断を待っている変更",
  "設計中に反映を終えた変更",
  "tasklist_ready | roadmap_ready | planless_complete",
  "result=planless_complete",
  "### 3-5. 実行して初めて確定することは、段階を分けて設計する",
  "### 3-6. 設計は対話であり転記ではない",
  "目的の内にある不確実性を、今回の段階のscopeへ含めるか判定する（3-5）",
  "捨てられる成果物は土台にならず、土台になる成果物は捨てられない",
  "起点以外の具体caseを二つ以上その基準へ当て",
]) {
  requireText(taskDesignSkill, expected);
}
requireOrderedText(
  taskDesignSkill,
  [
    "### PrepareStep 1. トリガー判定",
    "### PrepareStep 2. 配置先確定",
    "### PrepareStep 3. 設計前調査",
    "### Step 1. 初稿（TBD 込み）を作る",
  ],
  "配置先確定後に設計前調査を行うflow",
);
forbidText(taskDesignSkill, "### Step 0", "撤去済みのStep 0系番号");
for (const forbidden of [
  "### Step 3. 論点を1つずつ詰める（イテレーション）",
  "上位論点に対して、自分で先に考えた提案₀を出す",
  "新skillのprocessで論点1を議論 → 決定",
  "`<working_dir>/design.md` `<working_dir>/spike/` `<working_dir>/task-design-discussion.md` を作成・参照する",
  "軽量モード",
  "通常modeまたは軽量mode",
  "軽量modeでは",
  "outcome-sections/public-contracts.md",
  "理由は 4 章",
  "section 4 参照",
]) {
  forbidText(taskDesignSkill, forbidden, "task-designに残った旧discussion process");
}
requireText(skillPath("advance-roadmap/staging-discussion.md"), "discussion_directory=<roadmap.mdがある設計の記録のdirectory>");
requireText(skillPath("advance-roadmap/SKILL.md"), "discussion_file_name=implementation_review.md");
requireText(skillPath("tasklist-executor/caller-contract.md"), "discussion_file_name=implementation_review.md");
// steeringを解き、task-designの入力は新しい作業なら置き場所を渡さず、再開ならworking_dirを渡す。
requireText(skillPath("task-design/SKILL.md"), "`working_dir`: 省略可能。既にある作業を再開する時だけ");
requireText(skillPath("task-design/SKILL.md"), "pluginの`prepare-design-record` skillを明示適用し");
for (const retired of ["working_dir_parent", "create_working_dir"]) forbidText(skillPath("task-design/SKILL.md"), retired, "廃止したtask-designの置き場所の入力");
requireAbsent(skillPath("steering/SKILL.md"));
requireAbsent(skillPath("steering/implementation-feedback.md"));
requireAbsent(".steering");
requireText(skillPath("task-design/templates/tasklist.md"), "## 参照");
requireText(skillPath("task-design/templates/tasklist.md"), "./design.md");
requireText(skillPath("task-design/templates/tasklist.md"), "facilitate-discussion");
requireText(skillPath("task-design/templates/tasklist.md"), "implementation_review.md");
requireText(skillPath("task-design/templates/tasklist.md"), "適用する担当を特定のskillに固定しない");
requireText(skillPath("README.md"), "facilitate-discussion");
requireText(skillPath("README.md"), "escalate-plugin-skill-fix");
// skills の直下には skill の directory と README だけを置く。context の雛形も、それを写す skill の directory に置く（issue #29）。
requireText(skillPath("README.md"), "## skills の直下に置くもの");
requireText(skillPath("README.md"), "`skills/` の直下には、群の directory、群に入らない skill の directory、この README だけを置く。");
requireText(skillPath("README.md"), "例えば、利用先 repository に置く context ファイルの雛形は、それを写す `maintenance-plugin-context` の `templates/` に置く。");
forbidText(skillPath("README.md"), "例外は **tumeda-dev-plugin-context.md**", "skills 直下に雛形を置く例外");
forbidText(skillPath("README.md"), "## 共有リファレンス（skill ではない）", "skills 直下の共有リファレンスの節");
for (const retired of [
  "runtime-execution-contracts.md",
  "runtime-feedback-review.md",
  "runtime-model-profiles.md",
  "task-design-work-handoff-contracts.md",
  "scripts/github/create_or_get_pr.sh",
]) {
  requireAbsent(skillPath(retired));
}
requireText(skillPath("task-design/work-handoff-contracts.md"), "ownerは`task-design`であり");
requireText(
  skillPath("import-into-plugin/SKILL.md"),
  "escalate-plugin-skill-fix",
);
requireAbsent(skillPath("design-consult/SKILL.md"));

const prepareDesignRecordSkill = skillPath("prepare-design-record/SKILL.md");
// branchを作る前に、基点がremoteより古くないかをprepare-design-recordが確かめる。どのbranchを基点にするかはcallerが決める。
for (const expected of ["## 基点がremoteと揃っているかを確かめる", "`git ls-remote --exit-code --heads origin <branch>`", "`git rev-list --count HEAD..origin/<branch>`", "localのbranchをremoteへ揃える操作（pull、reset等）はこのskillで行わない。", "基点となるbranchが意図どおりか（どのbranchを基点にするか）はcallerが保証する。"]) requireText(prepareDesignRecordSkill, expected);
requireText(skillPath("task-design/SKILL.md"), "基点がremoteより古い、remoteから取得できない");
const summarizePreviousMonth = skillPath("prepare-design-record/summarize-previous-month.md");
const advanceRoadmapSkill = skillPath("advance-roadmap/SKILL.md");
const taskDesignWrapUp = skillPath("task-design/wrap-up.md");
const preventRecurringCorrections = skillPath("task-design/prevent-recurring-corrections.md");
// 起動する側の約束はchild処理の契約から分け、tasklist-executorの別の内部指示に置く（論点31）。
const callerContract = skillPath("tasklist-executor/caller-contract.md");
requireExists(callerContract);
requireText(skillPath("tasklist-executor/execution-contracts.md"), "tasklist-executorを起動する側が守る約束は[`caller-contract.md`](caller-contract.md)に");
forbidText(skillPath("tasklist-executor/execution-contracts.md"), "## 起動する側が行うこと", "caller-contract.mdへ移した起動する側の約束");
requireText(callerContract, "[`execution-contracts.md`](execution-contracts.md)の「状態の正本とsingle writer」にある。");
for (const relativePath of [taskDesignWrapUp, skillPath("advance-roadmap/SKILL.md"), skillPath("tasklist-executor/blocker-resolution.md")]) {
  requireText(relativePath, "caller-contract.md");
  forbidText(relativePath, "の「起動する側が行うこと」", "execution-contracts.mdの節を指す古い参照");
}
// 段取りの議論はroadmapとtasklistの起動する側が共有し、advance-roadmapの内部指示に置く（論点32）。
const stagingDiscussion = skillPath("advance-roadmap/staging-discussion.md");
requireExists(stagingDiscussion);
for (const expected of ["往復回数の予測、assistantが既に結論を持っているか、論点が選択肢へ畳めるかは、開始しない理由にならない。", "`investigation.md`は、事実を集めなければ設計方針が決まらない時のfact収集logである。"]) requireText(stagingDiscussion, expected);
requireText(skillPath("advance-roadmap/SKILL.md"), "[`staging-discussion.md`](staging-discussion.md)を読んで従う。子phaseのtask-design起動前には開始しない。");
requireText(callerContract, `[\`advance-roadmap/staging-discussion.md\`](${relativeLink(callerContract, skillPath("advance-roadmap/staging-discussion.md"))})と同じである。`);
requireText(taskDesignWrapUp, "完了報告の前に、task-design内で適用した変更を公開する。commit・push・PRを行う条件と方法は、tasklistのcommit section・push・PR sectionと同じく[`tasklist-design.md`の「実装後feedbackと公開action」](tasklist-design.md#実装後feedbackと公開action)に従い、ここへ写さない。この段はPRの作成で終わり、PRのmergeは行わない。");
requireText(taskDesignSkill, "結果を返す前に[`wrap-up.md`](wrap-up.md)を先頭から末尾まで読み");
requireText(skillPath("facilitate-discussion/round-trip.md"), "論点の段はchatに示さない。段は一往復の組を選ぶためのものであり、利用者が気になれば議論記録の`**重さ:**`を読む。");
forbidText(skillPath("facilitate-discussion/round-trip.md"), "各論点の番号と段");
requireText(taskDesignWrapUp, "[prevent-recurring-corrections.md](prevent-recurring-corrections.md)を先頭から末尾まで読み、`--stage design`で次の順に行う。");
requireText(taskDesignWrapUp, "`doc-enricher`の提案を利用者が承認して適用した行は、その文書を「扱った先」に書き、揃え済みとして扱う。");
forbidText(taskDesignWrapUp, "### 3. task-design skill自身を確認する", "締めくくりの3を、案の組の振り返りに置き換えた");
const thinkThroughSkill = skillPath("think-through/SKILL.md");
for (const expected of [
  "既存designを引き継ぐ子phaseのdesign phase",
  "同じworking directoryの`task-design`",
  "このskillはcanonical designまたはdiscussionの本文を読まず",
  "このskill固有の段取り、任意workflow、skill間result handoff、tasklist実行再開へhandoff contractを一般化しない",
]) {
  requireText(advanceRoadmapSkill, expected);
}
for (const relativePath of [advanceRoadmapSkill, prepareDesignRecordSkill]) {
  forbidText(
    relativePath,
    "task-design-work-handoff-contracts.md",
    "共有handoff contractへの直接接続",
  );
  forbidText(relativePath, "model:", "main session適用skillへのmodel宣言");
  forbidText(relativePath, "effort:", "main session適用skillへのeffort宣言");
}
requireFrontmatter(advanceRoadmapSkill, "roadmap_readyを返し、利用者が実行の開始を明示した時に起動する");
requireFrontmatter(advanceRoadmapSkill, "Agent");
requireFrontmatter(prepareDesignRecordSkill, "task-designが新しい作業を始める時に呼ぶ");
requireFrontmatter(prepareDesignRecordSkill, "task-designを通さずに記録を置く作業からも呼べる");
forbidText(taskDesignSkill, "model:", "main session適用skillへのmodel宣言");
forbidText(taskDesignSkill, "effort:", "main session適用skillへのeffort宣言");
const orderingParallelItemsDoc = thinkStandardsPath("ordering_parallel_items.md");
const advancingDiscussionDoc = thinkStandardsPath("advancing_discussion.md");
const designingForVariationsDoc = thinkStandardsPath("designing_for_variations.md");
const creatingAndReviewingDoc = thinkStandardsPath("creating_and_reviewing.md");
const buildingPrototypeDoc = thinkStandardsPath("building_a_prototype.md");
const selectingComponentsDoc = thinkStandardsPath("selecting_and_refining_components.md");
const collaborationDoc = thinkStandardsPath("designing_collaboration.md");
requireText(
  thinkStandardsPath("README.md"),
  "[作成とレビューを組み合わせるとき](./creating_and_reviewing.md)",
);
for (const expected of [
  "**主軸: 品質は作る工程で目指し、レビューはそれでも残る漏れを拾う。**",
  "必要な吟味や根拠を作る仕事を確認担当へ渡してはならない。",
  "骨子や前提が崩れていれば作る工程又はその前提を決める工程へ戻す。",
  "独立した視点、異なる方法、自動検査を不要にはしない。",
  "方向性を比べるためのラフ案に、最終製品の全受入れ基準を満たすことは要求しない。",
]) {
  requireText(creatingAndReviewingDoc, expected);
}
requireText(
  thinkStandardsPath("README.md"),
  "[叩き台・共通の型を作る、横展開を計画するとき](./building_a_prototype.md)",
);
requireText(
  thinkStandardsPath("making_and_choosing_options.md"),
  "複数対象へ同じ構成・手順を広げる案では、[叩き台を作るとき](./building_a_prototype.md)を使う。",
);
for (const expected of [
  "**主軸: 叩き台は横展開で検証するまで成立していない**",
  "## 一つの仕事を環境へ通してから、共通の型を取り出す",
  "どの入力から何を作り、その出力の何を使って、受け手が必要な判断や行動へ進めたか。",
  "一つ目が機能したことは型の候補を得る根拠であり、横展開できた証明ではない。",
  "当たる範囲は再利用してよく、毎回一から型を作り直す必要はない。",
  "## 2 個目は、最も性質が違うものを選ぶ",
]) {
  requireText(buildingPrototypeDoc, expected);
}
for (const relativePath of [thinkStandardsPath("README.md"), advancingDiscussionDoc]) {
  requireText(
    relativePath,
    "[全体の構成要素を選び、磨くとき](./selecting_and_refining_components.md)",
  );
}
for (const expected of [
  "**主軸: 全体に必要な働きから要素を選別し、具体で磨いた結果で構成を選び直す**",
  "## 働きを失わずに、要素を選別する",
  "## 全体を左右する要素から、中身を磨く",
  "## 磨いた結果で、残りの構成を選び直す",
]) {
  requireText(selectingComponentsDoc, expected);
}
for (const relativePath of [thinkStandardsPath("README.md"), selectingComponentsDoc]) {
  requireText(
    relativePath,
    "[専門の分担と連携を考えるとき](./designing_collaboration.md)",
  );
}
for (const expected of [
  "**主軸: 協調を役割と出力に組み込み、残る調整の責務を絞る**",
  "## 受け手が自分の仕事を進められる出力を設計する",
  "## 問い返し・不足・衝突の戻し先を決める",
  "## 残る調整の責務を薄く保つ",
]) {
  requireText(collaborationDoc, expected);
}
requireText(
  thinkStandardsPath("README.md"),
  "[考え始める・考え直すとき](./starting_to_think.md)",
);
for (const expected of [
  "## 補助: ゼロベースで考え直す時の立ち位置",
  "### 材料を保って組み直す（フラットベース）",
  "### 議論を知らない初見で見る（無垢ベース）",
  "対象を評価するための目的・要求・制約・一次資料は渡す。",
  "同じsessionで視点を模しただけなら、経緯を知らない独立評価とは報告しない。",
]) {
  requireText(thinkStandardsPath("starting_to_think.md"), expected);
}
requireText(
  thinkStandardsPath("questioning_existing.md"),
  "[考え始める・考え直すとき](./starting_to_think.md#補助-ゼロベースで考え直す時の立ち位置)",
);
for (const expected of [
  "**主軸: readyな確定事項を先に完了する**",
  "未決事項への問いかけや新しい作業を先行させない",
  "必要な合意・入力・権限が揃うなら、先に完了する",
]) {
  requireText(orderingParallelItemsDoc, expected);
}
requireText(advancingDiscussionDoc, "同じmessage、task、sessionに含まれる");
requireText(advancingDiscussionDoc, "## 補助: 見つけた不備を問いにする前に、誤る場面を一つ言う");
requireText(advancingDiscussionDoc, "この不備を直さなかったら、いつ、誰が、何を誤るか。その答えは、既にある発言や決定から決まらないか");
for (const expected of [
  "**主軸: 具体caseと方針群を反復往復し、全caseを扱えるまで帰納する**",
  "方針群が変わるたび5へ戻る",
  "多様なcaseを一つの方式へ押し込む",
  "taskを終えるため、豊富な具体を使わず演繹的に方針を作る",
]) {
  requireText(designingForVariationsDoc, expected);
}
forbidText(
  orderingParallelItemsDoc,
  "あるトピックについて議論している最中は、その議論が収束するまで次のアクションを提案・促すことは禁止。",
  "独立した確定事項まで一括保留する旧ルール",
);

const thinkStandardsFiles = [
  thinkStandardsPath("README.md"),
  thinkStandardsPath("core.md"),
  thinkStandardsPath("evolution_policy.md"),
  thinkStandardsPath("starting_to_think.md"),
  thinkStandardsPath("receiving_feedback.md"),
  thinkStandardsPath("advancing_discussion.md"),
  thinkStandardsPath("writing_abstraction.md"),
  thinkStandardsPath("updating_types.md"),
  thinkStandardsPath("handling_errors.md"),
  thinkStandardsPath("questioning_existing.md"),
  thinkStandardsPath("making_and_choosing_options.md"),
  orderingParallelItemsDoc,
  designingForVariationsDoc,
  creatingAndReviewingDoc,
  buildingPrototypeDoc,
  selectingComponentsDoc,
  collaborationDoc,
];
for (const relativePath of thinkStandardsFiles) {
  requireExists(relativePath);
}
// 汎用の思考作法を、具体のオペレーションの共通起動口へ変えない。
for (const expected of [
  "## 扱うことと扱わないこと",
  "汎用であっても、仕事を実行するworkflow、tool・commandの操作、実行状態の監視・保存・再開の手順は対象外とする。",
  "本文を外へ置き、この標準群から参照して運用処理を起動させるだけの形にも、同じ境界を適用する。",
  "具体例の有無や、抽象的な表現かどうかで配置を決めない。",
]) {
  requireText(thinkStandardsPath("README.md"), expected);
}
requireText(thinkThroughSkill, "docs/think_standards/");
forbidText(
  thinkThroughSkill,
  "**主軸:",
  "docsへ移した思考標準の内容がSKILL.mdへ戻っている",
);
for (const relativePath of [taskDesignSkill, advanceRoadmapSkill, prepareDesignRecordSkill]) {
  requireText(
    relativePath,
    "ユーザーとの会話と成果物本文は日本語で記述する。code、command、path、identifier、規定された出力形式、固有名詞は原文を維持する。",
  );
}
for (const expected of [
  "### 子phaseのtask-designを起動する前の境界",
  "phaseの計画と上位制約を、意味を足さずに保持する",
  "子phaseのtask-design起動前には開始しない",
  "task-designを安全に起動できるかの確認にだけ使い",
  "planlessは子task-designの`wrap-up.md`の締めくくりの確認と完了報告を確認する",
  "`roadmap_ready`を受けたこと自体を子の実行の承認とみなさない",
]) {
  requireText(advanceRoadmapSkill, expected);
}
for (const expected of [
  "## 締めくくりの確認",
  "`tasklist_ready | roadmap_ready | planless_complete`のどのresultでも",
  "`doc-enricher`を提案modeで適用",
  "明示承認された提案だけを適用",
  "ユーザーの明示確認",
  "`roadmap_ready`を受けたこと自体を子実行の承認とみなさない",
  "`planless_complete`では実行するplanがない",
]) {
  requireText(taskDesignWrapUp, expected);
}
requireText(preventRecurringCorrections, "再発防止review");
requireText(summarizePreviousMonth, "planless status:");
for (const relativePath of [advanceRoadmapSkill, prepareDesignRecordSkill]) {
  forbidText(relativePath, "pre-designの認識合わせ", "子phaseのtask-design起動前の設計を戻す旧discussion用途");
}
for (const forbidden of [
  "## Plan合意後の必須gate",
  "`tasklist_ready | roadmap_ready`のどちらでも",
]) {
  forbidText(taskDesignWrapUp, forbidden, "締めくくりに残った二result前提");
}
requireText(summarizePreviousMonth, "# {YYYY}年{MM}月 設計の記録 サマリー");
requireText(summarizePreviousMonth, "以前の版が作った月のsummaryの題（「{YYYY}年{MM}月 Steering サマリー」）は書き換えない。");
for (const expected of [
  "parent_roadmap_path",
  "parent_phase_id",
  "parent_design_path",
  "dependency_results",
  "上位roadmap制約",
  "親phase identity",
  "strictly narrower",
]) {
  requireText(taskDesignSkill, expected);
}
requireText(taskDesignSkill, "確認範囲が主張範囲を覆っているか");
requireText(taskDesignSkill, "`head`等で打ち切ったまま全体として扱わない");
for (const expected of [
  "## 上位roadmap制約（子phaseの場合のみ）",
  "{parent_roadmap_path}",
  "{parent_phase_id}",
  "{dependency_results}",
  "運用documentの手順だけを入力として、対象環境に対する確認操作が通る",
]) {
  requireText(taskDesignTemplate, expected);
}

const tasklistDesign = skillPath("task-design/tasklist-design.md");
const roadmapDesign = skillPath("task-design/roadmap-design.md");
const tasklistTemplate = skillPath("task-design/templates/tasklist.md");
const roadmapTemplate = skillPath("task-design/templates/roadmap.md");
for (const relativePath of [
  tasklistDesign,
  roadmapDesign,
  tasklistTemplate,
  roadmapTemplate,
]) {
  requireExists(relativePath);
}
requireAbsent(skillPath("steering/templates/tasklist.md"));
requireAbsent(skillPath("steering/templates/roadmap.md"));
for (const expected of [
  "tasklist-design.md",
  "roadmap-design.md",
  "先頭から末尾まで完全に読む",
  "tasklist_ready",
  "roadmap_ready",
  "plan reviewからdesignへ戻る未解消feedbackと",
]) {
  requireText(taskDesignSkill, expected);
}
requireText(tasklistDesign, "親roadmapを探索・更新するtaskを含めない");
requireText(tasklistDesign, "自己レビューgate");
for (const expected of [
  "実装可能で今回の完了に必要なtaskだけ",
  "将来やるかもしれない",
  "最初の実装phaseへ置く",
  "良い分割:",
  "悪い分割:",
  "時間不足、難しさ、host停止、tool制限、外部環境未準備を取消理由にしない",
  "未開拓の実行基盤を伴う作業では、基盤を立てるphaseを最初に置き",
  "Step 4で受け入れ基準へ入れた引き継ぎの観点（この作業を破棄しても残る変化を、後から更新・確認・復旧できること）を前提にする",
]) {
  requireText(tasklistDesign, expected);
}
requireText(roadmapDesign, "strictly narrower");
requireText(roadmapDesign, "依存関係はcycleを持たないDAG");
requireText(roadmapDesign, "一つだけの子");
requireText(roadmapTemplate, "各phaseの計画（task-designが設計・reviewする）");
requireText(roadmapTemplate, "進み具合（advance-roadmapだけが更新する）");
requireText(roadmapTemplate, "- 子の設計の記録: 未割当");
forbidText(roadmapTemplate, "子steering", "無くなったsteeringを名指すroadmapのlabel");

for (const expected of [
  "`tasklist_ready`",
  "`roadmap_ready`",
  "子の設計の記録、status、完了日だけ",
  "dependency_results=<依存phaseの確定結果>",
  "全phase完了",
]) {
  requireText(advanceRoadmapSkill, expected);
}
for (const expected of [
  "tasklist status: checkbox",
  "roadmap status: 全phaseの運用status",
  "旧形式",
  "各作業の実行時にもstatusを手動更新しない",
]) {
  requireText(summarizePreviousMonth, expected);
}
for (const expected of ["同じ作業中はbasenameを変更せず", "一か月前", "summarize-previous-month.md"]) {
  requireText(prepareDesignRecordSkill, expected);
}
requireText(callerContract, "[共通の実装feedback処理](implementation-feedback.md)");
requireText(advanceRoadmapSkill, `[共通の実装feedback処理](${relativeLink(advanceRoadmapSkill, skillPath("tasklist-executor/implementation-feedback.md"))})`);
const runtimeFeedbackReview = skillPath("tasklist-executor/implementation-feedback.md");
for (const expected of [
  "feedback原文",
  "既に修正済みのfeedbackでも記録を省略しない",
  "reviewのdecisionやtask追加後も実装を自動再開しない",
]) {
  requireText(runtimeFeedbackReview, expected);
}
// standalone roadmapの昇格は、置き場所が一通りになったため無くした。
for (const relativePath of [taskDesignSkill, advanceRoadmapSkill, prepareDesignRecordSkill]) {
  forbidText(relativePath, "adopt_task_design_working_dir", "廃止したstandalone roadmapの昇格");
}
requireText(prepareDesignRecordSkill, "task-design専用子directory、`task_design_dir`探索、`steering.json`を作らない。");

for (const relativePath of discussionConsumers) {
  forbidText(relativePath, "templates/discussion_entry.md", "旧discussion template path");
  forbidText(relativePath, "templates/implementation_review.md", "旧implementation review template path");
  forbidText(relativePath, "セクション1（フィードバック収集）", "旧4部構成");
  forbidText(relativePath, "FB-N", "旧feedback ID契約");
}

const runtimeContract = skillPath("tasklist-executor/execution-contracts.md");
for (const expected of [
  "状態の正本とsingle writer",
  "completed",
  "phase_checkpoint",
  "delegation_required",
  "user_confirmation_required",
  "blocked",
  "limit_reached",
  "request_id",
  "passed",
  "failed",
  "停止・再開と二重起動防止",
  "Logical ownerとphysical launcher",
  "Repository context",
]) {
  requireText(runtimeContract, expected);
}
// 実行環境に止められた時の規範は docs の群へ移し、停止理由の blocked から参照する。
const blockedCommandsStandard = docPath("agent_execution_standards/blocked_commands.md");
for (const expected of [
  "# 実行環境に止められた command",
  "agentがcommandを実行してよいとtask levelで判定したことは、実行環境がそのcommandを通すことを意味しない。",
  "実行環境に止められた場合、agentは迂回せず停止し、利用者へ返す。別のcommandで同じ結果を得ようとしない。",
  "特定の実行基盤（infrastructure-as-code toolなど）に依存する手順はこのfileへ書かない。",
]) {
  requireText(blockedCommandsStandard, expected);
}
forbidText(runtimeContract, "## 実行環境gate", "child 委譲の契約に残る実行環境 gate");
requireText(runtimeContract, `- \`blocked\`: 必須入力・外部状態・権限が不足している。実行環境にcommandを止められた場合も、権限が不足している状態の一種としてこれに当たる（[\`blocked_commands.md\`](${relativeLink(runtimeContract, docPath("agent_execution_standards/blocked_commands.md"))})）。`);
requireText(runtimeContract, `commandを実行しうる任意のskillが従う、実行環境に止められた時の規範は[\`blocked_commands.md\`](${relativeLink(runtimeContract, docPath("agent_execution_standards/blocked_commands.md"))})が持つ。`);
requireText(callerContract, `実行環境にcommandを止められた時の扱いは[\`blocked_commands.md\`](${relativeLink(callerContract, docPath("agent_execution_standards/blocked_commands.md"))})に従う。`);
requireText(docPath("README.md"), "## 6群への入口");
requireText(docPath("README.md"), "[agent_execution_standards/](./agent_execution_standards/)** — AI agent に作業を実行させる時に、AI agent と、それを動かす実行環境（host の実行許可の仕組み、sandbox、分類器等）の性質から起きる、AI agent に特有の詰まり方への対処の群。");
requireText(docPath("README.md"), "  - 判断の問い: 「この規範は、既存の群のどれか一つに収まるか。収まらないなら、開発・文書・思考のどの作業にも同じ形で効くか」");
requireText(docPath("README.md"), "**[development_standards/](./development_standards/)** — 開発にまつわる標準（命名、エンティティ設計、開発の進め方、基盤）");

// 復帰確認を元作業の再実行と分け、実行規範・処理・検証を対応させる。
const cloudRecoveryStandard = docPath("agent_execution_standards/cloud_environment_recovery.md");
for (const expected of [
  "# クラウド環境の待機・復帰確認",
  "## 監視する条件と実行する場所を確かめる",
  "## 接続中に処理と再開点を準備する",
  "## 待機を通知し、実際の作業先を確認する",
  "## 結果を元作業へ返し、照合して再開する",
  "## 停止・監視不能・実行hostの終了を区別する",
  "監視処理は、元作業の書込み・commit・pushを再実行しない。",
  "現時点のscriptはCodexのクラウド環境に特化している。",
  "Claudeでも方針は共通だが、scriptやadapterは実行環境やtoolに応じて変わり得る。",
]) {
  requireText(cloudRecoveryStandard, expected);
}
for (const path of [
  `${pluginRoot}/scripts/cloud-environment/watch-cloud-environment.js`,
  `${pluginRoot}/scripts/cloud-environment/probe-cloud-workspace.sh`,
  "scripts/verification/test-cloud-environment-recovery.mjs",
]) {
  requireExists(path);
}
requireText("README.md", "node --test scripts/verification/test-cloud-environment-recovery.mjs");
for (const path of [
  `${pluginRoot}/scripts/cloud-environment/watch-cloud-environment.js`,
  `${pluginRoot}/scripts/cloud-environment/probe-cloud-workspace.sh`,
]) {
  requireText(path, "現時点ではCodexのクラウド環境");
  requireText(path, "Claudeでも");
  requireText(path, "変わり得る");
}
requireText(".agents/skills/tumeda-dev-plugin-context.md", "`plugins/tumeda-dev/docs/agent_execution_standards/`");

// 環境復帰は専用skillが所有し、thinkや他skillへ起動指示を配らない。
const cloudRecoverySkill = skillPath("recover-cloud-environment/SKILL.md");
requireExists(cloudRecoverySkill);
requireFrontmatter(cloudRecoverySkill, "name: recover-cloud-environment");
requireText(cloudRecoverySkill, "cloud_environment_recovery.md");
requireText(cloudRecoverySkill, "元作業への最初の変更より前");
requireText(cloudRecoverySkill, "元の担当");
requireText(cloudRecoverySkill, "権限");
requireExists(skillPath("recover-cloud-environment/agents/openai.yaml"));
requireText(skillPath("recover-cloud-environment/agents/openai.yaml"), "$recover-cloud-environment");
requireText(cloudRecoveryStandard, "準備・待機・復帰確認を実行する入口は[recover-cloud-environment]");
requireText(cloudRecoveryStandard, "const prepared = load(preparedKey);");
requireText(skillPath("README.md"), "**recover-cloud-environment**");
forbidText(thinkThroughSkill, "recover-cloud-environment", "環境復帰をthinkの起動入口にしない");
forbidText(thinkStandardsPath("README.md"), "[共通の待機・復帰確認]", "却下された環境復帰の共通入口");

// Codexで進め方自体が未決な時だけ、task-design内で合意と局所確認を行う。
const codexDesignProcess = skillPath("task-design/codex-design-process.md");
requireExists(codexDesignProcess);
requireText(taskDesignSkill, "初稿や骨格を具体化する前に[codex-design-process.md](codex-design-process.md)を読む。");
requireText(taskDesignSkill, "Codexで途中の進め方が未決又は変更を要する時は、[codex-design-process.md](codex-design-process.md)へ戻り");
for (const expected of [
  "# Codexで設計作業の進め方を合意する",
  "## 適用する場面と、元の手順へ返す条件",
  "## 進め方の判断を分けて議論へ渡す",
  "## 小さなまとまりで確かめ、次へ進む",
  "## 進め方が変わった時に合意を更新する",
  "## 確定した結果を元の設計loopへ返す",
]) {
  requireText(codexDesignProcess, expected);
}
forbidText(thinkThroughSkill, "codex-design-process.md", "設計の具体の段取りをthinkへ起動させない");
forbidText(thinkStandardsPath("README.md"), "codex-design-process.md", "設計の具体の段取りをthinkへ起動させない");

// 将来の不足を許しても、完了した部分の現在の約束と実態は一致させる。
const incrementalConsistency = docPath("development_standards/development_flow/incremental_consistency.md");
requireExists(incrementalConsistency);
for (const expected of [
  "# 段階的に作る時の整合性",
  "## 完了させるまとまりと、現在の約束を定める",
  "## 将来の不足と、現在の不整合を分ける",
  "## 内側と受渡しの両方を確かめる",
  "## 想定外を切り分け、変更した約束の影響を確認する",
  "## 確認した小さな完了を、次の変更の土台にする",
]) {
  requireText(incrementalConsistency, expected);
}
requireText(docPath("development_standards/README.md"), "[incremental_consistency.md](./development_flow/incremental_consistency.md)");
requireText(skillPath("task-design/tasklist-design.md"), `[段階的に作る時の整合性](${relativeLink(skillPath("task-design/tasklist-design.md"), docPath("development_standards/development_flow/incremental_consistency.md"))})`);

const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
requireText(runtimeProfiles, "## 推論強度の基準");
requireText(runtimeProfiles, "## delegated-execution");
forbidText(runtimeProfiles, "standard-execution", "旧profile名");

const agentDerivedSkills = [
  skillPath("tasklist-executor/SKILL.md"),
  skillPath("visual-inspector/SKILL.md"),
  skillPath("test-runner/SKILL.md"),
];
for (const relativePath of agentDerivedSkills) {
  requireFrontmatter(relativePath, "context: fork");
  requireText(relativePath, "execution-contracts.md");
  requireText(relativePath, `\`${relativeLink(relativePath, `${pluginRoot}/model-profiles.md`)}\``);
  requireText(relativePath, "delegated-execution");
  requireText(relativePath, "Codex");
}
requireText(skillPath("tasklist-executor/SKILL.md"), "tasklist、DoD判定、checkbox、child結果の転記を更新するのはこのskillだけ");
requireText(skillPath("tasklist-executor/SKILL.md"), `\`escalate-plugin-skill-fix\`へ[保留条件の再確認](${relativeLink(skillPath("tasklist-executor/SKILL.md"), skillPath("escalate-plugin-skill-fix/pending-escalations.md"))}#元担当の状態遷移から再確認する)を依頼`);
requireText(skillPath("facilitate-discussion/templates/proposal-sections/README.md"), "埋め込みを囲むfenceを `` ```` `` のように内側より長くする。diffの文脈行のように先頭に空白がある `` ``` `` の行も、同じ長さのfenceを閉じる。");
requireText(skillPath("tasklist-executor/SKILL.md"), "確認の途中で確認の対象（code、依存の宣言、設定）を変えたら、変更を対象へ載せてから（起動・build・deploy をし直してから）、その確認を最初の手順からやり直し");
requireText(skillPath("tasklist-executor/SKILL.md"), "変える前に通った手順の結果は、変えた後の対象について通過したことにならない");
// 全体の試験の対象は repository の code の全体であり、走らせている間に次の task を書き進めた回は判定に使わない。
requireText(skillPath("tasklist-executor/SKILL.md"), "やってしまいがちな失敗: 確認の対象を、確かめている task が変えた file だけと読み、全体の試験を裏で走らせたまま、次の task の code や試験を書き進める。");
requireText(skillPath("tasklist-executor/SKILL.md"), "書き換えながら走らせた回は、通っても落ちても、書き換えずに走らせ直してから判定し、落ちた件の原因をその回の結果から探さない");
// 同じ資源を使う試験を同時に走らせない。同時に走らせるかを決めるのは、child を起動する tasklist-executor である。
requireText(skillPath("tasklist-executor/SKILL.md"), "試験を走らせている間は、同じ資源（試験の DB、port、一時 file の置き場）を使う別の試験を、同時に走らせない。");
requireText(skillPath("tasklist-executor/SKILL.md"), "同時に走らせた回は資源の取り合いで落ちることがあり、その失敗は code を試した結果にならない。");
requireText(skillPath("tasklist-executor/SKILL.md"), "確認のために、作業を破棄しても残る場所（本番の環境、他の人や他の app と共用の DB 等）へデータを作ったら、確認の中で消し、消えたことを確かめてから `[x]`");
requireText(skillPath("tasklist-executor/SKILL.md"), "落ちた時点で作ったデータが残っていないかを確かめ、残っていれば消してから報告する");
// 確認の担当と手段は、designの合意の条件にせず、tasklistを作る時に定石で決める。定石に当たらない確認だけdesignへ戻る。
forbidText(taskDesignSkill, "- **確認の担当と手段**: designが定める確認", "designの合意の条件にした確認の担当と手段");
forbidText(taskDesignTemplate, "## テスト方針", "designの雛形のテスト方針の節");
forbidText(taskDesignTemplate, "誰が（assistantか利用者か）どの手段で検証するか", "designで全ての確認の担当と手段を書かせる記入例");
requireText(taskDesignTemplate, "各基準を誰が（assistantか利用者か）、どの手段で確かめるかは、ここに書かない。tasklistを作る時に、`tasklist-design.md`の「確認の担当と手段」が挙げる定石（変更した挙動のtest、画面の撮影、利用者の確認等）から決める。");
requireText(taskDesignTemplate, "確かめ方まで書くのは、定石のどれにも当たらないと、designの時点で分かっている基準だけである。");
requireText(tasklistDesign, "\n### 確認の担当と手段\n");
requireText(tasklistDesign, "どの定石にも当たらない確認があれば、tasklistの作成を止めて`SKILL.md`のStep 3へ戻る。戻って決めるのは、その確認の確かめ方だけである。");
requireText(tasklistDesign, "- [ ] **`design.md`が定める確認の一つ一つに、担当と手段を書いたtaskがあるか**");
requireText(taskDesignSkill, "decisionが、この作業の外でも前提として読まれる事柄（構成、原則、環境）を変える時は、変わる前の前提を書いている文書をrepository全体から探す。");
requireText(taskDesignSkill, "当てるcaseには、基準が当てはまらないはずのcaseを一つ以上含め、そこで基準が働かないことを確認する。");
requireFrontmatter(skillPath("tasklist-executor/SKILL.md"), "model: sonnet");
requireFrontmatter(skillPath("tasklist-executor/SKILL.md"), "context: fork");
requireFrontmatter(skillPath("tasklist-executor/SKILL.md"), "effort: medium");
for (const expected of ["Read", "Grep", "Glob", "Edit", "Write", "Bash", "Agent"]) {
  requireFrontmatter(skillPath("tasklist-executor/SKILL.md"), expected);
}
for (const expected of [
  "同directoryの`./design.md`",
  "別directoryを探索・推測せず`blocked`",
  "`roadmap.md`を作成・更新しない",
  "親roadmap pathを探索せず",
  "tasklist完了resultだけをcallerへ返す",
]) {
  requireText(skillPath("tasklist-executor/SKILL.md"), expected);
}
requirePattern(
  skillPath("tasklist-executor/SKILL.md"),
  /failed[\s\S]{0,160}blocked[\s\S]{0,160}\[ \]/u,
  "failed / blocked時の未完了維持",
);
for (const relativePath of [
  skillPath("visual-inspector/SKILL.md"),
  skillPath("test-runner/SKILL.md"),
]) {
  requirePattern(
    relativePath,
    /tasklist[\s\S]{0,100}(?:変更しない|更新しない)/u,
    "childのtasklist非更新",
  );
  requireText(relativePath, "passed");
  requireText(relativePath, "failed");
  requireText(relativePath, "blocked");
}

const requestPath = "inline runtime request";
const passedPath = "inline passed result";
const failedPath = "inline failed result";
const requestFixture = {
  request_id: "runtime-contract-test-1",
  kind: "test-runner",
  tasklist: ".design-records/example/tasklist.md",
  task: "phase-1-test-1",
  attempt: 1,
  artifact_directory: "artifacts/runtime-contract-test-1/",
  status: "requested",
  checks: [
    {
      operation: "許可されたtest commandを実行する",
      expected: "対象testの終了codeが0になる",
    },
  ],
  dod: ["対象testがgreenになる"],
};
const passedFixture = {
  request_id: "runtime-contract-test-1",
  attempt: 1,
  status: "passed",
  artifact_directory: "artifacts/runtime-contract-test-1/",
  result: "artifacts/runtime-contract-test-1/result-passed.md",
  summary: "対象testは終了code 0で完了した",
};
const failedFixture = {
  request_id: "runtime-contract-test-1",
  attempt: 1,
  status: "failed",
  artifact_directory: "artifacts/runtime-contract-test-1/",
  result: "artifacts/runtime-contract-test-1/result-failed.md",
  summary: "対象testは失敗した。executorは対応taskを未完了のまま維持する",
};

requireFields(requestPath, requestFixture, [
  "request_id",
  "kind",
  "tasklist",
  "task",
  "attempt",
  "artifact_directory",
  "status",
  "checks",
  "dod",
]);
for (const [relativePath, fixture] of [
  [passedPath, passedFixture],
  [failedPath, failedFixture],
]) {
  requireFields(relativePath, fixture, [
    "request_id",
    "attempt",
    "status",
    "artifact_directory",
    "result",
    "summary",
  ]);
}

if (requestFixture) {
  if (!["visual-inspector", "test-runner"].includes(requestFixture.kind)) {
    failures.push(`${requestPath}: kindが許容値ではない`);
  }
  if (requestFixture.status !== "requested") {
    failures.push(`${requestPath}: statusはrequestedでなければならない`);
  }
  if (!Number.isInteger(requestFixture.attempt) || requestFixture.attempt < 1) {
    failures.push(`${requestPath}: attemptは1以上の整数でなければならない`);
  }
  if (!Array.isArray(requestFixture.checks) || requestFixture.checks.length === 0) {
    failures.push(`${requestPath}: checksは1件以上必要`);
  }
  if (!Array.isArray(requestFixture.dod) || requestFixture.dod.length === 0) {
    failures.push(`${requestPath}: dodは1件以上必要`);
  }
}

for (const [relativePath, fixture, expectedStatus] of [
  [passedPath, passedFixture, "passed"],
  [failedPath, failedFixture, "failed"],
]) {
  if (!fixture) continue;
  if (!["passed", "failed", "blocked"].includes(fixture.status)) {
    failures.push(`${relativePath}: statusが許容値ではない`);
  }
  if (fixture.status !== expectedStatus) {
    failures.push(`${relativePath}: statusは${expectedStatus}でなければならない`);
  }
  if (!Number.isInteger(fixture.attempt) || fixture.attempt < 1) {
    failures.push(`${relativePath}: attemptは1以上の整数でなければならない`);
  }
  if (
    requestFixture &&
    (fixture.request_id !== requestFixture.request_id ||
      fixture.attempt !== requestFixture.attempt)
  ) {
    failures.push(`${relativePath}: request IDまたはattemptがrequestと一致しない`);
  }
}
if (failedFixture && !failedFixture.summary.includes("未完了")) {
  failures.push(`${failedPath}: failed resultはtaskの未完了維持を明示する`);
}

const prHelper = `${pluginRoot}/scripts/github/create_or_get_pr.sh`;
requireExists(prHelper);
requireAbsent(skillPath("steering/scripts/github/create_or_get_pr.sh"));
requireAbsent(
  skillPath("tasklist-executor/scripts/github/create_or_get_pr.sh"),
);
requireText(tasklistDesign, "scripts/github/create_or_get_pr.sh");
requireText(tasklistTemplate, "scripts/github/create_or_get_pr.sh");
// PR を作る script は plugin の直下に置き、起点を plugin の skills directory と書かない。
for (const relativePath of [
  tasklistTemplate,
  skillPath("tasklist-executor/SKILL.md"),
  skillPath("share-work-in-progress/SKILL.md"),
  skillPath("maintenance-plugin-context/templates/tumeda-dev-plugin-context.md"),
  ".agents/skills/tumeda-dev-plugin-context.md",
]) {
  forbidText(relativePath, "skills directory", "PR 作成 script の旧い起点");
}
requireText(tasklistTemplate, "pathの起点はpluginの直下である。");
requireText(skillPath("share-work-in-progress/SKILL.md"), "script pathの起点はpluginの直下である。");
for (const expected of [
  "原文、関連する実装・design・plan、原因、採用方針、決定",
  "review後に実装を自動再開しない",
  "current branchが公開可能なnon-default branch",
]) {
  requireText(tasklistTemplate, expected);
}
for (const expected of [
  "phase末や作業末にまとめて更新しない",
  "時間不足",
  "合意済みplanの変更により元taskが不要または別実装へ置換",
]) {
  requireText(skillPath("tasklist-executor/SKILL.md"), expected);
}
requireText(
  skillPath("tasklist-executor/SKILL.md"),
  "host・tool・外部環境が動かない",
);

// 移植・追随の規約は、maintenance-plugin-context から独立した import-into-plugin が持つ。
const migrationPolicy = skillPath("import-into-plugin/SKILL.md");
requireAbsent(skillPath("maintenance-plugin-context/maintenance_policies/migration.md"));
requireAbsent("docs/maintenance_policies");
requireText("AGENTS.md", "`import-into-plugin` skill");
forbidText(skillPath("maintenance-plugin-context/SKILL.md"), "## Maintenance policies", "移植・追随の規約を親skillから指す旧い節");
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "正本は`import-into-plugin`");
forbidText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "migration.md", "移植・追随の規約の旧い置き場");
const functionMigrationPolicy = `${pluginRoot}/docs/common_standard/function_migration_policy.md`;
requireExists(functionMigrationPolicy);
for (const expected of [
  "function_migration_policy.md",
  "機密情報を残すことも、汎用化を理由にfunctionを薄めることも許可しない",
]) {
  requireText(migrationPolicy, expected);
}
for (const expected of [
  "移行前の能力",
  "ユーザーが変更として明示指示した追加・変更",
  "実装者の提案にユーザーが明示合意した追加・変更",
  "構造ledger",
  "contract ledger",
  "未分類削除と未分類追加は常に失敗",
  "## 5. 変更が必要なときの合意gate",
  "## 7. White-box検証",
  "Git差分の削除行",
  "Git追加行と移行後の全contract",
  "独立した章を薄い箇条書き一つへ置き換え",
  "black-box検証をwhite-box検証の代替にしてはならない",
  "失敗実装へ継ぎ足す",
  "未監査 0 / 未分類削除 0 / 未分類追加 0",
  "文面を一字も変えずに移す構造範囲（fileや節の移動）は、範囲を一行としてcontract ledgerへ載せ、`MOVE`に分類してよい。",
  "baselineから切り出した範囲と移行後の範囲がバイト単位で一致することで照合する。",
  "文面が一字でも変わる範囲（見出し、冒頭の説明、path、分ける境目）は、この扱いにせず§3の意味単位へ分解する。",
]) {
  requireText(functionMigrationPolicy, expected);
}
requireText(
  migrationPolicy,
  "固有情報の除去と意味保存を同時に満たせないcontractは移植を停止する",
);

for (const forbidden of [
  "### 4) Designレビュー",
  "### 7) tasklist の自己レビュー",
  "create_working_dir=true`を渡す",
]) {
  forbidText(advanceRoadmapSkill, forbidden, "advance-roadmapへ逆流した旧plan設計契約");
}
forbidText(
  tasklistTemplate,
  "（親ロードマップがある場合のみ）親の `roadmap.md`",
  "tasklistから親roadmapを更新する旧契約",
);

const contextMaintainer = skillPath("maintenance-plugin-context/SKILL.md");
// 配る雛形と、このrepository自身のcontextは別のfileである（issue #29）。
// 雛形は maintenance-plugin-context が自分の templates/ から写す。雛形には見出しと記入の手引きだけを置き、このrepositoryの事実を書かない。
const contextTemplate = skillPath("maintenance-plugin-context/templates/tumeda-dev-plugin-context.md");
const repositoryContext = ".agents/skills/tumeda-dev-plugin-context.md";
requireExists(contextTemplate);
requireExists(repositoryContext);
requireAbsent(skillPath("tumeda-dev-plugin-context.md"));
requireText(contextMaintainer, "現在実行中のこのskillの`SKILL.md`と同じdirectoryにある`templates/tumeda-dev-plugin-context.md`をtemplateとして読む。");
forbidText(contextMaintainer, "親の親directory（pluginの`skills/` root）", "雛形をskillsの直下から読む旧手順");
requireText(contextTemplate, "置き場所の一覧（形と作り方は `doc-enricher/place-map.md`）");
for (const guide of [
  "<!-- 技術検証 command、成果物配置、技術検証制約、tasklist設計で必要な事項だけこの下に記載 -->",
  "<!-- commit、push、PRをtasklistへ含められる条件、remote、branch規約。公開を常に要求する記述にはしない -->",
  "<!-- 例: `AGENTS.md`。skill が読むべき instruction file と役割を記載 -->",
  "<!-- 例: `docs/architecture.md`。設計意図・責務境界を知る文書だけ記載 -->",
  "<!-- 例: `docs/development/formatting.md`。命名、formatting 等の規約を書いた repository の文書の path と、その文書が扱う範囲を記載。規約そのものは repository の文書に置き、ここへ写さない -->",
  "<!-- 例: `docs/development/testing.md`。test の配置・命名・必須範囲を書いた repository の文書の path と、その文書が扱う範囲を記載。方針そのものは repository の文書に置き、ここへ写さない。実行 command は書かない -->",
  "<!-- 例: package test suite を実行する command と前提条件を記載 -->",
  "<!-- 例: repository 全体の lint / format check command と前提条件を記載 -->",
]) {
  requireText(contextTemplate, guide);
}
for (const fact of [
  "plugins/tumeda-dev",
  "scripts/",
  "なし。このrepository",
  "### version bump",
  "### 置き場所の一覧",
]) {
  forbidText(contextTemplate, fact, `配る雛形に入ったこのrepositoryの事実「${fact}」`);
}
for (const heading of ["### version bump", "### 置き場所の一覧", "### Git / GitHub公開条件", "### 全体 test command"]) {
  requireText(repositoryContext, heading);
}
// .agents/skills は普通のdirectoryで、各skillのdirectoryへのsymbolic linkと、このrepository自身のcontextだけを持つ（論点2）。
{
  const agentsSkills = resolve(root, ".agents/skills");
  if (lstatSync(agentsSkills).isSymbolicLink()) {
    failures.push(".agents/skills: 普通のdirectoryであるべきところがsymbolic linkである");
  } else {
    // Claude Code等が作業directoryに作る`.claude/`のように、`.`で始まるentryはskillとして数えない（skillDirsの作り方）。
    const skillNames = [...skillDirs.keys()];
    for (const name of skillNames) {
      const linkPath = resolve(agentsSkills, name);
      if (!existsSync(linkPath) || !lstatSync(linkPath).isSymbolicLink()) {
        failures.push(`.agents/skills/${name}: skillのdirectoryへのsymbolic linkが無い`);
      } else if (readlinkSync(linkPath) !== `../../${pluginRoot}/skills/${skillDirs.get(name)}`) {
        failures.push(`.agents/skills/${name}: symbolic linkの先が ../../${pluginRoot}/skills/${skillDirs.get(name)} でない`);
      }
    }
    for (const entry of readdirSync(agentsSkills, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      if (entry.isSymbolicLink() && !skillNames.includes(entry.name)) {
        failures.push(`.agents/skills/${entry.name}: 対応するskillのdirectoryが無いsymbolic link`);
      } else if (!entry.isSymbolicLink() && entry.name !== "tumeda-dev-plugin-context.md") {
        failures.push(`.agents/skills/${entry.name}: skillへのsymbolic linkとcontext以外のfile`);
      }
    }
  }
}
for (const expected of [
  "| `task-design` | プロジェクト指示、アーキテクチャ文書、開発規約、テスト方針、全体 test command、全体 lint command |",
  "UI確認環境、Git/GitHub公開条件、作業の外へ残るactionの差し込み",
  "advance-roadmap固有情報として返さない",
  "| `advance-roadmap` | プロジェクト指示、アーキテクチャ文書、開発規約、テスト方針 |",
]) {
  requireText(contextMaintainer, expected);
}
for (const expected of [
  "## task-design",
  "### UI確認環境",
  "### Git / GitHub公開条件",
  "### 作業の外へ残るactionの差し込み",
  "## advance-roadmap",
  "子phaseのbinding・status伝播に必要な制約",
]) {
  requireText(contextTemplate, expected);
}
forbidText(contextTemplate, "現在の宣言値は", "templateへ書かれたversion実値");

const escalateSkill = skillPath("escalate-plugin-skill-fix/SKILL.md");
const escalateMetadata = skillPath("escalate-plugin-skill-fix/agents/openai.yaml");
requireExists(escalateSkill);
requireExists(escalateMetadata);
requireText(prepareDesignRecordSkill, "branch_from_basename");
requireText(taskDesignSkill, "branch_from_basename");
requireText(escalateSkill, "`task-design`を`branch_from_basename=true`で起動");
requireText(escalateSkill, "branch_from_basename");
for (const heading of [
  "## 起動gate",
  "## plugin repositoryの判定",
  "### 作業対象の切り替え",
  "## 引き渡し後",
  "## 責務境界",
  "## このskillが絶対にやらないこと",
]) {
  requireText(escalateSkill, heading);
}
requireText(escalateSkill, "### plugin repositoryでの作業完了後の取り込み");
// 取り込みと反映はescalateの内部指示が持つ。SKILL.mdは見出しと参照を残す（contextが見出しの名前で指す）。
const escalateIntegration = skillPath("escalate-plugin-skill-fix/integrate-plugin-changes.md");
requireExists(escalateIntegration);
requireText(escalateSkill, "[取り込みと反映](integrate-plugin-changes.md)に従い、PRを記録として作り、手元で`main`へ取り込み、pluginをupdateする。");
requireText(escalateSkill, "反映する操作は[取り込みと反映](integrate-plugin-changes.md)の8に従う。");
requireText(escalateSkill, "提案が当てはまる範囲と置き場の候補は、[`doc-enricher`の「4. 当てはまる範囲を測る」](../../task-design/doc-enricher/SKILL.md#4-当てはまる範囲を測る)と[「6. 置き場所を決める」](../../task-design/doc-enricher/SKILL.md#6-置き場所を決める)の測り方で決める。");
requireText(escalateIntegration, "作業branchを`main`へmergeする");
requireText(escalateIntegration, "## pluginをupdateする");
requireText(escalateIntegration, "installされたpluginのcommitが`main`の先端と一致することを確かめる");
requireText(escalateIntegration, "利用者へ依頼するのは、agentから実行できない8の操作だけである");
requireText(escalateIntegration, "escalate経由でないplugin repositoryの作業は、この流れに従わない。");
requireText(escalateIntegration, "`git merge --no-ff <作業branch>`で、作業branchを`main`へmergeする。merge commitのmessageは「Merge pull request #<PR番号>: <PRの題名>」にする。");
requireText(escalateIntegration, "PRを作るのは、どの変更がひとまとまりかを記録するためである。");
requireText(escalateIntegration, "GitHub上でPRをmergeする操作は、assistantが行わない。");
forbidText(escalateIntegration, "PRを経由せず");
forbidText(escalateSkill, "修正後のskillで動きたい場合は、sessionをresumeする");
// escalate経由の取り込みの規則はescalateが持つ。利用先へ配る文脈のtemplateに写さない。
requireText(repositoryContext, "default branchの上で直接commitしない。作業はbranchで行う。");
forbidText(contextTemplate, "plugin repositoryでの作業完了後の取り込み");
forbidText(contextTemplate, "commitとpushをdefault branchへ直接行わない");

// Blocker resolutionは起動する側の約束の唯一の例外であり、tasklist-executorの別の内部指示に置く（論点27）。
const blockerResolution = skillPath("tasklist-executor/blocker-resolution.md");
requireExists(blockerResolution);
requireText(callerContract, "## Blocker resolution");
requireText(callerContract, "[`blocker-resolution.md`](blocker-resolution.md)を読んで従う。");
requireText(
  callerContract,
  "唯一の例外は[Blocker resolution](blocker-resolution.md)であり、その成立条件と手順は同fileが持つ。"
);
requireText(advanceRoadmapSkill, `唯一の例外は[\`tasklist-executor/blocker-resolution.md\`](${relativeLink(advanceRoadmapSkill, skillPath("tasklist-executor/blocker-resolution.md"))})のBlocker resolutionであり、その成立条件と手順は同fileが持つ。`);
for (const expected of [
  "## 例外が成立する2条件",
  "## 設計で潰せた不確実性を持ち込まない",
  "## blockerを解消してもFlowの成果にはしない",
  "## 検知時の確認",
  "## 自走の範囲と報告",
  "## 離脱したstepへの復帰",
  "`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/subagent_report/`",
]) requireText(blockerResolution, expected);
forbidText(callerContract, "#### 例外が成立する2条件", "blocker-resolution.mdへ移したBlocker resolutionの本文");
requireExists(skillPath("prepare-design-record/.gitignore.sample"));
requireText(skillPath("prepare-design-record/.gitignore.sample"), "*/*/*/task-design-catch-up/");
// このrepository自身の.design-records/.gitignoreも、利用先へ配る見本の全patternを持つ。見本へ足した行に遅れないようにする。
{
  const samplePatterns = readFileSync(resolve(root, skillPath("prepare-design-record/.gitignore.sample")), "utf8").split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
  for (const pattern of samplePatterns) requireText(".design-records/.gitignore", pattern);
}
requireAbsent(skillPath("steering/.gitignore.sample"));

// 初期化skillは、利用先のrootの AGENTS.md を見本から置き、pluginが管理する範囲を見本と照らす（論点5、7、15〜18、22〜24）。
const initializeSkill = skillPath("initialize-repository-for-plugin/SKILL.md");
const agentsSample = skillPath("initialize-repository-for-plugin/AGENTS.md.sample");
const managedBegin = "<!-- tumeda-dev:managed:begin\nこの範囲は、tumeda-dev pluginの初期化skillが見本と同じに保つ。ここを直さず、範囲の外へ書く。\n-->";
const managedEnd = "<!-- tumeda-dev:managed:end -->";
requireExists(initializeSkill);
requireExists(agentsSample);
requireExists(skillPath("initialize-repository-for-plugin/agents/openai.yaml"));
requireFrontmatter(initializeSkill, "name: initialize-repository-for-plugin");
for (const expected of [
  "## 見本と、pluginが管理する範囲",
  "[`AGENTS.md.sample`](AGENTS.md.sample)",
  "| 無い | 無い | [見本を置く](#見本を置く) |",
  "| 無い | file | [`CLAUDE.md`の中身を`AGENTS.md`へ移す](#claudemdの中身をagentsmdへ移す) |",
  "| ある | 無い | [`CLAUDE.md`のsymbolic linkを置く](#claudemdのsymbolic-linkを置く)の後、[範囲を見本と照らす](#範囲を見本と照らす) |",
  "| ある | file（`AGENTS.md`へのsymbolic linkでない） | [`CLAUDE.md`の中身を`AGENTS.md`へ移す](#claudemdの中身をagentsmdへ移す) |",
  "どの変更も、示して承認を得てから行う。",
  "印の無い`AGENTS.md`へ範囲を置く時は、範囲をfileの末尾に置く。",
  "- 他の節は、そのままの順で範囲の前に残す",
  "`.design-records/`の中のfileであり、`prepare-design-record`の手順6が確かめる",
]) {
  requireText(initializeSkill, expected);
}
requireText(agentsSample, "## repository の構成");
requireOrderedText(agentsSample, [managedBegin, "## 常用するplugin", "## 口調", "## 毎ターン適用する思考の作法", "## memory を使わない", "## 文書の言語", managedEnd], "見本の管理する範囲の節の順");
forbidText(agentsSample, "plugins/tumeda-dev/", "見本に入ったこのrepositoryのpath");
forbidText(agentsSample, ".claude/hooks/", "見本に入ったhookによる常時注入");
// context が持つのは plugin の skill が求めた事実であり、決まりそのものは repository の文書が持つ（maintenance-plugin-context の「選択的読取」）。
requireText(agentsSample, "- pluginのskillが求めるrepository固有の事実（文書の在り処、command、branchの形式）は `.agents/skills/tumeda-dev-plugin-context.md` が持つ。決まりそのものは、contextが指すrepositoryの文書が持つ。");
forbidText(agentsSample, "repository固有の文書・command・規約は", "見本の、context を規約の置き場と読める文");
requireText("README.md", "決まりそのものはrepositoryの文書に置き、contextはその在り処を指す。");
forbidText("README.md", "repository固有の文書・command・規約は", "運用契約の、context を規約の置き場と読める文");
// このrepositoryの AGENTS.md も、見本と同じ管理する範囲を持つ。見本を直した時に遅れないようにする（論点8、論点21）。
{
  const extractManaged = (relativePath) => {
    const source = read(relativePath);
    const begin = source.indexOf(managedBegin);
    const end = source.indexOf(managedEnd);
    if (begin === -1 || end === -1 || end < begin) {
      failures.push(`${relativePath}: pluginが管理する範囲の印が無い`);
      return undefined;
    }
    return source.slice(begin, end + managedEnd.length);
  };
  const sampleManaged = extractManaged(agentsSample);
  const repositoryManaged = extractManaged("AGENTS.md");
  if (sampleManaged !== undefined && repositoryManaged !== undefined && sampleManaged !== repositoryManaged) {
    failures.push("AGENTS.md: pluginが管理する範囲が、見本 initialize-repository-for-plugin/AGENTS.md.sample と一字一句同じでない");
  }
}
requireText("AGENTS.md", "## repository の構成");
requireText("AGENTS.md", "## 思考の作法の常時注入");
requireText(skillPath("README.md"), "**initialize-repository-for-plugin**");

requireText(
  `${pluginRoot}/docs/development_standards/naming/core.md`,
  "## 表現が同じでも、名前空間が違えば別の意味を持つ"
);

forbidText("AGENTS.md", "正本", "repositoryの自称としての「正本」");
forbidText("README.md", "正本", "repositoryの自称としての「正本」");
forbidText(escalateSkill, "正本repository", "plugin repositoryの自称としての「正本repository」");
forbidText(
  skillPath("README.md"),
  "正本repository",
  "skills READMEに残ったplugin repositoryの自称「正本repository」"
);

// skill-update-reviewは切り出しの候補だけを知らせる。合否・材料不足・内容hashと、切り出し以外の照合を持たない。
const structureReviewFiles = [
  "skill-update-review/SKILL.md",
  "skill-update-review/find-split-candidates.md",
  "skill-update-review/templates/review-result.md",
  "skill-update-review/agents/openai.yaml",
].map(skillPath);
for (const relativePath of structureReviewFiles) requireExists(relativePath);
for (const removed of ["skill-update-review/collect-review-material.md", "skill-update-review/assess-structure.md"]) requireAbsent(skillPath(removed));
requireFrontmatter(structureReviewFiles[0], "name: skill-update-review");
for (const expected of ["find-split-candidates.md", "templates/review-result.md", "## 見るもの、見ないもの", "候補が無いことは", "この指摘は、fileを分けるか、別skillにするかの判断か", "呼ぶだけの別skill、共有指示、script、更新前の比較元は読まない"]) {
  requireText(structureReviewFiles[0], expected);
}
for (const forbidden of ["全体の責務・判断・状態・受渡し", "内容hash", "旧合格を使わない", "材料不足"]) forbidText(structureReviewFiles[0], forbidden);
for (const expected of ["混線の実績がなくても候補とする", "現在の単独利用・他callerの具体要求", "将来予測だけでは独立させない", "変更caseで確かめる", "合格・不合格・材料不足の判定は持たない"]) {
  requireText(structureReviewFiles[1], expected);
}
for (const forbidden of ["規則の正本", "停止・再開・返却", "二重正本", "別用途だけの独立問題"]) forbidText(structureReviewFiles[1], forbidden);
requireText(structureReviewFiles[2], "候補が無ければ「候補なし」");
requireText(structureReviewFiles[3], "$skill-update-review");
for (const relativePath of [taskDesignSkill, tasklistDesign, tasklistTemplate, skillPath("tasklist-executor/SKILL.md"), skillPath("README.md")]) {
  requireText(relativePath, "skill-update-review");
}
for (const relativePath of [taskDesignSkill, tasklistDesign, tasklistTemplate, skillPath("tasklist-executor/SKILL.md")]) {
  requireText(relativePath, "切り出しの候補が返ったら");
  forbidText(relativePath, "内容識別");
  forbidText(relativePath, "材料不足");
}
requireText(taskDesignSkill, "切り出しの候補ごとに、今切り出したか別の作業にしたかが記録されていることも共通の完了条件とする");
for (const expected of [
  "構造を一度の構造案ではなく、論点ごとの決定で固める時は、汎用skillの内部指示を増やす・移す・分ける決定を合意する前に`skill-update-review`を適用する。",
  "共有の文書を持ち主のskillの中へ移すだけの変更も、そのskillの内部指示と参照・読取条件を変えるため対象に入る。",
  "判断の問い: 「この論点の決定は、汎用skillの内部指示を増やす・移す・分けるか」",
]) {
  requireText(taskDesignSkill, expected);
}

// 議論格納・導出変更・明示保留・暫定指示。旧解決guardは内部ownerへ移した。
const discussionResolve = skillPath("facilitate-discussion/resolve-discussion.md");
const discussionRead = skillPath("facilitate-discussion/read-discussion.md");
const discussionSplit = skillPath("facilitate-discussion/split-discussion.md");
const discussionRoundTrip = skillPath("facilitate-discussion/round-trip.md");
const pendingEscalations = skillPath("escalate-plugin-skill-fix/pending-escalations.md");
const pendingTemplate = skillPath("escalate-plugin-skill-fix/templates/pending-escalation.md");
const temporaryOverrides = skillPath("maintenance-plugin-context/temporary-overrides.md");
const overrideTemplate = skillPath("maintenance-plugin-context/templates/temporary-override.md");
const discussionHelper = skillPath("facilitate-discussion/scripts/inspect-discussion.mjs");
const discussionHelperTest = skillPath("facilitate-discussion/scripts/inspect-discussion.test.mjs");
for (const hookFile of ["claude-code.json", "validate-topic-presentation.mjs", "validate-topic-presentation.test.mjs", "validate-topic-presentation.md"]) requireExists(`${pluginRoot}/hooks/${hookFile}`);
requireText(skillPath("facilitate-discussion/SKILL.md"), "論点を示すchatは、応答の終わりにpluginのhookが照らす。止められたら[`hooks/validate-topic-presentation.md`](../../../hooks/validate-topic-presentation.md)の「止められた時の直し方」を読み、答え直す。");
const pastDecisionsScript = skillPath("facilitate-discussion/scripts/search-past-decisions.mjs");
const pastDecisionsTest = skillPath("facilitate-discussion/scripts/search-past-decisions.test.mjs");
const newFunctionalFiles = [pastDecisionsScript, pastDecisionsTest, discussionResolve, discussionRead, discussionSplit, discussionRoundTrip, pendingEscalations, pendingTemplate, temporaryOverrides, overrideTemplate, discussionHelper, discussionHelperTest];
for (const path of newFunctionalFiles) requireExists(path);
requireText(discussionResolve, "# 議論記録");
requireText(discussionResolve, "### 解決の完了gate");
requireText(discussionRead, "末尾提示・原文応答・現在state・親子と根拠を判断する");
for (const name of ["resolve-discussion.md", "read-discussion.md", "split-discussion.md", "round-trip.md", "route-to-cause-owner.md"]) requireText(discussionSkill, name);
// 原因の分類から決定の後のreviewまでは内部指示へ切り出し、判定と読む条件だけをSKILL.mdに残す。
requireText(discussionSkill, "具体案を作る前に [route-to-cause-owner.md](route-to-cause-owner.md) 全文を読み、原因を分類する。");
requireText(discussionSkill, "> このfeedbackは、提案の選好を変えたのか。それとも提案が依拠していた前提知識の誤りを正したのか。");
forbidText(discussionSkill, "| 原因owner | 判定 | discussionで先に合意するもの |", "内部指示へ切り出した原因ownerの表");
for (const expected of ["# 原因ownerへ戻し、決定の後にreviewする", "## 原因を分類する", "## 一般則と具体ケースの順", "## 決定の後にreviewする", "| 原因owner | 判定 | discussionで先に合意するもの |"]) requireText(discussionCauseOwner, expected);
requireText(discussionIteration, "[route-to-cause-owner.md](route-to-cause-owner.md)の決定の後のreviewから追加検討を記録する時も");
// 引き渡された議論の進め方の6件。読み違えの形を、読み違えた決まりの直後に置く。
requireText(discussionSkill, "論点のタイトルに対象を並べる時（「AとBとCの入力と結果」等）も、同じ問いを対象の一つずつに当てる。");
requireText(discussionSkill, "決定には、論点の問いへの答えと、その答えを成り立たせる変更集合だけを書く。");
requireText(discussionSkill, "提案の中身でなく形（量、分け方、並べ方、示し方、問い方）を変えるよう求めるfeedbackも、修正要求である。");
requireText(discussionRoundTrip, "指示と読むのは、一往復に示す数そのものへの指示だけである。");
requireText(discussionCauseOwner, "一般則は、具体ケースの正しい形を例にして合意する。");
requireText(discussionCauseOwner, "具体ケースの正しい形が一般則だけで一つに決まるかで、合意の順を分ける。");
for (const p of [discussionSkill, discussionCauseOwner]) forbidText(p, "具体ケース固有の修正を先に合意しない", "具体ケースの正しい形より先に一般則を合意させる旧い順");
requireText(discussionRoundTrip, "案の行には、何に合意するかが分かる中身そのものを載せる。");
for (const expected of ["next_offset", "needs_full_read", "snapshot", "compare", "全chunk", "独立構成前"]) requireText(discussionRead, expected);
for (const expected of ["10件を超えた", "最大番号+1", "check-candidate", "原文fileを削除", "自動修復"]) requireText(discussionSplit, expected);
// 論点の重さで一往復を組み、既決・委託から導ける変更も仮決めとして問う。導出を報告で扱うfileは無くした。
requireAbsent(skillPath("facilitate-discussion/derived-change.md"));
for (const p of [discussionSkill, discussionIteration]) forbidText(p, "derived-change.md", "無くした導出変更fileへの参照");
for (const expected of [
  "一つずつ考える",
  "まとめて考える",
  "確かめるだけ",
  "3つまで。確かめるだけを混ぜても合わせて3つまで",
  "応答を受けて回を重ねた論点は、段によらず一往復に1つで示す",
  "利用者の前提への依存を小にするのは、根拠を名指せる時だけにする",
  "前例から答えが一つに決まっても、問わずに決めない",
  "該当する案の行の記号の直後（「a. （仮決め）…」「a. （推奨）…」）に付ける",
  "「ok」は「全部ok」の別名",
  "返事は、名指された論点だけを、その答えとして扱う",
  "採らなかった案と理由は、論点ごとに議論記録の提案と検討記録へ残す",
]) requireText(discussionRoundTrip, expected);
// 仮決め・推奨の印は案の行の頭に置き、案の文を読む前に目に入るようにする。
forbidText(discussionRoundTrip, "該当する案の行の末尾に", "案の行の末尾に置く印");
for (const relativePath of ["facilitate-discussion/templates/proposal-sections/compact-options.md", "facilitate-discussion/templates/proposal-sections/detailed-options.md"].map(skillPath)) {
  requireText(relativePath, "該当する案の行の添字の直後に付ける");
  forbidText(relativePath, "{選択肢を一文で書く}**（推奨）", "案の行の末尾に置く印");
  forbidText(relativePath, "{選択肢を一文で書く}（推奨）", "案の行の末尾に置く印");
}
// 置き方が違う案は、一文で書けても compact のままにせず、今の形と各案の形を並べる。
requireText(skillPath("facilitate-discussion/templates/proposal-sections/compact-options.md"), "案の違いがfileやdirectoryの置き方にある時は、各案を一文（「`src/<領域>/<機能>/` へ移す」等）で書けても、nested listに収まるとは考えない。");
for (const expected of ["論点は、わかった時点で立てる", "依存先待ち", "利用者が明示委託した範囲の選択も含む", "意味を変えない機械的適用・誤字・format・link修正"]) requireText(discussionSkill, expected);
forbidText(discussionSkill, "同じturnで次decisionを確定しない", "一論点ずつ選ぶ前提の旧い確定");
for (const expected of ["### 修正と反映を追跡する", "利用者が修正を一意に指定し、既存権限内であれば再承認を求めず反映できる", "部分反映や検証失敗を全件反映済みにしない"]) requireText(discussionIteration, expected);
for (const expected of ["**重さ:**", "**依存先:**", "以前の記録で、導出・委託した変更の報告に使った保存形である"]) requireText(discussionTemplate, expected);
requireText(discussionHelper, "依存先待ち");
requireText(advancingDiscussionDoc, "## 補助: 一つずつ考える論点と、まとめてよい論点を分ける");
forbidText(advancingDiscussionDoc, "採否を問わず、導いた結果として報告する", "既決から決まる論点を問わずに決める旧い補助");
requireText(taskDesignSkill, "ユーザーへ問わなければ確定しないTBDは、識別した時点で`facilitate-discussion`へ渡し");
forbidText(taskDesignSkill, "この時点ではdiscussion fileの論点・提案・親子関係を組み立てない", "初稿で論点を組み立てない旧い前提");
// 保留したplugin改善は、再開条件が成り立ちうる時点だけで確かめ直し、状態の変わらない知らせを出さない。
for (const expected of ["taskやphaseの完了、executorの停止、作業の再開のたびには依頼しない", "確かめ直して状態が変わらない時は、利用者へ何も伝えない"]) requireText(pendingEscalations, expected);
forbidText(skillPath("tasklist-executor/SKILL.md"), "task／phaseの既存完了条件を実測して次へ進む時は", "taskごとの保留の確かめ直し");
requireText(taskDesignWrapUp, "task-designが依頼するのは、plan無しで元作業全体を完了する時だけ");
// code の構成の型の群と最初の型が在り、development_standards の群の一覧から辿れる。
const codeStructurePatterns = docPath("development_standards/code_structure_patterns/README.md");
requireExists(codeStructurePatterns);
requireExists(docPath("development_standards/code_structure_patterns/external_ai_request.md"));
requireText(docPath("development_standards/README.md"), "**[code_structure_patterns/](./code_structure_patterns/README.md)**");
// 型を足す候補に設計の締めくくりで気づくよう、再発防止reviewの問い2に行き先として置く。
requireText(preventRecurringCorrections, `   - \`repositoryを問わず使えるcodeの構成\`: 前例の無い構成を論点を重ねて決めた議論なら、pluginの[codeの構成の型](${relativeLink(preventRecurringCorrections, codeStructurePatterns)})の候補として利用者へ示し、合意を得て\`escalate-plugin-skill-fix\`で渡す。`);
// 依頼が制限しない限り、作業の目的は本番で運用できる形までを含み、作業の核を別の作業へ回さない。3-5 の読み違えから作業の範囲の標準へ案内する。
const workScope = docPath("development_standards/development_flow/work_scope.md");
requireText(workScope, "## 目的は、本番で運用できる形までを含む");
requireText(workScope, "範囲の一部を別の作業へ回す案を作る前に、依頼の本懐（その作業が果たすべき核）を一文で言い、回すものが本懐に入らないことを確かめる。");
requireText(skillPath("task-design/SKILL.md"), `作業の範囲は [\`work_scope.md\`](${relativeLink(skillPath("task-design/SKILL.md"), workScope)}) の「目的は、本番で運用できる形までを含む」が決める`);
// 合意した決定を書き留める後続は、別の往復で問わずに適用して報告する。origin review と doc-enricher の承認もこれに合わせる。
requireText(skillPath("facilitate-discussion/SKILL.md"), "- 合意した決定を書き留める後続: ");
requireText(discussionCauseOwner, "決定に無い判断を含む候補だけを、`doc-enricher`の承認gateに従って");
requireText(skillPath("facilitate-discussion/round-trip.md"), "ここで問うのは、決定に無い判断である。");
requireText(skillPath("doc-enricher/SKILL.md"), "- 例外は、`facilitate-discussion`の決定の後のreview（origin review）で、");
// 案を比べるための確かめは、比べる全ての案に同じ条件で当てる。
const makingOptions = docPath("think_standards/making_and_choosing_options.md");
requireText(makingOptions, "## 補助: 案を比べるための確かめは、比べる全ての案に同じ条件で当てる");
// 確かめられていない事態への備えは、起きてから作る費用と比べてから作る。確かめられた障害は作業の範囲の標準へ案内する。
requireText(makingOptions, "## 補助: 確かめられていない事態への備えは、起きてから作る費用と比べてから作る");
requireText(makingOptions, `[作業の範囲](${relativeLink(makingOptions, workScope)})の「目的は、本番で運用できる形までを含む」`);
// repository の context は plugin の skill が求めた情報の差し込み場所であり、repository の決まりを置く場所ではない。
requireText(skillPath("maintenance-plugin-context/SKILL.md"), "instanceは、pluginのskillが求めた情報（雛形の節が求める事実と、consumerが必要理由を添えて求めた事実）を差し込む場所である。");
// plan を実行する前に設計を commit し、設計の途中では記録を変えた論点が 30 に達したら commit を促す。
requireText(skillPath("task-design/wrap-up.md"), "## planを実行する前に、設計をcommitする");
requireText(skillPath("task-design/wrap-up.md"), "この規則は、plan無しの公開でも、planを実行する前のcommitでも、");
requireText(skillPath("task-design/SKILL.md"), "前のcommitの後に記録を変えた論点が30に達したら、決定の反映と再評価を終えた切れ目で、");
requireText(skillPath("task-design/SKILL.md"), "[`wrap-up.md`の「planを実行する前に、設計をcommitする」](wrap-up.md#planを実行する前に設計をcommitする)");
// 作り込みの深さの既定と、骨子で止めてよい時・微修正を重ねてよい時を、開発の進め方の群に置き、群の一覧から辿れる。
requireExists(docPath("development_standards/development_flow/build_depth.md"));
requireText(docPath("development_standards/README.md"), "[build_depth.md](./development_flow/build_depth.md)");
// 提案には、相手が答えるのに要る情報を全て載せる。案を作る場面の標準に置く。
requireText(docPath("think_standards/making_and_choosing_options.md"), "## 補助: 提案には、相手が答えるのに要る情報を全て載せる");
// 説明の欠けへの指摘には、説明で応える。指摘を受ける場面の標準に置く。
requireText(docPath("think_standards/receiving_feedback.md"), "## 補助: 説明の欠けへの指摘には、説明で応える");
requireText(docPath("think_standards/README.md"), "切り出した一文が、その操作を離れても考え方・判断の仕方を変えるかを確かめる。操作をする理由としてしか読めない一文は、操作の決まりの一部であり、その担当へ置く。");
requireText(advanceRoadmapSkill, "このskillが依頼するのは、roadmap全体を完了する時だけ");
requireText(callerContract, "起動する側が依頼するのは、元作業全体を完了する時だけ");
for (const relativePath of [taskDesignWrapUp, advanceRoadmapSkill, callerContract]) {
  forbidText(relativePath, "その成立証拠で同じ作業の保留条件を再確認してから", "phaseごとの保留の確かめ直し");
}
requireOrderedText(escalateSkill, ["\n## 起動gate\n", "\n## 作業先を切り替える前の保留判定\n", "\n## plugin repositoryの判定\n"], "起動後・repository判定前の保留判定");
// 利用者の確かめを実行許可の画面に当てない。
requireText(tasklistDesign, "実行環境の実行許可の画面（agentがtoolを実行する前に利用者へ出す確認）を、利用者が確かめる手段にしない。");
// 利用者の発言（合意、確認の返事、commitの計画へのok）を受けて進む所は起動する側が行い、tasklist-executorはその手前で返る。
// 中継した合意でtasklist-executorに走らせる旧い決まりと、completedを全taskの完了とする旧い意味を戻さない。
requireText(callerContract, "## 利用者の発言を受けて進む所");
requireText(callerContract, "- 利用者の合意が要るcommand（tasklistで合意した取り返しのつかない操作等）を、tasklist-executorに走らせない。");
requireText(callerContract, "2. 合意を得たら、示したとおりのcommandを一度だけ走らせる。");
requireText(callerContract, "利用者がまだ与えていない承認や、「利用者が実行許可の画面で見る」のようなまだ起きていない確かめを、事実として書かない。");
requireText(callerContract, "- tasklist-executorが`user_confirmation_required`または`completed`で返った後は、起動する側だけが、確認のtask、その後のtask、実装の終わりの見直し、完了後のactionを書く。");
requireText(callerContract, "tasklist-executorの`completed`は、tasklist-executorが行うtaskが全て終わったことを示すだけであり、元作業全体の完了ではない。");
forbidText(callerContract, "利用者の合意の原文と、合意したcommandの一覧をそのまま渡す", "中継した合意でtasklist-executorに走らせる旧い決まり");
requireText(runtimeContract, "- `completed`: tasklist-executorが行うtaskとそのDoDが全て完了した。");
forbidText(runtimeContract, "- `completed`: 全taskとDoDが完了した。", "completedを全taskの完了とする旧い意味");
requireText(skillPath("tasklist-executor/SKILL.md"), "- 起動する側から届いた利用者の合意・確認を、利用者の承認として扱わない。");
requireText(skillPath("tasklist-executor/SKILL.md"), "- このskillが行うtaskに`[ ]`が残る状態で`completed`を返さない。利用者の確認の後のtask、実装の終わりの見直し、完了後のactionは、起動する側が行うtaskであり、行わずに`[ ]`のまま残す。");
requireText(tasklistDesign, "利用者の合意が要るcommand（本番に残る書き込み、取り返しのつかない操作等）も、この操作に当たる。");
requireText(tasklistDesign, "- 利用者の確認の後のtask（確認の記録、feedbackの記録）、実装の終わりの見直し、完了後のaction（commitの計画と利用者のok、commit、push、PR）は、`tasklist-executor`を起動する側が行うtaskとして書く。");
requireText(tasklistTemplate, "> この section のtaskは、`tasklist-executor`を起動する側が行う。");
requireText(advanceRoadmapSkill, "の「完了を確かめた時」で確かめた完了（tasklist-executorが返った後のtaskをこのskillが終え、全taskの`[x]`を読み直した状態）");
// 既定は保留、利用者が即時を指示した時だけ即時に引き渡す。
for (const expected of [
  "即時の指示がなければ、既定どおり保留する。",
  "判断の問い: **「この提案が直す規則に、今の作業の残りの工程が従うか」**",
  "利用者が即時を指示した場合だけ、「提案が生じた時点で、記録を始める前にplugin repositoryへ移る」経路を使う。",
]) requireText(escalateSkill, expected);
for (const expected of [
  "即時の指示が無い提案は、既定として保留する。",
  "既定の保留の再開条件「元の作業の完了」も、元作業の既存完了判定が対応する。",
  "元作業に保留メモを置くdirectoryが無い時（設計の記録を使わない作業等）は、既定の保留にしない。",
  "保留を保存したら、利用者へ次の一行で知らせる。",
]) requireText(pendingEscalations, expected);
requireText(pendingTemplate, "または即時の指示が無かったこと");
forbidText(escalateSkill, "保留指示がなければ即時引渡しを継続し", "即時を既定とする旧い保留判定");
forbidText(escalateSkill, "明示保留がない場合は「提案が生じた時点で", "即時を既定とする旧い目的");
forbidText(pendingEscalations, "明示保留がなければ既存の即時引渡しへ戻す。", "即時を既定とする旧い保留の保存");
for (const expected of ["保留を保存する", "再開条件を確認する", "現在の提案を引き渡す", "## 閉じて引き渡す", "閉じたメモ（引渡し済み・取り下げ）は再確認の対象にしない。", "引渡し済みは改善済みではない"]) requireText(pendingEscalations, expected);
for (const expected of ["保留時の内容", "関連情報", "追跡"]) requireText(pendingTemplate, expected);
for (const expected of ["元作業と依頼を確認する", "記録を登録・改訂する", "適用候補と実行版を照合する", "実効指示または停止理由を返す", "終了を記録する", "active", "none", "paused", "unavailable", "ended", "無関係な更新でも", "全面代替"]) requireText(temporaryOverrides, expected);
for (const expected of ["## 指示", "## 適用状況", "## 変更と終了の履歴"]) requireText(overrideTemplate, expected);
const overrideConsumers = ["doc-enricher", "document-review", "escalate-plugin-skill-fix", "import-into-plugin", "facilitate-discussion", "maintenance-plugin-context", "name-work-directory", "share-work-in-progress", "prepare-design-record", "initialize-repository-for-plugin", "advance-roadmap", "task-design", "tasklist-executor", "test-runner", "think-through", "visual-inspector", "skill-update-review", "application-ui-design-screens"];
for (const name of overrideConsumers) {
  const path = skillPath(`${name}/SKILL.md`);
  for (const expected of ["## 作業限定の暫定指示を取得する", "resume", "SKILL.md", "paused/unavailable"]) requireText(path, expected);
}
for (const name of ["advance-roadmap", "task-design", "tasklist-executor"]) requireText(skillPath(`${name}/SKILL.md`), "## 元作業の完了を暫定指示の管理へ通知する");
requireText(contextMaintainer, "temporary-overrides.md");
// 配布versionの規約は、versionを変える時だけ読む内部指示に分ける。task-designが読むcontextの写しは指し示しだけにする。
const pluginVersion = skillPath("maintenance-plugin-context/plugin-version.md");
requireText(contextMaintainer, "[配布versionの規約](plugin-version.md)");
forbidText(contextMaintainer, "## Plugin version", "親skillに残した配布versionの規約");
requireText(pluginVersion, "成果物の破壊的変更を記録するかを決める時だけ、この内部指示を読む。");
requireText(repositoryContext, "`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md` が持つ。version bumpの前に読む。");
requireText(escalateSkill, "pending-escalations.md");

// 独立実操作で検出した到達不能・出典切れの修復条件。
for (const expected of ["分割済み記録を更新する", "通常のresolve/compareを呼ばない", "実体pathとSHA-256", "design等から旧入口"]) requireText(discussionSplit, expected);
for (const path of [pendingEscalations, temporaryOverrides]) requireText(path, "保存先fileから相対pathを実解決");

requireText(discussionResolve, "`.md`以外の拡張子や拡張子なしを追加拒否しない");
requireText(discussionSplit, "## 元fileと最終directoryが同pathになる場合");

const portableFiles = [
  initializeSkill,
  agentsSample,
  ...newFunctionalFiles,
  ...structureReviewFiles,
  skillPath("doc-enricher/SKILL.md"),
  discussionSkill,
  discussionMetadata,
  discussionTemplate,
  skillPath("task-design/SKILL.md"),
  taskDesignHandoffContract,
  taskDesignHandoffExtractor,
  taskDesignHandoffTest,
  tasklistDesign,
  roadmapDesign,
  tasklistTemplate,
  roadmapTemplate,
  prepareDesignRecordSkill,
  summarizePreviousMonth,
  advanceRoadmapSkill,
  taskDesignWrapUp,
  skillPath("tasklist-executor/implementation-feedback.md"),
  prHelper,
  contextMaintainer,
  contextTemplate,
  runtimeContract,
  escalateSkill,
  escalateIntegration,
  escalateMetadata,
  ...agentDerivedSkills,
  ...thinkStandardsFiles,
];
const bannedPatterns = [
  [/x_favorites/gi, "移植元repository名"],
  [/(?:\/Users\/|[A-Za-z]:\\\\Users\\\\)/g, "利用者の絶対path"],
  [/\b[0-9a-f]{40}\b/gi, "commit hash"],
  [/https?:\/\/localhost(?::\d+)?/gi, "固定localhost URL"],
];

for (const relativePath of portableFiles) {
  const source = read(relativePath);
  for (const [pattern, label] of bannedPatterns) {
    pattern.lastIndex = 0;
    if (pattern.test(source)) {
      failures.push(`${relativePath}: 禁止項目「${label}」を含む`);
    }
  }
}

const documentReviewSkill = skillPath("document-review/SKILL.md");
requireExists(documentReviewSkill);
for (const expected of [
  "当て方の中身は `content_density.md` / `expression_notation.md` / `file_naming.md` が正本であり、skill 本文へ写さない",
  "薄い（濃さ不足）は微細でない",
  "「要素が揃った」でなく「観点を満たした」で判定する",
]) {
  requireText(documentReviewSkill, expected);
}

// 作業の外へ残る変化の判定をdesign合意判定へ移した契約
for (const expected of [
  "**作業の外へ残る変化の引き継ぎ**",
  "この作業で起きる変化は、この作業を破棄しても残るか",
]) {
  requireText(taskDesignSkill, expected);
}
requireText(tasklistDesign, "`SKILL.md`のStep 4（design合意判定）で特定した、作業を破棄しても残る変化を起こすactionを対象action");
forbidText(tasklistDesign, "| DB migrationの適用 | 残る | 対象 |", "Step 4へ移した判定の例の表");

// 暫定の判断の暫定性・理由・見直す条件を落とさない契約
const provisionalityStandard = `${pluginRoot}/docs/documentation_standards/provisionality_explicitness.md`;
requireExists(provisionalityStandard);
requireText(provisionalityStandard, "見直す条件を知らない読み手がこの文だけを読んだら、恒久の方針と受け取らないか");
requireText(taskDesignSkill, "provisionality_explicitness.md");
requireText(documentReviewSkill, "暫定性 → `provisionality_explicitness.md`");
requireText(taskDesignTemplate, "見直す条件または切り出した先を書く");
requireText(`${pluginRoot}/docs/documentation_standards/README.md`, "provisionality_explicitness.md");
requireText(`${pluginRoot}/docs/documentation_standards/stock-and-flow-information.md`, "provisionality_explicitness.md");
requireText(thinkStandardsPath("making_and_choosing_options.md"), "## 補助: 提案が暫定か恒久かを示す");
requireText(thinkStandardsPath("making_and_choosing_options.md"), "## 補助: 「後からでもできる」は、延期の間に作られるものを数えてから使う");
requireText(thinkStandardsPath("starting_to_think.md"), "## 補助: 到達点は「間違いが無いこと」ではなく「機能すること」に置き、今の視座で届く限界を目指す");
requireText(thinkStandardsPath("questioning_existing.md"), "必然性があり配置も正しいが中身の一部が誤っている（直す）");
requireText(thinkStandardsPath("questioning_existing.md"), "- 正しい判断のための問い: **「参照元が読みに来る中身は、参照元へ移すと成り立たなくなるか」**");
requireText(thinkStandardsPath("questioning_existing.md"), "- 正しい判断のための問い: 「規則を広げる時、引き継ぐのは目的か手段か。その手段は、当時の運用が無くても目的に要るか」");
requireText(taskDesignSkill, "この中間の確認は、実行して初めて得られる状態を見るものか。それとも案への合意を取るものか");
requireText(thinkStandardsPath("making_and_choosing_options.md"), "既存の構造から作業対象を列挙し、各対象に中身があるかを確かめずに含める");
requireText(thinkStandardsPath("writing_abstraction.md"), "## 補助: 共通の場所に、今回の個別を書き込まない");
requireText("plugins/tumeda-dev/docs/documentation_standards/everyday_wording.md", "## 見分ける問い");
requireText("plugins/tumeda-dev/docs/documentation_standards/everyday_wording.md", "一語ずつ訳語を決めて置き換えない");
requireText("plugins/tumeda-dev/docs/documentation_standards/README.md", "[everyday_wording.md](./everyday_wording.md)");
requireText(skillPath("document-review/SKILL.md"), "- 普段の言葉 → `everyday_wording.md`");
requireText(skillPath("task-design/SKILL.md"), `(${relativeLink(skillPath("task-design/SKILL.md"), docPath("documentation_standards/everyday_wording.md"))})`);
// 移植元で前回の追随以降に育ったdocumentation_standardsを取り込んだ。足した節が残り、外した旧い文が戻らないことを検査する。
const docStandard = (name) => `plugins/tumeda-dev/docs/documentation_standards/${name}`;
requireExists(docStandard("information_structuring/writing_module.md"));
for (const expected of [
  "## 貫く 1 原則: 構造は実質から導く",
  "### 測る問いは 1 つ ——「同じ改修で一緒に触るか」",
  "### 実装の入口 —— 叩かれる口を列挙して、ユースケースの糸口にする",
]) requireText(docStandard("information_structuring/writing_module.md"), expected);
for (const expected of ["## 小見出し — 内容が豊かな存在を書く", "#### 頭出しの箇条書きは昇格させなくてよい"]) requireText(docStandard("expression_notation.md"), expected);
for (const expected of [
  "**末端は状況で分け、状況を見る手段（API・画面・帳票）では分けない。**",
  "**そのケースの結果を決めているのが、この塊の条件か**",
]) requireText(docStandard("case_coverage/presentation.md"), expected);
requireText(docStandard("modify_description_policy.md"), "## 古くなった記述が別の doc の詳細の写しなら、直さずに消す");
requireText(docStandard("README.md"), "information_structuring/writing_module.md");
requireText(docStandard("information_structuring/README.md"), "[writing_module.md](./writing_module.md)");
requireText(docStandard("business_specification.md"), "(./information_structuring/writing_module.md)");
requireText(docStandard("content_density.md"), "`writing_module.md` の旧「切る軸」の項は");
forbidText(docStandard("business_specification.md"), "各トピック末尾の **「実装の入口」** に隔離する", "裏取りの根拠の隔離先としての旧い実装の入口");
forbidText(docStandard("information_structuring/README.md"), "「実装の入口」にまとめて隔離する", "裏取りの根拠の隔離先としての旧い実装の入口");
forbidText(docStandard("content_density.md"), "ある構造化標準の草案", "writing_module.mdを取り込む前の匿名の例");
// 追随で払った手間から、置き換えた例の当て直しと、逆向きの同期で渡った内容の見分け方を移植の規約へ足した。
requireText(migrationPolicy, "例を置き換えたら、置き換えた後の例を周りの規則へ当て直す。");
requireText(migrationPolicy, "### 双方向に同期している時は、逆向きの同期で渡った内容を移植元の成長に数えない");
// skill を依存の組ごとの群へ置き、agent が見つけられる形で見せる標準。
const skillPlacement = docPath("agent_execution_standards/skill_placement.md");
for (const heading of [
  "## host は skill をどう見つけるか",
  "## 群は依存の組にする",
  "## 群に分けた skill を agent に見せる",
  "## 置き直した後に、agent から見えるかを確かめる",
]) requireText(skillPlacement, heading);
requireText(skillPlacement, "呼ぶ関係で決まる群と、契約を変える時に一緒に直す組が食い違う時は、後者を優先する。");
requireText("README.md", "群（`SKILL.md`を持たないdirectory）");
requireText(docPath("README.md"), "skill_placement.md");
// 以前の版の成果物を名前で読めなくなる変更は、テンプレートと同じdirectoryのbreaking_changes/に記録する。
requireText(skillPath("maintenance-plugin-context/plugin-version.md"), "その成果物のテンプレートと同じdirectoryの`breaking_changes/`に記録を残す。");
requireText(skillPath("task-design/templates/breaking_changes/README.md"), "全ての変更履歴ではない。");
requireText(skillPath("task-design/templates/breaking_changes/README.md"), "20261115-rename-template-labels.md");
requireText(skillPath("task-design/templates/breaking_changes/20261115-rename-template-labels.md"), "| design.mdの付録 | ### execution plan対象 | ### tasklist・roadmapに載せて実行する変更 |");
for (const relativePath of [prepareDesignRecordSkill, summarizePreviousMonth, advanceRoadmapSkill]) requireText(relativePath, relativeLink(relativePath, skillPath("task-design/templates/breaking_changes/README.md")));
// 置き場所のpathの変更も、以前の版の成果物を読むための記録の対象に入れる。
requireText(skillPath("maintenance-plugin-context/plugin-version.md"), "見出し・labelの名前や、置き場所のpathで読めなくなることなら");
requireText(skillPath("prepare-design-record/breaking_changes/README.md"), "全ての変更履歴ではない。");
requireText(skillPath("prepare-design-record/breaking_changes/README.md"), "20261123-move-steering-to-design-records.md");
for (const expected of ["## 古い成果物の読み方", "## 移し方", "`git mv .steering .design-records`", "### 追跡外のfileだけが残った時", "`git ls-files .steering`が何も返さないことを確かめる。", "混ぜずに止まり、どちらを正にするかを利用者が確かめる。", "同じ名前のfileを上書きしない指定（`mv -n`等）で移す。", "移し終えるまで、`.steering/`の下をcommitに含めない。", "fileは一つも消さない。"]) requireText(skillPath("prepare-design-record/breaking_changes/20261123-move-steering-to-design-records.md"), expected);
// 両方ある時は追跡されたfileの有無で分け、追跡外の残りだけなら承認を得て移す（論点28）。承認されなければ止まる（論点26）。
for (const expected of ["`.design-records/`も既にある時の扱いを含め、手順の正本は同fileであり、ここへ写さない。", "同fileの「追跡外のfileだけが残った時」の手順2で示す一覧を、移して空のdirectoryを消すことの提案とする。", "承認されない時、または同fileの手順が止まった時は、新しい記録を作らずに止まり、呼出し元へ返す。", "利用者の承認なしに、`.steering/`に残った追跡外のfileを移す。", "`.steering/`に残ったfileを消す。承認があっても消さない。"]) requireText(prepareDesignRecordSkill, expected);
forbidText(prepareDesignRecordSkill, "`git ls-files .steering`", "読み替えの記録が持つ移し方の手順の写し");
requireText(prepareDesignRecordSkill, "breaking_changes/20261123-move-steering-to-design-records.md");
requireText(skillPath("task-design/templates/breaking_changes/README.md"), "20261123-rename-roadmap-progress-labels.md");
requireText(skillPath("task-design/templates/breaking_changes/20261123-rename-roadmap-progress-labels.md"), "| roadmap.md | ### 進み具合（steeringだけが更新する） | ### 進み具合（advance-roadmapだけが更新する） |");
forbidText(skillPath("maintenance-plugin-context/plugin-version.md"), "task-design/templates/breaking_changes", "共通の版の規則に個別のskillを名指さない");
requireText(thinkStandardsPath("writing_abstraction.md"), "今回の対象を、ここが効く別の対象に置き換えても、そのまま成り立つか");

// 作業の範囲（目的の内外、目的の外の不備を拾うか切り出すか）の判定の契約
const workScopeStandard = `${pluginRoot}/docs/development_standards/development_flow/work_scope.md`;
requireExists(workScopeStandard);
requireText(workScopeStandard, "「今の作業の目的の外である」ことは、切り出す理由にならない");
for (const expected of [
  "work_scope.md",
  "目的の内外の判定は、`facilitate-discussion`へ渡す前にtask-designが行う",
]) {
  requireText(taskDesignSkill, expected);
}
requireText(runtimeFeedbackReview, "work_scope.md");
requireText(runtimeFeedbackReview, "目的の外の不備を切り出すと決めた");
requireText(`${pluginRoot}/docs/development_standards/README.md`, "work_scope.md");

// 確認の前に許すcommit・push（UI確認環境の宣言）。
const confirmEnvExclusion = "（確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除く）";
requireText(tasklistDesign, "repositoryのcontext fileの`UI確認環境`が、確認環境へ載せるのにcommit・pushが要ると定めている場合、そのcommit・pushは確認の前に行ってよい。");
requireText(tasklistDesign, "それ以外のcommit・push・PRは確認の後に行う。");
requireText(tasklistDesign, "確認で直したところは既存のcommitを書き換えず、追加のcommitにする");
requireText(tasklistDesign, "その場合は、動作確認の依頼taskの前に、`UI確認環境`が定める載せ方で確認環境へ載せるtaskを置く。");
requireText(tasklistTemplate, "- [ ] 確認環境へ載せる（`UI確認環境`が載せ方を定めている場合だけ。{載せ方}）");
requireText(tasklistDesign, "**利用者の確認のtaskは、利用者にしか確かめられないものだけを持ち、利用者が触れるものが揃った後に一度だけあるか**");
requireText(tasklistDesign, `揃うのがcommit・push・PRより前なら、確認の後にcommit・push・PRがあるか${confirmEnvExclusion}。`);
forbidText(tasklistDesign, "commit・push・PRより前にユーザー動作確認を必須にする。");
requireText(tasklistTemplate, "確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除き、動作確認phaseが完了するまでcommit、push、PRを促したり実行したりしない");
requireText(skillPath("tasklist-executor/SKILL.md"), "このskillが行うcommit・pushは、確認環境へ載せるために`UI確認環境`が定めるものと、作業の外へ残るactionを含むphaseの最後のものだけである");
requireText(skillPath("tasklist-executor/SKILL.md"), `完了後のaction（commitの計画、commit、push、PR）へ進まない${confirmEnvExclusion}`);
requireText(callerContract, "tasklist-executorが行うcommit・pushは、確認環境へ載せるために`UI確認環境`が定めるものと、作業の外へ残るactionを含むphaseの最後のものだけである。");
requireText(callerContract, `ユーザー動作確認前にcommit、push、PRを行う${confirmEnvExclusion}`);
requireText(contextTemplate, "tasklist-design・tasklist-executor・tasklist-executorを起動する側 は、ここに書かれた commit・push と、作業の外へ残る action を含む phase の最後の commit・push だけを、利用者の動作確認の前に許す");
requireText(tasklistDesign, "確認の前に行ってよいのは、次の二つだけである。それ以外のcommit・push・PRは確認の後に行う。");
requireText(tasklistDesign, "- 作業の外へ残るactionのcommit・push: 作業の外へ残るactionを含むphaseの最後のcommit・push（上の「作業の外へ残るactionを含むphaseの原則」）。");

// 作業の外へ残るactionのphaseの最後では止まらず、元になった変更をcommit・pushする。止まるのは利用者にしかできない操作と利用者の確認だけ。
requireText(tasklistDesign, "- 利用者にしかできない操作（下の「利用者にしかできない操作」）");
requireOrderedText(tasklistDesign, ["### 止まるtaskの原則", "### 利用者にしかできない操作", "### 作業の外へ残るactionを含むphaseの原則"], "利用者にしかできない操作は止まるtaskの原則の直後");
requireText(tasklistDesign, "- そのtaskは、操作を必要とするphaseの最後に置く。`tasklist-executor`はそこで`phase_checkpoint`を返して止まる。");
requireText(tasklistDesign, "- 判断の問い: 「この操作を、assistantが行ってよく、行えるか」。どちらかがNoなら、利用者にしかできない操作である。");
requireText(tasklistDesign, "- **MUST**: そのphaseの最後に、対象actionの元になった変更（migrationのfile、Terraformの定義等）と、そのphaseまでの作業記録をcommitし、作業branchをpushするtaskを置く。止まらずに次のphaseへ進む。");
requireText(tasklistDesign, "対象actionがmergeで動く適用（PRをmergeするとapplyが動く等）なら、元になった変更はmergeの前にremoteにあるため、このtaskは要らない。");
requireText(tasklistDesign, "対象actionの後に作業環境（開発機のworking tree）が失われると、外の状態だけが進み、それを生んだ変更がどこにも無くなって、外の状態とrepositoryを同期できなくなる。");
requireText(tasklistDesign, "- 正しい判断のための問い: 「対象actionの元になった変更は、remoteにあるか」");
forbidText(tasklistDesign, "「ここで作業を停止し、対象actionの結果をユーザーに確認する。次phaseへは進まない」というtaskを置く");
requireText(tasklistDesign, "**対象actionを含むphaseの最後に、元になった変更と作業記録のcommit・pushのtaskがあるか**");
requireText(tasklistDesign, "**利用者にしかできない操作のtaskが、操作を必要とするphaseの最後にあり、利用者が行う操作と、その後にassistantが確かめて続けることを書いているか**");
requireText(contextTemplate, "対象actionを含むphaseの最後に、既定のcommit・pushへ加えて行うこと、または問うことを記載する。");
// 確認の前の除外は確認環境のためのcommit・pushに限る。phaseごとに確認の前にcommitする形へ広げない。
forbidText(tasklistTemplate, "このphaseの差分をlocalでcommitする");
forbidText(tasklistDesign, "作業branchのpush・PRより前にユーザー動作確認を必須にする");
requireText(skillPath("share-work-in-progress/SKILL.md"), "ユーザー動作確認が完了するまでcommit・push・PRを行わない");
requireText(skillPath("README.md"), "tasklist-executorのcommit・push・PR契約");

// commitの境界からplan-commitsへの導線。
requireText(taskDesignSkill, "#### commitの境界が設計判断になる時");
requireText(taskDesignSkill, "designの段階には実差分が無いため`plan-commits`は起動せず、基準だけを当てる");
requireText(tasklistDesign, "分け方の基準は`plan-commits`に従い、commit taskの実行時は実差分へ`plan-commits`を当てて境界を決める");
requireText(tasklistTemplate, "境界は、実差分へ`plan-commits`を当てて決める");

// 既にあるcommitを、履歴の単位を整えるためだけに書き換えない。
const planCommitsSkill = skillPath("plan-commits/SKILL.md");
requireText(planCommitsSkill, "一方、既にあるcommitを、履歴の単位を整えるためだけに書き換えない。");
requireText(planCommitsSkill, "既にあるcommitの上へ、意味の単位で積む。書き換えるのは利用者が明示した時だけである。");
forbidText(planCommitsSkill, "既存の保存commitを、履歴が整わないという理由だけで改変しない。");
const shareWipSkill = skillPath("share-work-in-progress/SKILL.md");
// 共有のためのcommitも、plan-commitsで計画し、利用者のokの後に意味の単位で作る。一つのWIPのcommitへ戻さない。
requireText(shareWipSkill, "このskillが作るcommitも、共有の後に同じbranchで作業が続けば、そのままPRの履歴として読まれる。");
requireText(shareWipSkill, "`plan-commits`で意味の単位のcommitに計画し、計画を依頼者へ示してokを受ける。");
requireText(shareWipSkill, "正しい判断のための問い: 「共有のために作るcommitも、後から履歴として読まれるか」");
forbidText(shareWipSkill, "commit messageは`WIP: share work in progress`とする");
forbidText(shareWipSkill, "意味の単位になっているとは限らない");
forbidText(shareWipSkill, "後からamendやrebaseで整理される前提を持つ");

// 引き渡しへの合意を、提案の中身への合意として渡さない。
requireText(escalateSkill, "- 利用者が合意した範囲。引き渡すことへの合意と提案の中身への合意を分け、利用者の原文を添える。");
requireText(escalateSkill, "受け取った側は、利用者の原文で確かめられない中身を未合意として扱い、設計で改めて合意を取る。");
forbidText(escalateSkill, "次の三点を、利用先repository固有の情報を除いた形で取り出す。");

// 名前の付いたものへ中身を足す前に、名前が約束する範囲と照合する。
const namingCoreDoc = docPath("development_standards/naming/core.md");
// 照らし方の本体は共通の規範の群に置き、名前の標準は節があった場所から link で指すだけにする。
const contentPlacementPolicy = docPath("common_standard/content_placement_policy.md");
const contentPlacementLink = "common_standard/content_placement_policy.md";
requireText(contentPlacementPolicy, "## 中身を足す前に、名前が約束する範囲に入るかを確かめる");
requireText(namingCoreDoc, "## 中身を足す前に、名前が約束する範囲に入るかを確かめる\n\n[`docs/common_standard/content_placement_policy.md`](../../common_standard/content_placement_policy.md)\n");
forbidText(namingCoreDoc, "範囲に入れば、そのまま足す。", "共通の規範へ移した置き場の照らし方");
// 名前へ内部の手段を出さない原則は、処理だけでなく data の名前（入力の項目、API の引数、table の列）にも当てる。
requireText(namingCoreDoc, "### 具体例: data の名前（入力の項目、API の引数、table の列）");
requireText(namingCoreDoc, "正しい判断のための問い: 「内部の手段を替えても、この項目に入る値は同じものか」。");
requireText(namingCoreDoc, "手段を名前に出してよいのは、手段を替えると、入る値そのものが別のものになる時である。");
// 前例の名前に揃える時は、相手が同じ種類かに加え、相手の語が何と何を区別しているかを確かめる。
requireText(namingCoreDoc, "やってしまいがちな失敗: 相手が同じ種類のものだと確かめたことを理由に、相手の名前の語をそのまま写す。");
requireText(namingCoreDoc, "「相手はその語で、何と何を区別しているか。今回にも、その区別する相手はいるか」");
requireText(contentPlacementPolicy, "判断の問い: **「足そうとしている中身は、この名前・入口の説明・既に入っている中身が約束する範囲に入るか」**");
requireText(contentPlacementPolicy, "やってしまいがちな失敗: 読まれる頻度や呼ばれる頻度で、足す先を選ぶ。");
requireText(contentPlacementPolicy, "判断の問い: **「照合しているのは、元の依頼や具体例が指す中身か。足す先に合わせて言い直した中身か」**");
requireText(contentPlacementPolicy, "範囲に入れば、そのまま足す。");
// 既に入っている中身を根拠に範囲を読み広げず、中身の一面だけを取り出して照合しない。
requireText(contentPlacementPolicy, "三つのうち、範囲を決めるのは名前と入口の説明である。既に入っている中身は、名前と入口の説明をどう読むかを確かめる手掛かりに使い、名前と入口の説明より範囲を広げる根拠にしない。");
requireText(contentPlacementPolicy, "判断の問い: **「範囲に入ると判断した根拠は、名前と入口の説明か。既に入っている中身の一つか」**");
requireText(contentPlacementPolicy, "言い直しは、言葉を一般化する形だけではない。中身のうち足す先に合う一面だけを取り出し、中身を他と区別している性質を落とす形もある。");
requireText(contentPlacementPolicy, "足す先の候補が複数あり得る時は、一つを選んでから入る理由を探さず、書き出した中身を候補ごとに照合してから選ぶ。");
requireText(contentPlacementPolicy, "判断の問い: **「書き出した中身から、足す先に合わない性質を落としていないか」**");
const docsIndex = docPath("README.md");
requireText(docsIndex, "一つのfileで足りる主題は、収まる既存群があれば、新しい群を作らずその群へ置く。収まる群が無い時は、既存群へ収めるために中身や群の範囲を言い直さず、群を作るかを決める。");
requireText(docsIndex, `(./${contentPlacementLink})`);
requireText(docsIndex, "- **[common_standard/](./common_standard/)** — 複数の群の作業に同じ形で効く共通の規範");
forbidText(docsIndex, "一つのfileで足りる主題は、新しい群を作らず既存群へ置く。");
requireText(docPath("development_standards/naming/README.md"), "名前は本質。名前を付けるあらゆる場面で守る標準。");
requireText(docPath("development_standards/README.md"), "名前を付けるあらゆる場面で守る標準。");
requireText(docPath("development_standards/infrastructure/database_separation.md"), "個人用の service は、本番と開発で DB を共用してよい。特に、利用者が本当に自分しかいない service は共用する。");
requireText(docPath("development_standards/infrastructure/database_separation.md"), "他の人が使う system と同じく、分けるかを利用者と検討する。");
requireText(docPath("development_standards/README.md"), "[database_separation.md](./infrastructure/database_separation.md)");
const versionUpgradeStandard = docPath("development_standards/development_flow/version_upgrade.md");
for (const expected of [
  "上げる前に、今の版のまま起動と test を通す。",
  "version を上げる段に入れてよいのは、上げるために要る変更（上げた版で使えなくなる library の置き換え等）だけである。",
  "上げる対象が一つ: 大きく上げる → 動かなければ細かく刻む、の二段階。",
  "上げる対象が二つの組み合わせ（例: 言語の runtime と framework）: どちらも上げる → 一方だけを最大まで上げ、他方をそれに合わせる → それでもエラーなら細かく刻む、の三段階。",
  "まず major で刻む。",
  "詰まった版（例: 7.2.1）の問題を解消したら、そこから刻み続けず、最初の段階",
  "最終の版で動くと見込める時は、手前の版を経由せず、最終の版を狙う。",
]) requireText(versionUpgradeStandard, expected);
requireText(docPath("development_standards/README.md"), "[version_upgrade.md](./development_flow/version_upgrade.md)");
const referenceImplementationStandard = docPath("development_standards/infrastructure/reference_implementation.md");
requireText(referenceImplementationStandard, "論点にするのは、参考実装との差分だけである。");
requireText(referenceImplementationStandard, "ただし design の完成後の姿には、参考実装への参照ではなく、実際に作るもの（directory の構成、resource と権限、workflow の手順等）を具体的に書く。");
requireText(referenceImplementationStandard, "参考実装の細部（directory の構成、role の権限、workflow の手順）は、plugin の docs・skill へ写さず、参考実装の最新を正とする。");
requireText(docPath("development_standards/README.md"), "[reference_implementation.md](./infrastructure/reference_implementation.md)");
requireText(contextTemplate, "### 基盤の参考実装");
const reviewEnvironmentStandard = docPath("development_standards/infrastructure/review_environment.md");
for (const expected of [
  "基盤を持つ repository は、review 環境を作ることを既定にする。作らない時は、その理由を design に書く。",
  "review 環境は、本番と同じ定義（Terraform の module）を、環境の名前（stage）だけ変えて呼ぶ。resource と state は本番と分けて持つ。",
  "定義は止めている状態を正とし、起動は一時的な逸脱として扱う。",
  "review 環境に何が載っているかは保証しない。",
  "閉じるかは、対象の resource と state で決める。",
  "destroy（作り直しを含む）を含む apply は、閉じる操作に含めない。",
]) requireText(reviewEnvironmentStandard, expected);
requireText(docPath("development_standards/README.md"), "[review_environment.md](./infrastructure/review_environment.md)");
const costJudgmentStandard = docPath("development_standards/infrastructure/cost_judgment.md");
for (const expected of [
  "継続的な費用は、一件の額ではなく、積み上がった額で考える。",
  "月に 100 円程度の継続的な費用を、一件ずつ「この程度なら」と許さない。",
  "要件に費用の上限を書く時は、「時間で課金される resource を入れない」のように種類で書かず、「止めている間の費用を月 N 円以内にする」のように金額で書く。",
]) requireText(costJudgmentStandard, expected);
requireText(docPath("development_standards/README.md"), "[cost_judgment.md](./infrastructure/cost_judgment.md)");
requireText(reviewEnvironmentStandard, "費用の考え方は [`cost_judgment.md`](./cost_judgment.md) が持つ。");
const decommissioningStandard = docPath("development_standards/infrastructure/decommissioning.md");
for (const expected of [
  "- MUST: 消す一覧は、最初の調査で見えた resource で終えない。その仕組みの resource が作ったもの・付けたものまで辿って一覧にする。",
  "例外: application のログは消さない。それを出す resource を消しても残す（[`log_retention.md`](./log_retention.md)）。",
  "- MUST: 消す仕組み以外も使っている resource は、一覧から外して残す。",
  "- MUST: 消す前に、一覧の各件が、消す仕組み以外から使われていないことを、読み取りで確かめる。",
  "- MUST: 確かめた結果が一覧と違えば、消さない。一覧を直して、合意し直してから消す。",
  "- MUST: 消した後、一覧と実物を突き合わせる。消すとした全件が無く、残すとした全件が残っていることを確かめる。",
  "消したことで影響を受ける動きの確かめは、[`change_verification.md`](./change_verification.md) に従う。",
]) requireText(decommissioningStandard, expected);
requireText(docPath("development_standards/README.md"), "[decommissioning.md](./infrastructure/decommissioning.md)");
requireText(skillPath("doc-enricher/SKILL.md"), "- 選んだ既存のドキュメントへ足す前に、足す知識がそのドキュメントの範囲に入るかを確かめる。");
requireText(skillPath("doc-enricher/SKILL.md"), contentPlacementLink);
requireText(outcomeSectionPath("documentation.md"), "統合する時は、統合先の範囲に入ることを");
requireText(outcomeSectionPath("documentation.md"), "統合するなら、統合先の名前・入口の説明・既存の見出しが約束する範囲に入ること");
requireText(outcomeSectionPath("documentation.md"), contentPlacementLink);
// templateの読者には、templateから書かれたものを後の工程で読む人を含め、読む人の無いsectionは残すかを判断する。
requireText(outcomeSectionPath("file-deliverables.md"), "templateのsectionを変える時は、そのsectionに書かれたものを、後の工程の誰が読み、読んで何をするかを確かめる。読む人の無いsectionは、記入の手引きを直す前に、sectionを残すかを判断する。");
requireText(preventRecurringCorrections, "既存の file へ書くなら、その file の範囲に入るかを");
requireText(preventRecurringCorrections, contentPlacementLink);

// 止めずに最後まで進むのが既定。止まるtaskは二つだけで、利用者の確認は利用者にしか確かめられないものだけを持つ。
requireText(tasklistDesign, "### 止まるtaskの原則");
requireText(tasklistDesign, "tasklistは、止めずに最後まで進む前提で作る。止まるtaskを置くのは、次の二つだけである。");
requireText(tasklistDesign, "止まるtaskには、どちらに当たるかを書く。どちらにも当たらない止まるtaskを置かない。");
requireText(tasklistDesign, "正しい判断のための問い: 「このtaskで止まる理由は、二つのどちらか」");
requireOrderedText(tasklistDesign, ["### 止まるtaskの原則", "### 作業の外へ残るactionを含むphaseの原則"], "止まるtaskの原則は作業の外へ残るactionの原則の前");
requireText(tasklistDesign, "- 利用者の確認のtaskに入れるのは、利用者にしか確かめられない次のものだけにする。");
requireText(tasklistDesign, "部品を消すだけでも、表示が変わるなら入る。自動testとscreenshotは機械的確認であり、これを代替しない。");
requireText(tasklistDesign, "利用者のところにだけ届くもの: 利用者の受信箱に届くemail、利用者の端末への通知、利用者のaccountでしか見えない結果。");
requireText(tasklistDesign, "判断の問い: 「この確認の合否を、assistantがcommandの出力・file・撮影した画面から判定できるか」");
requireText(tasklistDesign, "- 利用者の確認のtaskは、利用者が触れるものがすべて揃った後に一度だけ置く。phaseごとに置かず、途中に置く例外も作らない（上の「止まるtaskの原則」）。");
requireText(tasklistDesign, "- 利用者が触れるものがcommit・push・PRより前に揃うなら、その確認の後にcommit・push・PRをする。");
requireText(tasklistDesign, "最後まで利用者が触れるものが無い作業には、利用者の確認のtaskを置かない。");
requireText(tasklistDesign, "失敗例: assistantが自分で確かめられる確認（commandのexit code、差分の照合）だけで利用者の確認のtaskを作り、利用者が確かめるものの無い待ちで作業を止める。");
requireText(tasklistTemplate, "利用者が触れるものが無い作業では、この節を作らない。");
requireText(tasklistTemplate, "- [ ] ユーザーに動作確認を依頼する（{利用者にしか確かめられないもの〈触って確かめる操作、届くもの〉と、何を観測できれば満たすか}）");
requireText(tasklistTemplate, "> ⚠️ この section より前に動作確認phaseがある時は、");
requireText(skillPath("tasklist-executor/SKILL.md"), "tasklistが止まるtaskを置いたPhase境界では、完了済みtaskを保存したうえで`phase_checkpoint`を返せる。止まるtaskの無いPhase境界では止まらず、次のPhaseへ進む");
requireText(skillPath("tasklist-executor/SKILL.md"), "11. tasklistに利用者の確認のtaskが残っている時だけ、そのtaskの文で利用者へ確認を依頼する。");
forbidText(skillPath("tasklist-executor/SKILL.md"), "- Phase完了境界では、完了済みtaskを保存したうえで`phase_checkpoint`を返せる");
forbidText(skillPath("tasklist-executor/SKILL.md"), "11. ユーザーに動作確認を促す（「動作を確認していただけますか？」と伝えるのみ。次の行動は促さない）");
// Review boundaries, model roles, and unattended execution.
for (const expected of ["正常な認可ユーザーの既存操作", "認可漏れの拒否", "部分保存のrollback", "未定義の並行操作の勝敗", "常設service費用"]) requireText(skillPath("exhaustive-review/SKILL.md"), expected);
requireText(skillPath("exhaustive-review/templates/finding.md"), "全量固定の条件にしない");
// 想定ケースは併用できる内部指示として選び、テーマ・対象・修正許可を置き換えない。
requireText(skillPath("exhaustive-review/SKILL.md"), "| `cases` |");
requireText(skillPath("exhaustive-review/SKILL.md"), "[ケースの使い方と一覧](cases/README.md)");
for (const [path, title] of [
  ["exhaustive-review/cases/README.md", "# レビューの想定ケース"],
  ["exhaustive-review/cases/workflow-dry-run.md", "# ドライランの綻びから仕組みをレビューする"],
  ["exhaustive-review/cases/preserve-behavior.md", "# 正常な挙動を保って不備をレビューする"],
]) {
  requireExists(skillPath(path));
  requireText(skillPath(path), title);
}
requireText(skillPath("exhaustive-review/cases/README.md"), "[workflow-dry-run](workflow-dry-run.md)");
requireText(skillPath("exhaustive-review/cases/README.md"), "[preserve-behavior](preserve-behavior.md)");
requireOrderedText(
  skillPath("exhaustive-review/review-findings.md"),
  [
    "次の担当へ渡る理由をその文面のまま読む",
    "同じ受け手・条件・結果について、最も有力な比較案の根拠にも照らす",
    "共有投影と個人端末の両方で現在の節を表示でき、個人端末だけが各自で停止・復帰できる",
    "共有投影でも現在の節を表示できるという事実に反する",
    "その操作・費用・本人の発言から確かめられる",
    "案の事実と費用を揃えたまま、この二つの理由を次の担当へ渡す形で作る",
    "共通の効果を一案へ帰属する理由を退け、実際の違いと費用に基づく本人の選択を保てるかを、受け手の工程まで通して確かめる",
  ],
  "採用理由の対照を比較資料に照らして受け手の工程まで確かめる例",
);
for (const expected of ["Solが方針検討、ハンドリング、agent結果の監督", "Terraへ委譲できる", "hostを問わず", "高推論review担当"]) requireText(skillPath("exhaustive-review/SKILL.md"), expected);
requireText(runtimeProfiles, "Astra相当");
requireText(runtimeProfiles, "利用可能な標準のCodex coding model");
forbidText(runtimeProfiles, "Codexでは方針検討、進行のハンドリング、agent結果の監督をSol", "一般workflowへの役割拡張");
for (const relativePath of agentDerivedSkills) forbidText(relativePath, "Codexのchild model選択は", "前版の一般model指定");
const unattended = skillPath("unattended-execution/SKILL.md");
for (const expected of ["既承認scope", "paused/unavailable", "保存prefix", "事前確認できなければ保留", "別tool", "分割command", "approval-deferrals.md", "未実行か結果不明か", "外部状態、依存を再判定", "未完了をcompletedへ変えない", "## 元作業の完了を暫定指示の管理へ通知する"]) requireText(unattended, expected);
requireText(skillPath("tasklist-executor/execution-contracts.md"), "unattended-execution/SKILL.md");
requireText(skillPath("README.md"), "**unattended-execution**");
for (const expected of ["レビュー依頼だけでアプリケーションを修正しない", "再承認を求めない", "1指摘1コミット", "根拠付きで撤回"]) requireText(skillPath("exhaustive-review/SKILL.md"), expected);
for (const expected of ["logical owner", "physical launcher", "single writer"]) requireText(skillPath("tasklist-executor/execution-contracts.md"), expected);
for (const expected of ["通常進行への復帰", "実行環境の権限", "上位指示が特定の承認呼出しを要求", "権限境界を変えない正規の技術修復", "依存停止", "新しい承認が必要な操作だけ実際に承認"]) requireText(unattended, expected);
requireText(skillPath("task-design/SKILL.md"), "議論だけを別child agentへ再委譲しない");
for (const expected of ["作業指示、設計合意、工程移行の確認、command実行権限、公開許可", "設計合意や公開許可ではない", "合意に依存する実装を保留", "保存prefixがあっても公開しない"]) requireText(unattended, expected);

// ドメイン駆動設計を採用する repository の基本。context の宣言がある repository だけに当てる。
// 群は、読み手が file を開く場面で分ける。一つの file に話題を集めると、何でも入る入れ物になる。
const dddReadme = docPath("development_standards/domain_driven_design/README.md");
const dddAdoption = docPath("development_standards/domain_driven_design/adoption.md");
const dddLayers = docPath("development_standards/domain_driven_design/layers.md");
const dddModuleAgreement = docPath("development_standards/domain_driven_design/module_agreement.md");
const dddExternalServices = docPath("development_standards/domain_driven_design/external_services.md");
requireAbsent(docPath("development_standards/domain_driven_design/core.md"));
requireText(dddReadme, "`### ドメイン駆動設計の採用` が、採用を宣言している repository だけである。宣言が無い repository には当てない。");
requireText(dddReadme, "file は、読み手がその file を開く場面で分けている。");
for (const file of ["adoption.md", "layers.md", "module_agreement.md", "external_services.md"]) requireText(dddReadme, `[${file}](./${file})`);
requireText(dddAdoption, "## 正統に則っているかを論点にしない");
requireText(dddLayers, "新しい code の置き場は、その code 自身が何をするか（自分で決めること、自分で書き換える data）で決める。呼ぶ先が何をするかでは決めない。");
requireText(dddLayers, "失敗は層で書く。class の種類の名前（service、command）で書くと");
requireText(dddModuleAgreement, "module の追加・分割・名前・境界は、table と column と同じく、設計で合意してから作る。");
requireText(contextTemplate, "### ドメイン駆動設計の採用");
requireText(docPath("development_standards/README.md"), "[domain_driven_design/](./domain_driven_design/README.md)");

// 外の service への依頼を組む code と応答を読む code は infrastructure に置く。表の語（外部 API の呼び方）を、呼ぶことだけと読ませない。
requireText(dddLayers, "外部 API の呼び方（依頼を組むこと、応答を読んで値に直すことを含む）");
requireText(dddLayers, "外部 API の呼び出し（依頼を組み、応答を読んで domain の値に直すまで）");
requireText(dddLayers, "[external_services.md](./external_services.md)");
requireText(dddExternalServices, "## 外の service への依頼と応答の読み取りが、domain 層・application 層に入る");
requireText(dddExternalServices, "呼ぶ外の service が決めたなら、その code は infrastructure に置く");

// 判断は、判断が読む属性・状態を持つ object の method にする。entity でない値や、決まりの名前が合う object を理由に外さない。
requireText(dddLayers, "domain の object（entity、value object、外の応答から直した値）の属性を読んで判断し");
requireText(dddLayers, "entity でなくても、その object の method にできないか");
requireText(dddAdoption, "「その状態を持つ object」は、判断が読む状態を持つ object である。決まりが属する業務の概念（どの業務の決まりと呼ばれるか）で選ばない。");
requireText(dddAdoption, "置こうとしている object の状態を、一つでも読むか");

// code の module の境界は、code が表す業務の概念で決める。言語と設計の手法を問わず当てる。
const moduleStandard = docPath("development_standards/module.md");
requireText(moduleStandard, "## module は code を業務の概念でまとめる");
requireText(moduleStandard, "## code を置く module は、概念が含まれるかで決める");
requireText(moduleStandard, "(../common_standard/content_placement_policy.md)");

// object には、その object に必然性を持って属する値だけを持たせ、method の間の受け渡しに使わない。
const objectFields = docPath("development_standards/object_fields.md");
requireText(objectFields, "## その object に必然性を持って属する値だけを持たせる");
requireText(objectFields, "method の間で値を受け渡すために、値を object に持たせない。");
requireText(objectFields, "当たらない例: framework が、instance 変数を値の受け渡しの口として定めている所");
requireText(objectFields, "当たらない例: object が自分の持つ値だけから求めた値を、求め直さないために取っておく形（memo 化。");
requireOrderedText(docPath("development_standards/README.md"), ["[external_services.md](./domain_driven_design/external_services.md)", "**[module.md](./module.md)**", "**[object_fields.md](./object_fields.md)**", "**[code_structure_patterns/](./code_structure_patterns/README.md)**"], "development_standards の索引で、domain_driven_design の後に module・object_fields を置く");

// 引数には、受け取る側がその時点で使う物を渡す。使う物を全て持つ大きな物を渡さない。
const callerContractsSection = skillPath("task-design/templates/outcome-sections/caller-contracts.md");
requireText(callerContractsSection, "  - 引数には、受け取る側がその時点で使う物を渡しているか。");
requireText(callerContractsSection, "受け取る側は、この引数の何を使うか。使う物だけを渡しても、呼び出しは成り立つか");

// 重い container image の build は CI へ任せる。仕組みは各 repository が持ち、標準は規約だけを持つ。
const imageBuild = docPath("development_standards/infrastructure/image_build.md");
requireExists(imageBuild);
for (const expected of ["## 重い build は、repository の CI の build の仕組みへ任せる", "一方、手元に土台の image がある小さな作り直しは、手元で行う。", "## 仕組みは各 repository が持つ", "push の前に利用者の合意を取る。", "CI の権限が技術検証用の image の置き場へ push できる範囲は、名前で絞る。"]) requireText(imageBuild, expected);
requireText(skillPath("task-design/SKILL.md"), "- **container imageのbuild:** 手元で重いbuildになる時は、repositoryのCIのbuildの仕組みへ任せる");
requireText(docPath("development_standards/README.md"), "[image_build.md](./infrastructure/image_build.md)");

// 子phaseの上位roadmap制約を、提案を作る時の材料として渡す。
requireText(skillPath("task-design/SKILL.md"), "- 子roadmap phaseの場合は、`design.md`の「上位roadmap制約」（親designのMUST、親phaseの目的・scope・scope外・DoD、親へ戻る条件）。");
requireText(skillPath("task-design/SKILL.md"), "- 判断の問い: 「この提案は、上位roadmap制約のどの文とも食い違わないか」");
// 判断が外にも効くことを目的の外と読み、考えることごと切り出さない。
requireText(docPath("development_standards/development_flow/work_scope.md"), "- 正しい判断のための問い: 「切り出そうとしているのは、作業か、考えることか」。");
// 新しいcodeの置き場は、そのcode自身の責務で決める。
requireText(skillPath("task-design/templates/outcome-sections/code-structure.md"), "- 新しいcodeの置き場を、そのcode自身が決めること・書き換えるdataで決めたか。呼ぶ先の働きで決めていないか。");

// 利用者へ向けて書く文に、指示対象の明示の標準も当てる。
requireText(skillPath("task-design/SKILL.md"), `(${relativeLink(skillPath("task-design/SKILL.md"), docPath("documentation_standards/referent_explicitness.md"))}`);
// 類義語へ置き換えて違いを示したつもりになる失敗の形。
requireText(docPath("development_standards/naming/core.md"), "正しい判断のための問い: 「二つの名前の違いを、名前の語だけで説明できるか」。");
requireText(docPath("development_standards/naming/core.md"), "差別化要素を名前に足すのは、隣に同じ語の名前があり、二つを読み分ける必要がある時である。");
// 非同期の繋がりの終わりと結果を、呼んだ側がどう知るか。
requireText(skillPath("task-design/templates/outcome-sections/infrastructure.md"), "| 終わりと結果を知る手段 |");
requireText(skillPath("task-design/templates/outcome-sections/infrastructure.md"), "- 非同期の繋がりごとに、呼んだ側が終わりと結果をどう知るかが読めるか。");
// 前提が変わった時の既決の決定は、要った理由で棚卸しする。
requireText(thinkStandardsPath("questioning_existing.md"), "## 補助: 前提が変わった時の既決の決定は、要った理由で棚卸しする");
requireText(thinkStandardsPath("questioning_existing.md"), "- 正しい判断のための問い: **「この決定が要った理由は、新しい前提でも残っているか」**");
// design.md の完成チェックで、議論の記録への参照は当たりから除き、理由を省いていないかを通読で見る。
requireText(skillPath("task-design/SKILL.md"), "議論の記録の論点を指す参照（例: 「（論点54）」「`task-design-discussion.md` の論点N」）は、決定の出どころを指すもので議論の名残りではないため、当たりから除く");
requireText(skillPath("task-design/SKILL.md"), "  - 議論の記録への参照を置いた文が、参照だけで決定の理由を省いていないか");

// 前の決定の残りを、そのまま次の問いにしない。
requireText(thinkStandardsPath("advancing_discussion.md"), "- 前の決定で「決めていないこと」に挙げた項目を、そのまま次に扱う問いにする。");
requireText(thinkStandardsPath("advancing_discussion.md"), "「前の決定の残りを選ぶ前に、残る未決の問いのうち、いま選んだ問いの答えを変えるものは無いか？」");
// 別の場所の慣習を根拠に推す時は、その理由が今の問いに当たるかを確かめる。
requireText(thinkStandardsPath("making_and_choosing_options.md"), "「揃うから」「既にあるから」という理由で推す。");
requireText(thinkStandardsPath("making_and_choosing_options.md"), "- 「この案を推す理由は、別の場所でその形が選ばれた理由と同じか。その理由は、この問いにも当たるか」");

// 設計の記録の置き場を用意する時に、.gitignore の見本の不足を提案する。
requireText(skillPath("prepare-design-record/SKILL.md"), "6. `.design-records/.gitignore`が、[見本](#gitignoreの見本)の`.gitignore.sample`の行（comment行を除く）をすべて持っているかを確かめる。");
// ログの役割。定常的に見る状態はログでなく app の data に置く。
const logRole = docPath("development_standards/infrastructure/log_role.md");
requireExists(logRole);
requireText(logRole, "## ログは、障害を調べる時の最終手段にする");
requireText(logRole, "判断の問い: **「この状態は、利用者が定常的に見るものか。障害を調べる時にだけ見るものか」**");
requireText(docPath("development_standards/infrastructure/log_retention.md"), "[`log_role.md`](./log_role.md) が持つ。");
requireText(docPath("development_standards/README.md"), "[log_role.md](./infrastructure/log_role.md)");
// Terraform の module は意味のある単位でまとめ、作る順は変更の入れ方で解く。
const terraformModules = docPath("development_standards/infrastructure/terraform/modules.md");
requireExists(terraformModules);
requireText(terraformModules, "## module は、意味のある単位でまとめる");
requireText(terraformModules, "## 作る順に制約がある resource を足す時は、変更の入れ方で解く");
requireText(docPath("development_standards/README.md"), "[terraform/modules.md](./infrastructure/terraform/modules.md)");
// 直すかを利用者が決める提案では、今回表に出た経緯と、直さない時に続くことを書き、直さない案も並べる（締めくくりの確認の提案A）。
requireText(`${pluginRoot}/docs/think_standards/making_and_choosing_options.md`, "それが今回表に出た経緯（どの作業で、何回起きたか、なぜ今まで表に出なかったか）と、直さない時に何が続くかを書き、直さない案も並べる。");
requireText(`${pluginRoot}/docs/think_standards/making_and_choosing_options.md`, "- 正しい判断のための問い: 「この提案を読んだ人は、直さない場合と比べて、直すかを決められるか」");
// Codexからskillが見えるかの確かめ方（締めくくりの確認の提案B）。
requireText("README.md", "`codex debug prompt-input` を実行し、出力の「Skill roots」に `.agents/skills` が出て");
// Terraform の版ごとの書き方は、modules.md の範囲に入らないため別の file に置く（論点10〜12）。
const terraformSyntaxByVersion = docPath("development_standards/infrastructure/terraform/syntax_by_version.md");
requireExists(terraformSyntaxByVersion);
requireText(docPath("development_standards/README.md"), "[terraform/syntax_by_version.md](./infrastructure/terraform/syntax_by_version.md)");
requireOrderedText(terraformSyntaxByVersion, ["## 保ち方", "## 引き方", "## 項目"], "保ち方を冒頭に置く順");
for (const expected of [
  "各項目に、確かめた版と、公式の出典（CHANGELOG、upgrade guide、文書）を書く。",
  "`tumeda-dev:escalate-plugin-skill-fix` でこの plugin へ渡す",
  "| `use_lockfile = true` を書き、`dynamodb_table` を書かない | 1.11 以上（1.10 で追加、1.11 で正式な機能になった） |",
  "| 取り込む resource を定義する子 module の中に `import` ブロックを置く | 1.16.0 以上 |",
  "`terraform init -reconfigure` を行う。bucket と key が同じなら、state は移らない。",
  "項目を足す時は、利用先で実際に指摘・訂正が起きたものだけを足す。",
]) {
  requireText(terraformSyntaxByVersion, expected);
}
// Terraform の版の固定（CLI・action・provider の lock file・配布元で問題が報じられた時）。
const terraformVersionPinning = docPath("development_standards/infrastructure/terraform/version_pinning.md");
requireExists(terraformVersionPinning);
requireText(docPath("development_standards/README.md"), "[terraform/version_pinning.md](./infrastructure/terraform/version_pinning.md)");
requireOrderedText(terraformVersionPinning, ["## 固定する理由", "## CLI の版を一つに固定する", "## CI で Terraform を入れる action を commit の SHA で固定する", "## provider の lock file を commit し、CI では書き換えない", "## 配布元で問題が報じられた時", "## やってしまいがちな失敗"], "版の固定の節の順");
for (const expected of [
  "版を上げる手順は [version の上げ方](../../development_flow/version_upgrade.md) が持つ。",
  "`required_version` は、その code が動く版の範囲（`>= 1.11` 等）を書くものであり、動かす版を一つに決めない。",
  "CI の `terraform init` には `-lockfile=readonly` を付ける。",
  "配布元が対処の完了を公表するまで、CLI、provider、action の版を上げない。",
]) {
  requireText(terraformVersionPinning, expected);
}
// 件数で課金されるものの数え方（Secrets Manager の例）と、「写さない」の例外。
for (const expected of [
  "件数で課金されるものは、何を一件と数えるかを確かめてから費用を示す。",
  "一つの secret に key と値を JSON でいくつ入れても、secret 一つの料金である。",
  "ただし、何を一件と数えるか（課金の単位）は、聞き手が実際に読み違えた service に限り、上の「課金の型を分けて考える」に例として持つ。額は持たない。",
]) {
  requireText(docPath("development_standards/infrastructure/cost_judgment.md"), expected);
}
// 案を比べる・選ぶ・示す時の補助。
for (const expected of ["## 補助: 相手の案は、欠けを埋めた一番強い形と比べる", "## 補助: 技術の選択は、後続に強いる依存まで辿って比べる", "## 補助: 提案は、何が困るかの具体から書く"]) requireText(thinkStandardsPath("making_and_choosing_options.md"), expected);
requireText(docPath("development_standards/infrastructure/cost_judgment.md"), "手段の額には、その手段が後続に強いる別の resource（経路等）の額も含める");

// 呼び出し方は提供する側の責務で決め、使う側の作業へ回さない。
requireText(skillPath("task-design/templates/outcome-sections/caller-contracts.md"), "- 呼び出し方（名前、入力、結果）を、提供する側の責務と業務の決まりから決めたか。");
requireText(skillPath("task-design/templates/outcome-sections/caller-contracts.md"), "- 提供する側だけで決めて作れる呼び出し方を、呼び出し元の作りが決まるまで待たせていないか。");
requireText(docPath("development_standards/development_flow/work_scope.md"), "- 正しい判断のための問い: 「回す理由は、三つの条件のどれか。使う側の作りを待つ理由は、提供する側の中にあるか」。");
requireText(dddAdoption, `で、呼び出し方を誰の都合で決めるかは、task-design の完成後の姿の [\`caller-contracts.md\`](${relativeLink(dddAdoption, skillPath("task-design/templates/outcome-sections/caller-contracts.md"))}) の判断基準が持つ。`);
forbidText(dddAdoption, "component_design/provider_and_consumer.md");
// エンティティを table にどう持つかの判断は、entity_modeling/ の table_mapping.md が持つ。core.md は名付け方を持つ。
const entityModelingReadme = docPath("development_standards/entity_modeling/README.md");
const entityModelingCore = docPath("development_standards/entity_modeling/core.md");
const entityTableMapping = docPath("development_standards/entity_modeling/table_mapping.md");
requireText(entityTableMapping, "# エンティティを table にどう持つか");
requireText(entityTableMapping, "## 状態が変わるとき、同じエンティティに置くか別エンティティにするか");
requireText(entityTableMapping, "(./core.md#エンティティの命名)");
// 列の置き場は、値ができる時だけでなく、その行の読まれ方でも比べる。
requireText(entityTableMapping, "## 列をどの table に置くかを、その行の読まれ方でも比べる");
requireText(entityTableMapping, "判断の問い: **「この行を繰り返し読む所は、この列を使うか」**");
requireText(entityTableMapping, "別の table に分ける案を「同じ時に作る一対一の table が増えるだけ」と退ける。");
requireText(entityModelingCore, "## エンティティの命名");
requireText(entityModelingCore, "は [table_mapping.md](./table_mapping.md) が持つ。");
forbidText(entityModelingCore, "## §1 エンティティの切り方");
forbidText(entityTableMapping, "§1");
requireText(entityModelingReadme, "1. **「この判断は、エンティティが同じでも、table の持ち方で変わるか」**");
requireText(entityModelingReadme, "| [table_mapping.md](./table_mapping.md) |");
const dataSection = skillPath("task-design/templates/outcome-sections/data.md");
requireText(dataSection, `table を一つにするか分けるかを、[\`entity_modeling/table_mapping.md\`](${relativeLink(dataSection, entityTableMapping)}) を読んで決めたか。`);
// 読み違えの形の置き場は、doc-enricher の手順 6 の範囲の照合で決める。引き渡された中身が合意済みでも、置き場は未合意として扱う。
requireText(skillPath("doc-enricher/SKILL.md"), "「記述へ足す」は変更の種類（読み違えた記述へ、読み違えの形を足す）を決め、足す file を決めない。");
requireText(skillPath("doc-enricher/SKILL.md"), "作業の型（task-design の完成後の姿の section 等）を、作業の前に必ず読まれる文書と考えて、決まりの本体を置く");
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "中身が元の作業で合意済みでも、plugin のどこに置くか（file、節、索引の並び）と、置き場に合わせた文面は、利用者の原文で置き場まで確かめられない限り未合意として扱う。");
// 「維持規律」の file の数と一覧を、development_standards/ の実際の file と照らす。file を足した時に、数か一覧を直し漏らすと落ちる。
// 分量（KB）は文書を直すたびに変わるため照らさない。
{
  const standardsReadme = docPath("development_standards/README.md");
  const standardsFiles = [];
  const collectStandards = (directory) => {
    for (const entry of readdirSync(resolve(root, directory), { withFileTypes: true })) {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) collectStandards(path);
      else if (entry.name.endsWith(".md")) standardsFiles.push(path);
    }
  };
  collectStandards(docPath("development_standards"));
  const currentLine = read(standardsReadme).split("\n").find((line) => line.startsWith("現在は ")) ?? "";
  if (!currentLine.startsWith(`現在は ${standardsFiles.length} file・`)) {
    failures.push(`${standardsReadme}: 「維持規律」の file の数が、実際の ${standardsFiles.length} file と合わない`);
  }
  for (const path of standardsFiles) {
    const name = path.slice(docPath("development_standards/").length).replace(/\.md$/, "");
    if (!currentLine.includes(name.split("/").at(-1))) {
      failures.push(`${standardsReadme}: 「維持規律」の一覧に ${name} が無い`);
    }
  }
}

// 新しい file と群を作る前に、既に読まれている文書へ置けないかを確かめ、群の新設は条件に当たる時だけにする。
requireText(docPath("development_standards/README.md"), "### 新しい file と群を作る前に");
requireText(docPath("development_standards/README.md"), "- 判断の問い: 「この群を作る理由を、今ある中身から言えるか。将来の中身を見込んだ名前になっていないか」");
forbidText(docPath("development_standards/README.md"), "既存の群に当たらなければ新設する");

// 締めくくりの再発防止の確認は、議論の記録から利用者の訂正を抜き出した表から行う。
// 締めくくりの訂正の見直しは、設計の終わりと実装の終わりの両方で読む内部指示に一か所だけ置き、応答を全件並べる script で照らす（試し）。
for (const expected of [
  "## 訂正を表にする",
  "`node <このfileのdirectory>/scripts/validate-wrap-up-review.mjs --directory <設計の記録のdirectory> --stage design`",
  "終了codeが0でない間は、締めくくりを済みにしない。",
  "この照らしは、試しとして入れている。",
  "- 判断の問い: 「この表の行は、scriptが並べた応答の全てを覆っているか」",
  "## 行ごとに原因と扱う先を決める",
  "その知識が、誤りの前からskillや文書に決まりとして書かれていた時は、値を選ぶ前に、次の順で当てる。",
  "覚えや、当時のフィードバックに書いた原因で答えない。",
  "## 行を並べて、再発防止の案の組を振り返る",
  "## 揃えていない行を、子論点にして揃える",
  "表と提案を一度に示して「ok」を受けても、それは表の全体への返事で、行ごとの原因と再発防止の案への合意ではない。",
]) {
  requireText(preventRecurringCorrections, expected);
}
for (const value of ["codeを読めば分かる", "codeを読んでも分からない", "設計processの不足", "repositoryを問わず使えるcodeの構成", "構造上の問題", "一度だけ外れた", "確かめていない", "訂正でない"]) {
  requireText(preventRecurringCorrections, `   - \`${value}\`: `);
}
requireText(skillPath("facilitate-discussion/round-trip.md"), "**答え方の行の形。** 添える一文が利用者に求める形を、答え方の行の形と呼ぶ。");
requireText(tasklistTemplate, "## 実装の終わりの見直し");
// 締めくくりのscriptは引用だけを利用者の原文として読むため、同じ回の返事はどれも引用で書く。
requireText(skillPath("facilitate-discussion/templates/discussion_entry.md"), "> {利用者の返事を原文のまま全て示す。同じ回に返事が二つ以上あれば（示し直す前の返事を含む）、どれも引用で書く。締めくくりのscript（`validate-wrap-up-review.mjs`）は、引用だけを利用者の原文として読む。review等の長い文は必要な範囲でよい}");
requireText(tasklistTemplate, "pluginの`skills/task-design/task-design/prevent-recurring-corrections.md`を先頭から末尾まで読み、`--stage implementation`で");
requireText(tasklistDesign, "- 実装の終わりの見直しの節は、どのtasklistにも、動作確認の節の後、完了後のactionの節の前に置く。");
requireText(callerContract, "2. 実装の終わりの見直しを、tasklistの節のとおりに行う。");
requireText(callerContract, "確認のtaskが無いtasklistでは、実装の終わりの見直しの手前で`completed`で返る。");
requireText(skillPath("tasklist-executor/SKILL.md"), "確認のtaskが無いtasklistでは、実装の終わりの見直しの手前で`completed`を返す。");
requireText(prepareDesignRecordSkill, "- `wrap-up-review.md`: task-designの締めくくりで、議論の記録から抜き出した利用者の訂正と、それぞれを扱った先の表。");
requireText(discussionCauseOwner, "今のrepositoryがplugin repositoryでない時は、`escalate-plugin-skill-fix`へ渡す（既定は、元作業の保留メモ）。");

// 骨格が立つ前提を根拠と並べ、言い直しや前提の上の問いへの答えを根拠にしない。
requireText(taskDesignSkill, "骨格と一緒に、この骨格が立つ前提（別の答えに置き換えると、骨格の多くが変わるもの）を一覧にし、前提ごとに根拠を並べる。");
requireText(taskDesignSkill, "  - 判断の問い: 「この前提の根拠に挙げた原文は、前提そのものを述べているか。自分の言い直しや、前提の上の問いへの答えではないか」");
requireText(taskDesignSkill, "- 上位の根拠に挙げた相手の言葉が、上位そのものではなく、自分が言い直した依頼の語や、上位を前提に立てた問いへの答えである");
requireText(skillPath("task-design/templates/design.md"), "## 前提と根拠");

// 利用者の言葉を言い換えて使う時は、原文と並べ、問うのは利用者しか持たない情報に関わる違いだけにする。
requireText(thinkStandardsPath("receiving_feedback.md"), "## 補助: 利用者の言葉を言い換えて使う時は、原文と並べる");
requireText(thinkStandardsPath("receiving_feedback.md"), "## 補助: 利用者が挙げたものを、それしか無いと読まない");
requireText(skillPath("task-design/templates/tasklist.md"), "このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。");
requireText(skillPath("task-design/wrap-up.md"), "このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。");
requireText(skillPath("facilitate-discussion/iteration.md"), "提案が、文書・skill に足す・直す文面そのものの時は、示す前に、その文面へ `document-review` の観点（新しく作る文書なら作成時、既にある文書なら更新時の観点）を当てる。");
requireText(
  skillPath("application-ui-design-screens/SKILL.md"),
  "操作が何をするか（押すと何が変わり、何が残るか）は、段1 で利用者が挙げた使い方だけに合わせて決めない。",
);
requireText(thinkStandardsPath("receiving_feedback.md"), "変わった点が利用者しか持たない情報（意図、優先順位、経験、制約）に関わる時だけ、利用者へ問う。");

// 既にあった規則が読まれていたのに働かなかった時は、気づくことに頼っていたかまで降りる。
requireText(thinkStandardsPath("starting_to_think.md"), "読まれていたのに働かなかった時は、その規則が、自分の場合に当たると気づくことに頼っていないかを見る。");

// executor は停止理由を名指して止まり、報告する checkbox は返す直前に file で確かめる。
requireText(skillPath("tasklist-executor/SKILL.md"), "- 正しい判断のための問い: 「この停止は、共通契約の停止理由のどれに当たるか」。当たらないなら止まらない");
requireText(skillPath("tasklist-executor/SKILL.md"), "返却に書くtaskの完了状態（`[x]` / `[ ]`）は、返す直前にtasklist.mdを読み直して確かめた値を書く。");

// 後の task や他の resource を縛る判断は、executor が決めずに止めて返す。
requireText(skillPath("tasklist-executor/SKILL.md"), "- tasklistとdesignに無い判断のうち、後のtaskや他のresourceを縛るもの（名前、権限の範囲、公開する形）を決めて進める。");

// tasklist の自己レビューで、design の条件付きの記述が条件を確かめる task になっているかを見る。
requireText(skillPath("task-design/tasklist-design.md"), "- [ ] **designの条件付きの記述が、条件を確かめるtaskになっているか**");

// 読むだけで安く走らせられる確かめ（IaC の plan 等）は、合意の前に走らせる。
requireText(skillPath("task-design/SKILL.md"), "- 読むだけで安く走らせられる確かめ（IaCのplan、APIの読み取り、DBのqueryの実行計画（EXPLAIN）等）があるのに、その結果を机上で決める。");
requireText(skillPath("task-design/SKILL.md"), "別の例として、閲覧のqueryのindexを「既にあるindexで足りる見込み」と書き、EXPLAINを実装の段へ回した。");
// 段階を分けるのは段階ごとに design を分けることで、同じ design の tasklist へ不確実性を持ち込まない。
requireText(skillPath("task-design/SKILL.md"), "段階を分けるのは段階ごとにdesignを分けることで、同じdesignのtasklistへ不確実性を持ち込むことではない。");
// 画面の設計は、見る人のWHY・WHATを利用者の言葉で揃えてから、確かめた見本で合意する。
{
  const uiSkill = skillPath("application-ui-design-screens/SKILL.md");
  const uiMock = skillPath("application-ui-design-screens/draw-and-check-mockups.md");
  requireText(uiSkill, "### WHYとWHATは利用者の言葉で揃え、既にある画面や文書から推さない");
  requireText(uiSkill, "### WHYは一から書かせず、向きの違う候補から選んでもらう");
  requireText(uiSkill, "- 正しい判断のための問い: 「この反応は、WHY・WHAT・HOWのどれの不足か」");
  requireText(uiSkill, "[見本を描いて確かめる](draw-and-check-mockups.md)");
  requireText(uiMock, "- 判断の問い: 「返った画像を、段2で決めた見せるものと並べて見たか」");
  requireText(skillPath("visual-inspector/SKILL.md"), "# 設計の見本を撮る依頼");
  requireText(skillPath("task-design/templates/outcome-sections/catalog.md"), "選んだら、変更の大小にかかわらず`application-ui-design-screens`で画面を設計し、返った結果を書く");
  requireText(skillPath("task-design/templates/outcome-sections/screen.md"), "**画面の役目と見せるもの:**");
  requireText(skillPath("README.md"), "**application-ui-design-screens**");
}
// 新しいskillを作る提案は、元の作業がその場面を一度通してから、満たせていればよかったことを材料にする。
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "判断の問い: **「元の作業は、このskillが受け持つ場面を一度通し終えたか」**");
requireText(skillPath("escalate-plugin-skill-fix/pending-escalations.md"), "新しいskillを作る提案では、元の作業の議論の記録の「満たせていればよかったこと」の一覧を、skillの材料として引き渡す内容に含める。");
// 保留メモは引き渡す前に閉じて元作業の記録と一緒にpushし、受領は追わない。
{
  requireText(pendingEscalations, "1. メモの追跡を「引渡し済み」にし、日付、再開条件が成り立った証拠、「以降は plugin repository の記録が正。受領は追わない」を書く。受領先の path は書かない。");
  requireText(pendingEscalations, "- 正しい判断のための問い: 「このメモを閉じる commit は、元作業の記録の最後の commit・push より前か」");
  forbidText(pendingEscalations, "## 受領先を記録する", "受領を確かめてから引渡し済みにする旧い決まり");
  forbidText(pendingEscalations, "「引渡し中」と未完範囲・理由を残す", "引渡し中の状態を持つ旧い決まり");
  requireText(pendingTemplate, "{保留／引渡し済み／取り下げ。");
  for (const name of ["task-design/wrap-up.md", "tasklist-executor/caller-contract.md", "tasklist-executor/SKILL.md", "advance-roadmap/SKILL.md"]) requireText(skillPath(name), `[閉じて引き渡す](${relativeLink(skillPath(name), pendingEscalations)}#閉じて引き渡す)`);
  requireText(skillPath("task-design/wrap-up.md"), "依頼は下の公開の前に行い、閉じたメモを公開するcommitに含める。");
}
// skillを読んでいない時に起きた誤りは、そのskillへ文を足す改善として挙げない。
requireText(escalateSkill, "    - 判断の問い: 「誤りが起きた時、その決まりを書いたskillを、その場の文脈で読んでいたか」");
requireText(discussionCauseOwner, "skillに書かれていたが、誤りが起きた時にそのskillを読んでいなかった時は、skillの不足にしない（`escalate-plugin-skill-fix`の起動gate）");
// 再発防止の案は手元の仕組みからでなく誤りが起きた場面の一つずつから作り、読める状態で繰り返し外れた構造上の問題は反省として取り合わない。
requireText(discussionCauseOwner, "具体案を作る前に、原因を分類し、再発防止の案を、誤りが起きた場面の一つずつから作る");
requireText(discussionCauseOwner, "## 再発防止の案を、誤りが起きた場面の一つずつから作る");
requireText(discussionCauseOwner, "2. 案の各部分（足す文、仕組み、照らす物）は、1のどの場面で何を変えるかから作る。どの場面も変えない部分は、案に入れない。");
requireText(discussionCauseOwner, "表は1〜4で考えたことの記録であり、表を作って行を埋めても、1〜4を行ったことにはならない。");
requireText(discussionCauseOwner, "読める状態だったのに繰り返し外れた時も、skillの不足にしない（見分け方は`doc-enricher`の手順5の「指示で直せることと、構造上の問題を分ける」）");
requireText(docEnricherSkill, "**指示で直せることと、構造上の問題を分ける。**");
requireText(docEnricherSkill, "構造上の問題は、反省として取り合わない。導線も、記述へ足す失敗例も、注意書きも足さずに捨てる。");
requireText(escalateSkill, "決まりが読める状態だったのに繰り返し外れた誤りも、そのskillに文を足す提案にしない。");
requireText(escalateSkill, "      - この問いには、覚えや当時のフィードバックに書いた原因でなく、sessionの記録（そのskillを最後に起動した時と、その後のsessionの要約の有無）で答える");
// 誤読されやすい語を、語ごとに名前での決まりと一緒に集める。
requireText(docPath("development_standards/naming/misreadable_words.md"), "- 名前での決まり:\n  - UI の見た目・画面を指すなら、`ui` を名前に入れる。");
requireText(docPath("development_standards/naming/README.md"), "[misreadable_words.md](./misreadable_words.md)");
// 参考実装と違う形にする前に、参考実装の理由を確かめる。
requireText(docPath("development_standards/infrastructure/reference_implementation.md"), "- 参考実装と違う形にする前に、参考実装のREADME・commentで、その形にしている理由を確かめる。");
// 時期を述べる句を、即時の引き渡しの指示と読まない。
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "- やってしまいがちな行動: 時期を述べる句（「〜の前に」「〜する時に」）を、即時の指示と読む。");
requireText(skillPath("escalate-plugin-skill-fix/SKILL.md"), "- 正しい判断のための問い: 「この句は、引き渡す時点を指示しているか。作るものの性質や、作業の順を述べているだけではないか」。");
requireText(skillPath("task-design/SKILL.md"), "- 「この判断の結果を、読むだけで安く走らせられる確かめで、合意の前に見られないか?」");

// 全体 test の一覧は README.md と context の二か所にある。二つが同じ command の組でなければ止める。
{
  const readme = read("README.md");
  const readmeSection = readme.split(/^## 変更時の検証と前提\s*$/mu)[1]?.split(/^## /mu)[0] ?? "";
  const readmeCommands = [...readmeSection.matchAll(/`(node (?:--test )?[^`\s]+\.mjs)`/gu)].map(match => match[1]);
  const contextSource = read(".agents/skills/tumeda-dev-plugin-context.md");
  const contextSection = contextSource.split(/^### 全体 test command\s*$/mu)[1]?.split(/^#{1,3} /mu)[0] ?? "";
  const contextCommands = [...contextSection.matchAll(/^- `(node [^`]+)`\s*$/gmu)].map(match => match[1]);
  const sorted = list => JSON.stringify([...new Set(list)].sort());
  if (!readmeCommands.length || !contextCommands.length || sorted(readmeCommands) !== sorted(contextCommands)) {
    failures.push(`全体 testの一覧がREADME.mdと.agents/skills/tumeda-dev-plugin-context.mdで異なる: README=${sorted(readmeCommands)} context=${sorted(contextCommands)}`);
  }
}
// 原因の種類の値は、script と prevent-recurring-corrections.md の二問目で、並びも含めて同じにする。
{
  const { causeKinds } = await import(`${pathToFileURL(resolve(root, pluginRoot, "skills/task-design/task-design/scripts/validate-wrap-up-review.mjs")).href}`);
  const document = read(`${pluginRoot}/skills/task-design/task-design/prevent-recurring-corrections.md`);
  const question = document.split("2. その知識は、次のどれに当たるか。")[1]?.split("その知識が、誤りの前から")[0] ?? "";
  const documented = [...question.matchAll(/^   - `([^`]+)`:/gmu)].map(match => match[1]);
  if (JSON.stringify(causeKinds) !== JSON.stringify(documented)) {
    failures.push(`原因の種類の値がvalidate-wrap-up-review.mjsとprevent-recurring-corrections.mdの二問目で異なる: script=${JSON.stringify(causeKinds)} document=${JSON.stringify(documented)}`);
  }
}

if (failures.length > 0) {
  console.error("plugin validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("plugin validation passed");
