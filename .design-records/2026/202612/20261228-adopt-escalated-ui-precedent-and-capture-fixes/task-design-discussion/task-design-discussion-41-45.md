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

## 論点44: 議論の記録を照らす check が表を書き手に出す形

**ステータス:** 決定

**親論点:** 論点30

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及 中: facilitate-discussion の「入力」・`iteration.md`・`read-discussion.md`・check の script と test、task-design の §4 が変わる。確かめる手間 中: check の出力の見本と、beta 版で入れた後の出方を見る必要がある。利用者の前提への依存 中: 出なくてよい時にも表が出ることを、利用者がノイズとみるかで推す案が変わる。戻しにくさは小。判定した回: イテレーション0）

### イテレーション0（論点44）: check が表を出す時点と、表を見つける形

#### 提案0（論点44）

##### 何が困るか

論点30 で、案がすることの種類ごとの表（中身は論点31 で決めた）を、議論の記録を照らす check（facilitate-discussion の script `inspect-discussion.mjs` の `check`）が、答えを待つ提案がある時に書き手に出すと決めた。
そのまま作ると、二つの所で困る。

- check は表の path を持てない。
  表の行は、開発の決まり（`work_scope.md`、`comparison_with_existing.md`）や、文書を直す手順（`doc-enricher`）を指す。
  論点41 で、facilitate-discussion は議論の進め方だけを持ち、どの標準を当てるかは使う側（task-design）の文書に書いて渡すと決めた。
  表は task-design の側に置く（置き場と名前は論点32）。check が表の path を直に持つと、facilitate-discussion が task-design の file を知ることになる。
- 「答えを待つ提案がある時」は、ほぼいつもになる。
  この作業の議論の記録では、論点1・4・15・16 が、何往復も前から答えを待っている。
  check は、利用者の返事を読み始める時（`read-discussion.md` の手順2）と、提案を保存した後に走る。どちらの時も答えを待つ論点があるため、表は check のたびに出る。

##### 表の渡し方（a・b で同じ）

論点36 で決めた「提案を書く前に読む物」と同じ形で渡す。

- task-design は、表の file を「提案を示す前に当てる物」として facilitate-discussion へ渡す。
- facilitate-discussion は、渡された file を、議論の記録の冒頭の節 `## 提案を示す前に当てる物` に書く。書き方は節 `## 提案を書く前に読む物` と同じにする（plugin の file は plugin の root からの path で書く）。
- check は、この節に書かれた file を読んで出す。何が書かれているかは問わない。

##### 案: check が表を出す時点

- a. （推奨）状態が応答待ちの論点が一つでもあれば、check のたびに表を出す。止めない
- b. check に `--before-presenting` を付けて走らせた時だけ表を出す。書き手は、提案を保存した後、示す前に、付けて走らせる

| 比べる基準 | a | b |
| --- | --- | --- |
| 示す直前に、表が書き手の前にあるか | ある。提案を保存した後の check で必ず出る | 書き手が `--before-presenting` を付けた時だけある |
| 出なくてよい時に出るか | 出る。利用者の返事を読み始める時の check にも出る。答えを待つ論点が残る間は、check のたびに表の約 20 行が出る | 出ない |
| facilitate-discussion が開発の中身を持たないか | 持たない。節に書かれた file を出すだけ | 同じ |

- 一行目と二行目は、消した hook に向けた利用者の問い（「ヒットさせたいやつにヒットさせられる？ヒットさせたくないやつに引っ掛けてノイズにならない？」）から引いた。
- 三行目は、論点41 の起点にした利用者の言葉（「faciliate-disscussionは汎用議論スキルだからそれにゴリゴリの開発のものを入れるのはセンス悪いと退けた。だけど、使う側から注入する形なら開発べったりじゃなくなる」）から引いた。

a を推すのは、b では書き手が `--before-presenting` を付け忘れると表が出ないためである。
付け忘れは、要る時に要る物を開かないという元の問題と同じ形で、b はそれを塞がない。
a で余計に出る表は、止めず、利用者の画面にも出ない。check の出力は、書き手の tool の結果にだけ出る。
出なくてよい時にも出る代わりに、示す前には必ず出る。

##### check の出力（a の見本）

```json
{
  "action": "check",
  "problems": [],
  "topic_count": 44,
  "next_topic": 45,
  "split_required": true,
  "apply_before_presenting": [
    {
      "path": "docs/development_standards/development_flow/proposal_self_review.md",
      "lines": [
        "# 提案を示す前の自己レビュー",
        "",
        "答えを待つ提案ごとに、案がすることに当たる行を選び、その行の問いに答えてから示す。答えで案が変わる所だけを直し、問いに答えたことを示すための文や比べは足さない。",
        "",
        "| 案がすること | 当てる問い（既にある file の文のまま） | 問いのある所 |",
        "| --- | --- | --- |",
        "| 1. 別の作業・後の段・利用者の判断へ回す | 「この作業の本懐は何か。回そうとしているものは、本懐に入らないか」… | `docs/development_standards/development_flow/work_scope.md` |",
        "…"
      ]
    }
  ]
}
```

- 表の file の path と名前は仮である（論点32 で決める）。
- 節に書かれた file が読めない時は、その file の欄に読めなかったことを書き、止めない。exit code は変えない。
- 応答待ちの論点が無い時と、節が無い時は、`apply_before_presenting` を出さない。

##### a で変わる物

| file | 変えること |
| --- | --- |
| `skills/task-design/facilitate-discussion/SKILL.md` の「入力」 | 使う側は「提案を示す前に当てる物」も渡せる、と足す。節 `## 提案を示す前に当てる物` の置き方と、check がその file を出すことを書く |
| `skills/task-design/facilitate-discussion/iteration.md` の「保存した回を提示可能にする」 | 保存した後に check を走らせ、節の file が出たら、その file の当て方で、これから示す提案に当ててから示す、と足す |
| `skills/task-design/facilitate-discussion/read-discussion.md` の手順2 | check は、応答待ちの論点があれば、節の file も出す、と足す |
| `skills/task-design/facilitate-discussion/responsibility-boundary.md` の「議論の中身に固有の手順」の行 | 渡し方に「提案を示す前に当てる物」を足す |
| `skills/task-design/facilitate-discussion/scripts/inspect-discussion.mjs` と `inspect-discussion.test.mjs` | check の出力に `apply_before_presenting` を足す。節が無い時、応答待ちの論点が無い時、file が読めない時の case を test に足す |
| `skills/task-design/task-design/SKILL.md` の §4（`facilitate-discussion`へ渡す設計context） | 表の file を「提案を示す前に当てる物」として渡す、と足す |
| この作業の議論の記録の索引 | 節 `## 提案を示す前に当てる物` を置く |

- check の振る舞いを変えるため、beta 版で入れ、この作業の残りの論点で出方を確かめる（論点30 の決定の「版」）。
- b では、`iteration.md` に足す文が「`--before-presenting` を付けて走らせる」になり、`read-discussion.md` は変えない。

##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| 節 `## 提案を示す前に当てる物` | 節 `## 提案を書く前に読む物`（論点36） | 同じ形（「提案を〜前に〜物」） | 同じ（使う側が一覧を変えたら書き換える） | 違う（読む物は、書く前に書き手が全文を読む。当てる物は、示す前に check が出す） |
| check の出力の `apply_before_presenting` | check の出力の `topic_count`・`next_topic`・`split_required`、read の出力の `needs_full_read` | 同じ（snake_case の英語の句） | — | 違う（ほかの欄は構造を確かめた結果で、この欄は書き手に渡す物） |

#### 検討記録（論点44・イテレーション0）

##### 論点32 から分けた理由

論点32 の題「表の置き場と、議論の記録を照らす check が表を書き手に出す形」には、対象が二つ並んでいた。
示す直前に、`SKILL.md` の「decisionの境界を判定する」の問い（タイトルに並べた対象の一つを外しても、残りへの答えは成り立つか）を当てた。

- 表の置き場を外しても、check が表を出す時点への答えは成り立つ。check は節に書かれた file を出すだけで、file がどこにあるかを問わない。
- 出す時点を外しても、表の置き場への答えは成り立つ。
- 重さが違う。置き場は、前の作業の決定（下の「過去の作業の決定」の 6 と 8）と論点41 から推す案を導け、まとめて考える。出す時点は、出なくてよい時に出るのを利用者が許すかで推す案が変わり、一つずつ考える。

そこで、check が表を出す形をこの論点44 に分け、論点32 の題を「案がすることの種類ごとの表の置き場と名前」に改めた。
論点33・34 は表の file の path を指すため、依存先に論点32 を足した。
論点30 の決定の子論点の行と、`design.md` の TBD の行も、二つの論点を指すように直した。

##### 起点

- 論点30 の決定: 「議論の記録を保存した後に走らせる `inspect-discussion.mjs check` が、答えを待つ提案がある時に、この表を書き手に出す。止めない。」「版: check の振る舞いを変える分は、beta 版で入れて確かめる」
- 論点41 の決定（`responsibility-boundary.md` の「扱わない物」の表）: 議論の中身に固有の手順（どの標準を当てるか等）は、使う側の文書に書き、入力の「提案を書く前に読む物」で渡す。facilitate-discussion の file には、渡された物を読む所だけを置く。
- 論点36 の決定: 使う側が渡した file を、議論の記録の冒頭の節 `## 提案を書く前に読む物` に書き、提案のたびに全文読む。

##### check が走る時と、答えを待つ論点の数

- 知りたいこと: 論点30 の「答えを待つ提案がある時」に出すと、表はいつ出るか。
- 方法: facilitate-discussion と task-design の md から、`check` を名指す文を探した。この作業の議論の記録で、状態が応答待ちの論点を数えた。
- 結果:
  - 手順が check を名指すのは、`read-discussion.md` の手順2（読む前に構造を確かめる）だけである。読むのは、利用者の返事を扱い始める時と、書く前に読み直す時である。保存した後に check を走らせると書いた手順は無い。この作業では、保存した後に構造を確かめるため、書き手が check を走らせてきた。
  - 応答待ちの論点は四つ（論点1・4・15・16）で、どれも何往復も前に示したまま、答えを待っている。
- 解釈: 「答えを待つ提案がある時」は、この作業では check のたびになる。示す直前に表を出すには、保存した後に check を走らせる文を手順に足す必要がある（a・b とも）。

##### check の出力を読む物

- 知りたいこと: check の出力に欄を足すと、壊れる物があるか。
- 方法: plugin と `scripts/` の下で、md の外の file から `inspect-discussion` を名指す物を探した。`inspect-discussion.mjs` の出力の書き方を読んだ。
- 結果: 名指すのは `validate-wrap-up-review.mjs`、`scripts/verification/test-task-design-handoff.mjs`、`scripts/verification/validate-plugin.mjs`、`inspect-discussion.test.mjs`、`search-past-decisions.test.mjs` である。出力は JSON（`JSON.stringify(result, null, 2)`）で、欄を足しても JSON として読む側は読める。
- 未確認: 出力の全体を比べる test があるか。あれば実装の時に test を直す。どちらでも案は変わらない。

##### 過去の作業の決定（script で探した結果）

- 探した語: 議論、記録、check、書き手
- 当たった件数: 214 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/implementation_review.md` の論点1「前の決定を引く script を、書き手がどう走らせるか（今の作業を除く渡し方）」: 関係しない（前の決定を引く script の `--exclude` の渡し方の問いで、check が表を出す時点とは別の問い）
- `.design-records/2026/202611/20261122-redefine-steering-role-and-naming/task-design-discussion/task-design-discussion-6-10.md` の論点9「記録をcommitへ載せる順序の規則の置き場所」: 使う（汎用の skill に特定の作業の記録の決まりを置かない前例。表を facilitate-discussion に持たせず、使う側から渡す根拠にした）
- `.design-records/2026/202611/20261121-exempt-infrastructure-work-from-external-action-stops/task-design-discussion.md` の論点1「基盤の変更を停止・確認 task の対象から外す条件を、どこにどう書くか」: 関係しない（tasklist の止まる task の条件の問いで、check の出し方とは別の問い）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-41-45.md` の論点43「受け入れ基準」: 使う（hook の振る舞いを、実際の session で確かめた前例。check の出力も beta 版で入れ、この作業の残りの論点で確かめる）
- `.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点17「照らす script の名前」: 使う（`validate` は満たさなければ失敗する検査の語と決めた前例。止めない出力の欄の名前に、失敗を表す語を使わない根拠にした）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点2「hook に止められた時の直し方と、hook が照らす項目の一覧を、facilitate-discussion の新しい内部指示に分けるか」: 使う（hook が照らす項目の一覧は、四つの持ち主の決まりを指すため facilitate-discussion の外に置いた前例。表も持ち主が分かれるため、check は使う側が渡した file を出すだけにする）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-1-5.md` の論点4「照らす項目を当てる応答の範囲」: 使う（当てる範囲を、記録から見分けられる物に限った前例。示したかどうかは記録から見分けられないため、「まだ示していない提案だけに出す」形を案にしなかった）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 使う（task-design がカタログを facilitate-discussion へ渡す設計の文脈に入れた前例。表も task-design が渡す）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点6「hook が照らせない時の扱い」: 使う（照らせない時は止めずに通し、照らせなかったことを知らせる前例。節の file が読めない時も止めず、出力に読めなかったことを書く）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点10「前の決定を引く script の形と、hook の照らし方」: 使う（facilitate-discussion の script は node の標準の module だけで書く、と決めた前例。check の変更も同じにする）

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 | 読んだ回 |
| --- | --- | --- | --- |
| `## 提案を示す前に当てる物` | 議論の記録の節（カタログに無い種類）。新しい名前 | この作業の索引の節 `## 提案を書く前に読む物`、`facilitate-discussion/SKILL.md` の「入力」 | 今回 |
| 「提案を示す前に当てる物」 | facilitate-discussion の入力の項目（カタログに無い種類）。新しい名前 | 入力の「提案を書く前に読む物」（`facilitate-discussion/SKILL.md` の「入力」） | 今回 |
| `apply_before_presenting` | check の出力の欄（カタログに無い種類）。新しい名前 | `inspect-discussion.mjs` の check と read の出力（300〜335 行） | 今回 |
| `proposal_self_review.md` | 表の file（仮の名前。論点32 で決める） | 比べるのは論点32 | — |
| `inspect-discussion.mjs` の `check` | 既にある置き場（使い方を変える） | `inspect-discussion.mjs` の 300〜335 行、`read-discussion.md` の手順2 | 今回 |
| `facilitate-discussion/SKILL.md` の「入力」 | 既にある置き場（使い方を変える） | 同じ節（論点36 で足した段落） | 今回 |
| `facilitate-discussion/iteration.md` の「保存した回を提示可能にする」 | 既にある置き場（使い方を変える） | 同じ節 | 今回 |
| `facilitate-discussion/read-discussion.md` の手順2 | 既にある置き場（使い方を変える） | 同じ節 | 今回 |
| `facilitate-discussion/responsibility-boundary.md` の「扱わない物」の表 | 既にある置き場（使い方を変える） | 同じ file の全文 | 今回 |
| `task-design/SKILL.md` の §4 | 既にある置き場（使い方を変える） | §4 の「提案を書く前に読む物」の行 | 今回 |

読んだ plugin の標準は、`naming/core.md`・`naming/file.md`（新しい名前）、`content_placement_policy.md`・`content_density.md`（既にある置き場）である。どれも、最後のコンテキストの圧縮の後に、今回開いた。

##### 名前の候補を、命名の標準に当てる

- 節 `## 提案を示す前に当てる物`: 並びの節 `## 提案を書く前に読む物` と形を揃えた（`naming/file.md` の「同階層の存在と足並みを揃える」を、同じ記録の節の並びに当てた）。初めて読む人は「提案を示す前に当てる file の一覧」と読み、中身と合う（`naming/core.md` の「初見でも自明にわかる名前にする」）。「読む」でなく「当てる」にしたのは、表は読むだけでなく、案に当てて直す物だからである。
- `apply_before_presenting`: check と read の出力の欄は、snake_case の英語の句で揃っている（`split_required`、`needs_full_read`）。欄の中身（示す前に当てる file の path と行）を名指す。止めない出力のため、失敗を表す語（`validate`、`error` 等）は使わない（過去の決定の 5）。
- check の受け持つ範囲: `read-discussion.md` の手順2 は、check を構造の確認として書いている。表を出すのは構造の確認の外で、`content_placement_policy.md` の「範囲を広げると決め、名前と入口の説明を改める」に当たる。論点30 が check で出すと決めているため、手順2 の説明に「応答待ちの論点があれば、節の file も出す」を足して広げる。広げた後も、check は議論の記録を読んで書き手に返す action で、名前と中身は食い違わない。

##### その論点の決定で変わる design.md の節

- 「完成後の姿」の「完成後の内容と構造」の、hook を作った元の問題への手当て（論点30）の項の、「check が表を出す時点と、表を見つける形は TBD（論点44）」。
- 「（付録）変更の実行区分」の「分類保留」の、自己レビューの表と check の行。
- 操作フローではないため、カタログの「処理の流れ」には当たらない。

##### 案にしなかった形

- 表を「提案を書く前に読む物」に入れ、check では出さない: 論点30 が check で出すと決めており、論点30 を開き直すことになる。
- check に表の path を直に書く: 論点41 の決定に反する。
- 応答待ちの論点のうち、まだ示していない提案がある時だけ出す: 示しても議論の記録は変わらないため、示したかどうかを記録から見分けられない。見分けるために記録へ印を足すと、論点30 の決定の「答えたことを示すためだけの跡は作らない」と同じ種類の跡が増える（過去の決定の 7）。

#### 提案0へのフィードバック（論点44）

**結果:** 合意（a）

> ok

### 決定（論点44）

案がすることの種類ごとの表は、使う側が渡す file として、議論の記録の節から check が出す（提案0 の a）。

- 渡し方: task-design は、表の file を「提案を示す前に当てる物」として facilitate-discussion へ渡す。facilitate-discussion は、渡された file を、議論の記録の冒頭の節 `## 提案を示す前に当てる物` に書く。書き方と書き換えは、節 `## 提案を書く前に読む物`（論点36）と同じにする。
- 出す時点: 状態が応答待ちの論点が一つでもあれば、check は、節に書かれた file の全文を出力の `apply_before_presenting` に出す。止めず、exit code を変えない。応答待ちの論点が無い時と、節が無い時は出さない。file が読めない時は、その file の欄に読めなかったことを書く。
- 当てる時点: 書き手は、状態を応答待ちにして提案を保存した後に check を走らせ、出た file を、その file が定める当て方で、これから示す提案に当ててから示す。

変更集合:

- `skills/task-design/facilitate-discussion/SKILL.md` の「入力」: 「提案を示す前に当てる物」を渡せること、節の置き方、check がその file を出すこと。
- `skills/task-design/facilitate-discussion/iteration.md` の「保存した回を提示可能にする」: 保存した後に check を走らせ、出た file を当ててから示す。
- `skills/task-design/facilitate-discussion/read-discussion.md` の手順2: check は、応答待ちの論点があれば、節の file も出す。
- `skills/task-design/facilitate-discussion/responsibility-boundary.md` の「議論の中身に固有の手順」の行: 渡し方に「提案を示す前に当てる物」を足す。
- `skills/task-design/facilitate-discussion/scripts/inspect-discussion.mjs` と `inspect-discussion.test.mjs`: check の出力の `apply_before_presenting` と、その test。
- `skills/task-design/task-design/SKILL.md` の §4: 表の file を「提案を示す前に当てる物」として渡す。表の file の path は論点32 で決まる。
- この作業の議論の記録の索引: 節 `## 提案を示す前に当てる物` を置く。表の file の path は論点32 で決まる。

理由: 提案を保存した後の check で、示す直前に表が必ず書き手の前に出る。flag を付けた時だけ出す形（提案0 の b）は、付け忘れると出ず、要る時に要る物を開かないという元の問題と同じ形になる。表の path は facilitate-discussion の外に置き、check は節に書かれた file を出すだけにするため、facilitate-discussion は開発の中身を持たない（論点41）。

名前の確かめ: 節 `## 提案を示す前に当てる物` と欄 `apply_before_presenting` は、論点32 のイテレーション0 の検討記録で、命名の標準に当て直した。イテレーション0 の検討記録にある「最後のコンテキストの圧縮の後に、今回開いた」は誤りで、標準を開いたのは圧縮の前だった。当て直しで変わる所は無かった。

制約: 応答待ちの論点が残る間は、利用者の返事を読み始める時の check にも表が出る。止めず、利用者の画面には出ない。check の振る舞いを変えるため、beta 版で入れ、この作業の残りの論点で出方を確かめる（論点30 の決定の「版」）。

## 論点45: 訂正から決まりを足す手順を、自己レビューの表の行が指す問いを直す形にする文面

**ステータス:** 決定

**親論点:** 論点30

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 向きは論点30 の決定、表の形は論点31・論点32 の決定から導け、直す文は提案の文面だけで判断できる。判定した回: イテレーション0）

### イテレーション0（論点45）: `doc-enricher` の手順5 に、自己レビューの表から置き場を決める段落を一つ置き、締めくくりの三問目から指す

#### 提案0（論点45）

##### 困ること

提案を示した後に利用者に正された時、今の手順は、再発防止の決まりの文を足す先を、範囲の合う文書から選ぶ（`doc-enricher` の手順5・手順6、`prevent-recurring-corrections.md` の三問目）。
自己レビューの表（`docs/development_standards/development_flow/proposal_self_review.md`）は、書き手が提案ごとに、示す前に当てる所である。
今の手順は、この表を足す先の候補に挙げない。
表の行から辿れない所へ足した文は、示す前に当てられず、決まりの文だけが増える（解けていない問題の記録の案1「足した文も読まれず、量が次を埋もれさせる」）。

論点30 は、この流れを止めるため、訂正から決まりを足す手順を「表の行の問いを直す形」に変えると決めた。
論点31・論点32 で、表の各行は既にある file の問いを指し、問いの文は指した先の file が持つ形になった。
直す先は、行が指す file の問いである。

この作業の論点4 は、その形で閉じた例である。
前例を仮決めの根拠にした誤りへの訂正を、表の行4 が指す `making_and_choosing_options.md` の「正しい判断のための問い」の文を直して閉じた。
引き渡された提案が直す先を名指していたためで、手順が表を足す先に挙げていたからではない。

##### a. （仮決め）`doc-enricher` の手順5 に、自己レビューの表から置き場を決める段落を一つ置き、締めくくりの三問目から指す

根拠は、論点30 の決定（訂正から決まりを足す手順を、表の行の問いを直す形に変える。どの行にも当たらない誤りが出た時だけ行を足す）と、論点31・論点32 の決定（表の各行は、既にある file の問いを指す）である。
本体を `doc-enricher` の手順5 に置き、締めくくりから指す形は、論点34 と同じく前の作業の決定（`.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/` の論点5）に倣う。
その形を選んだ理由（分け方が要る時に、読む文から辿れる）は、書く先を決める二つの時（`doc-enricher` が提案を作る時、締めくくりで扱う先を決める時）にも当たる。

`doc-enricher` の手順5 の状態の表は、自己レビューの表を読んでいた文書とすると、今の扱いのまま論点30 の決定の形になる。
当たる行が無い時は「辿り着けなかった」（導線を足す＝行を足す）、行が指す問いが場面を問うていない時は「指示で直せる」（問いを直す）、問うていた時は「読んでいたのに、守れなかった」である。
足りないのは、自己レビューの表を読んでいた文書とし、置き場をその表から決めることを書いた段落である。

1. `skills/task-design/doc-enricher/SKILL.md` の手順5 の、「辿り着けなかった」の例の後（171行目の後）

   ```diff
    - 例: 注文のキャンセルに伴う返金額を知りたくて、注文の業務文書を開いた。決まりは請求の業務文書にあった。「業務の決まりは索引から辿る」という決まりも、索引に請求の行もあった。それでも状態は「辿り着けなかった」であり、注文の業務文書へ案内を一行足す。キャンセルを扱う人は、次も注文の業務文書を先に開く。
    
   +提案を示した後に利用者に正された手間では、提案を示す前の自己レビューの表（task-designでは [`proposal_self_review.md`](../../../docs/development_standards/development_flow/proposal_self_review.md)）を、3で記録する読んでいた文書とする。
   +変更の置き場は、その表から決める。
   +
   +- その提案がすることに当たる行が無い: その場面を問う問いのある所を指す行を、自己レビューの表へ足す。問いがどこにも無ければ、6で決める置き場に問いを置き、そこを指す
   +- 当たる行が指す所の問いが、その場面を問うていない: その問いを直す
   +
   +どちらも、自己レビューの表の行から辿れない所へ、新しい決まりの文を足さない。
   +書き手が提案ごとに当てるのはその表の行が指す問いであり、そこから辿れない文は、示す前に当てられないためである。
   +当たる行が指す問いがその場面を問うていたなら、上の、repositoryの状態の表の「読んでいたのに、守れなかった」として扱う。
   +
    読んだfileのpathを欄に書く。読んでいないfileを「書かれていない」の根拠にしない。
   ```

2. `skills/task-design/task-design/prevent-recurring-corrections.md` の「行ごとに原因と扱う先を決める」の三問目（70行目）

   ```diff
    3. どこに書けば次回この議論が不要になるか。変更はユーザー合意後だけ行う。
       - 既存の file へ書くなら、その file の範囲に入るかを [`docs/common_standard/content_placement_policy.md`](../../../docs/common_standard/content_placement_policy.md) で確かめてから提案する。
   +   - 提案への訂正なら、書く先は、[`doc-enricher`の手順5](../doc-enricher/SKILL.md#5-repositoryが今どうなっているかを読んで確かめる)の、提案を示す前の自己レビューの表から置き場を決める段落に従って決める。
   ```

##### 変えない所

- `escalate-plugin-skill-fix` の起動 gate: 起動するかを決める所で、決まりの文を足す先は決めない。足す先は、提案を作る `doc-enricher` と締めくくりが決める。
- `route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」: 議論の中で作る再発防止の案は、示す前に check が出す自己レビューの表の行2 が `doc-enricher` の手順5 を指し、1 の段落に届く。facilitate-discussion の file に task-design の表の名前を書くと、`responsibility-boundary.md` の表の三つ目の行から外れる（論点34 と同じ理由）。

##### 既にある同じ種類の物と比べた結果

| 足す置き場 | 名前と入口の説明が約束する範囲 | 足す中身 | 範囲に入るか |
| --- | --- | --- | --- |
| `doc-enricher` の手順5 | repository が今どうなっているかを読み、手間の状態で変更の種類を決める | 提案への訂正で、読んでいた文書と置き場を自己レビューの表から決めること | 入る |
| 締めくくりの三問目 | どこに書けば次回この議論が不要になるか | 提案への訂正の書く先の決め方の案内 | 入る |

##### 限界

- 自己レビューの表を渡さない議論（task-design を通さない議論）の訂正では、1 の段落は当たらない。
- 表の行は、当たる行が無い時にだけ増える。表が長くなる速さは測っていない。
- 元の問題（書き手が、その場面で要る決まりや資料を当てずに書く）を直すものではない。自己レビューの表を、訂正から保つ手順である（論点31 の提案0 への利用者の返事、記録の「この問題の手ではない物」）。

#### 検討記録（論点45・イテレーション0）

##### 論点を立てた経緯

論点34 から分けた（論点34 のイテレーション0 の検討記録の「論点を分けた経緯」）。
親は論点30 で、論点30 の決定の四つ目（訂正から決まりを足す手順を、表の行の問いを直す形に変える。どの行にも当たらない誤りが出た時だけ行を足す）の文面を問う。
分ける前の依存先だった論点31・論点32・論点33 は決まっている。
論点33 で、新しい失敗例は表に置かず、`doc-enricher` の手順5 のとおり読み違えた記述へ足すと決めた。
推す案の段落は、当たる行が指す問いがその場面を問うていた時を、その手順（「読んでいたのに、守れなかった」）へ送り、論点33 の決定と食い違わない。

重さ:

- 波及: 小。二つの文の中で閉じる
- 戻しにくさ: 小。文を一箇所ずつ直せば戻る
- 確かめる手間: 小。直す文は提案の文面だけで判断できる
- 利用者の前提への依存: 小。向きは論点30 の決定、表の形は論点31・論点32 の決定から導ける

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」のうち、hook を作った元の問題への手当て（論点30）の、訂正から決まりを足す四つの手順の項（「文面は TBD（論点45）」）。

##### 過去の作業の決定（script で探した結果）

- 探した語: 訂正、手順、自己、レビュー、文面
- 当たった件数: 227 件
- `.design-records/2026/202612/20261205-adopt-escalated-fixes-from-plan-execution/task-design-discussion.md` の論点3「tasklist の自己レビューに、design の条件付きの記述の確かめを足すか（提案3）」: 関係しない（tasklist の自己レビューの観点を決めた。提案を示す前の自己レビューの表ではない）
- `.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点13「改善5 の、tasklist の雛形の実装の終わりの task の文面と、tasklist-design.md・tasklist-executor に足す物」: 関係しない（tasklist の雛形の実装の終わりの task を決めた）
- `.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/task-design-discussion.md` の論点3「`tasklist-design.md` に置く、担当と手段を定石で決める手順と、design へ戻る道」: 関係しない（tasklist で担当と手段を決める手順を決めた）
- `.design-records/2026/202612/20261223-decide-who-acts-on-approvals-for-forked-executor/task-design-discussion.md` の論点6「決まりの置き場」: 関係しない（承認を扱う決まりの置き場を決めた。訂正から直す先は扱わない）
- `.design-records/2026/202611/20261121-exempt-infrastructure-work-from-external-action-stops/task-design-discussion.md` の論点1「基盤の変更を停止・確認 task の対象から外す条件を、どこにどう書くか」: 関係しない（基盤の変更を、止める task の対象から外す条件を決めた）
- `.design-records/2026/202611/20261129-resolve-deferred-agent-workflow-improvements/task-design-discussion/task-design-discussion-1-5.md` の論点1「作る工程の品質責任とレビューの役割を、どの場面から読める原則にするか」: 関係しない（作る側とレビューの役割の原則を決めた。訂正から直す先は決めない）
- `.design-records/2026/202611/20261123-verify-comparative-review-claims/task-design-discussion.md` の論点1「採用理由の比較を現行のレビュー手順へ例示するか」: 関係しない（採用理由の比較をレビュー手順へ例示するかを決めた）
- `.design-records/2026/202611/20261129-incorporate-escalated-improvements-from-async-job-design/task-design-discussion/task-design-discussion-21-25.md` の論点22「提案22「締めくくりの再発防止の確認を、記録から利用者の訂正を抜き出して行い、扱った先を表に残す」を取り込むか、どこに置くか」: 関係しない（締めくくりで訂正を表に残し、扱った先を書く形を決めた。書く先の決め方は扱わない）
- `.design-records/2026/202611/20261115-review-discussion-recording/task-design-discussion.md` の論点5「Issue #10の「自動ok」が指す動作を特定し、必要性を判断する」: 関係しない（「自動ok」が指す動作を決めた）
- `.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/task-design-discussion/task-design-discussion-11-15.md` の論点11「改善4 のうち、表の形（応答ごとの行、訂正でない行、原因の種類の値）と、表を照らす段の文面」: 関係しない（締めくくりの表の列と照らす script を決めた）

##### 調べたこと

- `doc-enricher` の手順5 の状態の表、「辿り着けなかった」の見分け（最初に見た場所に案内があったか）、「読んでいたのに、守れなかった時」、「指示で直せることと、構造上の問題を分ける」。自己レビューの表を読んでいた文書とした時の状態の分かれ方は、提案の a に書いた。
- `prevent-recurring-corrections.md` の二問目の「決まりが既にある時」の四段と、三問目。三問目は、書く先を `content_placement_policy.md` で確かめるだけで、自己レビューの表を書く先に挙げない。
- `escalate-plugin-skill-fix` の起動 gate: 起動するかを決め、決まりの文を足す先は決めない。
- `route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」と、`proposal_self_review.md` の行2（`doc-enricher` の手順5 を指す）。
- この作業の論点4 の決定: 表の行4 が指す `making_and_choosing_options.md` の「正しい判断のための問い」の文を直した。
- validator は、直す文を照らしていない（grep で 0 件）。

##### 案を作る中で直したこと

- 最初は、四つの手順のそれぞれに、表の行の問いを直す文を足す形を考えた。起動 gate は足す先を決めない所で、`route-to-cause-owner.md` の案は自己レビューの表の行2 から `doc-enricher` の手順5 へ届く。足すのを、置き場を決める `doc-enricher` の手順5 と、締めくくりの三問目の二つにした。
- 段落の中で自己レビューの表を「表」とだけ書くと、同じ手順5 の「repositoryの状態の表」と読み分けられない。「自己レビューの表」と書き、状態の表は「上の、repositoryの状態の表」と書いた（手順5 の「指示で直せることと、構造上の問題を分ける」の段落と同じ呼び方）。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 | 読んだ回 |
| --- | --- | --- | --- |
| `skills/task-design/doc-enricher/SKILL.md` の手順5 | 既にある置き場（使い方を変える） | 同じ手順5 の状態の表、手順3・手順6、`content_placement_policy.md`、`content_density.md` | 今回 |
| `skills/task-design/task-design/prevent-recurring-corrections.md` の三問目 | 既にある置き場（使い方を変える） | 同じ file の二問目の「決まりが既にある時」の四段 | 今回 |
| `docs/development_standards/development_flow/proposal_self_review.md` | 既にある置き場（使い方を変える。訂正から行を足す先になる） | 同じ file の「当て方」と表 | 論点31・論点32 の記録と今回 |

#### 提案0へのフィードバック（論点45）

**結果:** 合意（a）。論点34 提案0 と論点45 提案0 をまとめて示した往復で、全部への合意として「OK」と答えられた

> OK

### 決定（論点45）

提案を示した後に利用者に正された手間では、提案を示す前の自己レビューの表を読んでいた文書とし、変更の置き場をその表から決める。
その段落を `doc-enricher` の手順5 に一つ置き、締めくくりの三問目から指す。

変更集合:

- `plugins/tumeda-dev/skills/task-design/doc-enricher/SKILL.md` の手順5 の、「辿り着けなかった」の例の後に、次の段落を足す。
  「提案を示した後に利用者に正された手間では、提案を示す前の自己レビューの表（task-designでは [`proposal_self_review.md`](../../../docs/development_standards/development_flow/proposal_self_review.md)）を、3で記録する読んでいた文書とする。変更の置き場は、その表から決める。」
  「- その提案がすることに当たる行が無い: その場面を問う問いのある所を指す行を、自己レビューの表へ足す。問いがどこにも無ければ、6で決める置き場に問いを置き、そこを指す」
  「- 当たる行が指す所の問いが、その場面を問うていない: その問いを直す」
  「どちらも、自己レビューの表の行から辿れない所へ、新しい決まりの文を足さない。書き手が提案ごとに当てるのはその表の行が指す問いであり、そこから辿れない文は、示す前に当てられないためである。当たる行が指す問いがその場面を問うていたなら、上の、repositoryの状態の表の「読んでいたのに、守れなかった」として扱う。」
- `plugins/tumeda-dev/skills/task-design/task-design/prevent-recurring-corrections.md` の「行ごとに原因と扱う先を決める」の三問目の下に、次の一行を足す。
  「- 提案への訂正なら、書く先は、[`doc-enricher`の手順5](../doc-enricher/SKILL.md#5-repositoryが今どうなっているかを読んで確かめる)の、提案を示す前の自己レビューの表から置き場を決める段落に従って決める。」
- `design.md` の、訂正から決まりを足す手順の項と受け入れ基準を、この決定に合わせる。

選んだ理由:

- 論点30 の決定（訂正から決まりを足す手順を、表の行の問いを直す形に変える。どの行にも当たらない誤りが出た時だけ行を足す）と、論点31・論点32 の決定（表の各行は、既にある file の問いを指す）から導いた。
- `doc-enricher` の手順5 の状態の表は、自己レビューの表を読んでいた文書とすると、今の扱いのまま論点30 の決定の形になる。当たる行が無い時は「辿り着けなかった」（導線を足す＝行を足す）、行が指す問いが場面を問うていない時は「指示で直せる」（問いを直す）、問うていた時は「読んでいたのに、守れなかった」である。
- 本体を `doc-enricher` の手順5 に置き、締めくくりから指す形は、論点34 と同じく前の作業の決定（`.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/` の論点5）に倣う。
- `escalate-plugin-skill-fix` の起動 gate は、起動するかを決める所で、決まりの文を足す先は決めないため変えない。`route-to-cause-owner.md` は、議論の中の案が自己レビューの表の行2 から `doc-enricher` の手順5 に届くため、また `responsibility-boundary.md` の表の三つ目の行から外れないため、変えない。
- 論点33 の決定（新しい失敗例は、`doc-enricher` の手順5 のとおり読み違えた記述へ足す）と食い違わない。当たる行が指す問いがその場面を問うていた時は、その手順へ送る。
- 限界: 自己レビューの表を渡さない議論の訂正では、この段落は当たらない。表が長くなる速さは測っていない。元の問題（書き手が、その場面で要る決まりや資料を当てずに書く）を直すものではなく、自己レビューの表を訂正から保つ手順である。
