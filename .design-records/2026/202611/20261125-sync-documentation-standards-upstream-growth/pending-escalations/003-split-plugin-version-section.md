# 保留メモ: `maintenance-plugin-context` の「Plugin version」節を、同じ skill の内部指示へ分ける

## 保留時の内容

提案: `plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md` の「Plugin version」節を、同じ skill の内部指示（version を変更・検証する時に読む file）へ分ける。

具体例: この作業で `skill-update-review` を当てた結果、「Plugin version」節が、context instance の入力・解決・選択的読取・返却とは判断・状態・完了条件を共有しないと分かった（[締めくくりの見直しの材料](../wrap-up-review.md) の「`skill-update-review` の結果」の候補2）。

根拠: 節が持つ判断（どの桁を上げるか、`breaking_changes/` に記録するか）、状態（宣言値 4 箇所と `expectedRelease`）、完了条件（5 箇所が揃い validator が通る）は、同じ file の別の工程と独立している。呼ぶ側はどれも親 skill を通して使うため、別 skill ではなく同じ skill の内部指示が分ける先になる。分けると、`prepare-design-record/breaking_changes/README.md` と `task-design/templates/breaking_changes/README.md` の参照先を直す。

保留の根拠: 締めくくりの提案6・提案7・提案8（[締めくくりの見直しの材料](../wrap-up-review.md) の「提案6・提案7・提案8」）を示し、利用者が「ok」と答えた（chat の応答。同 file に原文を残す）。今の作業で切り出さないのは、今の作業の目的（documentation_standards の追随）の外の構成の変更で、review・revert の単位を崩すため（`work_scope.md` の二段目）。

対象: この改善提案だけ。

再開条件: 階層化の作業（この作業の後に始める、skill を symlink で階層に分けて置く方法の取り込み）の完了。利用者が提案8で、保留メモの引き渡しを階層化の後にまとめて行うと決めた。

## 追跡

状態: 引渡し済み（2026-12-07）。再開条件が成り立った証拠: 階層化の作業（`.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/`）が、PR #46 として main へ merge された（`65fd82e`）。以降は plugin repository の記録が正。受領は追わない。
