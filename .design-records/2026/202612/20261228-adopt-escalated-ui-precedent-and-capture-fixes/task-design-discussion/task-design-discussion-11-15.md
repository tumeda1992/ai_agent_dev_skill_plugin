# 議論記録（論点11〜論点15）

## 論点11: 提案5 の直し方のうち、hook が「その往復で開いたか」を数える範囲

**ステータス:** 決定

**種別:** 修正要求

**重さ:** まとめて考える（利用者の前提への依存 中: 利用者の「読み終わってる時で背景わかってる時」が、往復の途中の要約の前に読んだ決まりまで含むかで、推す案が変わる。他は小。判定した回: イテレーション0）

**依存先:** 論点10（2026-12-29 に決定。この作業で拾う）

### イテレーション0（論点11）: 要約をまたいだ往復で、何を数えるかを比べる

#### 提案0（論点11）

##### 困ること

往復の途中で会話が要約されると、hook は、要約の前にその往復で開いた file を、開いていないと数えて止める。2026-12-29 に、二つの往復で起きた。

| 往復 | 利用者の発言 | 比べる物を開いた | 会話が要約された |
| --- | --- | --- | --- |
| 論点3 を示した往復 | 00:24「OK」 | 00:27（表の三つの file） | 00:30。00:33 に止められ、開き直した |
| 論点1・11・12 を示すこの往復 | 00:53「OK」 | 00:54〜00:56（論点11・論点1 の材料） | 00:56。今の hook のまま示すため、要約の後に開き直した |

hook の script `validate-topic-presentation.mjs` は、次のように動く。

1. session の記録を末尾から遡り、最後の要約の境目の行に着いたら読むのを止める。
2. 読んだ行の中で、往復の始まりを、今の発言の id（`prompt_id`）を持つ最初の行とする。
3. 要約の境目の直後に置かれる要約の文の行も、同じ id を持つ。往復の始まりが境目より前にあると、要約の文の行を往復の始まりとして読む。
4. 「その往復で開いたか」は、そこから後の行だけを数える。要約の前に開いた物は数えない。

比べ方の決まり `comparison_with_existing.md` の「比べ方」は、次の二つを分けている。

- 既にある物（code、記録）: 「案を作る往復ごとに開く。往復ごとに案が変わり、比べる物も変わるためである」
- plugin の標準: 「最後の session の要約の後に一度開いていればよい」

往復が要約をまたぐ時、hook は、往復ごとに開けばよい既にある物まで、要約の後に開いたかで照らしている。

直さないと: 案を作るのに読む物が多い論点ほど、往復の途中で要約されやすく、同じ止め方が続く。

##### 比べる基準

1. 読み終えて比べ終えた file を、読み直させないか（利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」から）
2. 要約で文脈から落ちた決まりを読み直さずに、案や chat を書く誤りを、止め続けるか（論点3 の診断で見た元の誤りと、前の作業の論点46 の理由から）
3. 「照らせなかった」の表示が増えるか（書き手が足した基準）

##### a. （推奨）表の既にある物は、往復の始まりまで遡って数える。標準は今のまま、最後の要約の後に開いたかを照らす

直す所は、hook の script の記録の読み方である。

- 往復の始まり（今の発言の id を持つ利用者の発言の行）が境目より前なら、境目を越えて、その行まで遡って読む。遡る量の上限 50 MB は変えない。
- 「その往復で開いたか」と、一度止めたかの見分けと、記録の最後の返答が合うかの見分けは、遡った往復の行で照らす。
- 「最後の要約の後に開いたか」は、今のまま、境目より後の行で照らす。
- 説明の file `validate-topic-presentation.md` の「最後の要約の後」の段落に、「その往復」は利用者の発言からこの応答までを指し、途中で要約されても数えることを足す。
- test `validate-topic-presentation.test.mjs` に、往復の途中に要約の境目がある case を足す。表の物は要約の前に開いても通り、標準は要約の前にしか開いていなければ止まる。

基準ごとの見え方:

- 基準1: 表の既にある物は、往復の中で開いていれば、要約をまたいでも止めない。標準は、往復の途中で要約されると、要約の後にもう一度開く手間が残る。
- 基準2: 止め続ける。
- 基準3: 増えない。
- 遡る量: 今日の二つの往復で、往復の始まりから境目までの記録は 0.39 MB と 0.29 MB だった。前の作業の論点39 の技術検証で、5.2 MB を 0.24 秒以下で読んでいる。

##### b. 往復が要約をまたいだ時は、表の既にある物を開いたかを照らさず、「照らせなかった」と知らせる

- 基準1: 止めない。
- 基準2: 標準は a と同じく止め続ける。ただし表の物を開かずに比べた案も、要約をまたいだ往復では通る。
- 基準3: 往復が要約をまたぐたびに、「照らせなかった」が画面に出る。

##### c. a に加え、標準も、その往復の中で開いていれば、要約の前でも数える

- 基準1: 一番読み直させない。
- 基準2: 往復の初めに標準を読み、途中で要約され、要約の後に chat を書く時も通る。chat に当てる決まり（指示対象、普段の言葉）が、文脈から落ちたままでも止めない。
- 基準3: 増えない。

##### 案ごとの違い

| 比べる基準 | a. 表の物だけ往復で数える | b. 表の物を照らさない | c. 標準も往復で数える |
| --- | --- | --- | --- |
| 1. 読み終えた file を読み直させないか | 表の物は読み直させない。標準は要約の後に開き直す | 読み直させない | 読み直させない |
| 2. 要約で落ちた決まりを読まずに書く誤りを止めるか | 止める | 止める（表の物は照らさない） | 往復の中の要約では止めない |
| 3. 「照らせなかった」の表示 | 増えない | 要約をまたぐたびに出る | 増えない |

##### 推す理由

- 比べ方の決まりが既にある物を「往復ごとに開く」とする理由は、往復ごとに案と比べる物が変わることである。要約をまたいでも、同じ往復の案は変わらない。a は、hook をこの決まりに合わせる。
- 標準を「最後の要約の後」で照らす理由は、説明の file にあるとおり、要約の前に開いた file の中身が要約で文脈から落ちることである。往復の中でも変わらない。論点3 で見た元の誤りは、要約で落ちた思考の標準を読み直さずに案を作ったことだった。c はこれを緩める。
- 利用者の「読み終わってる時で背景わかってる時」は、要約の後には当たらないと読んだ（論点10 で示した読み）。違えば c になる。

##### a でも残る限界

- 表の物を開いた後、比べた結果を議論の記録へ書く前に要約された時も、hook は通す。hook は、記録を書いたのが要約の前か後かを見分けない。
- 往復の途中で要約された時は、標準を要約の後にもう一度開く手間が残る。止められた時に読み直す文は、論点12 で絞る。

#### 検討記録（論点11・イテレーション0）

##### 論点を立てた経緯

論点10 で、提案5 をこの作業で拾うと決めた（2026-12-29）。この論点の初めの題は「提案5 の直し方（hook が「その往復で開いたか」を数える範囲と、止められた時の直し方の文）」だった。

題に並べた二つは、一つを外しても、もう一つへの答えが成り立つ。`facilitate-discussion` の `SKILL.md` の「decisionの境界を判定する」に従い、止められた時の直し方の文を論点12 に分け、題を直した。示すのはこの回が初めてで、題を直しても答えた人はいない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 5、要件、付録の変更の実行区分。

##### 調べたこと

- session の記録（この session の jsonl）で、往復の始まりと境目の行を確かめた。
  - 利用者の発言の行は `promptId` を持つ。00:53 の「OK」の行の id は、00:56 の境目の直後に置かれた要約の文の行と同じだった。
  - 論点3 を示した往復でも、利用者の発言（00:24）は境目（00:30）より前にあった。
- hook の script の `readTranscript` と `validateTopicPresentation` を読んだ。
  - `readTranscript` は、境目の行に着くと読むのを止める。
  - `validateTopicPresentation` は、読んだ行から `prompt_id` の最初の行を探し、そこからを往復の行とする。
  - `alreadyStopped` と `lastReplyMatches` も、境目より後の行で、最後の利用者の発言を探す。
- 往復の始まりから境目までの記録の大きさを測った。0.39 MB（論点3 の往復）と 0.29 MB（この往復）。二つの境目の間は 3.45 MB だった。
- test `validate-topic-presentation.test.mjs` の「開いたの数え方」の二つの case を読んだ。今は「最後の要約の前に開いた物は数えない」を、標準についてだけ確かめている。往復の途中に境目がある case は無い。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、直し方、hook、往復、範囲
- 当たった件数: 342 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（直し方と項目の一覧の置き場の決定。直し方の文は論点12 で扱う）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「hook の設定と script の置き場と名前」: 関係しない（hook の置き場と名前の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点20「決まりの文と hook の照らし方を一か所で保つ方法」: 使う（説明の file を、照らす項目の一覧の正にした決定。数える範囲を変える時は、説明の file の「最後の要約の後」の段落も一緒に直す）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点18「止めた理由の文の形」: 関係しない（止めた理由の文の形の決定。数える範囲を変えても、理由の文の形は変わらない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点9「重さの書き方と、hook が照らす一往復の数」: 関係しない（重さの書き方と一往復の数の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 使う（表の行の既にある物を、その往復で開いたかを照らすと決めた元の決定。直す照らし方の出どころとして）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 使う（表の既にある物を開いたかを、形で照らすと決めた決定。直す照らし方の出どころとして）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 使う（決まりの file を、最後の要約の後に開いたかを照らす形の元の決定。a で標準の照らし方を残す理由として）
- `.design-records/2026/202612/20261205-incorporate-escalated-improvements-from-infrastructure-capture/task-design-discussion.md` の論点2「設計の最初の往復で骨格への合意だけを問う決まりを、どこに置くか（提案1）」: 関係しない（骨格の論点の重さを決めた決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点6「hook が照らせない時の扱い」: 使う（照らせない時は止めずに知らせる決定。b は、往復が要約をまたいだ時にこの扱いを当てる。a でも、遡る量が 50 MB を超えた時はこれに従う）

上位 10 件の外で、同じ作業（20261227-adopt-escalated-chat-check-hook-and-presentation-fixes）の論点39 を引いた。hook が記録を最後の要約の境目まで遡ると決めた、直す範囲の元の決定である。選んだ理由は「照らす項目が読むのは、最後の要約の後の記録とその一部だけである」で、往復が要約をまたぐ時を見込んでいなかった。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `validate-topic-presentation.mjs` | hook の script（カタログに無い種類。使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `validate-topic-presentation.md` | hook の説明の file（カタログに無い種類。使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `validate-topic-presentation.test.mjs` | hook の test（カタログに無い種類。使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

#### 提案0へのフィードバック（論点11）

**結果:** 推す案 a に合意

> OK

論点1・論点11・論点12 をまとめて示した往復（論点12 は hook に止められて比べる基準を足し、示し直した）への返事であり、三つとも推す案（論点12 は仮決め）への合意と読んだ。

### 決定（論点11）

hook の script `validate-topic-presentation.mjs` は、往復の始まり（今の発言の id を持つ利用者の発言の行）が最後の要約の境目より前にある時、境目を越えて、往復の始まりの行まで遡って読む。遡る量の上限 50 MB は変えない。

- 「案に出る名前と、比べた既にある物」の表の物（と repository の文脈の path）を、その往復で開いたかは、遡った往復の行で照らす。一度止めたかの見分けと、記録の最後の返答が合うかの見分けも、遡った往復の行で照らす。
- 標準（カタログ、指示対象、普段の言葉、提案の型の一覧、種類の標準、比べる基準の決まり、再発防止の案の決まり）を開いたかは、今のまま、最後の要約の境目より後の行で照らす。
- 説明の file `validate-topic-presentation.md` に、「その往復」は利用者の発言からこの応答までを指し、途中で会話が要約されても数えることを書く。
- test `validate-topic-presentation.test.mjs` に、往復の途中に要約の境目がある case を足す。表の物は要約の前に開いても通り、標準は要約の前にしか開いていなければ止まる。

選択理由:

- 比べ方の決まり `comparison_with_existing.md` の「比べ方」は、既にある物を「案を作る往復ごとに開く」とし、その理由を、往復ごとに案と比べる物が変わることとする。要約をまたいでも同じ往復の案は変わらないため、往復の中で開いていれば足りる。この決定は、hook をこの決まりに合わせる。
- 標準を最後の要約の後で照らす理由は、要約の前に開いた file の中身が要約で文脈から落ちることであり、往復の中でも変わらない。論点3 で見た元の誤りは、要約で落ちた思考の標準を読み直さずに案を作ったことだった。利用者の「読み終わってる時で背景わかってる時」は、要約の後には当たらないと読み、この読みを推す理由に書いて合意を得た。
- 往復が要約をまたいだ時に表の物を照らさない案は、表の物を開かずに比べた案を通し、要約をまたぐたびに「照らせなかった」を画面に出す。

受け入れた限界:

- 表の物を開いた後、比べた結果を議論の記録へ書く前に要約された時も、hook は通す。hook は、記録を書いたのが要約の前か後かを見分けない。
- 往復の途中で要約された時は、標準を要約の後にもう一度開く手間が残る。

遡る量の測った値（2026-12-29 の二つの往復で 0.39 MB と 0.29 MB）は、判断の材料として示したもので、合意していない。

## 論点12: 提案5 の直し方のうち、hook に止められた時に決まりを読み直す文

**ステータス:** 決定

**種別:** 修正要求

**重さ:** 確かめるだけ（全て小。利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」と、説明の file の「最後の要約の後」の定義から導ける。判定した回: イテレーション0）

### イテレーション0（論点12）: 読み直す時を、要約の後に読んでいない時に絞る

#### 提案0（論点12）

##### 困ること

hook の説明の file `validate-topic-presentation.md` の「止められた時の直し方」の 1 は、止められるたびに決まりを読み直すことを求める。最後の要約の後に読み終えた決まりでも読み直すことになる。論点3 で止められた時、少し前に全文を読んだ比べ方の決まり `comparison_with_existing.md` を読み直した。

##### 比べる基準

1. 読み終えた決まりを、読み直させないか（利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」から）
2. 決まりに照らさずに文面だけを直す誤りを止める文が残るか（問いの種類から決まる基準。今の 1 の後半「読み直さずに文面だけを直さない」が防いでいる誤り）

##### a. （仮決め）1 を、最後の要約の後に読んでいない時だけ読む文に変える

```diff
-1. 理由の文の、外れた項目の「決まり」を開いて読み直す。読み直さずに文面だけを直さない。
+1. 理由の文の、外れた項目の「決まり」を、最後の要約の後に読んでいなければ開いて読む。読んでいれば読み直さない。どちらの時も、決まりに照らさずに文面だけを直さない。
```

- 根拠: 利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」。「最後の要約の後」は、同じ file の段落の定義（要約の前に開いた file の中身は、要約で文脈から落ちる）をそのまま使う。
- 2 は変えない。2 の「決まりの file を開いたかを照らされた時は、その file を開いて読み」は、その file を最後の要約の後に開いていない時にだけ当たるため、a の 1 と食い違わない。
- 基準1: 読み直させない。
- 基準2: 残る。

##### b. 1 を消し、読み直すかを書き手に任せる

- 基準1: 読み直させない。
- 基準2: 残らない。「文面だけを直さない」も一緒に消える。

##### c. 変えない

- 基準1: 止められるたびに読み直させる。
- 基準2: 残る。

#### 検討記録（論点12・イテレーション0）

##### 論点を立てた経緯

論点11 の初めの題から、止められた時の直し方の文を分けて立てた（論点11 の検討記録）。数える範囲（論点11）がどう決まっても、この文の答えは変わらないため、依存先を置かない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 5。

##### 調べたこと

hook の説明の file の「止められた時の直し方」を読んだ。1 は読み直しを無条件に求め、2 は決まりの file を開いたかを照らされた時に開いて読むことを求める。同じ file の「最後の要約の後」の段落が、要約の前に開いた file の中身は要約で文脈から落ちる、と定義している。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、直し方、hook、読み直
- 当たった件数: 262 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 使う（直し方の 1「決まりの在りかを読み直す」を決めた元の決定。変える文の出どころとして）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点18「止めた理由の文の形」: 使う（理由の文に、外れた項目ごとに決まりの在りかを書くと決めた決定。直し方の 1 が読む「決まり」は、ここから来る）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「hook の設定と script の置き場と名前」: 関係しない（hook の置き場と名前の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点20「決まりの文と hook の照らし方を一か所で保つ方法」: 使う（説明の file を照らす項目の一覧の正にし、決まりの文を写さないと決めた決定。直す文は説明の file の中で閉じる）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点6「hook が照らせない時の扱い」: 関係しない（照らせない時に知らせる決定で、止められた時の直し方ではない）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-26-30.md` の論点28「暫定指示は起動・再開・変更時に読むか、会話の各ターンでも読み直すか」: 関係しない（作業限定の暫定指示を読む時点の決定で、hook の決まりを読み直す時の話ではない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点1「論点を示す chat を、hook がどう見分けるか」: 関係しない（論点を示す chat の見分け方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 関係しない（カタログの中身の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 関係しない（カタログの種類に当たる案の照らし方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 使う（決まりの file を、最後の要約の後に開いたかを照らす形の元の決定。直し方の 1 の「最後の要約の後に読んでいなければ」の基準として）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `validate-topic-presentation.md` の「止められた時の直し方」 | hook の説明の file（カタログに無い種類。使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |

#### 提案0へのフィードバック（論点12）

**結果:** 案 a（仮決め）に合意

> OK

論点1・論点11・論点12 をまとめて示した往復（論点12 は hook に止められて比べる基準を足し、示し直した）への返事であり、三つとも推す案（論点12 は仮決め）への合意と読んだ。

### 決定（論点12）

hook の説明の file `validate-topic-presentation.md` の「止められた時の直し方」の 1 を、次の文に変える。2 と 3 は変えない。

```diff
-1. 理由の文の、外れた項目の「決まり」を開いて読み直す。読み直さずに文面だけを直さない。
+1. 理由の文の、外れた項目の「決まり」を、最後の要約の後に読んでいなければ開いて読む。読んでいれば読み直さない。どちらの時も、決まりに照らさずに文面だけを直さない。
```

選択理由: 利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」。「最後の要約の後」は、同じ file の定義（要約の前に開いた file の中身は、要約で文脈から落ちる）をそのまま使う。1 を消すと、決まりに照らさずに文面だけを直す誤りを止める文も消えるため、残す。2 の「決まりの file を開いたかを照らされた時は、その file を開いて読み」は、その file を最後の要約の後に開いていない時にだけ当たるため、新しい 1 と食い違わない。

## 論点13: 提案4 で、context から `作業の外へ残る書き込み` の欄が得られない時の `visual-inspector` の扱い

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全て小。仮決めは `visual-inspector` の `SKILL.md` の「repository固有入力」の既にある決まり（`appUrl` 等が得られなければ実行しない。推測しない）と実行手順の `blocked` の決まり、`maintenance-plugin-context` の「consumerの境界」から導ける。判定した回: イテレーション0）

### イテレーション0（論点13）: 欄が得られない時に、実行するか止まるかを決める

#### 提案0（論点13）

##### 困ること

論点8 の欄（名前は論点8 で決める。ここでは推す案の `作業の外へ残る書き込み` と、値の `persistentWrites` で書く）を足しても、今の利用先の context には欄が無い。`visual-inspector` が欄を求めると、`maintenance-plugin-context` が repository の文書から確かめて書き足す。確かめられなければ、欄は得られない（`unavailable`）。その時に操作を押してよいかが、決まっていない。

##### 比べる基準

1. 撮影で、作業を破棄しても残る所へ書き込まないか（提案4 の目的。[引き渡し入力](../handoff-input.md) の 4）
2. repository の事実を推測しないか（`visual-inspector` の `SKILL.md` の「URL、port、認証方法、browser helper、package manager、実行commandを推測しない」と、`maintenance-plugin-context` の `SKILL.md` の「必須文脈が`unavailable`なら、consumerは推測しない」）
3. 欄の無い今の利用先で、撮影が止まる範囲（書き手が足した基準）

##### a. （仮決め）操作を押す依頼では必須にする。得られなければ実行せず、`blocked` を返す

```diff
 # skills/task-design/visual-inspector/SKILL.md の「repository固有入力」

-`appUrl`、`authentication`、`artifactRoot`が得られなければ実行しない。設計の見本を撮る依頼では、`アプリ接続`を要らず、`artifactRoot`が得られなければ実行しない。URL、port、認証方法、browser helper、package manager、実行commandを推測しない。
+`appUrl`、`authentication`、`artifactRoot`が得られなければ実行しない。確認項目に操作（押す、入れる）がある依頼では、`persistentWrites`も得られなければ実行しない。設計の見本を撮る依頼では、`アプリ接続`と`作業の外へ残る書き込み`を要らず、`artifactRoot`が得られなければ実行しない。URL、port、認証方法、browser helper、package manager、実行command、書き込む先を推測しない。
```

あわせて、「設計の見本を撮る依頼」の「`アプリ接続`（`appUrl`、`authentication`）を要らない」を、「`アプリ接続`（`appUrl`、`authentication`）と`作業の外へ残る書き込み`（`persistentWrites`）を要らない」に直す。

- 根拠: 同じ節の既にある決まり（必要な値が得られなければ実行しない。推測しない）と、実行手順の「必須入力・環境・権限不足で実測できない時は`blocked`」。`visual-inspector` は、呼んだ担当（tasklist の実行役等）と別の会話（`context: fork`）で動き、利用者に直接問えないため、足りない値を呼んだ担当へ返す。呼んだ担当は、利用者に問うか、文書を示して欄を足してもらう。
- 基準1: 書き込まない。基準2: 推測しない。基準3: 操作のある依頼だけが、欄が足されるまで止まる。表示だけを撮る依頼と、設計の見本を撮る依頼は止まらない。
- 検査する一文: 「確認項目に操作（押す、入れる）がある依頼では、`persistentWrites`も得られなければ実行しない。」

##### b. 得られなければ、押す操作が出す要求のうち、書き込みと見える要求を全部差し替えて撮る

- 基準1: 見分けが正しければ書き込まない。読む method（GET 等）で書き込む API は見落とす。
- 基準2: どの要求が書き込むかを推測する。
- 基準3: 止まらない。ただし差し替えた操作は、押した後に残ることを確かめられない。

##### 既にある同じ種類の物と比べた結果

| 足す所 | 比べた既にある物 | 置いた理由 |
| --- | --- | --- |
| 「repository固有入力」の、欄が得られない時の一文 | 同じ段落の、`appUrl`、`authentication`、`artifactRoot` が得られなければ実行しない決まりと、設計の見本を撮る依頼の例外 | 同じ（skill が求める値が得られない時に、実行するかを決める所） |
| 「設計の見本を撮る依頼」の、要らない欄の一文 | 同じ文の `アプリ接続` を要らないとする決まり | 同じ（見本の依頼では動いている app に繋がないため要らない欄を挙げる所） |

#### 検討記録（論点13・イテレーション0）

##### 論点を立てた経緯

論点8 の初めの題が挙げた四つのうち、欄が得られない時の扱いを分けて立てた（論点8 の検討記録）。欄の名前がどう決まっても答えは変わらないため、依存先を置かない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 4。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、context、作業の外へ残る書き込み、visual-inspector
- 当たった件数: 278 件
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点2「雛形と、このrepository自身のinstanceをどう分けるか」: 関係しない（雛形と context の分け方の決定で、欄が無い時の扱いではない）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点4「汎用にした雛形に何を残すか」: 関係しない（雛形に残す物の決定）
- `.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/task-design-discussion.md` の論点3「どの skill をどの群に入れ、群をどう名付けるか」: 関係しない（skill の群の分け方の決定）
- `.design-records/2026/202611/20261122-reorganize-shared-skill-references/task-design-discussion.md` の論点6「model の対応表（`runtime-model-profiles.md`）の行き先」: 関係しない（model の対応表の置き場の決定）
- `.design-records/2026/202610/20261031-adopt-escalated-commit-practice-improvements/task-design-discussion.md` の論点8「escalate-plugin-skill-fix の取り込みの節と、context の Git 運用の記述をどうそろえるか」: 関係しない（commit の進め方の記述の揃え方の決定）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点7「repository の context は plugin が求めた情報の差し込み場所であり、repository の決まりを置く場所ではないことを、どこにどう書くか（引き渡し入力の 9）」: 使う（context は skill が求めた事実の差し込み場所とした決定。欄が無ければ skill が求め、`maintenance-plugin-context` が確認元から書き足す流れの前提）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点8「context の雛形の節の説明が、repository の決まりそのものを書くよう誘っていないか（引き渡し入力の 9 から出た確かめ）」: 関係しない（雛形の手引きの書き方の決定。論点8 で使う）
- `.design-records/2026/202611/20261120-incorporate-escalated-improvements-from-runtime-upgrade/task-design-discussion/task-design-discussion-1-5.md` の論点1「6「確認の途中で確認の対象を変えたら、最初からやり直す」を取り込むか、どこに置くか」: 関係しない（確認の途中で対象を変えた時の決定）
- `.design-records/2026/202612/20261206-add-ui-design-skill/task-design-discussion.md` の論点6「見本を撮る担当」: 使う（設計の見本を撮る依頼では、app に繋ぐ欄の `appUrl` と `authentication` を要らないとした決定。新しい欄も見本の依頼では要らない形に揃える）
- `.design-records/2026/202612/20261223-decide-who-acts-on-approvals-for-forked-executor/task-design-discussion.md` の論点4「`tasklist.md` を書く担当の決まりを、どう改めるか」: 関係しない（fork で動く実行役が返った後に `tasklist.md` を書く担当の決定で、入力が足りない時の扱いではない）

##### 調べたこと

- `visual-inspector` の `SKILL.md` は、呼んだ担当と別の会話（`context: fork`）で動く。「repository固有入力」は、`appUrl`、`authentication`、`artifactRoot` が得られなければ実行しないとし、値を推測しない。設計の見本を撮る依頼では `アプリ接続` を要らない。実行手順の 7 は、必須入力・環境・権限が足りず実測できない時を `blocked` とする。
- `maintenance-plugin-context` の `SKILL.md` は、instance に要求された section が無ければ、確認元から検証できる事実だけを書き足し、検証できなければ `unavailable` を返す。「consumerの境界」は、必須の文脈が `unavailable` なら consumer は推測せず、一般の手順へ縮退するか、必要な事実の提示を求めるとする。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `作業の外へ残る書き込み` | 新しい名前（どの種類の物でも）。論点8 で決める | — |
| `persistentWrites` | 新しい名前（どの種類の物でも）。論点8 で決める | — |
| `visual-inspector` の `SKILL.md` の「repository固有入力」「設計の見本を撮る依頼」 | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/visual-inspector/SKILL.md` |
| `maintenance-plugin-context` の `SKILL.md` の「consumerの境界」 | 既にある置き場（変えない。仮決めの根拠） | `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/SKILL.md` |

#### 提案0へのフィードバック（論点13）

**結果:** 仮決め a に合意

> ok

論点8・論点13・論点14 をまとめて示した往復への返事。この往復では hook に二度止められ、議論の記録を直して示し直した。案・比べる基準・仮決めの中身は変えず、論点13 の仮決めの根拠の一文の言い方だけを直した（「fork で動く子」「親へ返す」を「呼んだ担当と別の会話で動き」「呼んだ担当へ返す」に）。

### 決定（論点13）

`visual-inspector` は、確認項目に操作（押す、入れる）がある依頼では `persistentWrites` を必須にする。得られなければ実行せず、`blocked` を返す。表示だけを撮る依頼と、設計の見本を撮る依頼には要らない。

- `skills/task-design/visual-inspector/SKILL.md` の「repository固有入力」の段落を次に直す。
  > `appUrl`、`authentication`、`artifactRoot`が得られなければ実行しない。確認項目に操作（押す、入れる）がある依頼では、`persistentWrites`も得られなければ実行しない。設計の見本を撮る依頼では、`アプリ接続`と`作業の外へ残る書き込み`を要らず、`artifactRoot`が得られなければ実行しない。URL、port、認証方法、browser helper、package manager、実行command、書き込む先を推測しない。
- 同じ `SKILL.md` の「設計の見本を撮る依頼」の「`アプリ接続`（`appUrl`、`authentication`）を要らない」を、「`アプリ接続`（`appUrl`、`authentication`）と`作業の外へ残る書き込み`（`persistentWrites`）を要らない」に直す。
- `scripts/verification/validate-plugin.mjs` で「確認項目に操作（押す、入れる）がある依頼では、`persistentWrites`も得られなければ実行しない。」を検査する。

選択理由:

- 同じ節の既にある決まり（必要な値が得られなければ実行しない。推測しない）と、実行手順の「必須入力・環境・権限不足で実測できない時は`blocked`」に揃う。`maintenance-plugin-context` の「consumerの境界」も、必須の文脈が `unavailable` なら consumer は推測しないとする。
- `visual-inspector` は、呼んだ担当と別の会話で動き、利用者に直接問えないため、足りない値を呼んだ担当へ返す。呼んだ担当は、利用者に問うか、文書を示して欄を足してもらう。
- 採らなかった案: 欄が得られない時に、書き込みと見える要求を全部差し替えて撮る（どの要求が書き込むかを推測し、読む形の要求で書き込む API を見落とす）。

受け入れた限界: 欄の無い今の利用先では、操作のある撮影が、欄が足されるまで止まる。

## 論点14: 提案4 で、`visual-inspector` の標準ワンショット例（表示名を保存し、再読込で残ることを確かめる例）を、保存を差し替える repository でどう読ませるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全て小。仮決めは `visual-inspector` の `SKILL.md` の実行手順の `blocked` の決まりと、論点8 の手順の 3 から導ける。判定した回: イテレーション0）

### イテレーション0（論点14）: 例と、差し替えた操作の確かめ方を決める

#### 提案0（論点14）

##### 困ること

`visual-inspector` の `SKILL.md` の「標準ワンショット例」は、設定画面で表示名を保存し、再読込しても残ることを確かめる例で、次の決まりを持つ。

> 初期表示→操作→成功表示→再読込→artifact→`result.md`という検査の骨格は差し替えない。

保存の操作が `persistentWrites` に入る repository では、論点8 の手順の 3 で保存の要求を差し替えて押す。差し替えると保存は残らず、再読込で残ることは確かめられない。例を写す assistant は、骨格を差し替えない決まりと、差し替えて押す手順の間で迷う。

##### 比べる基準

1. 例を写す assistant が、保存を差し替える repository で、骨格の決まりと手順のどちらに従うかを迷わないか（文面を問う問いから決まる基準）
2. 差し替えて確かめられなかったことを、確かめたように報告しないか（`SKILL.md` の禁止事項「`failed`または`blocked`のresultに成功と読める総合結果を書かない」）

##### a. （仮決め）例に、検査用の DB に書き込む例であることと、差し替えた時の確かめ方を足す

```diff
 # skills/task-design/visual-inspector/SKILL.md の「標準ワンショット例」

 これは「設定画面で表示名を変更し、保存後も再読込で残る」ことを確認する例である。repository固有の値はcontextから受け取るが、確認単位directory、連番screenshot、`result.md`の構成はこのskillの型として保つ。
+
+この例の app は、保存を検査用の DB に書き込む（`persistentWrites`は「なし」）。保存の操作が`persistentWrites`に入る repository では、実行手順の 3 で保存の要求を差し替えて押す。差し替えた操作は残らないため、再読込で残ることを確かめる確認項目は`blocked`にし、理由（作業の外へ残る書き込みのため差し替えた）を`result.md`に書く。
```

- 根拠: 実行手順の 7「必須入力・環境・権限不足で実測できない時は`blocked`」と、禁止事項「`failed`または`blocked`のresultに成功と読める総合結果を書かない」。
- 基準1: 迷わない。骨格は保ったまま、差し替えた操作の確認項目だけを `blocked` にする。基準2: 報告しない。
- 検査する一文: 「差し替えた操作は残らないため、再読込で残ることを確かめる確認項目は`blocked`にし」。

##### b. 例は変えない

- 基準1: 迷う。骨格を差し替えない決まりに従って、保存を本物のまま押すことがある。
- 基準2: 差し替えて押した後の再読込を、確かめた結果として書くことがある。

##### 既にある同じ種類の物と比べた結果

| 足す所 | 比べた既にある物 | 置いた理由 |
| --- | --- | --- |
| 「標準ワンショット例」の冒頭の段落 | 同じ節の、context から受け取る値の一覧と、差し替えない骨格の決まり | 同じ（例を自分の repository に当てる時の読み方を書く所） |

#### 検討記録（論点14・イテレーション0）

##### 論点を立てた経緯

論点8 の初めの題が挙げた四つのうち、標準ワンショット例への注記を分けて立てた（論点8 の検討記録）。例を読み直すと、注記だけでなく、骨格を差し替えない決まりと、差し替えて押す手順が食い違うことが分かり、題を「どう読ませるか」にした。欄の名前がどう決まっても答えは変わらないため、依存先を置かない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 4。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、visual-inspector、標準、ワンショット、表示名、保存、再読込、差し替、repository
- 当たった件数: 345 件
- `.design-records/2026/202611/20261101-add-infrastructure-log-retention-standard/task-design-discussion.md` の論点1「ログの保存方針を、開発標準のどこに、どう書くか」: 関係しない（ログの保存方針の置き場の決定）
- `.design-records/2026/202612/20261212-keep-reusable-code-structure-catalog/task-design-discussion/task-design-discussion-11-15.md` の論点12「最初の型の file 名と、見出しと各見出しが扱う内容」: 関係しない（code の構造の型の file 名の決定）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-6-10.md` の論点8「原文抽出と全体検査を専用の読取専用scriptで行うか」: 関係しない（原文を抜き出す script の決定）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点2「雛形と、このrepository自身のinstanceをどう分けるか」: 関係しない（雛形と context の分け方の決定）
- `.design-records/2026/202611/20261129-incorporate-escalated-improvements-from-async-job-design/task-design-discussion/task-design-discussion-26-30.md` の論点27「提案5 の標準の構成（見出しと各見出しが扱う内容）と、当てる条件」: 関係しない（標準の見出しの構成の決定）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点4「汎用にした雛形に何を残すか」: 関係しない（雛形に残す物の決定）
- `.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/task-design-discussion.md` の論点3「どの skill をどの群に入れ、群をどう名付けるか」: 関係しない（skill の群の分け方の決定）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-21-25.md` の論点24「暫定指示の保存先を元作業のtemporary-overridesへ分けるか」: 関係しない（暫定指示の保存先の決定）
- `.design-records/2026/202611/20261120-incorporate-escalated-improvements-from-runtime-upgrade/task-design-discussion/task-design-discussion-1-5.md` の論点1「6「確認の途中で確認の対象を変えたら、最初からやり直す」を取り込むか、どこに置くか」: 関係しない（確認の途中で対象を変えた時の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点11「暗黙の婉曲表現の置き場と文面と、標準を開いたかの照らし方」: 関係しない（指示対象の決まりの置き場と文面の決定）

##### 調べたこと

`visual-inspector` の `SKILL.md` の「標準ワンショット例」を読んだ。例は `example/inspect.mjs` と `example/result.md` を指し、URL、helper、画面の path、label 等は context か親の入力で差し替えるが、「初期表示→操作→成功表示→再読込→artifact→`result.md`」の骨格は差し替えないとする。保存の書き込む先には触れていない。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `作業の外へ残る書き込み` | 新しい名前（どの種類の物でも）。論点8 で決める | — |
| `persistentWrites` | 新しい名前（どの種類の物でも）。論点8 で決める | — |
| `visual-inspector` の `SKILL.md` の「標準ワンショット例」 | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/visual-inspector/SKILL.md` |

#### 提案0へのフィードバック（論点14）

**結果:** 仮決め a に合意

> ok

論点8・論点13・論点14 をまとめて示した往復への返事。この往復では hook に二度止められ、議論の記録を直して示し直した。案・比べる基準・仮決めの中身は変えず、論点13 の仮決めの根拠の一文の言い方だけを直した（「fork で動く子」「親へ返す」を「呼んだ担当と別の会話で動き」「呼んだ担当へ返す」に）。

### 決定（論点14）

`skills/task-design/visual-inspector/SKILL.md` の「標準ワンショット例」の冒頭の段落の後に、次の段落を足す。

> この例の app は、保存を検査用の DB に書き込む（`persistentWrites`は「なし」）。保存の操作が`persistentWrites`に入る repository では、実行手順の 3 で保存の要求を差し替えて押す。差し替えた操作は残らないため、再読込で残ることを確かめる確認項目は`blocked`にし、理由（作業の外へ残る書き込みのため差し替えた）を`result.md`に書く。

`scripts/verification/validate-plugin.mjs` で「差し替えた操作は残らないため、再読込で残ることを確かめる確認項目は`blocked`にし」を検査する。

選択理由: 例の「検査の骨格は差し替えない」決まりと、論点8 の手順の 3（差し替えてから押す）の食い違いを、骨格を保ったまま、差し替えた操作の確認項目だけを `blocked` にすることで解く。根拠は、実行手順の「実測できない時は`blocked`」と、禁止事項の「`failed`または`blocked`のresultに成功と読める総合結果を書かない」である。採らなかった案: 例を変えない（骨格の決まりに従って保存を本物のまま押すか、差し替えた後の再読込を確かめた結果として書く）。

## 論点15: 提案4 の欄を、この repository 自身の context にも足すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全て小。この repository の context の既にある欄の書き方から導ける。判定した回: イテレーション0）

**依存先:** 論点8（2026-12-30 に決定。欄の名前は `作業の外へ残る書き込み`）

### イテレーション0（論点15）: この repository の context に欄を写すかと、写し方を決める

#### 提案0（論点15）

##### 困ること

論点8 で、雛形の `## visual-inspector` に `### 作業の外へ残る書き込み` を足すと決めた。
この repository の context（`.agents/skills/tumeda-dev-plugin-context.md`）は雛形を写して作られ、`## visual-inspector` は今、雛形と同じ `### アプリ接続` と `### 検査環境` を、書き方の説明（HTML の comment）だけで持つ。
新しい欄をこの context にも写すか、写すなら事実を書くかが決まっていない。

##### 比べる基準

1. 同じ `## visual-inspector` の他の欄と同じ形になるか（置き場を問う問いから決まる基準。同じ並びの他の置き場と比べる）
2. 書いた値が、雛形の書き方の説明の意味のまま読めるか（値を問う問いから決まる基準。書き方の説明の「なし」は「書き込む先が検査用の DB だけ」を指す）
3. 雛形を写して作った context が、雛形の見出しを持つか（書き手が足した基準。前の作業で写さなかった見出しの件は論点16）

##### a. （仮決め）見出しと書き方の説明だけを写し、事実は書かない

```diff
 # .agents/skills/tumeda-dev-plugin-context.md の ## visual-inspector

 ### 検査環境

 <!-- （略） -->
+
+### 作業の外へ残る書き込み
+
+<!-- （雛形と同じ書き方の説明） -->
```

- 根拠: 同じ節の `### アプリ接続` と `### 検査環境` は、この repository が application の code を持たないため（`## task-design` の `### ドメイン駆動設計の採用` に「なし。このrepositoryはapplicationのcodeを持たない。」とある）、書き方の説明だけを持つ。撮影で操作を押す app も無いため、新しい欄も同じ形になる。
- 基準1: 揃う。基準2: 値を書かないため割れない。基準3: 持つ。
- この repository で操作のある撮影を頼むと、論点13 の決定どおり、欄から値が得られず `blocked` になる。`### アプリ接続` も得られないため、今と同じく撮影の前に止まる。

##### b. 見出しと書き方の説明を写し、「- なし。このrepositoryはapplicationのcodeを持たない。」と書く

- 根拠: `## task-design` の `### 基盤の参考実装` と `### ドメイン駆動設計の採用` が、「なし」と理由を書いている。
- 基準1: 同じ `## visual-inspector` の二つの欄と揃わない。
- 基準2: 雛形の書き方の説明の「なし」は「書き込む先が検査用の DB だけ」を指し、app が無いことを指さない。「なし」が二つの意味で読まれる。
- 基準3: 持つ。

##### 案ごとの違い

| 比べる基準 | a. 見出しと書き方の説明だけ | b. 「なし」と理由も書く |
| --- | --- | --- |
| 1. 同じ節の他の欄と同じ形か | 同じ | 違う |
| 2. 値が書き方の説明の意味のまま読めるか | 書かない | 「なし」が二つの意味になる |
| 3. 雛形の見出しを持つか | 持つ | 持つ |

##### 既にある同じ種類の物と比べた結果

| 足す所 | 比べた既にある物 | 置いた理由 |
| --- | --- | --- |
| この repository の context の `### 作業の外へ残る書き込み` | 同じ `## visual-inspector` の `### アプリ接続`、`### 検査環境`（書き方の説明だけを持つ） | 同じ（雛形の欄を写した所） |

#### 検討記録（論点15・イテレーション0）

##### 論点を立てた経緯

論点8 の初めの題が挙げた四つのうち、この repository の context に欄を足すかを分けて立てた（論点8 の検討記録）。論点8 が決まり、案を作った。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 4、付録の変更の実行区分。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、repository、自身、context
- 当たった件数: 329 件
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点2「雛形と、このrepository自身のinstanceをどう分けるか」: 使う（雛形とこの repository の context を別の file にした決定。欄は雛形に足し、この repository の事実はこの repository の context に書く）
- `.design-records/2026/202611/20261129-incorporate-escalated-improvements-from-async-job-design/task-design-discussion/task-design-discussion-1-5.md` の論点4「提案4「新しい code の置き場を、その code 自身の責務で決める」を取り込むか、どこに置くか」: 関係しない（新しい code の置き場の決まりの決定）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-6-10.md` の論点8「このrepository自身の `AGENTS.md` にも、memoryを使わない節を足すか」: 使う（この repository 自身の AGENTS.md にも、配る見本と同じ範囲を持たせた前例）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点3「雛形を `maintenance-plugin-context` のdirectoryへ移すか」: 関係しない（雛形を置く directory の決定）
- `.design-records/2026/202611/20261129-incorporate-escalated-improvements-from-async-job-design/task-design-discussion/task-design-discussion-26-30.md` の論点27「提案5 の標準の構成（見出しと各見出しが扱う内容）と、当てる条件」: 関係しない（ドメイン駆動設計の標準の構成の決定）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点7「repository の context は plugin が求めた情報の差し込み場所であり、repository の決まりを置く場所ではないことを、どこにどう書くか（引き渡し入力の 9）」: 使う（context は skill が求めた事実の差し込み場所とした決定。雛形の欄が求めれば、この repository の事実を書く）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点8「context の雛形の節の説明が、repository の決まりそのものを書くよう誘っていないか（引き渡し入力の 9 から出た確かめ）」: 関係しない（雛形の手引きの書き方の決定）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点4「汎用にした雛形に何を残すか」: 使う（この repository の事実の行は、雛形でなくこの repository の context に置くとした決定）
- `.design-records/2026/202610/20261027-adopt-escalated-design-process-improvements/discussion.md` の論点1「task-design が依拠する repository context のテスト方針を、root README の検証規約に合わせるか」: 関係しない（context のテスト方針の中身の決定）
- `.design-records/2026/202612/20261220-adopt-escalated-naming-table-and-test-fixes/task-design-discussion.md` の論点5「plugin repository の `README.md` の運用契約にある、context が規約を置く場所だと読める文をどう直すか」: 関係しない（plugin repository の README の運用契約の文の決定）

##### 調べたこと

- `.agents/skills/tumeda-dev-plugin-context.md` の `## visual-inspector` は、`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` の同じ節と一字も違わない。`### アプリ接続` と `### 検査環境` は、手引きの HTML comment だけを持つ。
- 同じ context の `## task-design` の `### 基盤の参考実装` と `### ドメイン駆動設計の採用` は、雛形の手引きを写し、「- なし。」と理由を書いている。どちらも、雛形の手引きが「無ければ「なし」と書く」と求める欄である。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `作業の外へ残る書き込み` | 新しい名前（どの種類の物でも）。論点8 で決めた | — |
| この repository の context の `## visual-inspector` | 既にある置き場（使い方を変える） | `.agents/skills/tumeda-dev-plugin-context.md` |

##### 示し直す前に直したこと（2027-01-02）

この回は、論点2・4・6・15・16 をまとめて示した往復で答えを得なかった。示し直す前に、次の三つを直した。仮決め a は変えない。

- 利用者が意味を取れなかった語「手引き」を、「書き方の説明（HTML の comment）」に置き換えた（利用者の「「決まりを引く」「中身を正す」「手引き」の意味がわからない」）。
- 基準3 の「写さなかった見出しが hook の照らしを止めている件」という言い方を外した。hook は論点20 で消した。
- 示した時の c（写さない）を外した。基準1 と基準3 で劣り、a より良い所が無い（示す前の自己レビューの表の行7。`iteration.md` の「a/b/cを作るための弱い対抗馬…は作らない」）。

#### 提案0へのフィードバック（論点15）

**結果:** 合意（a）。論点6 提案1・論点15 提案0・論点16 提案0 をまとめて示した往復で、全部への合意として「OK」と答えられた

> OK

### 決定（論点15）

この repository の context（`.agents/skills/tumeda-dev-plugin-context.md`）の `## visual-inspector` の `### 検査環境` の後に、論点8 で雛形に足した `### 作業の外へ残る書き込み` の見出しと、雛形と同じ書き方の説明（HTML の comment）だけを写す。事実は書かない。

選んだ理由:

- 同じ節の `### アプリ接続` と `### 検査環境` も、書き方の説明だけを持つ。この repository は application の code を持たず、撮影で操作を押す app も無い。
- 「なし」と書く案（b）は、同じ節の他の欄と形が揃わず、雛形の説明では「なし」が「書き込む先が検査用の DB だけ」を指すため、「なし」が二つの意味に読まれる。

変更集合:

- context の `## visual-inspector` に、見出しと comment を足す。
- `design.md` の完成後の内容と構造の 4 の「この repository 自身の context に欄を足すか」と、付録の変更の実行区分を、この決定に合わせる。

