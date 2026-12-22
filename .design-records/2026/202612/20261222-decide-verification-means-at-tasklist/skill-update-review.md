# skill-update-review の結果

## 構造案の採用前（task-design の Step 2）

結果は `task-design-discussion.md` の論点1 の検討記録に保存した。候補なし。

## 編集後（skill-creator による編集の後、完了の前）

対象: `plugins/tumeda-dev/skills/task-design/task-design/`（既存の更新）。議論記録の論点1〜6 の決定を適用した後の実物。

読んだ file: `SKILL.md`、`tasklist-design.md`、`roadmap-design.md`、`wrap-up.md`、`work-handoff-contracts.md`、`codex-design-process.md`、`templates/design.md`。

### 候補なし

- 足した節「確認の担当と手段」（`tasklist-design.md`）は、tasklist を作る工程の一部である。持つ状態は tasklist を作っている途中という同じ状態で、完了条件も tasklist の合意で同じである。独自の状態（例: 戻っている途中）を持たない。定石に当たらない確認を見つけた時は Step 3 へ戻り、戻った後の扱いは本体の Step 3 が持つ
- 自己レビューgateの一項は、既にある gate の確認項目の一つで、新しい工程ではない
- `SKILL.md` の Step 4 は一項を消しただけで、工程を増やしていない。`templates/design.md` は節を消し、受け入れ基準の記入の手引きに文を足しただけである
- 当てた変更 case:
  - 定石を一つ足す（例: 読み取りだけの script で外の状態を確かめる型を足す）。直すのは `tasklist-design.md` の、その型を定める節と、「確認の担当と手段」の定石の一覧だけである。phase の分け方、commit、締めくくりの節は直さない
  - 定石に当たらない確認の扱いを変える（例: design へ戻さず、tasklist の中で決めてよくする）。直すのは「確認の担当と手段」の手順3、自己レビューgateの一項、雛形の受け入れ基準の手引きである。三つとも「確かめ方をどこで決めるか」という同じ判断を、tasklist を作る人と design を書く人へ届ける所であり、関係の無い工程は直さない

返却先: この作業の task-design。候補が無いため、`work_scope.md` で判定するものは無い。
