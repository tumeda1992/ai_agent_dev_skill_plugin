# tumeda-dev plugin context template

<!-- `maintenance-plugin-context` が作成・更新・読み取り範囲を管理する。 -->

## think-through

参照する共通項目: [プロジェクト指示](#プロジェクト指示)

<!-- think-through 固有の補足がある時だけ、この下に記載 -->

## doc-enricher

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[アーキテクチャ文書](#アーキテクチャ文書)

<!-- 置き場所の一覧（形と作り方は `doc-enricher/place-map.md`）、README 編集方針など、doc-enricher 固有制約だけこの下に記載 -->

## task-design

参照する共通項目: [プロジェクト指示](#プロジェクト指示)、[アーキテクチャ文書](#アーキテクチャ文書)、[開発規約](#開発規約)、[テスト方針](#テスト方針)、[全体 test command](#全体-test-command)、[全体 lint command](#全体-lint-command)

<!-- 技術検証 command、成果物配置、技術検証制約、tasklist設計で必要な事項だけこの下に記載 -->

### UI確認環境

<!-- 利用者の動作確認に使う環境と、そこへ載せる方法を書く。
     確認環境へ載せるのに commit・push が要る場合（push で build される環境等）は、その旨と載せ方を書く。
     tasklist-design・tasklist-executor・tasklist-executorを起動する側 は、ここに書かれた commit・push と、作業の外へ残る action を含む phase の最後の commit・push だけを、利用者の動作確認の前に許す -->

### Git / GitHub公開条件

<!-- commit、push、PRをtasklistへ含められる条件、remote、branch規約。公開を常に要求する記述にはしない -->

### Branch / issue 契約

<!-- このrepositoryが採るbranch名の形式を宣言する。原則と推奨形式は
     `docs/development_standards/development_flow/branch_pr_issue.md` が持つ。
     推奨形式は本線 `issue-<番号>`、派生 `issue-<番号>-<説明>`。
     `create_or_get_pr.sh` はこのsectionの宣言を読んで issue 番号と種別を解決する。
     issueを持たないrepositoryは、その旨と代わりの識別子を書く -->

### 作業の外へ残るactionの差し込み

<!-- 対象actionを含むphaseの最後に、既定のcommit・pushへ加えて行うこと、または問うことを記載する。
     対象action種別、差し込む内容、その背景。宣言がなければ何も差し込まれない。
     「actionを定める」形と「問いを定める」形のどちらでもよい。前者はreview時に問わず、後者は問う -->

### 基盤の参考実装

<!-- 基盤（cloud の resource、Terraform の定義、それを本番へ届ける workflow）を建てる・変える時に倣う、
     同じ形の基盤を持つ別の repository を書く。基盤の部分ごとに、参考にする repository と最初に読む場所を書く。
     読み方と、何を論点にするかは `docs/development_standards/infrastructure/reference_implementation.md` が持つ。
     参考にする repository が無ければ「なし」と書く -->

### 新しい物と比べる、既にある物の path

<!-- 案が新しい物を作る・既にある物の使い方を変える時、書き手は、`docs/development_standards/development_flow/comparison_with_existing.md` のカタログに沿って、
     種類ごとにここに書いた既にある物を読んで比べる。種類と比べる物の型はカタログが持ち、この repository での path だけをここに書く。
     path が `/` で終わる時は、その下の file を指す。書く種類が無ければ「なし」と書く -->

| 物の種類（カタログの種類の名前） | 比べる既にある物の path |
| --- | --- |

### ドメイン駆動設計の採用

<!-- この repository が `docs/development_standards/domain_driven_design/` の基本に従うかを書く。
     従うなら、この repository の module・directory と、標準の四つの層（domain、application、interface、infrastructure）の対応を書いた文書の path を書く。
     書かれていなければ、task-design はこの基本を当てない -->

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

<!-- 例: `AGENTS.md`。skill が読むべき instruction file と役割を記載 -->

### アーキテクチャ文書

<!-- 例: `docs/architecture.md`。設計意図・責務境界を知る文書だけ記載 -->

### 開発規約

<!-- 例: `docs/development/formatting.md`。命名、formatting 等の規約を書いた repository の文書の path と、その文書が扱う範囲を記載。規約そのものは repository の文書に置き、ここへ写さない -->

### テスト方針

<!-- 例: `docs/development/testing.md`。test の配置・命名・必須範囲を書いた repository の文書の path と、その文書が扱う範囲を記載。方針そのものは repository の文書に置き、ここへ写さない。実行 command は書かない -->

### 全体 test command

<!-- 例: package test suite を実行する command と前提条件を記載 -->

### 全体 lint command

<!-- 例: repository 全体の lint / format check command と前提条件を記載 -->
