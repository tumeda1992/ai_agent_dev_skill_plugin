# 汎用 skill の切り出し候補の review

## 設計時（構造案の採用前）

- 対象: `tasklist-executor`（既存の更新）、`initialize-repository-for-plugin`（既存の更新。見本 `AGENTS.md.sample` の文だけを直す）、`test-runner`（5 の置き場の候補として）。
- 構造案: 新しい file・skill は作らない。1〜5 を、誤りが起きた時に読まれる既にある決まりの直後に、読み違えの形として足す・直す。置き場の最終は議論記録の論点で決める。
- 読んだ file:
  - `tasklist-executor/`: `SKILL.md`、`blocker-resolution.md`、`caller-contract.md`、`execution-contracts.md`、`implementation-feedback.md`。
  - `initialize-repository-for-plugin/`: `SKILL.md`、`AGENTS.md.sample`。
  - `test-runner/`: `SKILL.md`。
- 結果: 候補なし。
  - `tasklist-executor`: 固有の判断・状態・完了条件を持つ工程（起動する側の約束、Blocker resolution、child の request・result、実装の feedback）は、既に内部指示に分かれている。`SKILL.md` に残る「最重要原則」の確かめ方の決まり（確認の途中で対象を変えた時、確認のために作ったデータの後始末）は、どれも DoD を判定する時の判断で、独立した状態や完了条件を持たない。当てた変更 case: 5（全体の試験を走らせている間の書き換えと同時の実行）を足す。直すのは「最重要原則」の確かめ方の項だけで、他の工程を直す必要は出ない。
  - `initialize-repository-for-plugin`: 直すのは見本の管理する範囲の一文で、手順（見本を置く、範囲を見本と照らす等）は変わらない。当てた変更 case: 4 の文の差し替え。`SKILL.md` は直す必要が出ない。
  - `test-runner`: 親から渡された command を走らせて分析を返す一つの工程だけを持つ。当てた変更 case: 5 の同時の実行の決まりをここへ置く場合も、「呼び出された場合」の手順へ一項を足すだけである。
- 返却先: task-design（この設計の記録）。

## 編集後

- 対象: `tasklist-executor`（既存の更新。「最重要原則」の確かめ方の項に、5 の読み違えの形と、同時の実行の項を足した）。`initialize-repository-for-plugin` は見本 `AGENTS.md.sample` の一文だけを直し、`SKILL.md` と手順は変えていないため、設計時の結果から変わらない。`test-runner` は変えていない。
- 読んだ file: `tasklist-executor/SKILL.md`（編集後の全体）。内部指示（`blocker-resolution.md`、`caller-contract.md`、`execution-contracts.md`、`implementation-feedback.md`）は設計時から変わっていない（`git diff` で `SKILL.md` だけが変わったことを確かめた）ため、設計時に読んだ全体と見出しを照らした。
- 結果: 候補なし。
  - 足した二項は、どちらも DoD の条件が通ったかを判定する時の決まりで、既にある確かめ方の項（確認の途中で対象を変えた時、確認のために作ったデータの後始末）と同じ判断（その回の結果を `[x]` の根拠にしてよいか）を持つ。独立した状態・完了条件を持たない。
  - 当てた変更 case: 試験の資源の分け方が変わり、worker ごとに DB を分ける作りが当たり前になった時の改訂。直すのは同時の実行の項の資源の例と待ち方だけで、停止・再開、child の request・result、実装の feedback の工程を直す必要は出ない。
  - 「最重要原則」の確かめ方の項は増えたが、増えた理由はどれも DoD の判定を誤った実例であり、改訂理由は一つである。行数では分けない（`find-split-candidates.md`）。
- 返却先: task-design（この設計の記録）。
