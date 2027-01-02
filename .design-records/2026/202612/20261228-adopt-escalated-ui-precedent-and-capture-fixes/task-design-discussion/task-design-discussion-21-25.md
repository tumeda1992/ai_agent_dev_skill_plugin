# 議論記録（論点21〜論点25）

## 論点21: 会話の要約の後に論点を示す前に、標準の file を開き直す工程と、開く file の一覧を、書く側のどこに置くか

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 一つずつ考える（波及 中: 置き場によって、論点27 で開く条件を揃える先と、hook の説明の file の「決まりの在りか」が変わる。利用者の前提への依存 中: 開く標準の一覧を書くか、手順の file に任せるかは、`SKILL.md` の大きさと、読み直す手間のどちらを重く見るかで変わる。他は小。判定した回: イテレーション0）

### イテレーション0（論点21）: 工程と一覧を置く所を、要約の後に読めるかで比べる

#### 提案0（論点21）

##### 困ること

2026-12-30 01:40 に、会話の要約（01:38）の後に論点8・13・14 を示し、hook に止められた（32 件）。
名前・置き場・文面の標準と、案の作り方の標準（`making_and_choosing_options.md`）を、要約の後に開いていなかった。
同じ日の論点1 の問い直しでも、要約の後に置き場と書き方の標準を開いておらず、止められた。

標準を読む工程は、書く側の手順の file に今もある（下の表）。
ただ、その手順の file も、要約で文脈から落ちる。
要約の後も文脈に残るのは、起動した skill の `SKILL.md` の本文だけである。
この会話の 2026-12-31 の要約の後にも、起動した skill の `SKILL.md` の本文は文脈に付いていた。手順の file（`iteration.md`、`round-trip.md`）と標準は付いていなかった。

その `SKILL.md`（`facilitate-discussion`）の「実行経路」は、手順の file を読む時点を次のように書く。

> 論点を立てた時、次に示す論点を選ぶ時、まとめた返事を受けた時に [round-trip.md](round-trip.md) 全文を読む。本体へ入る直前に [iteration.md](iteration.md) 全文を読む。
> （中略）
> 本体内の応答から次準備ではこの起動をやり直さない。

要約の後に本体の途中から続ける時は、「本体へ入る直前」にも当たらず、「やり直さない」と読める。
書き手は手順の file を読み直さず、手順の file にある標準を読む工程にも届かない。

比べ方のカタログ `comparison_with_existing.md` の「比べ方」に、「plugin の標準は、往復ごとに変わる物ではないため、最後の session の要約の後に一度開いていればよい。」がある。
これは開く頻度を述べる文で、いつ開くかの工程ではない。この file も要約で文脈から落ちる。

直さないと: hook は、論点20 の決定で、要約の後に標準を開いたかを照らし続ける。書く側に工程が無いまま、要約の後に示す論点は止められ続ける。
直さない案は、論点20 で退けた（案 c の理由。要約の後に標準を開いたかを外すと、hook を作るきっかけの三件と同じ形を止められない）。

##### 書く側の手順が今読む標準（判断の材料。合意を求めない）

| 工程 | 読む標準 | 工程が書いてある所 |
| --- | --- | --- |
| 内容を作り始める直前 | `docs/think_standards/making_and_choosing_options.md` | `iteration.md` の「判断材料を確かめ、検討記録を育てる」 |
| 検討記録を書く直前 | `docs/documentation_standards/expression_notation.md` | `iteration.md` の「内部検討を記録する」、`SKILL.md` の「discussionと既存の内部logを扱う」 |
| 提案を形にする時 | `templates/proposal-sections/README.md` | `iteration.md` の「提案または認識合わせを形にする」 |
| chat で示す直前 | `docs/documentation_standards/referent_explicitness.md`、`docs/documentation_standards/everyday_wording.md` | `iteration.md` の「保存した回を提示可能にする」 |
| 案が新しい物を作る・既にある物の使い方を変える時 | `comparison_with_existing.md` と、そのカタログが種類ごとに挙げる標準（命名の `naming/README.md`、置き場の `content_placement_policy.md`・`content_density.md` 等） | `task-design` の `SKILL.md` が `facilitate-discussion` へ渡す context |
| 認識齟齬・修正要求を扱う時 | `route-to-cause-owner.md` | `SKILL.md` の「実行経路」 |

hook が「最後の要約の後に開いたか」を照らす標準は、どれもこの表の中にある。
開く条件が違う物（hook はカタログをどの論点でも照らす、提案の型の一覧を認識合わせにも照らす等）は、論点27 で揃える。

##### 直す物（a の変更集合）

1. `skills/task-design/facilitate-discussion/SKILL.md` の「実行経路」の段落に、要約の後の時点を足す。

```diff
 選んだdecisionが認識齟齬または修正要求を扱うと判定した時と、consumerが決定を即時反映した後に [route-to-cause-owner.md](route-to-cause-owner.md) 全文を読む。
 本体内の応答から次準備ではこの起動をやり直さない。必須fileが読めなければ対象・理由・未同期範囲を示して停止し、記憶や要約で代行しない。
+会話が要約された後に作業を続ける時は、その前に、続ける所の手順のfile（論点を選ぶ・組む所なら [round-trip.md](round-trip.md)、本体なら [iteration.md](iteration.md)）を全文読み直す。
+読み直した手順のうち、要約の前に通った工程が読む標準は、最後の要約の後に開いていなければ開き、作っている提案・記録・chatに当て直してから続ける。標準には、手順のfileが名指す標準と、consumerが渡したcontextが名指す標準を含む。
+要約の前に読んだ中身は、要約で文脈から落ちるためである。最後の要約の後に開いた標準は、開き直さない。
```

2. hook の説明の file `hooks/validate-topic-presentation.md` の「最後の要約の後」の段落に、書く側の工程の在りかを足す。

```diff
-「最後の要約の後」は、session の記録で、会話が最後に要約された境目（要約が無ければ session の始め）より後を指す。要約の前に開いた file の中身は、要約で文脈から落ちるためである。
+「最後の要約の後」は、session の記録で、会話が最後に要約された境目（要約が無ければ session の始め）より後を指す。要約の前に開いた file の中身は、要約で文脈から落ちるためである。書き手が要約の後に手順の file と標準を開き直す工程は、[`facilitate-discussion` の `SKILL.md`](../skills/task-design/facilitate-discussion/SKILL.md) の「実行経路」にある。
```

変えない物: 手順の file（`iteration.md`、`round-trip.md`）、`comparison_with_existing.md` の「比べ方」の文、hook の script。
既にある物（code、議論の記録）を要約の後に開き直すことは求めない。比べた結果は議論の記録に残っており、往復の中で開いたかは論点11 の決定で要約をまたいで数えるためである。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 「実行経路」の、要約の後に読み直す四文 | 同じ段落の、`round-trip.md`・`iteration.md`・`record-recovery.md`・`route-to-cause-owner.md` を読む時点の文 | — | 同じ（手順の file を読む時点を変える時に、同じ段落で直す） | 同じ（内部の手順の file をいつ読むかを書く。足すのは、読む時点の一つ） |
| hook の説明の file の一文 | 同じ段落の「最後の要約の後」の定義の文、論点20 で足す節「照らす物を、書く側の手順に揃える」 | — | 同じ（hook を外す時に file ごと消す） | 同じ（照らす物の読み方を説明する。論点20 の決定の、項目ごとに書く側の工程を名指す形に当たる） |

##### 比べる基準

1. 要約の後に、何も開かずに工程を読めるか（利用者の「そもそも書く側に同じことを守らせて初めて検証して守れているかの判定が機能する」。守らせる工程は、守る時点で読めなければ守れない）
2. 開く標準の名前を、一か所に書くか（`content_density.md` の「正本の内容を写す」。二か所に書くと、手順の読む標準が変わった時に片方が古くなる）
3. 足す中身が、置き場の受け持つ範囲に入るか。誰がいつ使うか（置き場を問う時の基準）
4. `SKILL.md` がどれだけ大きくなるか（書き手が足した基準。`SKILL.md` は起動のたびに全文が読まれ、要約の後も文脈に付く）

どの案でも、最後の要約の後に開いた標準は開き直させない（利用者の「読み終わってる時で背景わかってる時に読み直せ、は自明だからいらない」）。

##### a. （推奨）`SKILL.md` の「実行経路」に要約の後に読み直す時点を足し、開く標準は手順の file に任せる

上の「直す物」のとおり。開く標準の一覧は新しく書かず、手順の file と consumer の context が今名指している所を一覧とする。

- 基準1: 読める。`SKILL.md` は要約の後も文脈に付く。そこから手順の file へ、手順の file から標準へ辿る
- 基準2: 一か所。標準の名前は、今の手順の file と context にだけある
- 基準3: 入る。「実行経路」の段落は、内部の手順の file をいつ読むかを書く所で、足すのは読む時点の一つ
- 基準4: 四文（約 270 字）

##### b. a に加え、`SKILL.md` に開く標準の一覧を書く

a の四文の後に、上の表の標準を条件ごとに並べる（いつも開く標準、名前の表がある時、案が二つ以上ある時、認識齟齬の時）。

- 基準1: 読める。手順の file を開かずに、開く標準が分かる
- 基準2: 二か所。`SKILL.md` の一覧と、手順の file・context の名指しが並ぶ
- 基準3: 一部が入らない。読む時点は入るが、標準の一覧は手順の file が持つ中身の写しになる
- 基準4: 約 1,000 字

##### c. 開く標準の一覧を hook の説明の file に置き、`SKILL.md` から指す

`SKILL.md` に「要約の後は、hook の説明の file が挙げる標準を開く」と一文を書き、一覧は hook の説明の「項目の一覧」の「決まりの在りか」から引く。

- 基準1: 工程は読める。一覧は hook の説明の file を開いて読む
- 基準2: 二か所。hook の説明の一覧と、手順の file の名指しが並ぶ
- 基準3: 入らない。hook の説明の file は照らす物を説明する所で、書き手が何を読むかを決める所ではない。論点20 の決定（照らす物を書く側の手順から作る）と逆の向きになる
- 基準4: 一文

##### d. `SKILL.md` を変えず、`comparison_with_existing.md` の「比べ方」の文を工程にする

「最後の session の要約の後に一度開いていればよい」を、「会話が要約された後に論点を示す時は、示す前に、カタログが挙げる標準を開く」に変える。

- 基準1: 読めない。`comparison_with_existing.md` も要約で文脈から落ちる。12-30 01:40 に起きたのはこの形である
- 基準2: 一か所
- 基準3: 入る（比べ方の頻度を書く所）。ただ、案の作り方の標準と原因の分け方の file はカタログの外で、この文から届かない
- 基準4: 変えない

##### 推す理由

- 要約の後も文脈に残るのは、起動した skill の `SKILL.md` だけである。工程がそこに無いと、書き手は工程に届かない（d が当たる）。
- 開く標準は、手順の file がその工程の直前に今も名指している。a は、その手順を読み直させるだけで、標準の名前を新しく写さない。b と c は名前を二か所に書く。
- 読む時点は `SKILL.md` に置き、工程の中身は手順の file に置く分け方は、2026-11-22 の作業の論点30（入口で守る約束は `SKILL.md` に残し、手順は別の file へ送る）と同じ形である。
- 前の作業の論点31 は、書き手の側で別の agent に読ませる案を、「要約の後に skill の手順が読めなくなる」として退けた。a は、要約の後も読める `SKILL.md` から、読めなくなった手順の file を読み直させる。

##### a でも残る限界

- 書き手は、要約の前にどの工程まで通ったかを、要約の文から読む。要約の文から言えない時は、手順の file の頭から工程を当てる。
- hook が開いたかを照らす条件と、手順が標準を読む条件の違いは残る。論点27 で揃える。

##### 含めないもの

- 開く条件を揃えること（論点27）。
- hook が開いたかを照らす標準が、手順の file の名指す標準に含まれるかを、`scripts/verification/validate-plugin.mjs` で照らすこと。入れるかは論点27 で決める。

#### 検討記録（論点21・イテレーション0）

##### 起点

論点20 の決定（2026-12-31）で、hook の項目を書く側の手順に揃える一般則を書き、今の項目の直しを子論点に分けると決まった。論点20 の提案0 の表で、「標準の file を最後の要約の後に開いたか」は書く側に工程が無い項目とし、この論点で直すとした。

この論点の題は、工程と一覧の二つを並べている。SKILL.md の「decisionの境界を判定する」の問い（一つを外しても、残りへの答えが成り立つか）を当てた。一覧の置き場は、工程を置く所から辿れるかで決まり、工程の置き場を外すと答えが成り立たない。そのため一つの論点のままにした。

一方、一覧の中身（どの標準を、どの条件で開くか）は、置き場を決めた後にも別に決める結論が残る。その中身は論点27「要約の後に開き直す標準のうち、書く側の工程と hook で開く条件が違う物を揃える形」に分けた。

##### 要約の後に、書く側の何が読めるか

確かめたこと:

- この会話の 2026-12-31 の要約の後の文脈: 起動した skill（`task-design`、`facilitate-discussion`、`skill-update-review` 等）の `SKILL.md` の本文が付いていた。手順の file と標準の本文は付いていなかった。
- `facilitate-discussion/SKILL.md` の「実行経路」（136〜138 行）: 手順の file を読む時点は、論点を立てた時・次に示す論点を選ぶ時・まとめた返事を受けた時（`round-trip.md`）、本体へ入る直前（`iteration.md`）、回復対象を検出した時（`record-recovery.md`）、認識齟齬・修正要求と判定した時と即時反映の後（`route-to-cause-owner.md`）。要約の後の時点は無い。
- `iteration.md`: 標準を読む工程は、64 行（案の作り方の標準）、85 行（記法の標準）、107 行（提案の型の一覧）、163〜164 行（指示対象と普段の言葉）。
- `task-design/SKILL.md`: `facilitate-discussion` へ渡す context に、比べ方のカタログを入れる（案が新しい物を作る・既にある物の使い方を変える時）。
- `comparison_with_existing.md` の「比べ方」: 標準は「最後の session の要約の後に一度開いていればよい」。

判断: 標準を読む工程は手順の file にあり、要約の後に手順の file を読み直す時点だけが無い。そこを足せば、要約の後に工程へ届く。

##### 置き場の比べ

`SKILL.md` の中で置く所を二つ比べた。

- 「workflow全体で守る不変条件」: hook の一文（108 行）がある。ただ、この節は、どの工程でも守る約束（書き込みを一人で行う、chat で論点を名指す等）を並べる所で、読む時点の決まりは無い。
- 「実行経路」の 136〜138 行: 手順の file を読む時点を並べる所。足すのは読む時点の一つで、範囲に入る。138 行の「本体内の応答から次準備ではこの起動をやり直さない」の直後に置けば、その例外として読める。

`iteration.md` の頭に置く案も考えた。要約の後に `iteration.md` を読み直させる文を、`iteration.md` の中に書くことになり、読み直す前には読めない。d と同じ理由で採らなかった。

##### 場面ごとの検討（再発防止の案の決まりの 1〜4）

| 場面 | 起きていたこと | a があったら |
| --- | --- | --- |
| この作業の 12-30 01:40（論点8・13・14） | 要約（01:38）の後、`SKILL.md` だけが文脈にあり、「実行経路」は本体へ入る直前に読むとだけ書いていた。本体の途中と読み、`iteration.md` も標準も開かずに示した | 「会話が要約された後に続ける時は、続ける前に…iteration.md を全文読み直す」で読み直す。`iteration.md` の 163〜164 行が指示対象と普段の言葉を、64 行が案の作り方の標準を、`task-design` の context がカタログを名指し、示す前に開く。止められない |
| この作業の 12-30 の論点1 の問い直し | 要約の後、置き場と書き方の標準（`content_placement_policy.md`、`content_density.md`）を開かずに示した | 同じく `iteration.md` を読み直し、カタログの「既にある置き場」の行が名指す二つを開く。要約の後の分は止められない（示した論点の数え方の違いは論点22） |
| 前の作業の論点46 | 移した節の元に要約の一文を残す案を作った。`content_density.md` の「正本の内容を写す」が、最後の要約の後に読める状態に無かった | 案を作る前に、カタログの行が名指す `content_density.md` を開き、当て直す。写す案に気づく |
| この作業の 12-30 01:09（当たらない例） | 案を三つ並べたのに、比べる基準の節を書き落とした。標準は要約の後に開いていた | a は何も変えない。hook は今と同じく止める |
| この作業の 12-31 の要約の後（今回） | 要約の後、標準を全部開いてから示す | a は、最後の要約の後に開いた標準を開き直させない |

前の作業で hook を作るきっかけの三件は、論点20 の記録で「どれも決まりが無いか、読める状態に無い時に起きた」とした。決まりが無かった件は、前の作業で決まりを足して直った。読める状態に無かった件には、上の論点46 と同じく、a で要約の後に開き直す。

##### 過去の作業の決定（script で探した結果）

- 探した語: 会話、要約、論点、標準、file、開き直、工程、一覧
- 当たった件数: 433 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点23「名前と関係しない判断に naming/core.md へ頼っていることを、どう扱うか」: 関係しない（中身の置き場の規範を新しい file へ移した決定で、要約の後に何を開き直すかを決めていない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 使う（カタログの「比べ方」の「最後の要約の後に一度開いていればよい」を決めた決定。案 d が工程に変える文の出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点11「暗黙の婉曲表現の置き場と文面と、標準を開いたかの照らし方」: 関係しない（指示対象の標準の文面と、hook の照らし方の決定で、書く側の工程の置き場を決めていない）
- `.design-records/2026/202611/20261122-redefine-steering-role-and-naming/task-design-discussion/task-design-discussion-26-30.md` の論点30「`prepare-design-record`の移す工程を、新しい内部指示へ分けるか」: 使う（入口で守る約束は `SKILL.md` に残し、手順は別の file へ送った決定。読む時点を `SKILL.md` に置き、工程の中身を手順の file に任せる a と同じ分け方）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-46-50.md` の論点46「移した節の元に、要約の一文を残す案を作った原因と、再発防止の案」: 使う（誤りの原因を、決まりが最後の要約の後に読める状態に無かったことと分けた決定。場面ごとの検討の一行）
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点5「改善2 の文面」: 関係しない（受け取りの思考の標準に節を足す文面の決定）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-26-30.md` の論点28「暫定指示は起動・再開・変更時に読むか、会話の各ターンでも読み直すか」: 使う（読み直す時点を、毎ターンでなく起動・再開・変更に絞った決定。a も、毎回でなく要約の後だけに読み直す時点を足し、要約の後に開いた標準は開き直させない）
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点6「plugin repository 自身の hook の要約に、新しい場面を一行足すか」: 関係しない（取り下げた論点）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点14「データの例の型と、仮の名前の決まりの文面と、型の一覧を開いたかの照らし方」: 関係しない（データの例の型の置き場と、hook の照らし方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 使う（書き手の側で別の agent に読ませる案を「要約の後に skill の手順が読めなくなる」として退けた決定。a は、要約の後も読める `SKILL.md` から手順の file を読み直させる）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `skills/task-design/facilitate-discussion/SKILL.md` | 既にある置き場（使い方を変える。「実行経路」の段落に足す） | `plugins/tumeda-dev/skills/task-design/facilitate-discussion/SKILL.md`（「workflow全体で守る不変条件」「実行経路」）、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/iteration.md`、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/round-trip.md` |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `docs/development_standards/development_flow/comparison_with_existing.md` | 既にある置き場（d で「比べ方」の文の使い方を変える。a では変えない） | `plugins/tumeda-dev/docs/development_standards/development_flow/comparison_with_existing.md` |

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

##### skill-update-review の結果

設計時（構造案の採用前）に `facilitate-discussion` へ当て、候補なし。読んだ file と理由は、設計の記録の `skill-update-review.md` の「設計時（論点21 の採用前、2026-12-31）」に書いた。

##### 提案0 を示した往復で hook が止めた回（12-31）

03:32 に提案0 を示し、hook に止められた。止めた項目を、書く側の決まりに照らして分けた。

| 止めた項目 | 書く側の決まりを書き手が外したか | 分類 |
| --- | --- | --- |
| 論点21 で、標準（指示対象、普段の言葉、提案の型の一覧、命名の README、置き場の二つ、案の作り方）を最後の要約の後に開いていない | 外していない。要約の文（03:22 に作られた）の後に、そのまま残されたやり取りの中で、03:21〜03:23 に全部を開いた。中身は書き手の文脈にある | 読み方の違い（下の確かめ）。論点28 で直す |
| 論点1・論点16 も示したと数え、回を重ねた論点が他の論点と一緒に示された | 外していない。chat は論点1・論点16 を、前の出来事として名指しただけで、示していない | 読み方の違い（示した論点の数え方）。論点22 |
| 論点1・論点16 の表の既にある物を、この往復で開いていない | 外していない。論点1・論点16 は示していない | 同上 |
| `skill-update-review.md` を新しい名前と数えた | 外していない。この作業の設計の記録に既にある file である | 読み方の違い（新しい名前の数え方）。論点23 |
| `skills/task-design/facilitate-discussion/SKILL.md` が名前の表に無い | 一部外した。名前の欄に「の「実行経路」」を足して書いており、決まりの例（名前の欄は名前だけ）と違った | 名前の欄を名前だけにし、節は「何の名前か」へ移した。`comparison_with_existing.md` の行も同じく直した |

確かめ: session の記録で、最後の `compact_boundary` の行は 03:23:56 にある。要約の文（`isCompactSummary` の行）は 03:22:25 に作られ、文の終わりに「The messages after this summary are the most recent messages from before compaction, kept verbatim」とある。標準を開いた Read と Bash（03:20:59〜03:22:24）は、境目の行より前に書かれていた。それでも書き手の文脈では要約の文の後にあり、中身が残っている。hook は境目の行から数えるため、要約の後にそのまま残したやり取りの中で開いた file を数えない。


#### 提案0へのフィードバック（論点21）

**結果:** 推す案 a に合意

> OK

hook に止められた後に示し直した返事（名前の表の欄を直し、論点28 を立てたことを報告し、提案0 の中身は変えていないと示した）への返事である。

### 決定（論点21）

会話の要約の後に手順の file と標準を開き直す工程を、`facilitate-discussion` の `SKILL.md` の「実行経路」に、読む時点の一つとして足す。開く標準の一覧は新しく書かず、手順の file（`iteration.md`、`round-trip.md`）と consumer の context が今名指している所に任せる。

- 足す物（文面は提案0 の diff のとおり）
  - `skills/task-design/facilitate-discussion/SKILL.md` の「実行経路」の 138 行（「本体内の応答から次準備ではこの起動をやり直さない。…」）の直後に、次の四文を足す。
    > 会話が要約された後に作業を続ける時は、その前に、続ける所の手順のfile（論点を選ぶ・組む所なら [round-trip.md](round-trip.md)、本体なら [iteration.md](iteration.md)）を全文読み直す。
    > 読み直した手順のうち、要約の前に通った工程が読む標準は、最後の要約の後に開いていなければ開き、作っている提案・記録・chatに当て直してから続ける。標準には、手順のfileが名指す標準と、consumerが渡したcontextが名指す標準を含む。
    > 要約の前に読んだ中身は、要約で文脈から落ちるためである。最後の要約の後に開いた標準は、開き直さない。
  - `hooks/validate-topic-presentation.md` の「最後の要約の後」の段落の末尾に、「書き手が要約の後に手順の file と標準を開き直す工程は、[`facilitate-discussion` の `SKILL.md`](../skills/task-design/facilitate-discussion/SKILL.md) の「実行経路」にある。」を足す。
- 変えない物: 手順の file、`comparison_with_existing.md` の「比べ方」の文、hook の script。既にある物（code、議論の記録）を要約の後に開き直すことは求めない。
- 適用は、論点20 の決定のとおり、子論点が決まった後に提案5 の直しと一緒に行う。

選んだ理由:

- 要約の後も文脈に残るのは、起動した skill の `SKILL.md` の本文だけで、工程がそこに無いと書き手は工程に届かない。案 d（`comparison_with_existing.md` の文を工程にする）は、その file も要約で落ちるため、12-30 01:40 と同じ形で届かない。
- 開く標準は、手順の file がその工程の直前に名指している。案 b（`SKILL.md` に一覧も書く）と案 c（一覧を hook の説明に置く）は、標準の名前を二か所に書き、片方が古くなる。案 c は、照らす側の説明から書く側の読む物を決める向きで、論点20 の決定と逆になる。
- 読む時点を `SKILL.md` に置き、工程の中身を手順の file に任せる分け方は、2026-11-22 の作業の論点30 と同じ形である。

残る限界: 要約の前にどの工程まで通ったかは、要約の文から読む。読めない時は、手順の file の頭から当てる。hook と書く側で標準を開く条件が違う点は、論点27 で揃える。hook が「最後の要約の後」と数える境目と、書き手の文脈の違いは、論点28 で揃える。

提案0 の「書く側の手順が今読む標準」の表は、判断の材料として示したもので、合意していない。

## 論点22: hook が示した論点と数える物を、書く側の「示す」に揃える形

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** まとめて考える（波及 中: 示した論点の数え方が変わると、hook の他の項目が照らす論点の組と、hook の test の多くの case が変わる。他は小。根拠は論点20 の決定と、前の作業の論点1 の決定。判定した回: イテレーション0）

### イテレーション0（論点22）: 示した論点を、chat の「論点N 提案I」の名指しと、その往復で書き込んだ提示から数える

#### 提案0（論点22）

##### 困ること

hook は今、次のどちらかに当たる論点を「示した論点」と数え、重さや前の決定などの項目を当てる（hook の説明の file `hooks/validate-topic-presentation.md` の「hook が照らす時」、script の `findPresented`）。

1. その応答の中で書き換えられた議論の記録の file に、応答を待つ提示がある。
2. chat が「論点N」で名指した論点で、この session で書き換えた議論の記録に、応答を待つ提示がある。

書く側の「示す」は、議論の記録に保存した提示を、chat で名指して利用者に答えを求めることである（`facilitate-discussion` の `SKILL.md` の不変条件「chatではdiscussion file名、論点番号、提案番号または見出し、判断対象を特定する」と、`round-trip.md` の「答え方を毎回添える」）。
hook の 1 は、同じ file にある別の論点の答え待ちまで数える。2 は、chat が前の出来事や答え待ちとして番号を出しただけの論点まで数える。

この作業で、この食い違いで止められた回（論点20・21 の検討記録の表から）:

| 回 | 示した論点 | hook が一緒に数えた論点 | 数えた理由 |
| --- | --- | --- | --- |
| 12-30 の問い直し | 論点1 の提案1 | 論点4・16 | chat が答え待ちとして番号を出した（2） |
| 12-31 の論点19・20 | 論点19・20 | 論点16 | 同じ file（論点16〜20 の file）に答え待ちがあり、その file を書き換えた（1） |
| 12-31 03:32 | 論点21 | 論点1・16 | chat が前の出来事として番号を出した（2） |

止めた中身は、書き手が示していない論点の重さ（回を重ねた論点を他の論点と一緒に示した）と、その論点の表の既にある物を開いたかだった。
書き手は、示していない論点について直す所が無く、chat を曲げた（12-30 は、答え待ちに触れた一行を消した）。

一方、1 を入れた理由は、前の作業（hook を入れた作業）の論点1 の決定にある。保留メモ 013 の例のように、file 名も番号も書かない chat で示した時も拾うためである。chat の名指しだけで数えると、名指しを欠いた chat ほど拾えない。

直さないと: 答え待ちの論点が残る file に書き込むたび、または答え待ちの論点に chat で触れるたびに、示していない論点で止められる。

##### 書く側の決まりで、示す論点を名指す形

書く側の決まりは、chat で何を特定するかを書くが、示す論点と、示さずに触れるだけの論点を、どう書き分けるかを書いていない。

この session の記録で、「ok」で答えを求めた往復 27 回の chat を見た。
示す論点を「論点N 提案I」の形（「論点21 の提案0」「**論点12 提案0: …**」等）で名指した往復が 12 回、番号だけで名指した往復が 15 回だった。
番号だけの往復は、元の作業（タグを選ぶ部品の設計）の往復と、hook に止められた後の答え直しに多い。

利用者から見ても、書き分けが無いと困る。答え方の「全部そのままなら「ok」」「8はb、他はok」の「全部」「他」が、chat に出た番号のどれまでに当たるかを、利用者は読み取れない。

##### 直す物（a の変更集合）

1. `skills/task-design/facilitate-discussion/round-trip.md` の「答え方を毎回添える」の、chat の段落の後に足す。

```diff
 chatでは、各論点の番号と仮決めの根拠を示し、案は記号を付けて並べる。論点の段はchatに示さない。段は一往復の組を選ぶためのものであり、利用者が気になれば議論記録の`**重さ:**`を読む。仮決め・推す案の印は、論点の行ではなく、該当する案の行の記号の直後（「a. （仮決め）…」「a. （推奨）…」）に付ける。案の文を全部読まなくても、どれが推されているかが分かるためである。論点の行に「推す案: a」と書くと案の行と離れ、案の行の末尾に付けると案の文を読み終えるまで印が目に入らない。議論記録のfile名と論点番号を特定し、「これ」「上記」で合意を求めない（SKILL.md「workflow全体で守る不変条件」）。

+示す論点は、論点ごとに「論点N 提案I」（認識合わせなら「論点N 認識合わせI」）の形で名指す。
+示さない論点（答えを待つ論点、決めた論点、これから示す論点）に触れる時は、「論点N」と番号だけで書き、この形を使わない。
+答え方の「全部」「他」が、この形で名指した論点だけに当たると、利用者が読み取れるようにするためである。
+
+hookは、この形で名指した論点を、示した論点として照らす（[`hooks/validate-topic-presentation.md`](../../../hooks/validate-topic-presentation.md)の「hook が照らす時」）。
+
 案の行には、何に合意するかが分かる中身そのものを載せる。
```

2. hook の説明の file `hooks/validate-topic-presentation.md` の「hook が照らす時」を直す。

```diff
 ## hook が照らす時

-次のどちらかに当たる論点を、議論の記録から見つけた時だけ照らす。
+次のどちらかに当たる提示（提案・認識合わせ）を、示した論点として照らす。どちらも、その提示が議論の記録で応答を待っている（空の応答欄を持つ）時に限る。

-- その応答の中で書き換えられた議論の記録に、応答を待つ提示（空の応答欄を持つ提案・認識合わせ）がある。
-- chat が「論点N」で名指した論点で、この session で書き換えた議論の記録に、応答を待つ提示がある。
+- chat が「論点N 提案I」（認識合わせは「論点N 認識合わせI」）の形で名指した提示。この session で書き換えた議論の記録にある物に限る。書く側の形は[答え方を毎回添える](../skills/task-design/facilitate-discussion/round-trip.md#答え方を毎回添える)にある。
+- その往復の道具の呼び出し（Edit・Write・Bash の入力）が、行の頭に提示か応答欄の見出し（`#### 提案I（論点N）`、`#### 提案Iへのフィードバック（論点N）` 等）を書き込んだ提示。chat が file 名も番号も書かずに示した時も拾うためである。

-照らさない応答: 論点を示す chat でない応答、`.design-records/` が無い repository、議論の記録へ保存せずに示した chat。chat の文字（「論点N」の語や答え方の文）だけでは見分けない。
+照らさない応答: 論点を示す chat でない応答、`.design-records/` が無い repository、議論の記録へ保存せずに示した chat。番号だけの名指し（「論点N」）、同じ file にある別の論点の答え待ち、答え方の文は、示した論点と数えない。
```

3. hook の script `hooks/validate-topic-presentation.mjs` の、示した論点の見分け方を直す。

```diff
-// 示した論点を見分ける。exchangeStart・sessionStart はミリ秒。
-function findPresented(roots, chat, exchangeStart, sessionStart) {
-  const named = new Set([...chat.matchAll(/論点(\d+)/gu)].map(m => Number(m[1])));
+// chat が「論点N 提案I」の形で名指した提示と、その往復の道具の呼び出しが見出しを書き込んだ提示。どちらも「N:I」の集合。
+const NAMED = /論点(\d+)\s*の?\s*(?:提案|認識合わせ)(\d+)/gu;
+const WRITTEN = /(?:^|\n|\\n)#### (?:提案|認識合わせ)(\d+)(?:へのフィードバック|への回答)?（論点(\d+)）/gu;
+function namedPresentations(chat) { return new Set([...chat.matchAll(NAMED)].map(m => `${Number(m[1])}:${Number(m[2])}`)); }
+function writtenPresentations(lines) {
+  const found = new Set();
+  for (const object of lines) {
+    const content = Array.isArray(object?.message?.content) ? object.message.content : [];
+    for (const block of content) {
+      if (block?.type !== "tool_use") continue;
+      for (const text of [block.input?.new_string, block.input?.content, block.input?.command]) for (const m of String(text ?? "").matchAll(WRITTEN)) found.add(`${Number(m[2])}:${Number(m[1])}`);
+    }
+  }
+  return found;
+}
+
+// 示した論点を見分ける。sessionStart はミリ秒。
+function findPresented(roots, named, written, sessionStart) {
   const presented = [], problems = [];
@@
       for (const response of latest.values()) {
-        const inExchange = exchangeStart === null || mtime >= exchangeStart;
-        if (inExchange || named.has(response.topic)) presented.push({ root, file, record, topic: response.topic, iteration: response.iteration ?? 0, heading: response.heading });
+        const key = `${response.topic}:${response.iteration ?? 0}`;
+        if (named.has(key) || written.has(key)) presented.push({ root, file, record, topic: response.topic, iteration: response.iteration ?? 0, heading: response.heading });
       }
@@
-    const exchangeStart = lines.slice(exchangeIndex).find(o => o.timestamp)?.timestamp;
-    const exchangeMs = exchangeStart ? Date.parse(exchangeStart) : null;
-    const { presented, problems } = findPresented(searchable, chat, exchangeMs, transcript?.sessionStart ?? null);
+    const { presented, problems } = findPresented(searchable, namedPresentations(chat), writtenPresentations(exchangeLines), transcript?.sessionStart ?? null);
```

4. hook の test `hooks/validate-topic-presentation.test.mjs` を直す。
   - 示した論点を照らす case の chat を、「論点1 提案0」の形にする（今は「論点1を示す。」等）。
   - case を四つ足す。同じ file の別の論点の答え待ちは数えない。番号だけの名指しは数えない。名指しが無くても、その往復の道具の呼び出しが見出しを書き込んだ提示は数える。止められた後の答え直しは、同じ往復で先に書き込んだ提示から数える。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| `namedPresentations`、`writtenPresentations` | 同じ script の `openedPaths`（session の記録の道具の呼び出しから、開いた file を集める）、`findPresented` | 同じ（集めて返す物を名詞で表す。`openedPaths` と同じ形） | 同じ（hook を外す時に file ごと消す） | 同じ（chat と session の記録から、照らす物を集める） |
| `round-trip.md` に足す三文と、hook への一文 | 同じ節の chat の段落と、答え方の行の形の表。`SKILL.md` の不変条件「chatではdiscussion file名、論点番号、提案番号または見出し、判断対象を特定する」 | — | 同じ（chat の書き方を変える時に、同じ節で直す） | 答え方の行の形と同じ（答え方の「全部」「他」が当たる論点を決めるため、答え方の形の隣に置く）。`SKILL.md` の不変条件は、chat で何を特定するかを持つが、答え方の形を持たないため置かない。不変条件の「提案番号」は、足す形を含むため変えない |

##### 比べる基準

1. 書き手が書く側の決まりどおりに示した時に、止めないか（利用者の「当たり前に守らなきゃいけないことを遂行する側も検証する側も共有してて、たまに事情や難易度から守れないことがあるくらいかと思ってたら、毎回にヒットしてるよね」。論点20 の決定。上の表の三回で照らす）
2. 書き手が名指しを欠いて示した時も、照らすか（前の作業の論点1 の決定の理由。保留メモ 013 の例）
3. 書く側の決まりに、hook を通すためだけの行を足さないか（利用者の「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」。論点20 の決定）
4. 書く側に足す決まりが、置き場の受け持つ範囲に入るか。誰がいつ読むか（問いの種類から: 置き場を問う）
5. 変える量（書き手が足した基準）

##### a. （推奨）chat の「論点N 提案I」の名指しと、その往復で書き込んだ提示から数える

上の「直す物」のとおり。

- 基準1: 止めない。三回とも、一緒に数えた論点は番号だけで書かれ、その往復で提示も書き込まれていない
- 基準2: 照らす。名指しを欠いても、その往復で提示を書き込んでいれば数える
- 基準3: 足さない。足す三文は、答え方の「全部」「他」がどの論点に当たるかを、利用者が読み取るための決まりである
- 基準4: 入る。`round-trip.md` は、論点を示す時に読む手順で（`SKILL.md` の「実行経路」）、「答え方を毎回添える」は答え方の「全部」「他」の形を決める節である。足す決まりは、その「全部」「他」が当たる論点を決める
- 基準5: `round-trip.md` に三文と一文、hook の説明の file の一節、script の約 20 行、test の case の chat と新しい case 四つ

##### b. その往復で書き込んだ提示からだけ数え、chat の名指しは使わない

書く側の決まりは変えない。hook の説明の file と script は、a の二つ目の数え方だけにする。

- 基準1: 止めない（三回とも）
- 基準2: 照らす
- 基準3: 足さない
- 基準4: 書く側に足さない
- 基準5: hook の説明の file の一節、script の約 15 行、test の新しい case 三つ
- 答え待ちの論点を、記録を書き換えずに次の往復で示し直した時を数えない。`round-trip.md` の「まとめた返事を各論点へ振り分ける」は、答えの無かった論点を「次にまとめて示す時に同じ仮決めを入れ直す」とする。その往復の一往復に示す数を照らせない

##### c. 変えない

- 基準1: 止める（三回とも）。書き手は、示していない論点について直す所が無く、chat を曲げるしかない
- 基準2: 照らす
- 基準3: 足さない
- 基準4: 書く側に足さない
- 基準5: 無し

##### 推す理由

- a と b の違いは、答え待ちの論点を示し直す往復を照らすかである。示し直しは書く側の手順にあり、答え待ちの論点を新しい論点と一緒にまとめて示し直すと、一往復に示す数の決まりに当たりうる。b はこれを照らせない。
- a で足す名指しの形は、この session で答えを求めた往復の約半分で、既に書き手が使っている形である。足す決まりの中身は、示さない論点にこの形を使わないことと、その理由である。
- 名指しを欠いた往復（013 の例）は、a も b も、その往復で書き込んだ提示から拾う。前の作業の論点1 の決定が記録で見分けた理由（照らしたい項目と別の手掛かりを持つ）を、より狭い手掛かり（その往復で書き込んだ見出し）で引き継ぐ。

##### a でも残る限界

- 書き手が、示さない論点を「論点N 提案I」の形で書くと、示したと数える。書く側の決まりの外である。
- 提示の見出しを、その往復より前に書いた script の file から書き込むと、往復の道具の呼び出しに見出しが現れない。その上で名指しを欠くと拾わない。
- 往復の途中で会話が要約されると、要約の前の道具の呼び出しは読まない。境目の扱いは論点28 に従う。

##### 含めないもの

- 止めた理由の文に、示した論点と数えた提示を書くこと。書き手が止められた時にすることと一緒に、論点26 で扱う。

#### 検討記録（論点22・イテレーション0）

##### 起点

論点20 の決定（2026-12-31）の、項目ごとの表で、「重さと一往復に示す数」は照らす物が書く側と揃っているが、示した論点の数え方が書く側と違うとし、この論点で直すとした。

題の「数える物」は一つの問い（hook がどの提示を示したと数えるか）であり、書く側の名指しの形は、その答えを成り立たせる変更集合に入る。SKILL.md の「decisionの境界を判定する」の問いを当てた。名指しの形を外すと、a は書く側に無い形を hook が読むことになり、答えとして成り立たない。そのため一つの論点のままにした。

##### hook が今数える物と、書く側の「示す」

確かめたこと:

- `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` の `findPresented`（234〜257 行）: この session で書き換えた議論の記録の file ごとに、論点ごとの最後の空の応答欄を取り、file の更新時刻が往復の始まりより後か、chat が「論点N」で番号を出したかで、示した論点と数える。
- 同じ script の `validateTopicPresentation`（548〜553 行）: 往復の始まりは、hook の入力の `prompt_id` を持つ行の時刻。往復の行（`exchangeLines`）は、開いた file を数える `openedPaths` にも渡している。
- `facilitate-discussion` の `SKILL.md` の 107 行: chat で特定する物は、discussion file名、論点番号、提案番号または見出し、判断対象。示さない論点の書き方は無い。
- `round-trip.md` の 195 行: 議論記録のfile名と論点番号を特定する。示さない論点の書き方は無い。

判断: 書く側は「示す論点を番号と提示で特定する」ことを決めているが、hook は番号の出現だけで数えている。書く側の形を一つ決め（提案番号で特定する）、hook がその形だけを数えれば揃う。`SKILL.md` の「提案番号または見出し」は、a の形（提案番号）を含むため、変えない。

##### 名指しの形と、名指しを欠いた時の手掛かりの比べ

名指しの形は、行の頭の見出しの形（「論点N 提案I: …」）も考えた。この session の答えを求めた chat 38 件のうち、行の頭にこの形があったのは 12 件だった。初めて示す論点も、文の中で「`task-design-discussion.md` の **論点10 提案0**。題は「…」」と名指すことが多かった。行の頭に限ると、書き手が既に書いている形の多くを数えないため、文の中の「論点N 提案I」を読む形にした。

名指しを欠いた時の手掛かりは、三つを比べた。

- 書き換えた file の答え待ち（今の 1）: 同じ file の別の論点まで数える。今回の食い違いそのもの。
- 論点ごとの節の中身を往復の前後で比べる（状態を残す file を hook が持つ）: 別の論点を数えないが、hook が session ごとの file を書いて保つ仕組みが要る。その往復で書き込んだ見出しを読む形より、拾う物が増えない。
- chat の終わりの答え方の文（「ok」）: 013 の例は報告の形の chat で、答え方の文が無かった。拾えない。

その往復の道具の呼び出しが書き込んだ見出しを読む形にした。hook は既に往復の行を読んでおり（`openedPaths`）、新しい状態を持たない。
見出しは、行の頭（入力の頭、改行の後、文字列の中の `\n` の後）にある物だけを数える。grep の型（`^#### …`）のように、見出しを探すだけの command を数えないためである。

##### 場面ごとの検討

| 場面 | 起きていたこと | a があったら |
| --- | --- | --- |
| 12-30 の問い直し | 論点1 の提案1 を示し、chat が答え待ちの論点4・16 に番号で触れた。hook は三つを示したと数え、回を重ねた論点を他と一緒に示したと止めた。書き手は触れた一行を消した | 論点4・16 は番号だけで、その往復で提示も書き込んでいない。数えない。論点1 の提案1 だけを照らす |
| 12-31 の論点19・20 | 二つを示した。同じ file の論点16 の答え待ちも数え、論点16 の表の既にある物を開いていないと止めた | 論点16 は名指されず、書き込まれていない。数えない |
| 12-31 03:32 の論点21 | chat が論点1・16 を前の出来事として名指し、二つも数えた | 番号だけ。数えない |
| 保留メモ 013 の例（前の作業） | file 名も番号も書かない報告の形の chat で、二つの問いを示した | その往復で提示の見出しを書き込んでいれば数え、項目を当てる。今と同じく拾う |
| 決定を記録するだけの往復 | 答え待ちの論点が残る file に決定を書き込み、論点は示さない | 名指しも、書き込んだ提示も無い。照らさない。今は、書き換えた file の答え待ちを数える |
| 止められた後の答え直し | 同じ往復で先に提示を書き込み、答え直しの chat は番号を書かないことがある | 同じ往復の書き込みから数える。止めるのは一度だけで、二度目は知らせる（前の作業の implementation_review の論点2） |
| 答え待ちの論点の示し直し | 次の往復で、記録を書き換えずに同じ仮決めを入れ直して示す | 「論点N 提案I」の名指しから数え、一往復に示す数を照らす |

##### 過去の作業の決定（script で探した結果）

- 探した語: hook、論点
- 当たった件数: 313 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点1「論点を示す chat を、hook がどう見分けるか」: 使う（今の数え方を決めた決定。013 の例を拾うために議論の記録で見分けた理由を、a は、その往復で書き込んだ提示から数える形で引き継ぐ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/implementation_review.md` の論点2「答え直した応答を、hook が止め続ける（一度止めたかの見分けが、hook の理由の行を読まない）」: 使う（答え直した応答は二度目は止めず知らせる決定。a でも答え直しは同じ往復の書き込みから数えるため、同じ往復の中で一度だけ止めるという前提が保たれる）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（説明の file の置き場の決定で、示した論点の数え方を決めていない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点13「選択肢の記号の決まりの文面と、hook の照らし方」: 関係しない（記号の決まりと照らし方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「hook の設定と script の置き場と名前」: 関係しない（hook の file の置き場と名前の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点19「hook が、暗黙の婉曲表現の語をどう見分け、同じ文に何があれば通すか」: 関係しない（取り下げた論点）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点20「決まりの文と hook の照らし方を一か所で保つ方法」: 使う（決まりの文のそばに、hook が照らすことを一文で書く決定。a で `round-trip.md` に足す hook への一文の形）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 関係しない（比べ方のカタログの中身の決定で、示した論点の数え方を決めていない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点25「前の決定を引く script を走らせたかと、上位の決定への一行を、hook がどう照らすか」: 関係しない（前の決定の節の照らし方の決定。読み方の違いは論点24 で扱う）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 関係しない（名前の表の照らし方の決定。数え方の違いは論点23 で扱う）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `namedPresentations` | 新しい名前 | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `writtenPresentations` | 新しい名前 | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `skills/task-design/facilitate-discussion/round-trip.md` | 既にある置き場（使い方を変える。「答え方を毎回添える」に足す） | `plugins/tumeda-dev/skills/task-design/facilitate-discussion/round-trip.md`、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/SKILL.md` |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える。「hook が照らす時」） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `hooks/validate-topic-presentation.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `hooks/validate-topic-presentation.test.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

##### 示した後に hook に止められて直したこと

示した chat は、hook に止められた（2026-12-31）。

- 止められた理由のうち、標準（比べ方のカタログ、命名の索引、中身の置き場、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方）を最後の要約の後に開いていなかったのは、書く側の決まり（比べ方のカタログの「比べ方」: plugin の標準は最後の要約の後に一度開く）を外していた。案は、要約に残した覚えから書いていた。
- 比べた既にある物を「この往復で開いていない」とされた分は、同じ往復の中で、要約の境目より前に開いていた。hook が要約の境目から数える読み違えで、論点28 で扱う。
- 標準を開き直して当てると、比べる基準に、利用者の原文と、置き場を問う時の基準（足す決まりが置き場の範囲に入るか）が抜けていた。基準を足し、案ごとの見え方と、既にある同じ種類の物と比べた結果の表（`SKILL.md` の不変条件と比べた行）を直した。案と推す案は変えていない。

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

#### 提案0へのフィードバック（論点22）

**結果:** 推す案 a に合意

> OK

三つ（論点22・23・24）をまとめて示し、hook に止められた後に、比べる基準を足し、論点23 の a に一行を足して示し直した返事への返事である。

### 決定（論点22）

hook が示した論点と数える物を、書く側の「示す」に揃える。書く側に、示す論点の名指しの形を足す。hook は、その形で名指した提示と、その往復で書き込んだ提示を、示した論点と数える。

- 直す物（文面は提案0 の diff のとおり）
  - `skills/task-design/facilitate-discussion/round-trip.md` の「答え方を毎回添える」の、chat の段落の後に、次の三文と hook への一文を足す。
    > 示す論点は、論点ごとに「論点N 提案I」（認識合わせなら「論点N 認識合わせI」）の形で名指す。
    > 示さない論点（答えを待つ論点、決めた論点、これから示す論点）に触れる時は、「論点N」と番号だけで書き、この形を使わない。
    > 答え方の「全部」「他」が、この形で名指した論点だけに当たると、利用者が読み取れるようにするためである。
  - `hooks/validate-topic-presentation.md` の「hook が照らす時」を、提案0 の diff のとおり書き換える。
  - `hooks/validate-topic-presentation.mjs` の `findPresented` は、chat が「論点N 提案I」の形で名指した提示（`namedPresentations`）と、その往復の Edit・Write・Bash の入力が行の頭に書き込んだ提示か応答欄の見出し（`writtenPresentations`）を集め、この session で書き換えた議論の記録の、応答を待つ提示に当たる物を数える。同じ file の別の答え待ちと、番号だけの名指しは数えない。
  - `hooks/validate-topic-presentation.test.mjs` の、示した論点を照らす case の chat を「論点1 提案0」の形にし、case を四つ足す。同じ file の別の答え待ちは数えない。番号だけの名指しは数えない。名指しが無くても、その往復で書き込んだ提示は数える。止められた後の答え直しは、同じ往復で先に書き込んだ提示から数える。
- 変えない物: `facilitate-discussion` の `SKILL.md` の不変条件。その「提案番号」が、足す形を含むためである。
- 適用は、論点20 の決定のとおり、子論点が決まった後に提案5 の直しと一緒に行う。

選んだ理由:

- 書く側に、示す論点と触れるだけの論点の書き分けが無く、答え方の「全部」「他」が当たる範囲を、利用者も読み取れなかった。足す形は、この session で答えを求めた往復の約半分で、既に書き手が使っていた形である。
- 名指しを欠いた示し方（保留メモ 013 の例）は、その往復で書き込んだ提示の見出しから拾う。前の作業の論点1 の決定が議論の記録で見分けた理由を、同じ file の別の答え待ちを数えない、狭い手掛かりで引き継ぐ。
- 案 b（その往復で書き込んだ提示からだけ数える）は、答え待ちの論点を、記録を書き換えずに次の往復で示し直した時を数えず、一往復に示す数を照らせない。案 c（変えない）は、決まりどおりに書いた書き手を止め続ける。

残る限界: 示さない論点を「論点N 提案I」の形で書くと、示したと数える。書く側の決まりの外である。提示の見出しを、その往復より前に書いた script の file から書き込み、名指しも欠くと拾わない。往復の途中で要約されると、要約の前の道具の呼び出しは読まない（論点28 で扱う）。止めた理由の文に数えた提示を書くことは、論点26 で扱う。

## 論点23: hook が案に出る新しい名前と数える物を、書く側の決まりに揃える形と、書く側の決まりにある hook を通すためだけの行の扱い

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** まとめて考える（波及 中: 比べ方のカタログの「案に出る名前を並べる」は、これからの全ての提案の検討記録が従う。他は小。根拠は論点20 の決定と、前の作業の論点25・26 の決定。判定した回: イテレーション0）

### イテレーション0（論点23）: 名前の表に書く名前を書く側の決まりで決め、hook は表か一行があるかと、表の行を照らす

#### 提案0（論点23）

##### 困ること

hook は今、chat と提案の、`` ` `` で囲んだ語のうち repository に見つからない語を、「新しい名前」と数える。数えた語が全部、検討記録の「案に出る名前と、比べた既にある物」の表にあるかを照らす（`hooks/validate-topic-presentation.mjs` の `checkCatalog`）。
repository に見つかるかは、repository の root からの path と、`.design-records/` の外の file の本文で探す。

書く側の決まり（比べ方のカタログ `comparison_with_existing.md` の「案に出る名前を並べる」）が表に書かせるのは、新しい名前と、使い方を変える既にある名前である。
hook の数え方は、次の二つで書く側と食い違う。

- 設計の記録の中にだけある名前を、新しい名前と数える。12-31 03:32 の論点21 では、この作業の設計の記録にある skill の切り出しの review の記録の file 名を数えて止めた。書き手から見れば、repository に既にある物の名前である。
- 案を説明するために出した、推す案が名付けない名前（推さない案の名前、使う道具の変数等の repository の外の名前）も数える。

二つ目に合わせて、前の作業の論点26 の決定で、書く側の決まりに「採らなかった案の名前」と「repository の外の名前」の種類を足した。
どちらも「比べるために読んだ既にある物」を「—」にする行で、比べる工程が無い。hook を通すためだけの行である。

一方、名前の表は、新しい物を前例一つだけで作った場面から作った（比べ方のカタログの「やってしまいがちな行動」。API の endpoint の案を、呼ぶ側の code を読まずに作り、合意した endpoint がそのままでは呼べなかった）。書き手が比べる工程そのものを飛ばした時は、止めたい。

直さないと: 書き手は、案の説明に出る名前を全部、表に書くことになる。比べない行が増え、hook が数え違えた名前（設計の記録の中の名前）は、書き手が直す所が無いまま止まる。

##### 直す物（a の変更集合）

1. 比べ方のカタログ `docs/development_standards/development_flow/comparison_with_existing.md` の「案に出る名前を並べる」を直す。

````diff
 ### 案に出る名前を並べる

-案を作る回の検討記録に「案に出る名前と、比べた既にある物」の表を置く。新しい名前は全部書き、使い方を変える既にある名前も一行ずつ書く。
+案を作る回の検討記録に「案に出る名前と、比べた既にある物」の表を置く。推す案（確かめるだけの論点では仮決め）が新しく名付ける物の名前を全部書き、推す案が使い方を変える既にある物の名前も一行ずつ書く。
+推す案が新しく名付ける物も、使い方を変える既にある物も無い時は、表の代わりに「推す案が新しく名付ける物と、使い方を変える既にある物は無い」と一行書く。
+表が無いだけでは、比べる工程を通って当たる物が無かったのか、工程を通らなかったのかを、記録を読む人が見分けられないためである。

 ```markdown
 ##### 案に出る名前と、比べた既にある物

 | 名前 | 何の名前か | 比べるために読んだ既にある物 |
 | --- | --- | --- |
 | `refund_requests` | table | `db/schema.rb`、`app/models/` |
 | `POST /api/refund_requests` | API の endpoint | `config/routes.rb`、`app/controllers/api/orders_controller.rb` |
 | `RefundRequest` | model の class（カタログに無い種類） | `app/models/order.rb` |
 | `status` | 既にある列（使い方を変える） | `db/migrate/20240101000000_add_status_to_orders.rb`、その時の設計の記録 |
-| `refund_claims` | 採らなかった案の名前 | — |
-| `${CLAUDE_PLUGIN_ROOT}` | repository の外の名前 | — |
 ```

-- 「何の名前か」は、カタログの種類の名前、「〔種類〕（カタログに無い種類）」、「採らなかった案の名前」、「repository の外の名前」のどれかで書く。後の二つは、「比べるために読んだ既にある物」を「—」にできる。
+- 「何の名前か」は、カタログの種類の名前か、「〔種類〕（カタログに無い種類）」で書く。
 - 使い方を変える既にある名前は、種類の名前に「（使い方を変える）」を添える。既にある置き場へ中身を足す時は「既にある置き場（使い方を変える）」と書く。
 - 名前がどの種類かは、書き手が名前の意味から決める。
+- 推さない案にしか出ない名前と、repository の外の物の名前（使う道具の変数、外の service の API 等）は書かない。推さない案は、提案の「比べる基準」の行で推す案と比べる。
````

あわせて、カタログの「新しい名前（どの種類の物でも）」の行の「この種類に当てはまる時」を、表に書く名前と揃える。揃えないと、推さない案や repository の外の名前で、命名の標準を引く種類に当たってしまう。

```diff
-| 新しい名前（どの種類の物でも） | 案に repository に無い名前が出る | 既にある物とは比べない | [`naming/`](../naming/README.md) の README から引く file |
+| 新しい名前（どの種類の物でも） | 推す案が、repository に無い名前を新しく付ける | 既にある物とは比べない | [`naming/`](../naming/README.md) の README から引く file |
```

2. hook の説明の file `hooks/validate-topic-presentation.md` の「項目の一覧」の「既にある物との比べ方」の行の、照らす物を直す。

```diff
-| 既にある物との比べ方 | 案に出る新しい名前が「案に出る名前と、比べた既にある物」の表にあるか。表の行の既にある物と repository の文脈の path を、その往復で開いたか。種類の標準と、種類によらず開く標準（カタログ、指示対象、普段の言葉、提案の型の一覧）を、最後の要約の後に開いたか。…
+| 既にある物との比べ方 | 提案の回の検討記録に、「案に出る名前と、比べた既にある物」の表か、無いと書いた一行があるか。表の行の既にある物と repository の文脈の path を、その往復で開いたか。種類の標準（新しい名前の行があれば命名の README）と、種類によらず開く標準（カタログ、指示対象、普段の言葉、提案の型の一覧）を、最後の要約の後に開いたか。…
```

（「…」の後の「「既にある同じ種類の物と比べた結果」の表があるか。操作フローなら処理の流れの行があるか」と、決まりの在りかの列は変えない。）

3. hook の script `hooks/validate-topic-presentation.mjs` の `checkCatalog` を直す。語を数える照らしを外し、表か一行があるかを照らす。使われなくなる関数三つ（`codeNames`、`existsInRepository`、`walkFor`）を消す。

```diff
-  const names = codeNames(`${chat}\n${item.info.proposal}`).filter(name => !existsInRepository(root, name));
   const heading = item.info.consideringLines.findIndex(l => /^#{4,6}\s+案に出る名前と、比べた既にある物/u.test(l));
@@
-  const tableNames = new Set(rows.map(r => r[0].replace(/`/gu, "").trim()));
-  if (names.length && heading < 0 && !rows.length) findings.push({ ...where, text: `検討記録に「案に出る名前と、比べた既にある物」の表が無い（表に無い名前: ${names.join("、")}）` });
-  else { const absent = names.filter(n => !tableNames.has(n)); if (absent.length) findings.push({ ...where, text: `案に出る新しい名前が、表の「名前」に無い（${absent.join("、")}）` }); }
+  const noneLine = /推す案が新しく名付ける物と、使い方を変える既にある物は無い/u.test(item.info.considering);
+  if (item.info.hasProposal && item.info.proposalKind === "提案" && !rows.length && !noneLine) findings.push({ ...where, text: "検討記録に「案に出る名前と、比べた既にある物」の表も、無いと書いた一行も無い" });
   const repositoryPaths = loadRepositoryPaths(root);
-  let usedCatalogKind = false, flowRow = false, nonExternal = false;
+  let usedCatalogKind = false, flowRow = false, newName = false;
   for (const row of rows) {
     const label = row[1] ?? "";
-    if (/採らなかった案|repository の外/u.test(label)) { if (/採らなかった案/u.test(label)) { /* 比べる物は無い */ } continue; }
-    nonExternal = true;
+    if (!/使い方を変える/u.test(label)) newName = true;
@@
-  if (nonExternal && !wasOpened(summaryOpened, { plugin: NAMING_README })) findings.push({ ...where, text: `${NAMING_README} を、最後の要約の後に開いていない` });
+  if (newName && !wasOpened(summaryOpened, { plugin: NAMING_README })) findings.push({ ...where, text: `${NAMING_README} を、最後の要約の後に開いていない` });
```

4. hook の test `hooks/validate-topic-presentation.test.mjs` を直す。
   - 「既にある物: 表に無い名前は止める」を、「既にある物: 表も、無いと書いた一行も無ければ止め、一行があれば通す」にする。
   - 他の case が使う検討記録の雛形（`topicText`）に、無いと書いた一行を足す。足さないと、表を照らさない case まで、表が無いと止まる。
   - case を一つ足す。表の行が全部「（使い方を変える）」なら、命名の README を開いたかを照らさない。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 表の代わりに書く一行 | 同じ検討記録の「過去の作業の決定（script で探した結果）」の節（使う決定が無くても、上位 10 件の行に「関係しない（理由）」を書く） | — | 同じ（決まりを外す時に、同じ節で消す） | 同じ（書き手が工程を通ったことを、当たる物が無い時も記録に残す） |

##### 比べる基準

1. 書き手が書く側の決まりどおりに書いた時に、止めないか（利用者の「書く側に同じことを守らせて初めて検証して守れているかの判定が機能する」。論点20 の決定）
2. 書く側の決まりに、hook を通すためだけの行が残らないか（論点20 の決定。利用者の「スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる」）
3. 書き手が比べる工程を飛ばした時に、止めるか（名前の表を作ったきっかけの場面: endpoint の案を、呼ぶ側の code を読まずに作った）
4. 書く側で変える決まりが、置き場の受け持つ範囲に入るか（問いの種類から: 置き場を問う）
5. 変える量（書き手が足した基準）

##### a. （推奨）表に書く名前を、推す案が名付ける物と使い方を変える物にし、無い時は一行を書く。hook は、表か一行があるかと、表の行を照らす

上の「直す物」のとおり。

- 基準1: 止めない。設計の記録の中の名前、推さない案の名前、repository の外の名前は、表に書かず、hook も数えない
- 基準2: 残らない。二つの種類と例の行を消す。足す一行は、比べる工程を通って当たる物が無かったことを残す行で、前の決定の節と同じ扱いである
- 基準3: 表も一行も無い時は止める。表を書いた上で、名付ける物の一つを書き落とした時は止めない
- 基準4: 入る。直すのは、比べ方のカタログの、表に書く名前を決める節と、カタログの「新しい名前」の行で、どちらも表の書き方を受け持つ
- 基準5: カタログの節の約 6 行と一行、hook の説明の file の一行、script の約 10 行（関数三つを消す）、test の case 二つと雛形

##### b. 今の照らしを残し、設計の記録の中の名前を、repository にある名前と数える

`existsInRepository` が `.design-records/` の中の file の名前も探す。書く側の決まりは変えない。

- 基準1: 一部止める。推さない案の名前と repository の外の名前は、今と同じく表に書かないと止める
- 基準2: 残る（二つの種類と例の行）
- 基準3: 止める。名付ける物の一つを書き落とした時も止める
- 基準4: 書く側を変えない
- 基準5: script の約 3 行

##### c. 表に書く名前は a と同じにし、hook は repository のどこにも無い語が chat か提案にある時だけ、表を求める

無い時の一行は足さない。

- 基準1: 一部止める。推さない案や repository の外の名前だけが repository に無く、推す案が何も名付けない時は、書く行が無いのに表を求めて止まる
- 基準2: 残らない
- 基準3: repository に無い語がある時だけ止める
- 基準4: 入る（a と同じ節）
- 基準5: カタログの節の約 4 行、script の約 8 行

##### 推す理由

- b は、hook の数え方を一つだけ書く側に寄せ、推さない案と repository の外の名前を表に書かせ続ける。論点20 の決定（書く側の決まりに、hook を通すためだけの行を置かない）に当たらない。
- c は、hook が語から「表が要る」と決めるため、書き手が決まりどおりに表を書かない時に止まる場面が残る。その時、書き手には書く行が無い。
- a で足す一行は、書き手が比べる工程を通ったかを、記録を読む人（利用者、次の作業者）が読めるようにする。前の決定の節が、使う決定の無い時も上位 10 件に判定を書くのと同じ扱いである。

##### a でも残る限界

- 表を書いた上で、推す案が名付ける物の一つを書き落とした時は、hook は止めない。書き落としは、書き手が表を書く時に、推す案の「直す物」と照らして見つける。
- 利用者が推さない案を選んだ時、その案の名前は比べていない。今の決まり（「—」の行）でも比べていない。

##### 含めないもの

- カタログ・指示対象・普段の言葉・提案の型の一覧を、どの提案でも開いたかを照らす条件（論点27）。

#### 検討記録（論点23・イテレーション0）

##### 起点

論点20 の決定（2026-12-31）の、項目ごとの表で、「案に出る名前の表」は、新しい名前と数える物が書く側と違うとし、この論点で直すとした。

題は、数え方と、hook を通すためだけの行の扱いの二つを並べている。SKILL.md の「decisionの境界を判定する」の問いを当てた。数え方だけを書く側に揃えて種類を残すと、種類の行は書く理由を失ったまま決まりに残る。種類だけを消して数え方を残すと、hook は種類の行が無い名前で止め続ける。どちらも、表に何を書くかという一つの問いの答えで決まるため、一つの論点のままにした。

##### hook が今数える物と、書く側の決まり

確かめたこと:

- `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` の `checkCatalog`（431〜477 行）: `codeNames` が chat と提案の `` ` `` で囲んだ語を集め（code fence の中を除く）、`existsInRepository` が repository の root からの path と、`.design-records/` を除いた `git grep` で探す。見つからない語が全部、表の「名前」の列にあるかを照らす。表の行のうち「採らなかった案」「repository の外」の行は、比べた物を照らさない。命名の README は、その二つ以外の行が一つでもあれば照らす。
- `plugins/tumeda-dev/docs/development_standards/development_flow/comparison_with_existing.md` の「案に出る名前を並べる」: 新しい名前は全部書く。「何の名前か」に二つの種類を持つ。
- 前の作業の論点26 の提案（26-30 の file の 149〜158 行）: 表の例の行と、二つの種類の文は、そこで決まった。
- `.design-records/` の外で、この作業の review の記録の file 名を `git grep` すると、当たらなかった。論点21 で止められた理由が、この探し方だと確かめた。

判断: 書く側の決まりが表に書かせる物（比べる物）と、hook が数える物（repository の外の file の本文に無い語）は、別の物である。hook が語から数える限り、書く側は比べない行を書き続ける。書く側の決まりで表に書く物を決め、hook はその表が書かれたかと、書かれた行を照らす形にする。

##### 場面ごとの検討

| 場面 | 起きていたこと | a があったら |
| --- | --- | --- |
| 12-31 03:32 の論点21 | この作業の設計の記録にある file の名前を、新しい名前と数えて止めた | 数えない。表の行（置き場の三行）を照らすだけ |
| 前の作業の、endpoint の案（名前の表を作ったきっかけ） | endpoint の案を、routes と API の文書だけを読んで作り、呼ぶ側の code を読まなかった | 表に endpoint の行を書けば、種類「API の endpoint」の repository の path（呼ぶ側の code）を、その往復で開いたかで止める。表も一行も書かなければ止める |
| 推す案が何も名付けない提案（例: 版の上げ方を選ぶ） | 今は、案の説明に出た語が repository に無いと、表を求める | 一行を書けば通る |
| 推さない案にだけ新しい名前がある提案 | 今は「採らなかった案の名前」の行を書かないと止める | 推す案の名前だけを書けば通る |

##### 過去の作業の決定（script で探した結果）

- 探した語: hook、名前
- 当たった件数: 154 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「hook の設定と script の置き場と名前」: 関係しない（hook の file の置き場と名前の決定で、名前の表を決めていない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（説明の file の置き場の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点20「決まりの文と hook の照らし方を一か所で保つ方法」: 使う（決まりの文のそばに、hook が照らすことを一文で書く決定。カタログに既にある hook への一文は、a でも変えない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 使う（カタログの中身と、案に出る名前を表で照らす流れを決めた決定。a で直す元の一つ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点25「前の決定を引く script を走らせたかと、上位の決定への一行を、hook がどう照らすか」: 使う（前の決定の節を、使う決定が無くても上位 10 件に判定を書く形にした決定。a の無い時の一行と同じ扱いの出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 使う（名前の表を置き、新しい名前を全部書かせ、採らなかった案と repository の外の名前の種類を足した決定。a で直す元。基準3 の場面の出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点34「hook が、比べる基準の節があるかをどう照らすか」: 関係しない（比べる基準の節の照らし方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点40「hook の script の中の組み立てと、test の case」: 使う（test の case の並びの決定。a で直す case「既にある物: 表に無い名前は止める」の出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点10「前の決定を引く script の形と、hook の照らし方」: 関係しない（前の決定を引く script の形の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点14「データの例の型と、仮の名前の決まりの文面と、型の一覧を開いたかの照らし方」: 関係しない（データの例の型と仮の名前の決定）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `docs/development_standards/development_flow/comparison_with_existing.md` | 既にある置き場（使い方を変える。「案に出る名前を並べる」） | `plugins/tumeda-dev/docs/development_standards/development_flow/comparison_with_existing.md` |
| `hooks/validate-topic-presentation.md` | 既にある置き場（使い方を変える。「項目の一覧」の一行） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |
| `hooks/validate-topic-presentation.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `hooks/validate-topic-presentation.test.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

##### 示した後に hook に止められて直したこと

示した chat は、hook に止められた（2026-12-31）。

- 止められた理由のうち、標準（比べ方のカタログ、命名の索引、中身の置き場、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方）を最後の要約の後に開いていなかったのは、書く側の決まり（比べ方のカタログの「比べ方」: plugin の標準は最後の要約の後に一度開く）を外していた。案は、要約に残した覚えから書いていた。
- 比べた既にある物を「この往復で開いていない」とされた分は、同じ往復の中で、要約の境目より前に開いていた。hook が要約の境目から数える読み違えで、論点28 で扱う。
- 標準を開き直して当てると、比べる基準に、利用者の原文と、置き場を問う時の基準が抜けていた。基準を足し、案ごとの見え方を直した。カタログを読み直すと、「新しい名前」の行の「この種類に当てはまる時」が、a で表に書かないと決める名前にも当たっていた。この行を揃える変更を、a の変更集合に足した。推す案は変えていない。

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

#### 提案0へのフィードバック（論点23）

**結果:** 推す案 a に合意

> OK

三つ（論点22・23・24）をまとめて示し、hook に止められた後に、比べる基準を足し、論点23 の a に一行を足して示し直した返事への返事である。

### 決定（論点23）

名前の表に書く名前を、書く側の決まりで決める。表には、推す案（確かめるだけの論点では仮決め）が新しく名付ける物と、推す案が使い方を変える既にある物を書く。どちらも無い時は、表の代わりに一行を書く。hook は、表か一行があるかと、表の行を照らす。

- 直す物（文面は提案0 の diff のとおり）
  - `docs/development_standards/development_flow/comparison_with_existing.md` の「案に出る名前を並べる」で、表に書く名前を上のとおりにし、無い時の一行「推す案が新しく名付ける物と、使い方を変える既にある物は無い」と、その理由を足す。「採らなかった案の名前」「repository の外の名前」の種類と、その例の行を消す。推さない案にしか出ない名前と、repository の外の物の名前は書かない、と足す。
  - 同じ file のカタログの「新しい名前（どの種類の物でも）」の行の「この種類に当てはまる時」を、「推す案が、repository に無い名前を新しく付ける」にする。
  - `hooks/validate-topic-presentation.md` の「項目の一覧」の「既にある物との比べ方」の行の、照らす物を、提案0 の diff のとおりにする。
  - `hooks/validate-topic-presentation.mjs` の `checkCatalog` は、語を数えて表に全部あるかを照らすのをやめ、提案の回の検討記録に表か一行があるかを照らす。命名の README は、「（使い方を変える）」の無い行がある時に照らす。使われなくなる `codeNames`、`existsInRepository`、`walkFor` を消す。
  - `hooks/validate-topic-presentation.test.mjs` の「既にある物: 表に無い名前は止める」を、「表も、無いと書いた一行も無ければ止め、一行があれば通す」にする。雛形 `topicText` に無いと書いた一行を足す。表の行が全部「（使い方を変える）」なら命名の README を照らさない case を足す。
- 適用は、論点20 の決定のとおり、子論点が決まった後に提案5 の直しと一緒に行う。

選んだ理由:

- 書く側の決まりが表に書かせる物（比べる物）と、hook が数える物（repository の外の file の本文に無い語）が別の物だったため、書き手は比べない行を書き続け、設計の記録の中の名前で止められた。二つの種類は、hook を通すためだけの行であり、論点20 の決定に当たる。
- 無い時の一行は、前の決定の節が、使う決定の無い時も上位 10 件に判定を書くのと同じ扱いで、比べる工程を通ったことを記録に残す。
- 案 b（設計の記録の中の名前を repository にある名前と数える）は、二つの種類を残す。案 c（repository に無い語がある時だけ表を求める）は、推す案が何も名付けない時にも表を求めて止め、書き手には書く行が無い。

残る限界: 表を書いた上で、推す案が名付ける物の一つを書き落とした時は、hook は止めない。利用者が推さない案を選んだ時、その案の名前は比べていない。

## 論点24: 前の決定の節の「探した語」を、hook が script の出した形のまま読む形

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 確かめるだけ（全部小。読み方の一行と手順の一文を直すだけで、根拠を名指せる: 論点20 の決定と、前の作業の論点10 の決定。判定した回: イテレーション0）

論点18 を取り下げて寄せた中身である（論点18 の決定）。

### イテレーション0（論点24）: 「探した語」を、script が下書きに出した並びのまま読む

#### 提案0（論点24）

##### 困ること

前の決定を探す script（`skills/task-design/facilitate-discussion/scripts/search-past-decisions.mjs`）は、題から取った語を先に、書き手が `--term` で足した語を後に並べ、「、」でつないで、「探した語」の行を下書きに出す。題の中の `` ` `` で囲んだ code は、一つの語として取る。
hook は、この行を「、」と「,」で割って語に戻し、題から取れる語が全部あるかを見て、その語で script を走らせ直す（`hooks/validate-topic-presentation.mjs` の `checkPreviousDecisions`）。

題の code に「、」があると、hook はその語を割ってしまい、題の語が欠けていると止める。12-30 13:24 の論点16 で止められ、書き手は題の code を言い換えた（論点20 の検討記録の表）。

書く側の手順（`round-trip.md` の「根拠にする前例を探す」の 3）は、節に探した語を書くとだけ言い、script の下書きを貼るとは書いていない。

##### 直す物（仮決め a の変更集合）

1. `skills/task-design/facilitate-discussion/round-trip.md` の「根拠にする前例を探す」の 3 に、一文を足す。

```diff
-3. 同じrepositoryの`.design-records/`配下の議論記録の「決定」の節。論点を立てた時に、前の決定を引くscript（[`scripts/search-past-decisions.mjs`](scripts/search-past-decisions.mjs)）を、repositoryのrootで、今の作業の設計の記録のdirectoryを除いて、論点の題で走らせる（`node <このfileのdirectory>/scripts/search-past-decisions.mjs --root <repositoryのroot> --exclude <今の作業の設計の記録のdirectory> "<論点の題>"`）。scriptは題から語を取り、珍しい語ほど重く数えて決定を並べ、上位10件の決定の全文を出す。その論点の最初の回の検討記録に「過去の作業の決定（scriptで探した結果）」の節を置き、探した語、当たった件数、上位10件の一つずつに「使う（何に）」か「関係しない（理由）」を一行で書く。語は`--term <語>`で足してよいが、題から取った語は外さない。hookが、この節と、探した語で走らせ直した上位10件を照らす（[hookの説明](../../../hooks/validate-topic-presentation.md)）
+3. 同じrepositoryの`.design-records/`配下の議論記録の「決定」の節。論点を立てた時に、前の決定を引くscript（[`scripts/search-past-decisions.mjs`](scripts/search-past-decisions.mjs)）を、repositoryのrootで、今の作業の設計の記録のdirectoryを除いて、論点の題で走らせる（`node <このfileのdirectory>/scripts/search-past-decisions.mjs --root <repositoryのroot> --exclude <今の作業の設計の記録のdirectory> "<論点の題>"`）。scriptは題から語を取り、珍しい語ほど重く数えて決定を並べ、上位10件の決定の全文を出す。その論点の最初の回の検討記録に「過去の作業の決定（scriptで探した結果）」の節を置き、探した語、当たった件数、上位10件の一つずつに「使う（何に）」か「関係しない（理由）」を一行で書く。節は、scriptが最後に出す「検討記録に貼る節の下書き」を貼り、上位10件の行の末尾に判定を足して作る。語は`--term <語>`で足してよいが、題から取った語は外さない。hookが、この節と、探した語で走らせ直した上位10件を照らす（[hookの説明](../../../hooks/validate-topic-presentation.md)）
```

2. hook の script `hooks/validate-topic-presentation.mjs` の `checkPreviousDecisions` で、「探した語」の読み方を直す。

```diff
   const termsLine = section.find(l => /^-\s*探した語[:：]/u.test(l));
-  const searched = termsLine ? termsLine.replace(/^-\s*探した語[:：]\s*/u, "").split(/[、,]/u).map(s => s.trim()).filter(Boolean) : [];
-  const required = extractTerms(item.info.title);
-  const missing = required.filter(term => !searched.includes(term));
+  const required = extractTerms(item.info.title);
+  // script の下書きは、題から取った語を先に、足した語を後に「、」でつなぐ。題の語は、語の中の「、」で割らない。
+  const value = termsLine ? termsLine.replace(/^-\s*探した語[:：]\s*/u, "").trim() : "";
+  const head = required.join("、");
+  const extra = value === head ? [] : head && value.startsWith(`${head}、`) ? value.slice(head.length + 1).split("、").map(s => s.trim()).filter(Boolean) : null;
+  const searched = extra ? [...required, ...extra] : value.split(/[、,]/u).map(s => s.trim()).filter(Boolean);
+  const missing = extra ? [] : required.filter(term => !searched.includes(term));
```

行の頭が題の語の並びでない時（書き手が自分で並べた時）は、今と同じく語に割って、欠けた語を挙げる。

3. hook の test `hooks/validate-topic-presentation.test.mjs` に case を一つ足す。題に「、」を含む code があり、「探した語」の行が script の下書きのままなら通る。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| `round-trip.md` に足す一文 | 同じ 3 の中の、節に書く物を並べる文と、語を足してよいとする文 | — | 同じ（前の決定の節の書き方を変える時に、同じ文の並びで直す） | 同じ（前の決定の節の作り方の手順） |

##### 比べる基準

1. 書き手が script の下書きをそのまま貼った時に、止めないか（利用者の「書く側に同じことを守らせて初めて検証して守れているかの判定が機能する」。論点20 の決定）
2. 書き手が題から取った語を外した時に、止めるか（`round-trip.md` の「題から取った語は外さない」、前の作業の論点10 の決定）
3. 書く側に足す一文が、置き場の受け持つ範囲に入るか（問いの種類から: 置き場を問う）
4. 変える量（書き手が足した基準）

##### a. （仮決め）hook が、題から取った語を「、」でつないだ並びを行の頭で読み、残りを足した語として読む。書く側の手順に、下書きを貼ると書く

上の「直す物」のとおり。

- 基準1: 止めない。`--term` で足した語に「、」がある時だけ読み違える
- 基準2: 止める。行の頭が題の語の並びでなければ、語に割って、欠けた語を挙げる
- 基準3: 入る。足すのは、節の作り方を決める「根拠にする前例を探す」の 3 で、同じ 3 が節に書く物を並べている
- 基準4: `round-trip.md` に一文、script の約 6 行、test の case 一つ

##### b. script が語を一つずつ `` ` `` で囲んで下書きに出し、hook は囲んだ語を読む

- 基準1: 止めない。語に `` ` `` がある時だけ読み違える
- 基準2: 止める
- 基準3: 入る（a と同じ所）
- 基準4: script の下書きの形、hook、test、`round-trip.md` の一文。この作業と前の作業の記録にある「探した語」の行と、形が分かれる

##### 仮決めの根拠

- 前の作業の論点10 の決定で、script は題の語を外せず、題の語の後に足した語を並べる。a は、script が既に作るその並びを、hook がそのまま読む。
- 論点20 の決定は、hook の読み方を書く側の形に揃える。書く側の形（記録の行）を変える b より、a がこの向きに合う。

##### a でも残る限界

- `--term` で足した語に「、」があると、足した語を割って読む。走らせ直す語が変わり、上位 10 件が違うと止めることがある。

#### 検討記録（論点24・イテレーション0）

##### 起点

論点18 を取り下げて寄せた中身である（論点18 の決定）。論点20 の決定の、項目ごとの表で、「前の作業の決定」の探した語は、「、」で割る読み方が script の出す形と違うとし、この論点で直すとした。

##### 確かめたこと

- `plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.mjs` の `formatResult`（97〜111 行）: 下書きの「探した語」の行は、探した語を「、」でつなぐ。走らせる時の語は、題から取った語の後に `--term` の語を並べ、重なりを除く（133 行と 69 行）。
- 同じ script の `extractTerms`（15〜22 行）: `` ` `` で囲んだ code を一つの語として取る。code の中の「、」は語の中に残る。
- `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` の `checkPreviousDecisions`（334〜360 行）: 「探した語」の行を `[、,]` で割り、題から取った語が全部あるかと、割った語で走らせ直した上位 10 件を照らす。
- 論点20 の検討記録の表の 12-30 13:24 の行: 論点16 の題に `### 新しい物と比べる、既にある物の path` があり、止められた。題を言い換えた（論点16 の検討記録の 54 行）。

判断の行の括弧（「使う（…）」の中に「（」「）」がある時に、hook の型 `[^）]*` が括弧の中を読み違えるか）も確かめた。この作業と前の作業の記録の判定の行 180 行のうち、括弧の中に括弧があった行は 0 行だった。起きていないため、この論点に含めない。

##### 場面ごとの検討

| 場面 | 起きていたこと | a があったら |
| --- | --- | --- |
| 12-30 13:24 の論点16 | 題に「、」を含む code があり、script はそれを一つの語で出した。hook は「、」で割り、題の語が欠けたと止めた。書き手は題を言い換えた | 行の頭が題の語の並びと同じで、止めない。題を言い換えずに済む |
| 書き手が題の語を一つ外して書いた時 | — | 行の頭が題の語の並びと違い、語に割って、欠けた語を挙げて止める |
| `--term` で語を足した時 | 題の語の後に、足した語が続く | 足した語を読み、題の語と合わせて走らせ直す |

##### 過去の作業の決定（script で探した結果）

- 探した語: 決定、hook、script
- 当たった件数: 264 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点25「前の決定を引く script を走らせたかと、上位の決定への一行を、hook がどう照らすか」: 使う（探した語が題から取れる語を全部含むかと、走らせ直した上位 10 件を照らすと決めた決定。a で直す読み方の元）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点10「前の決定を引く script の形と、hook の照らし方」: 使う（題から語を取り、書き手は語を足せるが題の語を外せないとした決定。題の語が先で足した語が後という、a が読む並びの出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点40「hook の script の中の組み立てと、test の case」: 使う（test の case の並びの決定。a で case を足す所）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「hook の設定と script の置き場と名前」: 関係しない（hook の file の置き場と名前の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/implementation_review.md` の論点1「前の決定を引く script を、書き手がどう走らせるか（今の作業を除く渡し方）」: 使う（書き手が走らせる形を、hook が走らせ直す形に揃えた決定。a も、hook の読み方を書き手が貼る形に揃える）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点39「hook が応答のたびに動く負荷の上限（session の記録の読み方と、設定の timeout）」: 関係しない（負荷の上限の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（説明の file の置き場の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点20「決まりの文と hook の照らし方を一か所で保つ方法」: 関係しない（決まりのそばの hook への一文は、`round-trip.md` に既にあり、a でも変えない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 関係しない（語の意味で決まる項目の決定。探した語の読み方は文の形で決まる）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-41-45.md` の論点42「hook が誤って止める時に、利用者が hook だけを止める手段を作るか」: 関係しない（hook だけを止める手段を作らない決定。今回は hook の読み方を直す）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `skills/task-design/facilitate-discussion/round-trip.md` | 既にある置き場（使い方を変える。「根拠にする前例を探す」の 3 に一文足す） | `plugins/tumeda-dev/skills/task-design/facilitate-discussion/round-trip.md`、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.mjs` |
| `hooks/validate-topic-presentation.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `hooks/validate-topic-presentation.test.mjs` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` |

##### 示した後に hook に止められて直したこと

示した chat は、hook に止められた（2026-12-31）。

- 止められた理由のうち、標準（比べ方のカタログ、命名の索引、中身の置き場、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方）を最後の要約の後に開いていなかったのは、書く側の決まり（比べ方のカタログの「比べ方」: plugin の標準は最後の要約の後に一度開く）を外していた。案は、要約に残した覚えから書いていた。
- 比べた既にある物を「この往復で開いていない」とされた分は、同じ往復の中で、要約の境目より前に開いていた。hook が要約の境目から数える読み違えで、論点28 で扱う。
- 標準を開き直して当てると、比べる基準に、利用者の原文と、置き場を問う時の基準が抜けていた。基準を足し、案ごとの見え方を直した。仮決めは変えていない。

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

#### 提案0へのフィードバック（論点24）

**結果:** 仮決め a に合意

> OK

三つ（論点22・23・24）をまとめて示し、hook に止められた後に、比べる基準を足し、論点23 の a に一行を足して示し直した返事への返事である。

### 決定（論点24）

前の決定の節の「探した語」を、hook が script の下書きの並びのまま読む。書く側の手順に、script の下書きを貼ると書く。

- 直す物（文面は提案0 の diff のとおり）
  - `skills/task-design/facilitate-discussion/round-trip.md` の「根拠にする前例を探す」の 3 に、「節は、scriptが最後に出す「検討記録に貼る節の下書き」を貼り、上位10件の行の末尾に判定を足して作る。」を足す。
  - `hooks/validate-topic-presentation.mjs` の `checkPreviousDecisions` は、「探した語」の行の頭が、題から取った語を「、」でつないだ並びと同じなら、残りを「、」で割って足した語として読み、題の語と合わせて走らせ直す。行の頭が違えば、今と同じく語に割り、欠けた語を挙げる。
  - `hooks/validate-topic-presentation.test.mjs` に、題に「、」を含む code があり、「探した語」の行が下書きのままなら通る case を足す。
- 適用は、論点20 の決定のとおり、子論点が決まった後に提案5 の直しと一緒に行う。

選んだ理由: script は既に、題から取った語を先に、足した語を後に並べて出す（前の作業の論点10 の決定）。hook の読み方を書く側の形に揃える向き（論点20 の決定）に合い、記録の行の形を変える案 b より変える物が少ない。

残る限界: `--term` で足した語に「、」があると、足した語を割って読む。

## 論点25: chat に「比べる基準」の語があるかの照らしを、書く側の決まりに足すか、hook から外すか

**ステータス:** 決定

**親論点:** 論点20

**種別:** 修正要求

**重さ:** 確かめるだけ（全部小。足すのは思考の標準の一文で、根拠を名指せる: 論点20 の決定と、前の作業の論点13・論点34 の決定。判定した回: イテレーション0）

**依存先:** 論点20（論点20 の提案1 の一般則が決まれば、この論点はその当て方から決まる。a なら b に決まる）

### イテレーション0（論点25）: chat でも比べる基準を示すと、書く側の補助に足す

#### 提案0（論点25）

##### 困ること

hook は、案が二つ以上ある提案を示した chat に「比べる基準」の語があるかを照らす（前の作業の論点34 の決定）。

書く側の決まりは、比べる基準を提案に書くことは求めるが、chat にも示すとは書いていない（思考の標準 `making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」の手順1）。`round-trip.md` の「答え方を毎回添える」は、chat の案の行に中身を載せることを求めるが、比べる基準には触れない。論点20 の項目ごとの表で、書く側の工程が「無い」とした項目である。

そのため、書く側の決まりだけを読んで、基準を記録にだけ書いた書き手は止められる。この作業では、この照らしで止められた回は無い（論点19 の検討記録の「この作業で hook が止めた回」）。書き手の私が、hook が照らすと知っていて chat に書いていたためで、書く側の決まりを読んで書いたからではない。論点20 で hook の項目を書く側の手順と一つずつ比べて分かった。直さないと、hook を知らない書き手は止められるまで chat に基準を書かず、止められた後は、書く側の決まりに無い語を hook に合わせて足すことになる。一方、利用者は chat を読んで答える（`round-trip.md` の同じ節）。基準が chat に無いと、利用者は案を比べられない。照らす中身そのものは、書く側にも要る物である。

##### 直す物（仮決め a の変更集合）

`docs/think_standards/making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」の手順1 の一文を直す。補助の末尾の hook への一文と、hook は変えない。

```diff
-1. 相手がこの問いに答える時に使う基準を挙げる。案が二つ以上ある提案では、挙げた基準を「比べる基準」として提案に書く。
+1. 相手がこの問いに答える時に使う基準を挙げる。案が二つ以上ある提案では、挙げた基準を「比べる基準」として提案に書き、提案を chat で示す時も「比べる基準」として示す。相手は chat を読んで答えるためである。
```

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 補助の手順1 に足す一文 | 同じ補助の手順3（案ごとの違いを基準ごとの行で並べる）。`round-trip.md` の「答え方を毎回添える」の、chat の案の行に中身を載せる段落 | — | 同じ（比べる基準の決まりを変える時に、同じ補助で直す） | 補助と同じ（相手が答えるのに要る情報を載せる）。hook の「比べる基準」の項目が名指す決まりの在りかがこの補助で、選択肢の記号の決まり（前の作業の論点13）と同じく、chat の書き方を思考の標準の補助に置く。`round-trip.md` に置くと、比べる基準の決まりが二か所に分かれる |

##### 比べる基準

1. 書き手が書く側の決まりどおりに示した時に、止めないか（利用者の「書く側に同じことを守らせて初めて検証して守れているかの判定が機能する」。論点20 の決定）
2. 利用者が chat だけを読んで、案を比べられるか（`round-trip.md` の「利用者はchatを読んで答えるため」）
3. 足す一文が、置き場の受け持つ範囲に入るか。誰がいつ読むか（問いの種類から: 置き場を問う）
4. 変える量（書き手が足した基準）

##### a. （仮決め）書く側の補助に、chat でも「比べる基準」として示すと足す。hook の照らしは残す

上の「直す物」のとおり。

- 基準1: 止めない。決まりどおりに示せば、chat に基準がある
- 基準2: 比べられる
- 基準3: 入る。補助は、相手が答えるのに要る情報を提案に載せる決まりで、chat は相手が読んで答える提案である。読むのは提案を作る書き手で、提案を記録に書く時と chat で示す時に当てる
- 基準4: 一文

##### b. hook から chat の語の照らしを外す。書く側は変えない

- 基準1: 止めない
- 基準2: 書き手による。基準を記録にだけ書き、chat に書かない示し方が残る
- 基準3: 書く側に足さない
- 基準4: script の一行、hook の説明の file の一句、test の case

##### c. 変えない

- 基準1: 基準を記録にだけ書いた書き手を止める
- 基準2: 書き手による
- 基準3: 書く側に足さない
- 基準4: 無し

##### 仮決めの根拠

- 前の作業の論点34 の決定が照らす中身（chat に比べる基準がある）は、利用者が chat を読んで答えるために要る物である。食い違いは、書く側にその工程が無いことだけで、論点20 の決定（書く側に工程を置き、hook は工程を飛ばした時に止める）がそのまま当たる。
- 置き場は、hook の「比べる基準」の項目が名指す補助である。chat の書き方の決まりを思考の標準の補助に置き、hook が照らす形は、選択肢の記号（前の作業の論点13）と同じである。

##### a でも残る限界

- chat に「比べる基準」の語があっても、その基準で案を比べられるかは照らさない。意味で決まるため、決まりの file を開いたかで代える（前の作業の論点31）。

#### 検討記録（論点25・イテレーション0）

##### 起点

論点20 の決定（2026-12-31）の、項目ごとの表で、「chat に「比べる基準」の語があるか」は書く側の工程が無いとし、書く側に足すか hook から外すかを、この論点で決めるとした。

##### 確かめたこと

- `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` の `checkCriteria`（483〜490 行）: 案が二つ以上ある提案で、提案に「##### 比べる基準」の節があるかと、chat に「比べる基準」の語があるかを照らす。
- `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` の補助の手順1（260 行）: 提案に書くとだけある。手順3 は、案ごとの違いを基準ごとの行で並べる。補助の末尾に、hook の「比べる基準」の項目への一文がある。
- `plugins/tumeda-dev/skills/task-design/facilitate-discussion/round-trip.md` の「答え方を毎回添える」（195〜197 行）: chat では番号と仮決めの根拠を示し、案の行に中身を載せる。理由は「利用者はchatを読んで答えるため」。比べる基準には触れない。
- 前の作業の論点13 の決定: 選択肢の記号という chat の書き方の決まりを、同じ思考の標準の補助に置き、hook が chat の行を照らす。

判断: 照らす中身は利用者が答えるのに要る物で、hook から外すと、基準を chat に書かない示し方が残る。書く側に工程を足す。置き場は hook の項目が名指す補助で、`round-trip.md` に置くと比べる基準の決まりが二か所に分かれる。

##### 過去の作業の決定（script で探した結果）

- 探した語: chat、基準、hook
- 当たった件数: 115 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点34「hook が、比べる基準の節があるかをどう照らすか」: 使う（chat に「比べる基準」の語があるかを照らすと決めた決定。a は、書く側にその語で基準を示す決まりを足し、照らしはそのまま残す）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点1「論点を示す chat を、hook がどう見分けるか」: 関係しない（示した論点の見分け方の決定。論点22 で扱った）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（説明の file の置き場の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点13「選択肢の記号の決まりの文面と、hook の照らし方」: 使う（選択肢の記号という chat の書き方の決まりを、思考の標準の補助に置いて hook が照らすと決めた前例。a も、chat に基準を示す決まりを、hook の項目が名指す補助に置く）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「hook の設定と script の置き場と名前」: 関係しない（hook の file の置き場と名前の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点20「決まりの文と hook の照らし方を一か所で保つ方法」: 使う（決まりの文のそばに、hook が照らすことを一文で書く決定。補助の末尾に既にある一文を、a でもそのまま使う）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点25「前の決定を引く script を走らせたかと、上位の決定への一行を、hook がどう照らすか」: 関係しない（前の決定の節の照らし方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 関係しない（名前の表の照らし方の決定。論点23 で扱った）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 関係しない（語の意味で決まる項目の決定。chat に語があるかは文の形で決まる）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-36-40.md` の論点40「hook の script の中の組み立てと、test の case」: 関係しない（a は hook の script と test を変えない）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `docs/think_standards/making_and_choosing_options.md` | 既にある置き場（使い方を変える。補助の手順1） | `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md`、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/round-trip.md` |

##### この論点の決定で変わる design.md の節

完成後の姿（対象と読者の表の提案6 の行と、完成後の内容と構造の 6）、要件の MUST、付録の変更の実行区分。

##### 示した後に hook に止められて直したこと（12-31）

- hook は、表に `compactMetadata.preservedSegment.headUuid` が無いとした。この名前は論点28 の提案と chat にだけあり、この論点の提案には無い。書く側の決まり（`comparison_with_existing.md` の「案に出る名前を並べる」: 案を作る回の検討記録に、その案に出る名前を並べる）は外していないため、表も chat も直していない。hook が chat に出た名前を、示した論点の全部に当てた読み違えで、論点23 の決定（`codeNames` を外す）で消える。
- 止めた後に、この往復の途中で会話の要約が書き手の文脈に当たった（要約の文は 05:07 に作られ、文脈に当たったのは hook が照らした後の 05:12）。標準の中身が文脈から落ちたため、名前の索引、置き場の範囲、内容の濃さ、指示対象、普段の言葉、提案の型の一覧、案の作り方、記法の標準を開き直した。当てて直したのは二つである。
  - 困ることに、この照らしで止められた回が無いことと、直さない時に続くことを足した（`making_and_choosing_options.md` の「補助: 提案は、何が困るかの具体から書く」の、既にある仕組みを変える提案に書くこと）。
  - 比べる基準の 3 に、置き場を問う時の「誰がいつ読むか」を足し、a の行に書いた（同じ file の「補助: 提案には、相手が答えるのに要る情報を全て載せる」の手順1）。
- 案と推す案は変えていない。

#### 提案0へのフィードバック（論点25）

**結果:** 修正要求。仮決め a は成り立たない。原因は論点20 の一般則にあり、論点20 の提案1 で問い直す

> 25は何が問題でどう直そうとしてるの？
> そもそも、チャットに比べる基準を書かせることは本質的なの？ 質の担保が目的で、書くこと自体もオペレーションの副産物。記録に書けば良いだけのことをチャットに出させて、それを検出することが自己目的化してる

- a は、hook の照らし（chat の語）に合わせて、書く側へ工程を足す案だった。照らしの元（前の作業の保留メモ 019）で守りたかった質は、利用者が判断の基準ごとに案の違いを読めることで、思考の標準の手順1〜3 が作り、その跡は提案の「比べる基準」の節に残る。chat の語は、その質を作る工程の跡ではない。
- a を作ったのは、論点20 の一般則の「項目を足す時の手順」の 1（書く側に工程が無ければ、書く側へ工程を足す）を当てたためである。一般則を論点20 の提案1 で問い直し、この論点はその当て方で決める（依存先）。

### イテレーション1（論点25）: 取り下げる

#### 提案1（論点25）

論点25 を取り下げる。論点20 で hook を消すと決まり、chat に「比べる基準」の語があるかを照らす物が無くなったためである。書く側の決まり（`docs/think_standards/making_and_choosing_options.md`）は、比べる基準を提案（議論の記録）に書くと定め、chat に書くとは定めていない。利用者が提案0 に返した「記録に書けば良いだけのことをチャットに出させて、それを検出することが自己目的化してる」は、hook を消すことで当たらなくなる。

#### 提案1へのフィードバック（論点25）

**結果:** 取下げ（論点20 の決定の反映。利用者は論点20 の提案7 に「hookをやめるのはいい。」と答えた）

### 決定（論点25）

取り下げる。直す先の hook（chat の語を照らす項目）が、論点20 の決定で無くなった。書く側の決まりは変えない。
