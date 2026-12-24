# skill-update-review の結果

## 設計時（論点6 の前、2026-12-24）

対象と読んだ file:

- `tasklist-executor`: `SKILL.md`、`caller-contract.md`、`execution-contracts.md`、`blocker-resolution.md`、`implementation-feedback.md`（全文）
- `task-design`: `tasklist-design.md`、`templates/tasklist.md`（全文）。`SKILL.md` は、この作業で task-design を起動した時に読み込んだ全文を使った

構造案: `caller-contract.md` に節「利用者の発言を受けて進む所」を足し、「起動する」の single writer と中継の決まりを置き換え、「完了を確かめた時」を直す。`execution-contracts.md` の single writer を時期で分ける形に、停止理由 `completed` の意味を「実行役が行う task が全て完了」に直す。`tasklist-executor/SKILL.md` の最重要原則と「停止・再開」に、合意が要る command の手前で止まって結果を確かめる手順と、完了後の action を行わないことを足す。`tasklist-design.md` の「利用者にしかできない操作」と「実装後feedbackと公開action」、`templates/tasklist.md` の「完了後のaction」に、起動する側が行う task であることを足す。

結果: 候補なし。

- `caller-contract.md` に足す「利用者の発言を受けて進む所」は起動する側の手順であり、`blocker-resolution.md`（起動する側が手順を離れて手を動かす例外）と同じく、内部指示の file へ分ける形も考えた。分けない。読む時点（実行役が止まって返った時）と、受け持つ状態（実行役の停止）が、同じ file の「止まって返ってきた時に読み直す」と同じであり、改訂の理由（実行役が止まった後に起動する側が何をするか）も同じだからである。`blocker-resolution.md` は、成立する二つの条件、検知時の三択、自走の範囲という固有の判断と状態を持つ例外であり、事情が違う
  - 当てた変更case: commit の計画への ok の取り方が変わる時は、足す節と「完了を確かめた時」だけを直す。「起動する」で実行役へ渡す入力を変える時は、足す節を直さない
- `execution-contracts.md` の single writer と停止理由の直しは、既にある節の中の文の置き換えであり、新しい工程を持ち込まない
- `tasklist-design.md` の直しは、既にある「利用者にしかできない操作」と「実装後feedbackと公開action」の中に書く中身を足すだけで、固有の判断・状態・完了条件を持つ工程を足さない

返却先: この作業の task-design（論点6）。

## 編集後（skill-creator による編集の後、完了の前、2026-12-24）

読んだ範囲:

- 編集の後に読んだもの: `caller-contract.md` の全文、`execution-contracts.md` の冒頭から「停止理由」まで、`tasklist-executor/SKILL.md` の「最重要原則」から「スクリーンショット確認」の冒頭までと、「Codex parent→child契約」から末尾まで、`tasklist-design.md`・`templates/tasklist.md`・`advance-roadmap/SKILL.md` の、文を直した節
- 編集で変えていない範囲（`execution-contracts.md` の「Child request」以降、`tasklist-executor/SKILL.md` の冒頭から「repository固有文脈」までと「スクリーンショット確認」から「ドキュメントレビュー」まで、`blocker-resolution.md`、`implementation-feedback.md`、`tasklist-design.md` と `templates/tasklist.md` の他の節）は、編集の前に全文を読んだものを使った

構造: 論点6 の決定のとおり、`caller-contract.md` に節「利用者の発言を受けて進む所」（小見出し「利用者の合意が要るcommand」「利用者の確認と、完了後のaction」「tasklistを書く担当」）を「止まって返ってきた時に読み直す」の後に足した。他の file は、今の決まりを書いていた節の文を直した。

結果: 候補なし。

- 足した節は、実行役が止まって返った時に起動する側が読む手順であり、読む時点・受け持つ状態・直す理由が「止まって返ってきた時に読み直す」「完了を確かめた時」と同じである。設計時の判断どおり、内部指示の file へ分けない
  - 当てた変更case: 合意が要る command の示し方を変える時は、足した節の「利用者の合意が要るcommand」、実行役の `SKILL.md` の「停止・再開」の対応する一文、`tasklist-design.md` の「利用者にしかできない操作」に足した段落だけを直す。「実装後のfeedback」「段取りの議論」「Blocker resolution」は直さない
- 実行役の `SKILL.md`、`execution-contracts.md`、`tasklist-design.md`、`templates/tasklist.md` の直しは、既にある節の中の文の置き換えと追記であり、固有の判断・状態・完了条件を持つ工程を足していない

返却先: この作業の task-design（Step 6 の完了条件）。

