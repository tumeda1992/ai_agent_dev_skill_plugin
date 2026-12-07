# Design: skill を symlink で群に分けて置く方法を取り込む

## 元の依頼内容

移植元を特定する語は `{移植元}` へ伏せた（記録に移植元を書かない指示による）。それ以外は原文のままである。

> シンボリックリンクでの階層化も学びたいことかも

（前の作業 `.design-records/2026/202611/20261125-sync-documentation-standards-upstream-growth/` の依頼の一文。前の作業では目的の外として非目標にし、別の作業にすると決めた）

> つまりは階層化もするからさっさとブランチをマージして階層化進めたい。必要なフローはちゃんと回してもらうけど、ちんたらやるのは不要

> ok

（前の作業の締めくくりの提案8「記録の commit を足したら、すぐ階層化（symlink の件）の task-design を新しい branch で始める」への返事）

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 対象の知識は、移植元の skill の置き場の説明である。agent は skill の置き場の直下しか読まないため、隠し directory で群を作り、直下へ symlink を張る。あわせて、SKILL.md の中の path の書き方、directory を同じ名前の symlink へ置き換える時の commit の分け方、skill の名前の付け方、サービス配下の skill の入口、改名した時の参照の追随、個人用・保管用の群を持つ | 原文「シンボリックリンクでの階層化も学びたいことかも」。前の作業の design の非目標 |
| 移植元の知識を plugin の標準として取り込み、あわせて、この repository の skill（`plugins/tumeda-dev/skills/` の 21 個）を群に分けて置き直す | 原文「つまりは階層化もするから」。論点1で利用者が b を選んだ |
| 移植元固有の情報を抜き、汎用の知識だけを取り込む | `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/maintenance_policies/migration.md` の「リポジトリ固有情報の除去（移植・追随時 MUST）」 |
| 記録・commit・PR では、移植元を総称の「移植元」と書き、移植元を特定できる語を書かない | 前の作業の論点1の決定（`.design-records/2026/202611/20261125-sync-documentation-standards-upstream-growth/task-design-discussion.md`） |
| plugin 側は最新の main（`db202cd`）を土台にする | 前の作業の保留メモ 001 の反省。作業 branch を作る前に origin/main を取得して揃えた |

---

## TL;DR

plugin の 21 個の skill は `skills/` の直下に平らに並び、依存し合う組（task-design の流れ、plugin の保守）が一覧から読めない。移植元の考え方（依存の組を群にし、agent が読む直下には symlink を並べる）に倣い、skill を依存の組ごとの群へ置き直し、その知識を plugin の標準として取り込む。終了時には、群に分けた skill が Claude Code と Codex の両方から読まれ、利用先が skill を群に分けて置く時に読む標準がある。

---

## 完成後の姿

### skill の置き場

```text
plugins/tumeda-dev/skills/
├── README.md                    人間向けの目次（群ごとに並べる）
├── task-design/                 入口 task-design と、その流れの中で呼ばれる skill（13 個）
│   ├── task-design/  prepare-design-record/  name-work-directory/  facilitate-discussion/
│   ├── advance-roadmap/  tasklist-executor/  test-runner/  visual-inspector/  unattended-execution/
│   └── application-ui-design-screens/  doc-enricher/  skill-update-review/  document-review/
├── plugin-maintenance/          plugin 自身の保守と、利用先 repository との関係（3 個）
│   └── maintenance-plugin-context/  escalate-plugin-skill-fix/  initialize-repository-for-plugin/
├── git/                         commit の計画と作業中の中身の公開（2 個）
│   └── plan-commits/  share-work-in-progress/
├── think-through/               毎ターン hook で当てる土台
├── exhaustive-review/           単独で使う
└── recover-cloud-environment/   単独で使う
```

- 群は、入口の skill と、その流れの中で呼ばれる skill の組である（論点3、論点4）。依存の無い skill は群に入れず直下に置く。
- plugin の中には symlink を作らない（論点2）。Codex は install の写しで symlink を捨てるためである（技術検証）。
- Claude Code の manifest（`plugins/tumeda-dev/.claude-plugin/plugin.json`）に `"skills": ["./skills/task-design/", "./skills/plugin-maintenance/", "./skills/git/"]` を足す。Claude Code は既定の `skills/` を 1 階層しか見ないため、群を並べて読ませる。直下の 3 個は既定の走査で読まれる。
- Codex の manifest（`plugins/tumeda-dev/.codex-plugin/plugin.json`）は `"skills": "./skills/"` のまま。Codex は `skills/` の下を再帰的に探す。
- repository の `.agents/skills/<skill>` は平らな symlink のまま、群の下の実体を指す（例: `.agents/skills/task-design -> ../../plugins/tumeda-dev/skills/task-design/task-design`）。root の `docs/maintenance_policies` の symlink も、`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/maintenance_policies` を指す。
- skill の中と docs の相対 link・path は、移した後の置き場から解ける形に書き換える。`.design-records/` の過去の記録は書き換えない。
- `scripts/verification/validate-plugin.mjs`: skill の名前から群の下の directory を引き（`skillPath`）、skill の一覧を群の下まで数え、Claude Code の manifest に並ぶ群と実際の群（`SKILL.md` を持たない directory）が一致すること、`.agents/skills` の symlink の先が群の下の実体であることを検査する。検査が本文に求める相対 link の文字列は、書き手と読み手の file の置き場から計算する（`relativeLink`）。群を組み直しても検査を直さずに済む。
- root `README.md` の運用契約に、群の置き方、manifest に群を並べること、群を足す時は manifest にも足すことを書く。

### 文書にまとめる知識と、その保ち方

**文書にする知識:**

- 散らばった知識: 移植元の skill の置き場の説明（群は依存の組、agent が読む直下に symlink、path の書き方、commit の分け方、名前、下の directory の入口、改名した時の参照、個人用・保管用の群）と、この作業の技術検証で分かった host の読み方（Claude Code・Codex、repository・plugin で違う）。どれも plugin の文書に無く、利用先で skill を群に分ける作業者は、移植元を見るか host を試して調べ直す。
- 再び使える原則へ引き上げるもの: 群は依存の組にし、似たカテゴリで集めない。群に分けた skill の見せ方は、その場で読む repository と、写して配る plugin で違う。

**読者と、読んでできるようになる判断:**

| 読者 | 読む場面 | 調べ直さずにできるようになる判断・作業 | 最初に開く場所 |
| --- | --- | --- | --- |
| skill を置く・移す・改名する人（AI agent を含む） | repository や plugin の skill を群に分ける時 | どの skill を同じ群にするか、agent に見せる形（symlink か manifest か）、置き直した後の確かめ方 | `plugins/tumeda-dev/docs/agent_execution_standards/skill_placement.md` |
| この plugin の skill を足す・消す人 | plugin に skill を足す時 | どの群に置くか、manifest と `.agents/skills` を直すこと | root `README.md` の運用契約 |

**知識の並べ方（`skill_placement.md`）:**

```text
# skill の置き方 — agent が見つけられる形で、依存の組ごとに置く
## host は skill をどう見つけるか            host ごとの表（確かめた版と出典）、保ち方
## 群は依存の組にする                         入口と流れの中で呼ばれる skill。単独の skill は直下。似たカテゴリで集めない失敗
## 群に分けた skill を agent に見せる          repository: 群と直下の symlink。plugin: 実体を群に置き manifest で指す
## skill の中の path                         skill の外を指す path は起動場所に依らない形で書く
## directory を同じ名前の symlink に置き換える時  移動と symlink の追加で commit を分ける
## skill の名前                              置き場所でなく中身で付ける
## 下の directory に置いた skill の入口         root の置き場に symlink の入口。root の skill を下に重ねない
## 消す・改名したら参照を追う
## 置き直した後に、agent から見えるかを確かめる    Claude Code・Codex の command
## 個人用・保管用の群                         任意の置き方
```

**内容を最新に保つ方法:**

| 保つべき内容 | 正とする記述の置き場所 | 直す人 | 直すきっかけ | 古くなったと気づく兆候 |
| --- | --- | --- | --- | --- |
| host の読み方 | `skill_placement.md` の「host は skill をどう見つけるか」の表 | 利用者の合意を得た作業の assistant | host を更新した時、置き直した skill が見えなくなった時 | 表の確かめた版より新しい host で、確かめ方の command の結果が表と食い違う |
| この plugin の群と manifest | `plugins/tumeda-dev/skills/` の構成と Claude Code の manifest | skill を足す・消す作業 | skill の追加・削除・改名 | `validate-plugin.mjs` が manifest と群の不一致を出す |

### 移行で変えない振る舞いと、意図して変える差分

**移行前の基準:** `db202cd` の `plugins/tumeda-dev/skills/` 全体、`.agents/skills`、root `docs/maintenance_policies`、`scripts/verification/`、root `README.md`。

**変わるものと、保存されるもの:** 次に書く変化だけが変わる。各 skill の本文の意味（判断、手順、条件、例）は全て保存し、書き換えるのは置き場所と、置き場所を指す path だけである。

**完成後に変わること:**

| 完成後に変わる意味 | 移行前との違い | 根拠 |
| --- | --- | --- |
| skill の実体が依存の組ごとの群の下にある | 以前は 21 個が `skills/` の直下に平らに並んでいた | 論点2、論点3、論点4 |
| Claude Code は manifest に並べた群から skill を読む | 以前は既定の `skills/` の走査だけで読んでいた | 論点2、技術検証 |
| skill の置き方の標準を引ける | 以前は無かった | 論点1、論点5 |

---

## 要件（Requirements）

### MUST（必達）

- 21 個の skill が、Claude Code（`claude --plugin-dir`）と Codex（install した写しと repository の `.agents/skills`）の両方から、移す前と同じ名前で読まれる
- 各 skill の本文の意味を変えない。書き換えるのは置き場所を指す path だけ
- plugin の中に symlink を作らない
- plugin と root の全 md の相対 link が解ける
- 移植元固有の情報（repository 名、サービス名、移植元の path、移植元の skill 名、hook の道具名、個人名）を残さない
- 記録・commit・PR に移植元を特定できる語を書かない

### SHOULD（できれば）

- なし

### MAY（あれば嬉しい）

- なし

### 非目標

- 移植元の skill の置き場を変えること（移植元側の同期の作業で扱う）
- 前の作業の保留メモ（001〜003）の引き渡し。この作業の後に行う（前の作業の提案8）

### 受け入れ基準

- `claude --plugin-dir plugins/tumeda-dev plugin details tumeda-dev` の Skills が 21 個
- 作業用の `CODEX_HOME` へこの repository の marketplace から install した写しに 21 個の skill の実体があり、`codex debug prompt-input` に暗黙に呼べる 20 個が出る（facilitate-discussion は暗黙に呼ばない設定）。repository で実行した `codex debug prompt-input` にも同じ 20 個が出る
- root `README.md` の 4 つの検証 command が通る
- 相対 link の壊れが 0 件

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 移す時に相対 link・path の書き換えが漏れる | 書き換えを script にし、移す前の置き場で各 path を解いてから、移した後の置き場からの path に直す。全 md の link を解いて確かめる |
| サンドボックスが `plugins/tumeda-dev/skills/` への書き込みを禁じ、assistant が移せない | script を repository の複製で assistant が走らせて検証し、本物では利用者がターミナルで走らせる |
| 群の名前と skill の名前が同じ（`task-design/task-design/`）ため、移す順で衝突する | script で一度別の名前へ退避してから群の下へ移す |

---

## テスト方針

- assistant が、repository の複製で script を走らせ、上の受け入れ基準の command をすべて実行する。今の環境で使える（技術検証で確かめた）
- 本物の repository では、利用者が script をターミナルで走らせた後、assistant が同じ command を実行する
- `validate-plugin.mjs` に、群と manifest の一致、`.agents/skills` の symlink の先、`skill_placement.md` の見出しの assertion を足す
- 利用者: 締めくくりで公開する PR の差分を読んで確かめる

---

## （付録）前提とする既存仕様

- この repository の skill の置き方: root `README.md` の「運用契約」。`.agents/skills` は普通の directory で、`plugins/tumeda-dev/skills` の各 skill の directory への symlink と、この repository の context（普通の file）を置く。skill を足す・消す・名前を変える時は symlink も直し、直し忘れは `scripts/verification/validate-plugin.mjs` が検出する（各 skill の directory に対応する symlink があり、先が `../../plugins/tumeda-dev/skills/<name>` であること）
- `.claude/skills` は `../.agents/skills` への symlink（Claude Code がこの repository の skill を読む入口）
- docs の群の置き方: `plugins/tumeda-dev/docs/README.md` の「群の置き方」と、`development_standards/README.md` の「新しい file と群を作る前に」（判断される場面で既に読まれている文書に置けないかを先に確かめ、群は理由を今の中身から示せる時だけ作る）
- `agent_execution_standards/` の範囲: AI agent と実行環境の性質から起きる、AI agent に特有の詰まり方への対処

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映の仕方 | 確かめた結果 | 参照するdesign section |
| --- | --- | --- | --- |
| skill の移動、path の書き換え、`.agents/skills` と `docs/maintenance_policies` の symlink | [`regroup_skills.py`](regroup_skills.py) を、repository の複製で assistant が 2 回走らせて検証し、本物では利用者がターミナルで走らせた（18 個を 3 つの群へ移し、40 file を書き換えた）。本物の結果は、検証した複製と file の中身が一致した | 下の受け入れ基準をすべて満たした | [skill の置き場](#skill-の置き場) |
| Claude Code の manifest、検査 script、root `README.md`、`skills/README.md`、`docs/README.md`、`skill_placement.md`、version 10.3.3 | assistant が直した | 同上 | [skill の置き場](#skill-の置き場)、[文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |

受け入れ基準の確かめの結果（2026-12-07、本物の repository）:

- `claude --plugin-dir plugins/tumeda-dev plugin details tumeda-dev`: Skills (21)
- 作業用の `CODEX_HOME` へ install した写し: `SKILL.md` が 21 個、symlink は 0 個。`codex debug prompt-input` の Available skills に `tumeda-dev:` の skill が 20 個（無いのは facilitate-discussion だけ）
- repository で実行した `codex debug prompt-input`: Skill roots に `.agents/skills` が出て、Available skills に同じ 20 個
- root `README.md` の 4 つの検証 command: すべて通った
- 相対 link の壊れ: 移す前からあった `entity_modeling/core.md` の `./naming/core.md`（2 件。正しくは `../naming/core.md`）を見つけ、別の commit で直して 0 件にした。検査の script が拾う `contract-preservation.md` の `./function-migration-ledger.md` は、HTML comment の中の記入例で、壊れた link ではない
- 移植元を特定する語: 差分に 0 件

移動の途中で、検査 script が本文に求める相対 link を文字列で持っていたため、群をまたぐ link 7 箇所の検査が外れた。置き場から計算する形（`relativeLink`）に直した。

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし（論点8）
