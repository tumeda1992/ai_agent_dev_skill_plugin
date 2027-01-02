# Design: 引き渡された 4 件の改善と、作業中に見つけた hook の不備を取り込む（操作の近道の誤操作、前例の条件、操作の印の慣習、撮影で外へ書き込む操作、往復の途中の要約で hook が止める、hook が書く側の手順と違う物を照らす）

## 元の依頼内容

利用先 repository の一つの作業（item にタグを付ける部品を、語で絞り込めて多くのタグを見渡せる部品に替える作業）で、利用者が assistant の誤りを正し、plugin への改善として控えた保留メモ 4 件。元の作業の完了で保留の再開条件が成り立ち、引き渡された。4 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。

引き渡すことへの利用者の原文（chat、2026-12-28）。assistant が「改善の提案 001〜004 を、今 plugin の repository へ渡してよい？」と問うたのに対して:

> ok

受け方への利用者の原文（chat、2026-12-28）。assistant が「4件を、plugin の repository の1つの作業で受ける。提案ごとに論点を立て、commit も提案ごとに分ける」案を推したのに対して:

> ok

この作業の議論の中で、論点を示す chat を照らす hook が、往復の途中で会話が要約された時に、要約の前に開いた file を開いていないとして止めた。利用者の原文（chat、2026-12-29）:

> あと、いちいちスクリプトが止めるのうっとおしいな。読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな

これを提案5 とし、この作業で拾うと決めた（`task-design-discussion.md` の論点10）。

同じ議論の中で、hook は論点を示す chat をほぼ毎回止めた。利用者の原文（chat、2026-12-30）:

> そして、またhook引っかかってるけど、hookは引っ掛けるためにやってるんじゃなく、当たり前に守らなきゃいけないことを遂行する側も検証する側も共有してて、たまに事情や難易度から守れないことがあるくらいかと思ってたら、毎回にヒットしてるよね。スクリプトでヒットされることを至上命題にしてる感じが手段の目的化を感じる

照らす側だけを直す向きを示したのに対する、利用者の原文（chat、2026-12-31。一部）:

> この修正はまだ脊髄反射。なぜなら、そもそも書く側に同じことを守らせて初めて検証して守れているかの判定が機能するのに、検証の方しか見ていない回答だから

hook の項目を書く側の手順と照らし合わせると、書く側の手順に hook が照らすことをする工程が無いことと、hook が書く側と違う読み方で照らすことが原因だった。これを提案6 とし、この作業で拾うと決めた（`task-design-discussion.md` の論点19）。

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 4 件を一つの設計の記録・一つの branch・一つの PR で取り込む | 上の「元の依頼内容」の、受け方への利用者の「ok」 |
| 作業中に見つけた hook の不備（提案5）も、この作業で拾い、同じ PR・同じ版で配る。commit は 4 件と分ける | `task-design-discussion.md` の論点10 への利用者の「OK」。`docs/development_standards/development_flow/work_scope.md` の二段目 |
| hook が書く側の手順に無い決まりや書く側と違う読み方で照らす不備（提案6）も、この作業で拾い、提案5 と同じ PR・同じ版で配る。commit は分ける | `task-design-discussion.md` の論点19 への利用者の「OK」。`docs/development_standards/development_flow/work_scope.md` の二段目 |
| 論点は提案ごとに立て、commit も提案ごとに分ける | 同上（推した案に含めていた）。論点: `skills/task-design/facilitate-discussion/SKILL.md` の「一つのleaf論点を一つのdecisionに限定する」。commit: `skills/git/plan-commits/SKILL.md` の「意味で分ける」 |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で `main` へ取り込み、利用者の環境の plugin を更新するまでを指す | `skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 4 件とも、採否・置き場・文面は未合意で、利用者と決める | [引き渡し入力](./handoff-input.md) の「合意の範囲」。`skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」（原文で確かめられない中身・置き場は未合意として扱う） |
| 置き場は、改善が当てはまる範囲を確かめた実例の段から測り、約束する範囲が一致する所にする | `skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」（`doc-enricher` の「4. 当てはまる範囲を測る」「6. 置き場所を決める」の測り方）。`docs/common_standard/content_placement_policy.md` |
| think_standards へ足す時は、場面から引けること、各場面の主軸を一つに保つこと、失敗起点の知識を残すことを守る | `docs/think_standards/evolution_policy.md` |

path は `plugins/tumeda-dev/` からの相対である（`scripts/` で始まるものを除く）。

## TL;DR

利用先の画面の設計の作業で、assistant は四つの誤りをした。Enter で付ける近道を、Enter が別の意図で押される場面を数えずに推した。今の部品の振る舞いを前例にして仮決めにしたが、前例がそう作られた条件が新しい部品では成り立たなかった。検索欄の右に閉じる × を描いたが、端末の慣習では入力を消す印だった。撮影で操作を押すと本番の外部 service に書き込むことが、撮影の手順から辿れなかった。加えて、この作業の議論の中で、論点を示す chat を照らす hook が、往復の途中で会話が要約されると、その往復で既に開いた file を開いていないとして止め、読み終えた file を読み直させた。4 件の問いを、誤りが起きた時に読める状態だった所（画面の設計の skill の方針、思考の標準、context の雛形と撮影の skill の手順）に置き、同じ形の誤りを次の作業で止める。さらに、hook は書く側の手順に無いことや書く側と違う読み方で照らし、論点を示す chat をほぼ毎回止めたが、止めて推す案が変わった回は無く、利用者が中身を正した誤りは一度も止めなかった。hook は消し、hook に照らさせていた書く側の決まりは残す。hook を作った元の問題（各場面で要る決まりや資料を当てずに書く）について、書き手でない読み手に照らさせる仕組みは、利用者が合意する案にまで指摘が付くと測れたため作らない。代わりに、案がすることの種類ごとの問いの表を、提案を書いた後、示す前に当てる自己レビューの仕組みとして置き、散った失敗例を表へ畳んで決まりの量を減らす。表は元の問題の直し方ではなく、元の問題は解けていない。次の版として、提案を作る回ごとに今回読む物を決める手順を試す。hook と照らし役が外れた記録は、task-design の側の `unsolved_problems/` に、同じ手を再び提案しないため、外れた手を並べて次の手を考える材料にするために残す。あわせて、作業の中で利用者に正された所を直す。push と PR を作る場面の型を決めて push の問い直しを無くし、止められた command を禁止と一時止めに分け、facilitate-discussion が扱わない物と、扱いたくなった時の対処を書く。提案の推奨の理由は、作業の目的と全ての基準に照らした総合の判断として書く形にする。まとめて一つの release（`10.7.0`）にする。

---

## 完成後の姿

### 文書以外に作るfileの中身

**対象と読者:**

| 提案 | 置き場 | 主な読者 | 読後にできること |
| --- | --- | --- | --- |
| 1. 操作の近道の誤操作 | `skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の八つ目の節（提案 3 と同じ節。一つ目の問いを、画面の印から key を含む操作の形へ広げる。決定。`task-design-discussion.md` の論点1） | 画面の操作（段2）、画面の間の移り方（段3）、配置の見本（段4）で、近道の操作を提案する assistant | 近道の操作（Enter で確定する等）に使う形が、利用者の環境（段1 で揃えた端末と、そこで使う文字入力）で既に何を意味するかを、端末の指針・部品の型・入力の仕様で確かめる。既に意味を持つ形に、押すとデータが変わる操作を載せる時は、その意味で押された時に起きることを案の代償に書く。文面は決定（論点6） |
| 2. 前例の条件 | `docs/think_standards/making_and_choosing_options.md` の「提案を出す前に確かめる」の既にある失敗例を広げる（決定。`task-design-discussion.md` の論点3） | 推す案と仮決めを作る assistant | 同じ作業の前の決定や、置き換える前の今の実装の振る舞いを前例にする時も、その形が効いていた条件が今回も成り立つかを照らし、成り立たなければ根拠にしない。文面は決定（論点4） |
| 3. 操作の印の慣習 | `skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の八つ目の節（決定。`task-design-discussion.md` の論点5） | 画面の構成（段3）と配置の見本（段4）で、操作の印を提案する assistant | 印の形を見本に描く前と案に出す前に、端末の design の指針で、同じ形が別の意味に使われていないかと、同じ役目の慣習の形を確かめる。一つ目の問いは key を含む操作の形へ広げる（論点1）。文面は決定（論点6） |
| 4. 撮影で外へ書き込む操作 | `skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` の `## visual-inspector` に足す新しい `###` の欄と、`skills/task-design/visual-inspector/SKILL.md` の「repository固有入力」「実行手順」（決定。`task-design-discussion.md` の論点7） | 撮影の script を書く assistant、context を書く利用先 | assistant は、操作を押す script を書く前に、押す操作が context の `### 作業の外へ残る書き込み` の欄に入っていないかを確かめ、入っていれば、その操作が出す要求を差し替えてから押す。欄が得られなければ、操作のある撮影を実行せず `blocked` を返す。利用先は、その事実と、事実を書いた文書の path を欄に書ける（決定。論点8・論点13・論点14） |
| 5. 往復の途中の要約で hook が止める | hook を消す（決定。`task-design-discussion.md` の論点20）ため、置く物は無い | 論点を示す assistant | 往復の途中で会話が要約されても、hook に止められない |
| 6. hook と書く側の手順の食い違い | hook を消す（決定。論点20）。hook に照らさせていた書く側の決まりは残す: `skills/task-design/facilitate-discussion/SKILL.md` の「実行経路」（決定。論点21）、`skills/task-design/facilitate-discussion/round-trip.md` の「答え方を毎回添える」と「根拠にする前例を探す」（決定。論点22・論点24）、`docs/development_standards/development_flow/comparison_with_existing.md` の「案に出る名前を並べる」とカタログ（決定。論点23）。hook を作った元の問題（各場面で要る決まりや資料を当てずに書く）は、照らし役を作らない。代わりに、案がすることの種類ごとの問いの表を、議論の記録を照らす check が書き手に出す（決定。論点30）。表は提案を示す前の自己レビューの仕組みで、元の問題は解けていない。表の行と当て方（論点31）、置き場（論点32）と出し方（論点44）、失敗例の扱い（論点33）、訂正から決まりを足す手順（論点45）、外れた手の記録への案内（論点34）は決定 | 論点を示す assistant | 論点を示す chat が hook に止められない。会話が要約された後は、続ける前に手順の file を読み直し、要約の前に通った工程が読む標準を、最後の要約の後に開いていなければ開く（論点21）。示す論点は「論点N 提案I」の形で名指し、示さない論点は番号だけで書く（論点22）。名前の表には、推す案が新しく名付ける物と使い方を変える物だけを書き、無ければ一行を書く（論点23）。前の決定の節は、script の下書きを貼って作る（論点24） |

**完成後の内容と構造:**

- 1: `application-ui-design-screens` の `SKILL.md` の「方針」の、提案3 の八つ目の節（下の 3）に含める。八つ目の節の一つ目の問い（同じ形が別の意味に使われていないか）を、画面の印から、key を含む操作の形へ広げ、見出しを印と key の両方を名指す形に改める。九つ目の節は立てない（決定。論点1）。同じ `SKILL.md` の段2・段3 の本文と、思考の標準 `making_and_choosing_options.md` は変えない。
  - 八つ目の節に含めるのは、提案1 の誤り（検索欄の Enter に、絞った一覧の先頭のタグを付ける操作を載せた）と提案3 の誤り（検索欄の右に、閉じる印として × を描いた）が、同じ原因（形が利用者の環境で既に持つ意味を確かめなかった）だったためである。同じ原因の誤りを二か所に書くと、片方が古くなる。
  - 防ぎ方は、場面を思い浮かべることでなく、段1 で揃えた端末と、そこで使う文字入力について、端末の指針（Apple の Human Interface Guidelines、Google の Material Design）、部品の型（WAI-ARIA Authoring Practices Guide）、入力の仕様（UI Events、HTML）で確かめることにする。
  - 方針に置くのは、問いが当てはまる範囲がこの skill 全体だったためである。段2 の操作（検索欄の Enter で付ける）に加え、段3・段4 で決めた閉じ方（外を押すと閉じる、Esc で閉じる）でも、同じ問いがそのまま成り立った。方針は段を通して当てる決まりを置く所で、範囲と一致する。画面の外で近道を足した実例は、この plugin の記録から名指せなかったため、範囲を広げない。
  - 元の場面（Enter の仮決めを示した時）では、`SKILL.md` は要約の後に付け直されて読める状態にあり、段2 に、操作が別の意図で押される場面を問う文が無かった。
  - 段2 の箇条にだけ足すと、段3・段4 で閉じ方を決める時に効かない。段2 と段3 に一文ずつ足すと、同じ決まりを二か所に書く。思考の標準は、確かめた範囲（画面の操作）より広く、元の場面では要約で文脈から落ちていた。
  - 限界: この skill を起動しない画面の作業と、画面の外の近道（command の確かめを省く引数等）には届かない。形が既に持つ意味が分かっても、避け方（打った語で一つに決まった時だけ付ける等）は決まらないため、代償と一緒に示して利用者が決める。同じ app の別の画面で同じ形に付けた意味は、確かめる先に無い。
  - 節の文面: 下の 3 の八つ目の節の文面に含めた（決定。論点6）。九つ目の節は立てないため、その文面は無い
- 2: 思考の標準 `docs/think_standards/making_and_choosing_options.md` の「提案を出す前に確かめる」にある既にある失敗例（同じ利用者の別の app や既にある依存の形を推し、その形が効く条件を照らさない）を広げる。`facilitate-discussion/round-trip.md` と、`application-ui-design-screens` の `SKILL.md` は変えない。
  - 前例の形が効く条件を照らす決まりは、この一文と末尾の問いに既にある。元の場面では会話の要約で落ちて読まれていなかった。その側は、facilitate-discussion の `SKILL.md` の「実行経路」の、要約の後に手順の file と標準を開き直す工程（論点21）が持つ（hook は論点20 で消した）。
  - 読まれていても、一文が挙げる前例（別の app、既にある依存）は、元の場面の前例（同じ作業の前の決定、置き換える前の今の実装の振る舞い）に字面で当たらない。読んだ人が自分の場合に当たると気づけるよう、一文が挙げる前例の範囲を広げる。
  - `round-trip.md` に置かないのは、同じ決まりを二か所に書き、議論の外で案を推す場面にも届かないためである。画面の設計の方針に置かないのは、画面の外の例が外れるためである。
  - 限界: 思考の標準を開くのは案を作る時であり、案を作らずに前例どおりに進める判断には届かない。
  - 文面（決定。論点4）: 「やってしまいがちな行動」の前例の項目を、前例の種類（同じ利用者の別の app、既にある依存、同じ作業の前の決定、置き換える前の今の実装の振る舞い）を名指し、仮決めの根拠にする時も同じと書く文に直す。「それをやると何が起きるか」に、item にタグを付ける部品の見え方を置き換える前の部品に倣って仮決めにした例を足す。末尾の問いの「別の場所で」を「前例で」にする。検査する一文は「同じ作業の前の決定、置き換える前の今の実装の振る舞いを含む」
- 3: `application-ui-design-screens` の `SKILL.md` の「方針」に、八つ目の節を足す。一つ目の問いは、提案1 を含めるため、画面の印から key を含む操作の形へ広げる（論点1）。同じ `SKILL.md` の段4 の本文、`draw-and-check-mockups.md`、思考の標準 `making_and_choosing_options.md` は変えない。
  - 方針に置くのは、元の作業で誤りが起きた二つの場面（閉じる印を見本に描いた時、閉じる操作の案を作った時）の両方で、文脈にあったのが起動した skill の `SKILL.md` だけだったためである。会話が要約された後も、起動した skill の本文は付け直される。`SKILL.md` の中で、段3 と段4 の両方の HOW の提案を範囲に持つのは方針だけである。
  - 思考の標準の「調べれば分かることを調べずに前提として置いていないか」で足りるとしなかったのは、二つの場面のどちらでも読まれておらず、読まれていても何を調べるか（端末の design の指針）まで降りていないためである。
  - 限界: この skill を起動しない画面の作業（tasklist の実装の中で小さな部品を足す等）には届かない。
  - 節の文面（決定。論点6）: 見出しは「操作に使う印とkeyは、使う環境で既に持つ意味と慣習を確かめてから案に出す」。導入に、確かめる二つ（同じ印や key が既に別の意味を持っていないか、同じ役目に慣習で使われる印や key と印の置き場）、確かめる先（端末の design の指針、部品の型、入力の仕様）、既に別の意味を持つ印や key に押すと data が変わる操作を載せる時は、見つけた意味ごとにその意味で押された時に起きることを案の代償に書くこと、を書く。三つの箇条の失敗例は、検索欄の右の ×、慣習を調べずに作った閉じ方、検索欄の Enter である。形（見出し、導入の段落、三つの箇条）は「方針」の他の七つの節に揃える。検査する一文は見出し
- 4: 次の三つを一組として足す。`tasklist-design.md` と、`tasklist-executor` の `SKILL.md` の DoD は変えない。
  - context の雛形の `## visual-inspector` に、新しい `###` の欄を一つ足す。
  - `visual-inspector` の `SKILL.md` の「repository固有入力」で、求める section にその欄を加える。
  - 同じ `SKILL.md` の「実行手順」に、操作を押す script を書く前にその欄を読み、作業を破棄しても残る所へ書き込む操作を差し替える工程を足す。
  - 三つを一組にするのは、どれか一つを外すと残りが働かないためである。欄が無ければ求められず、求めても読む工程が無ければ使われない。
  - 雛形の欄で受けるのは、`visual-inspector` が repository ごとの事実を推測しないためである。`maintenance-plugin-context` は context を skill が求めた情報の差し込み場所と定めており、雛形の欄が求めれば、利用先は書き込む先が本番かを context に書ける。雛形の `## task-design` の `### 基盤の参考実装` と `### 新しい物と比べる、既にある物の path` が同じ形の前例である。
  - `tasklist-design.md` や `tasklist-executor` の DoD に置かないのは、tasklist の外で撮る時（設計前調査で今の画面を撮る時、利用者が直接起動する時）に届かないためである。DoD の既にある項目（確認のために作った data を消す）は、書き込んだ後に消す決まりで、消せない書き込みを防げない。
  - 限界: 欄の中身を書くのは利用先であり、誤って「なし」と書けば、書き込む操作を本物のまま押す。browser から出る要求を差し替える方法では、page を開くだけで server の側が外へ書き込む app は防げない。
  - 欄の名前は `作業の外へ残る書き込み`、`SKILL.md` で欄から読む値の名前は `persistentWrites`（決定。論点8）。
    - 雛形の欄の記入の手引き: 「撮影で押すと、作業を破棄しても残る所（本番の data を持つ DB、外部 service 等）へ書き込む操作と、その操作が app から出す要求（API の path 等）を記載。その事実を書いた repository の文書があれば、その path も記載。書き込む先が検査用の DB だけなら「なし」と記載」
    - 「repository固有入力」: 求める section に `visual-inspector / 作業の外へ残る書き込み` を足し、値の一覧に「`作業の外へ残る書き込み`: `persistentWrites`（撮影で押すと、作業を破棄しても残る所へ書き込む操作と、その操作が出す要求。無ければ「なし」）」を足す。
    - 「実行手順」の新しい 3: 「操作を押す script を書く前に、押す操作が`persistentWrites`に入っていないかを確かめる。入っていれば、その操作が出す要求を script の中で差し替え（Playwright なら`page.route`で応答を返す）、差し替えてから押す。差し替えずに押さない」。今の 3〜8 を 4〜9 へ繰り下げ、「設計の見本を撮る依頼」の参照を「実行手順の2と4〜9は上と同じである」に直す。見本は素の HTML で、押しても書き込まないため、3 は要らない。「標準ワンショット例」の「contextから受け取る値」に `persistentWrites` の一行を足す。
    - 名前に「作業の外へ残る」を使うのは、同じ雛形の `### 作業の外へ残るactionの差し込み` と task-design の「作業の外へ残る変化の引き継ぎ」が、作業を破棄しても残る変化をこの語で指すためである。手元の検査用の DB への書き込みは入らないと読める。差し替え方を欄に書かせず手順に置くのは、どの repository でも同じ手段であり、雛形の手引きは事実と文書の path だけを求めるためである。
  - 欄が得られない時: 確認項目に操作（押す、入れる）がある依頼では `persistentWrites` を必須にし、得られなければ実行せず `blocked` を返す。表示だけを撮る依頼と、設計の見本を撮る依頼には要らない（決定。論点13）。
    - 「repository固有入力」の段落に「確認項目に操作（押す、入れる）がある依頼では、`persistentWrites`も得られなければ実行しない。」を足し、見本の依頼で要らない欄に `作業の外へ残る書き込み` を、推測しない物に「書き込む先」を加える。「設計の見本を撮る依頼」の要らない欄にも `作業の外へ残る書き込み`（`persistentWrites`）を加える。
    - 同じ節の既にある決まり（必要な値が得られなければ実行しない。推測しない）と、`maintenance-plugin-context` の「consumerの境界」に揃う。`visual-inspector` は呼んだ担当と別の会話で動き利用者に直接問えないため、足りない値を呼んだ担当へ返す。限界: 欄の無い今の利用先では、操作のある撮影が、欄が足されるまで止まる。
  - 標準ワンショット例: 冒頭の段落の後に「この例の app は、保存を検査用の DB に書き込む（`persistentWrites`は「なし」）。保存の操作が`persistentWrites`に入る repository では、実行手順の 3 で保存の要求を差し替えて押す。差し替えた操作は残らないため、再読込で残ることを確かめる確認項目は`blocked`にし、理由（作業の外へ残る書き込みのため差し替えた）を`result.md`に書く。」を足す（決定。論点14）。例の「検査の骨格は差し替えない」決まりと手順の 3 の食い違いを、骨格を保ったまま、差し替えた操作の確認項目だけを `blocked` にすることで解く。
  - `scripts/verification/validate-plugin.mjs` で検査する文: 雛形の `### 作業の外へ残る書き込み`、「差し替えてから押す。差し替えずに押さない」、「確認項目に操作（押す、入れる）がある依頼では、`persistentWrites`も得られなければ実行しない。」、「差し替えた操作は残らないため、再読込で残ることを確かめる確認項目は`blocked`にし」。
  - この repository 自身の context（`.agents/skills/tumeda-dev-plugin-context.md`）の `## visual-inspector` に、欄の見出しと、雛形と同じ書き方の説明（HTML の comment）だけを写し、事実は書かない（決定。論点15）。同じ節の `### アプリ接続` と `### 検査環境` も書き方の説明だけを持ち、この repository は撮影で操作を押す app を持たないため
- 5・6: hook `validate-topic-presentation` を消す（決定。`task-design-discussion.md` の論点20）。
  - 消す物: `plugins/tumeda-dev/hooks/` の 4 file（`claude-code.json`、`validate-topic-presentation.md`・`.mjs`・`.test.mjs`）と、`plugins/tumeda-dev/.claude-plugin/plugin.json` の `hooks` の欄。`scripts/verification/validate-plugin.mjs` の hook の照らし（`plugin.json` の `hooks` の欄、hook の説明の file と script と決まりの file の対応、hook の 4 file があるか、`SKILL.md` の hook の一文）。決まりの file の hook を指す文（`facilitate-discussion` の `SKILL.md`・`round-trip.md`・`route-to-cause-owner.md`・`templates/proposal-sections/README.md`、`making_and_choosing_options.md`、`referent_explicitness.md`、`everyday_wording.md`、`comparison_with_existing.md`）。root の `README.md` と `.agents/skills/tumeda-dev-plugin-context.md` の、hook の説明の file と test の行。
  - 消す理由: この作業で hook は 22 回止め、止めて直した後に推す案が変わった回は無かった。止めたのは書き手が残した跡（command にある file の path、節や表の書式、chat の語）で、利用者が中身を正した誤りは一度も止めなかった。跡を照らすほど、書き手は跡を作り、照らされる所へ注意を向けた。項目を直すたびに次の読み違えが見つかった。示す前に書き手でない読み手（subagent）を通す案も、過去の 14 件に当てると、利用者がそのまま合意した 5 件すべてに重い指摘を出した。
  - 残す書く側の決まり（hook に照らさせていたが、書き手が手順どおりに書くための物）:
    - 会話の要約の後に手順の file と標準を開き直す工程（決定。論点21）。`skills/task-design/facilitate-discussion/SKILL.md` の「実行経路」の「本体内の応答から次準備ではこの起動をやり直さない。…」の直後の、次の四文。

      > 会話が要約された後に作業を続ける時は、その前に、続ける所の手順のfile（論点を選ぶ・組む所なら [round-trip.md](round-trip.md)、本体なら [iteration.md](iteration.md)）を全文読み直す。
      > 読み直した手順のうち、要約の前に通った工程が読む標準は、最後の要約の後に開いていなければ開き、作っている提案・記録・chatに当て直してから続ける。標準には、手順のfileが名指す標準と、consumerが渡したcontextが名指す標準を含む。
      > 要約の前に読んだ中身は、要約で文脈から落ちるためである。最後の要約の後に開いた標準は、開き直さない。

      コンテキストの圧縮の後に skill を起動し直させる仕組み（圧縮の前後に動く hook）は作らない（決定。論点40）。起動し直しは、skill に沿わない出力を利用者が見た時に利用者が頼む、今の運用のままにする。利用者の運用では圧縮のたびの起動し直しは要らず、起動し直して手順を読み直す分だけ回答が遅くなるためである。

      工程を `SKILL.md` に置くのは、要約の後も文脈に残るのが起動した skill の `SKILL.md` の本文だけで、手順の file と標準は要約で落ちるためである。開く標準の一覧は書かず、手順の file がその工程の直前に名指している所に任せる。一覧を `SKILL.md` に書くと、標準の名前を二か所に書き、片方が古くなる。既にある物（code、議論の記録）は、要約の後に開き直させない。
    - 示す論点の名指し（決定。論点22）。`round-trip.md` の「答え方を毎回添える」の chat の段落の後の、「示す論点は、論点ごとに「論点N 提案I」（認識合わせなら「論点N 認識合わせI」）の形で名指す。示さない論点（答えを待つ論点、決めた論点、これから示す論点）に触れる時は、「論点N」と番号だけで書き、この形を使わない。答え方の「全部」「他」が、この形で名指した論点だけに当たると、利用者が読み取れるようにするためである。」
    - 名前の表に書く名前（決定。論点23）。`comparison_with_existing.md` の「案に出る名前を並べる」で、表に書くのは、推す案（確かめるだけの論点では仮決め）が新しく名付ける物と、使い方を変える既にある物で、どちらも無い時は「推す案が新しく名付ける物と、使い方を変える既にある物は無い」と一行書く。カタログの「新しい名前」の行の当てはまる時は「推す案が、repository に無い名前を新しく付ける」。「採らなかった案の名前」「repository の外の名前」の種類は、比べる物が無いため置かない。
    - 前の決定の節に script の下書きを貼る（決定。論点24）。`round-trip.md` の「根拠にする前例を探す」の 3 の、script の下書きの節を貼って判定を足す一文。
  - hook を作った元の問題（各場面で要る決まりや資料を当てずに書く）への手当て（決定。論点30）: 照らし役（書き手でない読み手）と、それで止める hook は作らない。表を作る時に見ていない四つの作業の提案で測ると、利用者がそのまま合意した 10 件すべてに指摘を返したため（`checker-backtest/results.md`）。代わりに次のとおりにする。
    - 案がすることの種類ごとの表を作る（決定。論点31）。各行は、既にある file の「正しい判断のための問い」をそのまま指す索引で、新しい問いは書かない。行は、1. 別の作業・後の段・利用者の判断へ回す（`work_scope.md`）、2. 決まりの文・失敗例を足す（`doc-enricher` の手順5、`unsolved_problems/README.md`）、3. 仕組みを足す・直す・削る（`route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」、`unsolved_problems/`）、4. 前例・前の決定に倣う（`round-trip.md` の「根拠にする前例を探す」、`making_and_choosing_options.md` の「正しい判断のための問い」）、5. 新しい形を作る（`making_and_choosing_options.md` の「提案を出す前に確かめる」）、6. 新しい物を置く・名付ける（`comparison_with_existing.md`）、7. 推さない案を並べる（`making_and_choosing_options.md` の「補助: 相手の案は、欠けを埋めた一番強い形と比べる」）と、どの案にも当てる三行（自分で付けた呼び名は `everyday_wording.md`、根拠と比べる基準は `making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」、chat で示すは `round-trip.md` の「答え方を毎回添える」）。当て方は「答えを待つ提案ごとに、案がすることに当たる行を選び、その行の問いに答えてから示す。答えで案が変わる所だけを直し、問いに答えたことを示すための文や比べは足さない。」の二文
    - 議論の記録を保存した後に走らせる `inspect-discussion.mjs check` が、答えを待つ提案がある時に、この表を書き手に出す。止めない。task-design は表の file を「提案を示す前に当てる物」として facilitate-discussion へ渡し、facilitate-discussion は議論の記録の冒頭の節 `## 提案を示す前に当てる物` に書く。check は、状態が応答待ちの論点が一つでもあれば、節の file の全文を出力の `apply_before_presenting` に出し、exit code を変えない。書き手は、状態を応答待ちにして提案を保存した後の check で表を受け、示す前に当てる（決定。論点44）。表は plugin の `docs/development_standards/development_flow/proposal_self_review.md`（一行目の見出しは「提案を示す前の自己レビュー」）に置き、開発の標準の索引 `docs/development_standards/README.md` に一行足す（決定。論点32）
    - 表には失敗例を置かない。論点を示すまでに当てうる 15 file の「やってしまいがちな行動」42 個は、元の file に残す（決定。論点33）。表の行が指す節の例は、書き手が行の問いに答えるためにその節を開く時に目に入る。新しい失敗例は、`doc-enricher` の手順5 のとおり読み違えた記述へ足し、表の例が古くなる形を作らない。表へ例を一つずつ移す形は、問いの無い表では問いに答えずに示す時にしか効かず、file の問いのそばから例が消えるため採らない
    - 訂正から決まりを足す四つの手順（`doc-enricher` の手順5、`escalate-plugin-skill-fix` の起動 gate、`prevent-recurring-corrections.md`、`route-to-cause-owner.md` の再発防止の案の作り方）を、表の行の問いを直す形に変える（決定。論点45）。提案を示した後に利用者に正された手間では、自己レビューの表を読んでいた文書とし、変更の置き場をその表から決める。当たる行が無ければ、その場面を問う問いのある所を指す行を表へ足し、当たる行が指す問いがその場面を問うていなければ、その問いを直す。表の行から辿れない所へ、新しい決まりの文を足さない。この段落を `doc-enricher` の手順5 に置き、`prevent-recurring-corrections.md` の三問目から指す。`escalate-plugin-skill-fix` の起動 gate は足す先を決めないため、`route-to-cause-owner.md` は議論の中の案が表の行2 から手順5 に届くため、変えない
    - 表は、提案を書いた後、示す前に当てる自己レビューの仕組みで、元の問題の直し方ではない（論点31 の提案0 への利用者の返事）。書き手が要る資料を開かずに書くことは塞がらず、利用者が最後の関門のままである。次の版として、提案を作る回ごとに今回読む物を決める手順を、task-design が渡す `comparison_with_existing.md` に置いて試す（決定。論点36）
  - hook と照らし役が外れた記録（決定。論点35）: `skills/task-design/task-design/unsolved_problems/` に、`README.md`（置く物、置く目的、いつ読むか、一覧）と `rules-not-applied-when-writing.md`（問題、案と試した結果、まだ試していない案、この問題の手ではない物、経緯の記録）を置く。版でなく案ごとに並べ、案ごとに状態、いつ、問題として見たこと、原因の見立て、方法、結果、良かった点、悪かった点、判断と理由を書く（論点35 のイテレーション1）。利用先の名前は書かない。機械で止める案と仕組みを勧める三つの文（`doc-enricher` の手順5 の構造上の問題の段落、`escalate-plugin-skill-fix` の起動 gate の三つ目、`prevent-recurring-corrections.md` の「行を並べて、再発防止の案の組を振り返る」）に、README の「いつ読むか」を当てる所を足す。本体は `doc-enricher` の文に置き、起動 gate はそこへ預ける。`route-to-cause-owner.md` は変えない。議論の中の案は、自己レビューの表の行2・行3 から記録に届く（決定。論点34）
- この作業で拾う不備: この repository 自身の context（`.agents/skills/tumeda-dev-plugin-context.md`）の `## task-design` に、雛形の `### 新しい物と比べる、既にある物の path` の節を足す（決定。論点16）。task-design が議論へ渡す `comparison_with_existing.md` は、種類ごとの path をこの節から引くため、節が無い間、この repository の作業では書き手が比べる物の path を毎回探す。書く path は、既にある置き場の行（`plugins/tumeda-dev/skills/README.md` と `plugins/tumeda-dev/docs/README.md`、そこから辿る群ごとの `README.md`）と、他の種類（table、既にある列、module、API の endpoint、処理の流れ）は application の code を持たないため無い旨の一行（決定。論点17）
- 作業の中で利用者に正されて足した直し（決定。論点38・論点39・論点41・論点42）:
  - push と PR を作る場面の型（論点38）: `docs/development_standards/development_flow/branch_pr_issue.md` に節「push と PR を作る場面の型」を置き、利用者が示した型 m-a・m-b・n・o・p を、目的と、未 commit と push 前の commit の扱いで書く。どの型でも push は要り、push の承認は、その前に取る一回の承認（PR を作る依頼、commit の計画への ok、公開の確認）に含めて問う。`share-work-in-progress/SKILL.md`、`task-design/wrap-up.md` の plan 無しの公開、`task-design/tasklist-design.md` の完了後の action、`escalate-plugin-skill-fix/integrate-plugin-changes.md` から一行で引く。
    - 理由: 型の区分は、どの手順で PR を作るかに関わらず同じで、merge の二経路を持つ `branch_pr_issue.md` が入口を約束している。push の承認を前の一回に含めれば、型に関わらず問い直しが無くなる。
  - 止められた command の扱い（論点39）: `docs/agent_execution_standards/blocked_commands.md` の「止められたら停止する」段落を、禁止（迂回せず停止し、利用者へ返す）と一時止め（求められた事実と、利用者から既に得た承認を示して同じ command を送り直し、また拒まれたら禁止として扱う）に分ける。
    - 理由: 一時止めは実行環境が送り直しを認めている止めで、禁止ではない。分けても、別の command で同じ結果を得ないことと、拒まれた操作を通さないことは残る。
  - facilitate-discussion の責務境界（論点41・論点42）: `skills/task-design/facilitate-discussion/responsibility-boundary.md` に、扱う物、扱わない物と扱いたくなった時の対処、やってしまいがちな失敗を書き、`SKILL.md` の「責務境界」は要点と案内の三文にする。
    - 理由: 扱わない物の名前（特に、議論の中身に固有の手順）を、要約の後も文脈に残る `SKILL.md` に置き、詳しい対処を file に置く。file の名前は、同じ skill で「議論の範囲」の意味で使う scope とぶつからない「責務境界」にした。
    - 制約: file を開く時点は、書き手が `SKILL.md` の案内に従うかに任される。
- 利用者の依頼で足した直し（決定。論点46）: 提案の推奨の理由を、この作業の目的と、案を比べる基準の全てに照らして総合した判断として書く。提案の型 `skills/task-design/facilitate-discussion/templates/proposal-sections/compact-options.md`・`detailed-options.md` の頭の「比べる基準」の節を消し、最後の行を「{推奨の理由を、全ての案の後に書く。この作業の目的（依頼の原文と、それまでの利用者の返事から引く）に照らして、推す案で得る物と諦める物、他の案を選んだ時に得る物と失う物を書き、推す案の得失を選ぶ理由を書く。}」にする。`docs/think_standards/making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」の手順1 は、基準の一覧を提案に書かず検討記録に書く形にし、最初に引く物に「この作業の目的」を足す。手順3 の「案ごとの違いを、比べる基準ごとの行で並べる」は、推奨の理由を総合した判断として書く決まりに替える。違いが多くの点に渡る時は表で並べてよいが、推奨の理由を表の行の勝ち負けで書かない。
  - 理由: 元の件（保留メモ 019）で外れたのは、推す理由を書き手の測った時間と費用だけで書き、この作業の目的に照らさなかった量り方である。基準ごとの行に分ける形は、行の勝ち負けで推す案を決めさせ、一つの観点で推す案が決まる形を残すため外した。
  - あわせて、`skills/task-design/facilitate-discussion/templates/consideration-records/judgment.md` に評価軸の出どころを添える一文を足し、`docs/development_standards/development_flow/comparison_with_existing.md` と `proposal_self_review.md` の「比べる基準」を「推奨の理由」に直す。過去の記録の「比べる基準」の節は残す。
  - 既にある同じ種類の物と比べた結果の表（`comparison_with_existing.md` の「比べた結果を案に書く」）は今のまま残す（論点47）。

**検査:** 足した文の要の一文を、`scripts/verification/validate-plugin.mjs` の `requireText` で検査する。どの一文かは、各提案の文面と一緒に決める。

**版:** MINOR を上げ、`10.6.0` を `10.7.0` にする（決定。論点9）。版の宣言の四か所と `scripts/verification/validate-plugin.mjs` の `expectedRelease` を、残りの論点の直しを全て入れ終え、`main` へ取り込む前に上げる。その時に `main` の版が進んでいたら、その版の MINOR を上げる。以前の版の成果物を読めなくする変更は無いため、`breaking_changes/` の記録は作らない。使う側が新しく渡せる物と、context の雛形の欄を `visual-inspector` が求める変更が MINOR に当たり、hook を消した変更は、利用先が hook を呼んでいないため MAJOR に当たらない

---

## 要件（Requirements）

### MUST（必達）

- 提案 1〜4 の問いが、決めた置き場（上の「完成後の内容と構造」の 1〜4）にある。提案 4 の文面は決定（論点8・論点13・論点14）。提案 2 の文面は決定（論点4）。提案 1・3 の文面は決定（論点6）
- 提案 5・6: plugin に hook が無い（`plugins/tumeda-dev/hooks/` が無く、`plugin.json` に `hooks` の欄が無い）。決まりの file、root の `README.md`、context に、hook を指す文が無い。`scripts/verification/validate-plugin.mjs` は hook を照らさない。`facilitate-discussion` の `SKILL.md` の「実行経路」に、会話の要約の後に手順の file と標準を開き直す工程（論点21）がある。`round-trip.md` に示す論点の名指しの形（論点22）と、前の決定の節に script の下書きを貼る一文（論点24）が、`comparison_with_existing.md` に名前の表に書く名前の決まり（論点23）がある。案がすることの種類ごとの問いの表が `docs/development_standards/development_flow/proposal_self_review.md` にあり、task-design が「提案を示す前に当てる物」として渡し、`inspect-discussion.mjs check` が答えを待つ提案がある時に書き手に出す。`skills/task-design/task-design/unsolved_problems/` に、hook と照らし役が外れた記録がある（論点35）。表の行と当て方は決定（論点31）。表の置き場は決定（論点32）、出し方は決定（論点44）、元の問題の次の版は決定（論点36）。失敗例は元の file に残す（決定。論点33）。`doc-enricher` の手順5 に、訂正から自己レビューの表で置き場を決める段落があり、締めくくりの三問目から指す（決定。論点45）。機械で止める案と仕組みを勧める三つの文が、解けていない問題の記録の「いつ読むか」を当てさせる（決定。論点34）
- 足した文を `scripts/verification/validate-plugin.mjs` が検査し、検査が通る
- 版を上げ、宣言 4 箇所と `expectedRelease` が揃う
- 足した・直した docs と skill に `document-review` を通す。内部指示を増やす汎用 skill には、決定の前と編集後に `skill-update-review` を通す

### 非目標

- 過去の設計の記録（`.design-records/` の議論の記録と `design.md`）にある、消した hook と、提案の「比べる基準」の節を指す記述は書き換えない。記録は、書いた時の決まりで書かれた物として読む。これらを名前で読む skill と script は無いため、読み替えの記録（`breaking_changes/`）も置かない。（決定。論点48）

### 受け入れ基準

- 置いた決まりを、今回の具体例と、別の具体例二つ（うち一つは当てはまらないはずのもの）に当て、意図した所で働き、当てはまらないものには働かないことを、design に書ける
- `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。repository の context の「全体 test command」の他の検査も通る
- 利用者の環境に install された plugin の commit が、取り込んだ後の `main` の先端と一致する
- marketplace `tumeda-dev-plugins` の取得元が GitHub に戻り、`-beta` の版が commit に残っていない

## 置いた決まりを別の場面に当てた結果

この作業で置いた決まりを、起点の場面と別の場面二つ（うち一つは当てはまらないはずの場面）に当てた。どの決まりも、当たる場面で働き、当てはまらない場面では働かない。

| 決まり（置き場） | 起点の場面 | 別の当たる場面に当てた結果 | 当てはまらないはずの場面に当てた結果 |
| --- | --- | --- | --- |
| 操作に使う印と key は、使う環境で既に持つ意味と慣習を確かめてから案に出す（`application-ui-design-screens/SKILL.md` の「方針」の八つ目の節） | 検索欄の Enter で、絞った一覧の先頭のタグを付ける案。検索欄の右に、閉じる印として描いた × | 文を書く画面で ⌘S・Ctrl+S を保存に載せる案。入力の仕様と browser の既定の操作で確かめると、その key は page を保存する操作に使われている。載せるなら、既定の操作を止めることと、止め損ねた時に page の保存の窓が出ることを案の代償に書く | chart の系列の色を決める。操作に使う印でも key でもないため、この節は働かない（色は同じ方針の「強調と部品は、見せるもののどれかへ辿れるようにする」が扱う） |
| 前例の形が効いていた条件が今回も成り立つかを照らしてから根拠にする（`making_and_choosing_options.md` の「提案を出す前に確かめる」の前例の項目） | タグを選ぶ部品の見え方を、置き換える前の部品の振る舞いに倣って仮決めにした。その振る舞いが効いていた条件は、新しい部品では成り立たなかった | この作業の論点30 で、書き手でない読み手の照らしを hook で走らせる案を出した。前の作業の hook の形に倣ったが、その形が効く条件（照らして誤りを止められる）は、論点20 の測り（22 回止め、止めて推す案が変わった回は無い）で成り立たないと分かっていた。この項目を当てれば、hook の形を根拠にしない | 論点42 で、file の名前を命名の標準（`naming/core.md` の名前空間の決まり）から決めた。規範を当てた判断で、前例に倣っていないため、この項目は働かない |
| 撮影で押す操作が作業の外へ残る所に書き込むなら、要求を差し替えてから押す（context の雛形の `### 作業の外へ残る書き込み`、`visual-inspector/SKILL.md` の「実行手順」の 3） | 手元の app が本番の Notion に書き込む repository で、部品の状態を撮るためにタグを押した | 問い合わせの form の「送る」を押すと、手元でも本物の mail の service から mail が出る app。欄に送る操作とその要求を書き、手順の 3 で要求を差し替えてから押す。再読込で残ることを確かめる確認項目は `blocked` にする | 保存が手元の検査用の DB にだけ書き込む app。欄は「なし」で、差し替えずに押す。表示だけを撮る依頼では、欄を求めない |
| 会話の要約の後は、続ける所の手順の file を読み直し、要約の前に通った工程が読む標準を開き直す（`facilitate-discussion/SKILL.md` の「実行経路」） | 往復の途中で会話が要約され、要約の前に読んだ手順の file と標準が文脈から落ちた | 2027-01-02 の要約の後、論点46 の本体の続きで `iteration.md` を全文読み直し、そこが名指す標準（`making_and_choosing_options.md` 等）を開いてから決定を書いた | 要約の後に一度開いた標準を、次の要約までにもう一度使う時は、開き直さない。既にある code と議論の記録は、この工程の対象でない |
| 示す論点を「論点N 提案I」の形で名指し、示さない論点は番号だけで書く（`round-trip.md` の「答え方を毎回添える」） | hook が、chat で番号を挙げただけの論点まで、示した論点と数えて項目を当てた | 論点48 を示した chat で、示す論点を「論点48 提案0」と書き、適用を報告した論点46 は番号だけで書いた。答え方の「ok」は論点48 にだけ当たると読める | 論点を示さず、決めた論点の適用だけを報告する chat では、この形の名指しは出ない |
| 名前の表には、推す案が新しく名付ける物と、使い方を変える既にある物だけを書く（`comparison_with_existing.md` の「案に出る名前を並べる」） | hook が、`` ` `` で囲んだ語のうち repository に見つからない語を全部新しい名前と数え、書き手は表に書かなくてよい語まで行を足した | 論点42 で、file の名前 `responsibility-boundary.md` を新しく付ける案を推した。表に行を書き、同じ skill で「議論の範囲」の意味で使う scope と比べた | 論点48 の推す案は、新しく名付ける物も使い方を変える物も持たない。表には「推す案が新しく名付ける物と、使い方を変える既にある物は無い」と一行だけ書いた |
| 前の決定の節は、前の決定を探す script の下書きを貼って作る（`round-trip.md` の「根拠にする前例を探す」の 3） | 書き手が script の出した「探した語」を書き直し、hook の読み方と食い違った | 論点48 の検討記録に、script の下書きの節を貼り、各行に「使う（何に）」か「関係しない（理由）」を足した | 論点を立てない直し（誤字、format、link の直し）では、論点が無いため、script を走らせない |
| 提案を示す前に、案がすることに当たる行を選び、その行の問いに答える（`docs/development_standards/development_flow/proposal_self_review.md`） | 書き手が、その場面で要る決まりを当てずに書いた提案を、利用者が正し続けた（hook を作った元の問題） | 論点46 の提案3 で、行 7（推さない案を並べる）と、どの案にも当てる行を選んで答え、答えを検討記録の「当てた問い」に書いた | 提案を示さず、決定を書き留めるだけの時（論点46 の決定の適用）は、表を当てない |
| 答えを待つ論点がある時だけ、check が表を書き手に出す（`inspect-discussion.mjs` の `apply_before_presenting`） | 表を、書き手が思い出した時だけ開く形では、開かずに示すことが止まらない | 論点32 を適用した後、答えを待つ論点があった時の check が、`apply_before_presenting` に表の file の全文（33 行）を出した | 論点48 を決定にした後の check は、応答待ちの論点が無いため、表を出さない（2027-01-02 に出力で確かめた） |
| 提案を示した後に正された時は、決まりを足す先を自己レビューの表から決める（`doc-enricher/SKILL.md` の手順5 の段落） | 正された時に決まりを足す先を、範囲の合う文書から選び、書き手が示す前に当てる表に届かなかった | 論点46 で「個別基準ごとに案出すとか何の良さがあるの？」と正された。表のどの案にも当てる行が指す `making_and_choosing_options.md` の「正しい判断のための問い」を直す形で扱った | 探して読み回った手間（種類「探した」）は、提案を示した後の訂正でないため、この段落を通らず、手順5 の状態の表で扱う |
| 機械で止める案や仕組みを勧める前に、解けていない問題の記録の「いつ読むか」を当てる（`doc-enricher/SKILL.md` の手順5 の構造上の問題の段落等） | 前の作業で、書き手が要る資料を開かずに書く誤りに hook を勧め、同じ形の外れを繰り返した | 次の作業で、同じ誤りに、読んだ file を照らす script を勧める時。記録を読み、案（hook、照らし役）が外れた形と同じでないかを確かめてから示す | 誤字を見つける lint を足す案。記録の問題（要る決まりや資料を当てずに書く）と関係しないため、「いつ読むか」に当たらない |
| push と PR を作る場面の型を見て、push の承認をその前に取る一回の承認に含める（`docs/development_standards/development_flow/branch_pr_issue.md` の「push と PR を作る場面の型」） | PR を作る依頼の後に、push してよいかを何度も問い直した | 論点46 の適用の後、作業中の PR がある branch（型 m-a）へ、問い直さずに commit して push した | PR を作る依頼も作業中の PR も無い、手元だけの branch で commit を積む時は、型に当たらず、push しない |
| 止められた command を、禁止と一時止めで分ける（`docs/agent_execution_standards/blocked_commands.md`） | 実行環境が、承認が見えないとして push を保留した時に、禁止と同じく止まり、利用者へ返した | 同じ保留では、利用者から既に得た承認の原文を示して、同じ command を送り直す | 利用者の設定が禁じる `gh pr merge` は禁止で、送り直さず、別の command で merge しない |
| facilitate-discussion は議論の進め方だけを持ち、議論の中身に固有の手順は consumer が渡す（`facilitate-discussion/responsibility-boundary.md`） | 提案を作る回ごとに読む物を決める手順を、facilitate-discussion の `iteration.md` に直書きする案を出した | 論点46 で、推奨の理由の書き方を思考の標準 `making_and_choosing_options.md` に置き、facilitate-discussion の提案の型には書く場所だけを持たせた | 論点の重さの付け方（`round-trip.md` の「論点に重さを付ける」）は議論の進め方そのもので、facilitate-discussion が持つ |
| 提案の推奨の理由を、この作業の目的と全ての基準に照らした総合の判断として書く（提案の型二つと `making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」） | 前の作業で、推す理由を書き手の測った時間・CI の分・browser だけで書き、目的に照らさなかった。直した後の形も、基準ごとの行の勝ち負けで推す案を決めさせた | 論点48 の提案0 の推奨の理由を、非目標の役目（範囲の外を明示する）に照らし、a で増える物（一行）と b で失う物（直し漏れか範囲の外かを見分けられない）で書いた | 案を並べない認識合わせ（事実の確かめ）では、推す案が無いため、推奨の理由を書かない |

提案を作る回ごとに今回読む物を決める手順（論点36）は、元の問題の次の版として試している最中で、効き目は使いながら測る（`skills/task-design/task-design/unsolved_problems/rules-not-applied-when-writing.md`）。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 置いた決まりが、自分の場合に当たると気づくことに頼り、読まれていても働かない（`docs/think_standards/starting_to_think.md` の「原因を、再発を止められる深さまで降ろす」） | 提案 1〜4 の置き場は、誤りが起きた時点で読める状態だった所から選んだ（`task-design-discussion.md` の論点1・3・5・7 の診断）。提案 2 は、読まれていても字面で自分の場合に当たると気づけない形を、一文が挙げる前例の範囲を広げて直す |
| 一件の具体例から決まりを見込みで広げ、範囲に合わない所（どの会話でも読まれる所）へ置く | 各提案の範囲は、確かめた具体例の段から測り、別の実例を名指して確かめた時だけ広げる（`escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」） |

---

## （付録）前提とする既存仕様

- `skills/task-design/application-ui-design-screens/SKILL.md`: 方針に七つの節（WHYとWHATは利用者の言葉で揃える、候補から選んでもらう、理由と依頼を分けて読む、分け方と比べ方は使うかを問う、強調は見せるものへ辿れるようにする、見本は表示して見る、反応から戻る）。段は 1〜6。段2 は場面ごとに、見せる情報、画面からする操作（操作が何をするかを、段1 で挙げられた使い方だけに合わせて決めない）、時間の範囲、分析の比べ方を決める。段4 は配置の見本を描き、`draw-and-check-mockups.md` に従う。HOW は assistant が提案する
- `skills/task-design/application-ui-design-screens/draw-and-check-mockups.md`: 見本を素の HTML と CSS で描き、`visual-inspector` に撮らせ、返った画像を見せるもの（chart の物差し、例の値、強調、要約と細部）に照らして自分で見る。印の形が端末の慣習で何を意味するかは問わない
- `skills/task-design/facilitate-discussion/round-trip.md` の「根拠にする前例を探す」: 論点を立てる時と示す直前に、この作業の決定と design、既存の規範、過去の設計の記録の決定の三つを順に確かめ、見つかったものを仮決めや推す案の根拠として名指す。前例がそう作られた条件が今回も成り立つかは問わない。「確かめるだけの論点は仮決めで示す」は、全部小の論点の推す案を仮決めとし、名指した根拠を添える
- `docs/think_standards/making_and_choosing_options.md` の「提案を出す前に確かめる」: 発火しない時に当てる三つ（前提は確定しているか、調べれば分かることを調べずに置いていないか、今決める時期か、案をどこから導いたか）。やってしまいがちな行動に「同じ利用者の別の app や、既にある依存にある形を、『揃うから』『既にあるから』という理由で推す。その形を選んだ理由（その形が効く条件）が、今の問いの大きさにも当たるかを照らさない」がある
- `skills/task-design/visual-inspector/SKILL.md`: context の `visual-inspector / アプリ接続`（`appUrl`、`authentication`）と `検査環境`（`artifactRoot` 等）だけを使う。撮影の script で押す操作が外へ書き込むかは問わない。標準ワンショット例は、設定画面で表示名を変更して保存し、再読込で残ることを確かめる（書き込む操作を押す例）
- `skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` の `## visual-inspector`: `### アプリ接続`（アプリ URL、認証の取得・利用方針）と `### 検査環境`（作業 directory と命名規則、browser 設定、helper、依存の install、実行 command、result template）の二つの欄
- `skills/plugin-maintenance/maintenance-plugin-context/SKILL.md` の「選択的読取」: instance は plugin の skill が求めた情報を差し込む場所で、repository 固有の決まりを置く場所ではない。新しい共有項目は consumer が必要理由を添えて明示した時だけ足す
- `docs/development_standards/infrastructure/database_separation.md`: 個人用の service は、本番と開発で DB を共用してよい
- `skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md`: MINOR と PATCH の境界は「consumer が新たに呼べるものが増えたか」。宣言 4 箇所と `expectedRelease` を一度に変える
- `skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md`: PR を記録として作り、手元で `main` へ取り込んで push し、plugin を update する。GitHub 上の PR の merge は assistant が行わない

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 変更 | 参照するdesign section | validation |
| --- | --- | --- |
| （論点20 の決定で、hook ごと消した）hook の script・説明の file・test（`hooks/validate-topic-presentation.mjs`・`.md`・`.test.mjs`）に、提案 5 の直し（論点11・論点12）と、提案 6 の決まった直し（論点21〜24）を入れる。書く側の `facilitate-discussion/SKILL.md` の「実行経路」、`round-trip.md` の「答え方を毎回添える」と「根拠にする前例を探す」、`comparison_with_existing.md` の「案に出る名前を並べる」とカタログの「新しい名前」の行も、同じ決定のとおりに直す | [文書以外に作るfileの中身](#文書以外に作るfileの中身) | hook の test 41 件と全体 test の 7 本が通る。足した 8 件の case は、直す前の script では落ちる。この session の記録で、12-31 に止められた 6 回を照らし直し、読み違えの 4 回が通り、二度目の停止が知らせるだけになることを確かめた。追い修正（12-31、版 `10.6.1-beta.2`）: 論点22 の決定の「書き込んだ」に合わせ、Edit で置き換える前の文にもある見出しを、書き込んだ提示と数えない。足した case 1 件は直す前の数え方で落ち、直した後は通り、hook の test 42 件が通る |
| hook を消し、validator の hook の照らしと、決まりの file・root の `README.md`・context の hook を指す文を消す（論点20）。書く側の決まり（論点21〜24 で `SKILL.md`・`round-trip.md`・`comparison_with_existing.md` に足した物）は残す | [文書以外に作るfileの中身](#文書以外に作るfileの中身) | repository 全体で `validate-topic-presentation`・`hooks/claude-code`・`"hooks":` を grep し、残るのはこの repository の `.claude/settings.json`（session の始めと発言ごとに think-through の要約を足す hook）だけと確かめた。`scripts/verification/validate-plugin.mjs` は、commit しない beta の版の宣言が揃わないことだけで落ちる（宣言 4 箇所のうち 2 箇所が `10.6.1-beta.3`）。`node --test` の 3 本（`inspect-discussion`・`search-past-decisions`・`validate-wrap-up-review`）が通る。版 `10.6.1-beta.3` として入れ直した（12-31） |
| hook と照らし役が外れた記録 `skills/task-design/task-design/unsolved_problems/README.md`・`rules-not-applied-when-writing.md` を、論点35 の決定の文面のまま置いた。他の論点の答えで文面が変わらず、置き場の案内（論点34）が無くても置ける | 完成後の姿の「文書以外に作るfileの中身」（hook を作った元の問題の直し方） | `scripts/verification/validate-plugin.mjs` を走らせ、版の宣言の食い違い（`10.6.1-beta.3` を commit しない版として入れているため）の他に失敗が無いことを確かめた。足した文を検査する一文は、他の検査と一緒に足す |

| push と PR を作る場面の型（m-a・m-b・n・o・p）と、push の承認を前の一回に含める決まりを、`docs/development_standards/development_flow/branch_pr_issue.md` の節「push と PR を作る場面の型」に置いた。`share-work-in-progress/SKILL.md`、`task-design/tasklist-design.md` の「実装後feedbackと公開action」、`task-design/wrap-up.md` の公開、`escalate-plugin-skill-fix/integrate-plugin-changes.md` から一行ずつ引いた（論点38） | 完成後の姿 | `validate-plugin.mjs`: 版の宣言の `-beta.3` の食い違いのほかは通った |
| 止められた command を、禁止と一時止めで分けた（`docs/agent_execution_standards/blocked_commands.md`。論点39）。validator の固定文を新しい文に直した | 完成後の姿 | 同上 |
| 提案を作る回ごとに今回読む物を決める手順を、task-design が渡す `comparison_with_existing.md` の「比べ方」に置き（前の回の記録に比べた結果があれば開かない、「読んだ回」の列）、facilitate-discussion には、渡された文書を提案のたびに読んで従う一文（`iteration.md`）と、渡された物を議論の記録の冒頭の節に書く入力（`SKILL.md`）だけを置いた。task-design の §4 は `comparison_with_existing.md` を「提案を書く前に読む物」として渡す。この作業の索引に節を置いた（論点36） | 完成後の姿 | validator は版の宣言の食い違い（想定どおり）の他は通った。議論の記録の形の確認は問題なし。決定の後の review: 払った手間（手順を facilitate-discussion に置いた誤り）への文書の変更は、論点41 で扱った |
| facilitate-discussion が扱う物・扱わない物と、扱わない物を扱いたくなった時の対処を、新しい `skills/task-design/facilitate-discussion/responsibility-boundary.md`（名前は論点42）に書き、`SKILL.md` の「責務境界」を要点と案内の三文にした（論点41） | 完成後の姿 | validator は版の宣言の食い違い（想定どおり）の他は通った。決定の後の review: 候補なし（決定の中身そのものが文書の変更で、他に払った手間への変更は無い）。適用の後の document-review で、file の名前 `scope.md` が同じ skill の中の「議論の範囲」の scope とぶつかると分かり、論点42 で `responsibility-boundary.md` に改めた。論点42 の決定の後の review: 候補なし（名前のぶつかりは、命名の標準 `naming/core.md` の名前空間の決まりで見つかった。決まりは既にある） |
| check が、使う側の渡した「提案を示す前に当てる物」を議論の記録の冒頭の節から読み、応答待ちの論点がある時に出力の `apply_before_presenting` に出す（`facilitate-discussion/scripts/inspect-discussion.mjs`・`inspect-discussion.test.mjs`）。`facilitate-discussion/SKILL.md` の「入力」、`iteration.md` の「保存した回を提示可能にする」、`read-discussion.md` の「判断に使う版を固定して読む」の 2、`responsibility-boundary.md` の「扱わない物」の表に、渡し方と、示す前に当てることを足した（論点44） | 完成後の姿 > 完成後の内容と構造（hook を作った元の問題への手当て） | `inspect-discussion.test.mjs` 34 件成功（足した 2 件: 応答待ちの論点がある時だけ出し、読めない file でも止めない。節が無い時は出さず、単一形式では冒頭の節だけを読む）。`search-past-decisions.test.mjs`、`scripts/verification/test-task-design-handoff.mjs` 成功。validator は版の不一致だけ。この作業の記録の check は、節がまだ無いため出さない。document-review（更新時観点）: 語「引く」を「読み取る」に、指す先の曖昧な「その欄」を「`apply_before_presenting` のその file の欄」に直した。skill-update-review（編集後）: 候補なし（`skill-update-review.md`）。論点44 の決定の後の review: 候補なし（論点32 から分けたのは既にある decision の境界の決まりによる。check が毎回出ることは、check を走らせる所と応答待ちの論点を数えて分かった。どちらも手順から読めた）。10.6.1-beta.4 で手元に入れ、この作業の残りの論点で出方を確かめる |
| 案がすることの種類ごとの表を `docs/development_standards/development_flow/proposal_self_review.md` に置き、`docs/development_standards/README.md` の `development_flow/` の一覧に一行足し、配下の file の数と量の段落を 41 file・約 200KB に直した。task-design の `SKILL.md` §4 の「`facilitate-discussion`へ渡す設計context」に、この file を「提案を示す前に当てる物」として渡す行を足し、この作業の議論の記録の索引に節 `## 提案を示す前に当てる物` を置いた（論点32。論点44 で待っていた二つの変更を含む） | 完成後の姿 > 完成後の内容と構造（hook を作った元の問題への手当て） | validator は版の不一致だけ。validator は見出しへの飛び先を照らさないため、足した link の file と見出しへの飛び先を script で照らし、全て在った。この作業の記録の check が、`apply_before_presenting` に表の file の全文（33 行）を出すことを確かめた。document-review（作成時観点・更新時観点）: 直す所なし。行の名前は、提案0 の下書きで縮めていたのを、論点31 の決定のまま書いた。skill-update-review（編集後）: 候補なし（`skill-update-review.md`）。決定の後の review: 候補なし（払った手間は、validator が見出しへの飛び先を照らさず、script で照らしたことだけで、文書でなく validator で直す物である。plugin の md の飛び先 104 本を照らすと、壊れていたのは雛形の差し込み欄だけだった）。10.6.1-beta.5 で手元に入れた |
| `docs/think_standards/making_and_choosing_options.md` の「提案を出す前に確かめる」の前例の項目を広げ、「それをやると何が起きるか」に item にタグを付ける部品の仮決めの例を足し、末尾の問いの「別の場所で」を「前例で」にした（論点4） | 完成後の姿 > 文書以外に作るfileの中身（2. 前例の条件） | 決定の文面のまま入ったことを差分で確かめた。直す前の問いの文を grep で探したが、探した範囲は `plugins/` だけで、`scripts/verification/validate-plugin.mjs` が直す前の文を `requireText` で求めていたのを見落とした。論点33 を入れた後の validator で落ちて気づき、検査の文を決定の文面（「前例で」）に直した。document-review（更新時観点）: 直す所なし。検査する一文を validator に足すのは、他の提案の検査と一度に行う（下の「設計中に反映する、他の判断を待っている変更」）。決定の後の review: 候補なし（決定の中身そのものが文書の変更で、論点4 の往復で払った手間は無い）。10.6.1-beta.5 で手元に入れた |
| 解けていない問題の記録 `skills/task-design/task-design/unsolved_problems/rules-not-applied-when-writing.md` の案11 の「判断と理由」の二文目を、失敗例を表へ移す案を取り下げた二文に置き換え、案の一覧の案11 の状態を「単独では退けた」から「退けた」にした（決定。論点33）。あわせて、案11 の名前「決まりを引く（減らす）」から、利用者に通じなかった「引く」を外し、「決まりを減らす」にした | 完成後の姿 > 完成後の内容と構造（hook を作った元の問題への手当て） | 決定の文面のまま入ったことを差分で確かめた。validator は版の不一致だけ（論点4 の行のとおり、検査の文を直した後）。document-review（更新時観点）: 直す所なし。skill-update-review: 対象外（記録の中身の直しで、skill の指示・役割・読む条件を変えない）。決定の後の review: 候補なし（払った手間は 42 個を 15 file で照らしたことで、振り分けを取り下げた後は、次の作業者が同じ照らしをしない。訂正から足す新しい失敗例の置き場は、論点45 で `doc-enricher` の手順5 の自己レビューの表から置き場を決める段落に決めた）。手元の版は上げていない（check と手順の振る舞いを変えない） |
| 機械で止める案と仕組みを勧める三つの文に、解けていない問題の記録の「いつ読むか」を当てる所を足した（`doc-enricher/SKILL.md` の手順5 の構造上の問題の段落の最後の文、`escalate-plugin-skill-fix/SKILL.md` の起動gate の三つ目、`prevent-recurring-corrections.md` の「行を並べて、再発防止の案の組を振り返る」。決定。論点34） | 完成後の姿 > 完成後の内容と構造（hook と照らし役が外れた記録） | 決定の文面のまま入ったことを、記録の提案の差分を機械で当てて確かめた。足した link の先が在ることを確かめた。validator は版の不一致だけ（validator は直した文を照らさない）。document-review（更新時観点）: 直す所なし。skill-update-review（編集後）: 候補なし（`skill-update-review.md`）。決定の後の review: 候補なし（払った手間は、前の作業で hook の案を出した文を辿ったことで、決定の文として置き場に入った。論点34 の題に二つの問いが並んでいたのは、示す直前に題を問いに当てる既にある決まりで気づいた） |
| `doc-enricher/SKILL.md` の手順5 の「辿り着けなかった」の例の後に、訂正から自己レビューの表で置き場を決める段落を足し、`prevent-recurring-corrections.md` の三問目の下から指した（決定。論点45） | 完成後の姿 > 完成後の内容と構造（hook を作った元の問題への手当て） | 決定の文面のまま入ったことを、記録の提案の差分を機械で当てて確かめた。足した link の先が在ることを確かめた。validator は版の不一致だけ（validator は直した文を照らさない）。document-review（更新時観点）: 直す所なし。skill-update-review（編集後）: 候補なし（`skill-update-review.md`）。決定の後の review: 候補なし（払った手間は、手順5 の状態の表を自己レビューの表に当てたことで、決定の文として置き場に入った）。論点34 と合わせて 10.6.1-beta.6 で手元に入れ、この作業の締めくくりで使う |
| `application-ui-design-screens/SKILL.md` の「方針」の七つ目の節の後に、印と key の両方に当てる八つ目の節を足し、見出しを `scripts/verification/validate-plugin.mjs` の画面の設計の検査に足した（決定。論点1・論点5・論点6） | 完成後の姿 > 完成後の内容と構造（1. 操作の近道の誤操作、3. 操作の印の慣習） | 決定の文面のまま入ったことを、記録の提案の差分を機械で当てて確かめた。validator は版の不一致だけで落ちる（足した見出しの検査は通る）。document-review（更新時観点）: 直す所なし（示す前に当てた）。skill-update-review（編集後）: 候補なし（`skill-update-review.md`）。決定の後の review: 候補なし（払った手間は、論点1 の問い直しで文面を作り直したことで、決定の文として入った） |
| context の雛形の `## visual-inspector` に `### 作業の外へ残る書き込み` の欄を足し、`visual-inspector/SKILL.md` の「repository固有入力」、「実行手順」（新しい 3 と、今の 3〜8 の繰り下げ）、「設計の見本を撮る依頼」、「標準ワンショット例」に足し、検査する四つの文を `scripts/verification/validate-plugin.mjs` に足した（決定。論点7・論点8・論点13・論点14）。英字の語と日本語の間の空白は、二つの file の書き方に揃えた（意味は変えない）。版（論点9）は待たずに入れた。版は版の宣言と `expectedRelease` の行だけを変え、足した文と検査の行に触れないため | 完成後の姿 > 完成後の内容と構造（4. 撮影で外へ書き込む操作） | 決定の文面のまま入ったことを差分で確かめた。繰り下げた手順の番号を指す文は、同じ `SKILL.md` の「設計の見本を撮る依頼」の一か所だけで、直した。validator は版の不一致だけで落ちる（足した検査は通る）。document-review（更新時観点）: 直す所なし。skill-update-review（編集後）: 候補なし（`skill-update-review.md`）。決定の後の review: 候補なし（払った手間（欄の名前、欄が無い時の振る舞い、例の骨格との食い違い）は、決定の文として入った） |
| 提案 2 の検査する一文（「同じ作業の前の決定、置き換える前の今の実装の振る舞いを含む」）を `scripts/verification/validate-plugin.mjs` に足した（決定。論点4） | 完成後の姿 > 完成後の内容と構造（2. 前例の条件） | validator は版の不一致だけで落ちる（足した検査は通る） |
| この repository 自身の context（`.agents/skills/tumeda-dev-plugin-context.md`）の `## visual-inspector` に、`### 作業の外へ残る書き込み` の見出しと、雛形と同じ書き方の説明だけを写した（決定。論点15） | 完成後の姿 > 完成後の内容と構造（4. 撮影で外へ書き込む操作） | 雛形の欄と同じ文になったことを差分で確かめた。validator は版の不一致だけで落ちる。決定の後の review: 候補なし |
| この repository 自身の context（`.agents/skills/tumeda-dev-plugin-context.md`）の `## task-design` の `### 基盤の参考実装` と `### ドメイン駆動設計の採用` の間に、`### 新しい物と比べる、既にある物の path` の節を、雛形と同じ書き方の説明、既にある置き場の行、他の種類は無い旨の一行で足した（決定。論点16・論点17） | 完成後の姿 > 完成後の内容と構造（この作業で拾う不備） | 表に書いた二つの path が実在することと、雛形の説明と同じ文であることを差分で確かめた。決定の後の review: 候補なし |
| 推奨の理由を総合した判断として書く直しを、提案の型二つ、`making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」、`judgment.md`、`comparison_with_existing.md`、`proposal_self_review.md` に入れた（論点46） | 完成後の姿の「利用者の依頼で足した直し（論点46）」 | `validate-plugin.mjs` に、型の推奨の理由の一文と標準の手順3 の一文の `requireText`、型の「比べる基準」の節と標準の「比べる基準ごとの行で並べる」の `forbidText` を足し、版の食い違い（手元の `-beta.6`）以外の検査が通った。`document-review` の更新時の観点を当てた。`skill-update-review`（編集後）は候補なし。origin review は候補なし（他に古い形を書いた文書は無い） |
| 版の宣言の四か所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json` の `version` と `plugins[]` の `version`）と `scripts/verification/validate-plugin.mjs` の `expectedRelease` を `10.7.0` へ上げた。手元の `-beta.6` の二行も同じ値になり、commit しない差分は無くなった（決定。論点9） | 完成後の姿の「版」 | 上げる前に `origin/main` を取得し、`main` の版が `10.6.0` のままで、`main` にだけある commit が無いことを確かめた。`node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出した |

設計の最後まで待たせずに反映した理由: この hook は、この作業の設計の往復でも走り、読み違えで止め続けていた。直しを設計の最後まで待たせると、決まった直しが効かないまま残りの往復が進む。利用者に「hookの誤検知問題だ、この解決策どう？って結構往復したけど、まだファイル全く変わってないってどういうこと？」（12-31）と正され、決まった子論点から先に入れた。hook を消す決定（論点20）も、決まった時に入れた。論点25〜29 は、hook を消す決定で取り下げた。

この session で効かせる形: 作業を終えないまま、branch の直しを利用者の環境で使うため、`main` へは取り込まずに、branch の手元の checkout を版 `10.6.1-beta.1` として入れた（12-31）。利用者の「今のソースコードで本来あげるはずのバージョンに-bata1とかバージョン名つけて、ブランチ作業のものをマーケットプレイスにあげればいいんじゃないの？」「まだエスカレ全部終わってないだろ。なんでmainマージなの？」（12-31）を受けた。
- marketplace `tumeda-dev-plugins` の取得元を、GitHub から branch の手元の checkout（directory）へ替え、plugin を `10.6.1-beta.1` へ update した。この machine の全ての session が、reload か起動し直しの後にこの版を読む
- 版の `-beta.1` は、Claude Code が読む二つの宣言（`plugins/tumeda-dev/.claude-plugin/plugin.json` と、root の `.claude-plugin/marketplace.json` の `plugins[]` の `version`）にだけ書き、commit しない。`plugin-version.md` が pre-release を禁じるのは配布の版であり、`main` に出す版は `MAJOR.MINOR.PATCH` のまま決める（論点9）
- 残りの子論点の直しを入れた時は、`-beta.2` のように上げて update し直す。版が同じままでは、update しても入れた写しが替わらない
- 作業を `main` へ取り込んだ後、marketplace の取得元を GitHub へ戻し（`claude plugin marketplace add tumeda1992/ai_agent_dev_skill_plugin`）、出した版へ update する
- 残りの論点の直しを全て入れ終えたら、`integrate-plugin-changes.md` の手順どおりに `main` へ取り込んでよい。利用者の「残りの論点の直しを全て入れ終わったら、普通にmainにマージして良い」（12-31）
- hook に関する子論点の直しと、hook が意図した動きをしない時の追い修正は、直した後の動きを確かめるため、`-beta.x` の版で入れて確かめるかを検討する。利用者の「hookに関する子論点や、hookが意図した挙動しない時の追い修正をするときは修正後の挙動を確認したいからbeta.xでの適用を検討して」（12-31）

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
