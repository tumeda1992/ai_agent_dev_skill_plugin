# Design: 名前・table の設計と、context の役目・試験の走らせ方について引き渡された 5 件の改善を取り込む

## 元の依頼内容

利用先 repository の一つの作業（app から外の AI に依頼して、Web の百科事典の記事から人物の情報を調べる機能の設計と実装）で、利用者・試験の結果が assistant の誤りを正し、plugin への改善として控えた保留メモのうち、名前と table の設計の 3 件（引き渡し入力の 1〜3）と、repository の初期化と試験の実行の 2 件（同 4、5）。元の作業の完了で保留の再開条件が成り立ち、引き渡された（2026-12-19）。5 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。

二つの群を一つの作業にすることへの利用者の答え（2026-12-20、chat。議論の進め方の群を取り込んで plugin を更新した後、assistant が「群 E（名前と table の設計）の引き渡しに入る」と書いたのに対して）:

> e,fは1つで扱っちゃって

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 5 件を一つの設計の記録・一つの PR で取り込む | 上の「元の依頼内容」の利用者の原文（2026-12-20、chat） |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で main へ取り込み、利用者の環境の plugin を更新するまでを指す | `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 5 件とも、採否・置き場・文面は未合意で、利用者と決める。引き渡し入力の文面の案は、元の作業の一つの例だけから assistant が書いた候補として扱い、原因の掘り下げ、既にある決まりがなぜ効かなかったかの確かめ、別の domain の例で作り直す | [引き渡し入力](./handoff-input.md) の「合意の範囲」。`escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」（原文で確かめられない中身・置き場は未合意として扱う） |
| 既にある文書へ足す時は、足す中身がその文書の名前・入口の説明が約束する範囲に入るかを確かめる | `plugins/tumeda-dev/docs/development_standards/naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」 |
| 4 で `AGENTS.md.sample` の管理する範囲を直す時は、plugin repository 自身の `AGENTS.md` の管理する範囲も同じ文にする | `scripts/verification/validate-plugin.mjs`（`AGENTS.md` の管理する範囲が見本と一字一句同じかを検査する） |

---

## TL;DR

元の作業で assistant は、名前、前例への揃え方、table の列の置き場、context の役目、試験の走らせ方で誤り、利用者または試験の結果に正された。三件（1、2、5）は、誤りが起きた時に既にある決まりがあり、assistant はそれを自分の場合に当たらないと読んだ。一件（3）は決まりが無く、一件（4）は見本の文が既にある決まりと食い違っていた。各件を、誤りが起きる時に読まれる場所へ、読み違えを防ぐ形で足す・直し、一つの release（10.4.6）にする。置き場は、1・2 が `naming/core.md`、3 が `entity_modeling/table_mapping.md`、4 が `AGENTS.md.sample`（同じ食い違いを持つ plugin repository の `AGENTS.md` と `README.md` も直す）、5 が `tasklist-executor/SKILL.md` である。

---

## 完成後の姿

### 各件の変更

| 件 | 誤りが起きた場面と、その時にあった決まり | 変更先 | 変更の種類 |
| --- | --- | --- | --- |
| 1 名前に内部の手段を出さない決まりを、処理以外の名前にも当てる | 外から呼ばれる口の入力と、外の実行役が呼ぶ口を名付けた時。`naming/core.md` の「手続き的な how でなく、宣言的な what / why を表す」があり、assistant は設計前調査で読んでいた。節の例が処理の名前だったため、入力の項目と口には当たらないと読んだ | `naming/core.md` の同じ節に、小見出し「具体例: data の名前（入力の項目、API の引数、table の列）」を「具体例: 判断の場が同列に並ぶとき」の後に足す。data の名前で「何であるか」と「どう実現するか」が何に当たるか、郵便番号の例、手段を出してよい場合（手段を替えると値そのものが別のものになる時）、読み違えの形、帰結、判断の問い「内部の手段を替えても、この項目に入る値は同じものか」を持つ。失敗の形だけを足すと、data の名前の読み方が書かれず、失敗の例と同じ場面にしか当てられないため、小見出しにする（議論記録の論点1） | 読み違えの形と、決まりの当て方を足す（決まりは足さない） |
| 2 前例の名前に揃える時に、前例がその語で何と区別しているかを確かめる | table を、既にある計算の依頼の table に揃えて「依頼」と名付けた時。`naming/core.md` の「名前を単独で評価しない」に「揃えようとしている相手は、同じ種類のものか」がある（元の作業の前から）。`think_standards/making_and_choosing_options.md` に、形を「揃うから」で推す失敗の形がある | `naming/core.md` の「名前を単独で評価しない」で、既にある失敗の形の後に、相手が同じ種類だと確かめたことを理由に相手の語をそのまま写す読み違えの形を足し、判断の問いに「相手はその語で、何と何を区別しているか。今回にも、その区別する相手はいるか」を足す。`making_and_choosing_options.md` の形への揃え方は、構成・仕組みの選び方を扱うため変えない（議論記録の論点2） | 読み違えの形と問いを足す（決まりは足さない） |
| 3 table の列の置き場を、行の読まれ方でも比べる | 同じ時にできる大きな列を、繰り返し読まれる行に置いた時。`entity_modeling/table_mapping.md` は、状態が変わる時に属性が変わるかで table を分ける問いを持ち、読まれ方を比べる問いは無い | `entity_modeling/table_mapping.md` の末尾に、節「列をどの table に置くかを、その行の読まれ方でも比べる」を足す。判断の問いは「この行を繰り返し読む所は、この列を使うか」で、使わず列が大きいなら別の table に分け、使う所だけで読む。読む所で列を選ぶことを既定にはしない（読む所ごとに覚えておく必要があり、選び忘れても気づけない）。そのため一覧で使わない記事の本文のような列も分ける側になる。「大きい」に数の線は引かず、例で示す（議論記録の論点3） | 決まりを足す（既にある決まりが無い） |
| 4 `AGENTS.md` の見本で、context が持つのは plugin が求めた事実だと書く | 利用者の進め方の指示を context へ書いた時。`maintenance-plugin-context` の「選択的読取」と雛形の注記は、context に決まりを置かないと定める。`AGENTS.md.sample` の管理する範囲は「repository固有の文書・command・規約は context が持つ」と書き、食い違う | `AGENTS.md.sample` の管理する範囲の一文を「pluginのskillが求めるrepository固有の事実（文書の在り処、command、branchの形式）は `.agents/skills/tumeda-dev-plugin-context.md` が持つ。決まりそのものは、contextが指すrepositoryの文書が持つ。skillは `maintenance-plugin-context` を通して読む。」にし、plugin repository の `AGENTS.md` の管理する範囲も同じ文にする。表記は見本の他の行に合わせる（議論記録の論点4） | 食い違う文の訂正 |
| 4 と同じ食い違いを持つ、plugin repository の `README.md` の運用契約 | 配布されない文で、利用先には届かない。plugin を保守する人と AI が読む。「repository固有の文書・command・規約は、context に置く」と書き、4 と同じ決まりと食い違う | 運用契約の二つ目の項を「pluginのskillが求めるrepository固有の事実（文書の在り処、command、branchの形式）は、…に置く。決まりそのものはrepositoryの文書に置き、contextはその在り処を指す。…」にする。`maintenance-plugin-context/SKILL.md` の description は skill を使う場面を書くもので食い違わず、直さない（議論記録の論点5） | 食い違う文の訂正 |
| 5 全体の試験を走らせている間は、試験の対象を書き換えず、別の試験も同時に走らせない | 全体の試験を裏で走らせながら次の phase の code を書いた時と、原因を確かめる試験を同時に走らせた時。`tasklist-executor/SKILL.md` の「最重要原則」に「確認の途中で確認の対象（code、依存の宣言、設定）を変えたら、…その確認を最初の手順からやり直し」がある（元の作業の前から）。同時に走らせることを扱う決まりは無い | 書き換え: `tasklist-executor/SKILL.md` の「最重要原則」の、確認の途中で対象を変えたらやり直す項の下に、確認の対象を確かめている task の file だけと読み、全体の試験を走らせたまま次の task を書き進める読み違えの形を足す。書き換えながら走らせた回は、通っても落ちても書き換えずに走らせ直してから判定する。新しい決まりにはしない（やり直しの決まりと重なり、別の checkout で書くことまで止める必要は無い）（議論記録の論点6）。同時の実行: 同じ「最重要原則」の、その項の後に、同じ資源（試験の DB、port、一時 file の置き場）を使う別の試験を同時に走らせない項を足す。child へ委ねた試験と自分で走らせる確かめの試験の組でも同じで、別の試験が要る時は終わるのを待つか資源を分ける。`test-runner` は他に走っている試験を知らないため置かない（議論記録の論点7） | 書き換え: 読み違えの形を足す（決まりは足さない）。同時の実行: 決まりを足す（既にある決まりが無い） |

各件の文面は、議論記録の各論点の決定と、変更先の file が持つ。文面を当てた元の作業以外の場面（当てはまらないはずの場面を含む）は、各論点の検討記録が持つ。

---

## 要件（Requirements）

### MUST（必達）

- `naming/core.md` の「手続き的な how でなく、宣言的な what / why を表す」が、data の名前への当て方と読み違えの形を持つ（1）。
- `naming/core.md` の「名前を単独で評価しない」が、前例の語が何と何を区別しているかを確かめる読み違えの形と問いを持つ（2）。
- `entity_modeling/table_mapping.md` が、列の置き場を行の読まれ方でも比べる節を持つ（3）。
- `tasklist-executor/SKILL.md` の「最重要原則」が、全体の試験を走らせながら次の task を書き進める読み違えの形を持つ（5 の書き換え）。
- `tasklist-executor/SKILL.md` の「最重要原則」が、同じ資源を使う試験を同時に走らせない決まりを持つ（5 の同時の実行）。
- `AGENTS.md.sample` と plugin repository の `AGENTS.md` の管理する範囲が、context の持つものを plugin の skill が求めた事実と書き、決まりそのものは repository の文書が持つと書く（4）。
- plugin repository の `README.md` の運用契約が、4 と同じく、context の持つものを plugin の skill が求めた事実と書く。
- `scripts/verification/validate-plugin.mjs` に、足した・直した文の検査を足す。
- 配布 version を PATCH で 10.4.6 にする（宣言値の 4 箇所と `validate-plugin.mjs` の `expectedRelease`）。

### 非目標

- 利用先 repository の `AGENTS.md` を直すこと。4 で見本を直すと、`initialize-repository-for-plugin` が次に呼ばれた時に、各利用先へ差分として示され、置き換えるかは利用先の利用者が決める（`initialize-repository-for-plugin/SKILL.md` の「範囲を見本と照らす」）。

### 受け入れ基準

- 各件の変更が、誤りの起きた場面で読まれる場所にあること。
- 元の作業の具体例と、元の作業以外の場面（当てはまらないはずの場面を一つ以上含む）に文面を当てた結果が、議論記録の各論点の検討記録にあること。
- 変えた決まりが、同じ skill・docs の他の決まりと食い違わないこと（4 の誤りは、見本の文と決まりの食い違いから起きた）。
- `node scripts/verification/validate-plugin.mjs` が通る。
- 変えた docs と skill に `document-review` を、変えた汎用 skill に `skill-update-review` を通す。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 一つの例から書いた文面が、元の作業の場面にしか当たらない決まりになる | 論点ごとに、元の作業以外の場面二つ以上（当てはまらないはずの場面を一つ以上含む）へ文面を当て、結果を検討記録に残す |
| 既にある決まりがあった件（1、2、5）に、同じ決まりをもう一つ書き、二か所の決まりが別々に育つ | 決まりは足さず、読み違えの形を既にある決まりの直後に足す（`doc-enricher/SKILL.md` の「読んでいたのに、守れなかった時」）。決まりそのものを足すのは、既にある決まりに当たらない部分だけにする |
| 4 で見本を直すと、全ての利用先で `AGENTS.md` の差分が示される | 差分は、利用先の context を決まりの置き場と読ませないための意図した変更である。直した後の文が、利用先ごとの事実を持たないこと（管理する範囲の決まり）を確かめる |

---

## テスト方針

| 確認 | 担当 | 手段 |
| --- | --- | --- |
| 足した文と配布 version の検査 | assistant | `node scripts/verification/validate-plugin.mjs` |
| 変えた docs・skill・見本の書き方 | assistant | `document-review` |
| 汎用 skill の切り出しの候補 | assistant | `skill-update-review`（構造案の採用前と編集後） |
| 各件の文面が誤りを防ぐか | assistant が案を作り、利用者が論点で合意する | 元の作業の具体例と、元の作業以外の場面に当てた結果を論点に載せる |

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/docs/development_standards/naming/core.md`: 名前を付ける対象が何であっても成立する原則を持つ（`naming/README.md`）。「手続き的な how でなく、宣言的な what / why を表す」は、判断の問い「手段が変わっても名前が変わらないか」と、処理の名前（`settle`、`withdraw`）の例を持つ。「名前を単独で評価しない」は、同列に並ぶ要素と揃えるのは同じ種類のものである時だけだとし、`roadmap-executor` の例と判断の問い「揃えようとしている相手は、同じ種類のものか。隣にあるだけではないか」を持つ。
- `plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md`: エンティティの data を table にどう持つか（一つの table に置くか、分けるか）の判断を扱う。今は「状態が変わるとき、同じエンティティに置くか別エンティティにするか」の一節だけを持つ。
- `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md`: 「やってしまいがちな行動」に、同じ利用者の別の app や既にある依存にある形を「揃うから」で推し、その形を選んだ理由が今の問いにも当たるかを照らさない形を持つ。
- `plugins/tumeda-dev/skills/plugin-maintenance/initialize-repository-for-plugin/AGENTS.md.sample`: 管理する範囲の「常用するplugin」の tumeda-dev の項に「repository固有の文書・command・規約は `.agents/skills/tumeda-dev-plugin-context.md` が持つ。skillは `maintenance-plugin-context` を通して読む。」がある。plugin repository 自身の `AGENTS.md` の管理する範囲も同じ文で、`validate-plugin.mjs` が一字一句同じかを検査する。
- `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/SKILL.md`: 「選択的読取」に、instance は plugin の skill が求めた情報を差し込む場所で、repository 固有の決まりを置く場所ではない、とある。雛形（`templates/tumeda-dev-plugin-context.md`）の「開発規約」「テスト方針」の注記は、規約・方針そのものは repository の文書に置き、ここへ写さないと定める。
- plugin repository の `README.md` の「運用契約」: 「repository固有の文書・command・規約は、`<repository-root>/.agents/skills/tumeda-dev-plugin-context.md`に置く。」がある。4 の見本の文と同じ食い違いを持つ。
- `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md`: 「最重要原則」の DoD の確かめ方に、確認の途中で確認の対象（code、依存の宣言、設定）を変えたら、変更を対象へ載せてから確認を最初の手順からやり直す決まりと、server を起動し直さずに残りの手順を流す失敗の形がある。全体の試験を走らせている間の書き換えと、試験を同時に走らせることを名指す決まりは無い。
- `plugins/tumeda-dev/skills/task-design/test-runner/SKILL.md`: 親から渡された test command を走らせ、失敗を分析して返す。tasklist と実装を変えない。
- 配布 version は 10.4.5（`maintenance-plugin-context/plugin-version.md`。consumer が新たに呼べるものが増えなければ PATCH）。

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md`、`scripts/verification/validate-plugin.mjs` | 3 の節を末尾に足し、節の見出し・判断の問い・失敗の形の検査を足した。document-review で、帰結の箇条書きと失敗の形の箇条書きが続いて一つの箇条書きとして表示される記法の崩れと、読む所で列を選べば済むという読者の疑問に答えていない点を見つけ、決定（論点3）の「繰り返し読む所で列を選ぶことを既定にしない」を、二つの箇条書きの間の一段落として足した | `node scripts/verification/validate-plugin.mjs` が通った。document-review（更新時観点）を通した | [各件の変更](#各件の変更) |
| `plugins/tumeda-dev/docs/development_standards/naming/core.md`、`scripts/verification/validate-plugin.mjs` | 1 の小見出しと、2 の読み違えの形と問いを足し、それぞれの検査を足した | `node scripts/verification/validate-plugin.mjs` が通った。document-review（更新時観点）を通し、指摘なし | [各件の変更](#各件の変更) |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md`、`scripts/verification/validate-plugin.mjs` | 5 の書き換えの読み違えの形と、同時の実行の決まりを足し、それぞれの検査を足した | `node scripts/verification/validate-plugin.mjs` が通った。document-review（更新時観点）を通し、指摘なし。編集後の skill-update-review は候補なし（`skill-update-review.md`） | [各件の変更](#各件の変更) |
| `plugins/tumeda-dev/skills/plugin-maintenance/initialize-repository-for-plugin/AGENTS.md.sample`、`AGENTS.md`、`scripts/verification/validate-plugin.mjs` | 4 の一文を直し、見本が直した後の文を持ち今の文を持たない検査を足した | `node scripts/verification/validate-plugin.mjs` が通った（管理する範囲が見本と一字一句同じかの検査を含む）。document-review（更新時観点）を通し、指摘なし | [各件の変更](#各件の変更) |
| `README.md`、`scripts/verification/validate-plugin.mjs` | 運用契約の一文を直し、直した後の文を持ち今の文を持たない検査を足した | `node scripts/verification/validate-plugin.mjs` が通った。document-review（更新時観点）を通し、指摘なし | [各件の変更](#各件の変更) |
| `.claude-plugin/marketplace.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`plugins/tumeda-dev/.codex-plugin/plugin.json`、`scripts/verification/validate-plugin.mjs` | 配布 version を 10.4.6 にした | `node scripts/verification/validate-plugin.mjs` が通った（宣言値と `expectedRelease` の一致を含む） | [MUST（必達）](#must必達) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
