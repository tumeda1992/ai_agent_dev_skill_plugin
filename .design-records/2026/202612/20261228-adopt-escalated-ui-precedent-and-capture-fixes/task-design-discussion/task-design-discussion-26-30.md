# 議論記録（論点26〜論点30）

## 論点26: 書き手が書く側の手順どおりに書いて止められた時に、書き手がすること

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 確かめるだけ（全部小。足すのは hook の説明の file の二段で、根拠を名指せる: 利用者の「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」、論点20 の決定、前の作業の論点31・論点42 の決定。判定した回: イテレーション0）

### イテレーション0（論点26）: 外れていない項目は、記録も chat も直さず、hook の読み違えを plugin へ渡す

#### 提案0（論点26）

##### 困ること

hook の説明の file `hooks/validate-topic-presentation.md` の「止められた時の直し方」は、決まりを開いて読み（1）、外れた中身に応じて議論の記録か chat を直し（2）、答え直す（3）、とする。書き手が書く側の決まりどおりに書いていて、hook が読み違えて止めた時に、何をするかが無い。

この作業では、そういう時に、書き手が記録か chat を曲げて通した回があった。12-30 の問い直しで、答え待ちの論点に触れた chat の一行を消した。12-30 13:24 に、題の code を言い換えた（論点20 の検討記録の表）。利用者は「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」と正した。

論点22〜24 で今の読み違えを直しても、hook が書く側と違う読み方をする所は、これからも見つかりうる。論点20 の一般則は、項目を足す時に読み方を揃えさせるが、今ある読み違えを全部見つける保証は無い。曲げて通すと、書く側の決まりから離れた記録が残り、読み違えも直らない。

##### 直す物（仮決め a の変更集合）

`hooks/validate-topic-presentation.md` の「止められた時の直し方」で、1 の後に判断の段を足し、今の 2 を外れていた項目に限り、外れていなかった項目の段を足す。1 は、提案5 で直す文（論点12 の決定）のままである。

```diff
 1. 理由の文の、外れた項目の「決まり」を、最後の要約の後に読んでいなければ開いて読む。読んでいれば読み直さない。どちらの時も、決まりに照らさずに文面だけを直さない。
-2. 外れた中身に応じて、議論の記録（重さの判定した回、前の作業の決定の節、案に出る名前の表、比べる基準の節）か、chat（記号、「比べる基準」の語）を直す。決まりの file を開いたかを照らされた時は、その file を開いて読み、当たる所を直す。
-3. 答え直す。hook は照らし直す。
+2. 外れた項目ごとに、開いた決まりに照らして、書いた記録と chat が決まりから外れているかを判断する。
+3. 外れていた項目は、外れた中身に応じて、議論の記録（重さの判定した回、前の作業の決定の節、案に出る名前の表、比べる基準の節）か、chat（記号、「比べる基準」の語）を直す。決まりの file を開いたかを照らされた時は、その file を開いて読み、当たる所を直す。
+4. 外れていなかった項目は、記録も chat も直さない。答え直す chat に、その項目と、外れていないと判断した決まりの文を書く。hook の読み違えは、plugin への修正の提案として `escalate-plugin-skill-fix` へ渡す。hook を通すためだけに記録や chat を直すと、書く側の決まりから離れた記録が残り、読み違えも直らないためである。
+5. 答え直す。hook は照らし直す。
```

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 「止められた時の直し方」の 2 と 4 | 同じ節の 1・3（今の 2・3）。`facilitate-discussion` の `SKILL.md` の不変条件（止められたらこの節を読んで答え直す、と名指す一文） | — | 同じ（直し方を変える時に、同じ節で直す） | 同じ節の段と同じ（止められた書き手がする手順）。`SKILL.md` の不変条件は、この節を名指すだけで、手順を持たない |

##### 比べる基準

1. 書き手が決まりどおりに書いていた時に、記録と chat を曲げさせないか（利用者の「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」）
2. 書き手が決まりを外していた時に、直させるか（hook を作った理由。前の作業の hook を作るきっかけの三件）
3. hook の読み違えが、直す所へ届くか（論点20 の一般則。前の作業の論点42 の決定: 誤って止めると分かった時は、hook を直して PATCH の版を出す）
4. 足す段が、置き場の受け持つ範囲に入るか。誰がいつ読むか（問いの種類から: 置き場を問う）
5. 変える量（書き手が足した基準）

##### a. （仮決め）外れていない項目は直さず、判断と決まりの文を chat に書き、読み違えを plugin へ渡す

上の「直す物」のとおり。

- 基準1: 曲げさせない
- 基準2: 直させる。外れたかは、開いた決まりで書き手が判断する
- 基準3: 届く。`escalate-plugin-skill-fix` が、plugin の修正の作業にする
- 基準4: 入る。読むのは hook に止められた書き手で、止めた理由の文の「直し方」がこの節を名指す。「止められた時の直し方」は、止められた書き手が読む手順で、`SKILL.md` の不変条件がこの節を名指す
- 基準5: 二段と、番号の繰り下げ

##### b. 変えない。書き手は外れた中身に応じて記録か chat を直す

- 基準1: 曲げさせる。外れていなくても、通すには記録か chat を変えるしかない
- 基準2: 直させる
- 基準3: 届かない。読み違えは、書き手が曲げた記録の中に埋もれる
- 基準4: 足さない
- 基準5: 無し

##### c. 書き手が「外れていない」と印を付けた項目を、hook が照らさない仕組みを足す

- 基準1: 曲げさせない
- 基準2: 書き手が印を付ければ、外れていても通る
- 基準3: 届かない。印で通ると、読み違えを直す理由が残らない
- 基準4: hook の仕組みを足す
- 基準5: script と test。前の作業の論点42 の決定（hook だけを止める手段を作らない）に反する

##### 仮決めの根拠

- 利用者の上の発言と、論点20 の決定（hook が照らす物は書く側の決まりに揃える。照らす物が違えば hook の不備である）から、書き手が曲げずに済む形は一つに決まる。
- 外れたかの判断を書き手がするのは、前の作業の論点31 の決定（語の意味で決まる物は、開いた決まりで書き手が判断する）と同じ扱いである。
- 読み違えの直し方は、前の作業の論点42 の決定（hook を直して PATCH の版を出す）のとおりで、そこへ運ぶのは `escalate-plugin-skill-fix` の起動の条件（plugin の script に対する修正の提案が生じた時）に当たる。

##### a でも残る限界

- 書き手が、外れていたのに外れていないと判断すると、記録も chat も直らない。答え直す chat に、判断と決まりの文を書くため、利用者が読んで正せる。hook は、止めるのを一つの発言に一度だけにし、答え直した後も外れたまま残れば、画面に知らせる（今のまま）。

##### 含めないもの

- 止めた理由の文に、示した論点と数えた提示を書くこと（論点22 で、この論点で扱うとした）。理由の文は、外れた項目ごとに「（論点22・提案0）」の形で、論点と提示を既に書いている。書き手は、数えた提示を理由の文から読み取れるため、足さない。

#### 検討記録（論点26・イテレーション0）

##### 起点

論点20 の決定（2026-12-31）の子論点として立てた。論点22 の決定の「残る限界」で、止めた理由の文に数えた提示を書くことを、この論点で扱うとした。

##### 確かめたこと

- `plugins/tumeda-dev/hooks/validate-topic-presentation.md` の「止められた時の直し方」: 1 は決まりを読む、2 は外れた中身に応じて記録か chat を直す、3 は答え直す。外れていない項目の扱いは無い。止めるのは一つの発言に一度だけで、答え直した後も外れたまま残れば画面に知らせる。
- `plugins/tumeda-dev/skills/task-design/facilitate-discussion/SKILL.md` の不変条件（108 行）: 止められたら「止められた時の直し方」を読み、答え直す、とだけある。
- `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「起動gate」: この plugin の skill、docs、template、script に対する修正の提案が生じた時に起動する。hook の script の読み違えは、これに当たる。
- 前の作業の論点42 の決定（前の作業の 41〜45 の file）: hook だけを止める手段は作らず、誤って止めると分かった時は hook を直して PATCH の版を出す。
- この session の止められた回のうち、理由の文は全部、外れた項目ごとに「（論点N・提案I）」を書いていた（論点22 の示し直しで受けた理由の文等）。

判断: 書き手が曲げずに済み、読み違えが直す所へ届く形は、外れたかを書き手が判断し、外れていない項目を plugin へ渡す形だけである。c は前の作業の論点42 の決定に反する。

##### 過去の作業の決定（script で探した結果）

- 探した語: 書き手、手順
- 当たった件数: 107 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/implementation_review.md` の論点1「前の決定を引く script を、書き手がどう走らせるか（今の作業を除く渡し方）」: 使う（書き手が手順どおりに走らせた時に hook と同じ結果になるよう、書き手の形に揃えた決定。a も、手順どおりに書いた書き手が記録を曲げずに済む形にする）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点12「比べる基準の決まりの置き場と文面」: 関係しない（比べる基準の決まりの置き場と文面の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点21「round-trip.md の「根拠にする前例を探す」と、task-design の設計前調査の書き換えの文面」: 関係しない（前例を探す手順の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 関係しない（カタログの中身の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 使う（語の意味で決まる物は、開いた決まりで書き手が判断すると決めた決定。a も、外れたかを開いた決まりで書き手が判断する）
- `.design-records/2026/202610/20261031-narrow-skill-update-review-and-add-plugin-update/task-design-discussion.md` の論点1「escalate-plugin-skill-fix の取り込みの手順に、plugin の update を足す」: 関係しない（plugin の取り込みの手順の決定）
- `.design-records/2026/202611/20261115-review-discussion-recording/discussion.md` の論点1「steeringの手順逸脱を確認し、判断材料のある本題の議論へ戻す」: 関係しない（別の作業の進め方を戻した記録）
- `.design-records/2026/202611/20261120-incorporate-escalated-improvements-from-runtime-upgrade/task-design-discussion/task-design-discussion-6-10.md` の論点10「5 を task-design の Step 3 の手順 6 へ足す文面」: 関係しない（設計の手順の文面の決定）
- `.design-records/2026/202611/20261122-redefine-steering-role-and-naming/task-design-discussion/task-design-discussion-6-10.md` の論点7「実装後のfeedbackの共通手順（`steering/implementation-feedback.md`）の置き場所」: 関係しない（実装の後の feedback の置き場の決定）
- `.design-records/2026/202612/20261213-adopt-escalated-code-structure-norms/task-design-discussion.md` の論点17「`doc-enricher` の手順 5・6 に、読み違えの形の置き場の決め方と、設計の型を本体の置き場にしないことを足すか」: 関係しない（doc-enricher の置き場の決め方の決定）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える。「止められた時の直し方」） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md`、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/SKILL.md`、`plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` |

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

##### 示した後に hook に止められて直したこと（12-31）

- 論点25〜28 をまとめて示した chat を、hook は 4 件で止めた。どれも「案に出る新しい名前が、表の「名前」に無い」だった。書く側の決まりに当てて分けた結果は次のとおりで、この論点の a の 2〜4 を、決まる前に当てた例になる。
  - 論点25・26・27: 外れていない。hook は、表に `compactMetadata.preservedSegment.headUuid` が無いとした。この名前は論点28 の提案と chat にだけあり、この論点の提案には無い。書く側の決まり（`comparison_with_existing.md` の「案に出る名前を並べる」: 案を作る回の検討記録に、その案に出る名前を並べる）は外していないため、表も chat も直していない。hook が chat に出た名前を、示した論点の全部に当てた読み違えで、論点23 の決定（`codeNames` を外す）で消える。
  - 論点28: 外れていた。提案に出した `compactMetadata.preservedSegment` は repository の外の名前で、今の決まりでは表に書く。表に行を足した。
- 理由の文は、外れた項目ごとに「（論点25・提案0）」の形で論点と提示を書いていた。「含めないもの」の判断のとおり、数えた提示は理由の文から読み取れた。
- 止めた後に、この往復の途中で会話の要約が書き手の文脈に当たった（要約の文は 05:07 に作られ、文脈に当たったのは hook が照らした後の 05:12）。標準の中身が文脈から落ちたため、名前の索引、置き場の範囲、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方、記法の標準を開き直した。当てて直したのは、比べる基準の 4 に置き場を問う時の「誰がいつ読むか」を足し、a の行に書いたことだけである。案と推す案は変えていない。
- 直して示し直した chat を、hook は同じ往復でもう一度、4 件で止めた（12-31 05:18）。どれも、名前の表に無い名前として、示し直した chat に出た名前（`compactMetadata.preservedSegment.headUuid`、`compactMetadata.preservedSegment`、議論の記録の file 名 `task-design-discussion-21-25.md`、27 の diff から外した変数名 `always`）を挙げた。
  - どの名前も、名指された論点の提案には無い（`always` は 27 の提案から外した後で、chat で外したことを伝えただけである）。書く側の決まりは外していないため、記録も chat も直していない。読み違えは一つ目と同じで、論点23 の決定で消える。
  - 止めるのは利用者の一つの発言に一度だけ、という hook の説明の file の決まりと違い、二度止めた。会話の要約の後に置かれる要約の文の行（「This session is being continued」で始まる、利用者の行の形の行）を、hook が利用者の発言と読み、往復が改まったと数えたためである。一つ目の止めの行は、記録では最後の要約の境目より前にあり、hook は読まなかった。論点11 の決定（往復の始まりを、今の発言の id を持つ利用者の発言の行とし、要約の文の行としない。一度止めたかの見分けも、遡った往復の行で照らす）で直る。

#### 提案0へのフィードバック（論点26）

**結果:** 取下げ（論点20 の決定の反映。利用者は論点20 の提案7 に「hookをやめるのはいい。」と答えた）

### 決定（論点26）

取り下げる。止められた時に書き手がすることを決める先の hook が無くなった。

## 論点27: 要約の後に開き直す標準のうち、書く側の工程と hook で開く条件が違う物を揃える形

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 確かめるだけ（全部小。hook の照らす条件の数行で、根拠を名指せる: 論点20・論点23 の決定と、`iteration.md` の「提案または認識合わせを形にする」。判定した回: イテレーション0）

論点21 の案を作る時に分かった論点である（論点21 の検討記録の「起点」）。書く側の工程が新しい物を作る案の時だけ当てる比べ方のカタログ（`comparison_with_existing.md`）を、hook は示した論点の全部で照らす。提案の時だけ使う提案の型の一覧（`templates/proposal-sections/README.md`）を、hook は認識合わせでも照らす。

### イテレーション0（論点27）: カタログと提案の型の一覧を開いたかは、提案を示した時だけ照らす

#### 提案0（論点27）

##### 困ること

hook は、示した論点の全部で、比べ方のカタログ、指示対象、普段の言葉、提案の型の一覧の四つを、最後の要約の後に開いたかを照らす（`checkCatalog` の 486 行）。

書く側の手順が四つを読むのは、次の時である。

| 標準 | 書く側の手順が読む時 |
| --- | --- |
| 比べ方のカタログ `comparison_with_existing.md` | 提案を作る回。検討記録に名前の表か、無いと書いた一行を置く（論点23 の決定） |
| 提案の型の一覧 `templates/proposal-sections/README.md` | 提案を形にする時（`iteration.md` の「提案または認識合わせを形にする」）。認識合わせは「認識合わせ本文」を使い、型の一覧を使わない |
| 指示対象 `referent_explicitness.md`、普段の言葉 `everyday_wording.md` | chat を示す前に毎回（`iteration.md` の同じ節の末尾） |

認識合わせだけを示した時、書く側の手順はカタログと提案の型の一覧を読まないが、hook は開いたかを照らして止める。この作業では、この照らしで止められた回は無い（論点19 の検討記録の「この作業で hook が止めた回」）。この作業では、認識合わせを示した往復が一つも無い（議論の記録に「#### 認識合わせ」の見出しが無い）ためである。論点21 の案を作る時に、書く側の工程と hook で開く条件を比べて分かった（論点21 の検討記録の「起点」）。直さないと、認識合わせだけを示す書き手は、当てる所の無い二つの file を開くまで止められる。

##### 直す物（仮決め a の変更集合）

1. hook の script `hooks/validate-topic-presentation.mjs` の `checkCatalog` で、種類によらず開く標準を、示した提示の種類で分ける。

```diff
-  for (const rel of [CATALOG, REFERENT, EVERYDAY, PROPOSAL_TYPES]) if (!wasOpened(summaryOpened, { plugin: rel })) findings.push(...);
+  // カタログと提案の型の一覧は、書く側が提案を作る時に読む。指示対象と普段の言葉は、chat を示す前に毎回読む
+  for (const rel of item.info.proposalKind === "提案" ? [CATALOG, REFERENT, EVERYDAY, PROPOSAL_TYPES] : [REFERENT, EVERYDAY]) if (!wasOpened(summaryOpened, { plugin: rel })) findings.push(...);
```

2. hook の説明の file `hooks/validate-topic-presentation.md` の「項目の一覧」の「既にある物との比べ方」の行の「種類によらず開く標準（カタログ、指示対象、普段の言葉、提案の型の一覧）」を、「種類によらず開く標準（指示対象、普段の言葉。提案を示した時は、カタログと提案の型の一覧も）」にする。論点23 の決定で同じ行を直す時に、一緒に直す。
3. hook の test `hooks/validate-topic-presentation.test.mjs` に case を一つ足す。認識合わせを示し、カタログと提案の型の一覧を開いていなくても通り、指示対象を開いていなければ止める。

書く側の手順は変えない。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 提示の種類で分ける条件 | 同じ script の `checkCriteria`（提示の種類が提案でなければ照らさない、496 行） | 同じ（`item.info.proposalKind` で分ける） | 同じ（hook を外す時に file ごと消す） | 同じ（書く側が提案の時だけする工程を、提案の時だけ照らす） |

##### 比べる基準

1. 書き手が書く側の手順どおりに書いた時に、止めないか（利用者の「書く側に同じことを守らせて初めて検証して守れているかの判定が機能する」。論点20 の決定）
2. 書く側の決まりに、hook を通すためだけの行を足さないか（利用者の「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」。論点20 の決定）
3. 変える量（書き手が足した基準）

##### a. （仮決め）hook が、カタログと提案の型の一覧を開いたかを、提案を示した時だけ照らす

上の「直す物」のとおり。

- 基準1: 止めない
- 基準2: 足さない
- 基準3: script の約 2 行、hook の説明の file の一句、test の case 一つ

##### b. 書く側の `iteration.md` に、認識合わせでもカタログと提案の型の一覧を開くと足す

- 基準1: 止めない
- 基準2: 足す。認識合わせは案を出さず、比べる物も型も使わないため、開いても当てる所が無い
- 基準3: `iteration.md` に一文

##### c. 変えない

- 基準1: 認識合わせだけを示した書き手を止める
- 基準2: 足さない
- 基準3: 無し

##### 仮決めの根拠

- 書く側の手順が二つを読むのは提案の時だけで（`iteration.md`、論点23 の決定）、論点20 の決定（hook は書く側の工程に揃える）から一つに決まる。
- 提示の種類で照らしを分ける形は、同じ script の「比べる基準」の項目が既に使っている。

##### a でも残る限界

- 認識合わせの中で新しい物の名前を出しても、カタログを開いたかを照らさない。認識合わせは案を出さないため、書く側の決まりでも比べる物が無い。

#### 検討記録（論点27・イテレーション0）

##### 起点

論点21 の案を作る時に分かった論点である（論点21 の検討記録の「起点」）。論点21 で書く側に要約の後に開き直す工程を置いた後、書く側の工程と hook で開く条件が違う物が残るとした。

##### 確かめたこと

- `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` の `checkCatalog`（475 行）: 示した提示の種類によらず、四つの標準を開いたかを照らす。`readTopic`（272・279 行）は、提示の見出しから `proposalKind`（提案、認識合わせ等）を取る。`checkCriteria`（485 行）は、提案でなければ照らさない。
- `plugins/tumeda-dev/skills/task-design/facilitate-discussion/iteration.md` の「提案または認識合わせを形にする」: 提案の型の一覧は、提案本文の示し方を選ぶ時に使う。認識合わせは「認識合わせ本文」を使う。節の末尾で、chat を示す前に毎回、指示対象と普段の言葉で確かめる。
- 論点23 の決定: 提案の回の検討記録に、名前の表か無いと書いた一行を置く。カタログは、提案の回ごとに当てることになる。

判断: hook の四つのうち、書く側と開く条件が違うのは、認識合わせの時のカタログと提案の型の一覧だけである。

##### 過去の作業の決定（script で探した結果）

- 探した語: 要約、開き直、標準、工程、hook、条件
- 当たった件数: 212 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点23「名前と関係しない判断に naming/core.md へ頼っていることを、どう扱うか」: 関係しない（置き場の範囲の決まりの移し先の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 使う（カタログの中身と、案が新しい物を作る・既にある物の使い方を変える時に当てると決めた決定。a は、カタログを開いたかの照らしを、提案を示した時に限る）
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点6「plugin repository 自身の hook の要約に、新しい場面を一行足すか」: 関係しない（取り下げた論点）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 使う（語の意味で決まる項目は、決まりの file を開いたかを照らすと決めた決定。a でも、指示対象と普段の言葉は、chat ごとに開いたかを照らす）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-46-50.md` の論点46「移した節の元に、要約の一文を残す案を作った原因と、再発防止の案」: 関係しない（カタログの置き場の行に内容の濃さを足した決定。a は種類の標準を変えない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 使う（名前の表の行の種類ごとの標準と、種類によらず開く標準を照らすと決めた決定。a は、種類によらず開く標準のうち、カタログと提案の型の一覧を、提案の回に限る）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点40「hook の script の中の組み立てと、test の case」: 使う（test の case の並びの決定。a で case を足す）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点19「hook が、暗黙の婉曲表現の語をどう見分け、同じ文に何があれば通すか」: 関係しない（取り下げた論点）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点34「hook が、比べる基準の節があるかをどう照らすか」: 関係しない（比べる基準の照らし方の決定。提案の時だけ照らす形は既にある）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点11「暗黙の婉曲表現の置き場と文面と、標準を開いたかの照らし方」: 使う（指示対象の決まりの file を、最後の要約の後に開いたかを照らすと決めた決定。a でも、認識合わせを含む chat ごとに照らす）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `hooks/validate-topic-presentation.mjs` | 既にある置き場（使い方を変える。`checkCatalog`） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs`、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/iteration.md` |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える。「項目の一覧」の一行） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `hooks/validate-topic-presentation.test.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

##### 示した後に hook に止められて直したこと（12-31）

- hook は、表に `compactMetadata.preservedSegment.headUuid` が無いとした。この名前は論点28 の提案と chat にだけあり、この論点の提案には無い。書く側の決まり（`comparison_with_existing.md` の「案に出る名前を並べる」: 案を作る回の検討記録に、その案に出る名前を並べる）は外していないため、表も chat も直していない。hook が chat に出た名前を、示した論点の全部に当てた読み違えで、論点23 の決定（`codeNames` を外す）で消える。
- 止めた後に、この往復の途中で会話の要約が書き手の文脈に当たった（要約の文は 05:07 に作られ、文脈に当たったのは hook が照らした後の 05:12）。標準の中身が文脈から落ちたため、名前の索引、置き場の範囲、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方、記法の標準を開き直した。当てて直したのは二つである。
  - 困ることに、この照らしで止められた回が無いことと、直さない時に続くことを足した（`making_and_choosing_options.md` の「補助: 提案は、何が困るかの具体から書く」）。
  - 「直す物」の 1 の diff は、標準の一覧を `always` という変数に入れていた。分けた後の一覧は提示の種類で変わり、名前が中身に合わない（`naming/core.md` が置く、名前を中身に合わせる原則）。新しい名前を作らず、今の一行の `for` の中で分ける形にした。
- 案と推す案は変えていない。

##### 論点23 の直しを入れた後に、行番号を直したこと（12-31）

- 論点11・23 の直しで hook の script の行がずれたため、提案の `checkCatalog` の行を 475 から 486 に、`checkCriteria` の行を 485 から 496 に直した。diff の行と、案と推す案は変えていない。

#### 提案0へのフィードバック（論点27）

**結果:** 取下げ（論点20 の決定の反映。利用者は論点20 の提案7 に「hookをやめるのはいい。」と答えた）

### 決定（論点27）

取り下げる。開く条件を揃える先の hook が無くなった。要約の後に開き直す標準は、書く側の工程（論点21）が決める。

## 論点28: hook が「最後の要約の後」と数える境目を、書き手の文脈で要約の文の後にある物に揃える形

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 確かめるだけ（全部小。hook の読む範囲の数行で、根拠を名指せる: 論点20 の決定と、session の記録の境目の行の欄。判定した回: イテレーション0）

論点21 の提案0 を示した往復（12-31）で分かった論点である（論点21 の検討記録の「提案0 を示した往復で hook が止めた回（12-31）」）。要約の文が先に作られ、その後のやり取りが要約の後にそのまま残る時、hook は `compact_boundary` の行から数えるため、残ったやり取りの中で開いた file を、要約の前に開いたと数える。

### イテレーション0（論点28）: 要約が先に作られた時は、残されたやり取りの最初の行から「最後の要約の後」と数える

#### 提案0（論点28）

##### 困ること

Claude Code は、会話を要約する時に、要約の文を先に作っておき、その後のやり取りを、要約の後にそのまま残すことがある。書き手の文脈では、残されたやり取りは要約の文の後にあり、その中で開いた file の中身は落ちていない。

hook は、session の記録の境目の行（`type` が `system`、`subtype` が `compact_boundary`）から後を「最後の要約の後」と数える（`readTranscript`）。残されたやり取りは、記録では境目の行より前に書かれているため、その中で開いた標準を、要約の前に開いたと数える。

この作業では、12-31 の論点21 の示しで、この数え方で止められた。標準は要約の文の後（残されたやり取りの中）で全部開いていた（論点21 の検討記録）。書く側の決まり（`facilitate-discussion` の `SKILL.md` の「実行経路」に足す「最後の要約の後に開いた標準は、開き直さない」。論点21 の決定）どおりに書いた書き手を止める。

##### 直す物（仮決め a の変更集合）

1. hook の script `hooks/validate-topic-presentation.mjs` の `readTranscript`: 境目の行の `compactMetadata.preservedSegment.headUuid` が、残されたやり取りの最初の行を名指す時は、境目の行で止まらず、その行まで遡って読み、そこから後を「最後の要約の後」とする。名指しが無い境目の行は、今のまま境目の行で止まる。遡る量の上限 50 MB と、上限を超えた時の扱い（照らせない項目として知らせる）は変えない。論点11 の決定（往復の始まりまで遡る）と一緒に組む。
2. hook の説明の file `hooks/validate-topic-presentation.md` の「最後の要約の後」の段落に、次の文を足す。

```diff
 「最後の要約の後」は、session の記録で、会話が最後に要約された境目（要約が無ければ session の始め）より後を指す。要約の前に開いた file の中身は、要約で文脈から落ちるためである。
+要約の文が先に作られ、その後のやり取りが要約の後にそのまま残された時は、残されたやり取りの最初の行（境目の行の `compactMetadata.preservedSegment.headUuid` が名指す行）より後を指す。残されたやり取りは、書き手の文脈で要約の文の後にあり、中身が落ちていないためである。
```

3. hook の test `hooks/validate-topic-presentation.test.mjs` に case を二つ足す。境目の行が残されたやり取りの最初の行を名指し、標準をその行より後・境目の行より前で開いていれば通る。その行より前で開いていれば止める。test の行は、Claude Code が実際に書いた境目の行から形を写す（説明の file の「項目を足す時の手順」の 5）。branch の plugin を読ませた session で一度動かして確かめる（同じ手順の 6）。

書く側の手順は変えない。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 境目の行の名指しを読んで遡る形 | 同じ `readTranscript` の、境目の行で止まる読み方と 50 MB の上限（前の作業の論点39） | — | 同じ（hook を外す時に file ごと消す） | 同じ（照らす項目が読む、最後の要約の後の記録を集める） |

##### 比べる基準

1. 書き手が書く側の決まりどおりに書いた時に、止めないか（利用者の「書く側に同じことを守らせて初めて検証して守れているかの判定が機能する」。論点20 の決定）
2. 要約の前に開いた標準を、要約の後に開いたと数えないか（hook を作った理由。要約で文脈から落ちた標準を読まずに案を作る誤り）
3. 書く側の決まりに、hook を通すためだけの行を足さないか（利用者の「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」）
4. 変える量（書き手が足した基準）

##### a. （仮決め）境目の行が名指す、残されたやり取りの最初の行から数える

上の「直す物」のとおり。

- 基準1: 止めない
- 基準2: 数えない。名指された行より前は、今のまま要約の前と数える
- 基準3: 足さない
- 基準4: script の数行、hook の説明の file の一文、test の case 二つ

##### b. 書く側に、要約があった時は、要約の後に開いた標準も開き直すと足す

- 基準1: 止めない
- 基準2: 数えない
- 基準3: 足す。書き手は、自分の文脈のどこが記録の境目の前かを見分けられず、開き直す理由が書き手の側に無い
- 基準4: `SKILL.md` に一文。要約のたびに、読み終えた標準を開き直す

##### c. 変えない

- 基準1: 要約が先に作られるたびに、残されたやり取りで標準を開いた書き手を止める
- 基準2: 数えない
- 基準3: 足さない
- 基準4: 無し

##### 仮決めの根拠

- 境目の行は、残されたやり取りの最初の行を `compactMetadata.preservedSegment.headUuid` で名指している（この session の記録の、最後の三つの境目の行で確かめた）。hook が書き手の文脈と同じ所から数える形は、論点20 の決定から一つに決まる。
- b は、利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらない」（論点11・論点21 の起点）に反する。

##### a でも残る限界

- `compactMetadata.preservedSegment` は Claude Code が記録に書く欄で、形が変わると、hook は今の数え方（境目の行から）に戻る。止める側に倒れるため、書き手を止めることはあっても、要約の前に開いた標準を通すことはない。

#### 検討記録（論点28・イテレーション0）

##### 起点

論点21 の提案0 を示した往復（12-31）で分かった論点である（論点21 の検討記録の「提案0 を示した往復で hook が止めた回（12-31）」）。

##### 確かめたこと

- `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` の `readTranscript`（44〜82 行）: 記録の file を末尾から遡り、境目の行に着いたら止める。集めた行が「最後の要約の後」の行になる（571 行の `summaryOpened`）。
- この session の記録の最後の三つの境目の行（14784・15375・15888 行目）: どれも `compactMetadata.precomputed` が `true` で、`compactMetadata.preservedSegment` に `headUuid`・`anchorUuid`・`tailUuid` がある。`headUuid` の行は境目の行より前（14636・15259・15850 行目）にあり、`tailUuid` の行は境目の行の直前にある。
- 名指された行から境目の行までの行のうち、会話の行（assistant と user の行、attachment）は、全部 `compactMetadata.preservedMessages.allUuids` に入っていた。入っていない行は、記録の付帯の行（`last-prompt`、`mode`、`api-request` 等）だけだった。名指された行から後を数えれば、書き手の文脈に残ったやり取りと一致する。

- 論点25〜28 を示した往復（12-31）の記録: 要約の文は 05:07 に作られ、境目の行は hook が照らした後の 05:12:05 に書かれた。名指された最初の行は、この往復の途中（05:06）を指していた。hook が照らした時は、記録の最後の境目は一つ前の物で、書き手の文脈にもまだ要約は当たっていなかった。境目の行が書かれる前に照らす時は、今の数え方でも書き手の文脈と一致するため、a で別の場合を足す必要は無い。

判断: 境目の行の名指しを読めば、hook は書き手の文脈と同じ所から数えられる。書く側は、自分の文脈のどこが記録の境目の前かを見分けられないため、書く側を変える形（b）は書き手に開き直す理由が無い。

##### 過去の作業の決定（script で探した結果）

- 探した語: hook、最後、要約、境目、書き手、文脈
- 当たった件数: 100 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 関係しない（カタログの中身の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 関係しない（名前の表の照らし方の決定。境目の数え方は決めていない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点39「hook が応答のたびに動く負荷の上限（session の記録の読み方と、設定の timeout）」: 使う（記録を末尾から遡り、最後の要約の境目の行に着いたら止め、50 MB の上限を置くと決めた決定。a は、要約が先に作られた時に名指された行まで遡り、上限は変えない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点40「hook の script の中の組み立てと、test の case」: 使う（test の case の並びの決定。a で case を足す）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 関係しない（語の意味で決まる項目の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点6「hook が照らせない時の扱い」: 使う（境目に着かないまま上限を超えたら、照らせない項目とすると決めた決定。a で遡る所が増えても同じ扱いにする）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-41-45.md` の論点41「他の MUST」: 関係しない（他の要件の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点14「データの例の型と、仮の名前の決まりの文面と、型の一覧を開いたかの照らし方」: 関係しない（データの例の型の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点8「「開いた」と数える道具の呼び出し」: 使う（開いたと数える道具の呼び出しの決定。a は数え方を変えず、数える範囲の始まりだけを変える）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-46-50.md` の論点46「移した節の元に、要約の一文を残す案を作った原因と、再発防止の案」: 関係しない（文書に残す要約の一文の決定で、会話の要約ではない）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `hooks/validate-topic-presentation.mjs` | 既にある置き場（使い方を変える。`readTranscript`） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える。「最後の要約の後」の段落） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `hooks/validate-topic-presentation.test.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

##### 示した後に hook に止められて直したこと（12-31）

- hook は、表に `compactMetadata.preservedSegment` が無いとした。提案の「a でも残る限界」に出した repository の外の名前で、今の書く側の決まり（`comparison_with_existing.md` の「案に出る名前を並べる」）では表に書く。書き落としなので、表に行を足した。
- 止めた後に、この往復の途中で会話の要約が書き手の文脈に当たった（要約の文は 05:07 に作られ、文脈に当たったのは hook が照らした後の 05:12）。標準の中身が文脈から落ちたため、名前の索引、置き場の範囲、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方、記法の標準を開き直した。当てて直す所は無かった。この往復の記録で分かった境目の行の書かれる時は、「確かめたこと」に足した。
- 案と推す案は変えていない。

##### 論点23 の直しを入れた後に、表から消した行（12-31）

- 上で足した行と、もう一つの repository の外の名前（`compactMetadata.preservedSegment.headUuid`）の行を、表から消した。論点23 の決定は、repository の外の物の名前を表に書かないとし、この論点を書いた時には既に決まっていた。上で足したのは、hook を通すために、決定に反して記録を曲げた行だった。
- 見つけたのは、論点11・12・21〜24 の直しを入れた hook の script で、この往復の記録を照らし直した時である。直した script は、表のこの二行を、カタログの種類のどれでもないとして止めた。
- 推す案が使い方を変える既にある物（hook の script、説明の file、test）の三行は残した。

#### 提案0へのフィードバック（論点28）

**結果:** 取下げ（論点20 の決定の反映。利用者は論点20 の提案7 に「hookをやめるのはいい。」と答えた）

### 決定（論点28）

取り下げる。要約の境目を数える hook が無くなった。

## 論点29: hook が、Bash の入力にある見出しを、その往復で書き込んだ提示と数えるか

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 確かめるだけ（全部小。hook の数え方の一行と説明の一文で、根拠を名指せる: 論点20・論点22 の決定と、この往復で入れた Edit の追い修正。判定した回: イテレーション0）

論点11・12・21〜24 の直しを入れた hook で、論点28 の記録を直した往復を照らし直した時に分かった論点である（論点28 の検討記録の「論点23 の直しを入れた後に、表から消した行」）。

### イテレーション0（論点29）: Bash の入力からは見出しを数えない

#### 提案0（論点29）

##### 困ること

hook は、示した論点を二つの形で見分ける（`hooks/validate-topic-presentation.md` の「hook が照らす時」。論点22 の決定）。

- chat が「論点N 提案I」の形で名指した提示
- その往復の道具の呼び出し（Edit・Write・Bash の入力）が、行の頭に提示か応答欄の見出しを書き込んだ提示

二つ目は、置き換える所の目印に使っただけの見出しも、入力の文にあるため、書き込んだ提示と数える。数えた提示が答えを待っていれば、示した論点として照らし、その論点の表の物をこの往復で開いていない等の理由で止める。書き手はその論点を示していない。

12-31 に、論点28 の記録を Edit で直した往復がこの形だった。Edit は、置き換える前の文（`old_string`）にもある見出しを数えないよう、追い修正で直した（版 `10.6.1-beta.2`）。決定の「書き込んだ」に当たらない動きを直すだけで、決まった中身は変えていない。

Bash は、同じ見分けができない。例えば python で `s.replace(a, a + add)` と書くと、目印の見出しも足す見出しも、command の文に一度ずつ現れる。この session で議論の記録へ書き込んだ呼び出し 107 回のうち、Bash が 97 回、Edit が 1 回、Write が 9 回だった。行の頭に見出しを含んだのは、Bash 30 回、Edit 1 回、Write 6 回である。

直さないと、書き手が答えを待つ提案を Bash で直し、その往復で示さない時に止められる。止められた書き手は、決まりから外れていないのに、答え直しを一回する。

##### 直す物（仮決め a の変更集合）

1. hook の script `hooks/validate-topic-presentation.mjs` の `writtenPresentations` で、Bash の command を読まない。

```diff
-      for (const text of [block.input?.content, block.input?.command]) for (const key of counts(text).keys()) found.add(key);
+      for (const key of counts(block.input?.content).keys()) found.add(key);
```

2. hook の説明の file `hooks/validate-topic-presentation.md` の「hook が照らす時」の二つ目の項を直す。

```diff
-- その往復の道具の呼び出し（Edit・Write・Bash の入力）が、行の頭に提示か応答欄の見出し（`#### 提案I（論点N）`、`#### 提案Iへのフィードバック（論点N）` 等）を書き込んだ提示。chat が file 名も番号も書かずに示した時も拾うためである。Edit で置き換える前の文（`old_string`）にもある見出しは、置き換える所の目印に使っただけで書き込んではいないため、数えない。
+- その往復の Edit・Write の入力が、行の頭に提示か応答欄の見出し（`#### 提案I（論点N）`、`#### 提案Iへのフィードバック（論点N）` 等）を書き込んだ提示。chat が file 名も番号も書かずに示した時も拾うためである。Edit で置き換える前の文（`old_string`）にもある見出しは、置き換える所の目印に使っただけで書き込んではいないため、数えない。Bash の入力は、書き込む文と目印に使っただけの文を見分けられないため、数えない。
```

3. hook の test `hooks/validate-topic-presentation.test.mjs` に case を一つ足す。Bash の command の行の頭に答えを待つ提示の見出しがあっても、chat で名指さなければ、示した論点と数えない。

書く側の手順は変えない。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| Bash の入力を数えない条件 | 同じ `writtenPresentations` の Edit の数え方（置き換える前の文にもある見出しを数えない。この往復の追い修正）。同じ script の「開いた」の数え方（前の作業の論点8。Bash の command に path が現れたら開いたと数える） | — | 同じ（hook を外す時に file ごと消す） | Edit と同じ（書き込んでいない見出しを数えない）。「開いた」の数え方と違うのは、開いたかは path が現れれば分かるが、書き込んだかは command の文から分からないため |

##### 比べる基準

1. 書き手が書く側の決まり（示す論点を「論点N 提案I」で名指す）どおりに示した時に、止めないか（論点20 の決定。利用者の「当たり前に守らなきゃいけないことを遂行する側も検証する側も共有してて、たまに事情や難易度から守れないことがあるくらいかと思ってたら、毎回にヒットしてるよね」）
2. chat が名指さずに示した提示を拾うか（論点22 の決定が、道具の入力から数える理由）
3. 変える量（書き手が足した基準）

##### a. （仮決め）Bash の入力からは見出しを数えない。Edit（置き換える前の文に無い見出し）と Write の入力だけで数える

上の「直す物」のとおり。

- 基準1: 止めない
- 基準2: Edit・Write で書き込んだ提示は拾う。Bash で書き込み、名指さずに示した提示は拾わない
- 基準3: script の一行、説明の file の一文、test の case 一つ

##### b. 変えない。Bash の入力も数える

- 基準1: Bash で答えを待つ提案を直し、示さない往復で止める。止められた書き手は、論点26 の形（決まりから外れていなければ記録も chat も直さない）で扱う
- 基準2: 拾う
- 基準3: 無し

##### c. 道具の入力から数えるのをやめ、chat の名指しだけで数える

- 基準1: 止めない
- 基準2: 拾わない。Edit・Write で書き込んだ提示も、名指さなければ拾わない
- 基準3: script の関数一つと呼ぶ所、説明の file の一項、test の case 数件

##### 仮決めの根拠

- 論点20 の決定（hook は、書く側の決まりどおりの書き手を止めない）で、b を外す。
- 論点22 の決定が道具の入力から数えるのは、名指さずに示した提示を拾うためである。書き込んだと分かる入力（Edit で足した見出し、Write）では、今のまま拾える。c は、その分も捨てる。
- Edit の追い修正と同じ考え（書き込んでいない見出しを数えない）を、見分けられない Bash では、数えない側に倒す。

##### a でも残る限界

- Bash で書き込んだ提示を、chat で名指さずに示すと、拾わない。名指すことは書く側の決まり（`round-trip.md` の「答え方を毎回添える」）にあり、書き手がそれを外した時だけ起きる。
- この session では書き込みの大半が Bash のため、拾う網は、Edit で見出しを足した時と、Write で記録の file を作った時に限られる。

#### 検討記録（論点29・イテレーション0）

##### 起点と、Edit の追い修正

- 12-31 に、論点11・12・21〜24 の直しを入れた hook で、論点28 の記録を Edit で直した往復の記録を照らし直すと、目印に使った論点28 の見出しから、論点28 を示したと数えて止めた。
- 決定の文（「行の頭に提示か応答欄の見出しを書き込んだ提示」）の「書き込んだ」に当たらない動きであり、決まった中身を変えずに直せる。利用者の「hookが意図した挙動しない時の追い修正をするときは修正後の挙動を確認したいからbeta.xでの適用を検討して」（12-31）を受け、Edit は追い修正として直し、版 `10.6.1-beta.2` で入れた。
  - 直した所: `writtenPresentations` で、Edit の `new_string` の見出しの数が `old_string` の数を超えた物だけを数える。説明の file の同じ項に、その一文を足した。
  - 確かめたこと: test に case を一つ足し（目印に使っただけの見出しは数えず、足した見出しは数える）、直す前の数え方では落ち、直した後は通る。hook の test は 42 件すべて通る。
- Bash は、下の調べのとおり見分ける手が無く、直し方に判断が要るため、論点として立てた。

##### Bash の入力から、書き込んだ見出しと目印を見分ける手があるか

- 問い: hook が、Bash の command の中の見出しのうち、書き込んだ物と、置き換える所の目印に使っただけの物を見分けられるか。
- 見た物と結果:
  - command の文: python の `s.replace(a, a + add)` のように目印を変数に置く書き方では、目印も足す見出しも一度ずつ現れ、数で見分けられない。
  - 書き込む前の file の中身: hook は session の記録を、往復の始まりか要約の境目までしか読まない。それより前の中身と、前の session で書いた記録は分からない。
  - 書き込み先の file の今の中身: 書き込んだ後なので、目印の見出しも足した見出しもある。
- 解釈: 見分ける手は無い。数えるか数えないかを、どちらかに倒すしかない。

##### 議論の記録へ書き込んだ道具の回数

- この session の記録で、議論の記録（`task-design-discussion` を含む path）へ書き込んだ呼び出しを数えた。Bash は、file へ書く command（`open(…, 'w')`、`>`、`>>`、`sed -i` 等）を含む物に限った。
- 結果: Bash 97 回、Edit 1 回、Write 9 回。行の頭に提示か応答欄の見出しを含んだのは、Bash 30 回、Edit 1 回、Write 6 回。
- a の限界（拾う網が Edit と Write に限られる）の大きさに使う。

##### 過去の作業の決定（script で探した結果）

- 探した語: hook、Bash、入力、見出、往復、書き込、提示
- 当たった件数: 210 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点6「hook が照らせない時の扱い」: 関係しない（照らせない時に知らせる形で、示した論点の数え方ではない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点9「重さの書き方と、hook が照らす一往復の数」: 関係しない（重さの照らし）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点1「論点を示す chat を、hook がどう見分けるか」: 使う（chat の文字だけでは、file 名も番号も書かない chat を拾えないという、記録の書き換えから見分ける理由。c の基準2 に使う）
- `.design-records/2026/202611/20261115-replace-english-jargon-in-outcome-sections/task-design-discussion.md` の論点7「共通の場所に個別を書き込む提案を、再び出さないための指示をどこに書くか」: 関係しない（文書の置き場の決まり）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点8「「開いた」と数える道具の呼び出し」: 使う（Bash も開いたと数える理由。比べた結果の表で、開いたかと書き込んだかの数え方が違う理由に使う）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（説明の file の置き場。この論点は、置き場を変えずに説明の file の一項の文を直す）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点13「選択肢の記号の決まりの文面と、hook の照らし方」: 関係しない（chat の選択肢の記号の照らし）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点5「合意した決定から中身が一つに決まる後続を、別の往復で問わないことを、どこにどう書くか（引き渡し入力の 7）」: 使う（Edit の直しを、決定の中身を変えない追い修正として、論点にせずに入れた根拠）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点18「止めた理由の文の形」: 関係しない（理由の文の形）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 関係しない（カタログの照らし）

##### script を論点の題で走らせ直したこと（12-31）

- 初めは、題の頭の「hook が、」を抜いた語で script を走らせていた。論点を示した chat を、hook が「探した語に、論点の題から取れる語が欠けている」と止めた。決まり（`round-trip.md` の「根拠にする前例を探す」の 3。題で走らせる）を外していたのは書き手である。
- 論点の題のまま走らせ直し、上の節を差し替えた。新しく当たった決定（前の作業の論点2・13・22）は、どれも関係しない。仮決めと案は変えていない。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `hooks/validate-topic-presentation.mjs` | 既にある置き場（使い方を変える。`writtenPresentations`） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える。「hook が照らす時」の二つ目の項） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `hooks/validate-topic-presentation.test.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

#### 提案0へのフィードバック（論点29）

**結果:** 取下げ（論点20 の決定の反映。利用者は論点20 の提案7 に「hookをやめるのはいい。」と答えた）

### 決定（論点29）

取り下げる。見出しを数える hook が無くなった。

## 論点30: hook を作った元の問題（各場面で要る決まりや資料を当てずに書く）を、hook の代わりに何で直すか

**ステータス:** 子論点待ち

**親論点:** 論点20

**種別:** 修正要求（論点20 の提案7 が、元の問題の直し方を決めずに残したことへの問い）

**重さ:** 一つずつ考える（波及 大: 答えを置き換えると、論点を示す時の手順、議論の記録を照らす script、訂正から決まりを足す手順（`doc-enricher` の手順5 等）が変わる。戻しにくさ 中: 手順と script の直しは戻せるが、長い file の失敗例を参照に下げると読み手の道が変わる。利用者の前提への依存 大: 何を元の問題と見るかで答えが変わる。判定した回: イテレーション8）

### イテレーション0（論点30）: 書いた後に照らす代わりに、書く直前に要る物を目の前に出す

#### 提案0（論点30）

##### 元の問題と、前の作業で分かっていたこと

利用者の原文（chat、2026-12-31）:

> 各ケースで見なきゃいけないファイル群を参照しなきゃいけなかったときに、参照しないという愚行をおかしたんだよね。
> それに対する対抗案として、絶対気付けるようにhookを仕込むことになったんだよね？

> hookをやめるのはいい。元々改善したかったことはどう改善する？

hook を作った前の作業（`.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/handoff-input.md` の 1）は、原因をこう確かめていた。

- 書き手は、chat を決まりの文ではなく、いちばん近い見本（前の chat）に倣って書く。答え方の文に、決まりに無い言い回しを 4 日で 39 回使い、`round-trip.md` を読んだ直後でも変わらなかった。
- 決まりの文を足す、毎ターン要点を注入する、決まりを `SKILL.md` へ移す、要約の直後に読み直させる、はどれも同じ所で外れた（毎ターン注入していた「提示は a/b/c か 1/2/3」もローマ数字を防がなかった）。
- そのため、書いた後に照らす hook を選んだ。

##### この作業で分かったこと

- hook が照らせたのは跡だけだった。22 回止め、推す案が変わった回は無い（論点20 の決定）。
- 本当に外れていたのは、要約の後に標準を開き直さずに書いた 4 回で、開き直して直ったのは、一文の言い方、比べる基準一つ、変更の一行、例の一文だった（論点20 のイテレーション2 の表）。
- 利用者が中身を正した誤りは、要る file を開いた後に起きた（論点20 のイテレーション7）。
- 論点を示すまでに当てうる決まりは、15 file で 2,664 行、約 10.7 万字ある。同じ path の file は、2026-09-22 には 963 行だった。訂正のたびに「やってしまいがちな行動」の例が足され、この 15 file に 42 個ある。
- この session は 29 回要約された。要約のたびに、読んだ file の中身は文脈から落ち、残るのは起動した skill の `SKILL.md` の本文だけだった（要約の後の文脈に、読んだ file は「中身は含めない」とだけ書かれる）。要約の後に 10.7 万字を読み直し続けることは、現実的でない。

##### 原因の見立て

1. 書き手は、いちばん近い見本と信号（前の chat、hook の文、利用者の発言の字面）に倣って書く。決まりをどこに置いても、近い見本に負けた。
2. 要る決まりが多く、散らばり、要約のたびに落ちる。書き手は、全部を当て直せない。
3. 訂正のたびに文と機械の照らしを足す手順が、2 を太らせ、hook を生んだ。`doc-enricher` の手順5 は、読める状態だったのに外れた誤りを構造上の問題とし、機械で止める案を返すと定めている（`.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes` の論点5 の決定）。

##### a の中身（直す向き）

書いた後に照らすのをやめ、書く直前に、要る物が目の前にある形にする。次の三つで一つの向きである。

1. 形は、記録から作って出す。議論の記録を保存した後に走らせる `inspect-discussion.mjs check` が、答えを待つ提示ごとに、示す chat の骨組み（議論の記録の file 名、論点と提案の番号、選択肢の記号、答え方の文）を記録から組んで出す。新しく立てた論点に「過去の作業の決定」の節がまだ無ければ、前の決定を引く script をその題で走らせた結果も出す。書き手は、この出力を土台に chat を書く。いちばん近い見本が、前の chat ではなく、記録から組んだ正しい形になる。止めないので、利用者には何も届かない。
2. 中身の決まりは、場面ごとの短い問いの一覧に絞る。論点を示す前に当てる問いを、利用者が実際に繰り返し正した問いから 7 個以内に絞り、`facilitate-discussion` の `SKILL.md` に置く。要約の後も文脈に残るのは `SKILL.md` の本文だけだからである。問いの候補は「本質的？脊髄反射じゃない？」「デファクトスタンダードか？」「無しにするのとちゃんとタメ張れる案出せよ」「効果あるの？」「今何が聞かれてる？」等である。長い file の失敗例は、問いが当たった時に引く参照に下げる。要約の後に読み直すのは、この一覧と、続ける所の手順の file だけにする。
3. 決まりを足す手順を、足す前に畳む形に変える。訂正が既にある決まりの外れなら、文も機械の照らしも足さず、作業の記録に残す。一覧の問いに当たらない訂正が続いた時だけ、一覧の問いを差し替える（数は増やさない）。`doc-enricher` の手順5、`escalate-plugin-skill-fix` の起動 gate、`prevent-recurring-corrections.md` の、機械で止める案を返す文も直す。

三つの具体的な形（script が出す行、一覧の問い、足す手順の文面）は、判断の材料として示したもので、この論点では合意しない。向きが決まった後に、子論点で一つずつ示す。

##### 比べる基準

1. 元の問題（各場面で要る決まりや資料を当てずに書く）に効くか（利用者の「各ケースで見なきゃいけないファイル群を参照しなきゃいけなかったときに、参照しないという愚行をおかしたんだよね」「元々改善したかったことはどう改善する？」）
2. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
3. 正すべき誤りを通す（偽陰性）のが減るか（「さらに言うと偽陰性も高そう」）
4. 書き手の注意を、照らされる所への応答に向けないか（「ヒットした内容も言葉尻を捉えたような指摘点ばかりだよね。そして、その部分だけを捉えて問題の分析したり」）
5. 手間（書き手が足した基準）

##### a. （推奨）書く直前に、要る物を目の前に出す（上の三つ）

- 基準1: 形と前の決定は、書き手が思い出さなくても目の前に出る。中身の決まりは、要約の後に読み直せる量になる。開いても当てない誤りに効くかは、確かめていない。
- 基準2: 出さない。止めず、利用者には届かない。
- 基準3: 形の外れと、前の決定の読み落としは減る見込み。中身の誤りは変わらない見込み。
- 基準4: 向けにくい。照らさない。ただし check の出力も近い信号になるため、出すのは骨組みと前の決定だけにする。
- 基準5: script と test の変更、一覧を作る論点、長い file を参照に下げる直し、足す手順の直し。この作業の残りの論点として数個。

##### b. 要約を合図に session を開き直し、議論の記録から続ける

- 基準1: 要約で落ちる物が無くなる。ただし前の作業では、読み直した直後にも外れた。
- 基準2: 出さない。
- 基準3: 要約の後の外れ（この作業の 4 回）は減る見込み。中身の誤りは変わらない見込み。
- 基準4: 向けない。
- 基準5: 開き直すたびに、別の実行として引き継ぐ手順（task-design の catch-up。元の依頼から設計を組み直して照らす）がかかる。この session なら 29 回。重い。

##### c. 重い論点だけ、示す前に書き手でない読み手（subagent）を通す（論点20 の提案4 を狭めた形）

- 基準1: 当てない。読み手が読むのは書いた提案である。
- 基準2: 出す。過去の 14 件で確かめると、利用者がそのまま合意した 5 件すべてに重い指摘を出した。
- 基準3: 一部は減る。正された 9 件のうち 3 件で、利用者の返事に近い指摘を出した。
- 基準4: 向ける。提案ごとに 2〜3 件の指摘が出て、書き手はその一つずつに応じる。
- 基準5: 一回 4〜6.5 分、約 9 万〜17 万 token。

##### d. 何も足さない（hook を消した今のまま）

- 基準1: 効かない。
- 基準2: 出さない。
- 基準3: 今のまま。前の作業の形の外れ（番号の書き漏れ、決まりに無い答え方の文、ローマ数字）が戻りうる。
- 基準4: 向けない。
- 基準5: 無し。

##### 推す理由

a だけが、前の作業で確かめた原因（いちばん近い見本に倣う）に、書き手の思い出しに頼らずに当たる。b は要約で落ちることには効くが、前の作業では読み直した直後にも外れており、引き継ぎの手間が重い。c は偽陽性が重く、書き手の注意を指摘への応答に向ける。d は形の外れが戻るのを防がない。

##### a でも残る問題

- 開いた決まりを、その場面の目的に当てて考えない誤り（この作業で利用者が中身を正した誤りの多く）は残る。中身を正すのは、利用者のままである。
- check の出力の骨組みに倣って書くかは、書き手次第である。
- 要約の後も `SKILL.md` の本文が残るのは、Claude Code のこの session で見たことである。Codex では確かめていない。
- 利用先の `AGENTS.md` の口調の決まりは、口調が崩れた時を、session を開き直すよう勧める合図にしている。この session で英語で三度答えた時、書き手は開き直しを勧めなかった。

#### 検討記録（論点30・イテレーション0）

##### 起点

論点20 の提案7 は、hook をやめると推し、元の問題の直し方を「この論点では決めない」とした。利用者は、hook をやめることに合意し、元の問題をどう直すかを問うた。

##### 確かめたこと

- 前の作業の原因の見立てと、採らなかった案: `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/handoff-input.md` の 1 の「根拠」と「採らなかった案と理由」と、同じ directory の `design.md` の TL;DR を読んだ。a を、前の作業が採らなかった三つ（毎ターン注入、要約の直後に読み直させる hook、決まりを `SKILL.md` へ移す）に当てた。a の 2 は決まりを `SKILL.md` へ移すが、守らせるためではなく、要約の後に読み直す量を減らすためであり、守られない回が残ることを限界に書いた。
- 読む物の量: `facilitate-discussion` の `SKILL.md`・`round-trip.md`・`iteration.md`・`route-to-cause-owner.md`・`templates/discussion_entry.md`・`templates/proposal-sections/README.md`、`docs/think_standards/making_and_choosing_options.md`、`docs/development_standards/development_flow/comparison_with_existing.md`、`docs/documentation_standards/referent_explicitness.md`・`everyday_wording.md`・`expression_notation.md`・`content_density.md`、`docs/common_standard/content_placement_policy.md`、`docs/development_standards/naming/README.md`、`skills/think-through/SKILL.md` の 15 file を `wc -l` と文字数で数えた（2,664 行、107,100 字）。2026-09-22 の commit（`a6e2485`）の同じ path は 963 行（その時に無かった file は 0 行）。2026-10-15 以降に、この 15 file を触った commit は 48 個。「やってしまいがち」の行は 42 個。
- 要約の回数: この session の記録（`.jsonl`）で、要約の行を数えた（29 回）。英語の返答 3 回は、どれも要約の直後の返答ではなく、要約の後の二つ目以降の返答だった（二つは hook の止めの直後）。英語の返答を、要約の直後のいちばん近い見本（英語の要約）から来たとは言えないため、原因の見立てには使わなかった。
- 要約の後の文脈: この session の要約の後の文脈で、起動した skill の `SKILL.md` は本文ごと載り、Read で読んだ file は「中身は含めない」とだけ書かれていた。

##### 過去の作業の決定（script で探した結果）

- 探した語: hook、問題、各場面、資料
- 当たった件数: 76 件
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-41-45.md` の論点41「skill構造reviewの開始に必要な入力と、不足時の扱いを定める」: 関係しない（skill の構造 review の入力の話）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-41-45.md` の論点43「構造reviewで使う共有指示文書は、全文を読むか、必要部分まで読むか」: 関係しない（構造 review の読む範囲の話。論点を示す時の読む量ではない）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-41-45.md` の論点45「別skillを呼ぶ箇所の構造reviewでは、呼出先をどこまで確認するか」: 関係しない（構造 review の話）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-31-35.md` の論点35「更新対象skillの、今回触らない処理にある構造問題も完了を止めるか」: 関係しない（構造 review の完了条件の話）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-41-45.md` の論点44「共有文書の別用途だけにある構造問題でも、今回の更新完了を止めるか」: 関係しない（構造 review の完了条件の話）
- `.design-records/2026/202611/20261122-raise-steering-autonomy/task-design-discussion/task-design-discussion-11-15.md` の論点12「pluginへの改善提案を保留した知らせが作業中に繰り返し出て思考を中断させる問題を、今回直すか」: 関係しない（保留の知らせの話）
- `.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点5「改善2（構造上の問題を反省として取り合わない）を、doc-enricher のどこに置き、近い所からどう辿るか」: 使う（原因の見立ての 3 と、a の 3 で直す `doc-enricher` の手順5 の、構造上の問題を機械で止める案に回す決まりの出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/implementation_review.md` の論点2「答え直した応答を、hook が止め続ける（一度止めたかの見分けが、hook の理由の行を読まない）」: 関係しない（消した hook の不備）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点1「論点を示す chat を、hook がどう見分けるか」: 使う（hook を作った時の見立てとして、上の「確かめたこと」で handoff-input と一緒に読んだ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion のどこに置くか」: 関係しない（消した hook の説明の置き場）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `inspect-discussion.mjs check` | 既にある script（使い方を変える。出力に骨組みと前の決定を足す） | `plugins/tumeda-dev/skills/task-design/facilitate-discussion/read-discussion.md` の 2（check で実論点・件数・順序・親子・索引を確かめる）と、この作業で check を走らせた出力（`problems` と `topic_count`） |
| `facilitate-discussion` の `SKILL.md` | 既にある skill（使い方を変える。場面ごとの問いの一覧を置く） | 同じ `SKILL.md`（428 行）の「workflow全体で守る不変条件」と「実行経路」 |
| `doc-enricher` の手順5 | 既にある手順（使い方を変える） | `plugins/tumeda-dev/skills/task-design/doc-enricher/SKILL.md` の「指示で直せることと、構造上の問題を分ける」 |
| `escalate-plugin-skill-fix` の起動 gate | 既にある手順（使い方を変える） | `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「起動gate」の三つ目 |
| `prevent-recurring-corrections.md` | 既にある手順（使い方を変える） | `plugins/tumeda-dev/skills/task-design/task-design/prevent-recurring-corrections.md` の 2 の `構造上の問題` |

##### この論点の決定で変わる design.md の節

TL;DR、完成後の姿（対象と読者の表の提案5・提案6 の行と、完成後の内容と構造の 5・6）、要件の MUST、付録の変更の実行区分。

#### 提案0へのフィードバック（論点30）

**結果:** 問い返し（a は、書き手が前提の資料を読むのは要らないと自分で判断した時もケアするか、と問われた。全部はケアしないと答え、ケアする所を広げる形をイテレーション1 で示す）

> aやったら、
> 勝手に前提資料読むの不要と自己判断した時もちゃんとケアしてくれる？

### イテレーション1（論点30）: 名前の表に書いた種類の標準も、check が目の前に出す

#### 提案1（論点30）

##### 問いへの答え

a がするのは、要る物を書き手の目の前に出すところまでである。目の前に出た物を読むか、当てるかは書き手の判断に残る。書き手が「要らない」と判断した時に出るかは、物によって違う。

| 書き手が要らないと判断した物 | a で目の前に出るか |
| --- | --- |
| 前の作業の決定 | 出る。「過去の作業の決定」の節が無い論点には、題で引いた結果を check が出す |
| 示す chat の形 | 出る。骨組みを check が記録から組む |
| 場面ごとの問いの一覧 | 出る。`SKILL.md` の本文にあり、要約の後も文脈に残る |
| 名前の表に書いた種類の標準（命名、置き場、濃さ等） | 出ない。書き手が開くか次第 |
| 名前の表に書いた既にある物（code、既にある file） | 出ない。書き手が開くか次第 |
| 名前の表に書かなかった物（案が何かを新しく名付けていると、書き手が気づかなかった等） | 出ない |

hook も、書き手が気づかなかった物は照らせなかった。気づかせようとして語を数えた所（新しい名前の数え方）は、file 名を新しい名前と数える等で読み違えた（論点23）。この作業で hook が止めた本当の外れの 4 回は、どれも名前の表に書いた種類の標準を、要約の後に開き直していなかった回である。

##### a' の中身

a に一つ足す。check が、議論の記録の「案に出る名前と、比べた既にある物」の表に書いた種類から、比べ方のカタログ（`docs/development_standards/development_flow/comparison_with_existing.md`）がその種類に名指す標準を出す。書き手が要らないと判断しても、目の前に出る。止めない。

出すのは、その保存で表に足した行の種類の標準だけにする。読み終えた標準を、保存のたびに出し直さないためである（利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」）。出し方の具体的な形は、向きが決まった後に子論点で示す。

##### a' でも残る穴

- 表に書かなかった物と、表に書いた既にある物（code、既にある file）は出ない。案が何を新しく作るかに書き手が気づかない誤りは、a' でも利用者が正す。
- 目の前に出た物を読むか、当てるかは書き手の判断に残る。読ませる仕組み（hook）は、読ませられたのが跡だけだった。

##### 比べる基準

1. 元の問題（各場面で要る決まりや資料を当てずに書く）に効くか。書き手が要らないと自分で判断した時を含む（利用者の「元々改善したかったことはどう改善する？」「勝手に前提資料読むの不要と自己判断した時もちゃんとケアしてくれる？」）
2. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
3. 正すべき誤りを通す（偽陰性）のが減るか（「さらに言うと偽陰性も高そう」）
4. 書き手の注意を、照らされる所への応答に向けないか（「ヒットした内容も言葉尻を捉えたような指摘点ばかりだよね」）
5. 手間（書き手が足した基準）

##### a'. （推奨）提案0 の a に、名前の表に書いた種類の標準を check が出すのを足す

- 基準1: 前の作業の決定、形、問いの一覧に加え、表に書いた種類の標準も、書き手の判断と関わりなく目の前に出る。この作業で hook が止めた本当の外れの 4 回は、この形で目の前に出る物だった。表に書かなかった物は出ない。
- 基準2: 出さない。止めず、利用者には届かない。
- 基準3: 要約の後に標準を開き直さない外れは、目の前に出る分だけ減る見込み。中身の誤りは変わらない見込み。
- 基準4: 標準の名前の一覧も、書き手の近い信号になる。表に足した行の種類だけに絞り、出し直さない。
- 基準5: a の手間に、カタログを読む処理が加わる。種類と標準の対応は、カタログの表から読む。

##### a. 提案0 の a のまま

- 基準1: 表に書いた種類の標準は、書き手が開くか次第になる。
- 基準2・4: a' と同じ。出す物が少ない分、近い信号も少ない。
- 基準3: 要約の後に標準を開き直さない外れは、今のまま残る。
- 基準5: a' より小さい。

##### b・c・d（提案0 のとおり）

- b. 要約を合図に session を開き直し、議論の記録から続ける: 要約で落ちる物は無くなる。ただし前の作業では読み直した直後にも外れ、開き直すたびに引き継ぎ（catch-up）がかかる。
- c. 重い論点だけ、示す前に書き手でない読み手（subagent）を通す: 過去の 14 件で、利用者がそのまま合意した 5 件すべてに重い指摘を出した。
- d. 何も足さない: 前の作業の形の外れが戻りうる。

##### 推す理由

利用者の問いの場合（書き手が要らないと判断した時）のうち、この作業で実際に起きた形（表に書いた種類の標準を開き直さない）を、止めずに目の前に出せるのは a' だけである。書き手が気づかなかった物と、目の前の物を当てない誤りは、どの案でも利用者が正す。

#### 検討記録（論点30・イテレーション1）

##### 起点

利用者は、a が、書き手が前提の資料を読むのは要らないと自分で判断した時もケアするかを問うた。

##### 確かめたこと

- hook が止めた本当の外れの 4 回（論点20 のイテレーション2 の表の「会話の要約の後に、標準の file を開き直さずに案を書いていた」の 4 回、同じ回の一覧の #5・#7・#12 等）は、どれも名前の表の種類（既にある置き場、新しい名前）か、提案の型の一覧・比べ方のカタログが名指す標準を、要約の後に開いていなかった回だった。
- 前の作業で語を数えて新しい名前を見つけようとした照らしは、この作業で file 名や記録の欄の名前を新しい名前と数えた（論点20 のイテレーション2 の一覧の #1・#8・#9・#13。論点23 で語を数えるのをやめた）。
- 消した hook は、カタログの表から種類ごとの標準を読む処理を持っていた。消す前の未 commit の直しは、この machine の一時 directory に patch として控えた（作業の記録には入れない）。

##### 案に出る名前と、比べた既にある物

推す案が新しく名付ける物は無い。使い方を変える既にある物は、イテレーション0 の表のとおりで、加えるのは比べ方のカタログ（`plugins/tumeda-dev/docs/development_standards/development_flow/comparison_with_existing.md` の「物の種類と、比べる既にある物」の表）を check が読むことである。

##### この論点の決定で変わる design.md の節

イテレーション0 のとおり。

#### 提案1へのフィードバック（論点30）

**結果:** 問い返し（hook で拾おうとしていた課題を a' で解決できるかを問われた。課題ごとに、hook と a' のどちらが拾うかを、イテレーション2 で示す）

> 今回hookでカバーしようとしていた課題はa'で解決できる？

### イテレーション2（論点30）: hook で拾おうとした課題ごとに、a' で解決するかを示す

#### 提案2（論点30）

##### 問いへの答え

全部は解決しない。ただし、hook も多くを解決していなかった。hook を作った前の作業で起きた誤り（`.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/handoff-input.md` の 1〜8）ごとに並べる。hook の欄は、消す前の hook の説明の「項目の一覧」と、論点20 のイテレーション2 で前の作業の場面に当てた結果による。

| hook で拾おうとした課題（前の作業で起きた誤り） | hook | a' |
| --- | --- | --- |
| 1. 重い論点を含む三つの論点を、重さを判定し直さずに一度に示した | 止めない見込みだった。組の数を記録の重さで数えるため、判定し直さないままの重さでは上限の内になる | 骨組みに、答えを待つ提示ごとの重さと判定した回を出す。判定し直すかは書き手次第で、解決しない |
| 2. 議論の記録の file 名も番号も書かずに、二つの問いを報告の形の chat に混ぜた | 名指しの無さは照らさなかった | file 名と番号は骨組みが記録から組む。報告の形に問いを混ぜることは防げない |
| 3. 決まりに無い答え方の文を、4 日で 39 回使った | 照らさなかった | 骨組みが決まりの答え方の文を出す。骨組みから書けば解決する |
| 4. 毎ターン決まりを注入していたのに、ローマ数字の記号で示した | chat の行の頭を照らして止めた | 骨組みは記録の a/b/c を使う。書き手が骨組みを使わずに書けば防げない。hook より弱い |
| 5. 既にある同じ種類の物と比べなかった | 名前の表の有無と、表の物と標準を開いたかを照らした | 表に書いた種類の標準を出す。比べるかは書き手次第で、解決しない。hook も開いた跡だけを照らした |
| 6. 前の作業の決定を読まなかった | 節の有無と、探した語で走らせ直した上位 10 件を照らした | 節が無ければ、題で引いた結果を出す。目の前に出るところまでは解決する。hook のような探した語の読み違えは無い |
| 7. 暗黙の婉曲表現を使った | 指示対象の標準を開いたかだけを照らした | 出ない。場面ごとの問いの一覧に入れるかは、子論点で決める |
| 8. 再発防止の案を、誤りが起きた場面の一つずつから作らなかった | 決まりの file を開いたかだけを照らした | 出ない。場面ごとの問いの一覧に入れるかは、子論点で決める |

まとめると、次のとおりである。

- a' が hook より多く拾う: 2 の名指し、3、6。
- hook より弱い: 4。
- どちらも解決しない: 1、5、7、8 の中身。hook が照らしたのは跡で、誤りそのものではなかった。
- この作業で hook が止めた本当の外れ（表に書いた種類の標準を、要約の後に開き直さなかった 4 回）は、a' で目の前に出る。

##### a' の中身（提案1 から変えた所）

提案1 の a' のとおりで、check が出す骨組みに、答えを待つ提示ごとの重さと判定した回を入れる（上の表の 1）。骨組みの具体的な形は、提案1 のとおり、向きが決まった後に子論点で示す。

- 1. 形は、記録から組んで出す。保存の後に走らせる `inspect-discussion.mjs check` が、答えを待つ提示ごとに、示す chat の骨組み（議論の記録の file 名、論点と提案の番号、重さと判定した回、選択肢の記号、答え方の文）を記録から組んで出す。新しく立てた論点に「過去の作業の決定」の節が無ければ、前の決定を引く script をその題で走らせた結果も出す。
- 2. 名前の表に書いた種類の標準も出す。その保存で表に足した行の種類について、比べ方のカタログがその種類に名指す標準を出す。
- 3. 中身の決まりは、場面ごとの短い問いの一覧（7 個以内）に絞り、`facilitate-discussion` の `SKILL.md` に置く。長い file の失敗例は、問いが当たった時に引く参照に下げる。
- 4. 決まりを足す手順を、足す前に畳む形に変える。既にある決まりの外れなら、文も機械の照らしも足さない。

##### 比べる基準

1. 元の問題（各場面で要る決まりや資料を当てずに書く）に効くか。hook で拾おうとしていた課題を含む（利用者の「元々改善したかったことはどう改善する？」「今回hookでカバーしようとしていた課題はa'で解決できる？」）
2. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
3. 正すべき誤りを通す（偽陰性）のが減るか（「さらに言うと偽陰性も高そう」）
4. 書き手の注意を、照らされる所への応答に向けないか（「ヒットした内容も言葉尻を捉えたような指摘点ばかりだよね」）
5. 手間（書き手が足した基準）

##### a'. （推奨）上の中身

- 基準1: 上の表のとおり。2 の名指し、3、6 は hook より多く拾い、4 は hook より弱い。1、5、7、8 の中身は解決しない。
- 基準2: 出さない。止めず、利用者には届かない。
- 基準3: 形の外れと、前の決定と標準の読み落としは減る見込み。中身の誤りは変わらない見込み。
- 基準4: 骨組みと標準の名前も書き手の近い信号になる。足した行の分と答えを待つ提示の分に絞る。
- 基準5: script と test の変更、問いの一覧を作る論点、長い file を参照に下げる直し、足す手順の直し。

##### b・c・d（提案0 のとおり）

- b. 要約を合図に session を開き直し、議論の記録から続ける: 要約で落ちる物は無くなるが、前の作業では読み直した直後にも外れ、開き直すたびに引き継ぎ（catch-up）がかかる。上の表の課題は、どれも要約の無い間にも起きうる。
- c. 重い論点だけ、示す前に書き手でない読み手（subagent）を通す: 過去の 14 件で、利用者がそのまま合意した 5 件すべてに重い指摘を出した。
- d. 何も足さない: 上の表の 2〜4 の形の外れが戻りうる。

##### 推す理由

hook を消して失うのは、4 の止めだけである。a' は、hook が照らしていなかった 2 の名指しと 3 を拾い、6 を読み違えずに拾い、この作業の本当の外れの 4 回を目の前に出す。1、5、7、8 の中身は、hook でも a' でも、利用者が正すままである。

#### 検討記録（論点30・イテレーション2）

##### 起点

利用者は、hook で拾おうとしていた課題を a' で解決できるかを問うた。

##### 確かめたこと

- hook が照らしていた物: 消す前の `plugins/tumeda-dev/hooks/validate-topic-presentation.md` の「項目の一覧」を、`git show HEAD:` で読んだ（重さと一往復に示す数、前の作業の決定、既にある物との比べ方、比べる基準、選択肢の記号、再発防止の案の作り方）。語の意味で決まる決まり（暗黙の婉曲表現、基準が利用者の言葉から引かれているか）は、hook で判断しないと書かれていた。
- 前の作業の場面に hook を当てた結果: 論点20 のイテレーション2 の表（前の作業 1 は止めない見込み、2 と 3 は照らさない、4 は止める、5〜7 は表・節と標準を開いたかを照らす）。
- 前の作業の誤りの一覧: `handoff-input.md` の 1〜8 の見出しと具体例。

##### 案に出る名前と、比べた既にある物

推す案が新しく名付ける物は無い。使い方を変える既にある物は、イテレーション0 と 1 の表のとおりである。

##### この論点の決定で変わる design.md の節

イテレーション0 のとおり。

#### 提案2へのフィードバック（論点30）

**結果:** 修正要求（a' は、問われるたびに部品を継ぎ足したパッチワークで、拾える範囲が狭く、価値があるかを問われた。a' を推すのをやめ、足すのではなく引く向きを、イテレーション3 で示す）

> パッチワークで問題解決に努めてるけど、このカバー率の低さで価値あるの？

### イテレーション3（論点30）: 仕組みを足すのをやめ、決まりを引く

#### 提案3（論点30）

##### a' の価値

低い。a' が拾うのは、形の外れ（番号の書き漏れ、答え方の文、記号）と、前の決定と標準を目の前に出すことである。形の外れの害は、前の作業の記録自身が「言い回し自体の害は小さい」と書いた程度である。利用者がこの作業で正し続けたのは中身の誤りで、a' はそこに届かない。

a' は、誤り一件ごとに仕組みを一つ足す形そのものである。提案0 から、問われるたびに部品を継ぎ足した（提案1 で標準の一覧、提案2 で重さ）。hook を生み、決まりを太らせたのと同じ型である。

##### 元の問題の見立てを改める

- 決まりが読まれない・当たらないのは、決まりが多すぎて埋もれるためである。論点を示すまでに当てうる決まりは、15 file で 2,664 行ある。3 か月前は 963 行だった。訂正のたびに失敗例が足され、42 個ある。この作業の誤りの多くは、決まりの file を開いた後に起きた。
- Claude Code の公式の手引き（https://code.claude.com/docs/en/best-practices）も同じことを書いている。
  - 「Keep CLAUDE.md short」の節: "If Claude keeps ignoring a line that *is* in `CLAUDE.md`, adding IMPORTANT probably won't fix it. Either the file has grown long enough that the line gets lost, or the line is a rule that can't have exceptions, in which case it belongs in a hook."
  - hook について: "a hook is for a rule with *zero* exceptions"、"if you have hooks for things that are only preferences, delete them and let Claude decide."
  - 削ることについて: "From there the work is mostly removing lines."、"The `CLAUDE.md` rule applies to skills too: only write down what Claude can't find on its own."
  - 「Keep cost and context down」の節: "If you don't need the history at all, a fresh session still costs less."。手引きの別の所（取得した道具の要約で読んだ。原文の字句は確かめていない）は、二度正して直らなければ文脈を消して始め直すよう勧め、焦点を絞った文脈の方が良い答えが出ると書いている。
- 消した hook は、例外の無い決まりではなく、判断の決まり（比べたか、読んだか、重さを判定したか）を照らしていた。手引きの言う hook の使いどころから外れていた。
- 訂正を文と仕組みに変える手順が、この太り方を作っている。`doc-enricher` の手順5 は、読める状態だったのに外れた誤りを構造上の問題とし、機械で止める案を返すと定めている。`escalate-plugin-skill-fix` の起動 gate と `prevent-recurring-corrections.md` も同じ所を指す。

##### a の中身

1. この作業で、訂正を文と仕組みに変える手順を直す。既にある決まりから外れた誤りには、文も、失敗例も、機械の照らしも足さない。機械で止めるのは、例外の無い決まり（言語、書き込む操作の禁止等）だけにする。直すのは `doc-enricher` の手順5、`escalate-plugin-skill-fix` の起動 gate、`prevent-recurring-corrections.md` の `構造上の問題`、`route-to-cause-owner.md` の再発防止の案の作り方である。
2. plugin の決まりを削る作業を、別の作業として切り出す。Claude が自分で分からないことだけを残し、失敗例の積み増しを畳み、場面ごとの決まりを少数に絞る。削る量が plugin 全体に及び、この作業（引き渡された改善の取り込み）の目的の外だからである。
3. a' は作らない。check の出力も、問いの一覧も足さない。

この向きを採ると、この作業の提案1〜3 の文面の論点（論点2・4・6）も、新しい節を足すより、既にある決まりへ畳む形で問い直すことになる。

##### 比べる基準

1. 元の問題（各場面で要る決まりや資料を当てずに書く）に効くか（利用者の「元々改善したかったことはどう改善する？」「パッチワークで問題解決に努めてるけど、このカバー率の低さで価値あるの？」）
2. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
3. 正すべき誤りを通す（偽陰性）のが減るか（「さらに言うと偽陰性も高そう」）
4. 書き手の注意を、照らされる所への応答に向けないか（「ヒットした内容も言葉尻を捉えたような指摘点ばかりだよね」）
5. 手間（書き手が足した基準）

##### a. （推奨）足すのをやめ、決まりを引く（上の中身）

- 基準1: この作業の中では効かない。削る作業の後に、決まりが埋もれにくくなる見込みである。中身の誤りが減るかは、確かめていない。足す向きは 3 か月試して、決まりを読んだ後にも誤りが起きた。
- 基準2: 出さない。
- 基準3: 削る作業の後に減る見込み。確かめていない。
- 基準4: 向けない。照らす物を作らない。
- 基準5: この作業では手順の文の直しが四か所。削る作業は別の作業で、大きい。

##### b. 提案2 の a'（書く直前に要る物を目の前に出す）

- 基準1: 形の外れと、前の決定と標準の読み落としにだけ効く。中身の誤りに届かない。
- 基準2: 出さない。
- 基準3: 形の外れだけ減る。
- 基準4: 骨組みと標準の名前も近い信号になる。
- 基準5: script と test、問いの一覧、参照へ下げる直し。決まりがさらに増える。

##### c. 何も足さない、何も引かない

- 基準1: 効かない。訂正のたびに決まりが足され続ける。
- 基準2・4: 出さない、向けない。
- 基準3: 今のまま。
- 基準5: 無し。

##### 推す理由

足す向き（hook、示す前の読み手、a'）は、どれも拾える範囲が狭いか偽陽性が重かった。公式の手引きも、無視される決まりへの手当ては、強めることでも仕組みを足すことでもなく、削ることだと書いている。この作業でできるのは、足し続ける手順を止めることまでで、削るのは別の作業にする。

##### a でも残る問題

- この作業の残りでは、決まりは今の量のままで、中身を正すのは利用者のままである。
- 削れば中身の誤りが減るかは、削る作業の後に、利用者に正される数で確かめるしかない。
- この session は 29 回要約された。手引きは、焦点を絞った新しい文脈の方が良い答えが出ると書く。利用先の `AGENTS.md` も、口調が崩れた時を開き直しの合図にしている。開き直すかは利用者が決める。

#### 検討記録（論点30・イテレーション3）

##### 起点

利用者は、a' が問われるたびに部品を継ぎ足したパッチワークで、拾える範囲が狭いことを指摘し、価値があるかを問うた。

##### 原因の分類

修正要求であり、`route-to-cause-owner.md` で原因を分けた。提案0 を問われた時、書き手は a に部品を足して答え（提案1）、次に問われた時も部品を足して答えた（提案2）。問いの字面（「ケアしてくれる？」「解決できる？」）に、拾う物を一つずつ足して応じ、a 全体の価値を問い直さなかった。いちばん近い信号に応じる、という原因の見立ての 1 と同じ形であり、この作業の成果物の作り方の誤りである。手順5（仕組みの効き目を疑われたら、折衷を作らずに場面へ戻る）は既にあり、当て損ねた。

##### 確かめたこと

- Claude Code の公式の手引き（https://code.claude.com/docs/en/best-practices）と、Agent Skills の手引き（https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices）を、web の page を読む道具で読んだ。引いた英文は、道具が原文のまま写した部分である。二度正して直らなければ始め直す、焦点を絞った文脈の方が良い答えが出る、の二つは、page の後半を道具が要約した部分にあり、原文の字句を確かめていない。Agent Skills の手引きは "Keep the `SKILL.md` body under 500 lines for optimal performance." と書き、長い file で決まりが無視されるとは書いていない。
- 決まりの量: イテレーション0 の「確かめたこと」のとおり。

##### 案に出る名前と、比べた既にある物

推す案が新しく名付ける物は無い。使い方を変える既にある物は、`doc-enricher` の手順5（`plugins/tumeda-dev/skills/task-design/doc-enricher/SKILL.md` の「指示で直せることと、構造上の問題を分ける」）、`escalate-plugin-skill-fix` の起動 gate の三つ目（`plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md`）、`prevent-recurring-corrections.md` の 2 の `構造上の問題`（`plugins/tumeda-dev/skills/task-design/task-design/prevent-recurring-corrections.md`）、`route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」である。

##### この論点の決定で変わる design.md の節

TL;DR、完成後の姿（提案5・提案6 の行と、内容と構造の 5・6）、要件の MUST と非目標、付録の変更の実行区分。

#### 提案3へのフィードバック（論点30）

**結果:** 問い返しと修正要求（提案3 の a で、hook で拾おうとしていた課題を解決できるかを問われた。「決まりを引く」「中身を正す」「手引き」の意味が分からないと返された。解決しないと答え、語を言い換えて、イテレーション4 で示し直す）

> 今回hookでカバーしようとしていた課題はこれで解決できる？
>
> あと、「決まりを引く」「中身を正す」「手引き」の意味がわからない

### イテレーション4（論点30）: a では課題は解決しないと示し、語を言い換えて示し直す

#### 提案4（論点30）

##### 問いへの答え

提案3 の a では、hook で拾おうとしていた課題（前の作業で起きた誤り 1〜8）は、この作業の中では一つも解決しない。a がするのは、訂正のたびに決まりの文や仕組みを増やす手順を止めることと、増えた決まりの文を削る作業を別の作業に回すことだけである。課題が減るかは、削った後に、利用者に誤りを指摘される回数で確かめるまで分からない。

hook を消した今は、hook を入れる前と同じ状態に戻った。違いは、ローマ数字の記号で示す誤り（前の作業の 4）を止める物が無くなったことだけである。

##### 語の言い換え

提案3 で使った語は、次の意味だった。提案4 では、言い換えた語で書く。

| 提案3 の語 | 意味 |
| --- | --- |
| 決まりを引く | plugin の skill と docs に書いた決まりの文（「〜する時は〜する」の文や、失敗例）を、足すのではなく削って減らすこと |
| 中身を正す | 書き手が出した提案の誤り（推す案、理由、比べ方の誤り）に利用者が気づき、指摘して直させること |
| 手引き | Anthropic が公開している Claude Code の公式文書の best practices のページ（https://code.claude.com/docs/en/best-practices） |

この語が伝わらなかったこと自体が、前の作業の 7（何を指すかを書かずに語を使う誤り）である。a でも、この誤りは防げない。

##### 比べる基準

1. hook で拾おうとしていた課題（前の作業の誤り 1〜8）を解決するか（利用者の「今回hookでカバーしようとしていた課題はこれで解決できる？」「パッチワークで問題解決に努めてるけど、このカバー率の低さで価値あるの？」）
2. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
3. 書き手の注意を、照らされる所への応答に向けないか（「ヒットした内容も言葉尻を捉えたような指摘点ばかりだよね」）
4. 手間（書き手が足した基準）

##### a. （推奨）決まりの文を増やす手順を止め、削る作業を別に切り出す（提案3 の a と同じ）

- この作業で直す物: 訂正から決まりの文や仕組みを増やす四つの手順（`doc-enricher` の手順5、`escalate-plugin-skill-fix` の起動 gate、`prevent-recurring-corrections.md`、`route-to-cause-owner.md` の再発防止の作り方）。既にある決まりから外れただけの誤りには、文も失敗例も機械で止める仕組みも足さない。機械で止めるのは、例外の無い決まり（会話の言語、書き込む操作の禁止等）だけにする。
- 別の作業に回す物: plugin の決まりの文を、Claude が自分では分からないことだけに削る作業。
- 基準1: この作業の中では解決しない。削った後に減るかは分からない。
- 基準2: 出さない。
- 基準3: 向けない。
- 基準4: この作業では手順の文の直しが四か所。

##### b. a に加え、論点を示す手順の決まりの文を、この作業の中で削ってみる

- 削る範囲: `facilitate-discussion` の `round-trip.md`・`iteration.md` と、そこから読む標準のうち、論点を示す時に当てる文。
- 基準1: この作業の残りの論点（論点1・2・4・6・9・15・16・17）で、利用者に誤りを指摘される回数が減るかを見られる。解決するかを、この作業の中で確かめられる。
- 基準2・3: a と同じ。
- 基準4: 大きい。削る文ごとに、残すかを利用者と決める。この作業がさらに長くなる。

##### c. 提案2 の a'（示す chat の形と、前の決定と、標準の名前を、議論の記録を照らす script が書き手に出す）

- 基準1: 前の作業の 2 の番号の書き漏れと 3 にだけ効く。他は解決しない。
- 基準2: 出さない。
- 基準3: script の出力も、書き手が応じる物になる。
- 基準4: script と test の変更。決まりの文はさらに増える。

##### d. 何もしない

- 基準1: 解決しない。訂正のたびに決まりの文が増え続ける。
- 基準2・3: 出さない、向けない。
- 基準4: 無し。

##### 推す理由

どの案も、この作業の中では課題を解決しない（b は、解決するかを確かめられるだけである）。それなら、少なくとも決まりの文が増え続けるのを止める a が、手間に対して得る物が大きい。b は、削れば課題が減るかをこの作業の中で確かめられるが、この作業を大きく延ばす。

#### 検討記録（論点30・イテレーション4）

##### 起点

利用者は、提案3 の a で hook で拾おうとしていた課題を解決できるかを問い、提案3 の三つの語の意味が分からないと返した。

##### 原因の分類

語が伝わらなかったのは、書き手が会話を短くするために、自分の頭の中の呼び名（引く、正す、手引き）を説明せずに使ったためである。`docs/documentation_standards/everyday_wording.md` と `referent_explicitness.md` は既にあり、当て損ねた。この作業の成果物の書き方の誤りであり、決まりの文は足さない（提案3 の a のとおり）。

##### 案に出る名前と、比べた既にある物

推す案が新しく名付ける物と、使い方を変える既にある物は、イテレーション3 の表のとおりである。b で削る範囲の file は、イテレーション0 の「確かめたこと」で数えた 15 file に入る。

##### この論点の決定で変わる design.md の節

イテレーション3 のとおり。b なら、`facilitate-discussion` の文書の変更も加わる。

#### 提案4へのフィードバック（論点30）

**結果:** 修正要求（別の作業へ切り出すことを、利用者は何度も止め、そのための決まりの file もある。切り出しは何の問題も解決せず、隠すことと先延ばしである、と正された。提案3・4 の a は採らない。解決の鍵と、この作業で直す方法を、イテレーション5 で示す）

> 何度同じことを言わせるの？
> 他の作業に切り出すのを何度止めた？そのためのファイルもあるくらい。
> そして、それを銀の弾丸のように発言してるけど何の問題も解決していない。解決のためのキーがxで、そのための方法としてどうしても作業の切り出しが必要ならともかく、やり方が見つからない。この作業から切り離そう、は隠蔽工作、問題の先延ばし。お前Anthropicの雄であるOpusなのにそんな稚拙なレベルなの？

### イテレーション5（論点30）: 解決の鍵を、書く瞬間に案を縛る決まりへ繋がることに置き、この作業で直す

#### 提案5（論点30）

##### 提案3・4 で起きたこと

- 提案3・4 は、決まりの文を削る作業を、この作業の目的の外だとして別の作業へ回した。`docs/development_standards/development_flow/work_scope.md` は、「今の作業の目的の外である」ことを切り出す理由にしないと定め、範囲を回す案を作る前に依頼の本懐を一文で言い、回す物が本懐に入らないかを確かめると定める。書き手は提案3・4 を作る前に、この file を開いていなかった。
- この決まりは、利用者が同じ誤りを正したことから作られた（利用先の作業の実装後の記録（2026-10-25）の「その場でしか気づけないものについて、小さければ拾って、たらい回しにしない」、plugin の作業（2026-12-13）の「度々出てくるtask-designのスコープ、どこまでこの設計で直すかってやつ」）。
- この作業の本懐: 引き渡された改善を取り込むこと。そのうち hook の不備（提案5・6）は、hook を作った元の問題（要る決まりを当てずに提案を書く）を直すことまでを含む。削る作業も本懐に入るため、この作業でやる。
- 書き手は、「別の作業へ回す」ことを、決まりのある判断だと気づかなかった。直し方を提案しているつもりで、範囲の判断をしていた。`work_scope.md` を読む指示は、task-design の Step 3 の 2（不確実性を選ぶ時）にあり、案を書く瞬間には無い。元の問題が、この往復でそのまま起きた。

##### 解決の鍵

**書く瞬間に、案がしていることを縛る決まりが、目の前にあること。**

- 案がすることの種類は少ない。決まりの文を足す、仕組みを足す・直す、既にある物を削る・折衷にする、別の作業や後の段へ回す、前例に倣う、新しい形を作る、新しい物を置く・名付ける、の数種類である。どの案も、このどれかをしている。
- 今の決まりは、手順の段ごと、過去に誤った場所ごとに散っている（論点を示すまでに当てうる 15 file、2,664 行、「やってしまいがちな行動」42 個）。書く瞬間に全部は読めないため、書き手は読む物を自分で選ぶ。決まりがあると気づかない判断ほど、選ばれない。
- 決まりを、案がすることの種類ごとに一か所へ集め、短い表にして、示す前の決まった一手間で毎回目の前に出せば、書き手は思い出さなくてよい。自分の案が表のどの行に当たるかを見分けるだけになる。思い出すより、並んだ物から見分ける方が外れにくい。

##### a の中身（この作業で直す）

1. 案がすることの種類ごとの表を作る。行ごとに、その種類の案を縛る問いを一〜二文で書き、詳しい決まりの file へ繋ぐ。どの案にも当てる行（自分で付けた呼び名を使っていないか、根拠に利用者の言葉を引いているか、chat の名指しと記号と答え方の文）も置く。
2. 議論の記録を保存した後に走らせる `inspect-discussion.mjs check` が、答えを待つ提案がある時に、この表を出す。書き手は、示す前に、自分の案を表の行に当て、当たった行の問いで案を直してから示す。止めないので、利用者には届かない。問いへの答えは、案の中身（回す理由、比べた定石、効く場面の数等）に出す。答えたことを示すためだけの跡は作らない。
3. 論点を示すまでに当てうる 15 file に散る「やってしまいがちな行動」42 個を、表の行へ振り分ける。行の問いに答えれば防げた物は、元の file から消し、行に例として一つ残す。行の問いで防げない物は、元の file に残す。
4. 訂正から決まりを足す手順（`doc-enricher` の手順5、`escalate-plugin-skill-fix` の起動 gate、`prevent-recurring-corrections.md`、`route-to-cause-owner.md` の再発防止の案の作り方）を、表の行の問いを直す形に変える。どの行にも当たらない誤りが出た時だけ、行を足す。訂正のたびに決まりの文が増える流れを止める。

表の行と文面、表の置き場と check の出し方、42 個の振り分け、四つの手順の文面は、向きが決まった後に子論点で示す。check の振る舞いを変える分は、beta 版で入れて確かめる。

##### 表の行の見込みと、拾う課題

判断の材料として示す行の見込みである。合意する物ではない。

| 案がすること | 縛る問い（見込み） | 詳しい決まり |
| --- | --- | --- |
| 1. 別の作業・後の段・利用者の判断へ回す | 依頼の本懐を一文で言い、回す物が本懐に入らないか。回す理由は三つの条件のどれか | `work_scope.md` |
| 2. 決まりの文・失敗例を足す | 既にある決まりから外れただけではないか。足さずに表の行の問いを直せないか | `doc-enricher` の手順5 |
| 3. 仕組み（hook、script、確かめる工程）を足す・直す | 起きた誤りの場面の一つずつに当てて、何件中何件を止めるか。書く側も同じことを守る形か。照らされるための跡を作らせないか | `route-to-cause-owner.md` の 5 |
| 4. 既にある仕組みや案を削る・折衷にする | 削った残りで、元の問題が直るか | `route-to-cause-owner.md` の 5 |
| 5. 前例・既にある作り・前の決定に倣う | 前例がそう作られた条件が今も成り立つか。前の作業が退けた案を使っていないか | `round-trip.md` の「根拠にする前例を探す」 |
| 6. 新しい形を作る（操作の印、守り方、手順） | 同じ問題の定石（端末の指針、公式の文書、既にある決まり）を確かめたか | `making_and_choosing_options.md` |
| 7. 新しい物を置く・名付ける | 既にある同じ種類の物を読んで比べたか | `comparison_with_existing.md` |
| 8. 推さない案を並べる | 推す案と張り合える強さか。何もしない案や削った案だけを相手にしていないか | `making_and_choosing_options.md` |

この表で、利用者がこれまで正した誤りがどの行の問いに当たるか。

| 正された誤り | 当たる行 |
| --- | --- |
| この作業: 論点2 の提案0（「howが稚拙すぎる」） | 6 |
| この作業: 論点19（「検証の方しか見ていない」） | 3 |
| この作業: 論点25 の提案0（「チャットに比べる基準を書かせることは本質的なの？」） | 3 |
| この作業: 論点20 の提案1・2・6（「hookは結局これ効果あるの？」「本当に表面のことだけ語ってない？」） | 3 |
| この作業: 論点20 の提案3（「無しにするのとちゃんとタメ張れる案出せよ」） | 4、8 |
| この作業: 論点20 の認識合わせ5（「今何が聞かれてる？」） | どの案にも当てる行（chat の名指し） |
| この作業: 論点30 の提案0〜2（「パッチワークで問題解決に努めてるけど」） | 3 |
| この作業: 論点30 の提案3・4（「この作業から切り離そう、は隠蔽工作」） | 1 |
| この作業: 論点30 の提案3 の語（「意味がわからない」） | どの案にも当てる行（呼び名） |
| 利用先の作業: 論点6（Enter が別の意図で押される） | 当たらない（画面の設計の段2 の問い。提案1 が受け持つ） |
| 利用先の作業: 論点16・21（× の見え方、閉じ方の定石） | 6 |
| 利用先の作業: 論点18（前例の条件） | 5 |
| hook を作った作業: 1（重さを判定し直さない） | 当たらない |
| hook を作った作業: 2〜4（名指し、答え方の文、記号） | どの案にも当てる行（chat の名指しと記号と答え方の文） |
| hook を作った作業: 5（既にある物と比べない） | 7 |
| hook を作った作業: 6（前の決定を読まない） | 5 |
| hook を作った作業: 7（暗黙の婉曲表現） | どの案にも当てる行（呼び名）に近いが、同じではない |
| hook を作った作業: 8（再発防止の案を場面から作らない） | 2、3 |

23 件のうち、行の問いに当たる物は 17 件、どの案にも当てる行に当たる物は 4 件（記号等の形の誤り）、当たらない物は 2 件である。

##### 比べる基準

1. hook で拾おうとしていた課題を、どれだけ直すか（利用者の「パッチワークで問題解決に努めてるけど、このカバー率の低さで価値あるの？」「今回hookでカバーしようとしていた課題はこれで解決できる？」）
2. 書き手が、前提の資料を読むのは要らないと自分で判断した時も効くか（「勝手に前提資料読むの不要と自己判断した時もちゃんとケアしてくれる？」）
3. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
4. 問題を先へ送らず、この作業で直すか（「この作業から切り離そう、は隠蔽工作、問題の先延ばし」）
5. 手間（書き手が足した基準）

##### a. （推奨）案がすることの種類ごとの表を作り、示す前に check が出す。散った失敗例を表へ畳み、決まりを足す手順を表の行を直す形に変える

- 基準1: 正された 23 件のうち 17 件が行の問いに当たる。問いに答えて直すかは、書き手に残る。
- 基準2: 読む物を選ぶ判断が無くなる。表は check が毎回出す。残るのは、自分の案がどの行に当たるかを見分ける判断である。見分け損ねも、表を見ずに示すことも起こりうる。
- 基準3: 出さない。止めない。
- 基準4: この作業で直す。
- 基準5: 表を作る、check の変更と test、42 個の振り分けと消し込み、四つの手順の文の直し。この作業の論点が増える。

##### b. 同じ表を、書き手でなく、示す前の読み手（subagent）に当てさせる

- 基準1: a と同じ行で拾う。読み手は、書き手が見落とした行も当てうる。
- 基準2: 書き手の判断を通らない。
- 基準3: 過去の 14 件で、利用者がそのまま合意した 5 件すべてに重い指摘を出した。表で問いを絞れば減るかは、確かめていない。
- 基準4: この作業で直す。
- 基準5: 提案ごとに 4〜6.5 分、9〜17 万 token かかる。

##### c. 表を作らず、散った失敗例を畳んで、15 file を短くするだけにする

- 基準1・2: 書く瞬間に案と決まりを繋ぐ物が無く、気づくかは書き手次第のまま。読む量だけが減る。
- 基準3・4: 出さない。この作業で直す。
- 基準5: a から表と check の変更を除いた分。

##### d. 何もしない（hook を消したまま）

- 基準1: 直さない。訂正のたびに決まりの文が増え続ける。
- 基準3: 出さない。
- 基準4: 直さない。

##### 推す理由

書き手が決まりを当て損ねる時は、案がしていることに決まりがあると気づいていない。a は、気づくことを思い出すことから見分けることに変え、それを読む物の選び方に依らずに毎回目の前に出す。散った決まりを表へ畳むので、量も減る。b は書き手の判断を外せるが、過去の当て方では偽陽性が重く、提案ごとの時間も大きい。a で残りの論点を進め、表の行に当たる誤りを利用者が正し続けるなら、b に切り替える。

##### a でも残る問題

- 書き手が、自分の案を表の行に当て損ねること、表を見ずに示すことは防げない。
- 決まりを知っていて当て損ねる誤り（読んでいたのに守れなかった）は、表で減るかが分からない。
- 確かめ方: この作業の残りの論点（論点1・2・4・6・9・15・16・17 と子論点）で、利用者に正された誤りを、表の行に当たる物と当たらない物に分けて数える。行に当たる誤りが続けば a は効いておらず、b へ移る。行に当たらない誤りは、行を足すかを問う。

#### 検討記録（論点30・イテレーション5）

##### 起点

利用者は、別の作業へ切り出すことを解決策のように示したことを正し、解決の鍵と方法を求めた。

##### 原因の分類

修正要求であり、`route-to-cause-owner.md` で原因を分けた。`work_scope.md` は既にあり、書き手は開いていなかった。開かなかったのは、自分の案が範囲の判断であると気づかなかったためである。`work_scope.md` へ繋ぐ指示は task-design の Step 3 の 2 にあり、案を書く瞬間には無い。この形は論点30 の元の問題そのものであり、この論点の答えで直す。決まりの文は足さない。

##### 確かめたこと

- `docs/development_standards/development_flow/work_scope.md` を開いて読んだ（「範囲の一部を別の作業へ回す案を作る前に、依頼の本懐…を一文で言い」「「今の作業の目的の外である」ことは、切り出す理由にならない」）。
- `work_scope.md` を指す所を、plugin の全体から `grep` で探した: task-design の `SKILL.md`（Step 2、Step 3 の 2、skill を編集する時の review）、`skill-update-review`、`implementation-feedback.md`、`incremental_consistency.md`、`starting_to_think.md`。どれも、案を書く瞬間ではなく、手順の段や不備に気付いた時に読ませる。
- 利用者の過去の訂正: `.design-records/` の引用から、切り出しに関わる物を `grep` で探した（利用先の作業 2026-10-25 の実装後の記録、plugin の作業 2026-12-13 の議論の記録）。
- hook を作った作業の `handoff-input.md` の 1: 書き手は決まりの文ではなく前の chat の形に倣う、要約の後も載る `SKILL.md` の文も守られなかった、毎ターン注入も同じ所で外れた。a は、決まりを注入して読ませるのではなく、保存の後の tool の出力（書き手がいちばん直近に見る物）として、案がしていることの種類から引ける形で出す点が違う。注入が外れた理由（決まりが他の文脈に埋もれ、前の chat の形が近い見本になる）が、a でも残るかは、上の確かめ方で見る。
- 正された誤りの一覧: この作業の議論の記録の応答欄、利用先の作業の論点16・18・21 と 6、hook を作った作業の `handoff-input.md` の 1〜8。

##### 案に出る名前と、比べた既にある物

| 新しい物 | 比べた既にある物 | 違い |
| --- | --- | --- |
| 案がすることの種類ごとの表 | `docs/development_standards/development_flow/comparison_with_existing.md` の「物の種類と、比べる既にある物」（案に出る物の種類から、比べる物と読む標準を引く表） | 同じ形（種類から決まりを引く）。引く元が、案に出る物ではなく、案がすることである |
| 同上 | `skills/task-design/facilitate-discussion/templates/proposal-sections/README.md`（提案の表示の型の一覧） | 型の一覧は、提案をどう見せるかを選ぶ。表は、案が何に縛られるかを引く |

表の file の名前と置き場は子論点で決める。その時に命名の標準と置き場の標準を当てる。

##### この論点の決定で変わる design.md の節

TL;DR、完成後の姿（提案5・提案6 の行と、内容と構造の 5・6 の「直し方」）、要件の MUST、付録の変更の実行区分（`facilitate-discussion` の check と test、15 file、四つの手順）。

#### 提案5へのフィードバック（論点30）

**結果:** 修正要求（表を見ないことが元の問題であり、提案5 の a はそこを直せないまま推していた、と正された。提案5 の a は採らない。書き手が見るかに依らずに表を当てる形を、イテレーション6 で示す）

> 表を見ないからこの問題が起きてるんでしょ。そこカバーできないのにokにするの？

### イテレーション6（論点30）: 表を、書き手が見るかに依らず、記録の保存で必ず動く照らし役にも当てさせる

#### 提案6（論点30）

##### 提案5 で起きたこと

- 提案5 の a は、表を出すところまでで、書き手が表を見て当てるかは書き手に残した。元の問題は、書き手が要る決まりを見ないことであり、a はそこを直していなかった。
- 書き手は、提案5 の表の 3 の行（仕組みを足す案は、起きた誤りの場面の一つずつに当てて、止めるか）を、提案5 自身に当てていなかった。当てれば、「表を見ずに示す」場面で a が止めないことが分かった。表を書いて目の前に置いても、書き手は当て損ねる。書き手の側だけに置く仕組みでは足りない、という実例である。

##### a の中身

1. 提案5 の a の 1・3・4 は残す。案がすることの種類ごとの表を作り、15 file に散る失敗例を表の行へ畳み、訂正から決まりを足す手順を、表の行の問いを直す形に変える。表は、書き手が書く時の決まりで、照らし役が照らす決まりでもある。両方が同じ表を使う。
2. 照らし役を、議論の記録を保存した時に必ず動く hook にする。Claude Code の agent hook（`type: "agent"`。subagent が Read 等で file を読み、`{ "ok": false, "reason": "..." }` を返す）を、`PostToolUse` で議論の記録への書き込みに絞って動かす。
   - 照らし役は、保存された答えを待つ提案を読み、各案が表のどの行に当たるかを決め、当たった行の問いへの答えが案の中身にあるかを見る。答えが無い行だけを返す。語の一致や開いた file の跡は照らさない。
   - 返し方は `continueOnBlock: true` とし、理由を書き手へ返して、その応答の中で直させる。利用者へ示す前に直すので、利用者には届かない。
   - 書き手が照らし役の指摘を当たらないと判断した時は、理由を検討記録に書いて示す。利用者は記録で判断を見られる。
3. 入れる前に、過去の提案で照らし役の精度を測る。照らし役に渡すのは、その提案を示した時点の記録だけ（提案と検討記録）とし、利用者の返事は渡さない。
   - 当てる提案: 利用者に正された物と、利用者がそのまま合意した物。
   - 入れる線: 正された物の多くで正された中身と同じ行を返し、合意された物ではほとんど返さないこと。数の線は、表の行が決まった後に、確かめる前に示して合意する。
   - 一回の時間も測る。
   - 線に届かなければ入れず、照らし役の問い方を直して測り直すか、論点を立て直す。
4. hook の振る舞いは、beta 版で入れて確かめる。

hook の条件（どの書き込みで動かすか）、照らし役への指示の文面、使う model、表の行と文面、42 個の振り分けは、向きが決まった後に子論点で示す。

##### 確かめた hook の仕組み

Claude Code の hook の文書（https://code.claude.com/docs/en/hooks）を、web の page を読む道具で読んだ。

- agent hook と prompt hook は、`PostToolUse` と `Stop` を含む event で使える。
- agent hook は、"spawn a subagent that can use tools like Read, Grep, and Glob to verify conditions before returning a decision"。返す形は `{ "ok": true }` か `{ "ok": false, "reason": "..." }` である。
- `PostToolUse` で `ok` が `false` の時は、既定では応答が終わり、理由が chat に警告として出る。"Set `continueOnBlock: true` to feed the reason back to Claude and continue the turn instead"。
- hook ごとの `if` は、tool の名前と引数を合わせて照らせる（例: `"Edit(*.ts)"`）。
- 使う model は `model` で指定できる。指定しなければ、Claude Code が裏の処理に使う model になる。
- 読めていない所: agent hook の既定の時間の上限、plugin の hooks の設定で agent hook を書けるか（plugin の hook の文書は読んでいない）。子論点で確かめる。

##### 比べる基準

1. 書き手が表や決まりを見ない時も効くか（利用者の「表を見ないからこの問題が起きてるんでしょ。そこカバーできないのにokにするの？」「勝手に前提資料読むの不要と自己判断した時もちゃんとケアしてくれる？」）
2. hook で拾おうとしていた課題を、どれだけ直すか（「パッチワークで問題解決に努めてるけど、このカバー率の低さで価値あるの？」）
3. 利用者に届く要らない止めや指摘（偽陽性）を出さないか（「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
4. 書く側と照らす側が同じ決まりを共有するか（「当たり前に守らなきゃいけないことを遂行する側も検証する側も共有してて」）
5. 問題を先へ送らず、この作業で直すか（「この作業から切り離そう、は隠蔽工作、問題の先延ばし」）
6. 手間と時間（書き手が足した基準）

##### a. （推奨）上の中身

- 基準1: 照らし役は、書き手が見るかに依らず、記録を保存すれば動く。書き手が記録を保存せずに示すことは、提案を記録に置いてから示す決まりの外れであり、この照らし役は拾わない。
- 基準2: 表の行に当たる誤り（正された 23 件のうち 17 件と、どの案にも当てる行の 4 件）を拾いうる。実際に拾うかは、3 の測りで分かる。
- 基準3: 照らし役の返しは書き手へ行き、利用者へは届かない。照らし役の偽陽性は、書き手の手間と提案の長さになる。偽陽性の多さは 3 で測る。
- 基準4: 同じ表を使う。消した hook は、書き手の決まりと違う物（開いた file、語）を照らしていた。
- 基準5: この作業で直す。
- 基準6: 保存のたびに照らし役の時間がかかる（未測定）。hook、照らし役の指示、test、表、振り分け、手順の直し、精度の測り。

##### b. 表を書き手に出すだけにする（提案5 の a）

- 基準1: 効かない。書き手が見るか次第。提案5 で、書き手は表を書いて目の前に置いても当て損ねた。
- 基準3・4・5: 出さない、同じ表、この作業で直す。

##### c. 示す前に、書き手が読み手（subagent）を起こして表を当てさせる

- 基準1: 効かない。起こすかが書き手次第である。
- 基準3: a と同じく利用者には届かない。

##### d. 照らし役も表も置かず、利用者が正すままにする

- 基準1・2: 効かない。
- 基準3: 出さない。

##### 推す理由

書き手が見ないことを直すには、書き手の判断を通らずに動く物が要る。消した hook は、その動き方は持っていたが、照らす物が書き手の決まりと違った（跡と語）。a は、動き方を残し、照らす物を書き手と同じ表の中身にする。b と c は、動き出すかが書き手次第で、元の問題を直さない。

##### a でも残る問題

- 照らし役の精度は分からない。過去に、書き手でない読み手に誤りを探させた時は、合意された 5 件すべてに重い指摘を出した。その時は、何を照らすかを決めずに誤りを探させた。a は表の行の問いだけを照らさせるが、それで偽陽性が減るかは、3 の測りで初めて分かる。
- 表に無い形の誤りは拾わない。
- 照らし役は書き手と同じ系統の model であり、同じ見落としをすることがある。
- 書き手が照らし役の指摘を退けることはできる。退けた理由は記録に残る。
- 提案を示すまでの時間が延びる。

#### 検討記録（論点30・イテレーション6）

##### 起点

利用者は、表を見ないことが元の問題であり、提案5 の a がそこを直さないまま推していたことを正した。

##### 原因の分類

修正要求であり、`route-to-cause-owner.md` で原因を分けた。提案5 の a は、書き手の側の手順だけで元の問題を直そうとし、元の問題の場面（書き手が見ない）に当てていなかった。書き手は表の 3 の行を自分で書きながら、自分の提案に当てなかった。この作業の成果物の作り方の誤りであり、この論点の答え（照らし役を、書き手の判断を通らずに動かす）で直す。決まりの文は足さない。

##### 確かめたこと

- hook の仕組み: 上の「確かめた hook の仕組み」のとおり。
- 過去の読み手の測り: 論点20 の認識合わせ5（14 件。正された 9 件のうち 3 件で利用者の訂正に近い指摘、合意された 5 件すべてに重い指摘、一回 4〜6.5 分）。

##### 案に出る名前と、比べた既にある物

| 新しい物 | 比べた既にある物 | 違い |
| --- | --- | --- |
| 照らし役の agent hook | 消した hook `validate-topic-presentation`（`git show HEAD:plugins/tumeda-dev/hooks/validate-topic-presentation.md`） | 消した hook は `Stop` の command hook で、開いた file と語を照らし、止めて書き手に答え直させた。a は `PostToolUse` の agent hook で、表の行の問いへの答えが案にあるかを照らし、書き手へ返して続けさせる |
| 同上 | 論点20 の提案4 の示す前の読み手 | 読み手は書き手が起こし、過去の訂正の形を広く探した。a は保存で必ず動き、表の行だけを照らす |
| 案がすることの種類ごとの表 | イテレーション5 の表のとおり | — |

hook の名前、表の file の名前と置き場は子論点で決める。その時に命名の標準と置き場の標準を当てる。

##### この論点の決定で変わる design.md の節

イテレーション5 のとおり。加えて、plugin の hook（`plugins/tumeda-dev/hooks/` と `plugin.json` の `hooks`）を作り直すことと、照らし役の精度の測り。

#### 提案6へのフィードバック（論点30）

**結果:** 問い返し（照らし役も、深く考えずに表を見させるために作るなら、消した hook と同じになる。当てたい物に当て、当てたくない物に当てずに作れるかを問われた。作れるとは言えないと答え、作るかを決める前に測ることを、イテレーション7 で示す）

> このように脊髄反射で深く考えもせず表を見るためにhookを作ったのが前回。同じ轍を踏まないで作れる？ ヒットさせたいやつにヒットさせられる？ヒットさせたくないやつに引っ掛けてノイズにならない？

### イテレーション7（論点30）: 照らし役を作るかを、過去の提案で測ってから決める

#### 提案7（論点30）

##### 問いへの答え

今は、作れるとは言えない。言えるだけの根拠が無い。

- 消した hook の轍: 消した hook の test は 27 件で、どれも書き手が作った入力だった。通すことを確かめた物は 6 件である。実際の過去の提案で、止めてはいけない物を止めないかは、入れる前に測っていなかった。入れた後、この作業で 22 回止め、推す案が変わった回は 0 回だった。提案6 の照らし役も、測らずに作れば同じことになる。
- 当てたい物に当てられるかは、疑う理由がある。提案5 は、自分の限界（表を見ずに示すことは防げない）を「a でも残る問題」に書いたうえで、a を推していた。「行の問いへの答えが案にあるか」を照らす照らし役は、提案5 を通す。止めるには、答えの中身が良いかを判断させる必要がある。
- 当てたくない物に当てないかも、疑う理由がある。答えの良さを判断させることは、論点20 の認識合わせ5 で読み手に誤りを広く探させた時と同じ広さの判断になる。その時、読み手は利用者がそのまま合意した 5 件すべてに重い指摘を出した。
- 当てたい物に当てる判断を広げるほど、当てたくない物にも当たる。二つは引っ張り合う。どこで両方を満たすかは、測らないと分からない。

##### a の中身: 作る前に測る

1. 照らし役への指示を、提案5 の表の行（見込み）から書く。
2. 測る提案は、表を作る時に見ていない過去の作業から取る。表は、この作業と利用先の作業と hook を作った作業で正された 23 件から引いたため、同じ 23 件で測れば当たるのは当然である。
   - 取る作業: plugin の `20261227-adopt-escalated-state-refetch-and-ui-scene-fixes`、`20261213-adopt-escalated-code-structure-norms`、`20261115-replace-english-jargon-in-outcome-sections`、`20261122-reorganize-shared-skill-references`。議論の記録の応答欄で、修正要求が 20 件、合意が 41 件ある。
   - 当てたい物: 修正要求の 20 件。測る前に、利用者の訂正の中身が表のどの行に当たるかを、書き手が一件ずつ決めて記録する。どの行にも当たらない物は、当たらなくても数えない。
   - 当てたくない物: 合意の 41 件から 20 件を、作業ごとに偏らないように取る。
   - 照らし役に渡すのは、その提案を示した時点の提案と検討記録だけである。利用者の返事と、その後の記録は渡さない。
3. 線（測る前に合意する）:
   - 当てたい物のうち、行に当たる物で、照らし役が同じ行を返した割合が 7 割以上。
   - 当てたくない物のうち、照らし役が何も返さなかった割合が 9 割以上（20 件中、返したのが 2 件以下）。
   - 一回の時間が 90 秒以内。
4. まず 10 件ずつ測り、線から大きく外れていれば、そこで止める。
5. 結果は、提案ごとに、照らし役が返した物と利用者の実際の返事を並べて、記録に置く。
6. 線に届けば、提案6 の照らし役の hook を作る論点へ進む。届かなければ、照らし役は作らない。その時は、表を書き手に出すだけにして利用者が最後の関門のままにするか、別の手を立てるかを、結果を見て論点にする。

##### 比べる基準

1. 当てたい物に当てられるかを、作る前に確かめるか（利用者の「ヒットさせたいやつにヒットさせられる？」）
2. 当てたくない物に当てないかを、作る前に確かめるか（「ヒットさせたくないやつに引っ掛けてノイズにならない？」）
3. 消した hook と同じ作り方をしないか（「このように脊髄反射で深く考えもせず表を見るためにhookを作ったのが前回。同じ轍を踏まないで作れる？」）
4. 手間と時間（書き手が足した基準）

##### a. （推奨）上の中身で測ってから決める

- 基準1・2: 表を作る時に見ていない実際の提案で、両方を測る。
- 基準3: 消した hook は、作った入力でしか確かめずに入れた。a は、入れる前に実際の提案で測り、線に届かなければ作らない。
- 基準4: subagent を最大 40 回起こす。前に読み手を起こした時は、一回 4〜6.5 分、9〜17 万 token だった。今回は、照らし役に提案と検討記録を直接渡し、file を探させないため、それより少ない見込みである。まず 10 件ずつで止められる。

##### b. 測らずに、照らし役は作らないと今決める

- 基準1・2: 確かめない。作らないので、ノイズも出ない。
- 基準3: 同じ轍は踏まない。書き手が表を見ないことは、利用者が正すままになる。
- 基準4: 無し。

##### 推す理由

照らし役が当てたい物に当て、当てたくない物に当てずにいられるかは、書き手の見込みで言えることではない。消した hook はその見込みで作られた。a は、作る前に実際の提案で両方を測り、届かなければ作らない。b は手間が無いが、書き手が見ないことを直す手を、確かめずに捨てる。

##### a でも残る問題

- 過去の提案で線に届いても、これからの提案で同じとは限らない。入れた後も、照らし役が返した物と利用者の返事を数え、線から外れれば外す。
- 修正要求の 20 件は、利用者がその時に正した物だけである。正されずに通った誤りは、当てたい物に入らない。
- 当てたい物の行を書き手が決めるため、決め方が甘いと、当たる割合が高く出る。決めた行は、照らし役を走らせる前に記録に置く。

#### 検討記録（論点30・イテレーション7）

##### 起点

利用者は、提案6 の照らし役も、消した hook と同じ作り方にならないか、当てたい物に当て、当てたくない物に当てずにいられるかを問うた。

##### 確かめたこと

- 消した hook の test: `git show HEAD:plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` で、`test(` の 27 件を読んだ。入力は test の中で作った記録と chat であり、実際の過去の提案は使っていない。「通す」「通る」と名付けた test、または何も出さないことを確かめる test は 6 件だった。
- 消した hook の働き: この作業で 22 回止め、推す案が変わった回は 0 回（論点20 の検討記録）。
- 過去の作業の応答欄の数: plugin と利用先の `.design-records/` の議論の記録を `grep` で数えた。上の四つの作業で、`**結果:** 修正要求` が 20 件、`**結果:** 合意` が 41 件。応答欄の書き方が違う作業は数えていない。
- 提案5 の「a でも残る問題」に、「表を見ずに示す」ことを防げないと書いていたことを、議論の記録で確かめた。

##### 案に出る名前と、比べた既にある物

推す案が新しく名付ける物は無い。測り方は、論点20 の提案4 の確かめ（読み手を 14 件に当てた）と比べた。違いは、表を作る時に見ていない作業から取ること、当てたくない物を 20 件に増やすこと、照らし役に表の行だけを照らさせること、線を測る前に合意すること、10 件で止められることである。

##### この論点の決定で変わる design.md の節

この提案の決定では、design.md の節は変わらない。測った結果で決める次の提案が、イテレーション6 の節を変える。

#### 提案7へのフィードバック（論点30）

**結果:** 合意（提案7 の a で、照らし役を作る前に過去の提案で測る。線は提案7 の 3 のとおりとし、subagent を最大 40 回起こすことにも合意した。測った結果はイテレーション8 に置く）

書き手は提案7 を初め英語で示し、利用者は「日本語にして」と返した。書き手は同じ中身を日本語で示し直し、subagent を起こしてよいかを最後の段落で問うた。利用者の返事:

> OK

英語で示したのは、この session で四度目である（論点30 の提案0 の「a でも残る問題」の四つ目と同じ形）。

### イテレーション8（論点30）: 測った照らし役は線に届かず、作らない。表をどう使うかを決め直す

#### 提案8（論点30）

##### 測った結果

測った提案と測る前に決めた行は `checker-backtest/cases.md`、照らし役への指示は `checker-backtest/checker-instructions.md`、提案ごとの結果は `checker-backtest/results.md` にある。

| 線（提案7 の 3） | 結果 |
| --- | --- |
| 当てたい物のうち、行に当たる物で、同じ行を返した割合が 7 割以上 | 10 件中 6 件（6 割）。届かない |
| 当てたくない物のうち、何も返さなかった割合が 9 割以上 | 10 件中 0 件（0 割）。届かない |
| 一回の時間が 90 秒以内 | 20 回中 18 回（44〜140 秒）。一回 4.4〜5.8 万 token |

二つの線に届かなかった。当てたくない物の 10 件すべてに指摘を返し、線から大きく外れたため、提案7 の 4 のとおり 2 回目（当てたい物 7 件、当てたくない物 10 件）は走らせていない。提案7 の 6 のとおり、照らし役は作らない。

##### 結果から読み取れること

1. 表の行は、利用者の訂正に当たる。表を作る時に見ていない四つの作業の訂正 20 件のうち、17 件が行に当たった（行 7 が 12 件、行 A が 2 件、行 1・6・8 が 1 件ずつ）。
2. 照らし役は、利用者の訂正の中身を、提案の文から見つけることがある。同じ行を返した 6 件は、どれも指摘が利用者の返事と同じ所を指していた。例えば、利用者の「横断するものはdocsに入ってないか？」に対し、照らし役は「skill に依らない規範の置き場である `docs/` の範囲と比べていない」と返した。
3. しかし、利用者がそのまま合意した提案にも、同じ強さの指摘を返した。合意された 10 件への指摘は 14 個で、行 8（推さない案が一番強い形でない）が 5 個、行 2 が 3 個、行 7 が 2 個だった。どの案にも、もっと強い相手の案や、比べていない置き場は考えられる。照らし役は、そのどれが利用者にとって問題かを見分けられなかった。
4. 外れた 4 件のうち 1 件は、逆向きの指摘だった。思考の標準に置く案を、利用者は「拙速にthink側に寄せれば良いと考える悪癖じゃない？」と正した。照らし役は「常に読まれるコアや AGENTS.md の案と比べていない」と返した。利用者は次の回で、AGENTS.md に置く案を「さらに抽象化して最大公約数すなよ。そんなことしたらAGENTS.mdが太ってしょうがないだろ」と退けている。指摘に従って直すと、利用者が退けた向きへ進む。
5. 照らし役は、書き手と同じ model が同じ表を当てた物である。違いは、書き手は利用者との会話を持ち、照らし役は持たないことである。書き手が示す前に表を自分の案へ当てる時（提案5 の a）に、3 と同じく合意される案まで直して重くするかは、測っていない。

##### 比べる基準

1. 利用者に届く要らない止めや指摘、要らない直しを出さないか（利用者の「偽陽性ばかり高くて、陽性でヒットしても効果があったことよりもノイズに辟易してる」）
2. 元の問題（書き手が要る決まりを見ない・当て損ねる）を直すか（「表を見ないからこの問題が起きてるんでしょ。そこカバーできないのにokにするの？」）
3. 手間（書き手が足した基準）

##### a. （推奨）照らし役は作らず、提案5 の a で進める。利用者が最後の関門のままであることを認めて選ぶ

- 中身: 提案5 の a の 1〜4 のとおり（案がすることの種類ごとの表を作り、check が書き手に出す。散った失敗例 42 個を表へ畳む。決まりを足す手順を、表の行の問いを直す形に変える）。
- 基準1: 照らし役の指摘は出ない。書き手が表を自分の案へ当てて、合意される案まで重くするかは、測っていない（読み取れること 5）。
- 基準2: 見ないこと・当て損ねることは塞がらない。測った限り、書き手でない読み手に塞がせると、合意される提案の全部に指摘が付いた。
- 基準3: 提案5 の a と同じ。

##### b. 照らし役を行 7（置き場・名前の範囲）だけに絞り、2 回目の 17 件で測り直す

- 1 回目で、行 7 の当てたい物 6 件のうち 4 件に行 7 を返し、当てたくない物 10 件のうち 2 件に行 7 を返した。線の手前である。1 回目の結果を見て絞るため、走らせていない 2 回目の 17 件で測る。
- 基準1: 測るまで分からない。
- 基準2: 届いても、拾えるのは行 7 に当たる訂正だけである。この作業・利用先の作業・hook を作った作業の 23 件では 1 件、四つの作業の 20 件では 12 件だった。
- 基準3: 17 回の測りと、hook の作り。入れた後は、提案を保存するたびに一回 1 分前後と約 5 万 token を使う。

##### c. 表を check で出さず、散った決まりを畳む索引にだけ使う

- 書き手に、示す前に表を当てさせない。決まりの量だけを減らす。
- 基準1: 出さない。
- 基準2: 直さない。決まりの量が減ると外れが減るかは、測っていない。
- 基準3: a から、check の変更を除いた分。

##### d. 何もしない（hook を消したまま。決まりも畳まない）

- 基準1: 出さない。
- 基準2: 直さない。訂正のたびに決まりの文が増え続ける。
- 基準3: 無し。

##### 推す理由

利用者が提案5 の a を退けた理由は、書き手が表を見ないことを塞げない点だった。それを塞ぐ照らし役を測ると、利用者が合意した提案の全部に指摘を返した。測った手の中に、見ないことを塞ぎ、しかもノイズの線を満たす物は無かった。残る選び方は、塞げないことを認めて表で決まりの量を減らす（a・c）か、塞ぐ範囲を置き場の誤りに狭めて測り直す（b）かである。a は、表の行が表を作る時に見ていない作業の訂正 17/20 に当たると確かめられ、書き手が表を当てる時は利用者との会話を持つ。b は測る価値があるが、届いても拾えるのは置き場の誤りだけで、保存のたびの費用が重い。

##### a でも残る問題

- 「表を見ないからこの問題が起きてるんでしょ」と正された所は、a でも塞がらない。利用者が最後の関門のままである。
- 書き手が表を当てて、合意される案まで重くするかは測っていない。確かめ方: この作業の残りの論点で、利用者に正された誤りを、表の行に当たる物と当たらない物に分けて数える（提案5 の a の確かめ方）。あわせて、提案が重い・情報が多いと返された回を数える。
- 照らし役は 1 回目の 10 件ずつだけで測った。2 回目を走らせても、当てたくない物の 0/10 が線（9/10 以上）に届くとは見込めないため、走らせていない。

#### 検討記録（論点30・イテレーション8）

##### 起点

利用者は提案7 の a（照らし役を作る前に過去の提案で測る）に合意した。

##### 測る前に決めたこと

- 表の行を、四つの作業の修正要求 20 件に、走らせる前に一件ずつ当てた（`checker-backtest/cases.md`）。17 件が行に当たり、3 件は当たらないとした。当たらない 3 件は走らせていない。
  - 行 7 には、置き場の範囲が中身と合わない訂正を当てた。根拠は、表の行 7 が指す `docs/development_standards/development_flow/comparison_with_existing.md` の「既にある置き場」の行（置き場の名前と入口の説明が約束する範囲、同じ並びの他の置き場の範囲と比べる）である。
- 照らし役への指示（`checker-instructions.md`）は、提案5 の表の行と、各行が指す決まりの file から一文ずつ引いて書いた。測る提案を読んだ後に足した文は無い。chat の名指し・記号・答え方の文の行は、記録の文からは照らせないため外した。
- 当てたくない物は、合意の 41 件から作業ごとに 5 件を乱数で取った。

##### 走らせ方

- Claude Code の subagent（general-purpose、model は呼び出し元と同じ Opus 5.5）を 20 回、並べて起こした。
- 一回ごとに、指示の全文と、その回の提案と検討記録（回の見出しから応答欄の手前まで）を続けた file を一つ作り、その file だけを読ませた。20 回とも、使った道具はその file を読む一回だけだった。利用者の返事とその後の記録は渡していない。

##### 結果

`checker-backtest/results.md` の表のとおり。当てたい物で同じ行を返したのは R09・R11・R12・R16・R22・R36 の 6 件、外れたのは R06（行 8 を返した）・R13（行 2）・R20（返さなかった）・R31（行 8 と 4）の 4 件だった。当てたくない物は 10 件すべてに 1〜2 個の指摘を返した。

##### この論点の決定で変わる design.md の節

TL;DR、完成後の姿（提案5・提案6 の行と、内容と構造の 5・6 の「直し方」）、要件の MUST、付録の変更の実行区分。a なら提案5 の a の検討記録に書いた節と同じ（`facilitate-discussion` の check と test、15 file、四つの手順）。

#### 提案8へのフィードバック（論点30）

**結果:** 合意（提案8 の a。照らし役は作らず、提案5 の a で進める）

利用者は先に、a の形を問い返した:

> aって結局どういう形だっけ？
> 偽陽性によるノイズ強いやつ？

書き手は chat で次を示した。a は照らし役を使わず、止めも利用者への指摘も出さない。記録を保存した後の check が表を書き手に出し、書き手が、当たる行の問いで案を直してから示す。失敗例 42 個を表へ畳み、決まりを足す手順を変える。書き手が表を自分の案に当てて、合意される案まで重くする恐れがあり、その時のノイズは重くなった提案として利用者に届く。それを避ける c もある。利用者の返事:

> じゃあaでいいや。
> とはいえ、結局必要な時に必要な資料を見ない事象はまだ防げてないから頻発すると思う。
> 今回ですら堂々巡りでhookを削除した少し後にhookを提案したくらい。

続けて利用者は、この失敗の記録を task-design の側に残すよう求めた（論点35 で扱う）:

> この惨敗記録はtask-design側に記録として残しておこう。
> 目的は同じ堂々巡りを提案しないため。
> あと、アウフヘーベンしたりしてブレイクスルーを見つけてくれるために案を温めるため。
>
> 初期衝動は〔利用先の repository〕での度重なる失敗劇。
> 対応としてフックを立てたら、偽陽性ヒットで不要なところで動きまくってノイズになった。火消しとしてフックを消したけど根本問題は解決してない。これを最初のバージョンとして失敗記録として書いてほしい。バージョンの付け方はv1でも、日付のタイムスタンプでも。

### 決定（論点30）

照らし役（書き手でない読み手、agent hook）は作らない。提案5 の a の表を、提案を書いた後、示す前に当てる自己レビューの仕組みとして置く。表は、hook を作った元の問題（各場面で要る決まりや資料を当てずに書く）の直し方ではなく、元の問題は解けていない（2027-01-01 に、論点31 の提案0 への利用者の返事「これって、今回の誤りを正すというより、提案後の自己レビューハーネスだって気付いた。これは今回の誤りとは別にちゃんと確立しなきゃいけないものだね」で置き直した。表の中身と作り方は変えていない）。元の問題の次の版は論点36 で扱う。

- 案がすることの種類ごとの表を作る。行ごとに、その種類の案を縛る問いを一〜二文で書き、詳しい決まりの file へ繋ぐ。どの案にも当てる行も置く。
- 議論の記録を保存した後に走らせる `inspect-discussion.mjs check` が、答えを待つ提案がある時に、この表を書き手に出す。止めない。書き手は示す前に、自分の案に当たる行の問いで案を直す。答えは案の中身に出し、答えたことを示すためだけの跡は作らない。
- 論点を示すまでに当てうる 15 file に散る「やってしまいがちな行動」42 個を、表の行へ振り分ける。行の問いに答えれば防げた物は元の file から消し、行に例として一つ残す。防げない物は元の file に残す。
  - （論点33 の決定の後の読み方）この項は取り下げた。表は問いも例も写さない形に決まり（論点31・論点32）、振り分けが要った理由が残らなかった。42 個は元の file に残す。
- 訂正から決まりを足す手順（`doc-enricher` の手順5、`escalate-plugin-skill-fix` の起動 gate、`prevent-recurring-corrections.md`、`route-to-cause-owner.md` の再発防止の案の作り方）を、表の行の問いを直す形に変える。どの行にも当たらない誤りが出た時だけ行を足す。
- 子論点: 表の行と文面（論点31）、表の置き場と名前（論点32）、check が表を書き手に出す形（論点44。論点32 を示す直前に、題に並んだ二つの問いを分けた。論点44 のイテレーション0 の検討記録）、42 個の振り分け（論点33）、四つの手順の文面（論点34）、hook と照らし役が外れた記録（論点35）、元の問題の次の版（論点36）。
  - （論点34 を分けた後の読み方）四つの手順の文面の子論点は、解けていない問題の記録への案内（論点34）と、自己レビューの表の行が指す問いを直す形（論点45）に分けた（論点34 のイテレーション0 の検討記録）。
- 版: check の振る舞いを変える分は、beta 版で入れて確かめる（利用者の「hookに関する子論点や、hookが意図した挙動しない時の追い修正をするときは修正後の挙動を確認したいからbeta.xでの適用を検討して」）。

判断の材料として示したもの（合意していない）: 提案5 の「表の行の見込み」の 8 行と、どの案にも当てる行。行と文面は論点31 で決める。

選んだ理由: 書き手が表を見ないことを塞ぐ照らし役を、表を作る時に見ていない四つの作業の提案で測ると、利用者がそのまま合意した 10 件すべてに指摘を返し、線（9 割は返さない）に届かなかった（イテレーション8）。見ないことを塞ぎ、ノイズの線も満たす手は、測った中に無かった。表の行は、同じ四つの作業の訂正 20 件のうち 17 件に当たった。

残る限界: 書き手が必要な時に必要な資料を見ない・当て損ねることは塞がらず、利用者が最後の関門のままである（利用者の「結局必要な時に必要な資料を見ない事象はまだ防げてないから頻発すると思う」）。書き手が表を自分の案に当てて、合意される案まで重くするかは測っていない。確かめ方: この作業の残りの論点で、利用者に正された誤りを表の行に当たる物と当たらない物に分けて数え、提案が重い・情報が多いと返された回も数える。
