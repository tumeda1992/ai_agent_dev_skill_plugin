# 保留メモ: 移植・追随の規約（`migration.md`）を独立した skill にする

## 保留時の内容

提案: `plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md` を、`maintenance-plugin-context` から独立した skill にする。

具体例: この作業で `migration.md` に 2 項を足した後、`skill-update-review` を当てた結果、移植・追随の規約が、親 skill の管理する 3 つ（repository context、暫定指示、配布 version）のどれとも判断・状態・完了条件・改訂理由を共有しないと分かった（[締めくくりの見直しの材料](../wrap-up-review.md) の「`skill-update-review` の結果」の候補1）。

根拠: `AGENTS.md` と `escalate-plugin-skill-fix/SKILL.md` が、親 skill を通さずに `migration.md` を直接読んでいる。移植・追随の作業に入った時に読ませる起動条件を足そうとすると、`AGENTS.md` か、context と version を扱う親の description を直すことになり、無関係な起動条件が混ざる。分けると、`AGENTS.md`、`escalate-plugin-skill-fix`、`scripts/verification/validate-plugin.mjs` の path を直す。

保留の根拠: 締めくくりの提案6・提案7・提案8（[締めくくりの見直しの材料](../wrap-up-review.md) の「提案6・提案7・提案8」）を示し、利用者が「ok」と答えた（chat の応答。同 file に原文を残す）。今の作業で切り出さないのは、参照の書き換えが複数の file に及び、documentation_standards の追随という今の作業の review・revert の単位を崩すため（`work_scope.md` の二段目）。

対象: この改善提案だけ。

再開条件: 階層化の作業（この作業の後に始める、skill を symlink で階層に分けて置く方法の取り込み）の完了。利用者が提案8で、保留メモの引き渡しを階層化の後にまとめて行うと決めた。

## 追跡

状態: 引渡し済み（2026-12-07）。再開条件が成り立った証拠: 階層化の作業（`.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/`）が、PR #46 として main へ merge された（`65fd82e`）。以降は plugin repository の記録が正。受領は追わない。
