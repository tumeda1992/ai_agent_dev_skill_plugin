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
