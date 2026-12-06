# Design: UI（画面）の設計の skill を作る

## 元の依頼内容

利用先repositoryの作業から、`escalate-plugin-skill-fix` の既定の保留で引き渡された（2026-12-06）。提案・具体例・一周の中で分かったこと・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。利用者の原文（2026-12-05、chat）:

> エスカレとして、uiを考える前にuiデザイン設計のスキルを作って今回の再発防止をしようと思うけど、howは素人のこっちに答えはないから、基本的にあなたの中でwhyとwhatを満たすために提案してもらう。howのいきなりの提案じゃなくて、必要であればhowの設計やwhat whyまで巻き戻って聞いてもいい

> まだ1周終わってなくて、何が満たせてればいいかわかってないのにスキルができると思ってるのが理解できない

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 既にある skill を直すのではなく、UI の設計の skill を新しく作る | 利用者の「uiデザイン設計のスキルを作って」 |
| 防ぐ誤りは、画面を見る人の WHY と WHAT を擦り合わせずに画面の見た目（HOW）を出すこと。間に合わせの画面を写すこと、伝えたいことの無い強調で飾ること、描いた画面を確かめずに出すことを含む | 利用者の「今回の再発防止」と、指摘の原文（[引き渡し入力](./handoff-input.md) の「起きたこと」） |
| 利用者は UI の作り方（HOW）の答えを持たない。HOW は assistant が WHY と WHAT を満たすように提案する。assistant は、必要なら HOW の作り方や WHY・WHAT へ戻って利用者に問う | 利用者の「howは素人のこっちに答えはないから…必要であればhowの設計やwhat whyまで巻き戻って聞いてもいい」 |
| skill が満たすべきことの材料は、一周した作業で分かった「満たせていればよかったこと」 | 利用者の「まだ1周終わってなくて、何が満たせてればいいかわかってないのにスキルができると思ってる」と、[引き渡し入力](./handoff-input.md) の 14 項 |
| skill は利用先に依らない汎用の plugin の skill にし、利用先の業務の固有名を書かない | `plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md` |
| skill が扱う「UI」は、人が見て操作する app の画面（画面の中の chart・表・入力の form を含む）。slide や文書の見た目は含めない | 利用者の「全部ok」（2026-12-06、chat。assistant が範囲の a を推した問いへの応答） |
| skill の名前は `application-ui-design-screens`。「デザイン」は日本語では UI の見た目、英語では広義の設計と読まれやすく、UI の意味の名前には `ui` を明示する | 利用者の「application-ui-desin-screensがいいな」「特にui側は明示的にuiとつける方がわかりやすい」（2026-12-06、chat） |

## TL;DR

閲覧のアプリの画面を設計した作業で、assistant は、画面を見る人の WHY と WHAT を擦り合わせずに、間に合わせの画面を写し、伝えたいことの無い強調を足し、表示して確かめないまま見本を出した。task-design の WHY→WHAT→HOW の順序は既にあったが、画面に特有の問い（見る人、場面と端末、画面からする操作、時間の範囲）と、HOW を assistant が提案する役割、見本を表示して確かめる手順を持たなかった。この作業では、作業を一周して分かった 14 項を材料に、画面の設計の skill `application-ui-design-screens` を作り、task-design が画面を選んだら必ず呼ぶようにする。あわせて、見本を撮る依頼を `visual-inspector` に、新しい skill は元の作業を一周してから作る決まりを `escalate-plugin-skill-fix` に、「デザイン」の名前での決まりを命名の標準に足す。

## 完成後の姿

### skillの役割と方針

`application-ui-design-screens` は、画面を見る人の WHY と WHAT を利用者の言葉で揃え、それを満たす HOW を assistant が提案し、表示して確かめた見本で合意を取り、design に書ける形で返す（論点1）。利用者は HOW の答えを持たなくてよく、並べた候補から近いものを選び、見本を見て判断する。扱う画面は人が見て操作するアプリの画面で、slide や文書の見た目は扱わない（骨格の合意）。

方針（それぞれに、やってしまいがちな行動・帰結・判断の問い・一周の中の例を持つ。文面は `SKILL.md` の「方針」）:

| 方針 | 材料（[引き渡し入力](./handoff-input.md) の項） |
| --- | --- |
| WHY と WHAT は利用者の言葉で揃え、既にある画面や文書から推さない | 1、「起きたこと」 |
| WHY は一から書かせず、向きの違う候補から選んでもらう | 論点1 の利用者の発言 |
| 発言の中の理由と依頼を分けて読む | 9 |
| 分け方と比べ方は理由を添えて提案し、見る人が使うかを問う。数値は算出の仕方を例の数で示す | 2、8、10、11 |
| 強調と部品は、見せるもののどれかへ辿れるようにする。要約を前に、細部は畳む | 12、「その他の観察」の色、「起きたこと」 |
| 見本は、見せる前に使う端末の幅で表示して自分で見る | 6 |
| 見本への反応から、WHY・WHAT へ戻る | 7 |

受け持たないもの: design と議論の記録の管理（task-design、`facilitate-discussion`）、作った後の画面の確かめ（tasklist の実行の中の `visual-inspector`）、API の形（提供する側の責務）。

### 作業の流れ

- 起動: task-design が完成後の姿に `screen.md` を選んだら、変更の大小にかかわらず呼ぶ。利用者が直接呼んでもよい（論点7）。task-design から呼ばれた時は、各段の問いと提案を task-design の議論の記録の論点として進める。
- 段（論点1）:

| 段 | 決めること | 答える・提案する | 先へ進む条件 |
| --- | --- | --- | --- |
| 1. 見る人と場面 | 誰が、いつ、どの端末で、何のために開き、何を得たく、見た後に何をするか。場面が複数あるか | 利用者が選び、直す。assistant は向きの違う候補を並べる。既に利用者の言葉で記録があれば、引いて確かめるだけ | 場面ごとに利用者の言葉で引ける |
| 2. 見せるものとする操作 | 見せる情報、画面からする操作、時間の範囲と今の位置、比べ方と算出の仕方 | 意図は利用者、分解は assistant | 利用者が合意した |
| 3. 画面の構成 | 画面の一覧と移り方 | assistant が言葉で提案 | 利用者が合意した |
| 4. 配置の見本 | 配置、強調、状態ごとの見え方、見た目 | assistant が描き、撮って確かめてから見せる | 利用者が見本を見て合意した |
| 5. 反応から戻る | 反応がどの段の不足か | assistant | 戻った段で合意し直した |
| 6. 書き残す | `screen.md` の形 | assistant | 呼んだ側へ返した |

- 見本の確かめ（論点6）: 見本は素の HTML で描き、設計の記録の `screen-mock/` に置く。`visual-inspector` が使う端末の幅ごとに撮って見た目の崩れを見る。描いた側は返った画像を自分で読み、見せるものに照らした誤り（chart の物差し、例の値の偏りと食い違い、当たらない強調）を見る。撮れない時は、確かめていないことと足りないものを添えて見せる。
- 返す結果: 画面の役目と見せるもの、画面の構成、合意した見本の path、配置と強調の意図、状態ごとの見え方、値の出どころと、各段の合意の出典。

### 成果物のfile

| file | 変更 | 決めた論点 |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/application-ui-design-screens/SKILL.md` | 新規。役割、方針、起動と入力、段 1〜6、返す結果、受け持たないもの、禁止事項 | 論点1、3、5、7 |
| `plugins/tumeda-dev/skills/application-ui-design-screens/draw-and-check-mockups.md` | 新規。段 4 の見本の描き方、確かめ方、見せ方 | 論点5、6 |
| `.agents/skills/application-ui-design-screens` | 新規。skill の directory への symbolic link | 既存の構成（validator が全 skill に求める） |
| `plugins/tumeda-dev/skills/visual-inspector/SKILL.md` | 「設計の見本を撮る依頼」を足す。見本の依頼ではアプリ接続を要らず、`mockups` と `widths` を受け取り、崩れだけを判定する。description と必須入力の文に一文ずつ足す | 論点6 |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/catalog.md` | `screen.md` の行に、選んだら `application-ui-design-screens` で設計し結果を書くこと、扱う変化に画面の役目と構成を足す | 論点7 |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/screen.md` | 記入の手引きの頭に呼ぶことを、MUST に三項を、本文に「画面の役目と見せるもの」「画面の構成」「合意した見本」の欄を足す | 論点7 |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` | 新しい skill の提案に即時の指示が出た時、一周の前なら保留を勧める一問と判断の問い、失敗の形 | 論点8 |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/pending-escalations.md` | 保留時に「満たせていればよかったこと」の一覧を元の議論に置いて足し続け、引き渡す時に材料として含める | 論点8 |
| `plugins/tumeda-dev/docs/development_standards/naming/misreadable_words.md` ほか命名の索引 | 誤読されやすい語と、design（デザイン）の項 | 論点4 |
| `plugins/tumeda-dev/skills/README.md` | 一覧の task-design の下に一行。visual-inspector の行に、見本の確認にも使うこと | 論点3 |
| `scripts/verification/validate-plugin.mjs` | 新しい skill を暫定指示の consumer に足し、足した文の検査を足す。`expectedRelease` | 論点3〜8 |
| 四つの宣言値 | 10.2.3 から 10.3.0（MINOR。新しい skill で、呼べるものが増える） | 論点3 |

## 要件（Requirements）

### MUST（必達）

- `application-ui-design-screens` が、段 1・2 の合意の前に見本を描かず、既にある画面や文書から見る人と見せるものを推さず、表示して確かめていない見本を確かめていないと告げずに見せない。
- task-design が `screen.md` を選んだ時に、変更の大小にかかわらず `application-ui-design-screens` を呼ぶことが、`catalog.md` と `screen.md` から読める。
- `screen.md` が、画面の役目と見せるもの、画面の構成、合意した見本を書く欄を持つ。
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。

### 非目標

- slide や文書の見た目の設計。主な問いと見せるものの形が違う（骨格の合意）。
- 作った後のアプリの画面の確かめ方を変えること。tasklist の実行の中の `visual-inspector` の使い方は今のまま。
- 見本の見た目（色・書体）の決まりを持つこと。一周では、見た目の段は利用者が見本の見た目で良いと答え、設けなかった。見た目に独立の決まりが要ると分かった時に見直す。

### 受け入れ基準

- 14 項と論点1 の発言のそれぞれが、`SKILL.md` の方針・段か `draw-and-check-mockups.md` のどこかに当たる（[完成後の姿](#完成後の姿) の方針の表と、論点1 の検討記録の対応）。
- `plugin validation passed`。

## テスト方針

- `node scripts/verification/validate-plugin.mjs` で、足した文と新しい skill の構成（symbolic link、暫定指示の節）を確かめる。
- skill の振る舞いは、次に画面を設計する利用先の作業で使って確かめる。その作業で満たせていなかったことは、`escalate-plugin-skill-fix` で改善として引き渡す。

## （付録）前提とする既存仕様

- `task-design/SKILL.md` の 3-1（WHY→WHAT→HOW の合意の順序）: 上位が下位を規定する時、上位について相手の言葉を引用できなければ下位を書かない。画面の設計に特有の問いは持たない。
- `task-design/templates/outcome-sections/screen.md`: 合意した画面を `design.md` に書く形（wireframe、配置と強調の意図、状態ごとの見え方、表示に使う値の出どころ）。見る人と場面、得たいものを書く欄は無い。
- `visual-inspector/SKILL.md`: 動いている app の画面を Playwright で撮って確かめる。`appUrl`・`authentication`・`artifactRoot` を repository の context から受け取れなければ実行しない。設計の途中で描いた見本は扱わない。

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/docs/development_standards/naming/misreadable_words.md`（新規）、`naming/README.md`、`naming/what_to_try.md`、`development_standards/README.md` | 誤読されやすい語の文書と、最初の語 design（デザイン）。索引の行、予約語の節からの案内、file 数・量 | `plugin validation passed`。`document-review`（作成時・更新時観点）で指摘なし | [前提と根拠](#前提と根拠)（名前） |
| `plugins/tumeda-dev/skills/application-ui-design-screens/`（新規）、`.agents/skills/application-ui-design-screens`、`skills/README.md` | 画面の設計の skill（`SKILL.md`、`draw-and-check-mockups.md`）と一覧の行 | `plugin validation passed`。`document-review` で指摘なし。`skill-update-review`（構造案の採用前と編集後）で切り出しの候補なし | [完成後の姿](#完成後の姿) |
| `plugins/tumeda-dev/skills/visual-inspector/SKILL.md` | 設計の見本を撮る依頼 | 同上 | [作業の流れ](#作業の流れ) |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/catalog.md`、`screen.md` | 画面を選んだら呼ぶこと、画面の役目と見せるもの・構成・見本の欄 | `plugin validation passed`。`document-review` で指摘なし | [作業の流れ](#作業の流れ) |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md`、`pending-escalations.md` | 一周の前なら保留を勧める一問、材料の一覧を書き溜めて引き渡す手順 | `plugin validation passed`。`document-review` で指摘なし。`skill-update-review`（編集後）で候補なし | [成果物のfile](#成果物のfile) |
| `scripts/verification/validate-plugin.mjs`、四つの宣言値 | 足した文と新しい skill の検査、暫定指示の consumer、配布 version 10.3.0（MINOR） | `plugin validation passed` | [成果物のfile](#成果物のfile) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
