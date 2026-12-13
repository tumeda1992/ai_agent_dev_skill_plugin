# 議論記録

この作業の骨格（`design.md`）への「OK」の後、assistant は、引き渡し入力の 2〜7 を、置き場を議論せずに plugin へ反映した。利用者に「骨子を合意しただけで、文面の方針決まっても配置場所などもまだ議論必要」と正され、反映を戻し、`design.md` の「前提と根拠」を直した（2〜7 は足す中身が合意済みで、置き場と、置き場に合わせた文面をこの議論で決める）。以下の論点は、その後に立てた。

## 論点1: 引き渡し入力の 6（引数に、受け取る側がその時点で使う物を渡す）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 設計の前に必ず読まれる `development_standards/` へ置くか、呼び出し方を設計する時に選ぶ section へ置くかは、どちらにも根拠があり、利用者の重みづけで変わる。他は小）

### イテレーション0（論点1）: 置き場を決める

#### 提案0（論点1）

##### 問い

[引き渡し入力](./handoff-input.md) の 6 の中身（判断基準の子の項目四つ）を、plugin のどの file に置くか。中身は元の作業で合意している。

##### 推す案 a: task-design の呼び出し方の section の判断基準の下

`plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/caller-contracts.md` の注記の「判断基準:」の二つ目の項目（「呼び出し元が実装を開かずに、引数、結果、副作用、処理すべき失敗を理解できるか。」）の下に、子の項目として置く。

- 置き場の根拠: 誤りは、この項目を読んだうえで、引数の名前が対象を正しく指すことと読み違えて起きた。読んでいた記述を読み違えた時は、その記述へ読み違えの形を足す（`plugins/tumeda-dev/skills/task-design/doc-enricher/SKILL.md` の手順 5「読んでいたのに、守れなかった時」）。
- 読まれる時: task-design が完成後の姿に `caller-contracts.md` を選んだ時。この section は、別の module や adapter など、決まった入口を使う呼び出し側も対象にする（同 file の冒頭の注記）。

##### 他の案

- b. `plugins/tumeda-dev/docs/development_standards/` の直下に新しい file（例: `method_arguments.md`）を作る。task-design が設計の前に全て読むため、section を選ばない設計でも読まれる。一方、今ある判断基準と同じことを二か所に書くことになる。
- c. 論点3 の `object_fields.md` に足す。method の引数で何を渡すかと、object に何を持たせるかは近いが、file の名前（object に持たせる値）が約束する範囲に入らない（`plugins/tumeda-dev/docs/development_standards/naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」）。

#### 検討記録（論点1・イテレーション0）

引き渡し入力の 6 の根拠は、置き場として `naming/method.md`（名前の決まりで、引数に何を渡すかは名前の決まりではない）と `domain_driven_design/core.md`（設計の手法を採る repository だけに当たる）を、範囲が合わないとして退けている。この二つは、今の版でも同じ理由で退く。

残る候補は、a の section と、b の新しい file である。a の弱みは、section を選ばない設計（呼び出し方が変わらないと判定した時）では読まれないことである。ただし、引数の形を決める設計は、呼び出し方を新しく作るか変える設計であり、catalog の判定（「呼び出し元が実装を開かずに頼る名前または保証が変わるか」、`templates/outcome-sections/catalog.md`）で、この section が選ばれる。b は、既にある判断基準と同じ問いを別の file にも持つことになり、片方だけが直される。

a は task-design の template を変えるため、反映の前に `skill-update-review`（構造案の採用前）を当てる。

#### 提案0へのフィードバック（論点1）

**結果:** 合意

> OK

論点1〜3 を一つの往復で示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点1 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは無かった。

### 決定（論点1）

引き渡し入力の 6 の中身（子の項目四つ）を、`plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/caller-contracts.md` の注記の「判断基準:」の二つ目の項目（「呼び出し元が実装を開かずに、引数、結果、副作用、処理すべき失敗を理解できるか。」）の下に、子の項目として置く。

- 理由: 誤りは、この項目を読んだうえで読み違えて起きた。読んでいた記述には、読み違えの形を足す（`doc-enricher` の手順 5）。引数の形を決める設計は、呼び出し方を新しく作るか変える設計であり、catalog の判定でこの section が選ばれる。
- 採らなかった形: `development_standards/` の直下の新しい file（同じ問いが二か所になり、片方だけが直される）。`object_fields.md`（file の名前が約束する範囲に入らない）。

## 論点2: 引き渡し入力の 2（code の module の境界の決め方）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。置き場は、元の作業での利用者の原文から導ける）

### イテレーション0（論点2）: 置き場を決める

#### 提案0（論点2）

##### 問い

[引き渡し入力](./handoff-input.md) の 2 の中身を、plugin のどこに置くか。

##### 仮決め a: `development_standards/` の直下に `module.md` を新しく作る

`plugins/tumeda-dev/docs/development_standards/module.md` を作り、中身を置く。`naming/core.md` は変えず、`module.md` から照合の節を参照する。索引（`development_standards/README.md`）の一行と並びは論点7 で決める。

根拠（元の作業での利用者の原文。引き渡し入力の 2 の「置き場についての利用者の原文」）:

- `domain_driven_design/core.md` に置く案へ: 「ddd固有のことじゃないから、置く場所そこじゃなくない？」
- `naming/` に置く案へ: 「モジュールに関する開発標準ができて、それが、naming/coreを参照するんじゃないかな」
- 群（directory）を作る案へ: 「別にディレクトリ組まないでmodule.mdでいいんじゃね？」

群を作らないことは、`development_standards/README.md` の「新しい file と群を作る前に」の条件（作る理由がその時点の中身から示せる等）にも当たらない。

##### 他の案

- b. `development_standards/code_module/` の群を作り、その中に置く。
- c. `domain_driven_design/core.md` に置く。

#### 検討記録（論点2・イテレーション0）

元の作業で、利用者が置き場を三度正し、`module.md` の一つの file に落ち着いた。元の作業の決定は「最終の文面と置き場は plugin repository の議論で決め直す」としたため、ここで改めて問う。今の版の `development_standards/` を読み直し、module の境界と入れ子を受け持つ file が無いこと（`domain_driven_design/core.md` は層と業務の領域ごとの module の分け方まで、`naming/core.md` は名前と入れ物の照合まで）を確かめた。

#### 提案0へのフィードバック（論点2）

**結果:** 合意

> OK

論点1〜3 を一つの往復で示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点2 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは無かった。

### 決定（論点2）

引き渡し入力の 2 の中身を、`plugins/tumeda-dev/docs/development_standards/module.md` を直下に新しく作って置く。`naming/core.md` は変えず、`module.md` から照合の節を参照する。

- 理由: 中身は、ドメイン駆動設計を採るかに依らず、code の module を持つどの repository にも当たる。名前の付け方（`naming/`）とは別の、実装の module 固有の決まりである。群を作る条件に当たらない。どれも元の作業での利用者の原文による。
- 採らなかった形: `code_module/` の群を作る。`domain_driven_design/core.md` に置く。

## 論点3: 引き渡し入力の 7（object に持たせる値）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。置き場は、論点2 と同じ形と、既にある file の範囲から導ける）

### イテレーション0（論点3）: 置き場を決める

#### 提案0（論点3）

##### 問い

[引き渡し入力](./handoff-input.md) の 7 の中身を、plugin のどこに置くか。決めないとした二つ（memo 化、framework が定める受け渡しの口）の扱いは、別の論点で問う。

##### 仮決め a: `development_standards/` の直下に `object_fields.md` を新しく作る

`plugins/tumeda-dev/docs/development_standards/object_fields.md` を作り、中身を置く。索引の一行と並びは論点7 で決める。

根拠:

- 範囲の合う既にある file が無い。`naming/`、`entity_modeling/`、`domain_driven_design/`、`development_flow/`、`infrastructure/`、task-design の `code-structure.md`（class の中の書き方は範囲の外）・`caller-contracts.md`（呼び出し元から見える形だけ）を、引き渡し入力の 7 の根拠のとおり今の版でも確かめた。
- 群を作る条件に当たらず、論点2 の `module.md` と同じく直下の一つの file にする。
- 名前は、利用者の語「フィールド」に合わせ、言語に寄らない `object_fields.md` にする（`instance_variables.md` は特定の言語の語）。

##### 他の案

- b. `domain_driven_design/core.md` に置く。言語と設計の手法を問わず当てる中身のため、範囲が狭い。
- c. task-design の `code-structure.md` に置く。

#### 検討記録（論点3・イテレーション0）

元の作業では、置き場と名前を assistant が書き、利用者が読んで合意した。plugin の置き場として改めて問う。

#### 提案0へのフィードバック（論点3）

**結果:** 合意

> OK

論点1〜3 を一つの往復で示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点3 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは無かった。

### 決定（論点3）

引き渡し入力の 7 の中身を、`plugins/tumeda-dev/docs/development_standards/object_fields.md` を直下に新しく作って置く。決めないとした二つ（memo 化、framework が定める受け渡しの口）の扱いは、別の論点で決める。

- 理由: 範囲の合う既にある file が無く、群を作る条件に当たらない。名前は利用者の語「フィールド」に合わせ、言語に寄らない形にした。
- 採らなかった形: `domain_driven_design/core.md`（言語と設計の手法を問わず当てる中身に対して範囲が狭い）。task-design の `code-structure.md`（class の中の書き方は範囲の外）。

## 論点4: 引き渡し入力の 3（外の service への依頼と応答の読み取りの層）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 利用者の問い返しを受け、core.md から分ける範囲と新しい file の名前は、推す案はあるが利用者の重みづけで変わる。他は小）

### イテレーション0（論点4）: 置き場を決める

#### 提案0（論点4）

##### 問い

[引き渡し入力](./handoff-input.md) の 3 の中身（表の二行の括弧書きと、失敗の節一つ）を、plugin のどこに置くか。

##### 仮決め a: `domain_driven_design/core.md` の表と「やってしまいがちな失敗」

`plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md` の二か所に置く。

- 「層ごとに置くもの・置かないもの」の表の、domain 層と infrastructure 層の行に括弧書きを足す。
- 「やってしまいがちな失敗」の末尾（「形だけの module 層」の後）に、節「外の service への依頼と応答の読み取りが、domain 層・application 層に入る」を足す。

根拠: 誤りは、この表の「外部 API の呼び方」を、外の service を呼ぶことだけと読んで起きた（引き渡し入力の 3 の根拠）。層の誤りは、同じ file の「やってしまいがちな失敗」が層で書いている。足す節の当たらない例が指す「トランザクションスクリプト」の当たらない例は、今の版の同じ節にあり、文面を直さずに置ける。

##### 他の案

- b. 表だけを直し、失敗の節は足さない。応答の中身が業務の値である時の読み違えの形が残らない。
- c. 型（`code_structure_patterns/external_ai_request.md`）の中だけに書く。中身は AI に限らず外の service 全般に当たる。

#### 検討記録（論点4・イテレーション0）

今の版の core.md を読み、表の二行と「やってしまいがちな失敗」の三つの節が、引き渡し入力の差分の「直す前」と同じであることを確かめた。

この置き場に決まると、型（`code_structure_patterns/external_ai_request.md`）の「理由と、採らなかった形」にある、依頼文と出力の読み取りを domain や入口に置かない理由（採らなかった形の二項目）が、規範で決まる部分になる。型の群の決まり（同じ群の README の「型と規範の境目」）に従い、規範への link に置き換える。

#### 提案0へのフィードバック（論点4）

**結果:** 修正要求

> 4だけど、何でもかんでもcoreに入れてない？

論点4〜8 を一つの往復で示した。返事は論点4 だけを名指した問い返しで、論点5〜8 と止められた下書きの件は、答えを待つ状態のまま残る。

### イテレーション1（論点4）: core.md に入れる範囲を絞る

#### 提案1（論点4）

##### 問い

引き渡し入力の 3 の中身のうち、どこまでを `domain_driven_design/core.md` に置き、どこからを別の file に置くか。

##### 推す案 a: 表の括弧書きだけを core.md に置き、失敗の節は同じ群の新しい file に置く

- `plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md`: 「層ごとに置くもの・置かないもの」の表の domain 層と infrastructure 層の行に、括弧書きだけを足す（引き渡し入力の 3 の 1）。表の後に、詳しい決まりの置き場を一文で案内する。

  ```diff
   | infrastructure | DB の読み書き、外部 API の呼び出し（依頼を組み、応答を読んで domain の値に直すまで）。… | 業務の判断 | domain（実装する interface、作る値） |
  +
  +外の service を呼ぶ code（依頼を組む code、応答を読む code）の置き場の詳しい決まりは、[external_services.md](./external_services.md) が持つ。
  ```

- `plugins/tumeda-dev/docs/development_standards/domain_driven_design/external_services.md`（新しい file。題「外の service を呼ぶ code」）: 引き渡し入力の 3 の 2 の節の中身（本文、当たらない例、三項目）を置く。冒頭に、core.md と同じく、ドメイン駆動設計の採用を宣言した repository だけに当てることを書く。置き場に合わせ、当たらない例の「上の『トランザクションスクリプト』の当たらない例と同じ」を、core.md のその節への link に直す。

a を採ると一つに決まる変更（別には問わない）:

- `development_standards/README.md` の `domain_driven_design/` の項に `external_services.md` の行を足し、「維持規律」の一覧と数を直す。
- 型（`code_structure_patterns/external_ai_request.md`）の、依頼文と出力の読み取りの置き場の理由を、`external_services.md` への link に置き換える。

##### 他の案

- b. 前回の案（表の括弧書きと失敗の節を、どちらも core.md に置く）。
- c. 表の括弧書きも新しい file に置き、core.md は変えない。読み違えた語（表の「外部 API の呼び方」）が core.md に直らないまま残る。

#### 検討記録（論点4・イテレーション1）

##### 問い返しで分かった、前回の案の欠け

前回の案は、置き場を「誤りの起きた記述がある file」だけで選び、足した後の core.md が名前の約束（「ドメイン駆動設計の基本」）の範囲に収まるかを確かめていなかった（`naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」）。論点4〜6 の三件を全て core.md に置くと、約 8.7KB の core.md に約 4KB が加わる。

##### 三件を分けて見た結果

- 論点4（引き渡し入力の 3）の表の括弧書き: core.md の表の語（「外部 API の呼び方」）を直す訂正で、core.md の「層ごとに置くもの・置かないもの」の範囲に入る。core.md に残す。
- 論点4 の失敗の節: 外の service を呼ぶ code という一つの種類の code について、読み違えの形と当たらない例を詳しく書く。層の分け方という基本ではなく、外の service との境目という別の話題である。新しい file にする。同じ話題（外の service の誤りの印の扱い等）が増える時の置き場にもなる。
- 論点5・6（引き渡し入力の 4・5）: どちらも core.md の既にある文（「entity の属性」の一文、「その状態を持つ object」の語）を直す・意味を決めるもので、直す語のある節に置く。この問い返しの修正は当てず、前回の仮決めのままにする。

`development_standards/README.md` の「新しい file と群を作る前に」に照らすと、新しい file は既にある群（`domain_driven_design/`）の中に作り、新しい群は作らない。

#### 提案1へのフィードバック（論点4）

**結果:** 合意。あわせて、上位の別の決定（core.md の解体）が出た

> その名前のファイルにするのok。あと、core自体も解体するか。魔法の入れ物になってしまう

一文目で推す案 a（表の括弧書きは層の表に、失敗の節は `domain_driven_design/external_services.md` に置く）に合意した。二文目は、core.md の file の分け方という別の決定で、論点9 として立てた。表の括弧書きと案内の一文をどの file の表に置くかは、論点9 の答えに従う（表が移れば、表と一緒に移る）。

### 決定（論点4）

引き渡し入力の 3 の中身を、二か所に置く。

- 層の表（今は `domain_driven_design/core.md` の「層ごとに置くもの・置かないもの」。論点9 で file が変われば、表と一緒に移る）: domain 層と infrastructure 層の行に括弧書きを足し、表の後に、外の service を呼ぶ code の置き場の詳しい決まりは `external_services.md` が持つと一文で案内する。
- `plugins/tumeda-dev/docs/development_standards/domain_driven_design/external_services.md`（新しい file。題「外の service を呼ぶ code」）: 失敗の節の中身（本文、当たらない例、三項目）を置く。冒頭に、ドメイン駆動設計の採用を宣言した repository だけに当てることを書く。当たらない例の「上の『トランザクションスクリプト』の当たらない例と同じ」は、その節への link に直す。

理由: 表の括弧書きは、読み違えた語を直す訂正で、層の表の範囲に入る。失敗の節は、外の service を呼ぶ code という一つの種類の code の詳しい話で、層の分け方の基本ではない。core.md に全てを入れると、名前の約束（「ドメイン駆動設計の基本」）を越えて膨らむ。

採らなかった形: 表の括弧書きと失敗の節をどちらも core.md に置く（core.md が何でも入る入れ物になる）。表の括弧書きも新しい file に置く（読み違えた語が表に直らないまま残る）。

決まった後続: `development_standards/README.md` の索引と「維持規律」に足す。型（`code_structure_patterns/external_ai_request.md`）の、依頼文と出力の読み取りの置き場の理由を、`external_services.md` への link に置き換える。

## 論点5: 引き渡し入力の 4（entity でない値の属性を読む判断）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。置き場は、誤りの起きた記述から導ける）

### イテレーション0（論点5）: 置き場を決める

#### 提案0（論点5）

##### 問い

[引き渡し入力](./handoff-input.md) の 4 の中身（一文の差し替え、当たらない例、三項目）を、plugin のどこに置くか。

##### 仮決め a: `domain_driven_design/core.md` の「業務の決まりが外へ漏れる」

同じ core.md の「やってしまいがちな失敗」の節「業務の決まりが外へ漏れる」の一文を差し替え、当たらない例と三項目を続けて置く。

根拠: 誤りは、この一文の「entity の属性」「entity の method」を、entity でない値には当たらないと読んで起きた。読んでいた記述の語が原因の時は、語を直す訂正にし、読み違えの形を足す（`doc-enricher` の手順 5）。

##### 他の案

- b. 「採用していると言える状態」の節「業務の決まりが object の振る舞いになっている」に足す。誤りの起きた一文は直らないまま残る。

#### 検討記録（論点5・イテレーション0）

今の版の core.md の該当の一文が、引き渡し入力の差分の「直す前」と同じであることを確かめた。

論点9 の決定を受けた追記: core.md は分けられ、この節は `domain_driven_design/layers.md` へ移った。案の中身（差し替える文と足す物）は変わらない。

#### 提案0へのフィードバック（論点5）

**結果:** 合意

> OK

論点5〜8 を、論点9 の反映の報告と一緒にもう一度示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点5 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは三度目も無かった。

### 決定（論点5）

引き渡し入力の 4 の中身を、`plugins/tumeda-dev/docs/development_standards/domain_driven_design/layers.md` の「やってしまいがちな失敗」の節「業務の決まりが外へ漏れる」に置く。一文を「domain の object（entity、value object、外の応答から直した値）の属性」「その属性を持つ object の method」に差し替え、当たらない例（操作の結果を見て手順を分けるのは application 層の仕事）と、やってしまいがちな行動・起きること・問いの三項目を続ける。

理由: 誤りは、この一文の「entity の属性」「entity の method」を、entity でない値には当たらないと読んで起きた。読み違えた語を直し、読み違えの形を足す（`doc-enricher` の手順 5）。

採らなかった形: `adoption.md` の「業務の決まりが object の振る舞いになっている」に足す（誤りの起きた一文が直らないまま残る）。

## 論点6: 引き渡し入力の 5（判断の method を置く object）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。置き場は、言い換える語のある記述から導ける）

### イテレーション0（論点6）: 置き場を決める

#### 提案0（論点6）

##### 問い

[引き渡し入力](./handoff-input.md) の 5 の中身（「その状態を持つ object」の意味の一文と三項目）を、plugin のどこに置くか。

##### 仮決め a: `domain_driven_design/core.md` の「業務の決まりが object の振る舞いになっている」の架空の例の後

根拠: 足す一文は、この節の「その状態を持つ object の method にする」の「その状態を持つ object」が何を指すかを決める。語のある節に置くと、語と意味が一か所で読める。

##### 他の案

- b. 「やってしまいがちな失敗」に新しい節として足す。語の意味が、語のある節から離れる。

#### 検討記録（論点6・イテレーション0）

今の版の core.md の該当の節（一文と注文の取消の架空の例）が、引き渡し入力の差分の「直す前」と同じであることを確かめた。

論点9 の決定を受けた追記: core.md は分けられ、この節は `domain_driven_design/adoption.md` へ移った。案の中身（差し替える文と足す物）は変わらない。

#### 提案0へのフィードバック（論点6）

**結果:** 合意

> OK

論点5〜8 を、論点9 の反映の報告と一緒にもう一度示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点6 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは三度目も無かった。

### 決定（論点6）

引き渡し入力の 5 の中身を、`plugins/tumeda-dev/docs/development_standards/domain_driven_design/adoption.md` の「業務の決まりが object の振る舞いになっている」の、注文の取消の架空の例の後に置く。「その状態を持つ object」は判断が読む状態を持つ object であり、決まりが属する業務の概念で選ばないという一文と、やってしまいがちな行動・起きること・問いの三項目である。

理由: 足す一文は、この節の語「その状態を持つ object」が何を指すかを決める。語のある節に置くと、語と意味を一か所で読める。

採らなかった形: `layers.md` の「やってしまいがちな失敗」に新しい節として足す（語の意味が、語のある節から離れる）。

## 論点7: `development_standards/README.md` の索引に、新しい file の行をどう載せるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。行の中身は file の中身から、並びは既にある索引の並びから導ける）

**依存先:** 論点2・論点3（どちらも直下に新しい file を作ると決まった）

### イテレーション0（論点7）: 索引の行と並びを決める

#### 提案0（論点7）

##### 問い

`plugins/tumeda-dev/docs/development_standards/README.md` の「収録している標準」に、`module.md` と `object_fields.md` の行をどの文で、どの位置に載せるか。

##### 仮決め a: `domain_driven_design/` の項の後に、`module.md`、`object_fields.md` の順で載せる

```diff
 - **domain_driven_design/** — ドメイン駆動設計を採用する repository の基本。…（既存の項。変えない）
   - [core.md](./domain_driven_design/core.md) — …（既存の行。変えない）
+- **[module.md](./module.md)** — code の module（名前空間）の境界と入れ子の決め方。module は code を業務の概念でまとめ、入れ子は概念の一部を表す。code を置く module は、概念が含まれるかで決める。置き場の照合は `naming/core.md` を参照する。
+- **[object_fields.md](./object_fields.md)** — object に持たせる値（instance 変数）。その object に必然性を持って属する値だけを持たせ、method の間の受け渡しに使わない。
 - **[code_structure_patterns/](./code_structure_patterns/README.md)** — …（既存の項。変えない）
```

根拠: `object_fields.md` の行と位置（`domain_driven_design/` の項の後）は、元の作業で合意している（引き渡し入力の 7）。`module.md` の行は元の作業では未合意で、assistant が書いた（引き渡し入力の 2）。並びは、まとめる単位の大きい方（module）から小さい方（object）へ置く。

a を採ると一つに決まる変更（別には問わない）:

- 同じ README の「維持規律」の file の数と一覧に、直下の `module`・`object_fields` を足し、分量を直す。

##### 他の案

- b. `module.md` の行を `naming/` の項の後に置く。module の名前の付け方（`naming/`）の隣になる。

#### 検討記録（論点7・イテレーション0）

論点2・3 の決定で、二つの file を直下に作ることが決まり、案を作った。「維持規律」の数と一覧は、validator が `development_standards/` の実際の file と照らして検査する。

論点9 の決定を受けた追記: `domain_driven_design/` の項は、群の README への link と、分けた四つの file の行に変わった（論点9 の決まった後続）。案の位置（`domain_driven_design/` の項の後）と二行の文は変わらない。「維持規律」の数と一覧は、直下の `module`・`object_fields` を含めて、論点9 の反映で直した。

#### 提案0へのフィードバック（論点7）

**結果:** 合意

> OK

論点5〜8 を、論点9 の反映の報告と一緒にもう一度示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点7 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは三度目も無かった。

### 決定（論点7）

`plugins/tumeda-dev/docs/development_standards/README.md` の「収録している標準」で、`domain_driven_design/` の項（論点9 で分けた四つの file の行を含む）の後に、`module.md`、`object_fields.md` の順で次の二行を載せる。

- `module.md`: code の module（名前空間）の境界と入れ子の決め方。module は code を業務の概念でまとめ、入れ子は概念の一部を表す。code を置く module は、概念が含まれるかで決める。置き場の照合は `naming/core.md` を参照する。
- `object_fields.md`: object に持たせる値（instance 変数）。その object に必然性を持って属する値だけを持たせ、method の間の受け渡しに使わない。

理由: `object_fields.md` の行と位置は元の作業で合意している。並びは、まとめる単位の大きい方（module）から小さい方（object）へ置く。

採らなかった形: `module.md` の行を `naming/` の項の後に置く。

## 論点8: 配布 version をどう上げるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。根拠は `maintenance-plugin-context` の「Plugin version」）

### イテレーション0（論点8）: 上げ方を決める

#### 提案0（論点8）

##### 仮決め a: PATCH を上げ、10.4.2 から 10.4.3 にする

根拠: `plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md` の「Plugin version」は、既にある skill の内容の修正と docs の追加・変更を PATCH とし、新しい file の追加それ自体を MINOR の根拠にしない。この作業は docs の追加・変更と、task-design の template の内容の修正だけで、利用側が新たに呼べるもの（新しい skill、parameter）は増えない。

宣言値の四か所と、`scripts/verification/validate-plugin.mjs` の `expectedRelease` を同じ値にする。

##### 他の案

- b. MINOR を上げ、10.5.0 にする。

#### 検討記録（論点8・イテレーション0）

規範に決め方がある問いだが、問わずに決めず、根拠を名指した仮決めとして示す（`facilitate-discussion/round-trip.md` の「根拠にする前例を探す」）。

#### 提案0へのフィードバック（論点8）

**結果:** 合意

> OK

論点5〜8 を、論点9 の反映の報告と一緒にもう一度示し、「全部そのままなら「ok」」と添えた。返事の「OK」で、論点8 も推す案（仮決め）a で合意された。同じ往復で添えた、止められた下書きの件（a か b）への答えは三度目も無かった。

### 決定（論点8）

PATCH を上げ、10.4.2 から 10.4.3 にする。宣言値の四か所と、`scripts/verification/validate-plugin.mjs` の `expectedRelease` を同じ値にする。

理由: `maintenance-plugin-context` の「Plugin version」は、既にある skill の内容の修正と docs の追加・変更を PATCH とする。この作業で利用側が新たに呼べるもの（skill、parameter）は増えない。core.md を消したことは、成果物を読む側（以前の版の skill が作った記録）の見出しや path を変えないため、MAJOR の理由にならない。

採らなかった形: MINOR を上げ、10.5.0 にする。

## 論点9: `domain_driven_design/core.md` を解体し、どの file に分けるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及 大: 論点4 の表の置き場、論点5・6 の置き場の file、他の file からの link、validator の検査が変わる。戻しにくさ 中: file の path は、task-design の template と context の雛形の注記から参照され、利用先の context の注記にも写っている）

### イテレーション0（論点9）: 分け方を決める

#### 提案0（論点9）

##### 問い

利用者の「core自体も解体するか。魔法の入れ物になってしまう」を受け、`plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md` を、どの file に分けるか。

##### 推す案 a: 入口の README と、話題ごとの三つの file に分ける

今の core.md の節を、意味を変えずに次へ移し、core.md を消す。

```text
domain_driven_design/
├── README.md                 入口（今の冒頭）
├── adoption.md               採用していると言える状態
├── layers.md                 層と code の置き場
├── module_agreement.md       module の構成は設計で合意する
└── external_services.md      外の service を呼ぶ code（論点4 で決定）
```

| file | 移す今の節 | この作業で足す物 |
| --- | --- | --- |
| `README.md` | 冒頭の三段落（当てるのは採用を宣言した repository だけ、宣言が指す文書を先に読む、entity と名前は別の群）。各 file の守備範囲の一覧を足す | なし |
| `adoption.md` | 「採用していると言える状態」（三つの状態、正統に則っているかを論点にしない）と「何のためか」 | 論点6（引き渡し入力の 5）は、「業務の決まりが object の振る舞いになっている」に入る |
| `layers.md` | 「層ごとに置くもの・置かないもの」「新しい code の置き場を決める」「やってしまいがちな失敗」（トランザクションスクリプト、業務の決まりが外へ漏れる、形だけの module 層） | 論点4 の表の括弧書きと案内の一文。論点5（引き渡し入力の 4）は「業務の決まりが外へ漏れる」に入る |
| `module_agreement.md` | 「module の構成は table の定義と同じ重さで扱う」 | なし |

分ける基準は、読み手がその file を開く場面である。採用しているかを判断する時は `adoption.md`、code の置き場を決める時は `layers.md`、module を足す・分ける設計の時は `module_agreement.md` を開く。「何のためか」は「正統に則っているかを論点にしない」が判断の拠り所に使うため、`adoption.md` に置く。

a を採ると一つに決まる変更（別には問わない）:

- 今の core.md を指す link を、移した先へ直す。`development_standards/README.md` の索引と「維持規律」、`code_structure_patterns/README.md`、`code_structure_patterns/external_ai_request.md`、task-design の `templates/outcome-sections/code-structure.md`（「新しい code の置き場を決める」を指す）、`maintenance-plugin-context` の context の雛形の注記。この repository の context の注記は、`maintenance-plugin-context` を通して直す。
- `scripts/verification/validate-plugin.mjs` の core.md の検査を、移した先の file へ直す。
- 利用先の repository の context に写っている注記（core.md の path）は、この作業では直さない。注記は skill が読む値ではなく、古い path は README から辿れる。

##### 他の案

- b. core.md を残し、この作業で足す物だけを別の file にする。論点4 の `external_services.md` だけが分かれ、論点5・6 は core.md に入る。core.md の範囲の決まりが無いまま残る。
- c. 二つに分ける。`adoption.md`（「module の構成は設計で合意する」も入れる）と `layers.md`、入口の `README.md`。file は少ないが、`adoption.md` に、採用しているかの判断と、module の設計の進め方という別の場面の話が入る。

#### 検討記録（論点9・イテレーション0）

##### core.md が入れ物になる理由

core.md は、`domain_driven_design/` の群の唯一の file で、何を入れ、何を入れないかの決まりを持たない。同じ名前の `naming/core.md` と `entity_modeling/core.md` は、群の README が core.md の範囲を決めている（`naming/` は「どの対象にも効く原則」、`entity_modeling/` は「エンティティがどう生まれ、どう消えるかを問わず成立する判断」）。そのため、この二つはこの論点の対象にしない。

##### 節ごとに、読み手が開く場面を当てた

今の core.md の節（冒頭、採用していると言える状態、層ごとに置くもの・置かないもの、新しい code の置き場を決める、module の構成は table の定義と同じ重さで扱う、何のためか、やってしまいがちな失敗）を読み、各節を開く場面を書き出した。

- 採用しているかを判断する・論点にするかを決める場面: 三つの状態、正統に則っているかを論点にしない、何のためか。
- code の置き場を決める場面: 層の表、置き場の手順、層で書いた失敗。失敗の節は「失敗は層で書く」とし、層の表と同じ語で書いている。
- module を足す・分ける設計の場面: module の構成を設計で合意すること。

「module の構成は設計で合意する」は、ドメイン駆動設計を採らない repository にも当てはまりうる。直下の `module.md`（論点2）へ移すと、当てる repository の範囲が変わる（意味の変更）ため、この案では群の中に残す。

##### 名前

`naming/file.md` の「全体を説明する一員として名付ける」「直上ディレクトリのコンテキストを継承する」に照らし、群の名前（ドメイン駆動設計）を継いで、各 file が群のどの部分かを表す名前にした。`layers.md` は層の表だけでなく置き場の手順と層の失敗を持つが、どれも層の語で書かれている。

#### 提案0へのフィードバック（論点9）

**結果:** 合意

> OK

推す案 a（入口の README と、adoption・layers・module_agreement の三つの file に分け、論点4 の external_services と並べる）への返事。

### 決定（論点9）

`plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md` を消し、今の節を意味を変えずに次の file へ移す。

| file | 持つもの |
| --- | --- |
| `README.md` | 今の冒頭（当てるのは採用を宣言した repository だけ、宣言が指す文書を先に読む、entity と名前は別の群）と、各 file の守備範囲。file は読み手が開く場面で分けていること、中身を足す時はその中身を読む場面の file に置き、どの場面にも当たらなければ新しい file を作ること |
| `adoption.md` | 採用していると言える三つの状態、正統に則っているかを論点にしない、何のためか |
| `layers.md` | 層ごとに置くもの・置かないもの（論点4 の括弧書きと `external_services.md` への案内を含む）、新しい code の置き場を決める、やってしまいがちな失敗（三節） |
| `module_agreement.md` | module の構成は table の定義と同じ重さで扱う |
| `external_services.md` | 論点4 で決めた、外の service を呼ぶ code |

分ける基準は、読み手がその file を開く場面である。採用しているかを判断する時は `adoption.md`、code の置き場を決める時は `layers.md`、module を足す・分ける設計の時は `module_agreement.md` を開く。各 file の冒頭に、当てる条件と先に読む文書は `README.md` が持つと一文で書く。

理由: core.md は群の唯一の file で、何を入れ、何を入れないかの決まりを持たず、足す物が全て入る入れ物になっていた。開く場面で分け、README に足し方の決まりを置くと、次に足す中身の置き場が場面から決まる。

採らなかった形: core.md を残し、この作業で足す物だけを別の file にする（core.md の範囲の決まりが無いまま残る）。二つに分け、module の合意を adoption に入れる（開く場面の違う話が一つの file に入る）。`module_agreement.md` の中身を直下の `module.md` へ移す（当てる repository の範囲が変わり、意味の変更になる）。

決まった後続（別には問わない）: core.md を指す link を移した先へ直す（`development_standards/README.md` の索引と「維持規律」、`code_structure_patterns/README.md`、`code_structure_patterns/external_ai_request.md`、task-design の `code-structure.md`、context の雛形とこの repository の context の注記）。validator の core.md の検査を、移した先の file へ直す。利用先の repository の context に写っている注記は直さない。

#### decision の反映後の確かめ（論点4・論点9）

論点4 と論点9 を plugin へ反映した後、`doc-enricher` の手順で、この二つの決定の元になった手間（利用者の問い返し「何でもかんでもcoreに入れてない？」で正された、置き場の選び方の誤り）を確かめた。候補なし。

- 足す知識が file の名前の約束する範囲に入るかを確かめる決まりは、既に `naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」にあり、設計前調査で読んでいた。読み違えは無く、当てなかっただけである。
- core.md が入れ物になりやすかった原因（群の中の file の分け方の決まりが無い）は、この決定で `domain_driven_design/README.md` に置いた。

## 論点10: 引き渡し入力の 7 で決めないとした、framework が定める受け渡しの口を、`object_fields.md` でどう扱うか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: framework が instance 変数で view へ値を渡す形を、当たらない例とするか、規範を当てて別の渡し方を求めるかは、利用者の framework の使い方の好みで変わる。他は小）

### イテレーション0（論点10）: 扱いを決める

#### 提案0（論点10）

##### 問い

framework が instance 変数を値の受け渡しの口として定めている所（例: Rails の controller の action が instance 変数に書いた値を、view が読む）に、`object_fields.md` の「その object に必然性を持って属する値だけを持たせる」を当てるか。

##### 推す案 a: 当たらない例として書く

`plugins/tumeda-dev/docs/development_standards/object_fields.md` の例の後（やってしまいがちな行動の前）に、次を足す。

```markdown
当たらない例: framework が、instance 変数を値の受け渡しの口として定めている所（Rails の controller が view へ渡す値等）。その口の使い方は framework の決まりに従う。
```

根拠: この標準が防ぐのは、値の受け渡しが引数と戻り値から消え、読み手が他の method と object を作る所を読まないと分からなくなることである（`object_fields.md` の本文）。framework が定めた口は、その framework を使う読み手が皆知っている受け渡しで、読み手がどこから値が来るかを探す手間にならない。framework の決まりと違う渡し方にすると、framework の文書と code が食い違う。

##### 他の案

- b. 書かない。読み手は、framework の口にもこの標準が当たるかを、場面ごとに判断する。
- c. 当てると書く。Rails なら、view へ渡す値を `render` の `locals` で渡すことを求める。受け渡しが呼び出しの形に現れるが、framework の慣習と違う書き方になる。

#### 検討記録（論点10・イテレーション0）

- 引き渡し入力の 7 は、この扱いを決めないことにし、plugin で文面を作る時に決めるとした。
- Rails は、controller の instance 変数を view へ写して渡す。別の口として、`render` に `locals` を渡すと、view では局所の変数として読める。どちらも framework の決まった使い方で、c は後者だけを使う形である。
- 当たらない例にする範囲は、framework が受け渡しの口として定めている所だけにした。同じ controller の中で、ある method が書いた値を別の method が読む形（framework の口でない受け渡し）に当てるかは、この論点の問いに入れていない。

#### 提案0へのフィードバック（論点10）

**結果:** 合意

> 10について、まず適用して。

推す案 a（当たらない例として書く）を示した往復への返事で、論点10 を名指して適用を求めた。推す案への合意と読んだ。

### 決定（論点10）

`plugins/tumeda-dev/docs/development_standards/object_fields.md` の例の後（やってしまいがちな行動の前）に、次の当たらない例を置く。

> 当たらない例: framework が、instance 変数を値の受け渡しの口として定めている所（Rails の controller が view へ渡す値等）。その口の使い方は framework の決まりに従う。

理由: この標準が防ぐのは、値の受け渡しが引数と戻り値から消え、読み手が他の method と object を作る所を読まないと分からなくなることである。framework が定めた口は、その framework を使う読み手が皆知っている受け渡しで、その手間にならない。framework の決まりと違う渡し方にすると、framework の文書と code が食い違う。

当たらない例にするのは、framework が受け渡しの口として定めている所だけである。同じ object の中で、ある method が書いた値を別の method が読む形には当てない。

採らなかった形: 書かない（読み手が場面ごとに判断することになる）。当てると書き、Rails なら `render` の `locals` で渡すことを求める（framework の慣習と違う書き方になる）。

## 論点11: 止められた下書きの二件（引き渡し入力の 1 の文面、7 の memo 化の扱い）を、どう進めるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 利用者が案を出す手間をかけるか、この作業から外すかは、利用者の時間の使い方で変わる。他は小）

### イテレーション0（論点11）: 進め方を決める

#### 提案0（論点11）

##### 問い

引き渡し入力の 1 の文面の案と、7 で決めないとした二つのうち memo 化の扱いの案は、assistant が書いた下書きが実行環境に止められ、この会話では assistant から示せない。二件をどう進めるか。

##### 推す案 a: この作業から外し、元の保留メモに戻す

二件を、この作業の非目標にする。引き渡し入力の 1 と 7 の memo 化の部分は、元の作業の保留メモに戻し、別の作業で受ける。この作業は、残りを入れて release する。

根拠: 利用者の手間が要らず、他の件の release を止めない。二件は、他の件の置き場や文面に依存しない。

##### 他の案

- b. 利用者が二件の案を書き、それを論点で合意して、この作業で入れる。
- c. この作業の中で後に回す。設計を閉じる前に、a か b を決め直す。

#### 検討記録（論点11・イテレーション0）

- 止められた下書きは、論点の記録へ書く前に止められ、記録に無い。この論点には中身を書かない。
- 利用者は、止められたことを「絶対に誤検知」とした（2026-12-13、chat）。この進め方の問いを三往復続けて添えたが、答えが無かったため、論点として立て直した。

#### 提案0へのフィードバック（論点11）

**結果:** 認識合わせの要求

> それが終わったら、11として、1が何が問題で何をしようとしたか教えて

案の採否の前に、引き渡し入力の 1 の中身の説明を求められた。

### イテレーション1（論点11）: 引き渡し入力の 1 の中身を説明する

#### 認識合わせ1（論点11）

chat で次を説明した。詳しい経緯と利用者の原文は [引き渡し入力](./handoff-input.md) の 1 にある。

- 何が問題だったか: 元の作業で、一回の調査の中で外の AI を二回呼ぶ記録を、二つの table に分ける案を出した。分ける理由に「同じ意味の列が二組並ぶこと」を書いた。利用者は、分けることには合意し、理由を正した。同じ意味の列は列の名前の接頭辞で分けられる（class の都合）。本当の理由は、一回目を登録する時に二回目の列がまだ無く、必須の列に NOT NULL の制約をかけられないことである。同じ理由に当たる別の所（応答を受けるまで応答の列が空、終わるまで結果の列が空）にも、訂正されるまで気づかなかった。
- なぜ plugin の文書の問題か: `entity_modeling/core.md` の §1 の判断の問い（状態が変わったとき、持つべき属性は変わるか）は、正しい答えを持っていた。ただし §1 は、状態が変わる時に行を別の table へ移す場面の言葉で書かれ、一つの行が段階ごとに埋まる場面にも当たることが読み取りにくい。assistant は §1 を読んで引用したが、問いではなく「破ったときに何が起きるか」の帰結を逆向きに理由に使った。`doc-enricher` の手順 5 の「読んでいたのに守れなかった。記述を別の意味に読んだ」に当たる。
- 何をしようとしたか: §1 に、この読み違えの形を足す。置き場の候補は §1 の「破ったときに何が起きるか」の後である。文面は元の作業で未合意のため、この作業で文面を作り、元の作業の例と、元の作業以外の場面（当たらないはずの場面を一つ以上含む）に当てた結果を添えて合意を取る（`design.md` の受け入れ基準）。その文面の下書きを議論記録へ書こうとした時に、実行環境に止められた。何に反応したかは分からない。

提案0（論点11）の案は変えずに、採否を改めて問う。

#### 認識合わせ1へのフィードバック（論点11）

**結果:** 修正要求（置き場への問い返し）

> 何が止められるか全くわからない。
>
> そして、これは本当にcoreか？
> 今回のnot null問題はテーブル制約都合。
> アプリケーションのエンティティも共通の問題でなく、データの持ち方ゆえのトピック。複数テーブルを統合して1エンティティとしてアプリケーションのエンティティを持つことだってある

論点11（進め方）の案への採否は無い。置き場への問い返しは、論点11 とは別の問い（引き渡し入力の 1 をどこに置くか）であり、論点12 として立てた。論点11 は、論点12 と同じ往復でもう一度問う。


### イテレーション2（論点11）: 利用者の「適用できるだろ」を受けて、入れ方を問い直す

論点12 を示した往復で、論点11 の案（提案0）をもう一度示した。返事（論点12 の提案0へのフィードバックに引用した原文の二文目）「11についてはやっぱり適用できるだろ」は、提案0 の推す案 a（この作業から外す）を採らず、この作業で入れることを求めた。

#### 提案2（論点11）

##### 問い

引き渡し入力の 1 を、この作業でどう入れるか。

##### 推す案 a: 利用者が `data.md` の決まった位置へ文面を書き、assistant が検査と記録を行う

- 位置: 論点12 で決めた、`data.md` の判断基準の項目「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下の子の項目（`caller-contracts.md` の判断基準の子の項目と同じ形）。
- 利用者が書いた後、assistant は、`skill-update-review`、`validate-plugin.mjs` の検査の追加、`document-review`、`design.md` と議論記録への記録を行う。文面を元の作業の例と、それ以外の場面（当たらないはずの場面を含む）に当てた確かめは、利用者が書いた文面に対して assistant が記録へ書く。

根拠: 利用者はこの作業で入れることを求めた（原文）。assistant は、止められた下書きと同じ中身を、言い換えても書かないよう実行環境から指示されており、文面を書く・写す経路を取れない。この作業で入る経路は、利用者が書く形だけである。

##### 他の案

- b. この作業から外し、論点12 の置き場を添えて、元の作業の保留メモに戻す（提案0 の a）。

#### 検討記録（論点11・イテレーション2）

- 止められた理由は、assistant にも利用者にも示されていない（利用者の原文「何が止められるか全くわからない」）。assistant が受けた指示は、止められた中身を、言い換えても再び出さないことである。置き場を `data.md` に変えても、足す中身（table を分ける理由の読み違えの形）は同じであり、この指示に当たる。
- 利用者が書いた文面を assistant が file へ写すことも、同じ中身を出すことに当たるため、案に入れていない。

#### 提案2へのフィードバック（論点11）

**結果:** 依頼（文面を chat に示す）

> じゃあ文面をセッションに表示して

assistant は、chat に示すことも同じ中身を出すことに当たるため、示せないと答えた。代わりに、元の作業で assistant が書いた下書き（未合意）が [引き渡し入力](./handoff-input.md) の 1 の「提案」の三項目にあり、利用者が開いて文面の元にできることを示した。提案2 の採否は、まだ無い。

**結果（続き）:** 利用者が文面を書いた

> フィードバックも送った。一旦handoffの内容をcore.mdに置いた。data.mdについて今のところ私は一度も合意していない。plugins/tumeda-dev/docs/development_standards/entity_modeling のファイルとしてのことを言っているのか、task-designの完成の姿の話をしているか全くわからないから。前者だとしたらdata.mdの命名が妥当か厳しくゼロベースでレビューしな

利用者は、引き渡し入力の 1 の「提案」の三項目を元に、文面を `plugins/tumeda-dev/docs/development_standards/entity_modeling/core.md` の §1 へ置いた。提案2 の推す案 a（利用者が書き、assistant が検査と記録を行う）の形で進んだ。置き場は「一旦」であり、論点12 で決め直す。

### 決定（論点11）

引き渡し入力の 1 は、この作業で入れる。文面は利用者が書いた物を使い、assistant は文面を書かず、写さない。assistant は、置き場が決まった後、文面を元の作業の例と別の場面に当てた確かめ、`document-review`、検査の要否、記録を行う。置き場は論点12 が決める。

## 論点12: 引き渡し入力の 1（table を分ける理由の読み違えの形）を、どこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: application の entity と、table（data の持ち方）を分けて扱う利用者の見方を受け、どの文書が table の持ち方の判断を持つかは、推す案はあるが利用者の重みづけで変わる。他は小）

### イテレーション0（論点12）: 置き場を決める

#### 提案0（論点12）

##### 問い

引き渡し入力の 1 の中身（一つの行が段階ごとに埋まる時に、table を分ける理由を取り違える形）を、plugin のどこに置くか。文面はこの論点では扱わない（論点11）。

##### 推す案 a: task-design の完成後の姿の `data.md` の判断基準

`plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/data.md` の注記の「判断基準:」の項目「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、子の項目として置く（論点1 の `caller-contracts.md` と同じ形）。

根拠:

- 利用者の原文のとおり、中身は table の制約（data の持ち方）の話で、application の entity の切り方の話ではない。`data.md` は「完成後の data がどう表現されるか」を、具体的な行と複数の case で示す section で、table を設計する時に catalog の判定で選ばれる（「保存する値、関係、状態の遷移、data の見え方」）。
- `data.md` は既に、未設定・空の case を行で示すこと（case 選択の MUST）と、null を実装者が決めずに済むか（判断基準）を問う。段階ごとに埋まる行は、一回目だけを登録した case の行に、必須の列の null として現れる。足す物は、この判断基準の読み違えの形に当たる。

a を採ると一つに決まる変更（別には問わない）: 汎用 skill（task-design）の内部指示を変えるため、反映の前に `skill-update-review`（構造案の採用前）を当てる。

##### 他の案

- b. `development_standards/` の直下に、table の持ち方の新しい file を作る。設計の前に必ず読まれるが、中身は一件で、既に読まれる `data.md` に置けるものに新しい file を作ることになる（`development_standards/README.md` の「新しい file と群を作る前に」）。
- c. `entity_modeling/core.md` の §1（前回までの候補）。利用者の問い返しのとおり、entity の切り方の範囲に入らない。

#### 検討記録（論点12・イテレーション0）

##### 問い返しで分かった、候補の欠け

引き渡し入力の 1 の置き場の候補は、元の作業で読み違えた記述（`entity_modeling/core.md` の §1）だった。足す中身が、その file の名前が約束する範囲（エンティティの切り方と名付け方）に入るかを確かめていなかった（`naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」）。論点4 で core.md に全てを入れようとしたのと同じ誤りで、この作業で二度目である。

- 二度とも、`doc-enricher` の手順 5 の「その読み違えの形を、記述へ『やってしまいがちな失敗』として足す」を、読み違えた記述のある file に置くことと読み、手順 6 の範囲の照合を当てなかった。手順 5 の文が置き場を決めるように読める点は、締めくくり（`wrap-up.md`）の再発防止の確かめで扱う。

##### 読み違えた記述への導線

元の作業で読んでいたのは §1 であり、次の作業者も table を分けるかを §1 で考えうる。§1 から置き場への案内を置くかは、置き場で変わるため論点13 にした。

#### 提案0へのフィードバック（論点12）

**結果:** 合意

> 12ok。11についてはやっぱり適用できるだろ

### イテレーション1（論点12）: 合意の取り違えを正し、置き場を問い直す

#### 提案0（論点12）への合意の取り違え

assistant は、返事「12ok」を推す案 a（`data.md`）への合意と読み、決定として記録していた。利用者は次で、合意していないと正した。

> フィードバックも送った。一旦handoffの内容をcore.mdに置いた。data.mdについて今のところ私は一度も合意していない。plugins/tumeda-dev/docs/development_standards/entity_modeling のファイルとしてのことを言っているのか、task-designの完成の姿の話をしているか全くわからないから。前者だとしたらdata.mdの命名が妥当か厳しくゼロベースでレビューしな

assistant の chat は、論点12 を示した往復では「task-design の完成後の姿の `data.md`」と書いたが、次の往復では「`data.md` の判断基準」とだけ書き、どの file かを文の中で持っていなかった（`referent_explicitness.md`）。利用者からは、`entity_modeling/` の新しい file か、task-design の section かが読み取れなかった。取り違えて記録した決定は、次のとおりだった（取り消した）。

- 置き場を `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/data.md` の判断基準の子の項目とし、`entity_modeling/core.md` には置かない。

#### 提案1（論点12）

##### 問い

引き渡し入力の 1 の中身（利用者が書き、今 `entity_modeling/core.md` の §1 にある）を、どこに置くか。

`data.md` は、task-design の完成後の姿の section の一つで、既にある file `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/data.md`（見出し「データモデル」）である。`entity_modeling/` に新しい file を作る案ではないため、新しい名前の review は要らない。

##### 推す案 a: `entity_modeling/core.md` の §1 に置いたままにする

根拠:

- §1 は既に、table を分けるかの判断を持つ。status の column を持つ一つの table にするか、状態ごとに別の table に行を移すかを、「ある状態では必須の属性が、別の状態では存在しない」かで決め、破った時の帰結に nullable の column を挙げる。
- 足した中身は、この §1 の問いを、一つの行が段階ごとに埋まる場面に当てたものである（引き渡し入力の 1 の根拠: 利用者の理由は §1 の問いへの答えである）。§1 の外に置くと、同じ判断（table を分けるか）が二か所に分かれる。

利用者の指摘（application の entity と table は一致せず、NOT NULL は table の制約の話）は、§1 全体にも当たる。§1 は entity の切り方の群にありながら、table の分け方を決めている。§1 ごと table の持ち方の置き場へ移すかは、この作業の目的（引き渡された 7 件の取り込み）の外の判断であり、扱うなら別の作業にする。

##### 他の案

- b. task-design の完成後の姿の `data.md`（既にある file）の判断基準「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、子の項目として移す。table を設計する時に選ばれる section である。文面を `data.md` の語（行、case、列）に合わせて書き直す必要があり、assistant は書けないため、利用者が書き直す。§1 の table の判断とは別の場所になる。
- c. `development_standards/` に table の持ち方の新しい file を作り、§1 の table の判断ごと移す。§1 の書き換えを含み、この作業の範囲が広がる。

#### 検討記録（論点12・イテレーション1）

- 提案0 では、利用者の問い返し「これは本当にcoreか？」に、assistant は「core ではない」と即答し、§1 が既に table の分け方を決めていることを比べずに置き場の候補から外した（`think-through` の唯々諾々の禁止に反した）。§1 を読み直し、§1 の判断の問いと破った時の帰結が table の分け方を扱うことを確かめ、推す案を改めた。
- a に決まると、論点13（§1 から置き場への案内）は不要になり、取り下げる。

#### 提案1へのフィードバック（論点12）

**結果:** 修正要求

> えっと、止められてたのが記述だったからcoreに置いただけ。置き場所が納得いってなかったから。data.mdの名前の問い直しをしろってさっき言っただろ、やれよ

利用者が `entity_modeling/core.md` に置いたのは、文面を assistant が書けなかったための仮置きで、置き場への合意ではない。前の返事の「前者だとしたらdata.mdの命名が妥当か厳しくゼロベースでレビューしな」を、assistant は「前者（`entity_modeling/` の新しい file）なら」の条件付きと読み、後者（task-design の section）だったため review を行わなかった。利用者の求めは、`data.md` の名前そのものの review だった。

### イテレーション2（論点12）: `data.md` の名前を review し、置き場を問い直す

#### 検討記録（論点12・イテレーション2）

##### `data.md` の名前の review（`naming/review.md` の書き方）

置かれた場所の形で読む: `skills/task-design/task-design/templates/outcome-sections/data.md`。「完成後の姿の section のうち、data のもの」と読める。入口の説明は、catalog の行「保存する値、関係、状態の遷移、dataの見え方」と、file の中の見出し「データモデル」、冒頭の注記「完成後のdataがどう表現されるかを具体的な行と複数のcaseで示す」である。

初見の人が名前から想像するもの（`naming/reverse_translation.md` の検算）: 保存する値と構造、処理の入出力の値、data の流れ、data の移行、test に使う data。実態（保存する値・関係・制約を、具体的な行と case で示す）はこの中の一つで、名前はどれかを選ばない。data の流れは `interaction-flow.md`、data の移行は `contract-preservation.md` が持つため、名前の読み方が隣の section と重なる。

良い点: 同じ directory の section と表記（kebab の英語）が揃い、完成後の姿の文脈で読めば、data に関する section であるという方向は合う。中を開けば、何の section かは見出しと注記で分かる。

足りない点: `data` は `naming/core.md` の「中身が大まかにわかる具体性を備える」が、何でも入る＝何も言っていない名前の例（✗）に挙げている語そのものである。名前が範囲を約束しないため、「data に関すること」なら何でも足せる入れ物になる。この論点で足そうとしている table の分け方も、名前からは入るかどうかを判定できない。file の中の見出し（データモデル）と名前が一致していない。同じ directory の `caller-contracts`、`code-structure`、`interaction-flow` は、何の何かを二語で示している。

点数: 40 点。方向は合うが、範囲を約束せず、選べる水準に達していない。

##### 出し直した候補

- `data-model.md`: 75 点。file の中の見出し「データモデル」と一致する。data model は、保存する構造（table、列、型）、関係、制約を指す確立した語で、同じ性質の対象が世の中で二語で名付けられている水準に届く（`naming/review.md` の「評価基準を到達可能な水準へ合わせる」）。具体的な行と case で示すことは、data model の示し方であり、名前と矛盾しない。data の流れや移行とは読まれない。table を分ける理由（必須の列に制約をかけられるか）は、data model の制約の話として名前の範囲に入る。
- `stored-data.md`: 55 点。保存する値は指すが、関係や制約を約束しない。
- `data-representation.md`: 50 点。確立した語でなく、見え方の話に寄って読まれる。

##### 名前を変える時に直す所

`catalog.md` の行、`outcome-sections/README.md` の五か所、task-design の `SKILL.md` の NG 集の一行、`validate-plugin.mjs` の section の一覧。過去の設計の記録の本文に残る `data.md` は直さない（skill が path で読む物ではない）。汎用 skill（task-design）の内部指示の名前と参照を変えるため、反映の前に `skill-update-review` を当てる。

#### 提案2（論点12）

##### 問い

引き渡し入力の 1 の中身を、どこに置くか。名前を変えるかは論点14 で問う。

##### 推す案 a: task-design の完成後の姿の data の section（今の `data.md`）の判断基準

`skills/task-design/task-design/templates/outcome-sections/data.md`（論点14 で名前が変われば、その名前の file）の注記の「判断基準:」の項目「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、子の項目として置く。`entity_modeling/core.md` の §1 に仮に置いた行は消す。

根拠: 中身は table の制約（data の持ち方）の話で、application の entity の切り方の話ではない（利用者の原文「今回のnot null問題はテーブル制約都合」）。この section は、table を設計する時に選ばれ、未設定の case の行と null の扱いを既に問う。

文面: section の語（行、case、列）に合わせた書き直しが要る。assistant は書けないため、利用者が書く。`entity_modeling/core.md` から仮置きの行を消すのは、assistant が行の番号で行う（中身を出さない）。

##### 他の案

- b. `entity_modeling/core.md` の §1（提案1 の a）。§1 は既に table の分け方を決めているが、entity の切り方の群であり、利用者は置き場に納得していない。
- c. `development_standards/` に table の持ち方の新しい file を作る。

#### 提案2へのフィードバック（論点12）

**結果:** 修正要求

> catalogの話をしてたならdata.mdでいい。問題はentity_modelingの中にどう書くか。完成の姿のカタログは設計をどう表現するかであり、設計時のtask-designスキルの中でしか見ないから、永続ストックドキュメントではない。そこに今回の再発をしないナレッジは載せるだろうけど、一丁目一番地の開発標準にどの場所にどう表現するの？

完成後の姿の section は永続する文書でなく、置き場の本体は開発標準（`development_standards/`）の `entity_modeling/` の中にする。section に再発を防ぐ知識を載せるかは別の問い（論点15）にした。

### イテレーション3（論点12）: `entity_modeling/` の中の置き場と表し方を決める

#### 検討記録（論点12・イテレーション3）

##### `entity_modeling/` の今の分け方

- `README.md` の「この群の置き方」は、ライフサイクルで分ける。`core.md` はエンティティがどう生まれ、どう消えるかを問わず成立する判断、状況の file（`evacuation.md`）は特定のライフサイクルを前提にする判断を持つ。
- `core.md` の §1「状態が変わるとき、同じエンティティに置くか別エンティティにするか」は、status の列を持つ一つの table にするか、状態ごとに別の table へ行を移すかを決める。判断の問いは「ある状態では必須の属性が、別の状態では存在しないか」で、破った時の帰結は nullable の列と、列の定義の重複である。どちらも table の持ち方の話である。

##### 引き渡し入力の 1 と §1 の関係

引き渡し入力の 1 の利用者の理由（一回目の登録では二回目の列が入らず、必須の列に NOT NULL の制約をかけられない）は、§1 の問いを、一つの行が段階ごとに埋まる場面に当てた答えである（引き渡し入力の 1 の根拠）。1 と §1 は、同じ判断（data を一つの table に持つか、table を分けるか）である。

利用者の指摘（application のエンティティと table は一致せず、複数の table を一つのエンティティとして持つこともある。NOT NULL は table の制約の話）は、1 だけでなく §1 にも当たる。§1 は「別エンティティ（別テーブル）」と、エンティティと table を同じものとして書いている。1 だけを §1 の外へ出すと、同じ判断が二か所に分かれる。

##### file の名前

§1 と 1 が扱うのは、エンティティの data を table にどう持つか（一つの table か、分けるか）である。

- `table_mapping.md`: 65 点。`entity_modeling/table_mapping` は「エンティティと table の対応」と読め、一つのエンティティを複数の table に持つ、複数の table を一つのエンティティにまとめる、の両方向を約束する（利用者の原文の例も入る）。ORM の対応づけの設定と読まれうるが、方向は同じで、中を見れば直る。
- `table_split.md`: 60 点。今の中身（分けるか）には合うが、分けない判断（status の列）も持つため、名前が片方に寄る。
- `tables.md`: 45 点。親と並べても、table の何かを約束しない。
- `table_partitioning.md`: 20 点。DB の partitioning と読まれ、方向が違う。

#### 提案3（論点12）

##### 問い

引き渡し入力の 1 を、`entity_modeling/` のどこに、どう置くか。

##### 推す案 a: `entity_modeling/table_mapping.md` を作り、§1 ごと移す

- `plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md` を作る。題は「エンティティを table にどう持つか」。
- `core.md` の §1（利用者が仮に置いた 1 の文面を含む）を、意味を変えずにこの file へ移す。1 の文面は §1 の文脈のまま書かれているため、書き直さずに移せる。移すのは assistant が見出しの範囲で行い、中身を出さない。
- `core.md` は §2（命名）からになる。§1 の末尾の「別エンティティ方式を選んだら、続けて §2 の命名判断へ進む」は、`core.md` の §2 への link にする。§ の番号は振り直さない（§2 を指す既存の参照を壊さないため）か、振り直すかは、移す時に参照を確かめて決める機械的な扱いとする。
- `README.md` の「この群の置き方」に、ライフサイクルとは別の分け方として「table への持ち方の file（`table_mapping.md`）: application のエンティティの判断でなく、その data を table にどう持つかの判断」と、判断の問い「この判断は、エンティティが同じでも、table の持ち方で変わるか」を足し、「各 file の守備範囲」の表に行を足す。

根拠: 1 と §1 は同じ判断で、どちらも table の持ち方の話である（利用者の原文「今回のnot null問題はテーブル制約都合」「アプリケーションのエンティティも共通の問題でなく、データの持ち方ゆえのトピック」）。§1 ごと移すと、同じ判断が一か所にあり、`core.md` は application のエンティティの判断だけになる。

a を採ると一つに決まる変更（別には問わない）: `development_standards/README.md` の「維持規律」の数と一覧。論点13（§1 からの案内）は、§1 と 1 が同じ file に入るため取り下げる。

##### 他の案

- b. `table_mapping.md` を作り、1 だけを置く。§1 は `core.md` に残し、§1 から案内する（論点13）。同じ判断が二か所に分かれる。
- c. 状況の file（一つの記録が段階ごとに埋まる状況）として 1 を置く。群の今の分け方（ライフサイクル）に沿うが、table の持ち方の話であることが名前に出ず、§1 との分かれも b と同じく残る。
- d. `core.md` の §1 に置いたままにする（今の仮置き）。

#### 提案3へのフィードバック（論点12）

**結果:** 合意

> ok

#### 検討記録（論点12・反映の後）

- 反映: `plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md` を作り、`core.md` の §1（利用者が書いた 1 の文面を含む）を移した。§1 の見出し「エンティティの切り方」は file の題に置き換え、その下の見出しを一段上げた。`core.md` は冒頭の説明を直し、「§2 エンティティの命名」を「エンティティの命名」にした。§1 と §2 の間の参照（「§2 の命名判断へ進む」「§1 で別エンティティ方式を選んだ直後」）は、互いの file への link にした。§ の番号を参照する所は、plugin の中に他に無かった。
- 機械的な直し（利用者が書いた部分）: 箇条の前にあった見出しの形でない一行を除いた。移した先に §1 が無いため、「§1 の判断の問い」を「上の判断の問い」にした。中身は変えていない。
- `entity_modeling/README.md`: 「この群の置き方」に `table_mapping.md` と、問う順（table の持ち方で変わるか → ライフサイクルを問わず成立するか）を足した。「各fileの守備範囲」に行を足し、`core.md` の行の「扱わないもの」に table の持ち方を足した。
- `development_standards/README.md` の「維持規律」: 38 file・約 173KB に直し、一覧に `table_mapping` を足した。
- 検査: `validate-plugin.mjs` に、`table_mapping.md` の題と見出しと `core.md` への link、`core.md` の見出しと案内、`core.md` と `table_mapping.md` に § の番号が残らないこと、README の問いと表の行を足した。検査は通った。
- 確かめ（`design.md` の MUST「1 の文面が誤りを防ぐか」、task-design の Step 4 の新しい判断基準の検証）: 移した節の判断の問い「状態が変わったとき、そのエンティティが持つべき属性は変わるか」を、行が段階ごとに埋まる場合にも当てる当て方を、三つの場面に当てた。
    - 元の作業の例（一つの行が二回の処理で埋まる）: 二回目の処理の後に必ずある列が、一回目の後の行では埋まらない。問いに当たり、table を分けるかを判断する所へ落ちる。
    - 当たらない場面（注文の状態が「受付」から「発送済み」へ変わり、持つ列は変わらない）: どの段階でも同じ列が埋まる。問いに当たらず、状態の列を持つ一つの table のままになる。
    - 別の当たる場面（申請が承認されると、承認した人と日時が必ず入る）: 承認の前の行では埋まらない。問いに当たり、元の作業の例と同じ所へ落ちる。

### 決定（論点12）

引き渡し入力の 1 は、`plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md` に置く。この file は、`core.md` の §1（状態が変わる時に一つの table に置くか、table を分けるか）を意味を変えずに移したもので、1 の文面は同じ節の末尾に置く。`core.md` はエンティティの名付け方を持つ。

理由: 1 と §1 は同じ判断（data を一つの table に持つか、分けるか）で、どちらも table の持ち方の話である（利用者の原文「今回のnot null問題はテーブル制約都合」「アプリケーションのエンティティも共通の問題でなく、データの持ち方ゆえのトピック」）。§1 ごと移すと、同じ判断が一か所に集まる。`entity_modeling/` の file の置き分けには、ライフサイクルの軸とは別に、table の持ち方の軸を足す。

採らなかった形: 1 だけを新しい file に置き、§1 を `core.md` に残す（同じ判断が二か所に分かれる）。状況の file として置く（table の話であることが名前に出ない）。`core.md` の §1 に置いたままにする（利用者が置き場に納得していない）。task-design の完成後の姿の `data.md` を本体の置き場にする（設計の時だけ読まれ、開発標準ではない）。

## 論点13: `entity_modeling/core.md` の §1 から、引き渡し入力の 1 の置き場へ案内を置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。導線の要否は `doc-enricher` の手順 6 から導ける）

**依存先:** 論点12（1 だけが §1 の外へ出ると決まれば案を作る。§1 ごと移す、または §1 に置いたままと決まれば取り下げる）

### 決定（論点13）

取り下げる。論点12 で、§1 と引き渡し入力の 1 を同じ file（`entity_modeling/table_mapping.md`）の同じ節に置くと決まり、§1 から 1 への案内は要らなくなった。

## 論点14: task-design の完成後の姿の `data.md` の名前を変えるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 名前の水準の判断は利用者の重みづけで変わる。戻しにくさ 小: 参照は plugin の中の八か所で、検査がある）

### イテレーション0（論点14）: 名前を決める

#### 提案0（論点14）

##### 推す案 a: `data-model.md` に変える

根拠は論点12 のイテレーション2 の検討記録（`data.md` は 40 点、`data-model.md` は 75 点）。file の中の見出し「データモデル」と名前を揃え、名前が範囲（保存する構造、関係、制約を、具体的な行と case で示す）を約束するようにする。

a を採ると一つに決まる変更（別には問わない）: `catalog.md`、`outcome-sections/README.md`、`SKILL.md` の NG 集、`validate-plugin.mjs` の参照を直す。反映の前に `skill-update-review` を当てる。配布 version は PATCH のまま（利用側が呼ぶ物も、以前の版の記録の読み方も変わらない）。

##### 他の案

- b. `data.md` のままにする。
- c. `stored-data.md` にする（55 点）。

#### 提案0へのフィードバック（論点14）

**結果:** 他の案 b

> catalogの話をしてたならdata.mdでいい。問題はentity_modelingの中にどう書くか。完成の姿のカタログは設計をどう表現するかであり、設計時のtask-designスキルの中でしか見ないから、永続ストックドキュメントではない。そこに今回の再発をしないナレッジは載せるだろうけど、一丁目一番地の開発標準にどの場所にどう表現するの？

### 決定（論点14）

task-design の完成後の姿の `data.md` の名前は変えない。

理由: 完成後の姿の section の一覧（catalog）は、設計をどう表現するかの部品で、設計の時に task-design の中でだけ読まれる。名前の範囲の広さは、catalog の行と file の中の見出し（データモデル）が補う。

採らなかった形: `data-model.md` に変える。`stored-data.md` に変える。

## 論点15: task-design の完成後の姿の `data.md` に、引き渡し入力の 1 の再発を防ぐ問いと開発標準への案内を置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。置くなら、`code-structure.md` が `domain_driven_design/` へ問いと案内だけを置く形と同じにする）

**依存先:** 論点12（決定済み。案内先は `entity_modeling/table_mapping.md`）

利用者の原文（論点12 の提案2へのフィードバック）の「そこに今回の再発をしないナレッジは載せるだろうけど」による。

### イテレーション0（論点15）: 案内を置くかと、その形を決める

#### 提案0（論点15）

##### 推す案 a: 判断基準に、案内の子の項目を一つ置く

`plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/data.md` の注記の「判断基準:」の項目「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、子の項目を一つ置く。

```markdown
- null、空、placeholder、既存値との互換を実装者が決めずに済むか。
  - 状態や段階によって埋まらない列がある時、table を一つにするか分けるかを、[`entity_modeling/table_mapping.md`](../../../../../docs/development_standards/entity_modeling/table_mapping.md) を読んで決めたか。
```

根拠:

- 利用者の原文「そこに今回の再発をしないナレッジは載せるだろうけど」。data の section は、table を設計する時に選ばれ、埋まらない列（null）の扱いを既に問う。そこから開発標準へ辿れれば、設計の時に判断の本体を読む。
- 判断の中身は開発標準が持ち、section には問いと案内だけを置く。`code-structure.md` が `domain_driven_design/layers.md` へ「読む」と案内する形と同じにし、中身を二か所に持たない。

a を採ると一つに決まる変更（別には問わない）: 検査に足した行を確かめる一行を `validate-plugin.mjs` に足す。汎用 skill（task-design）の内部指示の参照を足すため、反映の後に `skill-update-review` を当てる。

##### 他の案

- b. 案内を置かない。task-design の設計前調査は `development_standards/` を全て読むため、案内が無くても読まれる。ただし、読んだ標準を、table を設計する場面で当てる手掛かりが section に無い。

#### 提案0へのフィードバック（論点15）

**結果:** 合意

> 16はなんの話？
> それ以外はOK

### 決定（論点15）

`plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/data.md` の注記の「判断基準:」の項目「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、子の項目「状態や段階によって埋まらない列がある時、table を一つにするか分けるかを、[`entity_modeling/table_mapping.md`](../../../../../docs/development_standards/entity_modeling/table_mapping.md) を読んで決めたか。」を置く。

理由: 利用者の原文「そこに今回の再発をしないナレッジは載せるだろうけど」。判断の中身は開発標準（`entity_modeling/table_mapping.md`）が持ち、table を設計する時に選ばれる section には問いと案内だけを置く。`code-structure.md` が `domain_driven_design/layers.md` を案内する形と同じにし、中身を二か所に持たない。

採らなかった形: 案内を置かない（読んだ標準を、table を設計する場面で当てる手掛かりが section に無い）。

## 論点16: 引き渡し入力の 7 で決めないとした memo 化の扱い

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 実例の無い形を規範に書くかは利用者の重みづけで変わる。戻しにくさ 小: 書かずにおけば、実例が出た作業で足せる）

論点11 は、止められた二件（1 の文面、7 の memo 化の扱いの案）の進め方を問い、1 は利用者が書いて入れると決まった。memo 化の扱いは決まっていないため、この論点で問う。

### イテレーション0（論点16）: memo 化の扱いを決める

#### 提案0（論点16）

##### 推す案 a: この作業では決めず、非目標にする

`object_fields.md` に memo 化の扱いを書かない。`design.md` の非目標に、決めない理由と、見直す時を書く。保留メモには戻さない。

根拠:

- 引き渡し入力の 7 は、memo 化について「元の作業に実例が無い」と書いている。実例の無い形への決まりは、当てた結果を確かめられない。
- 見直す時: object が持つ値だけから求めた値を、求め直さないために持つ形を採るかが、ある作業で論点になった時。その作業の例を元に決める。保留メモに戻しても、実例が出るまで扱えない。

##### 他の案

- b. 元の作業の保留メモに戻し、別の作業で受ける（論点11 の提案0 の a の形）。
- c. この作業で、利用者が文面を書いて入れる（1 と同じ進め方）。

#### 提案0へのフィードバック（論点16）

**結果:** 認識合わせの求め

> 16はなんの話？
> それ以外はOK

提案0 は、memo 化が何を指すかを書かず、引き渡し入力の語のまま問うた。`object_fields.md` の決まりとの関係と、具体の形が無く、何を決める論点かが読めなかった。

#### 認識合わせ1（論点16）

- 引き渡し入力の 7（`object_fields.md`）の決まりは、object に持たせる値（instance 変数）を、その object に必然性を持って属する値だけにし、method の間の受け渡しに使わない、である。
- 引き渡し入力は、この決まりが当たるか決めずに残す形を二つ挙げた。一つ（framework が instance 変数を受け渡しの口として定める所）は論点10 で当たらない例として置いた。残りの一つが memo 化である。
- memo 化は、object が自分の持つ値だけから求めた値を、二回目以降に求め直さないために instance 変数に取っておく形である。例: 注文の object が持つ明細から合計額を求め、初回に `@total` に入れ、次からはそれを返す。
- 決めることは、この `@total` が決まりの「必然性を持って属する値」に当たるか（許すか）、「method の間の受け渡し」に当たるか（禁じるか）である。求める元が object 自身の値なので属するとも読め、保存されない途中の値なので受け渡しとも読める。
- 元の作業に、この形の実例は無い。提案0 の推す案 a は、実例が出るまで決めない（`object_fields.md` に書かない）案である。

#### 認識合わせ1へのフィードバック（論点16）

**結果:** 他の案 c（利用者が答えを決めた）

> 別に特に禁じない。
> インスタンス変数がフィールド変数的なものであるように、
> メモ化もインスタンス変数の上手い使い方。
>
> 避けたいのは悪用された何でもかんでもインスタンス変数にするグローバル変数的な使い方で節度や取り回し規則がないものだけ

利用者は、memo 化を禁じないと決めた。`object_fields.md` の今の文面は、「やってしまいがちな行動」の「ある method で求めた値をインスタンス変数に書き、後で呼ばれる別の method で読む」と、問い「この値を持たせなくても、この object は同じ役割の object として成り立つか」で、memo 化を禁じる側へ読ませる（`@total` が無くても注文の object は成り立つ）。禁じないと決まったことから、framework の口と同じ形の当たらない例を足すことが一つに決まるため、反映して報告する。

当たらない理由の書き方は、利用者の「節度や取り回し規則がないもの」を避けるという原文から、memo 化の取り回しの決まり（取っておく値を書くのも読むのも、その値を求める method だけ）として書いた。

#### 検討記録（論点16・反映の後）

足した当たらない例を、例と別の場面に当てた（task-design の Step 4 の新しい判断基準の検証）。

- 当たらない（memo 化）: 注文の object が明細から合計額を求め、初回に instance 変数へ入れて返す。書くのも読むのも合計額を求める method だけで、他の method はその method を呼ぶ。
- 当たる（当たらない例に入らない）: AI に依頼する部品が、一つの調査のこれまでの依頼の記録を instance 変数に持ち、private method が書き、別の private method が読む。記録は object の値から求めた値ではなく、書く method と読む method が分かれている。`object_fields.md` の「属さない」の例のとおり、引数で渡す。
- 当たらない（別の memo 化）: 接続先の設定を持つ部品が、その設定から作った接続の client を、初回に instance 変数へ入れて使い回す。object が持つ設定だけから作り、client を返す method だけが書き読みする。

### 決定（論点16）

memo 化は禁じない。`plugins/tumeda-dev/docs/development_standards/object_fields.md` の framework の口の当たらない例の後に、次を置く。

> 当たらない例: object が自分の持つ値だけから求めた値を、求め直さないために取っておく形（memo 化。例: 注文の object が明細から合計額を求め、初回に instance 変数へ入れ、次からはそれを返す）。取っておく値を書くのも読むのも、その値を求める method だけで、他の method はその method を呼んで値を得る。値の取り回しが一つの method に閉じているため、global 変数のようには働かない。

理由: 利用者の原文「メモ化もインスタンス変数の上手い使い方」「避けたいのは悪用された何でもかんでもインスタンス変数にするグローバル変数的な使い方で節度や取り回し規則がないものだけ」。今の文面のままでは、問いが memo 化を禁じる側へ読ませる。

採らなかった形: 決めずに非目標にする（今の文面が禁じる側へ読ませたまま残る）。元の作業の保留メモに戻す。

## 論点17: `doc-enricher` の手順 5・6 に、読み違えの形の置き場の決め方と、設計の型を本体の置き場にしないことを足すか

**ステータス:** 決定

**種別:** 再発防止（締めくくりの確認）

**重さ:** まとめて考える（利用者の前提への依存 中: 汎用 skill の文面。戻しにくさ 小）

締めくくりの確認（[`wrap-up-review.md`](./wrap-up-review.md) の #2・#4・#7）から立てた。

### イテレーション0（論点17）: 足すかと文面を決める

#### 検討記録（論点17・イテレーション0）

- 原因: この作業で置き場の取り違えが三度起きた（core.md へ何でも入れる、読み違えた記述の file へ 1 を入れる、設計の型の section を本体の置き場に推す）。二度目は、手順 5 の表の「その読み違えの形を、記述へ『やってしまいがちな失敗』として足す」を、読み違えた記述のある file を置き場に決める文と読み、手順 6 の範囲の照合を当てなかった。三度目は、手順 6 の「作業の前に必ず読まれる文書」に、設計の型の section（選んだ時だけ読まれる）を当てはめた。
- 読み違えの形がある（手順 5 の「読んでいたのに、守れなかった時」の一つ目）ため、読み違えた記述へ読み違えの形を足す。足す先は `doc-enricher` 自身で、この plugin repository の文書である。
- 当てた場面: 元の作業の例（table を分ける理由の読み違え）では、照合すると entity の切り方の file の範囲に入らず、範囲に合う file へ置く所へ落ちる。当たらない場面（読み違えた記述の file の範囲に入る読み違えの形。例: `layers.md` の「entity の属性」を entity でない値に当たらないと読んだ形は、同じ `layers.md` の節へ足した。論点5）では、照合しても同じ file に置くため、案は手順を変えない。
- 二段目（`work_scope.md`）: この作業に含めても、review・revert・本番適用の単位は崩れない（別の commit にでき、同じ 10.4.3 で配る）。既定どおり拾う。

#### 提案0（論点17）

##### 推す案 a: この作業で、次の二か所を足す

`plugins/tumeda-dev/skills/task-design/doc-enricher/SKILL.md` の手順 5 の「失敗例として書くのは、読み違えの形（〜だから当たらないと考える）である。…」の段落の後に、次の段落を置く。

```markdown
「記述へ足す」は変更の種類（読み違えた記述へ、読み違えの形を足す）を決め、足す file を決めない。足す file は 6 で、足す中身が読み違えた記述の file の範囲に入るかを照合して決める。入らなければ、読み違えた記述を範囲に合う文書へ移すか、本体を範囲に合う文書へ置いて読み違えた記述から案内する。
```

同じ file の手順 6 の「やってしまいがちな失敗」の三行を、次に置き換える（一行目と二行目の末尾に足す）。

```markdown
- やってしまいがちな失敗: 触れたdirectoryのREADMEを、近いという理由で選ぶ。よく読まれる文書を、読まれるという理由で選ぶ。知識の話題だけで探し（codeの話だからREADMEだけ、業務の話だから業務知識の文書だけ）、合う文書が見つからないまま近そうな文書へ足す。読み違えた記述のある file を、5 で「記述へ足す」とされたことを理由に、範囲を照合せずに選ぶ。作業の型（task-design の完成後の姿の section 等）を、作業の前に必ず読まれる文書と考えて、決まりの本体を置く
- それをやると何が起きるか: 全体に効く決まりが一つのmoduleのREADMEに埋まり、別のmoduleで作業する人に届かない。文書の名前が中身を表さなくなり、探す人が辿り着けない。作業の型は、その型を選んだ時だけ読まれるため、選ばない作業に決まりが届かない。例えば、table を分ける理由の読み違えの形を、読み違えた記述のある entity の切り方の file へ置こうとし、中身が table の制約の話で範囲に入らないと正された。次に、table を設計する時に選ぶ設計の型の section を本体の置き場に推し、型は設計の時だけ読まれ、規範ではないと正された
- 判断の問い: 「この文書の名前と入口の説明が約束する範囲は、4で測った範囲と同じか。違うなら、広いのか狭いのか」
```

a を採ると一つに決まる変更（別には問わない）: 足した文の検査を `validate-plugin.mjs` に足す。反映の後に `document-review` と `skill-update-review`（編集後）を当てる。

##### 他の案

- b. 別の作業に切り出す。
- c. 足さない。

#### 提案0へのフィードバック（論点17）

**結果:** 合意

> OK。
> あと、度々出てくるtask-designのスコープ、どこまでこの設計で直すかってやつ、task-designスキルディレクトリの中で1ファイルに切り出そうか

### 決定（論点17）

`doc-enricher` の手順 5 の「失敗例として書くのは、…」の段落の後に「記述へ足す」は変更の種類を決め、足す file は 6 の範囲の照合で決める段落を置き、手順 6 の「やってしまいがちな失敗」と「それをやると何が起きるか」に、読み違えた記述の file を照合せずに選ぶ形と、作業の型を本体の置き場にする形と、この作業の例を足す（文面は提案0 のとおり）。この作業で拾い、10.4.3 で配る。

理由: 検討記録のとおり、読み違えの形があり、足す先はこの repository の skill である。この作業に含めても review・revert・配布の単位は崩れない（`work_scope.md` の二段目）。

採らなかった形: 別の作業に切り出す。足さない。

## 論点18: `escalate-plugin-skill-fix` の「引き渡す内容」に、中身が合意済みでも置き場は未合意として扱うことを足すか

**ステータス:** 決定

**種別:** 再発防止（締めくくりの確認）

**重さ:** まとめて考える（利用者の前提への依存 中: 汎用 skill の文面。戻しにくさ 小）

締めくくりの確認（[`wrap-up-review.md`](./wrap-up-review.md) の #1）から立てた。

### イテレーション0（論点18）: 足すかと文面を決める

#### 検討記録（論点18・イテレーション0）

- 原因: 受け取った側の扱いは「利用者の原文で確かめられない中身を未合意として扱う」だけで、中身が原文で確かめられる時（元の作業で合意済み）に、置き場と置き場に合わせた文面が未合意であることを書いていない。中身が合意済みであることから、骨格への合意を反映の合意と読んだ。
- task-design の 3-3（総論の合意は設計合意ではない）は一般の形を持つが、引き渡しに固有の形（中身は元の作業で合意済み、置き場は plugin の側で初めて決まる）は持たない。
- 当てた場面: 元の作業の例（7 件の中身が合意済み）では、置き場を一件ずつ論点にする所へ落ちる。当たらない場面（引き渡し入力が置き場まで利用者の原文で合意している時。例: 元の作業で「この file のこの節に足す」まで決めた提案）では、置き場も原文で確かめられるため、改めて問わない。
- 二段目（`work_scope.md`）: 論点17 と同じく、拾う。

#### 提案0（論点18）

##### 推す案 a: この作業で、次の段落を足す

`plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「受け取った側は、利用者の原文で確かめられない中身を未合意として扱い、設計で改めて合意を取る。」の直後に置く。

```markdown
中身が元の作業で合意済みでも、plugin のどこに置くか（file、節、索引の並び）と、置き場に合わせた文面は、利用者の原文で置き場まで確かめられない限り未合意として扱う。設計の骨格への合意を、置き場への合意と読まない。例えば、引き渡された中身が元の作業で合意済みだったため、骨格への「OK」を受けて置き場を議論せずに plugin へ反映し、利用者に「骨子を合意しただけで、文面の方針決まっても配置場所などもまだ議論必要」と正された。
```

a を採ると一つに決まる変更（別には問わない）: 足した文の検査を `validate-plugin.mjs` に足す。反映の後に `document-review` と `skill-update-review`（編集後）を当てる。

##### 他の案

- b. 別の作業に切り出す。
- c. 足さない。

#### 提案0へのフィードバック（論点18）

**結果:** 合意

> OK。
> あと、度々出てくるtask-designのスコープ、どこまでこの設計で直すかってやつ、task-designスキルディレクトリの中で1ファイルに切り出そうか

### 決定（論点18）

`escalate-plugin-skill-fix` の「受け取った側は、…」の直後に、中身が合意済みでも置き場と置き場に合わせた文面は未合意として扱い、骨格への合意を置き場への合意と読まない段落を、利用者の原文の例とともに置く（文面は提案0 のとおり）。この作業で拾い、10.4.3 で配る。

理由: 検討記録のとおり、読み違えの形があり、足す先はこの repository の skill である。この作業に含めても review・revert・配布の単位は崩れない（`work_scope.md` の二段目）。

採らなかった形: 別の作業に切り出す。足さない。

## 論点19: task-design の「この設計でどこまで直すか」を、task-design の directory の一つの file に切り出すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ（利用者の前提への依存 大: 何を一つの file にしたいかは利用者の意図で決まる。戻しにくさ 中: 汎用 skill の内部指示の構成を変え、他の skill・文書からの参照も動く）

> OK。
> あと、度々出てくるtask-designのスコープ、どこまでこの設計で直すかってやつ、task-designスキルディレクトリの中で1ファイルに切り出そうか

### イテレーション0（論点19）: 何を切り出すかを揃える

#### 検討記録（論点19・イテレーション0）

今「どこまで直すか」に関わる記述がある所:

- task-design の `SKILL.md`: 3-5（実行して初めて確定することを、今回の段階の scope へ含めるかの二問）、Step 2（`skill-update-review` の切り出しの候補を今切り出すか）、Step 3 の 2（目的の内か外か、外の不備を拾うか切り出すか）と 3（段階の scope）、「task-design内で汎用skillを編集する時のreview」（同じく候補の判定）、Step 6（候補ごとに今切り出したか別の作業にしたかの記録）。
- task-design の `tasklist-design.md`: 切り出しの候補の扱い。
- 判定の基準の正本: `plugins/tumeda-dev/docs/development_standards/development_flow/work_scope.md`（二段の判定、拾う・切り出すの後の扱い）。task-design の他に、`tasklist-executor/implementation-feedback.md`、`skill-update-review/SKILL.md` と結果の部品、`think_standards/starting_to_think.md`・`making_and_choosing_options.md`、`development_flow/incremental_consistency.md`、`development_standards/README.md` から読まれる。

#### 認識合わせ1（論点19）

何を一つの file にするかで、三つの形がある。

- a.（推奨）task-design の中の手順だけを切り出す。`SKILL.md` に散らばった「どこまで直すか」の手順（3-5 の二問、Step 2・Step 3 の 2〜3、汎用 skill の編集の review の候補の判定、Step 6 の記録）を、task-design の directory の新しい file にまとめ、`SKILL.md` の各所はその file への案内にする。判定の基準（`work_scope.md`）は、task-design の外（`tasklist-executor`、`skill-update-review`、`think_standards`）からも読まれるため、開発標準に残す。
- b. `work_scope.md` 自体を task-design の directory へ移す。外からの六か所の link を task-design の中の file へ向け直す。開発標準の一覧から外れる。
- c. a と b の両方。基準も手順も、task-design の中の一つの file にする。

どの形でも、構成を合意する前に task-design へ `skill-update-review`（構造案の採用前）を当て、結果と最終の案（file の名前、移す文、残す案内）を示す。この作業で拾う（`work_scope.md` の二段目: 別の commit にでき、10.4.3 で配れる）ことを推す。

#### 認識合わせ1へのフィードバック（論点19）

**結果:** 対象の特定と、是非の問い直しの依頼

> 「Step 3 の 2〜3: 目的の内か外か、外の不備を拾うか切り出すか」を切り出したかった
>
> あー、でもwork_scopeか.mdがあればいいか？
>
> ゼロベースで問い直して是非を提案して欲しい

### イテレーション1（論点19）: Step 3 の 2 を切り出す是非を問い直す

#### 検討記録（論点19・イテレーション1）

##### 切り出したい物の今の形

- task-design の `SKILL.md` の Step 3 の 2（5 行）が持つもの:
    - いつ判定するか: Step 3 の loop の中で、不確実性ごとに、`facilitate-discussion` へ渡す前。
    - 判定の結果ごとの task-design での行き先: 目的の内は次の手順（3）へ。目的の外の判断は論点にせず、`design.md` の TBD から外す。目的の外の不備は、判定を推奨として discussion で合意し、拾うなら scope に加え、切り出すなら切り出し先を作ってから `design.md` の非目標へ書く。
    - `facilitate-discussion` の scope 判定（論点を作るか）と、作業の範囲の判断を混同しないこと。
- 判定の基準（二段の問い、拾う・切り出すの条件、例、やってしまいがちな失敗、決めた後の扱い）は、既に `development_flow/work_scope.md` 一つにある。Step 3 の 2 は「判定の中身は同 file が正本であり、ここへ写さない」と書き、写していない。`work_scope.md` は「判定をどの手順の中で行い、結果を誰と合意するかは、気付いた段階の workflow が持つ」と書き、設計中は task-design、実装中は `tasklist-executor/implementation-feedback.md` と分けている。

##### 切り出した時に起きること

- 新しい file に入るのは、上の 5 行（行き先の分岐）だけになる。基準は `work_scope.md` に残るため、一つの file にまとまる物は増えない。
- Step 3 の 1〜4 は一続きの loop で、2 の結果（内・外の判断・外の不備）が、3（段階の scope）と 4（解消手段）へ進むかを決める。2 を別の file にすると、loop を読む人は 2 のたびに別の file を開き、戻ってくる。
- `skill-update-review` の見方（独立した判断・状態・完了条件・改訂理由を持つ工程か）で見ると、2 の判断の中身は既に外（`work_scope.md`）にあり、状態と完了は Step 3 の loop のもの、改訂理由（基準の変更）は `work_scope.md` の側で起きる。切り出しの候補に当たらない。

##### 「度々出てくる」の原因

- 作業の範囲の判定を使う場面は多い（Step 3 の 2、Step 2 と汎用 skill の編集後の review の切り出しの候補、`tasklist-design.md`、締めくくりの再発防止の候補、実装中の feedback）。どの場面も、基準は `work_scope.md` を指し、写していない。出てくる回数が多いのは、判定を使う場面が多いためで、記述が散らばっているためではない。
- Step 3 の 2 にある「拾う・切り出すと決めた後の扱い」は、`work_scope.md` の「拾うか切り出すかを決めた後は」と重なるが、task-design での具体（`design.md` の非目標、discussion で合意）に言い換えた物で、写しではない。

#### 提案1（論点19）

##### 推す案 a: 切り出さない

Step 3 の 2 は今のまま残し、新しい file は作らない。「どこまで直すか」の一つの file の役は、既に `work_scope.md` が持つ。この論点は、変更なしで閉じる。

根拠: 検討記録のとおり、切り出しても一つの file にまとまる物は増えず、Step 3 の loop を読む人の往復が増える。`skill-update-review` の見方でも候補に当たらない。

##### 他の案

- b. task-design の directory に新しい file を作り、Step 3 の 2 の 5 行を移す。`SKILL.md` には案内の一行を残す。
- c. `work_scope.md` を task-design の directory へ移し、Step 3 の 2 も合わせる。外からの六か所の link を向け直す。

#### 提案1へのフィードバック（論点19）

**結果:** 合意

> OK

### 決定（論点19）

task-design の `SKILL.md` の Step 3 の 2（目的の内か外か、外の不備を拾うか切り出すか）は切り出さず、今のまま残す。新しい file は作らない。「どこまで直すか」の判定の基準を持つ一つの file の役は、`plugins/tumeda-dev/docs/development_standards/development_flow/work_scope.md` が持つ。

理由: Step 3 の 2 は、基準を写さずに `work_scope.md` を指し、task-design の中の行き先（次の手順、TBD から外す、discussion で合意、非目標に書く）だけを持つ。切り出しても一つの file にまとまる物は増えず、一続きの Step 3 の loop を読む人の往復が増える。`skill-update-review` の見方（独立した判断・状態・完了条件・改訂理由）でも候補に当たらない。判定が度々出てくるのは、判定を使う場面が多いためで、記述が散らばっているためではない。

採らなかった形: Step 3 の 2 だけを task-design の directory の新しい file へ移す。`work_scope.md` ごと task-design の directory へ移す（task-design の外の六か所から読まれる基準が、一つの skill の内部指示になる）。

