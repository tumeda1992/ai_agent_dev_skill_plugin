# 議論記録（論点6〜論点10）

## 論点6: 提案3 の、画面の設計の skill の方針に足す八つ目の節（操作の印の形を端末の design の指針で確かめる）の文面

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全て小。置き場は論点5、当てる範囲と確かめる先は論点1 の決定から導け、文の形は同じ「方針」の他の節に揃い、例は論点1 の決定の理由から書ける。判定した回: イテレーション1）

**依存先:** 論点5（2026-12-29 に決定。`application-ui-design-screens` の `SKILL.md` の「方針」の八つ目の節として足す）、論点1（2027-01-02 に決定。提案1 を八つ目の節に含め、一つ目の問いを、画面の印から key を含む操作の形へ広げ、見出しを印と key の両方を名指す形に改める）

### イテレーション0（論点6）: 八つ目の節の文面を決める

#### 提案0（論点6）

##### 困ること

論点5 で、提案3 を `application-ui-design-screens` の `SKILL.md` の「方針」の八つ目の節として足すと決めた。
節の文面が決まっていない。

元の作業では、検索欄の右に、部品を閉じる印として × を描き、利用者に「検索バー隣のバツは入力のクリアに見えるから」と正された。
続く閉じ方の案も慣習を調べずに作り、「21は対応案が脊髄反射過ぎないか？モーダルを閉じるのに一般的か？デファクトスタンダードか？」と問われた。
端末の指針を読んで、「キャンセル」等を候補に出し直した（[引き渡し入力](../handoff-input.md) の 3）。

##### 比べる基準

1. 段3・段4 で印を描く assistant が、何を読み、何を確かめるかを、節の文だけで決められるか（利用者が判断に使った問い「一般的か？デファクトスタンダードか？」から。答えるには、何を慣習とみるかの出どころが要る）
2. 同じ「方針」の他の節の形（見出し、導入の段落、三つの箇条）に揃うか（文面を問う問いから決まる基準）
3. 指針の名前を書くと、名前が変わった時に古くならないか（書き手が足した基準）

##### a. （仮決め）指針の名前を挙げ、確かめる二つを導入に書く

````diff
 ### 見本への反応から、WHY・WHATへ戻る
 （略）
+
+### 操作の印の形は、使う端末の design の指針で確かめてから描く
+
+操作の印（閉じる、戻る、入力を消す等）の形と置き場は、使う人が他の app で慣れた意味で読まれる。
+描く前と案に出す前に、使う端末の design の指針（Apple の Human Interface Guidelines、Google の Material Design、W3C の WAI-ARIA Authoring Practices Guide 等）で次の二つを確かめ、出典を添えて示す。
+同じ形が、別の意味に使われていないか。同じ役目の印は、慣習ではどんな形で、どこに置かれるか。
+
+- やってしまいがちな行動: 思いついた印の形を、慣習を調べずに描く。正されると、次の案も調べずに作る
+- それをやると何が起きるか: 印が別の意味に読まれ、案を作り直す往復が続く。例えば、検索欄の右に、部品を閉じる印として × を描き、利用者に「検索バー隣のバツは入力のクリアに見えるから」と正された。続く閉じ方の案も慣習を調べずに作り、「モーダルを閉じるのに一般的か？デファクトスタンダードか？」と問われた。指針を読んで、「キャンセル」等を候補に出し直した
+- 正しい判断のための問い: 「この印の形は、使う端末の指針で、同じ役目に使われる形か。別の意味に使われていないか」
````

- 根拠: 置き場は論点5 の決定。指針の三つの名前と確かめる二つは、[引き渡し入力](../handoff-input.md) の 3 と、論点5 で判断の材料として示した物である。形は同じ「方針」の七つの節。
- 基準1: 読む物（三つの指針）と確かめる二つが、導入にある。
- 基準2: 揃う。
- 基準3: 三つとも、端末や標準の団体が長く同じ名前で出している指針である。名前が変わっても「等」と「使う端末の design の指針」が残り、読む物の見当は付く。
- 検査する一文: 見出し「操作の印の形は、使う端末の design の指針で確かめてから描く」。

##### b. 指針の名前を挙げず、「使う端末の design の指針」とだけ書く

- 基準1: 何を読むかを assistant が決める。元の作業でも、指針を読んだのは利用者に問われた後だった。どれを慣習の出どころとみるかが文に無いと、読む前に自分の覚えで足りるとみなしやすい。
- 基準2: a と同じ。
- 基準3: 古くならない。

##### 案ごとの違い

| 比べる基準 | a. 指針の名前を挙げる | b. 名前を挙げない |
| --- | --- | --- |
| 1. 何を読み、何を確かめるかを文だけで決められるか | 決められる | 何を読むかは assistant が決める |
| 2. 他の節の形に揃うか | 揃う | 揃う |
| 3. 古くならないか | 名前が変われば一部が古くなる。「等」が残る | 古くならない |

##### 既にある同じ種類の物と比べた結果

| 足す所 | 比べた既にある物 | 置いた理由 |
| --- | --- | --- |
| 「方針」の八つ目の節 | 同じ「方針」の一つ目〜七つ目の節（見出し、導入の段落、三つの箇条） | 同じ（画面の設計の各段で assistant がしがちな誤りと、正しい判断の問いを持つ所） |

#### 検討記録（論点6・イテレーション0）

##### 論点を立てた経緯

論点5 が決まり、案を作った。
題は「提案3 の文面」から、置く所と問いの中身が分かる今の題へ直した。
示すのはこの回が初めてで、題を直しても答えた人はいない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 3、要件、付録の変更の実行区分。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、画面、設計、skill、方針、操作、端末、design、指針、文面
- 当たった件数: 443 件
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点4「改善2（挙げられた場面を使い道の全てと読まない）をどこに足すか」: 使う（画面の設計の誤りから出た改善の置き場を決めた前例。今回の置き場は論点5 で決めた）
- `.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/task-design-discussion.md` の論点3「`tasklist-design.md` に置く、担当と手段を定石で決める手順と、design へ戻る道」: 関係しない（tasklist の確認の担当と手段の決定）
- `.design-records/2026/202611/20261106-limit-user-checks-to-what-only-users-verify/task-design-discussion.md` の論点1「利用者の確認の task に、何を入れるか」: 関係しない（利用者の確認の task に入れる物の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点5「改善2 の文面」: 使う（画面の設計の誤りから出た改善の文面の前例。確かめた例を一つずつ書き、問いで閉じる形に揃える）
- `.design-records/2026/202611/20261115-replace-english-jargon-in-outcome-sections/task-design-discussion.md` の論点4「outcome-sectionsの見出し・記入欄のlabel・記入guideの小見出しを何へ言い換えるか」: 関係しない（outcome-sections の見出しの言い換えの決定）
- `.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/task-design-discussion.md` の論点4「実行許可の画面の決まりの置き場」: 関係しない（実行許可の画面の決まりの置き場の決定）
- `.design-records/2026/202610/20261027-adopt-escalated-design-process-improvements/discussion.md` の論点1「task-design が依拠する repository context のテスト方針を、root README の検証規約に合わせるか」: 関係しない（context のテスト方針の決定）
- `.design-records/2026/202612/20261206-add-ui-design-skill/task-design-discussion.md` の論点9「文面」: 使う（画面の設計の skill を作った時の文面の決定。方針の節を、見出し、導入の段落、三つの箇条の形にした）
- `.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/task-design-discussion.md` の論点2「design の段に残す文と、その置き場」: 関係しない（design の雛形のテスト方針の節の決定）
- `.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/task-design-discussion.md` の論点1「設計の骨格と、骨格が立つ前提」: 関係しない（tasklist の確認の作業の骨格の決定）

##### 調べたこと

- `plugins/tumeda-dev/skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の節の形は、論点2 の「調べたこと」に書いたとおりである。導入の段落で、確かめることを二つ以上挙げる節は今は無い。a は、二つを導入の三文目に一文で書き、箇条にしない。箇条にすると、三つの箇条（やってしまいがちな行動等）と並んで見分けにくいためである。
- 元の作業で読んだ指針は、[引き渡し入力](../handoff-input.md) の 3 が挙げる三つ（Apple の HIG と UIKit、Google の Material、W3C の WAI-ARIA APG）である。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `application-ui-design-screens` の `SKILL.md` の「方針」 | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/application-ui-design-screens/SKILL.md` |

#### 提案0へのフィードバック（論点6）

**結果:** 答えを受けないまま、依存先の問い直しで示し直す

> 色んなことにokする前に論点2のaが臭すぎるんだけど。守るための形式提案が小学生のような稚拙な提案。特に何を守るかのwhyだけそれっぽく書いて、ラベルであるhowが稚拙すぎる

論点2・4・6・15・16 をまとめて示した往復への返事で、論点6 には答えていない。論点2 への指摘から論点1 を問い直し、提案1 を八つ目の節に含めるかが未決になった。含めれば、この節は操作の印の形だけでなく振る舞いも扱う。論点1 の答えの後に、文面を作り直して示す。

### イテレーション1（論点6）: 八つ目の節の文面を、印とkeyの両方に当てる形で作り直す

#### 提案1（論点6）

##### 困ること

論点5 で、提案3 を `application-ui-design-screens` の `SKILL.md` の「方針」の八つ目の節として足すと決めた。
論点1 で、提案1 も九つ目の節にせず八つ目の節に含め、一つ目の問い（同じ形が別の意味に使われていないか）を、画面の印から key を含む操作の形へ広げ、見出しを印と key の両方を名指す形に改めると決めた。
イテレーション0 の文面は印だけを扱っており、key に当たらない。

元の作業の誤りは、論点1 の決定の理由のとおり二つある。

- 検索欄の右に、部品を閉じる印として × を描いた。× は、検索欄の隣では「入力を消す」を意味する。続く閉じ方の案も、慣習を調べずに作った。
- 検索欄の Enter に「絞った一覧の先頭のタグを付ける」を載せ、代償を「先頭が違うと違うタグが付く」だけにした。Enter は、日本語の変換の確定、スマホで keyboard を閉じる、打った語で探す、の意味を既に持っていた。

##### a. （仮決め）印と key の両方を名指す見出しにし、確かめる二つ、確かめる先、代償に書くことを導入に書く

1. `skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の、七つ目の節（見本への反応から、WHY・WHATへ戻る）の後

   ```diff
    - 正しい判断のための問い: 「この反応は、WHY・WHAT・HOWのどれの不足か」
   +
   +### 操作に使う印とkeyは、使う環境で既に持つ意味と慣習を確かめてから案に出す
   +
   +操作に使う印（閉じる、戻る、入力を消す等）とkey（Enter、Esc等）は、使う人が他のappや文字入力で慣れた意味で読まれ、押される。
   +見本に描く前と案に出す前に、使う環境（段1で揃えた端末と、そこで使う文字入力）で、次の二つを確かめ、出典を添えて示す。
   +同じ印やkeyが、既に別の意味を持っていないか。同じ役目（閉じる等）には、慣習でどの印やkeyが使われ、印はどこに置かれるか。
   +確かめる先は、端末のdesignの指針（AppleのHuman Interface Guidelines、GoogleのMaterial Design）、部品の型（W3CのWAI-ARIA Authoring Practices Guide）、入力の仕様（UI Events、HTML）である。
   +既に別の意味を持つ印やkeyに、押すとdataが変わる操作を載せる時は、見つけた意味ごとに、その意味で押された時に何が起きるかを、案の代償に書く。
   +
   +- やってしまいがちな行動: 思いついた印の形やkeyの操作を、使う環境で既に持つ意味と慣習を調べずに描く・案に出す。正されると、次の案も調べずに作る
   +- それをやると何が起きるか: 印が別の意味に読まれ、keyが別の意図で押され、案を作り直す往復が続く。例えば、タグを選ぶ部品の検索欄の右に、部品を閉じる印として×を描き、利用者に「検索バー隣のバツは入力のクリアに見えるから」と正された。続く閉じ方の案も慣習を調べずに作り、「モーダルを閉じるのに一般的か？デファクトスタンダードか？」と問われた。同じ検索欄のEnterに「絞った一覧の先頭のタグを付ける」を載せた案では、代償を「先頭が違うと違うタグが付く」だけにし、「意図しない誤操作にならないか」と問われた。Enterは、日本語の変換の確定、スマホでkeyboardを閉じる、打った語で探す、の意味を既に持ち、どの意味で押されてもタグが付いた
   +- 正しい判断のための問い: 「この印やkeyは、使う環境で既に何を意味し、同じ役目には慣習で何が使われるか。既に別の意味があるなら、その意味で押された時に起きることを案に書いたか」
    
    ## 起動と入力
   ```

- 根拠: 置き場は論点5 の決定。印と key の両方に当て、見出しを両方を名指す形にするのは論点1 の決定。確かめる先（端末の指針、部品の型、入力の仕様）と、既に意味を持つ形に押すと data が変わる操作を載せる時に代償へ書くことは、論点1 の決定の理由と、判断の材料として示した物である。二つ目の問い（同じ役目の慣習）は論点5 のまま。形（見出し、導入の段落、三つの箇条）は、同じ「方針」の七つの節に揃える。
- 検査する一文: 見出し「操作に使う印とkeyは、使う環境で既に持つ意味と慣習を確かめてから案に出す」。

##### 既にある同じ種類の物と比べた結果

| 足す所 | 比べた既にある物 | 置いた理由 |
| --- | --- | --- |
| 「方針」の八つ目の節 | 同じ「方針」の一つ目〜七つ目の節（見出し、導入の段落、三つの箇条） | 同じ（画面の設計の各段で assistant がしがちな誤りと、正しい判断の問いを持つ所） |

#### 検討記録（論点6・イテレーション1）

##### 作り直した経緯

イテレーション0 は、論点2・4・6・15・16 をまとめて示した往復で答えを得ず、論点1 の問い直しを待った（イテレーション0 のフィードバック）。
論点1 が決まり、文面を印と key の両方に当てる形で作り直した。

イテレーション0 から変えた所:

- 見出し: 「操作の印の形は、使う端末の design の指針で確かめてから描く」を、印と key の両方を名指し、慣習も確かめることが分かる形にした。描くことだけでなく案に出すことも扱うため、末尾を「案に出す」にした。
- 導入: 確かめる先に、部品の型と入力の仕様を足した（key の意味は端末の指針だけでは分からず、UI Events と HTML に書かれている）。既に別の意味を持つ形に data が変わる操作を載せる時に代償へ書く一文を足した。導入が長くなるため、確かめる先を一文に分けた。
- 失敗例: Enter の例を足した。論点2 を取り下げた時に、Enter の例はこの節の失敗例に入れると決めた。
- 問い: key と、代償に書いたかを足した。

イテレーション0 の b（指針の名前を挙げず、「使う端末の design の指針」とだけ書く）は案から外した。論点1 の決定の理由が、防ぎ方の出どころを確かめられる所（端末の指針、部品の型、入力の仕様）にすると述べており、名前を挙げない形はその理由に外れる。名前が変わった時に古くならない点だけが b の良さで、推す案と並べる強い案でない（示す前の自己レビューの表の行7。`iteration.md` の「a/b/cを作るための弱い対抗馬…は作らない」）。

重さを判定し直した。全部小のまま、確かめるだけである。置き場は論点5、当てる範囲と確かめる先は論点1 の決定から導け、形は同じ「方針」の他の節に揃い、例は論点1 の決定の理由から書ける。

この論点の決定で変わる `design.md` の節: 対象と読者の表の 1・3、完成後の内容と構造の 1・3、付録の変更の実行区分。

##### 調べたこと

- `plugins/tumeda-dev/skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の七つの節の見出しと、六つ目・七つ目の節の全文を読み直した。この file は、英字の語と日本語の間に空白を置かない（「markupを書いたら」「dataが」）。文面もそれに揃えた。
- plugin の中で、「方針」の節の数を名指す文（「七つの節」等）を探した。無かった。八つ目の節を足しても、直す文は他に無い。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 | 読んだ回 |
| --- | --- | --- | --- |
| `application-ui-design-screens` の `SKILL.md` の「方針」 | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の七つの節 | 今回と、論点6 イテレーション0 の記録 |

#### 提案1へのフィードバック（論点6）

**結果:** 合意（a）。論点6 提案1・論点15 提案0・論点16 提案0 をまとめて示した往復で、全部への合意として「OK」と答えられた

> OK

### 決定（論点6）

`plugins/tumeda-dev/skills/task-design/application-ui-design-screens/SKILL.md` の「方針」の七つ目の節（見本への反応から、WHY・WHATへ戻る）の後に、提案1 の a の節を、示した文面のまま足す。
見出しは「操作に使う印とkeyは、使う環境で既に持つ意味と慣習を確かめてから案に出す」で、この見出しを `scripts/verification/validate-plugin.mjs` で検査する。

選んだ理由:

- 置き場は論点5 の決定、印と key の両方に当てて見出しで両方を名指すことは論点1 の決定から来る。
- 確かめる先に指針・型・仕様の名前を挙げるのは、論点1 の決定の理由（防ぎ方の出どころを、確かめられる所にする）に沿う。名前を挙げない案（イテレーション0 の b）は、名前が古くならない良さしか無く、示し直す前に外した。
- 失敗例に Enter の例を入れるのは、論点2 を取り下げた時の決定による。

変更集合:

- `application-ui-design-screens/SKILL.md` に節を足す。
- `scripts/verification/validate-plugin.mjs` の画面の設計の検査に、見出しの `requireText` を一行足す。
- `design.md` の対象と読者の表の 1・3、完成後の内容と構造の 1・3、MUST、付録の変更の実行区分を、この決定に合わせる。

判断の材料として示したもの。合意していない: 既にある同じ種類の物と比べた結果の表（「方針」の七つの節と同じ形にした根拠）。

## 論点7: 提案4（撮影で押すと外へ書き込む操作を、visual-inspector が読む所から辿れるようにする）を足すか、どこに足すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及 中: 論点8 の文面の形と、`visual-inspector` が context に求める節が、置き場で変わる。戻しにくさ 中: 雛形に欄を足すと利用先の context に欄が書かれ、後で外す時は利用先の context も直す。確かめる手間 中: 雛形、`visual-inspector` の入力と手順、tasklist の二つの skill の決まりを読み比べる必要がある。他は小。判定した回: イテレーション0）

### イテレーション0（論点7）: 足すか、足すならどこに足すかを比べる

#### 提案0（論点7）

##### 困ること

元の作業で、item にタグを付ける部品の状態（付けている間、付けるのに失敗した時）を撮る計画を立てた。
撮るには、撮影の script でタグを押す。
押すと、利用先のローカルの app は本番と同じ外部の service へ書き込み、本番の data にタグが付く。
tasklist を作る時にこれに気づき、撮影の時は書き込む API を差し替える（Playwright の `page.route` で、決めた応答を返す）と tasklist に書いた。

気づけたのは、その時に app の作りを読んでいたからである。撮影の手順が読む所に書かれていたからではない。

- 利用先では、「ローカルの app も本番と同じ外部の service につながる」ことが、開発環境の文書に書いてある。
- `visual-inspector` が読むのは、context の `## visual-inspector` の `### アプリ接続`（URL と認証）と `### 検査環境`（置き場と実行の command）、共通の「プロジェクト指示」だけである。この事実は、どこからも辿れない。

元の作業の締めくくりで、`doc-enricher` が、context の `## visual-inspector` に「撮影で書き込む操作を押す時は API を差し替え、本番の data を書き換えない」という注意を足す提案をし、利用者は承認した。
しかし `maintenance-plugin-context` は、context を「plugin の skill が求めた情報を差し込む場所」と定めている。雛形の節が求めていない注意は、書けなかった。
利用先は、撮影の script が読み込む共通の file に comment を書いて済ませた。

これが表に出た経緯と、直さない時に続くこと:

- 撮影で書き込む操作を押す件は、この plugin の設計の記録では初めてである。`.design-records/` の全体を探し、撮影と、書き込み・本番・外部を同じ行で述べた記録も、`page.route` を述べた記録も、この作業の他に無かった。
- 確認の中で、作業を破棄しても残る所へ data を作った件は、前に一度あった（20261120-incorporate-escalated-improvements-from-runtime-upgrade の作業。登録の確認が途中で落ち、共用の DB に一部の data が残った）。その時は、作った data を確認の中で消す決まりを `tasklist-executor` の DoD に置いた。書き込まずに撮る決まりは置かなかった。
- 直さないと、次に同じ形の app で書き込む操作を撮る時も、撮影の手順からはこの事実に辿れない。気づけるかは、その時に app の作りを読んでいたかに任される。context に書こうとしても、同じ決まりに止められる。

##### 置くもの（判断の材料。文面と欄の名前は論点8 で決める。合意を求めない）

置き場を判断するために、置く決まりの要点を示す。

- 雛形の `## visual-inspector` に足す欄（仮の名前 `### 押すと外へ書き込む操作`。名前は論点8 で決める）
  - 撮影の script で押すと、作業を破棄しても残る所（本番の data を持つ DB、外部の service）へ書き込む操作と、撮影の時の差し替え方を書く。または、それを書いた repository の文書の path を書く。
  - 書き込む先が、作業と一緒に捨てる所（その作業の検査用の DB 等）だけなら「なし」と書く。
- `visual-inspector` の `SKILL.md`
  - 「repository固有入力」で、求める section にこの欄を加える。欄が得られない時の扱い（親へ不足を返すか、書き込む操作を差し替えて撮るか）は論点8 で決める。
  - 「実行手順」に、操作を押す script を書く前にこの欄を読み、書き込む操作を差し替える工程を足す。差し替えると、付けている間と失敗した時の状態も撮れる。
- 標準ワンショット例（設定画面で表示名を保存し、再読込で残ることを確かめる）は、検査用の app に書き込む例として残す。欄が「なし」の repository では、例のとおり押してよい。

##### 比べる基準

1. 撮影の script で操作を押す時に読まれるか。`visual-inspector` を使う全ての場面（tasklist の画面の確認、設計前調査で今の画面を撮る時、利用者が直接起動する時）で見る。置き場を問う問いから決まる基準（誰がいつ使うか）
2. 置く中身が、置き場の名前と入口の説明が約束する範囲に入るか。置き場を問う問いから決まる基準
3. repository ごとの事実（書き込む先が本番か、差し替え方）を、推測せずに得られるか。書き手が足した基準。`visual-inspector` の `SKILL.md` の「URL、port、認証方法…を推測しない」と、`maintenance-plugin-context` の「context は skill が求めた情報を差し込む場所」から立てた
4. 利用先の手間が増えるか。書き手が足した基準

##### a. （推奨）雛形の `## visual-inspector` に欄を足し、`visual-inspector` の `SKILL.md` でその欄を求め、操作を押す前に読む工程を足す

- 足す所は三つ: 雛形の欄、`SKILL.md` の「repository固有入力」、同じく「実行手順」。どれか一つを外すと、残りは働かない（欄が無ければ求められず、求めても読む工程が無ければ使われない）。
- `visual-inspector` は、撮影のたびにこの欄を求める。欄の無い利用先の context には、`maintenance-plugin-context` が、確かめられる文書（利用先の開発環境の文書等）から欄を書き足す（同 skill の手順の 6「要求されたsectionだけを追記」）。
- 前例: 雛形の `## task-design` の `### 基盤の参考実装` と `### 新しい物と比べる、既にある物の path` は、skill が求める repository の事実を、新しい `###` の欄で受けた（20261227-adopt-escalated-chat-check-hook-and-presentation-fixes の論点22 で決めた）。

##### b. `visual-inspector` の `SKILL.md` の手順だけに足す（雛形に欄を足さない）

- 操作を押す script を書く前に、書き込む先が作業を破棄しても残る所かを確かめ、残るなら差し替える工程を足す。
- 確かめる先が決まっていない。共通の「プロジェクト指示」（`AGENTS.md` 等）にこの事実があるとは限らない。無ければ、撮影のたびに推すか、親に問うことになる。

##### c. `tasklist-design.md` の「UI変更の追加要件」に足す

- 画面の確認の task を書く時に、押す操作の書き込み先と差し替え方を task に書く決まりを足す。元の作業で気づいたのは、この時点だった。
- tasklist の外で撮る時（設計前調査で今の画面を撮る時、利用者が直接起動する時）に届かない。tasklist を作る assistant が、書き込み先をどこから知るかも決まっていない。

##### d. `tasklist-executor` の `SKILL.md` の DoD の、確認のために作った data を消す項目を広げる

- 既にある項目は、確認のために作業を破棄しても残る所へ data を作ったら、確認の中で消すと定める。
- 書き込んだ後に消す決まりであり、書き込まずに撮る決まりではない。消せない書き込み（外へ送る email 等）は防げない。tasklist の外で撮る時にも届かない。

##### e. 足さない（利用先が、撮影の script が読み込む共通の file に注意を書く形で足りるとする）

- 元の作業の利用先は、この形にした。
- 共通の file を持たない利用先には、置き場が無い。共通の file を持っていても、script を書く時にその file の comment を読むとは限らない。
- 「困ること」の、直さない時に続くことが、そのまま続く。

##### 案ごとの違い

| 比べる基準 | a. 雛形の欄と手順 | b. 手順だけ | c. tasklist を作る時 | d. 確認の後に消す | e. 足さない |
| --- | --- | --- | --- | --- | --- |
| 1. 操作を押す時に読まれるか | 全ての場面で | 全ての場面で | tasklist の確認だけ | tasklist の確認だけ。押した後 | 共通の file を開いた時だけ |
| 2. 範囲に入るか | 入る | 入る | 一部。tasklist の外で撮る時が外れる | 一部。消すことだけを扱う | 利用先の file。plugin は変えない |
| 3. repository の事実を推測せずに得られるか | 得られる。欄で受ける | 得られない。確かめる先が無い | 決まっていない | 決まっていない | 利用先の file にあれば |
| 4. 利用先の手間 | 欄を一つ書く | 増えないが、撮影のたびに問われうる | 増えない | 増えない | 共通の file に書く |

##### 既にある同じ種類の物と比べた結果

| 置き場 | 比べた同じ並びの置き場 | 約束する範囲 | 足す中身が入るか |
| --- | --- | --- | --- |
| a. 雛形の `## visual-inspector` | 同じ節の `### アプリ接続`、`### 検査環境`。`## task-design` の `### 基盤の参考実装`、`### 新しい物と比べる、既にある物の path` | `visual-inspector` が撮影に使う、この repository の事実 | 入る。撮影の script を書くのに要る、この repository の事実である。`## task-design` の二つの欄も、skill が求める repository の事実を欄で受けた |
| a. `visual-inspector` の `SKILL.md` の「repository固有入力」と「実行手順」 | 同じ file の「設計の見本を撮る依頼」「禁止事項」「標準ワンショット例」 | 撮影の script を書いて実行する手順と、その入力 | 入る |
| c. `tasklist-design.md` の「UI変更の追加要件」 | 同じ file の「品質check」「実装後feedbackと公開action」 | tasklist に画面の確認の task を置く決まり | 一部だけ。tasklist の外で撮る時が外れる |
| d. `tasklist-executor` の `SKILL.md` の DoD の項目 | 同じ節の他の DoD の項目 | tasklist の確認を通ったと判定する条件 | 一部だけ。書き込みを避けることと、撮影の手順は範囲の外 |

##### a でも残る限界

- 欄の中身を書くのは利用先である。利用先が誤って「なし」と書けば、書き込む操作を本物のまま押す。
- browser から出る要求を差し替える方法では、page を開くだけで server の側が外へ書き込む app は防げない。

#### 検討記録（論点7・イテレーション0）

##### 論点を立てた経緯

[引き渡し入力](../handoff-input.md)の 4 である。引き渡し入力は、置き場の候補を、context の雛形の `visual-inspector` の節に欄を足すことと、`visual-inspector` の手順に工程を足すことの両方としていた。

論点を立てた時の題は「どこに置くか」だった。示す前に「足すか、どこに足すか」へ直した。確認のために作った data を消す決まりが `tasklist-executor` に既にあり、それで足りるかを問う必要があるためである。既にある仕組みを変えるかを問う提案には、直さない案も並べる（`making_and_choosing_options.md` の「補助: 提案は、何が困るかの具体から書く」）。

この論点の決定で変わる design.md の節: 完成後の姿の「文書以外に作るfileの中身」の対象と読者の表と内容と構造、要件、付録の変更の実行区分。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、撮影、書き込、操作、visual-inspector
- 当たった件数: 249 件
- `.design-records/2026/202611/20261106-limit-user-checks-to-what-only-users-verify/task-design-discussion.md` の論点1「利用者の確認の task に、何を入れるか」: 関係しない（利用者に頼む確認の中身の決定で、撮影で押す操作の書き込み先は扱わない）
- `.design-records/2026/202611/20261115-replace-english-jargon-in-outcome-sections/task-design-discussion.md` の論点7「共通の場所に個別を書き込む提案を、再び出さないための指示をどこに書くか」: 関係しない（文書の共通の場所へ個別の事柄を書く誤りの再発防止で、書き込むの意味が違う）
- `.design-records/2026/202611/20261122-defer-plugin-escalation-by-default/task-design-discussion.md` の論点6「論点1〜5 の決定を、skill の文へ書き込む変更」: 関係しない（plugin へ渡す時期の決定を skill の文へ書く変更）
- `.design-records/2026/202611/20261122-handle-user-reviewed-commands-in-auto-mode/task-design-discussion.md` の論点4「論点1〜3 の決定を、skill の文へ書き込む変更」: 関係しない（利用者が確かめる command の決定を skill の文へ書く変更）
- `.design-records/2026/202611/20261121-exempt-infrastructure-work-from-external-action-stops/task-design-discussion.md` の論点1「基盤の変更を停止・確認 task の対象から外す条件を、どこにどう書くか」: 関係しない（作業の外へ残る action を含む phase で止まる task の決定で、撮影の確認で起きる書き込みは扱わない）
- `.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/task-design-discussion.md` の論点3「`tasklist-design.md` に置く、担当と手段を定石で決める手順と、design へ戻る道」: 関係しない（確認の担当と手段を tasklist を作る時に決める手順で、撮影の script の書き方は扱わない）
- `.design-records/2026/202611/20261120-incorporate-escalated-improvements-from-runtime-upgrade/task-design-discussion/task-design-discussion-1-5.md` の論点3「7「確認のために作ったデータは、確認が途中で落ちた時も確認の中で消す」を取り込むか、どこに置くか」: 使う（案 d の元の決定。書き込んだ後に消す決まりは既にあり、書き込まずに撮る決まりは無いと確かめるのに使った）
- `.design-records/2026/202611/20261129-show-infrastructure-and-cost-difference-in-design/task-design-discussion.md` の論点4「既存の section との書き分けと、README の並べ方での位置」: 関係しない（design の雛形の section の書き分けの決定）
- `.design-records/2026/202612/20261223-decide-who-acts-on-approvals-for-forked-executor/task-design-discussion.md` の論点5「利用者の合意が要る command の task を、tasklist にどう書くか」: 関係しない（合意の要る command の task の書き方の決定）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点2「雛形と、このrepository自身のinstanceをどう分けるか」: 使う（雛形と、この repository 自身の context を別の file に分けた決定。雛形に欄を足しても、この repository の context は求められた時に足せばよいと判断するのに使った）

上位 10 件の外で、git の履歴から一件を引いた。雛形の `## task-design` に `### 新しい物と比べる、既にある物の path` を足した変更（20261227-adopt-escalated-chat-check-hook-and-presentation-fixes の論点22）である。skill が求める repository の事実を新しい `###` の欄で受けた前例として、案 a の根拠に使った。

##### 診断: 撮影の手順が読む所に、この事実の置き場があるか

###### 期待との差と調べるもの

期待は、撮影の script で書き込む操作を押す前に、書き込む先が作業を破棄しても残る所かを知り、残るなら差し替えることだった。
実際は、tasklist を作る時に app の作りを読んでいたため気づけた。撮影の手順の側からは辿れなかった。
原因の候補は二つある。一つは、事実の置き場が plugin の手順の中に無い。もう一つは、置き場はあるが読まれなかった。
後者なら、`escalate-plugin-skill-fix` の「起動gate」（読まれなかった決まりに文を足さない）により、文を足す提案にならない。

調べたもの:

- `visual-inspector` の `SKILL.md` の「repository固有入力」「実行手順」「標準ワンショット例」
- 雛形の `## visual-inspector` と `## task-design`
- `maintenance-plugin-context` の `SKILL.md` の、context に書く物の決まりと手順の 6
- `tasklist-design.md` の「UI変更の追加要件」
- `tasklist-executor` の `SKILL.md` の DoD
- 前の作業の決定（上の節）

###### 結果

- `visual-inspector` が context に求めるのは `### アプリ接続` と `### 検査環境` の二つで、どちらの欄の手引きも、書き込む先を書く欄として読めない（`### アプリ接続` は「アプリURL、認証の取得・利用方針だけを記載」）。
- `maintenance-plugin-context` は、context を「pluginのskillが求めた情報（雛形の節が求める事実と、consumerが必要理由を添えて求めた事実）を差し込む場所」と定める。求められていない注意は書けない。元の作業はこの決まりで止まった。
- `tasklist-design.md` の「UI変更の追加要件」と、`tasklist-executor` の DoD には、撮影で書き込む操作を避ける文が無い。DoD には、作った data を後で消す項目だけがある。
- 標準ワンショット例は、表示名を保存して再読込で残ることを確かめる。書き込む操作を押す例であり、検査用の app に書き込むことを前提にしている。

置き場が plugin の手順の中に無いことが原因である。読まれなかった決まりは無いため、「起動gate」には当たらない。

##### 判断: 足すか、どこに足すか

###### 判断対象・必須条件・根拠

判断するのは、提案4 の決まりを足すか、足すならどの file のどこか。
必須条件は、`visual-inspector` を使う全ての場面で、撮影の script で操作を押す前に読まれること。
比べる軸は、比べる基準の 2〜4。
根拠は、上の診断、置き場の範囲の照らし方（`docs/common_standard/content_placement_policy.md`）、前例（論点22 の欄の足し方）。

###### 結果

a を推す。決め手は、必須条件を満たす置き場（`visual-inspector` の `SKILL.md`）が、repository の事実を推測せずに得られるのは、雛形の欄と組む時だけであること。

- b は必須条件を満たすが、確かめる先が無く、撮影のたびに推すか問うことになる。
- c と d は、tasklist の外で撮る時に届かない。d は、書き込んだ後に消す決まりで、消せない書き込みを防げない。
- e は、元の作業で止まった所がそのまま残る。
- 範囲は、確かめた具体例の段（`visual-inspector` の撮影）で止めた。tasklist の他の確認で作業の外へ data を作る件は、既に DoD の項目が扱っている。

###### 案 a を具体例に当てる

- 元の作業（当てはまる）: 欄に「ローカルの app は本番と同じ外部の service に書き込む。タグを付ける API は `page.route` で差し替える」と書かれる。script は差し替えてからタグを押し、付けている間と失敗した時を撮る。本番の data は変わらない。
- 別の例（当てはまる）: 問い合わせの form を送ると、ローカルでも外部の mail の service から本物の email が送られる app。欄に送信の API が書かれ、script は差し替えて送信後の表示を撮る。email は送られない。
- 当てはまらない例: 標準ワンショット例のように、作業と一緒に捨てる検査用の DB を持つ app。欄は「なし」で、script は保存を本物のまま押し、再読込で残ることを確かめる。
- 当てはまらない例: 設計の見本（素の HTML）を撮る依頼。app を起動せず、押して書き込む先が無い。工程は働かない。

###### この論点に入れないもの

この repository 自身の context に新しい欄を足すかは、置き場の答えを変えないため、この論点に入れない。論点8 で、文面と一緒に問う。

設計の時の `skill-update-review` は、`visual-inspector` と雛形にも当て、切り出しの候補は無かった（[記録](../skill-update-review.md)）。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| a. 雛形の `## visual-inspector` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` |
| a・b. `visual-inspector` の `SKILL.md` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/visual-inspector/SKILL.md` |
| c. `tasklist-design.md` の「UI変更の追加要件」 | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md` |
| d. `tasklist-executor` の `SKILL.md` の DoD | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md` |
| `### 押すと外へ書き込む操作` | 新しい名前（どの種類の物でも） | — |
| `page.route` | repository の外の名前 | — |

#### 提案0へのフィードバック（論点7）

**結果:** 推す案 a に合意

> OK

### 決定（論点7）

提案4 の決まりを足す。足す所は次の三つで、一組として足す。

- context の雛形（`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`）の `## visual-inspector` に、新しい `###` の欄を一つ足す。
- `visual-inspector` の `SKILL.md` の「repository固有入力」で、求める section にその欄を加える。
- 同じ `SKILL.md` の「実行手順」に、操作を押す script を書く前にその欄を読み、作業を破棄しても残る所へ書き込む操作を差し替える工程を足す。

`tasklist-design.md` と、`tasklist-executor` の `SKILL.md` の DoD は変えない。

選択理由:

- `visual-inspector` を使う全ての場面（tasklist の画面の確認、設計前調査で今の画面を撮る時、利用者が直接起動する時）で、撮影の script で操作を押す前に読まれるのは、`visual-inspector` の `SKILL.md` である。
- `visual-inspector` は repository ごとの事実を推測しない。書き込む先が本番かという事実を推測せずに得られるのは、雛形の欄で受ける時だけである。`maintenance-plugin-context` は context を skill が求めた情報の差し込み場所と定めており、雛形の欄が求めれば、利用先は context に書ける。
- 雛形の `## task-design` の `### 基盤の参考実装` と `### 新しい物と比べる、既にある物の path` が、skill が求める repository の事実を新しい `###` の欄で受けた前例である（20261227-adopt-escalated-chat-check-hook-and-presentation-fixes の論点22）。
- 手順だけに足す案は、書き込む先を確かめる場所が無い。tasklist を作る時に足す案と、確認の後に消す項目を広げる案は、tasklist の外で撮る時に届かない。後者は消せない書き込みも防げない。足さない案では、元の作業で止まった所がそのまま残る。
- 範囲は、確かめた具体例の段（`visual-inspector` の撮影）で止める。tasklist の他の確認で作業の外へ data を作る件は、`tasklist-executor` の DoD の既にある項目が扱う。

受け入れた限界:

- 欄の中身を書くのは利用先である。利用先が誤って「なし」と書けば、書き込む操作を本物のまま押す。
- browser から出る要求を差し替える方法では、page を開くだけで server の側が外へ書き込む app は防げない。

提案0 の「置くもの」（欄に書く中身、仮の欄の名前 `### 押すと外へ書き込む操作`、欄が得られない時の扱いの候補、差し替えると付けている間と失敗した時も撮れること、標準ワンショット例を検査用の app に書き込む例として残すこと）は、置き場を判断するための材料として示したもので、合意していない。欄の名前と文面、欄が得られない時の扱い、標準ワンショット例への注記、この repository 自身の context に欄を足すかは、論点8 で決める。

## 論点8: 提案4 の、context の雛形に足す欄の名前と、雛形と `visual-inspector` の `SKILL.md` に足す文面

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（戻しにくさ 中: 欄の名前は利用先の context に見出しとして書かれ、後で変えると、雛形、`visual-inspector` の `SKILL.md`、各利用先の context を直すことになる。他は小。判定した回: イテレーション0）

**依存先:** 論点7（2026-12-29 に決定。雛形の `## visual-inspector` に欄を一つ足し、`visual-inspector` の `SKILL.md` の「repository固有入力」でその欄を求め、「実行手順」に、操作を押す前に欄を読んで差し替える工程を足す）

### イテレーション0（論点8）: 欄の名前と、三か所に足す文を決める

#### 提案0（論点8）

##### 困ること

元の作業で、item にタグを付ける部品の状態（付けている間、失敗した時）を撮るために、撮影の script でタグを押す計画を立てた。その repository では、手元で動かす app が本番と同じ外部 service に書き込むため、押すと本番の data にタグが付く。気づけたのは、tasklist を作る時にたまたま app の作りを読んでいたからで、`visual-inspector` が context から読む欄（`### アプリ接続`、`### 検査環境`）からは辿れなかった。

論点7 で、雛形に欄を一つ足し、`visual-inspector` がその欄を求めて、操作を押す前に読むと決めた。この論点では、欄の名前と、三か所に足す文を決める。

##### 比べる基準

1. 初見で、欄の名前だけから中身を受け取れるか（名前を問う問いから決まる基準。`docs/development_standards/naming/core.md` の「初見でも自明にわかる名前にする」）
2. 同じ並びの名前と、plugin が同じ物に使っている語に揃うか（名前を問う問いから決まる基準。`naming/core.md` の「名前を単独で評価しない」）
3. 欄の手引きが、repository の決まりそのものでなく、事実と、事実を書いた repository の文書の path を求めるか（雛形の手引きを問う問いから決まる基準。前の作業で利用者が述べた「contextはプラグインとのコミュニケーション場所。contextが求めた情報の差し込み場所であり、リポジトリ固有のローカルルールを差し込む場所じゃない。それはリポジトリ内で配置して読ませるもの」と、その後の決定 20261213 の論点8）
4. 撮影の script を書く assistant が、欄と手順だけから、どの操作をどう差し替えて押すかを決められるか（文面を問う問いから決まる基準。読み手がそのまま実行できるか）

##### a. （推奨）欄の名前を `作業の外へ残る書き込み`、`SKILL.md` で読む値の名前を `persistentWrites` にする

三か所に足す文:

````diff
 # 雛形 skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md

 ### 検査環境

 <!-- script/screenshot/resultの作業directoryと命名規則を必ず記載。browser設定、helper、依存install手順、実行command、result templateは存在する時だけ記載 -->
+
+### 作業の外へ残る書き込み
+
+<!-- 撮影で押すと、作業を破棄しても残る所（本番の data を持つ DB、外部 service 等）へ書き込む操作と、その操作が app から出す要求（API の path 等）を記載。
+     その事実を書いた repository の文書があれば、その path も記載。書き込む先が検査用の DB だけなら「なし」と記載 -->
````

````diff
 # skills/task-design/visual-inspector/SKILL.md の「repository固有入力」

-実行前に`maintenance-plugin-context`へconsumer=`visual-inspector`、必要理由、必要section=`visual-inspector / アプリ接続`と`visual-inspector / 検査環境`、確認元候補を渡す。返された範囲だけを使う。
+実行前に`maintenance-plugin-context`へconsumer=`visual-inspector`、必要理由、必要section=`visual-inspector / アプリ接続`、`visual-inspector / 検査環境`、`visual-inspector / 作業の外へ残る書き込み`、確認元候補を渡す。返された範囲だけを使う。

 - `アプリ接続`: `appUrl`と`authentication`
 - `検査環境`: `artifactRoot`、必要時だけ`browserHelper`、`setupCommand`、`runCommand`、`resultTemplate`
+- `作業の外へ残る書き込み`: `persistentWrites`（撮影で押すと、作業を破棄しても残る所へ書き込む操作と、その操作が出す要求。無ければ「なし」）
````

````diff
 # 同じ SKILL.md の「実行手順」

 2. `artifactRoot`の配下に確認単位directoryを作る。（略）
+3. 操作を押す script を書く前に、押す操作が`persistentWrites`に入っていないかを確かめる。入っていれば、その操作が出す要求を script の中で差し替え（Playwright なら`page.route`で応答を返す）、差し替えてから押す。差し替えずに押さない
-3. `browserHelper`が返された時はそれを使う。（略）
+4. `browserHelper`が返された時はそれを使う。（略）
 （4〜8 を 5〜9 に繰り下げる。「設計の見本を撮る依頼」の「実行手順の2〜8は上と同じである」は、「実行手順の2と4〜9は上と同じである」に直す。見本は素の HTML で、押しても書き込まないため、3 は要らない）
````

あわせて、同じ `SKILL.md` の「標準ワンショット例」の「contextから受け取る値」に、`persistentWrites`の一行を足す。例の中での読ませ方は論点14 で決める。

検査する一文: 雛形の `### 作業の外へ残る書き込み` と、`SKILL.md` の「差し替えてから押す。差し替えずに押さない」。

- 基準1: 「作業の外へ残る」は、作業を破棄しても残ることを言う。手元の検査用の DB への書き込みは入らないと読める。
- 基準2: 同じ雛形の `## task-design` の `### 作業の外へ残るactionの差し込み` と、task-design の「作業の外へ残る変化の引き継ぎ」が、作業を破棄しても残る変化をこの語で指している。同じ物を指すため揃える。同じ並びの `### アプリ接続`、`### 検査環境` と同じく、名詞で終わる。値の名前は、同じ節の `appUrl`、`artifactRoot` と同じく英語の camelCase にする。
- 基準3: 欄が求めるのは、どの操作が残る所へ書き込むかという事実と、その事実を書いた文書の path である。差し替え方（Playwright の `page.route`）はどの repository でも同じ手段のため、欄に書かせず、`SKILL.md` の手順が持つ。
- 基準4: 手順の 3 が、押す前に欄と照らし、差し替えてから押すことを求める。欄に要求（API の path 等）まで書かれるため、どの要求を差し替えるかが決まる。

##### b. 欄の名前を `押すと外へ書き込む操作`、値の名前を `externalWrites` にする（論点7 で示した仮の名前）

三か所の文は a と同じで、名前だけを替える。

- 基準1: 「外」が、app の外か、作業の外かで割れる。手元で動かす DB の container への書き込みも、app の外への書き込みと読める。
- 基準2: plugin の既にある語と揃わない。
- 基準3・4: a と同じ。

##### c. a の名前で、欄に差し替え方も書かせる（論点7 で示した材料の形）

雛形の手引きを「…へ書き込む操作と、撮影の時の差し替え方（例: Playwright の `page.route` で応答を返す）を記載」にし、`SKILL.md` の手順の 3 は「欄に書かれた差し替え方で差し替える」にする。

- 基準1・2: a と同じ。
- 基準3: 差し替え方はどの repository でも同じ手段で、各利用先の context に同じ文が写される。repository に固有の差し替え方（検査用の接続先へ向ける設定等）がある時は、a でもその文書の path から読める。
- 基準4: a と同じ。

##### 案ごとの違い

| 比べる基準 | a. `作業の外へ残る書き込み` | b. `押すと外へ書き込む操作` | c. a の名前で差し替え方も欄に書く |
| --- | --- | --- | --- |
| 1. 名前だけで中身を受け取れるか | 受け取れる（作業を破棄しても残る書き込み） | 「外」が割れる | a と同じ |
| 2. 並びと既にある語に揃うか | 揃う（`### 作業の外へ残るactionの差し込み`） | 揃わない | a と同じ |
| 3. 手引きが事実と文書の path を求めるか | 求める | a と同じ | 差し替え方（手段）も求め、各 context に同じ文が写る |
| 4. 欄と手順だけで差し替えて押せるか | 押せる | a と同じ | a と同じ |

##### 既にある同じ種類の物と比べた結果

| 新しい物・足す所 | 比べた既にある物 | 名前 | 置いた理由 |
| --- | --- | --- | --- |
| `### 作業の外へ残る書き込み` | 同じ節の `### アプリ接続`、`### 検査環境`。雛形の `## task-design` の `### 作業の外へ残るactionの差し込み` | 同じ（名詞で終わる。同じ物を同じ語で指す） | 同じ（skill が求める repository の事実を、skill の節の欄で受ける） |
| `persistentWrites` | 同じ節の `appUrl`、`authentication`、`artifactRoot` | 同じ（英語の camelCase） | 同じ（`SKILL.md` が欄から読む値の名前） |
| `visual-inspector` の「repository固有入力」の一行 | 同じ所の `アプリ接続`、`検査環境` の行 | — | 同じ（求める section と読む値を並べる所） |
| `visual-inspector` の「実行手順」の 3 | 同じ所の 1（依存の install）、4（browser の helper） | — | 同じ（script を作って走らせる前の準備の段） |

##### a でも残る限界

- 欄の中身を書くのは利用先であり、誤って「なし」と書けば、書き込む操作を本物のまま押す。
- browser から出る要求を差し替える方法では、page を開くだけで server の側が外へ書き込む app は防げない。

#### 検討記録（論点8・イテレーション0）

##### 論点を立てた経緯

論点7 の依存先の書き込みは、この論点で決める物として、欄の名前と文面、欄が得られない時の扱い、標準ワンショット例への注記、この repository 自身の context に欄を足すか、の四つを挙げていた。`facilitate-discussion` の `SKILL.md` の「decisionの境界を判定する」に従い、一つを外しても残りの答えが成り立つかを当てた。四つとも成り立つため、欄が得られない時の扱いを論点13、例への注記を論点14、この repository の context を論点15 に分け、この論点の題を「欄の名前と、三か所に足す文面」に直した。示すのはこの回が初めてで、題を直しても答えた人はいない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「文書以外に作るfileの中身」の 4、要件、付録の変更の実行区分。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、context、雛形、名前、visual-inspector、SKILL.md、文面
- 当たった件数: 386 件
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点2「雛形と、このrepository自身のinstanceをどう分けるか」: 使う（配る雛形と、この repository の context を別の file にした決定。欄は雛形に足し、この repository の context に写すかは論点15 で扱う）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点4「汎用にした雛形に何を残すか」: 使う（配る雛形には、見出しと記入の手引きの HTML comment だけを置くとした決定。足す欄も見出しと手引きだけにする）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-1-5.md` の論点3「雛形を `maintenance-plugin-context` のdirectoryへ移すか」: 関係しない（雛形を置く directory の決定）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点8「context の雛形の節の説明が、repository の決まりそのものを書くよう誘っていないか（引き渡し入力の 9 から出た確かめ）」: 使う（雛形の手引きは、決まりそのものでなく、事実と、事実を書いた repository の文書の path を求める形にした決定。基準3 の出どころ）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 関係しない（比べ方のカタログの中身の決定）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点7「repository の context は plugin が求めた情報の差し込み場所であり、repository の決まりを置く場所ではないことを、どこにどう書くか（引き渡し入力の 9）」: 使う（context は、plugin の skill が求めた事実を差し込む場所とした決定。欄を雛形で求める理由）
- `.design-records/2026/202611/20261122-reorganize-shared-skill-references/task-design-discussion.md` の論点6「model の対応表（`runtime-model-profiles.md`）の行き先」: 関係しない（model の対応表の置き場の決定）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-6-10.md` の論点9「task-designのStep 1に足す、雛形が読めない時に止まる文面と位置」: 関係しない（task-design が雛形を読めない時に止まる文の決定で、context の欄ではない）
- `.design-records/2026/202612/20261220-adopt-escalated-naming-table-and-test-fixes/task-design-discussion.md` の論点4「`AGENTS.md` の見本で、context が持つものをどう書くか（引き渡し入力の 4）」: 関係しない（`AGENTS.md` の見本の書き方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点5「改善2 の文面」: 関係しない（画面の設計の場面の改善の文面の決定で、context の欄ではない）

##### 調べたこと

- 雛形の `## visual-inspector` は、`### アプリ接続` と `### 検査環境` の二つの欄で、どちらも見出しと記入の手引き（HTML の comment）だけを持つ。手引きは「…を記載」で終わる短い文である。
- `visual-inspector` の `SKILL.md` の「repository固有入力」は、求める section と、section ごとに読む値の名前（`appUrl` 等の camelCase）を並べる。「実行手順」は 1〜8 で、2 で確認単位の directory を作り、3 で script を作る。「設計の見本を撮る依頼」は「実行手順の2〜8は上と同じである」と参照している。
- 雛形の `## task-design` に `### 作業の外へ残るactionの差し込み` がある。task-design の `SKILL.md` の Step 4「作業の外へ残る変化の引き継ぎ」は、作業を破棄しても残る変化（DB migration の適用、外部 service の設定の変更、本番の data の移行）をこの語で指す。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `作業の外へ残る書き込み` | 新しい名前（どの種類の物でも） | — |
| `persistentWrites` | 新しい名前（どの種類の物でも） | — |
| context の雛形の `## visual-inspector` | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` |
| `visual-inspector` の `SKILL.md` の「repository固有入力」「実行手順」「標準ワンショット例」 | 既にある置き場（使い方を変える） | `plugins/tumeda-dev/skills/task-design/visual-inspector/SKILL.md` |
| `押すと外へ書き込む操作` | 採らなかった案の名前 | — |
| `externalWrites` | 採らなかった案の名前 | — |
| `page.route` | repository の外の名前 | — |

#### 提案0へのフィードバック（論点8）

**結果:** 推す案 a に合意

> ok

論点8・論点13・論点14 をまとめて示した往復への返事。この往復では hook に二度止められ、議論の記録を直して示し直した。案・比べる基準・仮決めの中身は変えず、論点13 の仮決めの根拠の一文の言い方だけを直した（「fork で動く子」「親へ返す」を「呼んだ担当と別の会話で動き」「呼んだ担当へ返す」に）。

### 決定（論点8）

context の雛形に足す欄の名前を `作業の外へ残る書き込み`、`visual-inspector` の `SKILL.md` でその欄から読む値の名前を `persistentWrites` にする。次の所に、次の文を足す。

- 雛形 `skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` の `## visual-inspector` の `### 検査環境` の後に、`### 作業の外へ残る書き込み` と、次の記入の手引き（HTML の comment）を足す。
  > 撮影で押すと、作業を破棄しても残る所（本番の data を持つ DB、外部 service 等）へ書き込む操作と、その操作が app から出す要求（API の path 等）を記載。その事実を書いた repository の文書があれば、その path も記載。書き込む先が検査用の DB だけなら「なし」と記載
- `skills/task-design/visual-inspector/SKILL.md` の「repository固有入力」
  - 求める section に `visual-inspector / 作業の外へ残る書き込み` を足す。
  - 値の一覧に「`作業の外へ残る書き込み`: `persistentWrites`（撮影で押すと、作業を破棄しても残る所へ書き込む操作と、その操作が出す要求。無ければ「なし」）」を足す。
- 同じ `SKILL.md` の「実行手順」に次の 3 を足し、今の 3〜8 を 4〜9 へ繰り下げる。
  > 3. 操作を押す script を書く前に、押す操作が`persistentWrites`に入っていないかを確かめる。入っていれば、その操作が出す要求を script の中で差し替え（Playwright なら`page.route`で応答を返す）、差し替えてから押す。差し替えずに押さない
  - 「設計の見本を撮る依頼」の「実行手順の2〜8は上と同じである」を、「実行手順の2と4〜9は上と同じである」に直す。見本は素の HTML で、押しても書き込まないため、3 は要らない。
  - 「標準ワンショット例」の「contextから受け取る値」に、`persistentWrites` の一行を足す。
- `scripts/verification/validate-plugin.mjs` で、雛形の `### 作業の外へ残る書き込み` と、`SKILL.md` の「差し替えてから押す。差し替えずに押さない」を検査する。

選択理由:

- 「作業の外へ残る」は、同じ雛形の `### 作業の外へ残るactionの差し込み` と、task-design の「作業の外へ残る変化の引き継ぎ」が、作業を破棄しても残る変化を指す語である。同じ物を同じ語で指し、手元の検査用の DB への書き込みは入らないと読める。値の名前は、同じ節の `appUrl`、`artifactRoot` と同じ英語の camelCase にする。
- 欄が求めるのは、どの操作が残る所へ書き込むかという事実と、その事実を書いた repository の文書の path だけである。差し替え方はどの repository でも同じ手段のため、`SKILL.md` の手順が持つ。雛形の手引きは事実と文書の path を求め、決まりそのものを書かせないとした決定（20261213-adopt-escalated-design-discussion-improvements の論点8）に揃う。
- 欄に要求（API の path 等）まで書かれるため、手順の 3 で、どの要求を差し替えるかが決まる。
- 採らなかった案: 欄の名前を `押すと外へ書き込む操作` にする（「外」が app の外か作業の外かで割れ、既にある語と揃わない）。欄に差し替え方も書かせる（どの repository でも同じ文が、各利用先の context に写る）。

受け入れた限界:

- 欄の中身を書くのは利用先であり、誤って「なし」と書けば、書き込む操作を本物のまま押す。
- browser から出る要求を差し替える方法では、page を開くだけで server の側が外へ書き込む app は防げない。

この repository 自身の context に欄を足すかは、論点15 で決める。

## 論点9: 配布 version の上げ方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全て小。`plugin-version.md` の区分と、前の作業の決定から導ける。判定した回: イテレーション0）

**依存先:** 論点1・論点3・論点5・論点7（四つとも決定。新しい skill や parameter のように、利用者が新たに呼べるものが増えるかで、`plugin-version.md` の MINOR と PATCH が分かれる）

### イテレーション0（論点9）: 上げる桁と版を決める

#### 提案0（論点9）

##### 困ること

この作業を `main` へ取り込む時に、配布 version を上げる。
今の `main` は `10.6.0` で、手元の二つの宣言は、branch の直しをこの machine で使うための `10.6.1-beta.6` になっている（commit していない）。
この作業の変更が、`plugin-version.md` の区分（MAJOR・MINOR・PATCH）のどれに当たるかが決まっていない。

##### 比べる基準

1. `plugin-version.md` の区分に当たるか（規範から決まる基準。破壊的変更は MAJOR、consumer が新たに呼べるものが増えたら MINOR、既存 skill の内容修正と docs の追加・変更は PATCH）
2. 前の作業の決め方と揃うか（前例から決まる基準。利用側が新しく使える物が増えた作業は MINOR（10.5.0、10.6.0）、利用先が呼んでいた skill が無くなった作業は MAJOR（10.0.0））

##### この作業の変更を区分に当てた結果

| 変更 | 当たる区分 | 理由 |
| --- | --- | --- |
| facilitate-discussion の入力に、使う側が渡す「提案を書く前に読む物」と「提案を示す前に当てる物」を足し、check が後者を `apply_before_presenting` に出す（論点36・論点44） | MINOR | 使う側（task-design）が新しく渡せる物と、check から新しく受け取れる物が増えた |
| context の雛形に `### 作業の外へ残る書き込み` を足し、visual-inspector が操作のある依頼でこの欄を求める（論点8・論点13） | MINOR（MAJOR かは下で見る） | 利用先が書ける欄が増えた |
| hook `validate-topic-presentation` を消した（論点20） | MAJOR に当たらない（下で見る） | 利用先は hook を呼んでおらず、hook が読む成果物も無い |
| 方針の節、思考の標準、docs、内部指示の file を足し・直した（論点4・論点6・論点21〜24・論点31〜36・論点39・論点41・論点45 等） | PATCH | 既存 skill の内容修正と、docs の追加・変更 |

MAJOR に当たるかを、二つの変更で見た。

- visual-inspector: 欄を持たない今の利用先の context では、操作のある撮影が、`maintenance-plugin-context` が確かめられる事実から欄を書き足すまで `blocked` になる（論点13 の限界）。呼び方は変わらず、欄は、`maintenance-plugin-context` が依頼された section を書き足す既にある流れで埋まる。以前の版の成果物（context、設計の記録）を、見出し・label・path で読めなくする変更でもない。
- hook: 消しても、利用先の呼び方も、以前の版の成果物の読み方も変わらない。

##### a. （仮決め）MINOR を上げ、`10.6.0` から `10.7.0` にする

- 上げる所: `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の `tumeda-dev` の `version`、`scripts/verification/validate-plugin.mjs` の `expectedRelease`。手元の `-beta.6` の二つの宣言も `10.7.0` にする。
- 上げる時: 残りの論点の直しを全て入れた後、`main` へ取り込む前。取り込む時に `main` の版が `10.6.0` から進んでいたら、その版の MINOR を上げる。
- `breaking_changes/` の記録は作らない。以前の版の成果物を、見出し・label の名前や置き場の path で読めなくする変更を含まない。
- 根拠: 基準1 で MINOR（使う側が新しく渡せる物と受け取れる物が増えた）。基準2 で、10.5.0（command の引数と export する関数が増えた）、10.6.0（hook と script が増えた）と同じ形。
- 代償: visual-inspector を操作のある撮影に使う利用先は、版の番号からは、欄が要るようになったことが分からない。

##### b. MAJOR を上げ、`10.6.0` から `11.0.0` にする

- 根拠: 欄を持たない今の利用先で、10.6.0 では動いた操作のある撮影が、欄が書かれるまで `blocked` になる。呼ぶ側から見て、前と同じ呼び方が通らないことがある。
- 基準1: 破壊的変更を、同じ呼び方が通らなくなることまで広く取れば当たる。`plugin-version.md` が MAJOR の例に挙げるのは、以前の版の成果物を読めなくなる変更で、この変更はそれに当たらない。
- 基準2: 10.0.0 は、利用先が呼んでいた skill が無くなった変更で、呼び方が無くならない今回と形が違う。

##### 案ごとの違い

| 比べる基準 | a. 10.7.0 | b. 11.0.0 |
| --- | --- | --- |
| 1. 規約の区分 | MINOR に当たる | 破壊的変更を広く取れば当たる |
| 2. 前例との揃い | 10.5.0・10.6.0 と同じ形 | 10.0.0 と形が違う |

#### 検討記録（論点9・イテレーション0）

##### 論点を立てた経緯

提案1・3・5・7 の置き場が決まると、新しく呼べる物が増えるかが決まるため、依存先待ちにしていた。
四つとも決まり、子の論点を含めて、この作業で plugin に足す・直す物が出揃った。残る論点17 は、この repository の context の記録で、配布する plugin を変えない。

この論点の決定で変わる `design.md` の節: 完成後の姿の「版」、MUST、付録の変更の実行区分（分類保留の版の行）。

##### 過去の作業の決定（script で探した結果）

- 探した語: 配布、version、上げ方
- 当たった件数: 69 件
- `.design-records/2026/202611/20261122-redefine-steering-role-and-naming/task-design-discussion/task-design-discussion-21-25.md` の論点22「配布versionの上げ方」: 使う（利用先が呼んでいた skill が無くなり、記録の置き場が変わった作業を MAJOR にした前例。今回は呼び方が無くならない）
- `.design-records/2026/202611/20261125-sync-documentation-standards-upstream-growth/task-design-discussion.md` の論点8「配布 version の上げ方」: 使う（docs の追加・変更だけの作業を PATCH にし、新しい file の追加を MINOR の根拠にしなかった前例）
- `.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/task-design-discussion/task-design-discussion-11-15.md` の論点13「配布versionの上げ方」: 使う（利用者が呼べる skill が増えた作業を MINOR にした前例）
- `.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/task-design-discussion.md` の論点7「配布 version の上げ方」: 使う（呼べる物が増えない作業を PATCH にした前例）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点16「配布 version の上げ方」: 使う（利用側が新しく使える物（hook、script）が増えた作業を MINOR にした前例）
- `.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点16「配布 version の上げ方」: 使う（利用側が呼ぶ command の引数と export する関数が増えた作業を MINOR にした前例）
- `.design-records/2026/202611/20261120-incorporate-escalated-improvements-from-runtime-upgrade/task-design-discussion/task-design-discussion-11-15.md` の論点13「2「version の上げ方全般」を取り込むか、どこに置くか」: 使わない（runtime・framework・library の版の上げ方で、配布 version の区分ではない）
- `.design-records/2026/202612/20261213-adopt-escalated-general-technical-knowledge/task-design-discussion.md` の論点4「配布 version の上げ方」: 使う（docs の追加・変更だけの作業を PATCH にした前例）
- `.design-records/2026/202611/20261129-show-infrastructure-and-cost-difference-in-design/task-design-discussion.md` の論点7「配布 version の区分」: 使う（呼べる物が増えない作業を PATCH にした前例）
- `.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/task-design-discussion.md` の論点9「配布 version をどう上げるか」: 使う（既存の docs・skill・雛形の説明の変更だけの作業を PATCH にした前例）

##### 調べたこと

- `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md` の全文。
- `main` の版の宣言は `10.6.0`（`git show main:plugins/tumeda-dev/.claude-plugin/plugin.json`）。手元の二つの宣言は `10.6.1-beta.6`、`validate-plugin.mjs` の `expectedRelease` は `10.6.0`。
- 過去の MAJOR の上げ: 10.0.0 は、steering を解いて作業の入口を task-design にし、記録を `.design-records/` へ移した作業。9.0.0 は、task-design のテンプレートの表現を言い換えた作業（以前の版の成果物の見出しを読めなくなる）。
- この branch の `main` からの差分（`git diff --stat main -- plugins scripts`）の 36 file から、上の表の変更を拾った。新しい skill は無い。script の変更は `inspect-discussion.mjs` の check の出力（`apply_before_presenting`）だけである。

##### 案に出る名前と、比べた既にある物

推す案が新しく名付ける物と、使い方を変える既にある物は無い。

#### 提案0へのフィードバック（論点9）

**結果:** 合意（a）。論点9 提案0・論点17 提案0 をまとめて示した往復で、全部への合意として「ok」と答えられた

> ok。

- 返事の続き（chat に出る「比べる基準」を止めたい）は、この論点の答えでなく、新しい論点46 で扱う。

### 決定（論点9）

配布 version は MINOR を上げ、`10.6.0` を `10.7.0` にする。

- 上げる所: 版の宣言の四か所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の `version`）と、`scripts/verification/validate-plugin.mjs` の `expectedRelease`。手元の `-beta.6` も `10.7.0` にする。
- 上げる時: 残りの論点の直しを全て入れ終え、`main` へ取り込む前。その時に `main` の版が進んでいたら、その版の MINOR を上げる。
- 以前の版の成果物を読めなくする変更は無いため、`breaking_changes/` の記録は作らない。

選んだ理由: 使う側が新しく渡せる物（facilitate-discussion の「提案を書く前に読む物」「提案を示す前に当てる物」）と、context の雛形の欄・`visual-inspector` がその欄を求める変更は、MINOR に当たる。hook を消した変更は、利用先が hook を呼んでおらず、hook が読む成果物も無いため、MAJOR に当たらない。前例の 10.5.0（command の引数が増えた）、10.6.0（hook と script が増えた）と同じ形である。

受け入れた代償: 版の番号からは、`visual-inspector` の欄が要るようになったことが利用先に分からない。

採らなかった案と理由: MAJOR を上げて `11.0.0` にする案。規約（`plugin-version.md`）が MAJOR の例に挙げるのは、以前の版の成果物を読めなくなる変更だけで、今回は呼び方も無くならない。

変更集合:

- `design.md` の「版」を決定の内容にし、付録の分類保留の版の行を「設計中に反映する、他の判断を待っている変更」へ移す（残りの論点の直しを入れ終えるのを待つ）。


## 論点10: 提案5（会話の要約をまたいだ往復で、要約の前に開いた file を開いていないと hook が止める）を、この作業で直すか

**ステータス:** 決定

**種別:** 修正要求

**重さ:** まとめて考える（利用者の前提への依存 中: 作業の範囲の決まり `work_scope.md` の二段目は、目的の外の不備を既定で今の作業で拾い、plugin への改善の決まり `escalate-plugin-skill-fix` は、既定で作業の後に回す。どちらに寄せるかは、利用者がこの作業をどこまで広げたいかによる。他は小。判定した回: イテレーション0）

### イテレーション0（論点10）: この作業で拾うか、作業の後に回すかを比べる

#### 提案0（論点10）

##### 困ること

- 論点3 の提案0 を示した応答で、hook が「表の比べた物（三つの file）を、この往復で開いていない」と止めた。
- 実際は、利用者の「OK」（2026-12-29 00:24）の後、00:27 に三つとも開いて比べ、議論の記録を書いていた。00:30 に会話が要約された。hook は session の記録を要約の境目までしか遡って読まないため、境目より前に開いたことが見えなかった。書き手は、読み終えて比べ終えた三つを開き直し、答え直した。
- 加えて、hook の説明の file `validate-topic-presentation.md` の「止められた時の直し方」の 1 は、止められるたびに「外れた項目の決まりを開いて読み直す」を求める。最後の要約の後に読んだ決まりでも読み直すことになる。今回も、少し前に全文を読んだ比べ方の決まり `comparison_with_existing.md` を読み直した。
- 利用者は「いちいちスクリプトが止めるのうっとおしいな。読み終わってる時で背景わかってる時に読み直せ、は自明だからいらないんだよな」と述べた。
- 直さないと: 案を作るのに読む量が多い論点ほど、往復の途中で要約されやすく、同じ止め方が続く。

##### 置くもの（判断の材料。直し方は論点11 で決める。合意を求めない）

- 「その往復で開いたか」は、要約の境目より前でも、往復の始まり（利用者の発言）まで遡って数える。
- 「止められた時の直し方」の 1 は、最後の要約の後に読んでいない決まりだけを読み直す、にする。
- 「最後の要約の後に標準を開いたか」は残すつもりである。要約で落ちた思考の標準を読まずに案を作ったことが、論点3 で見た元の誤りの原因であり、10.6.0 の hook はそれを直したためである。利用者の言う「読み終わってる時で背景わかってる時」は、要約の後には当たらないと読んだ。

##### 比べる基準

1. この作業の review・revert・本番適用の単位が崩れるか（問いの種類から決まる基準。`docs/development_standards/development_flow/work_scope.md` の二段目）
2. 直した hook がいつから効くか（利用者の「いちいちスクリプトが止めるのうっとおしいな」から）
3. この作業の残りの往復が増えるか（書き手が足した基準）

##### a. （推奨）この作業で拾い、4 件と同じ PR・同じ版で配る

- 基準1: 崩れない。直すのは hook の script の記録を読む範囲と、説明の file の一文で、小さい。commit を分ければ単体で revert でき、4 件の本番適用も遅れない（同じ版で配る）。
- 基準2: この作業を `main` へ取り込み、plugin を更新した後から効く。この作業の残りの論点を示す間は、今の hook のまま。
- 基準3: 直し方の論点（論点11）が一つ増える。

##### b. 控えを置き、この作業の後に別の作業で直す（`escalate-plugin-skill-fix` の既定）

- 基準1: この作業の範囲は 4 件のまま。
- 基準2: 別の作業の設計・実装・配布の後から効く。a より遅い。
- 基準3: この作業の往復は増えない。別の作業で、設計の骨格から往復が要る。

##### 推す理由

- `work_scope.md` の二段目は、目的の外の不備を既定で今の作業で拾い、大きすぎる・単体で分けた方が revert しやすい・本番への適用が遅れる、のどれかに当たる時だけ切り出す。どれにも当たらない。
- `escalate-plugin-skill-fix` が既定で作業の後に回すのは、提案のたびに plugin repository へ移ると元の作業の文脈を離れるためである。この作業は既に plugin repository の中にあり、その理由が当たらない。

#### 検討記録（論点10・イテレーション0）

##### 論点を立てた経緯

- 論点3 の提案0 への返事の後半である（原文は論点3 のフィードバックにある）。hook への修正要求で、この作業の 4 件のどれでもない。
- `task-design` の Step 3 の 2 により、目的の外の不備として `work_scope.md` で判定し、拾うか切り出すかを推奨として議論で合意する。
- この論点の決定で変わる design.md の節: 目的、完成後の姿の「文書以外に作るfileの中身」、要件、付録の変更の実行区分。

##### 原因の分類

`facilitate-discussion` の `route-to-cause-owner.md` で分類した。

- 原因 owner: skill（この plugin の hook の script と説明の file）。repository を問わず、往復の途中で会話が要約されれば起きる。
- 読まれなかった決まりではないため、`escalate-plugin-skill-fix` の起動gate には当たらない。hook は決めたとおりに動き、決めた時に往復の途中の要約を見込んでいなかった。
- 一般則（hook の直し方）は論点11 で扱い、この論点の決定を依存先にする。

##### 調べたこと

- session の記録: 利用者の「OK」が 00:24:51、三つの file を Read で開いたのが 00:27:11〜13、要約の境目（`compact_boundary`）が 00:30:01、止められて開き直したのが 00:33:02〜04。
- hook の script `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs`: `readTranscript` は、記録を末尾から遡り、要約の境目の行に着いたら読むのを止める。「その往復で開いたか」は、そうして読んだ行のうち、往復の始まりより後の行だけを数える。往復の始まりが境目より前にあると、境目より後の行だけを数える。
- 前の作業の決定（20261227-adopt-escalated-chat-check-hook-and-presentation-fixes の論点39）は、「照らす項目が読むのは、最後の要約の後の記録とその一部だけである」として、記録を要約の境目まで遡ると決めた。往復が要約をまたぐ時を見込んでいなかった。
- hook の説明の file `plugins/tumeda-dev/hooks/validate-topic-presentation.md` は、「最後の要約の後」を照らす理由を「要約の前に開いた file の中身は、要約で文脈から落ちるため」とする。往復の中で開いて比べ終えた物は、比べた結果が既に議論の記録にある。

##### 過去の作業の決定（script で探した結果）

- 探した語: 提案、会話、要約、往復、file、hook、作業
- 当たった件数: 455 件
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-21-25.md` の論点22「カタログの中身と、hook の照らし方」: 使う（表の行の既にある物をその往復で開いたかを hook が照らすと決めた元の決定。直す項目の出どころとして）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-26-30.md` の論点26「カタログの種類に当たる案を、hook がどう見分け、何を照らすか」: 使う（表の既にある物を開いたかを形で照らすと決めた決定。直す照らし方の出どころとして）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点31「hook が照らす項目のうち、外れたかが語の意味で決まる項目を、何にどう判断させるか」: 使う（決まりの file を最後の要約の後に開いたかを照らす形の元の決定。その照らし方を残す理由として）
- `.design-records/2026/202612/20261227-adopt-escalated-state-refetch-and-ui-scene-fixes/task-design-discussion.md` の論点6「plugin repository 自身の hook の要約に、新しい場面を一行足すか」: 関係しない（取り下げた論点で、毎ターン注入する要約の話）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-46-50.md` の論点46「移した節の元に、要約の一文を残す案を作った原因と、再発防止の案」: 使う（要約の後に決まりが読める状態に無かったことから誤りが起きた例。最後の要約の後に標準を開いたかを残す理由として）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点6「hook が照らせない時の扱い」: 使う（照らせない時は止めずに知らせる決定。遡る量の上限を超えた時の扱いはこれに従う）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-6-10.md` の論点9「重さの書き方と、hook が照らす一往復の数」: 関係しない（重さと一往復の数の照らし方の決定）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-31-35.md` の論点34「hook が、比べる基準の節があるかをどう照らすか」: 関係しない（比べる基準の節の照らし方の決定。決まりの file を開いたかは論点31 と同じ形で、変えない）
- `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/task-design-discussion/task-design-discussion-16-20.md` の論点18「止めた理由の文の形」: 使う（止めた理由の文の直し方の一文の元の決定。直し方の文を変える時に揃える）
- `.design-records/2026/202610/20261018-escalate-pending-plugin-improvements/task-design-discussion/task-design-discussion-26-30.md` の論点28「暫定指示は起動・再開・変更時に読むか、会話の各ターンでも読み直すか」: 関係しない（暫定指示を読み直す時点の決定で、hook の照らし方ではない）

上位 10 件の外で、20261227-adopt-escalated-chat-check-hook-and-presentation-fixes の論点39（hook が記録を要約の境目まで遡る）と論点8（Read と、path を含む Bash を開いたと数える）を引いた。論点39 は、上の「調べたこと」のとおり、直す範囲の元の決定である。

##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `validate-topic-presentation.mjs` | hook の script（カタログに無い種類。使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.mjs` |
| `validate-topic-presentation.md` | hook の説明の file（カタログに無い種類。使い方を変える） | `plugins/tumeda-dev/hooks/validate-topic-presentation.md` |

#### 提案0へのフィードバック（論点10）

**結果:** 推す案 a に合意

> OK

### 決定（論点10）

提案5（会話の要約をまたいだ往復で、要約の前に開いた file を開いていないと hook が止める）を、この作業で拾う。直し方は論点11 で決め、引き渡された 4 件と同じ PR・同じ版で配る。commit は 4 件とは分ける。

選択理由:

- `docs/development_standards/development_flow/work_scope.md` の二段目は、目的の外の不備を既定で今の作業で拾い、大きすぎる・単体で分けた方が revert しやすい・本番への適用が遅れる、のどれかに当たる時だけ切り出す。直すのは hook の script の記録を読む範囲と説明の file の一文で小さく、commit を分ければ単体で revert でき、同じ版で配るため 4 件の本番適用も遅れない。
- `escalate-plugin-skill-fix` が既定で作業の後に回すのは、plugin repository へ移ると元の作業の文脈を離れるためである。この作業は既に plugin repository の中にあり、その理由が当たらない。
- 作業の後に回すと、直した hook が効くのは別の作業の配布の後になり、この作業で拾うより遅い。

受け入れた代償: 直し方の論点（論点11）が一つ増える。直した hook が効くのは、この作業を `main` へ取り込み、plugin を更新した後であり、この作業の残りの論点を示す間は今の hook のままである。

提案0 の「置くもの」（その往復で開いたかを往復の始まりまで遡って数えること、止められた時の直し方の一文を変えること、最後の要約の後に標準を開いたかを残すこと）は、拾うかを判断するための材料として示したもので、合意していない。直し方は論点11 で決める。
