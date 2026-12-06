# 引き渡し入力

このplugin repositoryの作業（`20261206-add-ui-design-skill`、UI の設計の skill を作った作業）の中で生じた、`escalate-plugin-skill-fix` の進め方への改善の提案 2 件。1 は同じ作業の保留メモ 001 から、既定の保留（元の作業の完了）が成り立って引き渡した。2 は同じ作業の締めくくりの後に、利用者が出した提案である。

## 合意の範囲

- 1 を保留し、元の作業の後に扱うこと: 利用者の「ok。…」（2026-12-06、chat）。
- 2 の方向と、1 と一緒にこの作業で扱うこと: 利用者の「ok」（2026-12-06、chat。assistant が、2 に「読まれなかった理由の側に直す所があればそちらを提案する」を足した案と、1 と一緒に次の作業で扱う進め方を示した問いへの応答）。
- 提案の中身の細部（状態の持ち方、書く時点、置き場、文面）: 未合意。assistant が書いたもので、設計で一件ずつ合意を取る。

## 1. 引き渡しを、元の作業から見て投げっぱなしにする

- 利用者の原文（2026-12-06、chat）:

  > #32マージ問題考えると、完了をエスカレ元が書かなくてもいいかも。引き渡し済みと書いてあたかも非同期処理で成否気にしない形に疎な作りにしていいかも。そうすればエスカレ前にマージして、孤児コミットが無くなる

- 具体例: 利用先の作業（閲覧用の web app を作った作業）の締めくくりの記録の PR を出した後に、plugin への引き渡しを二度（小さな直し 4 件、UI の skill 2 件）行った。`pending-escalations.md` の「受領先を記録する」に従い、そのたびに元の作業の保留メモの追跡（引渡し済みと受領先）を書き直す commit を、同じ PR に足した。利用者は、引き渡しが終わるまでその PR を merge できなかった。
- 今の決まり: 保留メモは、保留 → 引渡し中 → 引渡し済み（plugin 側が受領したと実物で確かめた時だけ）と進み、受領先の path を追跡へ書く。受領の追跡は、引き渡しが途中で止まった時に同じ転送先へ戻り、二重に起動しないために足された（`.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/pending-escalations/004-escalation-receipt-return.md`）。
- 元の保留メモ: [20261206-add-ui-design-skill/pending-escalations/001-hand-off-without-waiting-for-receipt.md](../20261206-add-ui-design-skill/pending-escalations/001-hand-off-without-waiting-for-receipt.md)

## 2. skill を読んでいない時に起きた誤りは、その skill に文を足す改善として挙げない

- 利用者の原文（2026-12-06、chat）:

  > 002はスキルが忘れられた時のやつだからスキルに書いてもどうにもならないから不要

  > 002の件はこれはこれとしてエスカレは対象に挙げないってしてもいいかも

- 具体例: UI の skill の作業で、assistant は独立した六つの判断を一つの論点で問い、利用者に「このスキルは論点1つずつ扱うよね」と正された。決まり（`facilitate-discussion/round-trip.md`）は既にあった。assistant は session の要約の後で `task-design` と `facilitate-discussion` を起動し直しておらず、決まりを読める状態に無かった（hook の「.design-records/ を扱うなら Skill で tumeda-dev:task-design を起動する」にも従っていなかった）。締めくくりで決まりに失敗の形を足す提案（保留メモ 002）を出し、利用者が上の原文で取り下げた。
- assistant が足し、利用者が「ok」と答えた案: skill を読んでいない時に起きた誤りは、その skill の決まりに文を足す提案にしない。読まれなかった理由の側（起動の条件、hook）に直す所があればそちらを提案し、無ければ挙げない。
