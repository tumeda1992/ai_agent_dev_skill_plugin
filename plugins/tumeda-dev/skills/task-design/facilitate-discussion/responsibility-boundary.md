# facilitate-discussion が扱う物と扱わない物

このskillが扱う物、扱わない物と、扱わない物を扱いたくなった時の対処を書く。
このskillのfile（`SKILL.md`と内部指示）へ中身を足す・直す前と、議論の中で扱わない物を使いたくなった時に、全文読む。
consumerは、このskillを呼ぶ側のskill（`task-design`、`advance-roadmap`等）を指す。

## 扱う物

このskillは議論の進め方だけを扱う。

- discussion fileの解決、作成、継続利用
- 論点の開始、提案、必要な認識合わせ、検証、feedback routing、決定
- 論点の重さの判定、一往復で示す論点の組、まとめた返事の振り分け
- 各proposalと決定のself-containedな保存
- 議論履歴と現在状態の更新
- 論点採番と親子validation
- 委託されたテーマ内で前回保存後に生じた議論の検出と同期
- chat上で合意済みになった議論の再合意なしでの保存
- 記録漏れを事後検出した場合の議論の再構成
- 認識齟齬または修正要求を、具体案の前に原因ownerへroutingすること
- discussion decisionの即時反映後に行う、一回限りの`doc-enricher`提案review

## 扱わない物と、扱いたくなった時の対処

| 扱わない物 | 持つ所 | 扱いたくなった時の対処 |
| --- | --- | --- |
| 議論を始める条件 | consumerのskill（`task-design`の「discussionを開始する時と返却後」等） | consumerのskillに書く。このskillは、明示して起動された時だけ動く（[SKILL.md](SKILL.md)の「起動gate」） |
| 議論の対象と、consumerに固有の制約 | consumer | consumerが、起動する時にcontextで渡す |
| 議論の中身に固有の手順（提案の前に何を読むか、何と比べるか、どの標準を当てるか、作る物の種類ごとの決まり） | consumerが渡す文書（`task-design`なら`comparison_with_existing.md`） | consumerの文書に書き、入力の「提案を書く前に読む物」か「提案を示す前に当てる物」で渡す（[SKILL.md](SKILL.md)の「入力」）。このskillのfileには、渡された物を読む所と、`check`が出す所だけを置く |
| discussion directoryの用意 | consumer（`task-design`なら`prepare-design-record`） | consumerが用意して渡す。このskillは推測で作らない |
| 決定の適用先、適用の仕方、適用後の見直しと後続 | consumer | 決定を一論点ずつconsumerへ返す。適用先を`design.md`や`tasklist.md`に固定しない |
| 作業の範囲の判断（今の作業の目的の内か外か） | consumer（`task-design`なら`work_scope.md`） | consumerが判定してから論点を渡す。このskillのscopeの判定（論点を作るか）は、作業の範囲の判断を兼ねない |

## やってしまいがちな失敗

- やってしまいがちな行動: 議論の中身に固有の手順を、どの議論にも効く進め方の一部と考え、このskillのfileに書く。例えば、提案を作る回ごとに今回読む物を決める手順（今回の案に出る物を挙げ、種類ごとに比べる既にある物を調べ、前の回の記録にあれば開かない）を、`iteration.md`に書く案を推した。この手順は、種類と比べる物の表を渡すconsumerがいる時にしか働かず、渡さない議論では空の手順になる。同じ決まりを、consumerの文書と二か所に書くことにもなった
- それをやると何が起きるか: 議論の進め方だけを持つはずのskillに、特定のconsumerの作業の手順が入る。consumerの文書と食い違い、表を渡さない議論にも働かない手順が読まれる。利用者は、このskillに開発の物を直に書く形を前に退け、consumerから注入する形を理由とともに示していた（「faciliate-disscussionは汎用議論スキルだからそれにゴリゴリの開発のものを入れるのはセンス悪いと退けた。だけど、使う側から注入する形なら開発べったりじゃなくなる」）。それでもこの案を推し、「task-designから注入のところにこの理由含めて明記したのに」と正された
- 正しい判断のための問い: 「このskillのfileへ足そうとしている中身は、議論の進め方か。議論の中身に固有の手順なら、consumerの文書に書いて渡す形にしたか」
