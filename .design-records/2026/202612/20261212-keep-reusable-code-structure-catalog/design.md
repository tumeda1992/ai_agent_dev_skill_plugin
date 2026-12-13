# Design: 実装の型となる code の構成の catalog を plugin に持つ

## 元の依頼内容

escalate-plugin-skill-fix からの引き渡し。

提案の内容: tumeda-dev plugin に、実装の型となる code の構成の catalog を持つ。ある作業で数十往復して決めた code の構成を、別の作業で往復を繰り返さずに使えるようにする。

利用者の原文（利用先の作業の設計の議論の中の返事）:
> なんでこんなに論点増えたんだろうな。
> 今回の件そのまま型にしても汎用的なところは3割くらいのai接続するところとかだろうけど、
> プラグインに実装の型となるコード構成のカタログ持っておくと、あるときの数十往復が地層になって、他の時に往復を繰り返さなくて済むのかな。
> 設計終わった頃にこのエスカレをしたいな

具体例（assistant が利用先の議論記録の論点の題から分けた。分け方は assistant の読みで、利用者とは合わせていない）: 利用先 repository（Rails の API の app）で、外部の AI を呼んで Web の百科事典の記事から人物の情報を調べる機能を設計した。設計の議論は論点 120 まで増えた。code の構成（層、部品の分け方、部品の間で受け渡す物、値が持つ物、部品と値の名前）を問うた論点が 20 余りあり、決めた形が後の論点で規範（application の層の決まり、domain-driven design の決まり）と照らして直される連鎖が続いた。利用先には、外の AI・外の API を呼ぶ code と、app の外で処理を進める runner の前例が無く、置き方を毎回決めた。利用者は、汎用なのは 3 割ほど（AI に接続する所等）と見ている。

根拠: 利用者の原文のとおり。

利用者が合意した範囲: plugin へ渡すこと（「このエスカレをしたい」）と、渡す時点（「設計終わった頃に」。利用先の設計の完了で渡した）。catalog の中身・形・置き場・持ち方は未合意で、この設計で改めて合意を取る。

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| catalog の目的は、一つの作業で数十往復して決めた code の構成を、別の作業で往復を繰り返さずに使えるようにすることである | 「あるときの数十往復が地層になって、他の時に往復を繰り返さなくて済むのかな」 |
| catalog は plugin が持つ | 「プラグインに実装の型となるコード構成のカタログ持っておくと」 |
| catalog の型は、作業ごとに決めた構成が積み重なって増えていく | 「あるときの数十往復が地層になって」 |
| catalog に入れるのは、一つの作業の構成のうち、repository を問わず使える部分だけである | 「今回の件そのまま型にしても汎用的なところは3割くらいのai接続するところとかだろうけど」 |
| 型は、設計の時に、当てはまる型を構成の最初の案にし、型と同じ形で足りる部分は骨格の合意で一度に合意を取り、型との差分だけを論点にする形で使う。型には、最初の案になれるだけの具体さが要る | `task-design-discussion.md` の論点1 の決定（利用者が「OK」で合意。2026-12-12）。同じ使い方の前例は `plugins/tumeda-dev/docs/development_standards/infrastructure/reference_implementation.md` |

## TL;DR

一つの作業で数十往復して決めた code の構成を、別の作業で往復を繰り返さずに使えるようにするため、plugin の `development_standards/code_structure_patterns/` に、repository を問わず使える構成を汎用の型として持つ。task-design は設計前調査でこの群を読み、当てはまる型を構成の最初の案にし、型との差分だけを論点にする。型は、利用先の作業が設計を終えた時に締めくくりの review で候補を挙げ、利用者の合意を得て plugin へ渡して足す。最初の型として、外の AI に依頼して業務の値を得る構成を入れる。

---

## 完成後の姿

### 文書にまとめる知識と、その保ち方

**文書にする知識:**

- 暗黙知・散らばった知識・困りごと: 一つの作業で数十往復して決めた code の構成（層、部品の分け方、部品の間で受け渡す物、値が持つ物、部品と値の名前）が、その作業の設計の記録と、その repository の code の中にだけ残る。別の作業（別の repository を含む）で同じ種類の構成を作る時、前例が無いものとして一から論点を立て、同じ往復を繰り返す。
- 再び使える原則へ引き上げるもの: 作業ごとに決めた code の構成のうち、repository を問わず使える部分を、plugin の文書に汎用の形の型として書く（論点3 の決定）。部品は役割の名前で書き、特定の言語・framework・業務の名前を使わない。使う時は、assistant が今の repository の言語と既存の書き方に合わせて最初の案へ移す。型の正本は plugin であり、どこかの repository の写しではない。
    - 暫定: 利用者の repository の実物を参考実装として指す仕組み（基盤の `reference_implementation.md` と同じ形）は持たない。同じ技術の別の repository の細部（file の置き方等）まで倣いたいと利用者が判断した時に、context instance の宣言を code の型にも広げるかを改めて決める。

**読者と、読んでできるようになる判断:**

- 読者: code の構成を設計する assistant（task-design で設計する時）。
- 読んでできるようになる判断: 今の作業の構成に当てはまる型があるかを見分け、あれば型を最初の案にし、型と同じ形で足りる部分を骨格の合意で一度に示し、型との差分だけを論点にする（論点1 の決定）。
- 読まれる時: task-design の設計前調査（PrepareStep 3）で、`development_standards/` の配下をすべて読む中で、どの設計でも読まれる。設計前調査は初稿より前にあるため、当てはまる型を初稿の最初の案にできる。読む契機を skill に足さない（論点4 の決定）。
- repository の既存の実装との関係（論点14 の決定）: 今の repository に同じ責務の既存の実装がある時は、既存の実装を最初の案にし、型は既存の実装に無い部分にだけ使う。既存の実装と型が違う所は既存の実装に従い、違いを論点にしない。違いが型の誤りや古さによるものと分かったら、型を直す（論点7 の (2)）。`code-structure.md` の判断基準「同じ責務を持つ既存の実装を最初の候補にしたか」と揃え、同じ repository に同じ責務の形を二つ作らないためである。

**知識の並べ方:**

どの型にも次の四つを書く（論点5 の決定）。見出しの名前と並びは型ごとに中身から決め、揃えない。揃えると、濃淡の違う中身が同じ器に押し込まれるためである（`expression_notation.md` の「揃えることを昇格の代わりにしない」）。

- 当てはまる場面と、当てはまらない場面（どんな作業で最初の案にするか）
- 構成（部品の役割、置く層、部品の間で受け渡す物、名前の付け方、呼び出しの関係）
- 理由（規範への link と、その場面で選んだ理由・採らなかった形。上の「型と規範の境目」）
- 使う時に repository ごとに決めること（型からは決まらず、差分になりやすい所）

**決まりの理由と、当てはめる範囲:**

- 理由になる困りごと・失敗: 利用先の作業で、code の構成を問うた論点が 20 余りになり、前例が無い構成の置き方を毎回決めた（元の依頼内容の具体例）。
- 型と規範の境目（論点6 の決定）: 型には、規範を当てて決めた構成と、規範では決まらずその場面で選んだ理由（採らなかった形と、採らなかった訳を含む）を書く。規範（[`domain_driven_design/core.md`](../../../../plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md) 等）で決まる部分は規範への link で示し、規範の文を写さない。同じ決まりを二か所に書くと、規範を直した時に古い写しが正として読まれるためである。一方、型と違う形にする前に理由を確かめられるよう、規範では決まらない理由は型の中に書く。
    - 暫定: plugin にまだ無い規範（元の作業から別の保留メモで渡される規範等）に頼る部分は、その規範が plugin に入るまで型の中に理由として書き、入った時に link へ置き換える。

**内容を最新に保つ方法:**

- 型を足す時と経路（論点7 の決定）: 利用先の作業の設計を終えた時に足す。対象は、前例の無い code の構成を、論点を重ねて決めた作業である。その作業の assistant が、repository を問わず使える部分の候補を挙げ、利用者の合意を得て `escalate-plugin-skill-fix` で plugin へ渡す。plugin repository の作業が、repository に固有の情報を抜いて型にする（`import-into-plugin`）。経路は `syntax_by_version.md` の「保ち方」と同じである。
- 型を直す時（論点7 の決定）: (1) 型の元になった作業の実装で構成が変わった時。(2) 型を当てた別の作業で、差分が型の誤りや古さによるもので、他の repository でも同じ差分になると分かった時。どちらも同じ経路で渡す。この repository に固有の差分では型を直さない。
- 規範との link を保つ（論点6 の決定）: 規範を plugin へ足す作業は、同じ理由を型の中に書いた型が catalog に無いかを探し、あれば link へ置き換える。
- 読み切れるかを確かめる（論点4 の決定）: 型を足すたびに、`development_standards/README.md` の「維持規律」で、増やした後も配下を読み切れるかを確かめる。読み切れなくなった時は「参照契約自体を見直す」に従う。
- 型の候補に気づく所（論点10 の決定）: task-design の設計の締めくくり（`wrap-up.md` の「2. discussionを元に再発防止先をreviewする」の問い2）に、repository を問わず使える code の構成の行き先として catalog を足す。設計の始めに読む catalog の決まりだけでは、型を足す設計の終わりに思い出す手がかりが無いためである。中身は下の「task-design の締めくくりの変更」に書く。

**完成後の文書の構成:**

- 配置（論点4・論点8 の決定）: `plugins/tumeda-dev/docs/development_standards/` に新しい群 `code_structure_patterns/` を作る。型は作業ごとに積み重なり、型ごとに改修の境目があるため、決まりの `README.md` と型ごとの file に分ける。群の名前の「型」を英語で `patterns` にするのは、`types` は programming の型、`templates` は plugin の雛形と読まれるためである。

  ```text
  plugins/tumeda-dev/docs/development_standards/
    README.md                      「収録している標準」に群を一行で載せる
    code_structure_patterns/
      README.md                    型の使い方、書くこと、規範との境目、保ち方
      external_ai_request.md       最初の型。外の AI に依頼して業務の値を得る
  ```

  - `code_structure_patterns/README.md` の見出し（論点11 の決定）。各見出しの中身は既決の論点から決まる。型の一覧を末尾に置くのは、先頭に置くと使い方を読まずに型だけを拾い、型の部品を一つずつ論点にする失敗（論点1 が防ぐもの）を招くためである。

    ```text
    # code の構成の型
    ├── （冒頭）この群が持つもの
    │   └── 作業ごとに決めた code の構成のうち、repository を問わず使える部分を型として持つこと。読むと、当てはまる型を最初の案にできること
    ├── ## 型を最初の案にし、差分だけを論点にする
    │   └── 当てはまる型の使い方、差分の定義、design には実際に作る構成を書くこと、型に当てはまらない部分の扱い、理由、判断の問い、やってしまいがちな失敗（論点1）
    ├── ## 型に書くこと
    │   └── 四つの中身、見出しを揃えないこと、部品を役割の名前で書き言語・framework・業務の名前を使わないこと（論点3・論点5）
    ├── ## 型と規範の境目
    │   └── 規範で決まる部分は link、その場面で選んだ理由は型の中、plugin にまだ無い規範の分の暫定の扱い（論点6）
    ├── ## 型を足す・直す
    │   └── 足す時・対象・経路、締めくくりで候補に気づく所、直す時の (1)(2)、規範を足す作業の link の置き換え、「維持規律」の確かめ（論点4・論点6・論点7・論点10）
    └── ## 型の一覧
        └── 型ごとに一行。file への link と、当てはまる場面
    ```

  - `development_standards/README.md` の「収録している標準」には、群を README への link 一行で載せる（README を持つ `naming/`、`entity_modeling/` と同じ載せ方）。型の file は群の README の「型の一覧」だけに載せ、同じ一覧を二か所に持たない。「維持規律」は数値を持たない（「数値上限は置かない」）ため直さず、型を足すたびにその問いで読み切れるかを確かめる（論点4 の決定）。
  - `code_structure_patterns/external_ai_request.md` の見出し（論点12 の決定）。論点5 の「構成」は、この型では部品の受け持ち、呼び出しの流れ、名前の付け方に中身が分かれる。流れは図にするため、部品の表と別の見出しにする（`expression_notation.md` の「複雑なものを 1 記法に押し込まない」）。file 名は、群の名前が「code の構成の型」を語るため、型の場面だけを持つ（`naming/file.md` の「直上ディレクトリのコンテキストを継承する」）。`ai_integration` は「AI 連携」全般と読まれ、場面が絞れない。

    ```text
    # 外の AI に依頼して業務の値を得る
    ├── （冒頭）当てはまる場面と、当てはまらない場面
    │   └── 当てはまる: app が外の AI へ依頼文を送り、返った文から業務の値を作る。当てはまらない: AI を使わず外の API から取得するだけの呼び出し、AI の出力を業務の値にせず表示するだけの場面
    ├── ## 部品と置く層
    │   └── 順序だけを持つ application の入口、業務の判断と呼び出しの記録を持つ domain の値、依頼文の組み立てと出力の読み取りを持つ部品、AI との通信だけを持つ部品（環境ごとに差し替える基底と実装、DB に書かない）、実装を選ぶ所、依頼の値。部品ごとの受け持ちと、部品の間で受け渡す物
    ├── ## 呼び出しの流れ
    │   └── 入口から、記録の読み出し、依頼、記録の一行の書き込み、domain の値、結果の書き込みまでの流れと、残した出力の全文から読み取りをやり直す流れ
    ├── ## 名前の付け方
    │   └── 部品を役割で名付ける付け方（何を調べるか、何で実行するか、依頼の単位）
    ├── ## 理由と、採らなかった形
    │   └── 規範への link（`domain_driven_design/core.md` の層ごとに置くもの）、plugin にまだ無い規範の分の理由（論点6 の暫定）、この場面で選んだ理由と採らなかった形
    └── ## 使う時に repository ごとに決めること
        └── 層の置き場の directory、基底の書き方、記録の保存先、AI の呼び方（API か CLI か）、依頼文の置き方
    ```

  - 型の中身の出どころ: 元の作業の `design.md` の「codeの責務配置と依存構造」の節を、固有名（class 名、table 名、業務の名前、外の service の名前）を抜いて書く（`import-into-plugin` の「リポジトリ固有情報の除去」）。
- 最初に入れる型（論点9 の決定）: 元の作業の構成のうち、外の AI に依頼して業務の値を得る部分を一件の型にする。依頼文の組み立てと出力の読み取りを受け持つ部品、AI との通信だけを受け持つ部品、呼び出しの記録、業務の判断を受け持つ domain の値、順序を受け持つ application の入口の分け方と、環境ごとに実装を差し替える部品の置き方（基底と、選ぶ所を一か所）を書く。app の外で処理を進める仕組みのうち code 以外（どこで動かし、何で起こすか）は基盤の側に属するため入れない。元の作業は設計を終えた段階で実装は済んでおらず、実装で構成が変われば型を直す（論点7 の (1)）。

### 作業の流れと担当

型を足す流れ（論点7・論点10 の決定）。

**担当と、受け持つこと:**

| 担当 | 判断・更新するもの | 行わないこと | 正とする記録 |
| --- | --- | --- | --- |
| 利用先の作業の assistant（task-design の締めくくり） | `wrap-up.md` の問い2で、前例の無い構成を論点を重ねて決めた議論から、repository を問わず使える部分の候補を挙げて利用者へ示す | 利用者の合意なしに plugin へ渡す。型の文面を書く | その作業の `wrap-up-review.md`、保留メモ |
| 利用者 | 候補を型にするかを決める | — | 会話（保留メモに原文を残す） |
| `escalate-plugin-skill-fix` | 合意された候補を保留メモに控え、元の作業の完了後に plugin repository へ渡す | 型の中身を決める | 保留メモ |
| plugin repository の作業（task-design） | repository に固有の情報を抜き、型を書き、群の README の「型の一覧」に一行を足す | 元の作業の固有名を型に残す | catalog の型の file |

**守る順序と引き継ぎ:**

1. 利用先の作業が設計を終え、締めくくりの問い2を通る。
2. 候補があれば利用者へ示し、合意を得る。合意が無ければ渡さない。
3. `escalate-plugin-skill-fix` の既定の保留に従い、元の作業の保留メモに控える。
4. plugin repository の作業が型を書く。型を直す時（論点7 の (1)(2)）も同じ順で渡す。

### 文書以外に作るfileの中身

**対象と読者:**

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/task-design/wrap-up.md` | 設計を締めくくる assistant | 再発防止の review で、repository を問わず使える code の構成を catalog の型の候補として扱える |
| `scripts/verification/validate-plugin.mjs` | plugin の保守者 | 足した一行が消えたことを検査で知れる。配布 version が意図した値かを検査で知れる |
| version の宣言値（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の二か所） | plugin の利用者 | 更新で今回の変更を受け取れる |

**完成後の内容と構造:**

`wrap-up.md` の「2. discussionを元に再発防止先をreviewする」の問い2の箇条（「codeを読めば分かる」「codeを読んでも分からない」「設計processの不足」）の後に、次の一行を足す。問い2の文にも同じ類を足す（行き先を足すと、問い2が並べる類と行き先が食い違うため）。他の箇条と問い1・問い3は変えない。表記は `wrap-up.md` の書き方（英字の前後に空白を置かない）に揃える。

```text
2. その知識はcodeを読めば分かるか、読んでも分からない設計意図か、設計processの不足か、repositoryを問わず使えるcodeの構成か。
   ...
   - repositoryを問わず使えるcodeの構成: 前例の無い構成を論点を重ねて決めた議論なら、pluginの[codeの構成の型](../../../docs/development_standards/code_structure_patterns/README.md)の候補として利用者へ示し、合意を得て`escalate-plugin-skill-fix`で渡す。
```

`validate-plugin.mjs` には、足した一行の `requireText`、catalog の二つの file の `requireExists`、`development_standards/README.md` の群の一行の `requireText` を足す。

version は PATCH を上げ、10.4.0 から 10.4.1 にする（論点13 の決定）。四つの宣言値と `validate-plugin.mjs` の `expectedRelease` を一度に変える。`plugin-version.md` は「既存skillの内容修正、docsの追加・変更はPATCH」とし、今回は docs の群と型の追加と既存 skill への一行で、利用側が新たに呼べる skill や parameter は増えない。

**配置・形式:**

- 形式: 既存の箇条と同じ字下げの Markdown の箇条
- 正とする記述と重複の防止: 型の足し方の中身（対象、経路、直す時）は catalog の「内容を最新に保つ方法」が正であり、`wrap-up.md` には行き先だけを書く

---

## 要件（Requirements）

### MUST（必達）

- `plugins/tumeda-dev/docs/development_standards/code_structure_patterns/README.md` を、論点11 の見出しで作る。「型を最初の案にし、差分だけを論点にする」には、論点14 の決定（repository の既存の実装との関係）も書く。
- `plugins/tumeda-dev/docs/development_standards/code_structure_patterns/external_ai_request.md` を、論点12 の見出しで作る。元の作業の repository に固有の情報（repository 名、class 名、table 名、業務の名前、外の service の名前、言語・framework の名前）を含めない。
- `plugins/tumeda-dev/docs/development_standards/README.md` の「収録している標準」に、群を README への link 一行で載せる。
- `plugins/tumeda-dev/skills/task-design/task-design/wrap-up.md` の問い2に、catalog への行き先の一行を足し、`scripts/verification/validate-plugin.mjs` に検査を一つ足す。
- version を 10.4.1 に上げる（宣言値四か所と `expectedRelease`）。

### SHOULD（できれば）

なし

### MAY（あれば嬉しい）

なし

### 非目標

- 規範（層ごとに置くもの、判断の置き場、引数に渡す物、object が持つ値等）の追記は、この作業で扱わない。同じ元の作業から、別の保留メモ（module の境界、外の service の読み取りの置き場、判断の置き場、引数、object の値）として引き渡される。この作業は、規範ではなく、規範を当てて決めた構成の型を扱う。
- app の外で処理を進める仕組みのうち、code 以外の部分（どこで動かし、何で起こすか）は型に入れない（論点9 の決定）。基盤の側に属するためである。
- 利用者の repository の実物を参考実装として指す仕組みは作らない（論点3 の決定の暫定）。同じ技術の別の repository の細部まで倣いたいと利用者が判断した時に改めて決める。

### 受け入れ基準

- `code_structure_patterns/README.md` だけを読んで、当てはまる型の有無の見分け方、型を最初の案にして差分だけを論点にする手順、repository の既存の実装との関係、型を足す・直す経路を辿れる。
- `external_ai_request.md` に、四つの中身（当てはまる場面と当てはまらない場面、構成、理由、repository ごとに決めること）がそろい、規範で決まる部分は規範への link になっている。
- 新しい二つの文書に、元の作業の repository に固有の情報が無い（下のテスト方針の grep で確かめる）。
- `wrap-up.md` の問い2に行き先の一行があり、`node scripts/verification/validate-plugin.mjs` が通る。
- 四つの宣言値と `expectedRelease` が 10.4.1 である。
- 作業の外へ残る変化（plugin の配布）: `escalate-plugin-skill-fix` の [取り込みと反映](../../../../plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md) に従って取り込み、利用者の環境の plugin が 10.4.1 になったことを、install された plugin の version で確かめられる。戻す時は、同じ手順で前の commit の版を配布し直す。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 型が元の作業の実装より前に書かれ、実装で構成が変わると型が古くなる | 論点7 の (1) の経路で型を直す。README の「型を足す・直す」にこの経路を書く |
| 型を足し続け、設計前調査で配下を読み切れなくなる | 型を足すたびに「維持規律」の問いで確かめる（論点4） |
| 型を規範のように扱い、repository の既存の書き方より型を優先する | 既存の実装との関係を README に書く（論点14） |
| 型に元の作業の固有の情報が残る | 書いた後に固有名を grep で確かめる（テスト方針） |
| 型が規範の文を写し、規範を直した時に古い写しが残る | 規範で決まる部分は link にする（論点6） |

---

## テスト方針

| 確かめること | 担当 | 手段（今の環境で使えるか） |
| --- | --- | --- |
| plugin の構成と、足した一行・version | assistant | `node scripts/verification/validate-plugin.mjs`（plugin repository で実行できる） |
| 新しい二つの文書と、直した `development_standards/README.md` が観点を満たすか | assistant | `document-review`（作成時観点・更新時観点） |
| `wrap-up.md` の変更が、切り出すべき工程を抱え込ませていないか | assistant | `skill-update-review`（編集後） |
| 型に元の作業の固有の情報が無いか | assistant | 元の作業の repository 名・所有者名・class 名・table 名・業務の語・外の service 名・言語と framework の名前を、新しい二つの文書へ grep する |
| 書かれた二つの文書の中身 | 利用者 | 作った file を読む（outline への合意の後、実物を review する） |
| plugin の配布後の version | assistant | install された plugin の `plugin.json` の `version` を読む |

**新しい判断基準を、起点以外の場面に当てた結果:**

型を足す基準（論点7: 前例の無い構成を論点を重ねて決めた作業で、repository を問わず使える部分）:

- 当てはまる（起点以外）: ある repository で、外の決済の service から届く通知を初めて受け、通知の検証、同じ通知を二度処理しない仕組み、処理の記録の置き方を十数の論点で決めた。通知の受け方は repository を問わず使えるため、候補になる。
- 当てはまらない: 既にある一覧画面に倣って別の一覧画面を足し、論点は数個で閉じた。前例があるため候補にならない。
- 当てはまらない: 占い等の計算の順序を論点を重ねて決めたが、中身がその業務に固有である。repository を問わず使える部分が無く、候補にならない（`wrap-up.md` の問い2の他の行き先へ回る）。

型を最初の案にする基準（論点1・論点14）:

- 当てはまる（起点以外）: 別の言語の repository で、問い合わせの文を外の AI に分類させ、分類を業務の値として保存する。外の AI を呼ぶ前例が無いため、`external_ai_request.md` を最初の案にし、AI の呼び方（API か CLI か）と記録の保存先を差分として論点にする。
- 当てはまらない: 外の天気の API から値を取るだけの呼び出し。型の「当てはまらない場面」に当たり、型を使わない。
- 既存の実装がある: 既に外の AI を呼ぶ部品があり、呼び出しの記録を持たない repository。呼ぶ部品は既存に倣い、記録だけを型から足す（論点14）。

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/docs/development_standards/infrastructure/reference_implementation.md`: 基盤を建てる・変える時に、利用者が別の repository に持つ同じ形の基盤（参考実装）の最新を読み、同じ形を最初の案にし、差分だけを論点にする。参考実装の細部は plugin へ写さない（写すと参考実装が変わるたびに同期が要る）。どの repository を参考実装とするかは、利用先の context instance の `### 基盤の参考実装` に書く。2026-11-21 の作業（`20261121-incorporate-escalated-infrastructure-design-improvements`）で、利用者の「terraform建てる時の型。…結局ほぼ同じ形になるから、…参考にして、差分だけ合意するようにしたい。…汎用の形で転写してもいいけど、そうすると同期が必要になるから、基本的に…最新を見るとディティールまで含めて真似できる。変わりにくい大枠の部分は意味抜きして汎用にしても良いかもだけど」から作った。
- 同じ作業の論点1 の訂正: 基盤に固有の手順を、すべての設計で通る task-design の設計前調査へ足そうとし、利用者に「terraform固有の指示が全タスク設計に入るの？インフラ固有のドキュメントができて、インフラ触る時に、自然とそこが参照されて、その時に参考にするリポジトリを知れるとかじゃないの？」と正された。この訂正から [`naming/core.md`](../../../../plugins/tumeda-dev/docs/development_standards/naming/core.md) の「中身を足す前に、名前が約束する範囲に入るかを確かめる」に、足す先に合わせて中身を言い直す失敗が足された。
- `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/syntax_by_version.md`: plugin が持つ表を、利用先の作業で起きたことから増やす前例。「保ち方」に、利用先で非推奨の警告や指摘が起きたら、その作業の assistant が利用者の合意を得て `escalate-plugin-skill-fix` で plugin へ渡すと書く。項目は、利用先で実際に指摘・訂正が起きたものだけを足す。
- `plugins/tumeda-dev/docs/development_standards/README.md`: task-design は設計前調査でこの群の配下をすべて読む。「維持規律」に、file を増やした後も読み切れるかを確かめると書く（この作業の開始時の実測で 28 file・約 136KB。README 自体は数値を持たない）。新しい群は、作る理由が今の中身から示せる時、豊かな領域を示す手堅い名前で後に増える中身が見える時、既にある複数の file の適切な親になる時だけ作る。
- `plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md`: ドメイン駆動設計を採用する repository で、層ごとに置くもの・置かないもの、新しい code の置き場の決め方、module の構成を設計で合意することを持つ。context instance の宣言がある repository だけに当てる。
- `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/code-structure.md`: task-design の完成後の姿のうち、code の責務の配置、module・directory、公開入口、依存の向き、全体の呼び出し関係を書く section。判断基準に、同じ責務を持つ既存の実装を最初の候補にすることを持つ。
- task-design の `SKILL.md` の PrepareStep 3 の 2: 類似実装を検索する。対象はその repository の中と、同じ repository の `.design-records/` の過去の決定である。

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 変更 | 参照する design section | validation の結果 |
| --- | --- | --- |
| `code_structure_patterns/README.md` の新設（論点11・論点14） | 完成後の姿 > 文書にまとめる知識と、その保ち方 | `document-review`（作成時観点・更新時観点）。指摘: 型ごとに揃えない見出しの名前を README が引いていた所を、中身を指す書き方へ直した。外の file への言及（`code-structure.md`、`wrap-up.md`）に link を足した。直した後に回し直し、指摘なし |
| `code_structure_patterns/external_ai_request.md` の新設（論点9・論点12） | 同上 | `document-review`。指摘: 部品の表が長い文のセルを四列に持っていたため、部品ごとの階層の箇条書きへ直した。呼び出しの流れを、図の描き方の第一選択（mermaid）の sequence 図にし、分かれ方の説明を添えた。直した後に回し直し、指摘なし。元の作業に固有の語の grep（repository 名、所有者名、業務の語、外の service 名、言語・framework 名、元の file の拡張子）は当たり無し |
| `development_standards/README.md` の「収録している標準」に一行 | 同上 | `document-review`（更新時観点）。指摘なし |
| `wrap-up.md` の問い2に一行と、問い2の文に同じ類（論点10） | 完成後の姿 > 文書以外に作るfileの中身 | `skill-update-review`（編集後）: 候補なし。足した行は、既にある再発防止の review の行き先の一つで、判断（知識の行き先）、状態（`wrap-up-review.md` の表）、完了条件が既存の問い2と同じである。行き先を一つ足す変更 case は問い2の一か所で閉じる。読んだ file: task-design の `SKILL.md`（全文）、`wrap-up.md`（全文）、他の内部指示（`tasklist-design.md`、`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md`）は見出しの構成 |
| `validate-plugin.mjs` の検査、version を 10.4.1 へ（論点13） | 同上 | `node scripts/verification/validate-plugin.mjs`: `plugin validation passed` |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし。どれも docs と skill の内容と、その検査の変更で、合意済みの内容から一つに決まり、一度の反映と検査で終わるため、task-design の中で適用した。
