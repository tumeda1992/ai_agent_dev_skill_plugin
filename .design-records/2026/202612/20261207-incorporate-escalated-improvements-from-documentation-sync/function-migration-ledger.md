# 移行の対応表

移行前の基準: `65fd82e` の `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/`（`SKILL.md` の「Maintenance policies」節と「Plugin version」節、`maintenance_policies/migration.md`）と、`.agents/skills/tumeda-dev-plugin-context.md` の `### version bump`。

移行先:

- `plugins/tumeda-dev/skills/plugin-maintenance/import-into-plugin/SKILL.md`（以下 新skill）
- `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md`（以下 内部指示）

確認の方法: 移行元の空でない行が、移行先に同じ文字列であるかを、行ごとに機械的に照合した（下の「照合の結果」）。

## `maintenance_policies/migration.md`

| ID | 意味単位 | 分類 | 移行先 | 合意 |
| --- | --- | --- | --- | --- |
| M-01 | 題（`# Migration / 追随ポリシー`） | ADAPT（skill の題として、兄弟の skill と同じく skill 名を英語にした `# Import into plugin` へ。「Migration」は function migration と読み違える語として避けた） | 新skill の H1 | 論点3 |
| M-02 | 規約の対象（移植元・利用先と行き来させる時。「特定リポジトリ ⇄ このpluginのskill」の更新すべてに適用） | MOVE | 新skill「役割と適用範囲」 | 論点3 |
| M-03 | function migration の共通規範を先に適用し、この規約は機密性・汎用性・移植方向・移植元固有依存の追加規約だけを定める | ADAPT（link の相対 path を新しい置き場から解ける形へ。「このfile」を「このskill」へ） | 新skill「役割と適用範囲」 | 論点3 |
| M-04 | 固有情報の除去（MUST）、なぜ（3項）、抜くもの（5項）、残すもの（2項） | MOVE | 新skill「リポジトリ固有情報の除去」 | 論点3 |
| M-05 | やり方（総称で書く、仮名に置換、置き換えた例を規則へ当て直す、絶対path・hashの置き換え） | MOVE | 新skill「やり方」 | 論点3 |
| M-06 | 固有factは plugin へ書かず `maintenance-plugin-context` 経由で context instance から解決する | ADAPT（「（このskill本体の役割）」を消す。移した後は「このskill」が新skillを指して誤りになり、同じ文が既に `maintenance-plugin-context` 経由と名指している） | 新skill「やり方」 | 論点3 |
| M-07 | 適用範囲（skill本体、`.design-records/` の成果物と slug、docs）、セルフチェック（commit 前の grep） | MOVE | 新skill | 論点3 |
| M-08 | 移植の進め方（共通規範に従う、追加監査、除去と意味保存が両立しない時の停止） | MOVE | 新skill「移植の進め方」 | 論点3 |
| M-09 | 差分分析を委譲する時の方向の不変条件と再検証 | MOVE | 新skill | 論点3 |
| M-10 | 移植元固有の前提への結合の確認 | MOVE | 新skill | 論点3 |
| M-11 | 両側に同じ標準がある時のドリフト（3つの形）と失敗例 | MOVE | 新skill | 論点3 |
| M-12 | 双方向の同期で逆向きに渡った内容を成長に数えない（見分け方、なぜ、失敗例、判断の問い） | MOVE | 新skill | 論点3 |

## `maintenance-plugin-context/SKILL.md` の「Maintenance policies」節

| ID | 意味単位 | 分類 | 移行先 | 合意 |
| --- | --- | --- | --- | --- |
| P-01 | 保守の規約は `maintenance_policies/` に置く | RETIRE（置き場の directory が無くなる） | なし | 論点3 |
| P-02 | `function_migration_policy.md` を function migration の前に必ず読む | RETIRE（親skillからの指し示しをやめる。入口は task-design の `catalog.md`・`contract-preservation.md`、docs の README にあり、移植の時は M-03 が先に読ませる） | なし | 論点3 |
| P-03 | `migration.md` の役目の要約（移植・追随・逆輸入の追加規約、固有情報を抜く、適用範囲、作業の前に読む） | ADAPT（新skill の description と、root `AGENTS.md` の入口へ） | 新skill の description、root `AGENTS.md` | 論点3 |
| P-04 | 修正提案の引き渡しは `escalate-plugin-skill-fix` が所有し、議論と変更は正本 repository で行う | MOVE | 新skill「受け持たないこと」 | 論点3 |

## `maintenance-plugin-context/SKILL.md` の「Plugin version」節

| ID | 意味単位 | 分類 | 移行先 | 合意 |
| --- | --- | --- | --- | --- |
| V-01 | 見出し「Plugin version」 | ADAPT（節の見出しを内部指示の H1 へ） | 内部指示 | 論点4 |
| V-02 | SemVer の release version だけを使う、禁止する形式 | MOVE | 内部指示 | 論点4 |
| V-03 | MAJOR・MINOR・PATCH の上げ方、`breaking_changes/` の記録（対象、記録しない変更、1件の file、README） | MOVE | 内部指示 | 論点4 |
| V-04 | MINOR と PATCH の境界、一度だけ上げる、cachebuster を使わない | MOVE | 内部指示 | 論点4 |
| V-05 | 宣言値4箇所の確認、ずれた時に install・release しない | MOVE | 内部指示 | 論点4 |
| V-06 | `expectedRelease` を同じ値へ更新し計五箇所を一度に変える、動的に読ませない | MOVE | 内部指示 | 論点4 |
| V-07 | 内部指示を読む条件 | ADD | 内部指示の冒頭と、`SKILL.md` の「依頼の種類で進む先を分ける」 | 論点4 |

## `.agents/skills/tumeda-dev-plugin-context.md` の `### version bump`

| ID | 意味単位 | 分類 | 移行先 | 合意 |
| --- | --- | --- | --- | --- |
| C-01 | SemVer の `MAJOR.MINOR.PATCH` だけを使う | ADAPT（V-02 の写し。内部指示への指し示しに縮める） | 内部指示（V-02）への指し示し | 論点4 |
| C-02 | MINOR と PATCH の境界 | ADAPT（V-04 の写し。同上） | 内部指示（V-04）への指し示し | 論点4 |
| C-03 | 宣言値4箇所と `expectedRelease` の5箇所を一度に変える | ADAPT（V-06 の写し。同上） | 内部指示（V-06）への指し示し | 論点4 |

## 照合の結果

- `migration.md` の空でない行のうち、新skill に同じ文字列が無いのは M-01、M-03、M-06 の 3 行だけで、どれも上の ADAPT の書き換えである
- 「Plugin version」節の空でない行のうち、内部指示に同じ文字列が無いのは V-01 の見出しだけである。内部指示にだけある行は、V-01 の H1 と V-07 の読む条件だけである
- 逆向き: 新skill にだけある内容は、暫定指示の節（他の skill と同じ定型）、「役割と適用範囲」の見出し、「受け持たないこと」（P-04 と、固有factの解決の境目）、description である
