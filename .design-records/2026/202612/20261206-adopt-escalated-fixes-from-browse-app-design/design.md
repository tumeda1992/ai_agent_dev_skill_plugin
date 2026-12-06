# Design: 閲覧 app の設計と実行の中で見つかった 4 件の改善を取り込む

## 元の依頼内容

利用先repositoryの一つの作業（閲覧用の web app を設計して作った作業）の中で、assistant が plugin の改善の候補を挙げ、既定の保留にしていた。元の作業が完了し、利用者は「全部ok」と答え、UI の設計の skill の作成（二件）と小さな直し（四件）の二つの作業に分けて引き渡すことに合意した（2026-12-06、chat）。この設計の記録は小さな直しの 4 件を扱う。4 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。提案の中身は assistant が書いたもので、この design で一件ずつ合意を取る。

## 前提と根拠

| 前提 | 根拠 |
| --- | --- |
| 4 件を一つの設計の記録・一つの PR で取り込む | 利用者の「全部ok」（assistant の問い「UI の skill の作成（二件）と小さな直し（四件）の二つの作業に分けて始めてよいか」への応答） |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で main へ取り込み、利用者の環境の plugin を更新するまでを指す | `escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 各件の置き場と文面は利用者と決める。置き場が規範から一つに決まる件は、置き場と文面を一緒に示す | 前の同じ種類の作業の進め方（`.design-records/2026/202612/20261205-adopt-escalated-fixes-from-plan-execution/` の議論で、4 件の置き場と文面を一度に示し「ok」で合意した） |

## TL;DR

閲覧 app を設計して作った作業で、assistant は、時期を述べる句を即時の引き渡しと読み、作るものを変えうる確かめを効率を理由に実行の段へ回し、DB の index の要否を EXPLAIN で確かめずに見込み、参考実装の設定を理由を確かめずに変えた。どれも既にある規則や標準の近くで起き、読み違えの形か、確かめる手順が無かった。この作業では、4 件それぞれを、誤りが起きる時に読まれる場所に失敗の形・例・手順として足し、一つの release（10.2.3）にする。

## 完成後の姿

4 件とも取り込み、既にある規則・標準の隣に、読み違えの形・例・確かめる手順を足した。

| 提案 | 変更先 | 足したもの |
| --- | --- | --- |
| 1 | `escalate-plugin-skill-fix/SKILL.md` の「作業先を切り替える前の保留判定」 | 時期を述べる句を即時の指示と読む失敗の形と、引き渡す時点を指示しているかの問い |
| 2 | `task-design/SKILL.md` の 3-5 の「違反シグナル」 | 本番でも使えることを理由に、作るものを変えうる確かめを同じ design の tasklist へ回す形と、段階を分けるとは design を分けることだという説明 |
| 3 | `task-design/SKILL.md` の 3-4 の「違反シグナル」 | 読むだけで安い確かめの例に DB の query の実行計画（EXPLAIN）と、index を見込みで済ませた例 |
| 4 | `docs/development_standards/infrastructure/reference_implementation.md` | 参考実装と違う形にする前に、参考実装の README・comment で理由を確かめる手順と、Basic 認証の `ignore_changes` を外した失敗の例 |

置き場は、誤りが起きた時に読まれていた所の、既にある規則・標準の隣にした。1 は引き渡しを即時にするかを決める時、2 と 3 は設計のうちに不確実性を潰すかを決める時（task-design の 3-4・3-5）、4 は基盤を参考実装に倣って建て、差分を論点にする時に読まれる。どれも規則は既にあり、読み違えの形か確かめる手順が無かったため、規則を重ねず、形と手順と例を足した。

## 要件（Requirements）

### MUST（必達）

- 4 件の一件ずつについて、置き場と文面を利用者と合意する。
- 足した文を `scripts/verification/validate-plugin.mjs` の検査で確かめ、`plugin validation passed` になる。
- 配布 version を上げ、四つの宣言値と `expectedRelease` を揃える。

### 非目標

- UI の設計の skill を作ること。同じ作業から引き渡したが、中身が大きく、別の設計の記録で扱う（利用者の合意: 「全部ok」）。
- 利用先repositoryの記録を直すこと。利用先の記録は利用先の作業が持つ。

### 受け入れ基準

- 4 件それぞれの決定と反映先が、この design と議論の記録から辿れる。
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。

## テスト方針

| 確かめること | 担当 | 手段 |
| --- | --- | --- |
| 足した文が入っている、配布 version が揃っている | assistant | `node scripts/verification/validate-plugin.mjs` |
| 足した文が文書の観点を満たす | assistant | `document-review`（更新時観点） |
| skill の構造が工程を抱え込んでいない | assistant | `skill-update-review`（`escalate-plugin-skill-fix`、`task-design` の編集後） |

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` | 提案1 | `document-review`（更新時観点）、`skill-update-review`（編集後）で候補なし | [完成後の姿](#完成後の姿) |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案2・3 | `document-review`（更新時観点）、`skill-update-review`（編集後）で候補なし | [完成後の姿](#完成後の姿) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/reference_implementation.md` | 提案4 | `document-review`（更新時観点） | [完成後の姿](#完成後の姿) |
| `scripts/verification/validate-plugin.mjs` | 提案1〜4 の足した文の検査、3-4 の検査の文の直し | `plugin validation passed` | [完成後の姿](#完成後の姿) |
| 四つの宣言値と `expectedRelease` | 配布 version を 10.2.2 から 10.2.3 へ上げた（PATCH。既存の skill と docs の内容の追加で、呼び出し方は増えない） | `plugin validation passed` | [要件（Requirements）](#要件requirements) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
