# 議論記録（論点21〜論点25）

## 論点21: round-trip.md の「根拠にする前例を探す」と、task-design の設計前調査の書き換えの文面

**ステータス:** 調査中

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 文面は、論点10 で決める script の形から一つに決まる）

**依存先:** 論点10（script の置き場、呼び方、検討記録への入れ方が決まれば、書き手が探す形から script が探す形への書き換えの文面を作れる）

## 論点22: カタログの中身と、hook の照らし方

**ステータス:** 子論点待ち

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及 中: 種類の行と照らす物の型が、群 3 以降でカタログに足す時の形を決める。他は小。示す回で判定し直した: 種類と照らす物、対応の表、カタログに無い種類の扱いは引き渡し入力の 2 で、置き場は論点3 で決まっており、確かめる手間は小になった）

**依存先:** 論点3（カタログの置き場が決まれば、種類と照らす物の型、repository の path を書く場所を決められる）、論点8（「開いた」の数え方が決まれば、その往復で当たる種類の物を開いたかの照らし方を決められる）、論点23（既にある skill・文書へ中身を足す案を当たる種類に含める時に、何と照らすかが決まる）

### イテレーション0（論点22）: カタログの中身と、当てる流れを問う

#### 提案0（論点22）

問い: カタログ（`docs/development_standards/development_flow/` の新しい file。論点3）に何を書き、誰がいつ当て、カタログに無い種類が出た後に誰がカタログへ足すか。

この論点の題は「カタログの中身と、hook の照らし方」を並べるが、hook の照らし方を外しても中身への答えは成り立つため、hook の照らし方は子の論点26 に分けた。file の名前は子の論点27、引き渡し入力に無い種類「置き場」を足すかは子の論点28 で問う。

##### 置く物の中身

中身は、[引き渡し入力](../handoff-input.md) の 2 で利用者が合意した物を、そのまま並べる。

- 冒頭: 案が新しい物を作る・既にある物の使い方を変える時は、一番近い前例一つでなく、既にある同じ種類の物の全体と照らし、照らした結果（対応の表）を案に書く。理由と失敗の例（同じ物に別の列の名前、この schema に無い消し方を持ち込んだ等。利用先の固有の名前は抜く）。
- 種類の表:

| 種類 | 当てる時 | 照らす既にある物 | 当たる plugin の標準 |
| --- | --- | --- | --- |
| table | 案に repository に無い table の名前が出る | 既にある table の定義の全体、model、行を消す処理 | `entity_modeling/` |
| 既にある列 | 案に既にある列の名前が出る | その列を足した migration と、その時の設計の記録 | — |
| module | 案に repository に無い module の名前が出る | domain の module の並び | `module.md`、`domain_driven_design/` |
| API の口 | 案に repository に無い口の path が出る | routes、似た controller、口を呼ぶ側の code | — |
| 処理の流れ | 論点の検討記録に書く「その論点の決定で変わる design の節」が操作フロー | 流れの各段が呼ぶ既にある処理（API の口、command、job）の、受け取る値・返す値・動く所 | — |
| 名前 | 案に repository に無い名前が出る | （既にある物は照らさない） | `naming/` の README から引く file |

- 当て方:
  - 一つの案が複数の種類に触れたら、触れた種類を全部当てる。
  - 既にある物は、案を作る往復ごとに開く。plugin の標準は、最後の session の要約の後に一度開いていればよい。
  - 対応の表: 新しい物ごとに、照らした既にある同じ種類の物と、名前・消し方・置いた理由が同じか違うかを並べる。
  - 論点の検討記録に、その論点の決定で変わる design の節を書く（処理の流れを見分けるため）。
- カタログに無い種類（例: 新しい外部 service、AI に渡す依頼文）: 書き手が、その場で照らす既にある物を挙げ、検討記録に書く。
- repository ごとの path: 種類ごとの、その repository での path（例: table なら schema の file、model の directory、table の作り方の指針）は、repository の文脈に書く（論点3 の決定）。

##### 比べる基準

1. 引き渡し入力の 2 で合意した中身を、落とさず並べているか
2. 利用者以外の作業で、誰がいつ当てるかが一つに決まるか
3. カタログに無い種類が、次の作業で既製になるか

##### 案

a. （推奨）上の中身をカタログに書き、次の流れで当てる。

- repository ごとの path は、repository の文脈の雛形（`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`）の `## task-design` に、新しい `###` の節として足す。前例は、同じ節の `### 基盤の参考実装`（読み方は開発の標準 `infrastructure/reference_implementation.md`、倣う repository は文脈）である。
- 誰がいつ: 案を作る書き手が、案を作る往復で当てる。task-design は、facilitate-discussion へ渡す設計の文脈（`SKILL.md` の「`facilitate-discussion`へ渡す設計context」）に、カタログと repository の文脈の節を入れる。実装の後の feedback の議論（`tasklist-executor/implementation-feedback.md`）も、facilitate-discussion へ渡す物にカタログを入れる。facilitate-discussion は変えない（論点3）。
- 作業の後に足す担当: task-design の締めくくり（`wrap-up.md`）で、カタログに無い種類として検討記録に挙げた一覧があれば、種類と照らす物の型は plugin への改善の提案（`escalate-plugin-skill-fix`）に、repository の path は repository の文脈（`maintenance-plugin-context`）に足す。
- 基準1: 合意した六つの種類、当て方、カタログに無い種類の扱いを並べる。基準2: 書き手が案を作る往復で当て、task-design と実装の後の feedback の議論が文脈として渡す。基準3: 締めくくりで足す。

b. a と同じ中身にし、作業の後に足す担当を、締めくくりの `doc-enricher` に任せる。

- 基準3: 一部しか足らない。`doc-enricher` は、払った手間のうち repository の文書で次の作業者が払わずに済む物を提案し、repository の外（plugin）に置くべき知識は呼出し側へ返すだけである（`doc-enricher/SKILL.md` の「他の担当との境界」）。種類と照らす物の型は plugin が持つため、締めくくりで plugin へ渡す手順が別に要る。

a を推す。決め手は、合意した中身をそのまま並べ、当てる人と時、カタログを育てる人が一つに決まることである。

##### この提案に含めないもの

- hook の照らし方（論点26）。
- カタログの file の名前（論点27）。
- 種類「置き場」（既にある file・module・skill・文書へ中身を足す、または置き場を選ぶ時）を足すか（論点28）。
- 各所の文面。tasklist の実行で、決定の中身から書く。

#### 検討記録（論点22・イテレーション0）

##### 調査: path の書き場所の前例と、当てる人へ届ける道

問い: repository ごとの path を、repository の文脈のどこに書くか。カタログを、誰の手順から当てさせるか。カタログに無い種類の一覧を、誰が plugin へ戻すか。
方法: repository の文脈の雛形の見出しと `### 基盤の参考実装` の節、task-design の `SKILL.md` の「`facilitate-discussion`へ渡す設計context」、`tasklist-executor/implementation-feedback.md`、task-design の `wrap-up.md` と `prevent-recurring-corrections.md` の見出し、`doc-enricher/SKILL.md` の「他の担当との境界」を読んだ。利用先 repository には、table の種類の照らす物が既に文書（Rails の app の table の作り方の指針の「新しい table を足す時」）にあることも確かめた。
見つかった事実:

- 雛形の `## task-design` には、`### UI確認環境`、`### Git / GitHub公開条件`、`### Branch / issue 契約`、`### 作業の外へ残るactionの差し込み`、`### 基盤の参考実装`、`### ドメイン駆動設計の採用` がある。`### 基盤の参考実装` は、開発の標準が読み方を持ち、文脈が repository ごとの事実を持つ形である。
- `implementation-feedback.md` は、feedback が出たら同じ working directory で facilitate-discussion を適用し、feedback の原文、関連する実装、`design.md`、plan、原因等を渡すとする。
- `wrap-up.md` の締めくくりは、訂正の表、`doc-enricher`、行ごとの原因と扱う先の順で進む。カタログに足す手順は無い。

範囲内で見つからなかったこと: カタログに当たる、種類ごとに照らす物を並べた plugin の標準。

##### 判断: a を推す

中身と当てる流れは、引き渡し入力の 2 と論点3 の決定から決まる。足すかを問う物（種類「置き場」）と、照らし方、名前は、外しても中身が成り立つため子の論点に分けた。作業の後に足す担当は、`doc-enricher` が plugin の知識を呼出し側へ返すだけのため、締めくくりの手順に置く。

#### 提案0へのフィードバック（論点22）

**結果:** 推す案 a で合意（論点22・論点24・論点11 を一緒に示した返事）

> OK

まとめて示した時の「ok」として、示した三つの論点の推す案（論点11 は仮決め）への合意と読む。

### 決定（論点22）

カタログ（`docs/development_standards/development_flow/` の新しい file。名前は論点27）には、[引き渡し入力](../handoff-input.md) の 2 で合意した中身を書き、次の流れで当てる。

カタログの中身:

- 冒頭: 案が新しい物を作る・既にある物の使い方を変える時は、一番近い前例一つでなく、既にある同じ種類の物の全体と照らし、照らした結果（対応の表）を案に書く。理由と失敗の例（利用先の固有の名前は抜く）を添える。
- 種類の表（種類、当てる時、照らす既にある物、当たる plugin の標準）:
  - table: 案に repository に無い table の名前が出る。既にある table の定義の全体、model、行を消す処理。`entity_modeling/`
  - 既にある列: 案に既にある列の名前が出る。その列を足した migration と、その時の設計の記録
  - module: 案に repository に無い module の名前が出る。domain の module の並び。`module.md`、`domain_driven_design/`
  - API の口: 案に repository に無い口の path が出る。routes、似た controller、口を呼ぶ側の code
  - 処理の流れ: 論点の検討記録に書く「その論点の決定で変わる design の節」が操作フロー。流れの各段が呼ぶ既にある処理（API の口、command、job）の、受け取る値・返す値・動く所
  - 名前: 案に repository に無い名前が出る。既にある物は照らさない。`naming/` の README から引く file
- 当て方: 一つの案が複数の種類に触れたら全部当てる。既にある物は案を作る往復ごとに開き、plugin の標準は最後の session の要約の後に一度開いていればよい。対応の表には、新しい物ごとに、照らした既にある同じ種類の物と、名前・消し方・置いた理由が同じか違うかを並べる。論点の検討記録に、その論点の決定で変わる design の節を書く。
- カタログに無い種類（例: 新しい外部 service、AI に渡す依頼文）: 書き手が、その場で照らす既にある物を挙げ、検討記録に書く。

当てる流れ:

- repository ごとの path は、repository の文脈の雛形（`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`）の `## task-design` に、新しい `###` の節を足して書く。種類ごとに、その repository での path を書く。
- 案を作る書き手が、案を作る往復で当てる。task-design は、facilitate-discussion へ渡す設計の文脈（`SKILL.md` の「`facilitate-discussion`へ渡す設計context」）に、カタログと repository の文脈の節を入れる。実装の後の feedback の議論（`tasklist-executor/implementation-feedback.md`）も、facilitate-discussion へ渡す物にカタログを入れる。facilitate-discussion は変えない（論点3）。
- task-design の締めくくり（`wrap-up.md`）で、カタログに無い種類として検討記録に挙げた一覧があれば、種類と照らす物の型は plugin への改善の提案（`escalate-plugin-skill-fix`）に、repository の path は repository の文脈（`maintenance-plugin-context`）に足す。

選んだ理由: 中身は引き渡し入力の 2 で合意した物をそのまま並べ、置き場は論点3 で決まっている。path を repository の文脈の `## task-design` に置くのは、同じ節の `### 基盤の参考実装`（読み方は開発の標準、倣う repository は文脈）と同じ形である。当てる人と時は、書き手が案を作る往復で、task-design と実装の後の feedback の議論が文脈として渡す形にし、facilitate-discussion を開発に固有の物から離したままにする。

採らなかった案と理由: 作業の後にカタログへ足すのを、締めくくりの `doc-enricher` に任せる。`doc-enricher` は repository の外（plugin）に置くべき知識を呼出し側へ返すだけで（`doc-enricher/SKILL.md` の「他の担当との境界」）、plugin へ渡す手順が別に要る。

含めないもの: hook の照らし方（論点26）、カタログの file の名前（論点27）、種類「置き場」を足すか（論点28）、各所の文面（この決定の中身から書く。書く工程は `design.md` の付録の「変更の実行区分」で決める）。

## 論点23: 名前と関係しない判断に naming/core.md へ頼っていることを、どう扱うか

**ステータス:** 分解済み

**種別:** 認識齟齬

**重さ:** 一つずつ考える（利用者の前提への依存 大: 何を問題と見るかは利用者の見方で、認識合わせから要る。波及 中: plugin の文書の 6 か所の参照と、論点12・論点22 の案が、この答えで変わる。他は小）

### イテレーション0（論点23）: 問題の範囲を揃える

#### 認識合わせ0（論点23）

##### 起点

論点3 の提案1 への返事で、利用者は、提案0 の誤りの原因を「`naming/core.md` を最後の要約の後に開き直さなかった」とした診断を、二度正した（論点3 の「提案1へのフィードバック」）。

> そりゃnaming/core読まないよ。このファイルに委ねすぎ。ネーミングの話じゃなくて、どこに何を配置するかの話だもん

> 名前の付け方がnaming/coreに置かれてることは問題じゃない。関係ない時にこのファイルに頼るべきだと考えられすぎていることが問題

##### 共有する事実

- `docs/development_standards/naming/core.md` は、名前の付け方の原則を持つ。その中の「中身を足す前に、名前が約束する範囲に入るかを確かめる」は、名前の付いたもの（file、directory、module、class、method、文書の見出し）へ中身を足す前に、名前と入口の説明が約束する範囲と照らす決まりである。
- plugin の文書の 6 か所が、置き場の判断の照らし方を、この節に委ねている。
  - `docs/README.md` の「群の置き方」: 一つの file で足りる主題を、既にある群に置けるか
  - `docs/development_standards/module.md` と、`docs/development_standards/README.md` の module の行: code を置く module
  - `skills/task-design/doc-enricher/SKILL.md` の手順6: 知識を置く文書
  - `skills/task-design/task-design/templates/outcome-sections/documentation.md`: 既にある文書へ統合するか
  - `skills/task-design/task-design/prevent-recurring-corrections.md`: 再発防止の文を既にある file へ書くか
- `naming/README.md` と `docs/development_standards/README.md` は、命名の標準を「名前を付けるあらゆる場面と、名前の付いたものへ中身を足す場面で守る標準」とする。`scripts/verification/validate-plugin.mjs` は、この文と、上の節への link を照らす。

##### 私の読み

a. 名前の付け方の決まりが `naming/core.md` にあることは、問題ではない。
b. 問題は、名前と関係しない判断にも、`naming/core.md` に頼るべきだと考えられすぎていることである。
c. 論点3 の提案0 は、カタログを facilitate-discussion と開発の標準のどちらに置くかという、名前と関係しない判断だった。
   - 防ぐのに要ったのは、facilitate-discussion が何をする skill か（`SKILL.md` の目的と起動の条件）を確かめることで、`naming/core.md` を開くことではない。
   - 原因を「`naming/core.md` を開き直さなかった」とした私の診断は、b の一例である。
   - 確かめなかった原因は、論点3・イテレーション1 の検討記録の表の二行目（比べる基準を利用者の言葉だけから作り、手順1 が置き場の問いに挙げる「置く物の中身」を落とした）で、論点12 で扱う。
d. 上の 6 か所が、置き場の判断の照らし方を `naming/core.md` に委ねていることも、b に当たる。

##### 答えで進む判断

- c が合っていれば、論点3 の原因の一行目を、この論点の決定で書き直す。論点22 で、既にある skill・文書へ中身を足す案を当たる種類に含める時は、`naming/core.md` でなく置き場の側（skill なら `SKILL.md` の目的）と照らす形で考える。
- d が合っていれば、6 か所の照らし方を、委ねずに書く案を次の回で示す。直すのは、`work_scope.md` の二段目の既定どおり、この作業の中である（小さく、この作業の review・revert・本番への適用の単位を崩さない）。
- d が違えば、6 か所は直さず、この論点は c の書き直しで閉じる。

#### 検討記録（論点23・イテレーション0）

##### 調査: `naming/core.md` の節に委ねている所

問い: 置き場の判断で、照らし方を `naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」に委ねている所はどこか。
方法: plugin の `plugins/tumeda-dev/` の全 file と `scripts/verification/validate-plugin.mjs` を、「中身を足す前に」「名前が約束する範囲」「約束する範囲」「名前の付いたものへ中身を足す」で `grep` した。

見つかった事実:

- 節へ link して照らし方を委ねる所は、上の「共有する事実」の 6 か所である。
- `doc-enricher/place-map.md` と `doc-enricher/templates/proposal.md` の「約束する範囲」は、doc-enricher の手順4 で測る範囲と照らす列の名前で、節を指していない。
- validator は、節の見出し、`module.md` の link、`naming/README.md` と `docs/development_standards/README.md` の入口の文を照らす（2074〜2100 行、2260 行）。
- この節は 2026-11-06 に足され、2026-11-21・11-22 に、置き場を誤った件が失敗例として足された（git の履歴）。

範囲内で見つからなかったこと: 置き場の判断を、`naming/core.md` に頼らずに書いている plugin の文書は、`module.md` の手順（概念が含まれるかを、module ごとに一文で書いて見る）だけで、それも照合の仕方は節に委ねる。

##### 判断: 案にせず、認識合わせから示す

何を問題と見るかは、利用者の二つの返事から読んだ。b の範囲に、6 か所の委ね方（d）が入るかは、返事からは決まらない。d が入るかで、この論点が c の書き直しで閉じるか、6 か所を直す案になるかが変わる。そのため、直し方の案を作る前に、読みを示して揃える。

#### 認識合わせ0への回答（論点23）

**結果:** c と d の読みで合意

> 合ってる

c と d のそれぞれに「合ってる」か違う所を書くよう求めた問いへの答えとして読む。c（論点3 の提案0 は名前と関係しない判断で、原因を「`naming/core.md` を開き直さなかった」とした診断は b の一例）と、d（6 か所が置き場の判断の照らし方を `naming/core.md` に任せていることも b に当たる）の両方が合っている。d が合っているため、6 か所を `naming/core.md` に任せずに書く案を、次の回で示す。

### イテレーション1（論点23）: 置き場の範囲を照らす決まりを、どこに置き、6 か所からどう指すか

#### 提案1（論点23）

問い: `naming/core.md` の節「中身を足す前に、名前が約束する範囲に入るかを確かめる」が持つ照らし方を、どこに置き、置き場を決める 6 か所からどう指すか。

##### 置く物の中身と、使う人

置く物は、今の節の中身全部である。

- 範囲を約束する三つ（名前、入口の説明、既に入っている中身）と、範囲を決めるのは名前と入口の説明であること
- 入らない時の三つの選び方（範囲に入る別のものへ足す、範囲を広げて名前と入口の説明を改める、新しいものを作って入口から辿れるようにする）
- 失敗の形三つと、それぞれの判断の問い（既に入っている中身の一つを根拠に範囲を読み広げる、読まれる頻度で足す先を選ぶ、足す先に合わせて中身を言い直す・一面だけを取り出す）
- 範囲に入る例（索引の README へ一行足す）と、照らしても働かない入れ物（`utils`）

どれも、中身をどこに足すかを決める判断で、名前の付け方ではない。

使うのは、置き場を決める次の 6 か所の手順である。

| 場所 | 決める置き場 |
| --- | --- |
| `docs/README.md` の「群の置き方」 | 一つの file で足りる主題を置く文書の群 |
| `docs/development_standards/module.md` | code を置く module |
| `docs/development_standards/README.md` の module の行 | 同上（module.md の紹介） |
| `skills/task-design/doc-enricher/SKILL.md` の手順6 | 知識を置く文書 |
| `skills/task-design/task-design/templates/outcome-sections/documentation.md` | 既にある文書へまとめるか |
| `skills/task-design/task-design/prevent-recurring-corrections.md` | 再発防止の文を書く file |

##### 比べる基準

1. 置く物の中身が、置き場の受け持つ範囲に入るか（論点3 の「凝集性の観点で」、この論点の b）
2. 置き場を決める人が、置き場を決める場面で、この照らし方へ辿り着けるか（この論点の d）
3. 照らし方の正本を一つに保てるか

##### 案

a. （推奨）節を、共通の規範の群 `docs/common_standard/` の新しい file〔置き場の範囲の規範〕へ移す。

- 変える物:
  - 新しい file に、今の節の中身を意味を変えずに移す。書き出しの一文だけを、名前と実態の対応の言葉から、置き場の言葉に直す。
  - `naming/core.md` から節を外し、「命名後、名前と実態の対応をレビューする」の末尾に一文を残す。文の案: 「名前の付いたものへ後から中身を足すと、名前は変わらず実態だけが広がる。足す前に、足す中身が置き場の範囲に入るかを〔置き場の範囲の規範〕で照らす。」
  - 6 か所の link と文を、新しい file へ向ける。
  - `naming/README.md` の冒頭と、`docs/development_standards/README.md` の naming の行から、「名前の付いたものへ中身を足す場面」を外す。
  - `docs/README.md` の common_standard の行は、群の file が二つになるため、`docs/README.md` の「群の置き方」のとおり directory を指す形にし、二つの file を書く。
  - `scripts/verification/validate-plugin.mjs` で、この節の文を照らす行（2074〜2100 行、2151・2154・2158・2260 行）を、新しい file と新しい link へ向ける。
- 基準1: 入る。中身は、開発（module、class、method）と文書（文書の群、文書、見出し）の両方に同じ形で効く。`common_standard/` は「他の群のどれか一つに収まらず、それら複数の群の作業（開発、文書、思考）に同じ形で効く規範だけを置く」（`docs/README.md`）。
- 基準2: 6 か所はどれも置き場を決める手順から、置き場の範囲を名前にした file を指す。
- 基準3: 正本は一つのまま。
- 代償: 節を移すため、[`function_migration_policy.md`](../../../../../plugins/tumeda-dev/docs/common_standard/function_migration_policy.md) に従い、移す前の文を全部書き出し、移した後に全部あることを確かめる手間がかかる。

b. 節は `naming/core.md` に残し、6 か所の手順それぞれに、その場面で要る照らし方を書いて、link を外す。

- 基準1: 入る。各手順は自分の置き場の判断を持つ。
- 基準2: 辿り着ける。手順の中に書いてある。
- 基準3: 保てない。同じ照らし方（範囲を決めるのは名前と入口の説明、言い直しの失敗等）を 5 か所に写し、照らし方を直す時は写した全部を直す。

c. 節を、思考の作法の群 `docs/think_standards/` へ移す。

- 基準1: 入らない。`docs/think_standards/README.md` は「ドメイン固有の判断基準（命名、architecture等）は対象外であり、対応する専用documentが持つ」とする。置き場の判断は、命名と同じく、作る物の構成についての判断基準である。
- 基準2: think-through が毎ターン要約を注入するため、届きやすい。
- 基準3: 保てる。

d. 節を、開発の標準の群 `docs/development_standards/` の新しい file（naming の外）へ移す。

- 基準1: 一部入らない。文書の群と文書の置き場（`docs/README.md`、doc-enricher、`documentation.md`）は文書の作業で、開発の標準の範囲の外になる。
- 基準2: 辿り着ける。
- 基準3: 保てる。

a を推す。決め手は、三つの基準を全部満たすのが a だけで、群の範囲の文（「複数の群の作業に同じ形で効く規範」）が、置く物の中身にそのまま当たることである。

##### この提案に含めないもの

- 新しい file の名前。〔置き場の範囲の規範〕は仮の名前で、a に決まったら、次の論点で決める。
- 新しい file に、skill を置き場の一つとして書き足すか（skill の入口の説明は `SKILL.md` の description と目的である、等）。論点22 で、既にある skill・文書へ中身を足す案を当たる種類に含めるかと一緒に扱う。
- 移す時の文面の細部。意味を変えずに移す決まり（`function_migration_policy.md`）に従い、tasklist の実行で行う。

#### 検討記録（論点23・イテレーション1）

##### 調査: この決まりを `naming/core.md` に置いた前の作業の決定

問い: この節を `naming/core.md` に置いたのは、どの作業の、どんな理由の決定か。今回の案は、その理由のどれを変えるか。
方法: `.design-records/` を「名前が約束する範囲」「中身を足す前に」で `grep` し、節を作った作業（`.design-records/2026/202611/20261101-keep-document-content-within-file-scope/`）の `design.md` と議論の記録の論点1 を読んだ。

見つかった事実:

- 2026-11-06 の論点1 の決定は、節を `naming/core.md` に置き、naming の群の入口の説明を「名前の付いたものへ中身を足す場面」まで広げた。利用者の返事は「論点1はそれでいいよ。」だった。
- 選んだ理由は二つだった。規範が文書の file に限らず名前の付いたもの全般（class、directory 等）に成り立つこと。名前と実態の対応を見直す既存の節（命名後のレビュー）と同じ file に置けば、正本を一つに保て、きっかけ（名前を付けた時と、中身を足す時）の違いだけを書き分けられること。
- 退けた置き場は三つだった。文書の標準（範囲が文書の file に狭まる）、情報構造化の標準の「6. 配置」（domain の知識の構造化に限る）、skill の手順に問いだけを書く（同じ問いを複数の skill へ写す）。`common_standard/` は比べていなかった。
- 同じ決定の制約に、「doc-enricher のように `development_standards/` を全て読む契約を持たない skill からは、この節へ届かない」とあり、論点2 で skill（doc-enricher、task-design）からの link を足した。その後の作業が、`docs/README.md`（2026-11-22）、`module.md` と `docs/development_standards/README.md`（2026-12-13）、`prevent-recurring-corrections.md`（2026-12-27）からも、置き場の照らし方をこの節に任せた（git の履歴で、各 file に `naming/core.md` が初めて現れた commit）。

今回の案が変える理由: 一つ目の理由（名前の付いたもの全般に成り立つ）は、a でも保つ。新しい file も、file、directory、module、class、method、見出しへ当てる。変えるのは二つ目の理由である。節を、中身を足す時の名前と実態の対応の崩れとして、名前の側から書いていた。利用者は、これは名前の話でなく、どこに何を置くかの話だとした（論点3 の提案1 への返事）。a は、名前の側の一文を `naming/core.md` に残し、照らし方の本体を置き場の側へ移す。三つ目の退けた案（skill の手順に問いだけを書く）は、今回の b に当たり、同じ理由で推さない。

##### 調査: 置き場の候補の群が受け持つ範囲

問い: 置き場の照らし方を受け持つ群は、plugin の `docs/` のどこか。
方法: `docs/README.md` の「6群への入口」と「群の置き方」、`docs/think_standards/README.md` の「導入」「扱うことと扱わないこと」、`docs/development_standards/README.md`、`docs/documentation_standards/README.md`、`docs/agent_execution_standards/skill_placement.md` の冒頭を読んだ。

見つかった事実:

- `common_standard/` は「他の群のどれか一つに収まらず、それら複数の群の作業（開発、文書、思考）に同じ形で効く規範だけを置く」とし、「『複数の skill が使う』ことだけを理由にここへ置かない」とする。今は `function_migration_policy.md` の一つだけを持ち、`docs/README.md` はその file を直に指す。
- `think_standards/` は、ドメイン固有の判断基準（命名、architecture等）を対象外とする。
- `skill_placement.md` の「置き場」は、agent が skill を探す directory を指し、中身の範囲の照らし方ではない。
- `making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」の手順1 は、置き場を問う時の基準を「置く物の中身と、誰がいつ使うか」とする。照らし方の詳しい中身は持たない。

範囲内で見つからなかったこと: 置き場の範囲の照らし方を、`naming/core.md` の外で持つ文書。

##### 判断: a を推す

6 か所の置き場の判断は、module（開発）と文書の群・文書（文書）にまたがり、照らし方は同じである。`common_standard/` の群の範囲の文がそのまま当たり、複数の skill が使うことを理由にしていない。b は、2026-11-06 の作業が退けた形と同じで、照らし方を写した数だけ直す所が増える。c は群の範囲の外、d は文書の置き場を落とす。

a は節を移すため、意味を全量残す確かめがかかる。移す文は 40 行ほどで、validator が文を照らす行もあり、確かめは機械的に行える。

skill の見直し（[skill-update-review.md](../skill-update-review.md) の「この結果を見直す時」）には当たらない。doc-enricher の `SKILL.md`、task-design の `prevent-recurring-corrections.md` と `documentation.md` で変えるのは link の先と文だけで、内部指示を増やす・移す・分けることはしない。

#### 提案1へのフィードバック（論点23）


**結果:** 推す案 a で合意。`naming/core.md` に残す一文は除く

> a。
>
> だけど、「naming/core.md に残すもの: 一文だけ残します。「名前の付いたものへ後から中身を足すと、名前は変わらず実態だけが広がる。足す前に、足す中身が置き場の範囲に入るかを〔置き場の範囲の規範〕で照らす。」」がいらない。
> これは新しく入るファイル側に書くこと。
> そして、実はこのファイルに置き場所のことが書かれてたのは別に自然で、今回適切に分離してリンク参照になるだけ。だって、名前は名前の話じゃなくてどこの名前空間でその名前で陣取るかの話と切っても切り離せない。だから、今回書いてた場所から適切にリンク参照するだけで良い

推す案 a への合意として読む。直したのは、a の「変える物」のうち `naming/core.md` に残す物だけである。

- `naming/core.md` には説明の文を残さず、節があった場所から新しい file を link で指すだけにする。
- 残す案にしていた一文の中身（名前の付いたものへ後から中身を足すと、名前は変わらず実態だけが広がること）は、照らす理由として新しい file 側に書く。そのため、提案1 で書き出しの一文を置き場の言葉に直すとしていた所も、直さずに移す。
- 名前の標準が置き場を扱っていたことは不自然でなく、名前はどの名前空間をその名前で占めるかと切り離せない。名前の標準から置き場の照らし方を link で指すのは、この理由で自然である。6 か所が名前と関係しない判断にこの節を頼っていたこと（認識合わせ0 の d）とは向きが違う。

a の他の変える物（6 か所の link の向け先、naming の群の入口の説明二つから「名前の付いたものへ中身を足す場面」を外すこと、`docs/README.md` の common_standard の行、validator）は、返事が触れておらず、a のとおりとする。

### 決定（論点23）

置き場の範囲を照らす決まり（`docs/development_standards/naming/core.md` の節「中身を足す前に、名前が約束する範囲に入るかを確かめる」の中身全部）を、共通の規範の群 `docs/common_standard/` の新しい file `content_placement_policy.md` へ移す（file の名前は論点24 で決めた）。

変更集合:

- 新しい file に、節の中身を意味を変えずに移す。範囲を約束する三つと範囲を決めるのは名前と入口の説明であること、入らない時の三つの選び方、失敗の形三つと判断の問い、範囲に入る例、照らしても働かない入れ物（`utils`）を含む。名前の付いたものへ後から中身を足すと名前は変わらず実態だけが広がる、という照らす理由も、新しい file に書く。
- `naming/core.md` は、節があった場所から新しい file を link で指すだけにする。説明の文は置かない。
- 置き場を決める 6 か所の link と文を、新しい file へ向ける。`docs/README.md` の「群の置き方」、`docs/development_standards/module.md`、`docs/development_standards/README.md` の module の行、`skills/task-design/doc-enricher/SKILL.md` の手順6、`skills/task-design/task-design/templates/outcome-sections/documentation.md`、`skills/task-design/task-design/prevent-recurring-corrections.md` である。
- `docs/development_standards/naming/README.md` の冒頭と、`docs/development_standards/README.md` の naming の行から、「名前の付いたものへ中身を足す場面」を外す。
- `docs/README.md` の common_standard の行を、群の file が二つになるため directory を指す形にし、二つの file を書く。
- `scripts/verification/validate-plugin.mjs` で、この節の文と link を照らす行を、新しい file と新しい link へ向ける。

選んだ理由: 節の中身は、中身をどこに足すかの判断であり、開発（module、class、method）と文書（文書の群、文書、見出し）の両方に同じ形で効く。`docs/README.md` は `common_standard/` を「他の群のどれか一つに収まらず、それら複数の群の作業（開発、文書、思考）に同じ形で効く規範だけを置く」群とする。置き場を決める 6 か所は、置き場の範囲を名前にした file を指せ、照らし方の正本は一つのまま保てる。名前はどの名前空間をその名前で占めるかと切り離せないため、名前の標準から link で指す。

採らなかった案と理由:

- 節を `naming/core.md` に残し、6 か所の手順それぞれに照らし方を書く: 同じ照らし方を 5 か所に写し、照らし方を直す時に写した全部を直すことになる。2026-11-06 の作業が「skill の手順に問いだけを書く」を退けた理由と同じである。
- `docs/think_standards/` へ移す: 同群の README が、ドメイン固有の判断基準（命名、architecture等）を対象外とする。置き場の判断は、命名と同じく作る物の構成についての判断基準である。
- `docs/development_standards/` の naming の外の新しい file へ移す: 文書の群と文書の置き場の判断が、開発の標準の範囲から外れる。

前の決定との関係: 2026-11-06 の作業（`.design-records/2026/202611/20261101-keep-document-content-within-file-scope/` の論点1）は、規範が名前の付いたもの全般に成り立つことと、名前と実態の対応を見直す節と同じ file で正本を一つに保てることを理由に、`naming/core.md` に置いた。一つ目の理由は、この決定でも保つ。二つ目は、照らし方の本体が置き場の判断であるため置き場の側へ移し、名前の側からは link で指す形に変える。

制約: 節を移すため、[`function_migration_policy.md`](../../../../../plugins/tumeda-dev/docs/common_standard/function_migration_policy.md) に従い、移す前の文を全部書き出し、移した後に全部あることを確かめる。文面の細部は、この決まりに従って書く（書く工程は `design.md` の付録の「変更の実行区分」で決める）。

論点3 の原因の訂正（認識合わせ0 の c）: 論点3・イテレーション1 の検討記録の診断の表の一行目は、原因を「`naming/core.md` を最後の要約の後に開き直していなかった」とし、要った物を「名前の標準を開いたかを照らす仕組み」としていた。正しくは、論点3 の提案0 は名前と関係しない判断（カタログを facilitate-discussion と開発の標準のどちらに置くか）で、防ぐのに要ったのは、facilitate-discussion が何をする skill か（`SKILL.md` の目的と起動の条件）を確かめることだった。確かめなかった原因は、同じ表の二行目（比べる基準を利用者の言葉だけから作り、手順1 の「置く物の中身」を落とした）で、論点12 で扱う。

含めないもの: 新しい file に skill を置き場の一つとして書き足すか（論点22）。

## 論点24: 置き場の範囲を照らす規範の file の名前

**ステータス:** 決定

**親論点:** 論点23

**種別:** TBDヒアリング

**重さ:** まとめて考える（確かめる手間 中: `naming/core.md`・`naming/file.md` の決まりと、`docs/common_standard/` の既にある file の名前の形に当てる必要がある。他は小: 名前を変えても、後の作業が従う中身は変わらない）

### イテレーション0（論点24）: 名前を問う

#### 提案0（論点24）

問い: 置き場の範囲を照らす規範（論点23 で `docs/common_standard/` へ移すと決めた）の file の名前。

##### 名付ける物の中身と、使う人

- 中身（論点23 の決定）: 中身を、名前の付いた置き場（file、directory、module、class、method、文書の見出し）へ足す前に、足す中身がその置き場の範囲に入るかを照らす。範囲を決めるのは名前と入口の説明で、既に入っている中身ではない。入らない時の三つの選び方、失敗の形三つ（既に入っている中身を根拠に読み広げる、読まれる頻度で選ぶ、足す先に合わせて言い直す）、照らす理由（後から足すと、名前は変わらず実態だけが広がる）を持つ。
- 使う人: 置き場を決める 6 か所の手順（`docs/README.md` の「群の置き方」、`module.md`、doc-enricher の手順6 等）と、名前の標準 `naming/core.md` から link で来る人。
- 同じ directory の file: `function_migration_policy.md`（機能の移行で意味を全量残す規範）。

##### 比べる基準

1. 初見で中身が分かるか（`naming/core.md` の「初見でも自明にわかる名前にする」）
2. 手段でなく、何を決める規範かを名指すか（同「手続き的な how でなく、宣言的な what / why を表す」）
3. 同じ directory の file と表記・語尾が揃うか（`naming/file.md` の「同階層の存在と足並みを揃える」）
4. 直上の directory（共通の規範）の語を重ねないか（同「直上ディレクトリのコンテキストを継承する」）

##### 案

a. （推奨）`content_placement_policy.md`（中身の置き場の規範）

- 基準1: 中身（content）をどこに置くか（placement）の規範と読める。画面の配置と読まれる余地はあるが、隣の `function_migration_policy.md` と並ぶと、文書や code の中身の話と読める。
- 基準2: 何を決める規範か（中身の置き場）を名指し、照らし方（名前と入口の説明で照らす）を変えても名前は変わらない。
- 基準3: snake_case、`_policy` で揃う。基準4: 重ねない。
- 似た名前: `docs/agent_execution_standards/skill_placement.md` は、agent が skill を見つけられる directory への置き方で、別の群にある。

b. `content_placement.md`

- 基準1・2・4: a と同じ。基準3: 隣の `_policy` と揃わない。

c. `promised_scope_policy.md`（約束された範囲の規範。今の節の題の語）

- 基準1: 何の約束の範囲か、名前だけでは分からない。基準2: 照らす手掛かり（名前と入口の説明が約束する範囲）を名指し、何を決める規範か（置き場）を名指さない。

d. `container_scope_policy.md`（入れ物の範囲の規範）

- 基準1: 開発の文脈では、container が Docker 等の container と読まれる。

a を推す。決め手は、何を決める規範かを名指し、隣の file と揃うことである。

#### 検討記録（論点24・イテレーション0）

##### 調査: 名前の決まりと、同じ directory・似た名前の file

問い: file の名前に当たる決まりと、同じ directory・似た名前の file は何か。
方法: `naming/core.md` の「初見でも自明にわかる名前にする」「手続き的な how でなく、宣言的な what / why を表す」「中身が大まかにわかる具体性を備える」、`naming/file.md` の全文、`naming/misreadable_words.md` を読み、`docs/` の各群の file の名前を一覧した。
見つかった事実: `docs/common_standard/` には `function_migration_policy.md` だけがある。`misreadable_words.md` は「design」だけを持ち、候補の語は載っていない。`placement` は `docs/agent_execution_standards/skill_placement.md` が使い、そこでの「置き場」は agent が skill を探す directory を指す。
範囲内で見つからなかったこと: 候補の名前を初見の人に読ませた結果（`naming/reverse_translation.md` の検算は、この案を示す時点では、書き手が自分で当てただけである）。

##### 判断: a を推す

c は照らす手掛かりを、d は読み違えやすい語を名前にする。a と b は中身の置き場を名指し、隣の file との揃いで a を推す。

#### 提案0へのフィードバック（論点24）

**結果:** 推す案 a で合意（論点22・論点24・論点11 を一緒に示した返事）

> OK

まとめて示した時の「ok」として、示した三つの論点の推す案（論点11 は仮決め）への合意と読む。

### 決定（論点24）

置き場の範囲を照らす規範の file を、`docs/common_standard/content_placement_policy.md`（中身の置き場の規範）と名付ける。

選んだ理由: 中身（content）をどこに置くか（placement）の規範と初見で読め、照らし方を変えても名前は変わらない。同じ directory の `function_migration_policy.md` と、snake_case と `_policy` の語尾で揃い、直上の directory（共通の規範）の語を重ねない。別の群の `docs/agent_execution_standards/skill_placement.md` は、agent が skill を見つけられる directory への置き方で、扱う物が違う。

採らなかった案と理由:

- `content_placement.md`: 隣の `function_migration_policy.md` の `_policy` と揃わない。
- `promised_scope_policy.md`: 何の約束の範囲か名前だけでは分からず、照らす手掛かりを名指して、何を決める規範か（置き場）を名指さない。
- `container_scope_policy.md`: 開発の文脈では、container が Docker 等の container と読まれる。

## 論点25: 前の決定を引く script を走らせたかと、上位の決定への一行を、hook がどう照らすか

**ステータス:** 決定

**親論点:** 論点10

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及 中: 照らし方で、書き手が論点を立てる時の手順と、止めた理由の文（論点18）が変わる。他は小。判定した回: イテレーション0）

**依存先:** 論点10（script の出し方と、検討記録に書く形が決まれば、何を照らすかを決められる）、論点8（「開いた」と数える道具の呼び出しが決まれば、script の結果を開いたことをどう数えるかを決められる）

### イテレーション0（論点25）: 照らし方を問う

#### 提案0（論点25）

問い: hook は、論点の最初の案（または認識合わせ）を示す chat で、前の決定を引く script を走らせたかと、上位 10 件の決定への一行（使う・関係しない）を、どう照らすか。

##### 照らす節

論点10 の決定で、論点の最初の回の検討記録に次の節を置く。

```text
##### 前の決定（script の結果）

- 走らせた語: hook、照らす、語、一覧、置き場、照らし方
- 当たった件数: 213
- 上位 10 件:
  1. `.design-records/YYYY/YYYYMM/YYYYMMDD-slug/task-design-discussion.md` の論点7（題）: 関係しない（〔理由〕）
  2. `.design-records/YYYY/YYYYMM/YYYYMMDD-slug/task-design-discussion.md` の論点3（題）: 使う（〔何に〕）
  …
- 11 件目から: 203 件
```

##### 困ること

引き渡し入力の 4 の原因は、前の決定を探すか、どの語で探すかを書き手が決めていたことである。節の形だけを照らすと、書き手は script を走らせずに、または題の語を外して走らせて、節を埋められる。

##### 比べる基準

1. 書き手が、題の語を外して走らせたこと、または走らせずに節を埋めたことを止められるか。
2. 応答のたびに動く負荷が小さいか。
3. 書き手が語を足して走らせた時に止めないか（論点10 の決定: 書き手は語を足せる）。

##### 案

a. （推奨）初めて案か認識合わせを示す論点（示す回が 0）ごとに、hook が次を照らす。

- 検討記録に「前の決定（script の結果）」の節があるか。
- 節の「走らせた語」が、題から機械で取れる語を全部含むか。
- hook が「走らせた語」で script を走らせ直し、上位 10 件が節の 10 行と同じか。
- 10 行の一つずつに「使う（…）」か「関係しない（…）」があり、括弧の中が空でないか。
- 基準1: 語を外せば語の照らしで、走らせずに書けば 10 行の照らしで止める。
- 基準2: 走らせ直しは、初めて案を示す論点がある応答だけで動く。技術検証の Python の版で、plugin repository（`.design-records/` の Markdown 843 件）で 1.5 秒、利用先 repository（275 件）で 0.5 秒かかった（この機械での一回）。
- 基準3: 足した語も「走らせた語」に書けば、同じ語で走らせ直すため止めない。

b. 節の形（節があるか、10 行に「使う」か「関係しない」があるか）だけを照らす。

- 基準1: 止められない。基準2: 走らせ直さない。基準3: 止めない。

c. session の記録で、script を走らせたか（Bash の command に script の path と題がある）と、節の形を照らす。

- 基準1: 走らせずに書いたことは止める。題を変えて（語を外して）走らせた時は、command の題が論点の題と違うことで止められるが、節の 10 行が出力と同じかは照らせない。
- 基準2: 走らせ直さない。基準3: 止めない。

a を推す。決め手は、引き渡し入力の 4 の原因（書き手が語を決める）を、題の語の照らしと走らせ直しで止められることである。負荷は、初めて案を示す論点がある応答だけにかかる。

##### この提案に含めないもの

- task-design が骨格を書く前に依頼の題で走らせたか。骨格を示す chat は論点を示す chat ではないため、論点4 の決定で照らさない。
- 応答のたびに動く負荷の上限（`design.md` の runtime の TBD）。
- 止めた理由の文の形（論点18）。

#### 検討記録（論点25・イテレーション0）

##### 調査: 走らせ直しにかかる時間

問い: hook が前の決定を引く script を走らせ直すと、一回にどれだけかかるか。
方法: 技術検証の Python の版（[spike/prior-decision-search/find.py](../spike/prior-decision-search/find.py)）を、論点19 の元の題（hook が照らす語の一覧の置き場と照らし方）で、plugin repository と利用先 repository の `.design-records/` に一回ずつ走らせ、かかった時間を測った（この機械は 4 core）。
見つかった事実:

- plugin repository: `.design-records/` の Markdown 843 件で 1.48 秒。
- 利用先 repository: 275 件で 0.51 秒。
- node の版はまだ無く、node で書いた時の時間は測っていない。

##### 前の決定

- 論点10 の決定: 語の取り方、引く範囲、並べ方、上位 10 件の出し方、検討記録への入れ方（走らせた語、当たった件数、上位 10 件の一つずつに「使う」か「関係しない」を一行）、書き手は語を足せるが外せないこと。
- 論点8 の決定: 「開いた」と数える道具の呼び出し。script の出力に決定の全文が出るため、上位 10 件は script を走らせたことで読んだと見る。
- `.design-records/` に、hook が照らす項目を決めた前の作業は無い（論点5 の検討記録で探した）。

##### 判断: a を推す

節の形だけでは、引き渡し入力の 4 の原因が残る。走らせ直しは決まった語で同じ結果を出すため、節の 10 行が script の出力どおりかを照らせる。時間は、初めて案を示す論点がある応答だけにかかる。

#### 提案0へのフィードバック（論点25）

**結果:** 推す案 a で合意（論点19・論点25・論点30 を一緒に示した返事の「25ok」）

> 19,30について、各語についてルールベースでやろうとしている？ 事もあろうに大言語モデルが？
> これが解決したとして「口」しかカバーできないじゃん
>
> 25ok

### 決定（論点25）

hook は、初めて案か認識合わせを示す論点（示す回が 0）ごとに、次を照らす。

- その回の検討記録に「前の決定（script の結果）」の節があるか（論点10 の決定の形）。
- 節の「走らせた語」が、論点の題から機械で取れる語を全部含むか。
- hook が「走らせた語」で前の決定を引く script を走らせ直し、上位 10 件が節の 10 行と同じか。
- 10 行の一つずつに「使う（…）」か「関係しない（…）」があり、括弧の中が空でないか。

選んだ理由: 前の決定を探す決まりが効かなかったのは、探すか、どの語で探すかを書き手が決めていたためである（[引き渡し入力](../handoff-input.md) の 4）。節の形だけを照らすと、走らせずに、または題の語を外して走らせて、節を埋められる。題の語の照らしと走らせ直しで、そのどちらも止める。書き手が足した語も「走らせた語」に書けば、同じ語で走らせ直すため止めない。

この形の代償: 走らせ直しの時間が、初めて案を示す論点がある応答にかかる。技術検証の Python の版で、plugin repository（`.design-records/` の Markdown 843 件）で 1.5 秒、利用先 repository（275 件）で 0.5 秒だった（この機械での一回。node の版は測っていない）。

採らなかった案と理由:

- 節の形だけを照らす: 題の語を外して走らせた時も、走らせずに埋めた時も止められない。
- session の記録で script を題で走らせたかと、節の形を照らす: 走らせたかは分かるが、節の 10 行が出力どおりかは分からない。

含めないもの: task-design が骨格を書く前に依頼の題で走らせたか（骨格を示す chat は論点を示す chat でなく、論点4 の決定で照らさない）。応答のたびに動く負荷の上限（`design.md` の runtime の TBD）。止めた理由の文の形（論点18）。

