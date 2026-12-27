# tasklist: 締めくくりで利用者の訂正を並べて照らす script を作り、配布 version を上げる

設計は同じ directory の [`design.md`](design.md) を正とする。skill・docs・雛形の文の変更は、task-design の中で適用を終えている（`design.md` の付録「設計中に反映を終えた変更」）。このtasklistは、`design.md` の付録「tasklist・roadmapに載せて実行する変更」の4行を作る。

path は、断りが無ければ repository の root からの path である。`<scripts>` は `plugins/tumeda-dev/skills/task-design/task-design/scripts`、`<helper>` は `plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.mjs` を指す。

止まるtaskは置かない（利用者にしかできない操作も、利用者の確認も無い）。`tasklist-executor`は Phase 5 まで止まらずに進み、「完了後のaction」の手前で`completed`で返る。

## Phase 1: 議論の記録の応答欄を、印を付けて全件並べられる

### DoD（完了条件）

- `<helper>` が export する `listResponses(directory, name)` を、単一の形と分けた形の議論の記録に呼ぶと、全ての応答欄が、記録の file 名、論点の番号、回の番号、応答の見出し、利用者の原文、印（答え方の行の外の文を持つか）を付けて返る。
- 答え方の行の形だけの応答（「ok」「OK。」「全部ok」「a」「aで」「aでok」「8はb」「8:b」「論点26はok」「他はok」「8はb、他はok」）には印が付かない。それ以外の文を持つ応答（「全部オッケー」「bでいいよ」「論点3についてはok」「OKだけど、…」、訂正の文）と、二行目に文を持つ応答には印が付く。原文の無い応答欄（応答待ち）には印が付かない。
- 論点の番号の無い以前の見出し（`#### 提案1へのフィードバック`）と、認識合わせへの回答（`#### 認識合わせ1への回答（論点N）`）の応答欄も返る。
- `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs` が green。
- `facilitate-discussion` の編集後の `skill-update-review` の結果が `skill-update-review.md` にある。

### Tasks

- [x] `<helper>` に `listResponses` を足す
  - [x] 応答欄を見つけ、欄ごとの値を返す処理を書く
  - [x] 答え方の行の形を見分ける処理を書き、定めの置き場を comment で指す
  - [x] `inspect-discussion.test.mjs` に test を足す
  - [x] test の green を確かめる
- [x] `facilitate-discussion` に編集後の `skill-update-review` を明示適用する
  - [x] 編集後の `SKILL.md` と内部指示、構造案、元作業と返却先を渡す
  - [x] 結果を `skill-update-review.md` に書く
  - [x] 切り出しの候補が返ったら、自分で切り出さず、実装feedbackとして返す

### 各task詳細

#### `<helper>` に `listResponses` を足す

##### 応答欄を見つけ、欄ごとの値を返す処理を書く

- 対象: `<helper>`。既にある `resolveDiscussion`、`filesFor`、`source`、`scan`、`load` を使い、記録の解決と論点の境界の読み方を新しく作らない。
- 入出力: `listResponses(directory, name)` は、`resolveDiscussion` で記録を解決し、記録が無ければ空の配列を返す。記録が有れば、論点の範囲の file（分けた形では索引を除く範囲の file）ごとに、論点の中の h4 の応答の見出しを探す。
- 応答の見出し: `^(提案|認識合わせ|変更内容|提示)(\d*)への(フィードバック|回答|応答)(（論点\d+）)?$`。見出しの後ろの論点の括弧が無い以前の形も含む。
- 一件の値:
  - `file`: 記録の file 名（basename。分けた形では範囲の file 名）
  - `topic`: 見出しを含む論点の番号
  - `iteration`: 見出しの前で最も近い `### イテレーションI…` の I。無ければ `null`
  - `heading`: 見出しの文（`#### ` を除いた全文）
  - `original`: 見出しから次の深さ4以下の見出しまでの行のうち、`>` で始まる行から `>` と直後の空白一つを除いて改行でつないだ文。無ければ空文字
  - `needsReview`: 下の答え方の行の外の文を持てば `true`。`original` が空なら `false`
- 返す順: file の順（`filesFor` の順）、file の中の行の順。
- export する。既にある `inspect` の動作と出力は変えない。

##### 答え方の行の形を見分ける処理を書き、定めの置き場を comment で指す

- 定めは `plugins/tumeda-dev/skills/task-design/facilitate-discussion/round-trip.md` の「答え方を毎回添える」の「答え方の行の形」。関数の上の comment で、この file と節を指す。
- 見分け方: `original` の前後の空白を除き、改行・「、」・空白で区切った部分の全てが、次のどれかに当たれば答え方の行の形である。一つでも当たらなければ `needsReview` は `true`。
  - 合意の語: `ok`、`OK`、`全部ok`、`全部OK`（大文字小文字は問わない）。末尾の「。」「．」「.」「！」「!」は問わない。
  - 案の記号: 英字か数字の一文字。後ろに「で」か「でok」（大文字小文字は問わない）が付いてもよい。末尾の句点・感嘆符は問わない。
  - 論点の番号と答えの組: `(論点)?<数字>(は|:|：)<答え>`、または `他は<答え>`。`<答え>` は合意の語か案の記号。
- 言い回しの違いを答え方の行の形に入れない（「全部オッケー」「bでいいよ」「論点3についてはok」は `true`）。

##### `inspect-discussion.test.mjs` に test を足す

- 対象: `plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`。既にある `fixture(t)` で一時の directory を作り、記録の file を書いて `listResponses` を呼ぶ。
- 足す test:
  - DoD の二つ目に挙げた応答を一件ずつ持つ記録で、印の付き方が DoD のとおりになる。
  - 単一の形と分けた形（索引と範囲の file）の記録で、`file` が単一の形では記録の名前、分けた形では範囲の file 名になり、`topic`、`iteration`、`heading`、`original` が書いた記録と一致する。
  - 論点の括弧の無い以前の見出しと、認識合わせへの回答の見出しが返る。
  - code fence、HTML comment、引用の中にある見出しの例を応答欄として返さない（`scan` の扱いに従う）。
  - 記録が無い directory では空の配列を返す。

#### `facilitate-discussion` に編集後の `skill-update-review` を明示適用する

`<helper>` の動作を変えたため対象になる。結果は `skill-update-review.md` に「実装の時の編集後（Phase 1、facilitate-discussion）」として書く。

## Phase 2: 締めくくりの表を、並べた応答と照らせる

### DoD（完了条件）

- `node <scripts>/validate-wrap-up-review.mjs --directory <設計の記録のdirectory> --stage design` が、`task-design-discussion.md` と `discussion.md` の印の付いた応答を並べ、`wrap-up-review.md` の「設計の終わりの訂正」の表と照らし、並べた応答の数、表に行の無い応答、決められた値でない原因の種類の行、並べた応答に無い行を出す。三つのどれかがあれば終了 code 1、どれも無ければ 0 で終える。並べる応答が無ければ、表が無くても 0 で終える。
- `--stage implementation` が、`discussion.md` と `implementation_review.md` を読み、「実装の終わりの訂正」の表を照らす。
- `node --test <scripts>/validate-wrap-up-review.test.mjs` が green。
- この作業の設計の記録に `--stage design` で走らせ、並んだ応答が、記録の応答欄を読んで見分けた「答え方の行の外の文を持つ応答」と過不足無く一致する（論点9 の「日本語にして」が並ぶ）。
- root の `README.md` の「変更時の検証と前提」と、`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」に、新しい test の command がある。二つの一覧が同じ test の組でないと、`validate-plugin.mjs` が失敗する。
- `task-design` の編集後の `skill-update-review` の結果が `skill-update-review.md` にあり、`README.md` の変更に `document-review` を通した。

### Tasks

- [x] `<scripts>/validate-wrap-up-review.mjs` を作る
  - [x] 引数を読み、記録の応答を並べる処理を書く
  - [x] 表を読んで照らし、結果を出す処理を書く
  - [x] 原因の種類の値の一覧を export する
  - [x] `<scripts>/validate-wrap-up-review.test.mjs` を作る
  - [x] test の green と `node --check` を確かめる
- [x] この作業の設計の記録に走らせ、並んだ応答を記録と照らす
- [x] 全体 test の一覧に、新しい test を足す
  - [x] root の `README.md` に足し、`document-review` を通す
  - [x] `maintenance-plugin-context` に、context の「全体 test command」へ足すことを頼む
  - [x] `scripts/verification/validate-plugin.mjs` に、二つの一覧が同じ test の組かを照らす検査を足す
- [x] `task-design` に編集後の `skill-update-review` を明示適用する
  - [x] 編集後の `SKILL.md` と内部指示、構造案、元作業と返却先を渡す
  - [x] 結果を `skill-update-review.md` に書く
  - [x] 切り出しの候補が返ったら、自分で切り出さず、実装feedbackとして返す

### 各task詳細

#### `<scripts>/validate-wrap-up-review.mjs` を作る

##### 引数を読み、記録の応答を並べる処理を書く

- 引数: `--directory <path>` と `--stage design|implementation`。どちらも要る。
- `--stage` が読む記録と照らす表:

  | `--stage` | 読む記録（`listResponses` の `name`） | 照らす表の見出し |
  | --- | --- | --- |
  | `design` | `task-design-discussion.md`、`discussion.md` | 設計の終わりの訂正 |
  | `implementation` | `discussion.md`、`implementation_review.md` | 実装の終わりの訂正 |

- `<helper>` の `listResponses` を、この file からの相対 path（`../../facilitate-discussion/scripts/inspect-discussion.mjs`）で import する。二つの記録の結果をつなぎ、`needsReview` が `true` の応答だけを並べた応答とする。記録が無い時は、その記録の応答は無いものとする。
- 引数の誤り、記録を解決できない時（新旧の記録が共存する等、`resolveDiscussion` が失敗する時）は、理由を標準エラーに出して終了 code 1 で終える。締めくくりを済みにしない側に倒す。
- import の上の comment に、議論の記録の読み方を `facilitate-discussion` の helper に一つだけ置き、この script は表の形と照らし方だけを持つことと、directory を移すとこの読み込みが壊れて test が落ちることを書く（`wrap-up-review.md` の doc-enricher の提案2）。
- file の末尾で、`inspect-discussion.mjs` と同じく、直接実行された時だけ main を動かす（`validate-plugin.mjs` から import できるようにする）。

##### 表を読んで照らし、結果を出す処理を書く

- 表: `<directory>/wrap-up-review.md` の、見出しの文が照らす表の見出しと一致する見出し（深さ2〜4）の後の、最初の Markdown の表。表の頭の行は `#`、`記録`、`論点`、`応答の見出し`、`訂正の中身`、`原因の種類`、`扱った先` の列を持つ（並びは問わない）。列が欠ける時は、欠けた列を出して終了 code 1。
- 行と応答の対応: `記録` と応答の `file`、`論点`（`3` と `論点3` のどちらも数字として読む）と `topic`、`応答の見出し` と `heading`（前後の空白と `` ` `` を除いて比べる）が全て一致する時、その行はその応答の行である。一つの応答に行が二つ以上あってよい。
- 照らす物:
  - 表に行の無い応答: 並べた応答のうち、対応する行が一つも無いもの
  - 決められた値でない原因の種類の行: `原因の種類` が値の一覧に無い行（前後の空白と `` ` `` を除いて比べる）
  - 並べた応答に無い行: どの並べた応答にも対応しない行
- `wrap-up-review.md` か見出しか表が無い時は、表の行が無いものとして照らす（並べた応答が有れば全てが「表に行の無い応答」になる）。
- 出力（標準出力）:

  ```text
  並べた応答: <件数> 件
  表に行の無い応答:
  - <file> 論点<topic> <heading>: <original の一行目>
  決められた値でない原因の種類の行:
  - 行<#>: <原因の種類>
  並べた応答に無い行:
  - 行<#>: <記録> 論点<論点> <応答の見出し>
  ```

  当たる物の無い項目は「- なし」と書く。三つの項目のどれかに当たる物があれば終了 code 1、どれも無ければ 0。

##### 原因の種類の値の一覧を export する

- `export const causeKinds = ["codeを読めば分かる", "codeを読んでも分からない", "設計processの不足", "repositoryを問わず使えるcodeの構成", "構造上の問題", "一度だけ外れた", "確かめていない", "訂正でない"];`
- 並びと文字は、`plugins/tumeda-dev/skills/task-design/task-design/prevent-recurring-corrections.md` の「行ごとに原因と扱う先を決める」の二問目と一字一句同じにする。食い違いは Phase 3 の検査で止める。

##### `<scripts>/validate-wrap-up-review.test.mjs` を作る

- Node 標準の test runner（`node:test`）で書く。一時の directory に記録と `wrap-up-review.md` を書き、script を `spawnSync(process.execPath, [script, ...])` で走らせて、標準出力と終了 code を確かめる。
- 足す test:
  - 印の付いた応答が全て表にあり、値が一覧にあり、余分な行が無い時、終了 code 0。
  - 表に行の無い応答があると、その応答が出て終了 code 1。
  - 値の一覧に無い原因の種類の行があると、その行が出て終了 code 1。
  - 並べた応答に無い行（「ok」だけの応答の行等）があると、その行が出て終了 code 1。
  - 一つの応答に二行あっても、両方が対応して終了 code 0。
  - 並べる応答が無ければ、`wrap-up-review.md` が無くても終了 code 0。
  - `--stage design` は `task-design-discussion.md` と `discussion.md` の応答を並べ、`implementation_review.md` の応答を並べない。`--stage implementation` はその逆の組を並べ、それぞれ決めた見出しの表を照らす。
  - 分けた形の議論の記録で、`記録` の列に範囲の file 名を書いた行が対応する。
  - 表の列が欠けている時、引数の誤り、記録の新旧の共存で、終了 code 1。

##### test の green と `node --check` を確かめる

- `node --test <scripts>/validate-wrap-up-review.test.mjs` と `node --check <scripts>/validate-wrap-up-review.mjs` を走らせる。

#### この作業の設計の記録に走らせ、並んだ応答を記録と照らす

- `node <scripts>/validate-wrap-up-review.mjs --directory .design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes --stage design` を走らせる。この作業の `wrap-up-review.md` の「設計の終わりの訂正」の表は、この script の列で書いてある。並んだ応答が論点9 の一件だけなら、終了 code は 0 になる。
- `task-design-discussion/` の範囲の file の応答欄を読み、答え方の行の外の文を持つ応答を自分で拾い、並んだ応答と一件ずつ照らす。過不足があれば原因を確かめる。見分け方の誤りなら `<helper>` を直し、Phase 1 の test に足してから走らせ直す。記録が利用者の返事を引用（`>`）で書いていないことから来る過不足なら、`<helper>` を直さず、その応答欄と理由をこの task の下に書く。
- 結果（並んだ件数と応答の一覧、照らした結果）を、この task の下に書く。

##### 実施の結果（2026-12-27）

- 並んだ応答: 1 件。`task-design-discussion-6-10.md` 論点9 `提案0へのフィードバック（論点9）`（原文は「日本語にして」と「OK」の二行）。終了 code 0。
- 照らした結果: `task-design-discussion/` の応答欄 21 件（見出し 21 件）を `listResponses` で読み直した。答え方の行の外の文を持つ応答は論点9 の一件だけで、他の 20 件は「ok」か「OK」だけだった。過不足は無く、`<helper>` の直しも記録の直しも要らなかった。

#### 全体 test の一覧に、新しい test を足す

- root の `README.md` の「変更時の検証と前提」の、test を並べた文に `node --test plugins/tumeda-dev/skills/task-design/task-design/scripts/validate-wrap-up-review.test.mjs` を足す。
- 二つの一覧を照らす検査: `validate-plugin.mjs` で、`README.md` の「変更時の検証と前提」の段落にある `` `node …` `` の command の組と、context の「全体 test command」の節の `` - `node …` `` の行の command の組を読み、同じでなければ両方の組を出して失敗にする。並びは問わない。足す前に、今の四つで通ることを確かめ、一時的に片方の command を一つ消して失敗することを確かめてから戻す。`README.md` に cloud の test があるかを見る既にある検査は残す（`wrap-up-review.md` の「文書以外で直せるもの」）。
- `.agents/skills/tumeda-dev-plugin-context.md` は `maintenance-plugin-context` だけが書くため、consumer=`tasklist-executor`、必要理由（新しい test を全体 test に加えた）、必要 fact（「全体 test command」へ足す command と、成功の見え方）、確認元（`README.md`、test の file）を渡して頼む。

#### `task-design` に編集後の `skill-update-review` を明示適用する

`<scripts>` に script を足したため対象になる。結果は `skill-update-review.md` に「実装の時の編集後（Phase 2、task-design）」として書く。

## Phase 3: 原因の種類の値が script と文書で食い違うと、検査で止まる

### DoD（完了条件）

- `node scripts/verification/validate-plugin.mjs` が、`validate-wrap-up-review.mjs` の `causeKinds` と、`prevent-recurring-corrections.md` の二問目の値（`` - `<値>`: `` の行）を、並びも含めて照らし、一致すれば「plugin validation passed」を出す。
- 文書の値を一つ書き換えると、検査が食い違いを出して失敗し、戻すと通る。

### Tasks

- [x] `scripts/verification/validate-plugin.mjs` に値の一覧を照らす検査を足す
  - [x] 検査を書く
  - [x] 一時的に文書の値を一つ書き換えて失敗を確かめ、戻して通ることを確かめる

### 各task詳細

#### `scripts/verification/validate-plugin.mjs` に値の一覧を照らす検査を足す

- `validate-wrap-up-review.mjs` を import して `causeKinds` を読む。文書の値は、二問目の段（「2. その知識は、次のどれに当たるか。」から「その知識が、誤りの前から」の前まで）の `` ^   - `([^`]+)`: `` の行から読む。
- 二つの配列が長さ・並び・文字の全てで一致しなければ、両方の配列を出して失敗にする。既にある、値が一つずつ文書にあるかを見る検査は残す。
- `validate-plugin.mjs` は自身の test を持たないため、検査が止めることは、上の書き換えで失敗を一度起こして確かめる。
- 失敗を確かめた後は、`git diff -- plugins/tumeda-dev/skills/task-design/task-design/prevent-recurring-corrections.md` で書き換えが残っていないことを確かめる。

## Phase 4: 配布 version が 10.5.0 で揃う

### DoD（完了条件）

- `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[].version`、`scripts/verification/validate-plugin.mjs` の `expectedRelease` が `10.5.0` で、`node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。

### Tasks

- [x] version を 10.5.0 にする
  - [x] `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md` を読む
  - [x] 四つの宣言値と `expectedRelease` を書き換える
  - [x] 検査が通ることを確かめる

### 各task詳細

#### version を 10.5.0 にする

- 書き換える前に、四つの宣言値が今 `10.4.9` で揃っていることを確かめる。別の作業が先に version を上げて `10.4.9` でなくなっていても、この作業は `10.5.0` にする（`task-design-discussion.md` の論点16）。

## Phase 5: 品質checkと修正

### DoD（完了条件）

- 全 test が green。
- このrepositoryは lint・static analysis・format check の全体 command を持たない（`.agents/skills/tumeda-dev-plugin-context.md` の「全体 lint command」）。新しい script は `node --check` が通る。
- UI の変更は無い。

### Tasks

- [x] 全 test を走らせる
  - [x] `node scripts/verification/validate-plugin.mjs`
  - [x] `node scripts/verification/test-task-design-handoff.mjs`
  - [x] `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`
  - [x] `node --test plugins/tumeda-dev/skills/task-design/task-design/scripts/validate-wrap-up-review.test.mjs`
  - [x] `node --test scripts/verification/test-cloud-environment-recovery.mjs`
  - [x] 落ちた test があれば、原因を確かめて直し、全てを走らせ直す
- [x] 新しい script と変えた helper に `node --check` を走らせる

---

## Documentation reviewと実装後振り返り

- [x] codeを読んだ時や実装で、長く残す価値のある知識を得た場合、その場でdoc-enricherを提案modeで適用する
  - [x] 提案がある場合だけユーザー承認後に、承認された文書へ反映する
  - [x] 提案・承認判断を別taskへ先送りしない
> 実施の結果（2026-12-27）: 実装中に、利用者・review からの feedback と、実装と design のずれは生じなかった。doc-enricher は、得た知識が既に `wrap-up-review.md` の提案1・2 と本 tasklist に書かれているため、新しい提案は無かった。
- [x] 実装、review、確認からfeedbackまたは実装とのずれが生じた場合、feedbackを直接受け取ったskillがpluginの`facilitate-discussion`を`implementation_review.md`へ適用する。適用する担当を特定のskillに固定しない
  - [x] `discussion_directory=<working_dir>`と`discussion_file_name=implementation_review.md`を渡す
  - [x] 原文、関連する実装・design・plan、原因、採用方針、決定を渡し、修正済みでも記録を省略しない
  - [x] 「共有されていなかった知識の前提は何か」を確認する
  - [x] 「codeを読めば分かるか、設計意図か、作業の進め方の不足か」を確認する
  - [x] 「どこに書けば次回この議論が不要になるか」を確認し、合意後だけ反映する
  - [x] 決まった判断を呼び出し元へ返し、designまたはtasklist・roadmapの構造が変わる場合は同じworking directoryでtask-designへ戻す
  - [x] review後に実装を自動再開しない

---

## 完了後のaction

> この section のtaskは、`tasklist-executor`を起動する側が行う。`tasklist-executor`はこの section の手前で返り、起動する側が利用者のokを受けて行う（`tasklist-executor/caller-contract.md`の「利用者の発言を受けて進む所」）。

- [x] commit（phase単位かつ意味単位で分割）
  - 起動する側が、実差分へ`plan-commits`を当てて五つに分けて示し、利用者の「OK」（2026-12-27、chat）を受けて commit した: `listResponses`、`validate-wrap-up-review.mjs` と test の一覧、値の一覧の検査、version、この記録
  - 境界は、実差分へ`plan-commits`を当てて決める
  - MUST: まとめて一commitにしない
  - phaseごとに別commitにする（Phase 1 の `listResponses`、Phase 2 の script と test の一覧、Phase 3 の検査、Phase 4 の version）
  - 記録の分け方は `wrap-up.md` の「記録をcommitへ載せる順序」に従う。`tasklist.md` の checkbox と `skill-update-review.md` の実装の時の結果、`implementation_review.md` は、対応する変更 commit より後に置く
  - ユーザーが一部だけ承認した場合は承認範囲だけをcommitし、残りは待つ
  - ユーザーが不要と回答した場合は`[x] ~~commit~~（ユーザーが不要と回答）`の形式で完了扱いにする

- [ ] current branchをpushしてPRを作成する
  - この task と次の task は、この記録を commit した後に起動する側が行う（利用者の「OK」に含む）。行った結果は、PR と `main` の merge commit が持つ
  - [ ] commit taskの結果としてlocal commitが実際に一件以上あることを確認する。一件もなければpush・PRを実行しない
  - [ ] current branchが公開可能なnon-default branch（`20261227-adopt-escalated-wrap-up-and-remedy-fixes`）であることを確認する
  - [ ] `git push -u origin <current-branch>`を実行する
  - [ ] repository 側の `scripts/for_local/github/create_or_get_pr.sh` を実行する（`.agents/skills/tumeda-dev-plugin-context.md` の「Git / GitHub公開条件」）。issue を持たないため `Closes` は付けない
  - このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。前に見た状態を、今の状態として告げない。mergeの時期は利用者が決めるため、関係の無い返事に、PRの状態やmergeを促す言葉を添えない。

- [ ] escalate 経由の作業として、`main` へ取り込み、plugin を更新する（`plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md`）
  - [ ] `main` へ切り替え、`git merge --no-ff <作業branch>` で取り込む。merge commit の message は「Merge pull request #<PR番号>: <PRの題名>」
  - [ ] `main` を push する
  - [ ] marketplace と plugin を更新し、install された plugin の commit が `main` の先端と一致することを確かめる
  - [ ] 利用者に `/reload-plugins` を案内する
  - GitHub 上で PR を merge しない

---

## 参照

- 設計を正として書いた場所: 同じdirectoryの `./design.md`
- 完了条件、取消の完了、subtaskの分け方、checkboxを更新する時機の決まり: `tasklist-executor/SKILL.md`
- tasklistへ載せるtaskの範囲の決まり: `task-design/tasklist-design.md`
