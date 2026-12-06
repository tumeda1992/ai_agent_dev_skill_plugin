# Design: plugin への引き渡しを投げっぱなしにし、読まれていない skill への改善を挙げない

## 元の依頼内容

このplugin repositoryの作業から引き渡された 2 件（[引き渡し入力](./handoff-input.md)）。利用者の原文（2026-12-06、chat）:

> #32マージ問題考えると、完了をエスカレ元が書かなくてもいいかも。引き渡し済みと書いてあたかも非同期処理で成否気にしない形に疎な作りにしていいかも。そうすればエスカレ前にマージして、孤児コミットが無くなる

> 002の件はこれはこれとしてエスカレは対象に挙げないってしてもいいかも

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 1 の目的は、元の作業の記録を、plugin への引き渡しの前に merge できるようにし、引き渡しの後に元の作業へ足す commit（孤児の commit）を無くすこと | 利用者の「そうすればエスカレ前にマージして、孤児コミットが無くなる」 |
| 1 では、元の作業は引き渡しの成否（plugin 側が受け取ったか）を追わない | 利用者の「成否気にしない形に疎な作りにしていいかも」 |
| 2 の目的は、skill を読んでいない時に起きた誤りから、その skill に文を足す改善を挙げないこと。読まれなかった理由の側に直す所があれば、そちらを提案する | 利用者の「スキルに書いてもどうにもならない」「エスカレは対象に挙げない」と、assistant の足した案への「ok」 |

## TL;DR

利用先の作業で、締めくくりの記録の PR を出した後に plugin への引き渡しを行い、受領先を書く commit を同じ PR へ二度足したため、利用者は引き渡しが終わるまでその PR を merge できなかった。この作業では、保留メモを引き渡す前に閉じて元の作業の記録と一緒に push し、受領を追わない形にして、元の作業の記録を引き渡しの前に merge できるようにする。あわせて、skill を読んでいない時に起きた誤りから、その skill に文を足す改善を挙げないことを、引き渡しの skill の起動gate に書く。変更の中心は `escalate-plugin-skill-fix` で、完了を扱う担当と原因ownerの表は、そこを指す一文を持つ。

## 完成後の姿

### 1. 保留メモの閉じ方と、閉じる時点

保留メモは、引き渡す時に「引渡し済み」と書いて閉じ、その後は plugin 側が受け取ったかを追わない（論点2）。

- 状態は 保留／引渡し済み／取り下げ の三つ。今の「引渡し中」と、`pending-escalations.md` の「受領先を記録する」をやめる。
- 閉じる時に追跡へ書くもの: 日付、再開条件が成り立った証拠、「以降は plugin repository の記録が正。受領は追わない」の一文。受領先の path は書かない。
- 閉じたメモは保留の再確認の対象から外れるため、途中で止まって再開しても同じ提案を二重に引き渡さない。受領の追跡は、閉じる前に止まった時に同じ転送先へ戻り二重に起動しないために足されていたが、閉じる時点を引き渡しの前に移すことで、追跡なしで二重起動が起きなくなる。
- 受け入れる損失: 閉じてから plugin 側の作業を始めるまでの間に止まると、その提案は plugin に届かないまま閉じた状態で残る。閉じたメモを見直す契機が無いため、探して引き渡し直す手順は持たない（持っても呼ぶ担当がいない）。
- 「引渡し済み」の名前は保ち、意味を「plugin 側が受け取ったと確かめた」から「元の作業が引き渡した。受領は追わない」へ緩める。以前の記録の「引渡し済み」と受領先は、そのまま読める。

閉じる時点と、引き渡しを始める時点は、元の作業の記録の commit・push を挟んで次の順にする（論点3）。

```text
元の作業の完了（再開条件が成り立つ）
  1. 保留メモを閉じる（引渡し済み）
  2. 閉じたメモを、元の作業の記録と一緒に commit・push する
       記録の PR が開いていればそこへ足し、無ければ記録の PR を作る
  3. push の後に、plugin への引き渡しを始める（merge は待たない）
  4. 引き渡した後に、元の作業の記録へ書き足さない
```

- 順の正本は `pending-escalations.md` の新しい節「閉じて引き渡す」に置く。commit・push を行うのは完了を扱う担当で、`escalate-plugin-skill-fix` は担当の commit を行わないため、担当の四つの file（`task-design/wrap-up.md` の plan 無しの完了、`tasklist-executor/caller-contract.md` の「完了を確かめた時」、`tasklist-executor/SKILL.md` の完了の通知、`advance-roadmap/SKILL.md` の「保留したplugin改善のメモ」）に、保留の再確認を記録の最後の commit・push の前に依頼し、引き渡しをその後に行うと一文で書いて正本を指す。
- `task-design/wrap-up.md` は、公開（commit・PR）の後に再確認を依頼する今の順を入れ替える。孤児の commit は、受領先を後から書く決まりと、この順の二つから生まれていた。
- merge を待たないのは、merge の時期が利用者次第で、待つと plugin 側の作業が止まり、merge したと伝える往復が増えるためである。閉じた記録を push した後なら、引き渡しが元の作業へ書き足すものは無く、merge と引き渡しはどちらが先でもよい。

利用者が即時を指示した引き渡しは変えない（論点4）。即時の引き渡しは保留メモを作らず、元の作業の議論の記録に、plugin で扱う旨、plugin 側の設計の記録の basename、要旨を残す。元の作業はまだ続き、記録も未公開のため、孤児の commit は生じない。

### 2. skill を読んでいない時に起きた誤りの扱い

skill を読んでいない時に起きた誤りは、その skill に文を足す改善として挙げない（論点5）。

- 正本: `escalate-plugin-skill-fix/SKILL.md` の「起動gate」の「次の場合は起動しない」に、次の項を足す。plugin への改善の提案は、議論の中の訂正（`facilitate-discussion` の原因ownerの分類）、作業の締めくくり（`task-design/wrap-up.md` の 2）、`doc-enricher` が呼出し側へ返すもの、利用者の直接の提案のどれから来ても `escalate-plugin-skill-fix` を通るため、一箇所の正本で漏れない。

  ```markdown
    - 既に書かれているplugin（`tumeda-dev`）のskill・docsの決まりを、誤りが起きた時にそのskillを読んでいなかったために守れなかった誤り（sessionの要約の後に起動し直していなかった等）。そのskillに文を足しても、読まれなければ効かない。読まれなかった理由の側（skillの起動の条件・description、skillを呼ぶ側の手順、hook）に直す所があれば、その修正を提案として扱う。起動の条件やhookが既にあり、従わなかっただけなら、提案にしない
      - 判断の問い: 「誤りが起きた時、その決まりを書いたskillを、その場の文脈で読んでいたか」
  ```

- 参照: `facilitate-discussion/SKILL.md` の「認識齟齬を原因ownerへ戻す」の表の skill の行の「判定」の末尾に「skillに書かれていたが、誤りが起きた時にそのskillを読んでいなかった時は、skillの不足にしない（`escalate-plugin-skill-fix`の起動gate）」を足す。議論の中で原因を skill と分類する時点で、提案にしない判断ができる。
- 「従わなかっただけなら、提案にしない」は、`doc-enricher` の「読んでいたのに、守れなかった時」の「書かれたとおりのことを、しなかっただけ → 捨てる」と同じ扱いである。

### 3. 成果物のfile

| file | 変更 | 決めた論点 |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/pending-escalations.md` | 「受領先を記録する」を「閉じて引き渡す」に置き換える（閉じ方、commit・push と引き渡しの順、受け入れる損失、状態の三つと以前の記録の読み方、失敗の形）。再確認から閉じたメモを外し、「引渡し中」と既存転送先の確認をやめる | 論点2、3 |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/templates/pending-escalation.md` | 追跡の状態を 保留／引渡し済み／取り下げ にし、それぞれに書くものを示す | 論点2 |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` | 起動gate の「次の場合は起動しない」に、skill を読んでいなかった時の誤りの項と判断の問い。保留判定の「受領追跡」を「閉じてから引き渡す順」に直す | 論点2、5 |
| `plugins/tumeda-dev/skills/facilitate-discussion/SKILL.md` | 原因ownerの表の skill の行の判定に、読んでいなかった時は skill の不足にしない一文 | 論点5 |
| `plugins/tumeda-dev/skills/task-design/wrap-up.md` | plan 無しの完了で、保留の再確認を公開の前へ移し、引き渡しを公開の push の後に行う一文 | 論点3 |
| `plugins/tumeda-dev/skills/tasklist-executor/caller-contract.md`、`tasklist-executor/SKILL.md`、`advance-roadmap/SKILL.md` | 保留の再確認を記録の最後の commit・push の前に依頼し、引き渡しをその後に行う一文 | 論点3 |
| `scripts/verification/validate-plugin.mjs` | 置き換えた節の検査、旧い決まりが戻らない検査、担当の四つの file と起動gate・原因ownerの検査。`expectedRelease` | 論点2、3、5 |
| 四つの宣言値 | 10.3.0 から 10.3.1（PATCH。既存の skill の内容の直しで、呼べるものは増えない） | `maintenance-plugin-context` の「Plugin version」 |
| `.design-records/2026/202612/20261206-add-ui-design-skill/pending-escalations/001-hand-off-without-waiting-for-receipt.md` | 追跡を、新しい閉じ方で「引渡し済み」にする（同じ repository のため、この作業の branch で閉じる） | 論点2 |

## 要件（Requirements）

### MUST（必達）

- 保留メモを、引き渡す前に閉じ、元の作業の記録と一緒に push してから引き渡す順が、`pending-escalations.md` と完了を扱う担当の四つの file から読める。
- 引き渡した後に元の作業の記録へ書き足す手順（受領先の記録）が残っていない。
- skill を読んでいない時に起きた誤りを改善として挙げないことと、読まれなかった理由の側に直す所があればそちらを提案することが、`escalate-plugin-skill-fix` の起動gate と原因ownerの表から読める。
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。

### 非目標

- 即時の引き渡しの経路（`escalate-plugin-skill-fix/SKILL.md` の「利用先側に残すもの」）を変えること（論点4。元の作業が続き記録が未公開のため、孤児の commit が生じない）。
- 閉じた後に止まった引き渡しを探して引き渡し直す手順（論点2。閉じたメモを見直す契機が無く、呼ぶ担当がいない）。
- 以前の記録の「引渡し中」や受領先を書き直すこと。以前の記録はそのまま読める。

### 受け入れ基準

- 利用先の作業の締めくくりで生じた形（記録の PR を出した後に、追跡を書き直す commit を同じ PR へ足す）が、新しい順では起きないことを、`task-design/wrap-up.md` の順（再確認 → 公開 → 引き渡し）から言える。
- `plugin validation passed`、`task-design handoff tests passed`。

## テスト方針

- assistant が `node scripts/verification/validate-plugin.mjs` と `node scripts/verification/test-task-design-handoff.mjs` を repository の root で走らせる。足した文の検査と、旧い決まり（「受領先を記録する」「引渡し中」）が戻らない検査を含む。
- 振る舞いは、次に保留メモを持つ作業の完了で、閉じる commit が記録の PR の push より前に入り、引き渡しの後に元の作業へ commit が足されないことで確かめる。

## （付録）前提とする既存仕様

- `escalate-plugin-skill-fix/pending-escalations.md`: 保留を保存する、元担当の状態遷移から再確認する、再開条件を確認する、現在の提案を引き渡す、受領先を記録する。受領先を記録するは、plugin 側が受領したと実物で確かめた時だけ「引渡し済み」にし、受領先の path を追跡へ書く。
- `escalate-plugin-skill-fix/templates/pending-escalation.md`: 保留メモの雛形。追跡は「保留／引渡し中／引渡し済み」。
- 保留の再確認を依頼する担当: `task-design/wrap-up.md` の「`planless_complete`を完了する」（公開の後に依頼）、`tasklist-executor/caller-contract.md` の「完了を確かめた時」、`tasklist-executor/SKILL.md` の「元作業の完了を暫定指示の管理へ通知する」、`advance-roadmap/SKILL.md` の「保留したplugin改善のメモ」。
- `facilitate-discussion/SKILL.md` の「認識齟齬を原因ownerへ戻す」: 原因 owner を 成果物固有／repository知識／skill に分け、skill が原因でplugin repository でない時は `escalate-plugin-skill-fix` へ渡す。
- `task-design/wrap-up.md` の「2. discussionを元に再発防止先をreviewする」: 根本原因、code で分かるか・設計意図か・設計 process の不足か、どこに書けば次回不要になるか。

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| [3. 成果物のfile](#3-成果物のfile) の表の file | 論点2〜5 の決定 | `plugin validation passed`、`task-design handoff tests passed`。`document-review`（更新時観点）と `skill-update-review`（編集後）は議論の記録の論点6 | [完成後の姿](#完成後の姿) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
