# tumeda-dev plugin context template

<!-- `maintenance-plugin-context` が作成・更新・読み取り範囲を管理する。 -->

## think-through

参照する共通項目: [プロジェクト指示](#プロジェクト指示)

<!-- think-through 固有の補足がある時だけ、この下に記載 -->

## doc-enricher

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[アーキテクチャ文書](#アーキテクチャ文書)

<!-- 置き場所の一覧（形と作り方は `doc-enricher/place-map.md`）、README 編集方針など、doc-enricher 固有制約だけこの下に記載 -->

### 置き場所の一覧

| 置き場所 | 約束する範囲 | 読まれる時 |
| --- | --- | --- |
| `AGENTS.md`（root。`CLAUDE.md` は同fileへのsymlink） | repository全体の作業の決まり（常用plugin、口調、毎ターン適用する思考の作法、repository運用） | すべての作業の開始時に必ず読まれる |
| root `README.md` | pluginの運用契約と、変更時の検証と前提 | 検証の規約を確かめる時に、この文脈の「テスト方針」から辿る |
| `plugins/tumeda-dev/docs/README.md` | docsの群への入口と、群の置き方 | docsへ規範を置く・探す時に、この文脈の「アーキテクチャ文書」から辿る |
| `plugins/tumeda-dev/docs/think_standards/` | 議論・思考プロセスの作法。READMEが場面ごとのfileの引き方を持つ | `think-through` から、該当する場面のfileを読む |
| `plugins/tumeda-dev/docs/documentation_standards/` | docsの書き方・構造化 | skill本体やdocsを書く時、`document-review` の観点として読む |
| `plugins/tumeda-dev/docs/development_standards/` | 開発にまつわる標準（命名、エンティティ設計、開発の進め方、基盤） | 名前を付ける・設計する・開発の進め方を決める時に、群のREADMEから辿る |
| `plugins/tumeda-dev/docs/common_standard/function_migration_policy.md` | 機能・仕様の移行で意味を全量保存する、複数の群に効く規範 | file分割、owner変更、skill間・plugin間移植の時 |
| `plugins/tumeda-dev/docs/common_standard/content_placement_policy.md` | 名前の付いたもの（file、module、skill、文書の見出し）へ中身を足す時と、中身の置き場を選ぶ時に、足す中身が置き場の範囲に入るかを確かめる、複数の群に効く規範 | 既存の文書・module・skillへ中身を足す時、置き場所を選ぶ時（`doc-enricher`の手順6を含む） |
| `plugins/tumeda-dev/docs/agent_execution_standards/` | AI agentに特有の詰まり方への対処 | 実行許可でcommandを止められた時、クラウド環境への接続が失われた時 |
| `plugins/tumeda-dev/skills/plugin-maintenance/import-into-plugin/SKILL.md` | 他repositoryとの移植・追随・逆輸入の規約 | 他repositoryから移植してpluginを育てる時に、`import-into-plugin` skillとして起動する（`AGENTS.md` も指す） |
| 各skill directoryの `SKILL.md` | そのskillの実行手順とownership | そのskillを起動した時 |
| 各skill directoryの内部指示（`SKILL.md` から辿る `*.md`） | `SKILL.md` がそのfileへ割り当てた工程 | `SKILL.md` の実行経路がそのfileを読むよう指示した時 |
| 各skill directoryの `templates/` | そのskillが成果物を書く時の形。索引のREADMEがあれば、そこに選び方がある | そのskillの手順が雛形として読ませる時 |
| `plugins/tumeda-dev/skills/README.md` | 人間がskill群の全体像を俯瞰する目次 | 人間が全体を見渡す時。AIの作業手順からは読まれない |
| `plugins/tumeda-dev/model-profiles.md` | hostごとのmodel差を吸収する能力profile | skillが推論強度やmodelを選ぶ時に、そのskillの `SKILL.md` から辿る |
| `scripts/verification/validate-plugin.mjs` | plugin manifestの整合と、skill・docsの契約文のassertion | 検証の実行時。skillやdocsを変える時にassertionを足す・追随させる |
| `.design-records/<年>/<年月>/<作業>/` | その作業の設計・議論・経緯 | その作業を再開する時。議論で前例を探す時に決定の節を読む |
| codeのcomment | その一箇所 | その行を読む時 |

## task-design

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[アーキテクチャ文書](#アーキテクチャ文書)、[開発規約](#開発規約)、[テスト方針](#テスト方針)、[全体 test command](#全体-test-command)、[全体 lint command](#全体-lint-command)

### version bump

- 配布versionの規約は、`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md` が持つ。version bumpの前に読む。

### UI確認環境

<!-- 利用者の動作確認に使う環境と、そこへ載せる方法を書く。
     確認環境へ載せるのに commit・push が要る場合（push で build される環境等）は、その旨と載せ方を書く。
     tasklist-design・tasklist-executor・tasklist-executorを起動する側 は、ここに書かれた commit・push と、作業の外へ残る action を含む phase の最後の commit・push だけを、利用者の動作確認の前に許す -->

- なし。このrepositoryはskill・docsのMarkdownとmanifestのJSONだけを持ち、起動するappを持たない。`visual-inspector` を使う対象がない。

### Git / GitHub公開条件

- remote: `origin` は `ssh://git@github.com/tumeda1992/ai_agent_dev_skill_plugin.git`。
- default branch: `main`。default branchの上で直接commitしない。作業はbranchで行う。
- PR作成script: `scripts/for_local/github/create_or_get_pr.sh`。同じhead branchのopen PRがあれば新規作成せずそのURLを返す。
  - pluginの直下の共用配置 `scripts/github/create_or_get_pr.sh` とはpathが異なる。このrepositoryで作業する時はrepository側の `scripts/for_local/github/` を使う。
  - この参照はplugin内のpathを指すsymlinkである。skill群やscriptを再配置した時は張り替えが要る。`scripts/for_local/` は`.gitignore`の対象のため、壊れてもgit差分にもCIにも現れない。

### Branch / issue 契約

<!-- このrepositoryが採るbranch名の形式を宣言する。原則と推奨形式は
     `docs/development_standards/development_flow/branch_pr_issue.md` が持つ。
     推奨形式は本線 `issue-<番号>`、派生 `issue-<番号>-<説明>`。
     `create_or_get_pr.sh` はこのsectionの宣言を読んで issue 番号と種別を解決する。
     issueを持たないrepositoryは、その旨と代わりの識別子を書く -->

- なし。利用先repositoryからの提案が起点になるため、issue番号のような安定した識別子を持たない。
- branch名は設計の記録のdirectoryのbasename（`YYYYMMDD-slug`）に揃える。`task-design` を `branch_from_basename=true` で起動し、`prepare-design-record` がbranchを作る。branch一覧が日付順に並び、branch名から設計の記録を一意に引ける。

### 作業の外へ残るactionの差し込み

<!-- 対象actionを含むphaseの最後に、既定のcommit・pushへ加えて行うこと、または問うことを記載する。
     対象action種別、差し込む内容、その背景。宣言がなければ何も差し込まれない。
     「actionを定める」形と「問いを定める」形のどちらでもよい。前者はreview時に問わず、後者は問う -->

### 基盤の参考実装

<!-- 基盤（cloud の resource、Terraform の定義、それを本番へ届ける workflow）を建てる・変える時に倣う、
     同じ形の基盤を持つ別の repository を書く。基盤の部分ごとに、参考にする repository と最初に読む場所を書く。
     読み方と、何を論点にするかは `docs/development_standards/infrastructure/reference_implementation.md` が持つ。
     参考にする repository が無ければ「なし」と書く -->

- なし。このrepositoryは基盤を持たない。

### 新しい物と比べる、既にある物の path

<!-- 案が新しい物を作る・既にある物の使い方を変える時、書き手は、`docs/development_standards/development_flow/comparison_with_existing.md` のカタログに沿って、
     種類ごとにここに書いた既にある物を読んで比べる。種類と比べる物の型はカタログが持ち、この repository での path だけをここに書く。
     path が `/` で終わる時は、その下の file を指す。書く種類が無ければ「なし」と書く -->

| 物の種類（カタログの種類の名前） | 比べる既にある物の path |
| --- | --- |
| 既にある置き場（file・module・skill・文書） | `plugins/tumeda-dev/skills/README.md`（skillの並びと入口の説明）、`plugins/tumeda-dev/docs/README.md`（標準の群の並びと入口の説明）と、そこから辿る群ごとの`README.md` |

- table、既にある列、module、API の endpoint、処理の流れ: なし。このrepositoryはapplicationのcodeを持たない。

### ドメイン駆動設計の採用

<!-- この repository が `docs/development_standards/domain_driven_design/` の基本に従うかを書く。
     従うなら、この repository の module・directory と、標準の四つの層（domain、application、interface、infrastructure）の対応を書いた文書の path を書く。
     書かれていなければ、task-design はこの基本を当てない -->

- なし。このrepositoryはapplicationのcodeを持たない。

## advance-roadmap

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[アーキテクチャ文書](#アーキテクチャ文書)、[開発規約](#開発規約)、[テスト方針](#テスト方針)

<!-- roadmapの子phaseのbinding・status伝播に必要な制約だけこの下に記載 -->

## visual-inspector

参照する共通項目: [プロジェクト指示](#プロジェクト指示)

### アプリ接続

<!-- アプリURL、認証の取得・利用方針だけを記載。認証情報そのものは書かない -->

### 検査環境

<!-- script/screenshot/resultの作業directoryと命名規則を必ず記載。browser設定、helper、依存install手順、実行command、result templateは存在する時だけ記載 -->

### 作業の外へ残る書き込み

<!-- 撮影で押すと、作業を破棄しても残る所（本番のdataを持つDB、外部service等）へ書き込む操作と、その操作がappから出す要求（APIのpath等）を記載。その事実を書いたrepositoryの文書があれば、そのpathも記載。書き込む先が検査用のDBだけなら「なし」と記載 -->

## tasklist-executor

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[アーキテクチャ文書](#アーキテクチャ文書)、[開発規約](#開発規約)、[テスト方針](#テスト方針)、[全体 test command](#全体-test-command)、[全体 lint command](#全体-lint-command)

<!-- tasklist 実行範囲、結果記録方法、ユーザー確認前の制約だけこの下に記載 -->

## test-runner

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[テスト方針](#テスト方針)、[全体 test command](#全体-test-command)

<!-- 追加 test command、実行制約、結果 report 形式だけこの下に記載 -->

## 共通

### プロジェクト指示

- `AGENTS.md`（root。`CLAUDE.md` は同fileへのsymlink）: 常用plugin、口調、毎ターン適用する思考の作法、repository運用。
- repository内のdocument本文は、file種別や配置場所にかかわらず日本語で記述する。code、command、path、識別子、規定された出力形式、固有名詞は原文を維持する。

### アーキテクチャ文書

- `plugins/tumeda-dev/docs/README.md`: docs体系の入口。
- `plugins/tumeda-dev/docs/documentation_standards/`: documentの書き方の標準。`core_readers.md`、`information_structuring/`、`how_to_write_workflow.md`、`modify_description_policy.md`等。skill本体やdocsを書く時の規範。
- `plugins/tumeda-dev/docs/think_standards/`: 思考・議論の作法。`think-through` skillが参照する正本。
- `plugins/tumeda-dev/docs/development_standards/`: 命名、entity modeling等のrepository非依存な設計標準。
- skill本体（`plugins/tumeda-dev/skills/<群>/<name>/SKILL.md`。群に入らないskillは`plugins/tumeda-dev/skills/<name>/SKILL.md`）とdocsの責務境界: skillは実行手順とownership、docsは種別横断の規範を持つ。

### 開発規約

- `plugins/tumeda-dev/skills/plugin-maintenance/import-into-plugin/SKILL.md`: 他repositoryとの移植・追随・逆輸入の規約（`import-into-plugin` skill）。参照元repository固有情報を抜き、汎用知識だけをpluginへ記載する。
- `plugins/tumeda-dev/docs/common_standard/function_migration_policy.md`: 配置やownerを変えても挙動と意味を全量維持するfunction migrationの共通規範。
- `plugins/tumeda-dev/docs/common_standard/content_placement_policy.md`: 名前の付いたものへ中身を足す時と中身の置き場を選ぶ時に、足す中身が置き場の範囲に入るかを確かめる共通規範。

### テスト方針

- 自動test frameworkを持たない。`package.json` は存在しない。
- 検証の規約は root `README.md` の「変更時の検証と前提」が正本である。`scripts/verification/validate-plugin.mjs` はplugin manifestの整合に加え、assertionでskillとdocsの内容を検査する。skillまたはdocsを追加・変更したら、対応するassertionを同じ変更で足す。

### 全体 test command

- `node scripts/verification/validate-plugin.mjs`
  - repository rootで実行する。成功時は `plugin validation passed` を出力する。
  - version宣言値4箇所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root `.claude-plugin/marketplace.json` の `version` と `plugins[].version`）が一致し、かつ同fileの `expectedRelease` と等しいことを検査する。
  - assertionでskillとdocsに契約の文が残っていること、撤去した文が戻っていないことを検査する。
- `node scripts/verification/test-task-design-handoff.mjs`
  - repository rootで実行する。成功時は `task-design handoff tests passed` を出力する。
- `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`
  - repository rootで実行する。Node標準のtest runnerで、`facilitate-discussion` の読取helperを自己testする。
- `node --test plugins/tumeda-dev/skills/task-design/task-design/scripts/validate-wrap-up-review.test.mjs`
  - repository rootで実行する。Node標準のtest runnerで、締めくくりの表と議論の記録の応答を照らす `validate-wrap-up-review.mjs` を自己testする。成功時は全testが `pass` になる。
- `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.test.mjs`
  - repository rootで実行する。Node標準のtest runnerで、前の決定を引く `search-past-decisions.mjs` を自己testする。成功時は全testが `pass` になる。
- `node --test scripts/verification/test-cloud-environment-recovery.mjs`
  - 環境外の監視・待機通知・復帰probeを、状態APIのmockと一時Git repositoryで検証する。実環境の停止は行わない。

### 全体 lint command

- なし。linterを持たない。
