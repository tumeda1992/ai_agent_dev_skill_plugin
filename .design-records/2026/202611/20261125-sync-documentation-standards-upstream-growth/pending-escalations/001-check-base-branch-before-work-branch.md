# 保留メモ: 作業 branch を作る前に、基点の既定 branch が remote と揃っているかを確かめる

## 保留時の内容

提案: `task-design` が新しい作業で `prepare-design-record` に branch の作成を渡す（`branch_from_basename=true`）前に、基点となる既定 branch が remote の最新と揃っているかを確かめる。実行環境から remote を取得できない時は、利用者に取得を頼み、揃ってから branch を作る。

具体例: この作業では、実行環境から `git fetch` が通らず（`fatal: Could not read from remote repository.`）、local の main が remote より古いまま、そこから作業 branch を作った。設計前調査の途中で、利用者に「プラグイン側も結構進んだから最新のmainを取り込んだほうが良いかも」と正され、取り込み直した。取り込み直しの途中で、実行環境が `plugins/tumeda-dev/skills/` への書き込みを拒んで fast-forward が途中で止まり、利用者に `git reset --hard origin/main` を打ってもらう往復が増えた。

根拠: `prepare-design-record` は「基点となるbranchが意図どおりかはcallerが保証する」と定める。caller の `task-design` には、基点を確かめる手順が無い。`escalate-plugin-skill-fix` の「plugin repositoryでない場合の引き渡し」は、plugin repository へ移った後に「作業branchを作る前に、既定branchをremoteの最新へ揃え」と定めるが、plugin repository の中で始める作業（今回）と、利用先 repository で始める作業には同じ確かめが無い。

保留の根拠: 締めくくりの提案5（[締めくくりの見直しの材料](../wrap-up-review.md) の「提案5」）として、「a. `escalate-plugin-skill-fix` の既定に従い、この作業の保留メモに控え、作業の後に引き渡す」を示し、利用者が「全部ok。」と答えた（chat の応答。同 file の「提案への応答と適用」に原文を残す）。

対象: この改善提案だけ。

再開条件: 元の作業（`.design-records/2026/202611/20261125-sync-documentation-standards-upstream-growth/`）の完了。

## 関連情報

- 引き渡す時点の変更: 締めくくりの提案6・提案7・提案8（[締めくくりの見直しの材料](../wrap-up-review.md) の「提案6・提案7・提案8」）を示し、利用者が「ok」と答えた（chat の応答。同 file に原文を残す）。提案8で、保留メモの引き渡しを階層化の作業の後にまとめて行うと決めた。このため、引き渡しの時点は「元の作業の完了」から「階層化の作業（この作業の後に始める、skill を symlink で階層に分けて置く方法の取り込み）の完了」へ変わる。

## 追跡

状態: 引渡し済み（2026-12-07）。再開条件が成り立った証拠: 階層化の作業（`.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/`）が、PR #46 として main へ merge された（`65fd82e`）。以降は plugin repository の記録が正。受領は追わない。
