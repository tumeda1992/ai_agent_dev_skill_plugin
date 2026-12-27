# skill-update-review の結果

## 設計時（構造案の採用前、2026-12-27）

- 対象: `plugins/tumeda-dev/skills/task-design/application-ui-design-screens/`（既存 skill の更新）
- 読んだ file: `SKILL.md`、`draw-and-check-mockups.md`（この skill の内部指示の全て）
- 構造案: 2 の改善（利用者が段1 で挙げた場面を、操作の使い道の全てと読まない）を `SKILL.md` に足す。足す位置は、「方針」に節を足す案と、段2・段3 の本文に足す案を、設計の議論で決める

結果: 候補なし。

- `SKILL.md` は、段1〜3・5・6 の対話と、それらに共通する「方針」を持つ。段1〜3・5 は、利用者の言葉で揃えた WHY・WHAT という一つの状態を順に積み、見本を描いて確かめる段4 は既に `draw-and-check-mockups.md` へ分かれている。独立した状態・完了条件・改訂の理由を持つ工程を、`SKILL.md` が抱え込んではいない
- 当てた変更 case: 今回の改善を足すと、直すのは「方針」の一つの節か、段2・段3 の本文だけで、段1・段4〜6 と `draw-and-check-mockups.md` は直さずに済む

1 の改善は、置き場の候補が `docs/` の文書（`docs/think_standards/` 等）であり、skill の `SKILL.md` と内部指示を変えない。置き場が skill の `SKILL.md` か内部指示に決まった時は、その skill について設計時の review をやり直す。

### 1 の置き場が決まった後（2026-12-27）

論点1 で、1 の改善は `task-design` の内部指示二つ（`templates/tasklist.md` の完了後の操作、`wrap-up.md` の公開の段）に一文ずつ足すと決まった。既にある内部指示に一文を足すだけで、内部指示を増やす・移す・分ける決定ではないため、設計時の review は行わない（`skills/task-design/task-design/SKILL.md` の Step 2）。編集後の review は、`task-design` についても行う。


### 2 の置き場が変わった後（2026-12-27）

論点4 を再開し、2 の本体は `docs/think_standards/receiving_feedback.md` の補助に置き、`application-ui-design-screens/SKILL.md` には段2・段3 に補助を指す一文ずつだけを足すと決まった（論点4・論点5）。「方針」に節を足す構造案は採らなかった。足す一文は、既にある段の本文の中で、範囲の外の文書を指すだけで、`SKILL.md` の内部指示を増やす・移す・分けるものではない。設計時の review をやり直さず、編集後の review で扱う。


## 編集後（skill-creator による編集の後、完了の前、2026-12-27）

読んだ範囲:

- 編集の後に読んだもの: 三つの skill の、編集した箇所の前後と、編集した file の見出しの構成（`task-design` の `wrap-up.md` と `templates/tasklist.md`、`escalate-plugin-skill-fix/SKILL.md`、`application-ui-design-screens/SKILL.md`）
- 編集で変えていない範囲: 三つの `SKILL.md` の全文は、この作業で各 skill を起動した時に読み込んだものを使った。`task-design` の他の内部指示（`tasklist-design.md`、`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md`、雛形）、`escalate-plugin-skill-fix` の `pending-escalations.md` と `integrate-plugin-changes.md`、`application-ui-design-screens` の `draw-and-check-mockups.md` は、編集しておらず読み直していない。`task-design` は、直前の作業（`2026/202612/20261223-decide-who-acts-on-approvals-for-forked-executor/`）の編集後の review で候補なしだった

結果: 候補なし。

- `task-design`: 足したのは、tasklist の完了後の操作の PR を作る項目と、`wrap-up.md` の公開の段に、同じ一文ずつである。当てた変更 case「PR の状態を告げる時の決まりを変える」で直すのは、この二か所の一文だけで、締めくくりの確認、plan の実行の確認、commit の順序の段は直さない。二か所に同じ文があるのは、PR を作る流れが二つ（tasklist の完了後、plan の無い作業の公開）あり、それぞれ PR を作る時に読まれるためで（論点1）、一つの file が別の工程を抱え込む形ではない
- `escalate-plugin-skill-fix`: 足したのは「引き渡す内容」の一段落と失敗例である。当てた変更 case「改善の範囲と置き場の決め方を変える」で直すのは、この段落か、段落が指す `doc-enricher` の 4・6 だけで、保留の判定、plugin repository の判定、作業対象の切り替え、引き渡し後の段は直さない
- `application-ui-design-screens`: 足したのは、段2・段3 の本文の一文ずつで、決まりの本体は思考の標準（`receiving_feedback.md`）にある。当てた変更 case「挙げられた使い方の読み方を変える」で直すのは `receiving_feedback.md` の補助だけで、この skill の段と方針は直さない

- `facilitate-discussion`（論点9 の編集の後に追加）: 足したのは、`iteration.md` の示す直前の確かめの一段落と失敗例である。編集の後に読んだのは `iteration.md` の示す直前の確かめの前後と、`facilitate-discussion` の `SKILL.md` の全文（この作業で起動した時に読み込んだもの）。当てた変更 case「示す前の確かめの中身を変える」で直すのは、この節だけで、論点の選び方、応答の扱い、記録の回復は直さない。結果: 候補なし

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/`）。
