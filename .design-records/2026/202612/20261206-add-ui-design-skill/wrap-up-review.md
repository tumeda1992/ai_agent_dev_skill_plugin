# 締めくくりの確認: 利用者の訂正と扱った先

[task-design-discussion.md](./task-design-discussion.md) の応答欄を全件読み直し、利用者が assistant の前提・案・進め方を正した訂正を抜き出した（2026-12-06）。

| # | 訂正（原文の要旨と所在） | 根本原因（共有されていなかった前提） | 扱った先 |
| --- | --- | --- | --- |
| 1 | WHY を「どうぞ」と丸投げせず、幅広い候補から近いものを選んでもらう（論点1） | assistant の案は、段 1 で利用者が一から答える形だった。訂正の方が白紙から書くより語りやすい、という聞き方の前提が無かった | `application-ui-design-screens/SKILL.md` の方針「WHYは一から書かせず、向きの違う候補から選んでもらう」と段 1 |
| 2 | 名前に `ui` を明示する。「デザイン」は日本語で UI、英語で広義の設計と読まれる（論点3） | assistant は `design-screens` を、英語の読みだけで検算した | 名前を `application-ui-design-screens` にし、`naming/misreadable_words.md` の design（デザイン）の項に書いた |
| 3 | 互いに独立した六つの判断を一つの論点で問うた。論点は一つずつ扱う（論点3） | 規則（`facilitate-discussion/round-trip.md`）は既にある。assistant は session の要約の後で `task-design` と `facilitate-discussion` を起動し直しておらず、規則を読める状態に無かった | 論点を分け直した（論点4〜8）。plugin への提案 A は取り下げ（下） |

骨格への応答の後半（引き渡しを元の作業から見て投げっぱなしにする）は、訂正ではなく利用者の新しい提案で、保留メモ [001](./pending-escalations/001-hand-off-without-waiting-for-receipt.md) にした。

## 締めくくりで出した提案

- A（plugin、保留メモ [002](./pending-escalations/002-split-topics-not-by-changed-files.md)）: `round-trip.md` の「一つの論点にまとめて問う」の失敗の形に、変える file の一覧を一つの論点にまとめる読み違えの形を足す。既定どおり保留し、この作業の後に 001 と合わせて引き渡す。
  - 取り下げ（2026-12-06）: 利用者の判断「002はスキルが忘れられた時のやつだからスキルに書いてもどうにもならないから不要」（chat）。誤りは skill を読んでいない時に起きたため、skill に文を足しても効かない。
- `doc-enricher`: この作業で払った手間は、validator の file 数・量の検査に当たったことだけで、検査が失敗の文で次の作業者に知らせる。文書の提案なし。
- task-design skill 自身の確認: この作業で `catalog.md` と `screen.md` を直した。それ以外の変更は要らない。
