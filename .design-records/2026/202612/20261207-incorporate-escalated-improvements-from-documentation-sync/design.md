# Design: documentation_standards の追随で控えた plugin の改善3件を取り込む

## 元の依頼内容

documentation_standards の追随の作業（`.design-records/2026/202611/20261125-sync-documentation-standards-upstream-growth/`）で、`escalate-plugin-skill-fix` の既定に従い保留メモに控え、階層化の作業（`.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/`）の後に引き渡すと決めた提案である。各メモの「提案」を原文のまま写す。

> 提案: `task-design` が新しい作業で `prepare-design-record` に branch の作成を渡す（`branch_from_basename=true`）前に、基点となる既定 branch が remote の最新と揃っているかを確かめる。実行環境から remote を取得できない時は、利用者に取得を頼み、揃ってから branch を作る。

（保留メモ 001）

> 提案: `plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md` を、`maintenance-plugin-context` から独立した skill にする。

（保留メモ 002）

> 提案: `plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md` の「Plugin version」節を、同じ skill の内部指示（version を変更・検証する時に読む file）へ分ける。

（保留メモ 003）

引き渡しの時点の利用者の原文:

> ok

（前の作業の締めくくりの提案8「保留メモの引き渡しを階層化の作業の後にまとめて行う」への返事）

> マージした。pluginはこの環境ではmarketplaceに入れていない

（階層化の作業の PR #46 の merge の報告）

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 3件を一つの作業として受ける | 論点1の決定。前例は、同じ元作業から引き渡された複数の改善を一つの作業で受けている（`.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/` 等） |
| 各提案の具体例と根拠は、メモを書いた時点のものである。今の main（`65fd82e`、階層化の後）で読み替える。3件とも今も当てはまる（`prepare-design-record` は基点を caller に任せたまま、`migration.md` と「Plugin version」節は元の skill にある。path だけが `skills/plugin-maintenance/` の下へ変わった） | `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/pending-escalations.md` の「現在の提案を引き渡す」（固定本文をそのまま現行事実として送らず、後発情報と現物から整える） |
| plugin の中の作業なので、移植・利用先固有情報の除去は要らない | `escalate-plugin-skill-fix/SKILL.md` の「plugin repositoryだった場合」 |

---

## TL;DR

documentation_standards の追随の作業で見つけ、階層化の後に回した plugin の改善3件を取り込む。作業 branch を古い既定 branch から作って取り込み直す往復をなくし、移植・追随の規約を、それを使う作業で読まれる独立した skill にし、`maintenance-plugin-context` の配布 version の規約を、version を変える時だけ読む内部指示へ分ける。終了時には、新しい作業の branch が remote の最新から作られ、移植・追随の規約と version の規約が、それぞれを使う場面でだけ読まれる。

---

## 完成後の姿

### skillの役割と方針

#### import-into-plugin

`import-into-plugin` は、他の repository（移植元・利用先）の内容をこの plugin へ取り込む時に、公開する plugin へ非公開の repository の固有情報を持ち込まず、取り込む内容の判断の力を薄めずに書けるようにする。

##### 固有情報を抜き、汎用知識だけを書く

plugin は公開して配り、取り込み元は非公開のことがある。固有情報（社名、repository 名、絶対 path、固有の model 名、commit hash 等）を抜き、どの repository でも成り立つ原則・手順・失敗例だけを書く。除去と意味の保存が両立しない時は、取り込みを止める。規約の本文は移行前の `migration.md` のまま保存する（下の「移行で変えない振る舞いと、意図して変える差分」）。

##### 受け持つ範囲と、隣の skill との境目

新規移植、移植元の成長への追随、利用先での改善の逆輸入、引き渡された修正提案からの固有情報の除去を受け持つ。plugin の中だけで閉じる移行（意味の全量保存）は `function_migration_policy.md` が、提案を plugin へ引き渡す経路は `escalate-plugin-skill-fix` が、repository の固有 fact の解決は `maintenance-plugin-context` が持つ。`escalate-plugin-skill-fix` は除去の規約を持たず、この skill を正本として指す。

この skill を `maintenance-plugin-context` から分けたのは、移植・追随の規約が、`maintenance-plugin-context` の三つの工程（context、暫定指示、version）と判断・状態・完了条件を共有せず、root `AGENTS.md` と `escalate-plugin-skill-fix` が親を通さずに読んでいたためである。移植の作業に入った時に読ませる起動条件を、無関係な親の description へ混ぜずに持てる（論点3）。

### 作業の流れと担当

新しい作業で、設計の記録と同じ名前の branch を作る時の流れ（論点2）。

**担当と、受け持つこと:**

| 担当 | 判断・更新するもの | 行わないこと | 正とする記録 |
| --- | --- | --- | --- |
| 呼出し元（`task-design`、調査の設計等） | どの branch を基点にするかを決め、その branch に切り替えてから `prepare-design-record` を `branch_from_basename=true` で呼ぶ。止まった結果を受けたら、理由を利用者へ伝える | 基点が remote と揃っているかの確かめ | 呼出し元の作業の記録 |
| `prepare-design-record` | branch を作る前に、現在の branch を remote から取得し、remote と揃っているかを確かめる。揃っていなければ branch を作らずに止まる | どの branch を基点にするかの判断。local の branch を remote へ揃える操作（pull、reset 等） | 返す結果（作った directory の path、または止まった理由） |

**守る順序と引き継ぎ:**

1. 呼出し元が基点の branch に切り替え、`prepare-design-record` を `branch_from_basename=true` で呼ぶ。
2. `prepare-design-record` が basename を決めた後、branch を作る前に、`origin` が設定されているか、remote に同じ名前の branch があるかを確かめ、`git fetch origin <現在の branch>` を実行する。
3. `git rev-list --count HEAD..origin/<現在の branch>` が 0 なら揃っている。branch を作り、手順を続ける。
4. 1 以上なら、remote にだけある commit がある（基点が古い）。branch も directory も作らずに止まり、remote より古いことと、remote にだけある commit の数を呼出し元へ返す。
5. 呼出し元は、利用者へ理由を伝える。利用者（または利用者の合意を得た呼出し元）が基点を remote へ揃えた後、呼出し元が `prepare-design-record` を呼び直す。

**失敗・取消・再開:**

- remote から取得できない（remote に繋がらない、実行環境に止められた等）: `prepare-design-record` は branch も directory も作らずに止まり、取得できなかったことを呼出し元へ返す。呼出し元は利用者に取得を頼む。実行環境に止められた時の扱いは [`blocked_commands.md`](../../../../plugins/tumeda-dev/docs/agent_execution_standards/blocked_commands.md) に従う。取得できた後、呼出し元が呼び直す
- remote に同じ名前の branch が無い、または `origin` が設定されていない: 比べる先が無い。確かめを飛ばして branch を作り、確かめられなかったことを返す結果に添える。呼出し元は、添え書きを利用者へ伝える。「取得できない」と見分けるため、fetch の前に `git remote get-url origin` と `git ls-remote --exit-code --heads origin <現在の branch>`（終了 code 2 は同じ名前の branch が無い）で確かめる（締めくくりの文書レビューで、fetch の失敗だけでは二つを見分けられないと分かり、足した）
- 呼び直しても同じ basename になる。止まった時は directory を作っていないため、同名 path による停止は起きない

この確かめは、remote にだけある commit があるかだけを見る。local にだけある commit（remote より進んでいる）は止める理由にしない。基点の branch に、まだ push していない commit を積んで作業を始めることは、呼出し元の判断である。

### 文書以外に作るfileの中身

**対象と読者:**

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/plugin-maintenance/import-into-plugin/SKILL.md`（新規） | 他の repository から plugin へ取り込む作業の agent | 固有情報を抜いて取り込み、差分の帰属方向を誤らない |
| `plugins/tumeda-dev/skills/plugin-maintenance/import-into-plugin/agents/openai.yaml`（新規） | Codex | skill の表示名と既定の prompt を出す |
| `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md`（新規） | version を変える・検証する agent | 桁の上げ方、`breaking_changes/` の記録、5箇所の更新を一度に行う |
| `maintenance-plugin-context/SKILL.md` | context・暫定指示・version の依頼を受ける agent | 依頼の種類ごとに進む先（instance の解決、`temporary-overrides.md`、`plugin-version.md`）を選ぶ |
| `prepare-design-record/SKILL.md` | 設計の記録と branch を用意する agent | branch を作る前に基点が remote より古くないかを確かめ、古ければ止まる |
| `task-design/SKILL.md` | task-design を進める agent | `prepare-design-record` が止まった理由に、基点の古さと取得の失敗があると分かる |

**完成後の内容と構造:**

```text
import-into-plugin/SKILL.md
  frontmatter: name、description（取り込む時に使う。対象と、使わない場面）
  # Import into plugin
  ## 作業限定の暫定指示を取得する          他の skill と同じ定型（consumer `import-into-plugin`）
  ## 役割と適用範囲                      対象と、function migration の共通規範との関係
  ## 受け持たないこと                     escalate-plugin-skill-fix、maintenance-plugin-context との境目
  ## リポジトリ固有情報の除去（移植・追随時 MUST）   移行前のまま
  ## 移植の進め方（プロセス MUST）              移行前のまま

maintenance-plugin-context/
  SKILL.md        「安定factと暫定指示の依頼を分ける」を「依頼の種類で進む先を分ける」にし、version の依頼を plugin-version.md へ振り分ける一文を足す。「Maintenance policies」「Plugin version」の二節を消す
  plugin-version.md   # Plugin version。冒頭に読む条件。本文は移行前の節のまま
  maintenance_policies/   消す

prepare-design-record/SKILL.md
  手順3      作る前に「基点がremoteと揃っているかを確かめる」を行う一文を足す
  ## 基点がremoteと揃っているかを確かめる     fetch、rev-list での比べ方、止まる三つの場合、確かめを飛ばす場合、失敗例と判断の問い（上の「作業の流れと担当」の具体化）
```

**参照を直す先:**

- root `AGENTS.md` の「repository の構成」: 移植の時は `import-into-plugin` skill を使う
- `escalate-plugin-skill-fix/SKILL.md` の 3 箇所: 除去の規約の正本を `import-into-plugin` に
- `prepare-design-record/breaking_changes/README.md`、`task-design/templates/breaking_changes/README.md`、`facilitate-discussion/round-trip.md`: 「Plugin version」節を `plugin-version.md` に
- `.agents/skills/tumeda-dev-plugin-context.md`: 置き場所の一覧と開発規約の path、root `docs/maintenance_policies` の行を消す、`### version bump` を `plugin-version.md` への指し示しに縮める
- `.agents/skills/import-into-plugin` の symlink を足し、root `docs/maintenance_policies` の symlink を消す
- `plugins/tumeda-dev/skills/README.md`: `plugin-maintenance/` に `import-into-plugin` を足す
- 検査 script: 移した文の path、新しい skill の暫定指示の節、基点の確かめの文、旧い置き場が無いこと。配布 version を 10.4.0 に

**配置・形式:**

- `import-into-plugin` は `skills/plugin-maintenance/` に置く。`escalate-plugin-skill-fix` が引き渡す提案から固有情報を除く規約を持ち、保守の規約を変える時に一緒に直す組のため（`skill_placement.md` の「群は依存の組にする」）。Claude Code の manifest は群を並べているため直さない
- `plugin-version.md` は、兄弟の `temporary-overrides.md` と同じく、管理する対象を名指す名前にする

### 移行で変えない振る舞いと、意図して変える差分

**移行前の基準と、照合の記録:**

| 項目 | 内容 |
| --- | --- |
| 移行前の基準 | `65fd82e` の `skills/plugin-maintenance/maintenance-plugin-context/` 全体 |
| 対象範囲 | `maintenance_policies/migration.md` の新しい skill への移動（論点3）と、`SKILL.md` の「Plugin version」節の内部指示への移動（論点4） |
| 移行の対応表 | [function-migration-ledger.md](./function-migration-ledger.md) |
| 移行手順を定める文書 | [`function_migration_policy.md`](../../../../plugins/tumeda-dev/docs/common_standard/function_migration_policy.md) |

**変わるものと、保存されるもの:** 次に書く変化だけが変わる。対象範囲の中のその他の全ての意味単位は、置き場所が変わっても、意味、条件、順序、強さ、判断の力を保存する。

**完成後に変わること:**

| 完成後に変わる意味 | 移行前との違い | 詳細を書いたsection | 根拠 |
| --- | --- | --- | --- |
| 移植・追随の規約を、独立した skill `import-into-plugin` として起動できる | 移行前は `maintenance-plugin-context` の中の file で、root `AGENTS.md` と `escalate-plugin-skill-fix` が path で直接読んでいた | [skillの役割と方針](#skillの役割と方針) | 対応表 M-01〜M-12、P-03、P-04、論点3 |
| `maintenance-plugin-context` から、保守の規約の置き場と `function_migration_policy.md` への指し示しが無くなる | 移行前は「Maintenance policies」節が二つを指していた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) | 対応表 P-01、P-02、論点3 |
| 配布 version の規約は、version を変える・検証する・破壊的変更の記録を決める時だけ読まれる | 移行前は `SKILL.md` の節で、context を解決するたびに読み込まれていた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) | 対応表 V-01、V-07、論点4 |
| task-design が読む context の `### version bump` は、規約の写しではなく `plugin-version.md` への指し示しになる | 移行前は規約の一部の写しで、`breaking_changes/` の記録等が抜けていた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) | 対応表 C-01〜C-03、論点4 |

---

## 要件（Requirements）

### MUST（必達）

- 新しい作業の branch が、remote の最新と揃った基点から作られる。remote を取得できない時は、揃わないまま branch を作らない
- 移植・追随の規約と「Plugin version」節の意味（判断、手順、条件、例、失敗例、判断の問い）を全て保存する。変えるのは置き場所と、置き場所を指す path・読む条件だけ
- 新しい skill が Claude Code と Codex から見える
- 配布 version を 10.4.0 にする（新しい skill を呼べるようになるため MINOR）
- `migration.md` と「Plugin version」節を指す参照が、移した後の置き場から解ける

### SHOULD（できれば）

- なし

### MAY（あれば嬉しい）

- なし

### 非目標

- 移植・追随の規約と version の規約の中身を変えること。置き場所を変える作業であり、中身を直す提案は別に扱う

### 受け入れ基準

- root `README.md` の 4 つの検証 command が通る
- `claude --plugin-dir plugins/tumeda-dev plugin details tumeda-dev` に、新しい skill を含む全 skill が出る
- 移行の対応表で、移行元の全ての意味単位が移行先へ対応する
- 相対 link の壊れが 0 件

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| サンドボックスが `plugins/tumeda-dev/skills/` への Bash の書き込みを禁じる | file の作成と編集は Edit・Write で行う。directory の削除（空になる `maintenance_policies/`）や symlink の操作が要る時は、利用者のターミナルで行う |
| 移した規約の判断の力が、要約や言い換えで落ちる | 移行の対応表を作り、移行元から移行先への照合と逆向きの照合を行う |

---

## テスト方針

- assistant が、validator と root `README.md` の検証 command を実行する
- assistant が、`claude --plugin-dir` で新しい skill が見えることを確かめる。Codex は作業用の `CODEX_HOME` へ install して確かめる
- 利用者: 締めくくりで公開する PR の差分を読んで確かめる

---

## （付録）前提とする既存仕様

- `prepare-design-record/SKILL.md` の手順3: `branch_from_basename=true` の場合だけ、現在の HEAD から branch を作る。基点となる branch が意図どおりかは caller が保証する
- `task-design/SKILL.md` の PrepareStep 2: 新しい作業では `prepare-design-record` に `branch_from_basename` をそのまま渡す。基点を確かめる手順は無い
- `escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」: 利用先から plugin repository へ移った後、作業 branch を作る前に既定 branch を remote の最新へ揃える
- `maintenance-plugin-context/SKILL.md`: repository context、作業限定の暫定指示、配布 version 規約を管理する。「Maintenance policies」節が `function_migration_policy.md` と `maintenance_policies/migration.md` を指し、「Plugin version」節が SemVer の使い方、`breaking_changes/` の記録、宣言値4箇所と `expectedRelease` を持つ
- `migration.md` を読む入口: root `AGENTS.md` の「repository の構成」、`escalate-plugin-skill-fix/SKILL.md`（固有情報の除去の正本として）、`.agents/skills/tumeda-dev-plugin-context.md`（置き場所の一覧、開発規約）。root `docs/maintenance_policies` は `maintenance_policies/` への symlink
- skill の置き方: `plugins/tumeda-dev/docs/agent_execution_standards/skill_placement.md`。群は依存の組、または契約を変える時に一緒に直す組にする

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `prepare-design-record/SKILL.md`、`task-design/SKILL.md` | 手順3の前の基点の確かめ（新しい節）と、止まる理由の一覧 | 検査 script が新しい文を確かめ、通った | [作業の流れと担当](#作業の流れと担当) |
| `import-into-plugin/`（新規）、`maintenance-plugin-context/SKILL.md`、`maintenance_policies/`（利用者が `git rm`）、root `docs/maintenance_policies`、`.agents/skills/import-into-plugin`、root `AGENTS.md`、`escalate-plugin-skill-fix/SKILL.md`、`skills/README.md`、context | 移植・追随の規約を新しい skill へ移し、参照を直した | 対応表の照合で、移行元の行が全て移行先にある（ADAPT の 2 行を除く）。Claude Code で Skills (22)、Codex の install の写しに `SKILL.md` 22 個、`codex debug prompt-input` の Available skills に `tumeda-dev:` が 21 個（`import-into-plugin` を含む。無いのは facilitate-discussion だけ）。repository で実行した `codex debug prompt-input` も同じ | [skillの役割と方針](#skillの役割と方針)、[文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `maintenance-plugin-context/plugin-version.md`（新規）、同 `SKILL.md`、`breaking_changes/` の README 二つ、`round-trip.md`、context の `### version bump` | 配布 version の規約を内部指示へ移し、参照と写しを直した | 対応表の照合で、移行元の行が全て移行先にある（見出しを除く） | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| 検査 script、manifest 4 箇所 | 移した文の path、新しい skill、基点の確かめ、旧い置き場が無いこと。version 10.4.0 | root `README.md` の 4 つの検証 command が通った。相対 link の壊れ 0 件（検査が拾う `contract-preservation.md` の 1 件は HTML comment の中の記入例） | [要件（Requirements）](#要件requirements) |

### 設計中に反映する、他の判断を待っている変更

| 対象 | 待つ理由 | 依存する判断 | 参照するdesign section |
| --- | --- | --- | --- |
| なし | | | |

### tasklist・roadmapに載せて実行する変更

なし（論点5）
