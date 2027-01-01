# 議論記録（論点41〜論点45）

## 論点41: facilitate-discussion が扱う物・扱わない物と、扱わない物を扱いたくなった時の対処を、どこに、どう書くか

**ステータス:** 決定

**親論点:** 論点30

**種別:** 修正要求

**重さ:** 一つずつ考える（波及 中: facilitate-discussion の `SKILL.md` の「責務境界」を書き換え、この skill の file へ中身を足す時と、議論の中で扱わない物を使いたくなった時の読み方が変わる。利用者の前提への依存 中: 利用者が出した file の形と、`SKILL.md` に置く形のどちらを採るかは、利用者の考えで変わりうる。戻しにくさ 小: 文書の移動と数文で、戻せる。判定した回: イテレーション0）

### イテレーション0（論点41）: 扱う物・扱わない物と対処を書く file を作り、`SKILL.md` の「責務境界」を要点と案内にする

#### 提案0（論点41）

##### 今の形で何が困るか

facilitate-discussion の `SKILL.md` の「責務境界」は、この skill が持つ物（11 項目）と、使う側が持つ物（4 項目）を並べている。
使う側が持つ物は「議論の起動条件」「議論対象とconsumer固有制約のcontext」「discussion directoryの用意」「decisionの適用先、適用方法、適用後の再評価と後続workflow」で、どれも一行の名前だけである。
提案の前に何を読むか、何と比べるか、どの標準を当てるか、という議論の中身に固有の手順がどちらに入るかは書かれていない。
扱わない物を扱いたくなった時にどうするか（どこに書き、どう渡すか）も書かれていない。

論点36 の提案3 で、書き手は「責務境界」を読んだ状態で、回ごとに読む物を決める手順を議論の進め方の一部と考え、facilitate-discussion の `iteration.md` に置く案を推した。
提案4 でも、その形を a として並べた。
利用者は論点30 の議論の中で、facilitate-discussion に開発の物を直に書く形を既に退けていた（「faciliate-disscussionは汎用議論スキルだからそれにゴリゴリの開発のものを入れるのはセンス悪いと退けた」）。

##### 比べる基準

1. 扱う物・扱わない物と、扱わない物の対処を、この skill の directory の file に書くか（「facilitate-discussionディレクトリにこのスキルで扱うもの、扱わないものを説明するファイルを作ろうか。扱わない場合にどう対処するかも含めて」）
2. この skill の file へ中身を足そうとした時と、議論の中で扱わない物を使いたくなった時に、書き手の目の前にあるか（問いの種類から: 置き場を問うため、誰がいつ読むか）
3. 会話の要約の後も、文脈に残るか（書き手が足した基準。要約の後も文脈に付くのは `SKILL.md` の本文だけである。論点21 の skill-update-review の記録）
4. `SKILL.md` を長くしないか（書き手が足した基準）

##### 書く中身（a・b で共通）

扱わない物と、扱いたくなった時の対処は次の表にする。

| 扱わない物 | 持つ所 | 扱いたくなった時の対処 |
| --- | --- | --- |
| 議論を始める条件 | 使う側の skill（task-design の「discussionを開始する時と返却後」等） | 使う側の skill に書く。この skill は、明示して起動された時だけ動く |
| 議論の対象と、使う側に固有の制約 | 使う側 | 使う側が、起動する時に context で渡す |
| 議論の中身に固有の手順（提案の前に何を読むか、何と比べるか、どの標準を当てるか、作る物の種類ごとの決まり） | 使う側が渡す文書（task-design なら `comparison_with_existing.md`） | 使う側の文書に書き、入力の「提案を書く前に読む物」で渡す。この skill の file には、渡された物を読む所だけを置く |
| discussion directory の用意 | 使う側（task-design なら `prepare-design-record`） | 使う側が用意して渡す。この skill は推測で作らない |
| 決定の適用先、適用の仕方、適用後の見直しと後続 | 使う側 | 決定を一論点ずつ使う側へ返す。適用先を `design.md` や `tasklist.md` に固定しない |
| 作業の範囲の判断（今の作業の目的の内か外か） | 使う側（task-design なら `work_scope.md`） | 使う側が判定してから論点を渡す。この skill の scope の判定（論点を作るか）は、作業の範囲の判断を兼ねない |

扱う物は、今の「このskillが所有するもの」の 11 項目のままとする。
表の下に、やってしまいがちな失敗（論点36 の提案3・4）と、判断の問い「この skill の file へ足そうとしている中身は、議論の進め方か。議論の中身に固有の手順なら、使う側の文書に書いて渡す形にしたか」を置く。

##### a. （推奨）`facilitate-discussion/scope.md`（仮の名前）を作って扱う物・扱わない物・対処・失敗例を書き、`SKILL.md` の「責務境界」を要点と案内にする

新しい file の見出しと役割:

| 見出し | 役割と中身 |
| --- | --- |
| `# facilitate-discussion が扱う物と扱わない物` | この file が何のためにあり、いつ読むか（この skill の file へ中身を足す・直す前、議論の中で扱わない物を使いたくなった時） |
| `## 扱う物` | 今の「このskillが所有するもの」の 11 項目を移す |
| `## 扱わない物と、扱いたくなった時の対処` | 上の表 |
| `## やってしまいがちな失敗` | 論点36 の提案3・4 の例と、利用者の原文、判断の問い |

`SKILL.md` の「責務境界」:

```diff
 ## 責務境界
 
-### このskillが所有するもの
-
-- discussion fileの解決、作成、継続利用
-- 論点の開始、提案、必要な認識合わせ、検証、feedback routing、決定
-- 論点の重さの判定、一往復で示す論点の組、まとめた返事の振り分け
-- 各proposalと決定のself-containedな保存
-- 議論履歴と現在状態の更新
-- 論点採番と親子validation
-- 委託されたテーマ内で前回保存後に生じた議論の検出と同期
-- chat上で合意済みになった議論の再合意なしでの保存
-- 記録漏れを事後検出した場合の議論の再構成
-- 認識齟齬または修正要求を、具体案の前に原因ownerへroutingすること
-- discussion decisionの即時反映後に行う、一回限りの`doc-enricher`提案review
-
-### consumerが所有するもの
-
-- 議論の起動条件
-- 議論対象とconsumer固有制約のcontext
-- discussion directoryの用意
-- 一つの論点ごとに返されたdecisionの適用先、適用方法、適用後の再評価と後続workflow
-
-consumerの適用先を `design.md` や `tasklist.md` に固定しない。
+このskillは議論の進め方だけを扱う。discussion fileの解決と記録、論点の開始・提案・応答・決定、論点の重さと一往復の組、採番と親子、記録の同期と回復、原因ownerへのrouting、決定の後のreviewである。
+議論を始める条件、議論の対象と使う側の制約、議論の中身に固有の手順（提案の前に何を読むか、何と比べるか、どの標準を当てるか）、discussion directoryの用意、決定の適用、作業の範囲の判断は、使う側が持つ。
+扱う物・扱わない物の一覧と、扱わない物を扱いたくなった時の対処は[scope.md](scope.md)が持つ。このskillのfileへ中身を足す・直す前と、議論の中で扱わない物を使いたくなった時に、全文読む。
```

扱わない物の名前は `SKILL.md` に残す。
要約の後も文脈に付くのは `SKILL.md` の本文だけなので、名前まで file へ移すと、要約の後に扱わない物が目に入らなくなるためである。

##### b. file を作らず、`SKILL.md` の「責務境界」の「consumerが所有するもの」を、上の表と失敗例に書き換える

- 全てが `SKILL.md` にあり、skill が動いている間と要約の後は常に目の前にある。
- `SKILL.md` は約 20 行長くなる。
- 利用者の出した形（directory の file）ではない。

##### 案ごとの違い

| 比べる基準 | a | b |
| --- | --- | --- |
| 1. directory の file に書くか | 書く | 書かない（`SKILL.md` の節） |
| 2. 足す時・扱わない物を使いたくなった時に目の前にあるか | 扱わない物の名前は `SKILL.md` で常にある。対処と失敗例は `scope.md` を開いて読む | 全てが `SKILL.md` で常にある |
| 3. 要約の後も残るか | 名前だけが残る | 全てが残る |
| 4. `SKILL.md` を長くしないか | 今より短くなる | 約 20 行長くなる |

##### 推す理由

a は、利用者の出した形で、論点36 の誤りを止める一行（議論の中身に固有の手順は使う側が持つ）を `SKILL.md` に残し、対処と失敗例の詳しい所を file へ置く。
論点36 の提案3 を書いた時、書き手の前にあったのは `SKILL.md` で、そこに「議論の中身に固有の手順」の名前があれば、`iteration.md` へ置く前に当たった。
対処の中身（使う側の文書に書いて「提案を書く前に読む物」で渡す）は、当たった後に開けば足りる。

##### a でも残る問題

- `scope.md` を開く時点は、書き手が `SKILL.md` の案内に従うかに任される。
- 論点36 の提案4 で a を並べた誤りは、この file では止まらない。`iteration.md` の「a/b/cを作るための弱い対抗馬…は作らない」という既にある決まりを当てなかった誤りである。
- 会話の要約の後に `SKILL.md` が古い版のまま示される件（論点40）では、新しく足した要点も示されない。

#### 検討記録（論点41・イテレーション0）

##### 起点

論点36 の提案4 へのフィードバック。利用者が、この skill で扱う物・扱わない物と、扱わない場合の対処を説明する file を、facilitate-discussion の directory に作る案を出した。

##### 場面ごとに、a があったら何が変わったか

`route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」に沿った。

- 場面1: 論点36 の提案3（2027-01-01）
  - 起きていたこと: 書き手は facilitate-discussion の `SKILL.md`（「責務境界」を含む）を起動し直して読んでいた。「議論対象とconsumer固有制約のcontext」を使う側の物と読んでいたが、回ごとに読む物を決める手順はそれに当たらず、議論の進め方だと考えた。
  - a があったら: `SKILL.md` の「責務境界」に「議論の中身に固有の手順（提案の前に何を読むか、何と比べるか、どの標準を当てるか）…は、使う側が持つ」とある。`iteration.md` へ手順を書く前に、書こうとしている物がこの名前そのものだと分かる。`scope.md` の表の行から、使う側の文書に書いて「提案を書く前に読む物」で渡す形になる。
- 場面2: 論点36 の提案4（2027-01-01）
  - 起きていたこと: b を推す理由に「facilitate-discussion は議論の進め方だけを持ち」と書きながら、提案3 の a を a として並べた。
  - a があったら: a の要点は場面1 と同じく効くが、並べたこと自体は、`iteration.md` の「弱い対抗馬は作らない」を当てなかった誤りで、a では止まらない。
- 場面3: 論点30 の議論の中で、facilitate-discussion に開発の物を直に書く形を利用者が退けた場面
  - a があったら: 表の「議論の中身に固有の手順」の行に当たり、案として出す前に、使う側の文書に置く形へ変わる。

##### 設計時の skill-update-review

構造案（「責務境界」の一覧を新しい内部の file へ移す）の採用前に当てた。結果は `skill-update-review.md` の「設計時（論点41 の採用前、2027-01-01）」に書いた。候補なし。

##### 提案を書く前に読んだ物（`comparison_with_existing.md` の「比べ方」の手順）

| 名前 | 何の名前か | 比べるために読んだ既にある物 | 読んだ回 |
| --- | --- | --- | --- |
| `scope.md`（仮） | 新しい名前（file） | `naming/core.md`、`naming/file.md`、同じ directory の file の名前 | 今回 |
| `facilitate-discussion/` の directory | 既にある置き場（使い方を変える） | 同じ directory の file（`round-trip.md`、`iteration.md`、`route-to-cause-owner.md`、`read-discussion.md`、`resolve-discussion.md`、`split-discussion.md`、`record-recovery.md`） | 今回 |
| `facilitate-discussion/SKILL.md` の「責務境界」 | 既にある置き場（使い方を変える） | 同じ節、`content_placement_policy.md` | 今回 |

file の名前: 同じ directory の file は、どれも手順を名指す（`round-trip.md`、`read-discussion.md` 等）。
`scope.md` は手順ではなく、この skill の範囲を書く file で、種類が違う。
`naming/file.md` の「直上ディレクトリのコンテキストを継承する」で `facilitate-discussion/scope.md` と読むと、facilitate-discussion の範囲と読める。
名前は仮で、この論点の答えに含める。

#### 提案0へのフィードバック（論点41）

**結果:** 合意（a）

> ok

### 決定（論点41）

facilitate-discussion が扱う物・扱わない物と、扱わない物を扱いたくなった時の対処を、新しい file `facilitate-discussion/responsibility-boundary.md`（名前は論点42 の決定）に書く。`SKILL.md` の「責務境界」は、扱う物と扱わない物の名前を並べた要点と、`responsibility-boundary.md` への案内（いつ読むか）の三文にする（提案0 の a）。

変更集合:

- `responsibility-boundary.md` を作る。見出しは「facilitate-discussion が扱う物と扱わない物」（何のための file で、いつ読むか）、「扱う物」（今の「このskillが所有するもの」の 11 項目）、「扱わない物と、扱いたくなった時の対処」（提案0 の「書く中身」の表の 6 行）、「やってしまいがちな失敗」（論点36 の提案3・4 の例と利用者の原文、判断の問い）。
- `SKILL.md` の「責務境界」の二つの小見出しと一覧、「consumerの適用先を…固定しない」の一文を、要点と案内の三文に置き換える。固定しない決まりは、`responsibility-boundary.md` の表の「決定の適用先…」の行に移る。

理由: 利用者の出した形（この skill の directory の file）で、扱わない物の名前（特に「議論の中身に固有の手順」）を、会話の要約の後も文脈に残る `SKILL.md` に置き、対処と失敗例の詳しい所を file に置く。

制約: `responsibility-boundary.md` を開く時点は、書き手が `SKILL.md` の案内に従うかに任される。論点36 の提案4 で外れた形を案として並べた誤り（`iteration.md` の「弱い対抗馬は作らない」を当てなかった）は、この file では止まらない。要約の後に `SKILL.md` が古い版のまま示される件は論点40 で扱う。

名前: 適用の後の document-review の指摘を受け、論点42 で `scope.md` から `responsibility-boundary.md` に改めた（論点42 の決定）。

## 論点42: facilitate-discussion が扱う物・扱わない物を書いた file の名前（今は `scope.md`）を、どうするか

**ステータス:** 決定

**親論点:** 論点41

**種別:** レビュー指摘

**重さ:** まとめて考える（利用者の前提への依存 中: 名前の候補から選ぶのは、利用者の読み方で変わりうる。他は小: 名前を変えても、直すのは file の名前と `SKILL.md` の案内の一行である。判定した回: イテレーション0）

### イテレーション0（論点42）: 名前がぶつかる所を確かめ、名前の案を作る

#### 提案0（論点42）

##### 何が困るか

論点41 で作った `skills/task-design/facilitate-discussion/scope.md` は、この skill が扱う物・扱わない物と、扱わない物を扱いたくなった時の対処を書いた file である。
中身は、扱う物の 11 項目、扱わない物と対処の表の 6 行、論点36 の失敗例、判断の問いである。
`SKILL.md` の「責務境界」の節が、この file へ案内している。

同じ skill の中で、scope は「議論の範囲」（その論点が今の議論の目的に入るか）の意味で使われている。
`SKILL.md` の見出し「scopeと親子関係」「scope外の既存論点を取り下げる」、本文の「discussion scope外」「委託scope」、`iteration.md` の「scope外」「decision scope」等である。

facilitate-discussion を進める人は、議論の中で出た事柄を扱うかを決める時に、「scopeと親子関係」と `scope.md` の両方を読む。
同じ人が同じ場面で、同じ語の違う意味に出会う。
例えば、「scope外の既存論点を取り下げる」を読んだ人は、`scope.md` を、論点を取り下げる範囲の決まりと読みうる。

##### 案

- a. （推奨）`responsibility-boundary.md` に改める
- b. `scope.md` のまま

##### 比べる基準

| 基準 | a. `responsibility-boundary.md` | b. `scope.md` |
| --- | --- | --- |
| 1. 名前が file の中身に合うか | 合う | 合う |
| 2. 同じ読み手が同じ場面で出会う語と、意味がぶつからないか | ぶつからない | 「議論の範囲」の scope とぶつかる |
| 3. `SKILL.md` の節から辿れ、同じ directory の並びに合うか | 節「責務境界」と同じ語で辿れる | 節の名前と対応しない |

- 1 は、名前を問う論点の基準である。中身は、利用者の言う「このスキルで扱うもの、扱わないものを説明するファイル」「扱わない場合にどう対処するかも含めて」（論点41 の起点）である。
- 2 は `naming/core.md` の「表現が同じでも、名前空間が違えば別の意味を持つ」、3 は `naming/file.md` の「同階層の存在と足並みを揃える」の基準である。
- a の「責務境界」は、plugin の中で、skill の受け持ちの境の意味で既に使われている。facilitate-discussion、name-work-directory、escalate-plugin-skill-fix の `SKILL.md` の見出しである。
  - `naming/core.md` は、意味が同じなら確立した語を使い、別の語を作らないと定める。
- 前の作業にも、名前に scope を使う候補を退けた決定がある。置き場の規範の file の名前で、`promised_scope_policy.md` を「何の約束の範囲か名前だけでは分からない」として退けた（`.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/` の論点24）。

##### a で変わる物

| 対象 | 変更 |
| --- | --- |
| `skills/task-design/facilitate-discussion/scope.md` | `responsibility-boundary.md` へ名前を変える。中身は変えない |
| 同じ skill の `SKILL.md` の「責務境界」の案内の一行 | link を `[responsibility-boundary.md](responsibility-boundary.md)` へ変える |
| この作業の `design.md` の「（付録）変更の実行区分」の論点41 の行 | file の名前を変え、名前は論点42 で決めたと書く |

- validator と他の file は、`scope.md` を指していない。
- この作業の議論の記録（論点41・42 の過去の回）は書き換えない。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| `responsibility-boundary.md` | 同じ directory の `route-to-cause-owner.md`、`split-discussion.md`、`record-recovery.md` 等 | 同じ（`SKILL.md` の工程や節の名前を英語にした kebab-case。`route-to-cause-owner.md` は「認識齟齬を原因ownerへ戻す」） | 同じ（`SKILL.md` の案内の行と一緒に消す） | 同じ（`SKILL.md` の節の詳細を持ち、その節から案内される） |

#### 検討記録（論点42・イテレーション0）

##### 起点

論点41 の決定を適用した後（commit `69e7690`）、作った `facilitate-discussion/scope.md` に document-review の作成時の観点を当てた。
命名の観点（`naming/core.md` の「表現が同じでも、名前空間が違えば別の意味を持つ」）で、指摘が一つ出た。
他の観点（濃さ、記法、指示対象、普段の言葉、機密、暫定性）では、指摘は無かった。

facilitate-discussion の中では、scope を「議論の範囲（その論点が今の議論の目的に入るか）」の意味で使っている。

- `SKILL.md`: 見出し「scopeと親子関係」、「discussion scope内」「discussion scope外」、見出し「scope外の既存論点を取り下げる」、「委託scope」
- `iteration.md`: 「discussion scopeへ属する理由」「scope外」「decision scope」
- `round-trip.md`: 「（SKILL.md「scopeと親子関係」）」
- `record-recovery.md`: 一か所

`scope.md` は、この skill が受け持つ範囲（扱う物・扱わない物）を書く file である。
同じ skill の中で、一つの語が「議論の範囲」と「skill が受け持つ範囲」の二つを指すことになる。
読み手は、`SKILL.md` の「scope外」と `scope.md` を、同じ意味で読みうる。

名前の案は次の回で作る。
控えておく候補は、`SKILL.md` の見出しに合わせた `responsibility-boundary.md` と、使う側との境を名指す `boundary-with-consumers.md` である。

##### 過去の作業の決定（script で探した結果）

論点を立てた時に走らせていなかったため、案を作るこの回で走らせた。

- 探した語: facilitate-discussion、file、名前、scope、md
- 当たった件数: 446 件
- `.design-records/2026/202612/20261219-adopt-escalated-discussion-process-fixes/task-design-discussion.md` の論点1「`facilitate-discussion` の原因の分類から決定の後の review までを、今の作業で同じ skill の内部指示へ切り出すか（skill-update-review の候補）」: 使う（facilitate-discussion の内部指示の file を、`SKILL.md` の節「認識齟齬を原因ownerへ戻す」を英語にして `route-to-cause-owner.md` と名付けた前例。名前は同じ作業の論点9 で決めた）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点23「名前と関係しない判断に naming/core.md へ頼っていることを、どう扱うか」: 関係しない（命名の標準を名前以外の判断に使うことの扱いで、名前の決め方ではない）
- `.design-records/2026/202610/20261027-adopt-escalated-design-process-improvements/task-design-discussion.md` の論点2「その場で気付いた不備を拾うか切り出すかの基準と、対になる scope の判定を、どこに置き、どの経路から当てるか」: 関係しない（作業の範囲の判定の置き場で、この skill の file の名前ではない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点24「置き場の範囲を照らす規範の file の名前」: 使う（`promised_scope_policy.md` を「何の約束の範囲か名前だけでは分からない」として退け、同じ directory の並びと語尾を揃えて名付けた前例）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点27「カタログの file の名前」: 使う（初めて読む人がどう予想するかと、同じ directory の並びの形で名前を決めた前例）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 関係しない（内部指示に分けるかの判断で、名前ではない。hook は論点20 で消した）
- `.design-records/2026/202611/20261122-redefine-steering-role-and-naming/task-design-discussion/task-design-discussion-11-15.md` の論点12「締めくくりの確認とplan無しの公開を、task-designの内部指示のfileへ分けるか」: 関係しない（内部指示の file へ分けるかの判断で、名前ではない）
- `.design-records/2026/202610/20261027-adopt-escalated-design-process-improvements/task-design-discussion.md` の論点4「`validate-plugin` が今の既定 branch でも失敗している 4 件を、今の作業で拾うか」: 関係しない（validator の失敗の扱い）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点14「データの例の型と、仮の名前の決まりの文面と、型の一覧を開いたかの照らし方」: 関係しない（仮の名前の示し方で、file の名前の決め方ではない）
- `.design-records/2026/202611/20261115-replace-english-jargon-in-outcome-sections/task-design-discussion.md` の論点5「design.md・roadmap.mdのテンプレートの見出し・labelをどう言い換えるか」: 関係しない（雛形の見出しの言い換え）

##### 名前の候補を、命名の標準に当てる

控えていた二つの候補（`responsibility-boundary.md`、`boundary-with-consumers.md`）を、`naming/core.md` と `naming/file.md` に当てた。

- 名前空間: facilitate-discussion を進める人は、議論の中で出た事柄を扱うかを決める時に、`SKILL.md` の「scopeと親子関係」と `scope.md` の両方を読む。
  - 同じ読み手が同じ場面で出会うため、同じ名前空間にある。意味は違う（議論の範囲と、skill の受け持ちの境）。`naming/core.md` のとおり、別の名前にする。
- 確立した語: plugin の中で「責務境界」は、skill の受け持ちの境の意味で、三つの skill の `SKILL.md` の見出しに使われている（facilitate-discussion、name-work-directory、escalate-plugin-skill-fix）。
  - file の中身と意味が同じため、この語を使う。
  - `boundary-with-consumers.md` は、同じ意味に別の語を作ることになるため、案にしない。
- 同じ directory の並び: 他の file は、`SKILL.md` の工程や節の詳細を持ち、その名前を英語の kebab-case にした名前を持つ（`route-to-cause-owner.md` は「認識齟齬を原因ownerへ戻す」）。
  - `responsibility-boundary.md` は `SKILL.md` の「責務境界」の詳細であり、並びに合う。
- 直上の directory: `facilitate-discussion/responsibility-boundary.md` と読み、「facilitate-discussion の責務境界」として意味が通る。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 | 読んだ回 |
| --- | --- | --- | --- |
| `responsibility-boundary.md` | 新しい名前 | `naming/core.md`、`naming/file.md`、facilitate-discussion の directory の file の並び、三つの skill の `SKILL.md` の「責務境界」の見出し | 今回 |
| facilitate-discussion の `SKILL.md` の「責務境界」の案内の一行 | 既にある置き場（使い方を変える） | 論点41 の決定で書いた一行（commit `69e7690`） | 論点41 の決定の記録 |

##### その論点の決定で変わる design.md の節

「（付録）変更の実行区分」の論点41 の行（file の名前）。

#### 提案0へのフィードバック（論点42）

**結果:** 合意（a）

> ok

### 決定（論点42）

facilitate-discussion が扱う物・扱わない物と、扱わない物を扱いたくなった時の対処を書いた file の名前を、`scope.md` から `responsibility-boundary.md` に改める（提案0 の a）。
中身は変えない。同じ skill の `SKILL.md` の「責務境界」の案内の link と、この作業の `design.md` の論点41 の行を新しい名前へ直す。

理由: 同じ skill の中で、scope は「議論の範囲」の意味で使われ、議論の中で出た事柄を扱うかを決める時に、同じ読み手が両方に出会う（`naming/core.md` の「表現が同じでも、名前空間が違えば別の意味を持つ」）。
「責務境界」は、plugin の中で skill の受け持ちの境の意味で既に使われ、`SKILL.md` の節の名前とも対応する。

## 論点43: 要約の後に起動済みの skill を起動し直させる hook の file の名前

**ステータス:** 決定

**親論点:** 論点40

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（論点を立てた時に判定。案を作る時に判定し直す。消した hook の名前の並び（動きを表す英語の kebab-case）に倣え、名前を変えても直すのは hook の 4 file と、設定・validator・README・context の参照である）

**依存先:** 論点40（hook を作る案（提案0 の a か c）に決まれば、名前の案を作る。hook を作らない案（b）に決まれば取り下げる）

### 決定（論点43）

取り下げる。依存先の論点40 が、hook を作らない形（提案0 の b）に決まったため（依存先の行のとおり）。
