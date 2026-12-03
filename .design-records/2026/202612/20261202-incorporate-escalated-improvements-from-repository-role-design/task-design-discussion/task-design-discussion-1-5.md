# 議論記録

この記録は、利用先の作業から引き渡された4件の改善を取り込む作業（[design.md](../design.md)、引き渡しの入力は [handoff-input.md](../handoff-input.md)）の議論を扱う。

## 論点1: `design.md` の骨格と、4件を一つの作業で扱うという前提

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 大。骨格と前提が変わると、論点の立て方と `design.md` の全体が変わる。他は小）

### イテレーション0（論点1）: TBD込みの骨格と前提を示す

#### 提案0（論点1）

骨格: `design.md` をtask-designの雛形の構成で書き、「完成後の姿」には次の三つのsectionを置く。

```text
完成後の姿
  文書にまとめる知識と、その保ち方（documentation.md）    提案4: Terraformの版ごとに推奨される書き方
  担当、状態、引き継ぎを持つ作業の流れ（workflow.md）     提案1: 見本を誰がいつ配置するか
                                                          提案2: 雛形とこのrepository自身のinstanceの関係
                                                          提案3: 雛形が読めない時に止まる流れ
  文書以外に作るfileの中身（file-deliverables.md）      提案1: AGENTS.md.sampleの中身
                                                          提案2: 汎用にした雛形の中身
                                                          提案3: task-design/SKILL.mdに足す文面
```

前提: 4件を一つの設計の記録・一つのPRで扱う。
4件は互いに独立しているが、どれも同じ利用先の作業から来ており、引き渡しの合意も一度に受けている。
一つのPRにまとめても、件ごとにcommitを分ければ、件ごとに取り消せる。

#### 検討記録（論点1・イテレーション0）

task-designのcatalogの各行の「選ぶかを決める問い」を4件に当てた。

- documentation: 提案4はdocsの新設・本質的な更新であり、catalogの「codeが中心でない作業で必ず選ぶsection」で必須になる
- 作業の流れ: 提案1は見本を誰がいつ配置するか、提案2はinstanceを作る時の流れ、提案3はtask-designのStep 1で止まる流れであり、担当と先へ進む条件が変わる
- 文書以外のfile: 提案1の見本、提案2の雛形、提案3のSKILL.mdは、documentation以外のfileの成果物である。既存skillの本質的な更新では必須になる
- skillの役割・判断の方針（skill-policy）: 4件とも、skillの長く続く役割や受け持つ範囲は変えないため選ばない
- 画面、data、呼び出し元から見える保証、codeの責務配置、実行環境、インフラの構成、移行前の振る舞いの保存、調査そのものの成果: 今回変わらないため選ばない。提案4の版の範囲を公式の文書で確かめるのは、documentationの根拠を得る調査であり、調査そのものが主な成果ではない

4件を一つの作業で扱う前提は、引渡しの時にassistantが決めた進め方であり、利用者の原文が無い。
`design.md` の「前提と根拠」に、根拠が無い前提として挙げた。
前の同じ種類の作業（引き渡された22件を一つの設計の記録・一つのPRで扱った作業）では、利用者が「保留中の22件をまとめて一つの設計の記録・一つのPRで渡す」計画に「ok」と答えていた。今回は、その合意が無い。

設計前の調査で、次の事実を確かめた（`design.md` の「前提とする既存仕様」）。

- このrepositoryは、雛形のfileを自分のinstanceとしても使っている（`.agents/skills` がpluginの `skills/` へのsymbolic link）。雛形にこのrepository固有の事実がある理由はこれであり、提案2の論点の中心になる
- validatorが、雛形の中のこのrepository固有の文を検査している
- pluginにある見本のfileは、`prepare-design-record/.gitignore.sample` だけである

#### 提案0へのフィードバック（論点1）

**結果:** 合意

> ok

chatで、骨格（三つのsectionと各提案の割り当て）と、4件を一つの設計の記録・一つのPRで扱う前提の両方を問い、この返答を受けた（2026-12-03）。

### 決定（論点1）

`design.md` はtask-designの雛形の構成で書き、「完成後の姿」には次の三つのsectionを置く。

- 文書にまとめる知識と、その保ち方: 提案4（Terraformの版ごとに推奨される書き方）
- 担当、状態、引き継ぎを持つ作業の流れ: 提案1（見本を誰がいつ配置するか）、提案2（雛形とこのrepository自身のinstanceの関係）、提案3（雛形が読めない時に止まる流れ）
- 文書以外に作るfileの中身: 提案1（`AGENTS.md.sample` の中身）、提案2（汎用にした雛形の中身）、提案3（`task-design/SKILL.md` に足す文面）

skill-policyのsectionは、4件ともskillの長く続く役割や受け持つ範囲を変えないため選ばない。

4件は一つの設計の記録・一つのPRで扱う。
4件は互いに独立しているため、一つのPRの中でも件ごとに取り消せるようにcommitを分ける（分け方は `plan-commits` で計画する）。

## 論点2: 雛形と、このrepository自身のinstanceをどう分けるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 中。validator、root `README.md`、`.agents/` の説明が答えで変わる。戻しにくさ: 中。directoryの構造と検査が答えを前提に作られる。確かめる手間: 中。複数のfileとdirectoryの構造を見て判断する。他は小）

### イテレーション0（論点2）: 分け方の二案を、分けた後に満たすことへ当てて示す

#### 提案0（論点2）

##### 何が困っているか

このrepositoryでは、`.agents/skills` が `plugins/tumeda-dev/skills/` へのsymbolic linkである。
そのため、次の二つが同じfileになっている。

- このrepositoryのinstance: `.agents/skills/tumeda-dev-plugin-context.md`
- 利用先へ配る雛形: `plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md`

同じfileであるため、次のことが起きている。

- 雛形に、このrepositoryの事実（version bumpの規約、remoteとPR作成scriptのpath、全体 test command、置き場所の一覧等）が入っている。
  利用先で `maintenance-plugin-context` が雛形を写すと、利用先に当てはまらない事実が入る。
  消すと部分的な雛形を自作することになるため、利用先の作業では記録を見送った（handoff-input.md の2）
- 逆に、このrepositoryで事実を記録すると、配る雛形が変わる。
  issue #29 は、`doc-enricher` の置き場所の一覧をこのrepositoryで保存しようとした時に、これに気づいて切り出された
- validatorが、雛形の中のこのrepository固有の文（`default branchの上で直接commitしない。作業はbranchで行う。` 等）を検査している

##### 分けた後に満たすこと

1. 配る雛形には、どの利用先にも当てはまる見出し、記入の手引き（HTML comment）、参照する共通項目だけがある
2. このrepositoryも、利用先と同じpath（`<git-root>/.agents/skills/tumeda-dev-plugin-context.md`）のinstanceを使う。
   `maintenance-plugin-context` の手順に、このrepository用の分岐を作らない。
   根拠は root `README.md` の運用契約「このrepositoryだけを例外にしない」
3. このrepositoryで、開発中のskillをsourceのまま使える今の状態を保つ。
   今は `.claude/skills` → `.agents/skills` → `plugins/tumeda-dev/skills/` と辿る
4. このrepositoryのinstanceが、配る物（`plugins/tumeda-dev/`）に入らない

##### a. （推奨）`.agents/skills` を実directoryにし、skillごとのsymbolic linkと、このrepositoryのinstanceを置く

```text
.agents/skills/                         実directory（今はsymbolic link）
├── advance-roadmap -> ../../plugins/tumeda-dev/skills/advance-roadmap
├── ...（skillのdirectoryごとに一つ。今は19個）
├── visual-inspector -> ../../plugins/tumeda-dev/skills/visual-inspector
└── tumeda-dev-plugin-context.md        このrepositoryのinstance（実file）

plugins/tumeda-dev/skills/
└── tumeda-dev-plugin-context.md        配る雛形。このrepositoryの事実を除く
```

- 雛形にあるこのrepositoryの事実は、instanceへ移す。`.claude/skills` → `.agents/skills` のsymbolic linkはそのまま残す
- validator: このrepository固有の文の検査を、雛形からinstanceへ移す。雛形には、汎用の見出しとcommentの検査を残す。
  あわせて、`plugins/tumeda-dev/skills/` の各skillのdirectoryに対応するsymbolic linkが、
  `.agents/skills/` にあり、余分なsymbolic linkが無いことを検査する
- 説明を直すfile: root `README.md` の運用契約、`.agents/AGENTS.md`、
  `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」
- 条件1〜4をすべて満たす
- 代わりに、skillを足す・消す・名前を変える時に、`.agents/skills/` のsymbolic linkも直す手間が増える。
  直し忘れると、そのskillをこのrepositoryで使えないが、validatorの検査で気づける

##### b. `.agents/skills` のsymbolic linkを残し、雛形だけを `maintenance-plugin-context` のdirectoryへ移す

```text
plugins/tumeda-dev/skills/
├── maintenance-plugin-context/
│   └── templates/tumeda-dev-plugin-context.md    配る雛形（汎用）
└── tumeda-dev-plugin-context.md                   このrepositoryのinstance（今のfileのまま）
```

- `maintenance-plugin-context` の「解決とmaintenance」4が雛形を読む場所を、`templates/` へ変える
- 条件1〜3を満たし、条件4を満たさない。
  このrepositoryのinstanceが、配る物に入り続ける。利用先では読まれないfileだが、`skills/` の直下に置く例外の説明が、雛形からinstanceへ理由を変えて残る
- symbolic linkを直す手間は増えない

##### 推す理由

aを推す。条件4まで満たすのはaだけである。bは、雛形を汚さなくなる代わりに、このrepositoryの事実を配る物に入れ続ける。
aで増える手間（symbolic linkの追随）は、validatorの検査で漏れに気づけるため、気づかないまま残ることは無い。

aでは、雛形を `skills/` の直下に置く理由（このrepositoryのinstanceを兼ねる）が無くなる。
雛形を `maintenance-plugin-context` のdirectoryへ移すかは、別に問う（論点3）。

#### 検討記録（論点2・イテレーション0）

##### 判断: 雛形とinstanceを、どの形で分けるか

###### 判断対象・必須条件・根拠

判断するのは、配る雛形と、このrepositoryのinstanceを別のfileにする形である。
必須条件は提案0の「分けた後に満たすこと」の1〜4とした。根拠は次のとおりである。

- 条件1: `maintenance-plugin-context/SKILL.md` の「解決とmaintenance」の二つの規則。
  5は、templateをinstanceへコピーし、確認できる安定factだけを要求されたsectionへ書く。
  7の後段は、推測・空欄の補完・部分templateの自作をしない。
  雛形にこのrepositoryの事実があると、この二つを同時には守れない
- 条件2: root `README.md` の運用契約「このrepository自身も…instanceを持つ。…このrepositoryだけを例外にしない」
- 条件3: commit 6595554「公開しているskillを自身も使えるようシンボリックリンクを貼る」。
  `.claude/skills` は `../.agents/skills` へのsymbolic linkであり、
  このrepositoryのClaude Codeはここからskillをsourceのまま読む
- 条件4: issue #29 の事実「この repository の一覧が利用先へ配布される雛形に入る」

###### 調べた事実

- `.agents/skills` は `../plugins/tumeda-dev/skills` へのsymbolic link（2026-07-20、commit 6595554）。
  `.agents/AGENTS.md` は次のように書く。
  「`maintenance-plugin-context` の解決手順をこのrepositoryで実行し、instanceとして書き込むと配布templateを汚染する」
- `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」は、雛形を直下に置く例外の理由を、
  「この file は plugin repository 自身の context を兼ねる」とする。
  この例外は、別の作業（#26）で動かさないと決め、分け方の設計を issue #29 へ切り出していた。
  その作業の記録は `.design-records/2026/202611/20261122-reorganize-shared-skill-references/` にある
- validator（`scripts/verification/validate-plugin.mjs`）は、`contextTemplate` に対して次の両方を `requireText` で検査している
  - 汎用の文: `## task-design`、`### UI確認環境` 等の見出し、記入の手引きのcomment
  - このrepository固有の文: `` `plugins/tumeda-dev/docs/agent_execution_standards/` ``、
    `default branchの上で直接commitしない。作業はbranchで行う。`
- `scripts/` の中に、`.agents/skills` のpathを前提にするものは無い（`.agents/plugins/marketplace.json` の読取だけがある）
- 技術検証（Claude Code 2.1.333）: 一時のGit repositoryで、`.agents/skills/` を実directoryにした。
  中にskillのdirectoryへのsymbolic linkと普通のfileを置き、`.claude/skills` → `../.agents/skills` とした。
  `claude -p` でそのskillを起動でき、普通のfileがあっても妨げにならなかった
- Codex: 公式の文書のskillsの頁を取得した。
  頁は `developers.openai.com/codex/skills` から `learn.chatgpt.com/docs/build-skills` へ移っていた。
  該当箇所は取得の打切りより後にあり、要約でしか読めなかった。
  要約では、Codexは `$REPO_ROOT/.agents/skills` 等を探し、「symlinked skill folders」に対応してsymbolic linkの先を読む。
  原文での照合は未確認であり、この手元にCodexが無いため実際の動作も未確認である

###### 案の評価

- a: 条件1〜4を満たす。条件3のうちClaude Codeは技術検証で確かめた。
  Codexは要約での確認にとどまるため、実装の時に、このrepositoryでCodexからskillを使えることを確かめる必要がある
- b: 条件4を満たさない。手間は最も少ない
- 採らなかった形（必須条件を満たさない）:
  - このrepositoryだけinstanceを別のpathに置き、`maintenance-plugin-context` がplugin repositoryでは別のpathを読む。
    条件2を満たさない
  - 雛形とinstanceを同じfileのまま、このrepositoryの事実をroot `README.md` 等へ移す。
    次にこのrepositoryで事実を記録すると、`maintenance-plugin-context` はinstance（＝雛形）へ書くため、条件1が再び崩れる

aを推す。決め手は条件4であり、aが引き受ける代償はsymbolic linkの追随とCodexでの確認である。

#### 提案0へのフィードバック（論点2）

**結果:** 問い返し（解くかを決める前に、今回問題になった理由を問う）

> 問題になってることはわかったけど、
> なんで今回問題になったの？
> それによって解くかどうか決まる

提案0は、問題を解くことを前提に、分け方だけを問うていた。
利用者は、何が問題かは分かった上で、解くかどうかを、今回問題になった理由で決めるとした（2026-12-03、chat）。
解くかどうかが決まる前に、分け方（提案0のa・b）は決められない。

### イテレーション1（論点2）: 今回問題になった理由を示し、解かない案を加えて問い直す

#### 提案1（論点2）

##### 今回問題になった理由

原因は2026-09-01からあった。
今回表に出たのは、新しい利用先でinstanceを作る手順を、規則どおりに進めたためである。

1. 2026-07-20: `.agents/skills` をsymbolic linkにした。この時の雛形は記入の手引き（comment）だけで、困ることは無かった
2. 2026-09-01: 運用契約に「このrepository自身もinstanceを持つ」と足し、このrepositoryの事実をinstanceへ書いた。
   instanceは雛形と同じfileのため、ここから配る雛形にこのrepositoryの事実（version bump、remote、PR作成script、test command等）が入った
3. 2026-10-11と2026-11-15: 別の二つの利用先がinstanceを作った。どちらのinstanceにも、このrepositoryの事実は入っていない。
   作った時に、雛形の中身を利用先の事実へ書き換えたためである。書き換えは、規則の「部分templateの自作をしない」から外れるが、誰も気づかなかった
4. 2026-11-22: このrepositoryの `doc-enricher` 用の置き場所の一覧（22行）を、instance＝雛形へ保存した。
   同じ日に別の作業がこの問題に気づき、issue #29 を切り出したが、解いていない
5. 2026-11-30: 新しい利用先で、公開の条件（push・PRの条件）を利用者に確かめ、instanceへ記録しようとした。
   規則どおり雛形を写すと、このrepositoryの事実が入る。消すと規則から外れる。どちらもできず、記録を見送った。
   この利用先には、今もinstanceが無い

##### 解かない時に続くこと

- 利用先で初めてinstanceを作るたびに、止まって記録を見送るか、規則を外れて書き換えるかになる。
  見送った利用先は、公開の条件等を、作業のたびに利用者へ確かめ直す
- このrepositoryで事実を記録するたびに、配る雛形へ足される（これまで2回）

どちらも、起きる回数は多くない。
instanceを作るのは利用先ごとに一度であり、作った・作ろうとしたのは、これまで3回である。

##### 案

- a. （推奨）解く。分け方は提案0のa（`.agents/skills` を実directoryにし、skillごとのsymbolic linkと、このrepositoryのinstanceを置く）
- b. 解く。分け方は提案0のb（symbolic linkを残し、雛形だけを `maintenance-plugin-context` のdirectoryへ移す）
- c. 解かない。今の形のまま、上の「解かない時に続くこと」を受け入れる

##### 推す理由

aを推す。回数は少ないが、二つの向きのどちらも、起きるたびに戻らない形で残る。
利用先では、事実が記録されないまま作業が進むか、規則から外れた書き換えが残る。
このrepositoryでは、配る雛形にこのrepositoryの事実が積み上がる。
これまでの二つの利用先で表に出なかったのは、規則を外れた書き換えで避けていたためであり、問題が無かったためではない。

#### 検討記録（論点2・イテレーション1）

##### 調査: 雛形にこのrepositoryの事実が入った時期と、利用先のinstanceへの影響

###### 問い・探索先・方法

問い: 雛形に事実が入ったのはいつか。今回より前に、利用先でinstanceを作った時に、同じことが起きなかったのはなぜか。
探索先と方法:

- 雛形の履歴: `git log -S` で、このrepository固有の文（`### version bump`、`` remote: `origin` ``、`### 置き場所の一覧`、`node scripts/verification/validate-plugin.mjs`、`なし。このrepositoryはskill`）が入ったcommitを探した
- 利用先のinstance: この開発機にある利用先repositoryで、`.agents/skills/tumeda-dev-plugin-context.md` の有無と、作られた日（`git log --diff-filter=A`）を調べた。
  あるものは、このrepository固有の文字列（`plugins/tumeda-dev`、`validate-plugin`、このrepositoryの名前）の件数を数え、作られた時の版の見出しと本文を読んだ

###### 結果

- 雛形: `### version bump`、remote、test command、「なし。このrepositoryはskill…」は commit 07bf921（2026-09-01）で入った。
  その commit message は、このrepository自身のinstanceが全sectionでcommentだけだったため、確かめた事実を書き込んだとする。
  `### 置き場所の一覧` は commit 9b3ac32（2026-11-22）で入った
- 利用先のinstance: 二つの利用先にあり、作られた日は2026-10-11と2026-11-15で、どちらも雛形に事実が入った後である。
  どちらも、このrepository固有の文字列は0件だった。
  2026-11-15のinstanceは、雛形と同じ見出しの下に、その利用先の事実（remote、default branch、branchの形等）が書かれていた。
  雛形を写した後に中身を書き換えたと読める。どう作ったかの記録は無く、作り方そのものは確認できない
- 今回の利用先には、今もinstanceが無い

###### 解釈と案への影響

原因（同じfile）は2026-09-01からあった。
二つの利用先で表に出なかったのは、規則を外れた書き換えで避けていたためである。
今回は、規則どおりに写すか消すかを判断しようとして、表に出た。

利用者の問いは、解くかどうかを決めるためのものである。
そこで、提案0の二つの分け方に、解かない案（c）を加えて問い直す。

採らなかった形: 解かずに、規則の方を「写した後、記入済みの事実を消してから書いてよい」と緩める。
利用先の向きは止まらなくなるが、このrepositoryで記録するたびに配る雛形へ足される向きは残る。
緩めた規則の下でも、利用先は配られた事実を毎回消すことになるため、案にしなかった。

#### 提案1へのフィードバック（論点2）

**結果:** 問い返し（「instance」の意味と、何が問題かが分からない）

> instanceって何。この言葉含めて何が問題になってるかわからない

提案0と提案1は、`maintenance-plugin-context` の手順の中の語「instance」を、意味を書かずに使っていた。
利用者はこの語の意味が分からず、何が問題かも読み取れなかった（2026-12-03、chat）。
a・b・cを選ぶ前に、この語を使わずに、何が問題かを書き直す必要がある。

### イテレーション2（論点2）: 「instance」を使わずに、何が問題かを書き直して問い直す

#### 提案2（論点2）

##### 言葉

- context（`tumeda-dev-plugin-context.md`）: skillが作業中に読む、そのrepositoryに固有の事実を書いたfileである。
  例えば、文書の置き場所、testのcommand、push・PRの条件を書く。各repositoryの `.agents/skills/` に一つ置く
- 雛形: pluginが配る、contextの空の形である。見出しと書き方の説明だけを持つ。
  repositoryにcontextが無い時、`maintenance-plugin-context` が雛形を写してcontextを作り、確かめた事実だけを書き込む

提案0と提案1の「instance」は、このcontextのことである。

##### 何が問題か

このrepositoryでは、`.agents/skills` が、配るskillの置き場所 `plugins/tumeda-dev/skills/` へのsymbolic linkである。
そのため、このrepository自身のcontextと、配る雛形が、同じ一つのfileになっている。

```text
.agents/skills/tumeda-dev-plugin-context.md               このrepository自身のcontext
        │  .agents/skills がsymbolic linkのため、辿ると同じfileになる
        ▼
plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md    利用先へ配る雛形
```

同じfileであるため、次の二つが起きる。

1. このrepositoryが自分の事実（versionの上げ方、PRを作るscript、testのcommand等）をcontextへ書くと、配る雛形にも入る
2. 利用先がcontextを作る時に雛形を写すと、このrepositoryの事実が付いてくる。
   規則は、頼まれた節だけへ書き、他の節を消さず、雛形を自分で作り直さないとする。
   そのため、付いてきた事実を消せない。消さなければ、利用先に当てはまらない事実がcontextに残る

##### 今回問題になった理由

提案1の「今回問題になった理由」を、上の言葉で言い直す。

- 雛形にこのrepositoryの事実が入ったのは、2026-09-01である
- その後、二つの利用先がcontextを作った（2026-10-11、2026-11-15）。
  どちらも、写した後に中身をその利用先の事実へ書き換えていた。規則から外れるが、誰も気づかなかった。
  そのため、表に出なかった
- 今回の利用先は、push・PRの条件をcontextへ書こうとして、規則どおりに進めた。
  付いてきた事実を消すことも、残すこともできず、書くのを見送った。この利用先には、今もcontextが無い

##### 解かない時に続くこと

- 利用先で初めてcontextを作るたびに、止まって書くのを見送るか、規則から外れて書き換えるかになる。
  見送った利用先は、push・PRの条件等を、作業のたびに利用者へ確かめ直す
- このrepositoryで事実を書くたびに、配る雛形へ足される（これまで2回）

どちらも、起きる回数は多くない。contextを作った・作ろうとしたのは、これまで3回である。

##### 案

- a. （推奨）分ける。`.agents/skills` を、symbolic linkでない普通のdirectoryにする。
  中に、skillごとのsymbolic linkと、このrepository自身のcontext（普通のfile）を置く。
  配る雛形からは、このrepositoryの事実を抜く。
  代わりに、skillを足す・消す・名前を変える時に、symbolic linkも直す手間が増える。直し忘れはvalidatorで気づける
- b. 分ける。symbolic linkは今のまま残す。
  空の雛形を `maintenance-plugin-context` のdirectoryへ新しく作り、利用先はそれを写す。
  今のfileは、このrepository自身のcontextとして残る。
  手間は増えないが、このrepositoryのcontextが、配る物の中に入ったままになる。利用先では読まれない
- c. 分けない。上の「解かない時に続くこと」を受け入れる

##### 推す理由

aを推す。回数は少ないが、起きるたびに後に残る。
利用先では、事実が書かれないまま作業が進むか、規則から外れた書き換えが残る。
このrepositoryでは、配る雛形にこのrepositoryの事実がたまっていく。
bも二つとも止めるが、このrepositoryのcontextを配る物に入れ続ける。配る物からも外せるのは、aだけである。

#### 検討記録（論点2・イテレーション2）

##### 訂正: 提案0と提案1の言葉

提案0と提案1は、「instance」を、`maintenance-plugin-context/SKILL.md` の中の意味のまま、説明なしで使っていた。
これは `docs/documentation_standards/everyday_wording.md` の二つ目の型（聞き慣れているが、ここだけの意味を載せている）に当たる。
提案0への応答には「問題になってることはわかった」とあった。
しかし今回の応答から、「instance」の意味は伝わっておらず、何が問題かも十分には伝わっていなかったと分かった。

##### 書き直しの方針

- 「instance」は「context」と書く。issue #29 の題「plugin repository の context と、配布する context の雛形を分ける」と同じ言い方である
- 案a・b・cの中身は、提案0・提案1から変えていない。言葉と、何が問題かの説明だけを書き直した

##### 気づいた事実

「instance」は、利用者が読む文書にも出る。
root `README.md` の運用契約（11〜12行目）と、`.agents/AGENTS.md`（3行目）である。
案aまたはbでこれらの説明を直す時に、同じ言い直しが要る。

#### 提案2へのフィードバック（論点2）

**結果:** 合意（a）

> a

提案2の案aへの合意である（2026-12-03、chat）。

### 決定（論点2）

配る雛形と、このrepository自身のcontext（`maintenance-plugin-context` の手順の語ではinstance）を、別のfileに分ける。
分け方は、提案0と提案2の案aとする。

```text
.agents/skills/                         普通のdirectory（今はsymbolic link）
├── advance-roadmap -> ../../plugins/tumeda-dev/skills/advance-roadmap
├── ...（skillのdirectoryごとに一つ。今は19個）
├── visual-inspector -> ../../plugins/tumeda-dev/skills/visual-inspector
└── tumeda-dev-plugin-context.md        このrepository自身のcontext（普通のfile）

plugins/tumeda-dev/skills/
└── tumeda-dev-plugin-context.md        配る雛形。このrepositoryの事実を抜く
```

- 今の雛形にあるこのrepositoryの事実は、このrepository自身のcontextへ移す。
  配る雛形に何を残すかは論点4、雛形を置く場所は論点3で決める
- `.claude/skills` → `../.agents/skills` のsymbolic linkは、そのまま残す
- `maintenance-plugin-context` の手順に、このrepository用の分岐を作らない。
  このrepositoryも、利用先と同じ `<git-root>/.agents/skills/tumeda-dev-plugin-context.md` を読み書きする
- validator（`scripts/verification/validate-plugin.mjs`）:
  - このrepository固有の文の検査を、雛形からこのrepository自身のcontextへ移す
  - 雛形には、汎用の見出しと記入の手引きの検査を残す
  - `plugins/tumeda-dev/skills/` の各skillのdirectoryに対応するsymbolic linkが `.agents/skills/` にあり、
    余分なsymbolic linkが無いことを検査する
- 説明を直すfile: root `README.md` の運用契約、`.agents/AGENTS.md`、
  `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」。
  直す時に、利用者が読む文の「instance」を「context」と言い直す
- 実装の時に、このrepositoryでCodexからskillを使えることを確かめる。
  提案0の検討記録のとおり、Codexは公式文書の要約でしか確かめていない

選んだ理由: 起きる回数は少ないが、二つの向きのどちらも、起きるたびに後に残る。
利用先ではcontextを作れずに事実が書かれないまま作業が進むか、規則から外れた書き換えが残る。
このrepositoryでは、配る雛形にこのrepositoryの事実がたまっていく。
案bも二つを止めるが、このrepositoryのcontextを配る物に入れ続ける。配る物からも外せるのは案aだけである。

受け入れた代償: skillを足す・消す・名前を変える時に、`.agents/skills/` のsymbolic linkも直す手間が増える。
直し忘れは、validatorの検査で気づける。

## 論点3: 雛形を `maintenance-plugin-context` のdirectoryへ移すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」）

**依存先:** 論点2（aに決まれば、雛形を `skills/` の直下に置く理由が無くなり、直下の原則へ戻すかを問える。bに決まれば、移すことがb自体に含まれるため、この論点は取り下げる）

### イテレーション0（論点3）: 論点2の決定を受けて、雛形を置く場所を問う

#### 提案0（論点3）

- a. （仮決め）`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` へ移す。
  根拠: `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」は、一つのskillが持つ雛形を、そのskillのdirectoryの中へ置くとする。
  雛形を直下に置く例外の理由（このrepository自身のcontextを兼ねる）は、論点2の決定で無くなった。
  雛形を読むのは `maintenance-plugin-context` だけであり、同skillは既に `templates/temporary-override.md` を持つ。
  file名は、写した先（`.agents/skills/tumeda-dev-plugin-context.md`）と同じ名前のままにする。
  変えるfile:
  - `maintenance-plugin-context/SKILL.md` の「解決とmaintenance」4: 雛形を読む場所を変える。
    「親の親directory（pluginの `skills/` root）」から、「このskillのdirectoryの `templates/tumeda-dev-plugin-context.md`」へ
  - `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」: 例外の段落を消す
  - `scripts/verification/validate-plugin.mjs`: 雛形のpath（`contextTemplate` 等）と、例外の段落への検査
- b. `skills/` の直下に残す。README の例外は、理由を「`maintenance-plugin-context` が直下から読む」に変えて残す。
  直下の決まりを破る理由が、置き場所を変えないことだけになる

#### 検討記録（論点3・イテレーション0）

論点2はaに決まった（2026-12-03）。
このrepository自身のcontextは `.agents/skills/` の普通のfileになり、配る雛形と同じfileではなくなる。
そのため、雛形を `skills/` の直下に置く理由（このrepository自身のcontextを兼ねる）が無くなった。
決める範囲: 雛形を `skills/` の直下に残すか、`maintenance-plugin-context` のdirectoryへ移すか。
残る不足: 移す場合に直すfile（`maintenance-plugin-context/SKILL.md` の「解決とmaintenance」4、validator、
`plugins/tumeda-dev/skills/README.md`）の箇所の洗い出し。

##### 調査: 雛形のpathを参照する箇所

問い: 雛形を移すと、どのfileが変わるか。
方法: このrepositoryを `tumeda-dev-plugin-context.md` で検索した。
利用先のpath（`.agents/skills/...`）を指すものと、雛形のpathを指すものに分けた。

結果: 雛形のpathを指すのは、`maintenance-plugin-context/SKILL.md` の「解決とmaintenance」4、
`plugins/tumeda-dev/skills/README.md` の例外の段落、validator（`contextTemplate` と、雛形の文への `requireText`）である。
`.agents/AGENTS.md` と root `README.md` の説明は、論点2の決定で直す。
他の箇所（`create_or_get_pr.sh`、`tasklist-design.md` 等）は、利用先のpathを指すため変わらない。

#### 提案0へのフィードバック（論点3）

**結果:** 合意（a）

> ok

論点3・4・6・8・17をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点3）

配る雛形を、`plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md` から
`plugins/tumeda-dev/skills/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` へ移す。
file名は、写した先（`.agents/skills/tumeda-dev-plugin-context.md`）と同じ名前のままにする。

変えるfile:

- `maintenance-plugin-context/SKILL.md` の「解決とmaintenance」4: 雛形を読む場所を、
  「親の親directory（pluginの `skills/` root）」から、
  「このskillのdirectoryの `templates/tumeda-dev-plugin-context.md`」へ変える
- `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」: 雛形を直下に置く例外の段落を消す
- `scripts/verification/validate-plugin.mjs`: 雛形のpath（`contextTemplate` 等）と、例外の段落への検査を直す

選んだ理由: `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」は、
一つのskillが持つ雛形を、そのskillのdirectoryの中へ置くとする。
直下に置く例外の理由（このrepository自身のcontextを兼ねる）は、論点2の決定で無くなった。
雛形を読むのは `maintenance-plugin-context` だけであり、同skillは既に `templates/` に別の雛形を持つ。

## 論点4: 汎用にした雛形に何を残すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `maintenance-plugin-context/SKILL.md` の「解決とmaintenance」5と、雛形の各節の記入の手引き）

### イテレーション0（論点4）: 雛形の各節を、汎用の部分とこのrepositoryの事実に分ける

#### 提案0（論点4）

- a. （仮決め）見出しと記入の手引き（HTML comment）だけを残し、このrepositoryの事実の行は、すべてこのrepository自身のcontextへ移す。
  手引きを事実に置き換えた節は、置き換える前の手引きへ戻す。
  根拠: 論点2の提案0の条件1（配る雛形には、どの利用先にも当てはまるものだけを置く）。
  commit 07bf921（2026-09-01）が、下の節の手引きを、このrepositoryの事実に置き換えた（検討記録）。

  | 節 | 配る雛形 |
  | --- | --- |
  | `## doc-enricher` の `### 置き場所の一覧` | 見出しと表を消す。`doc-enricher` は、一覧が返らなければ作って保存を頼む（`doc-enricher/SKILL.md`） |
  | `## task-design` の `### version bump` | 見出しと本文を消す。`## task-design` の直下に、07bf921の前の手引き「技術検証 command、成果物配置、技術検証制約、tasklist設計で必要な事項だけこの下に記載」を戻す |
  | `### Git / GitHub公開条件` | 事実の行を消し、07bf921の前の手引き「commit、push、PRをtasklistへ含められる条件、remote、branch規約。公開を常に要求する記述にはしない」を戻す |
  | `### UI確認環境`、`### Branch / issue 契約`、`### 基盤の参考実装`、`### ドメイン駆動設計の採用` | 今の手引きを残し、「なし。このrepositoryは…」等の事実の行を消す |
  | `## 共通` の6項目 | 事実の行を消し、07bf921の前の手引き（例: 「例: `AGENTS.md`。skill が読むべき instruction file と役割を記載」）を戻す |
  | 他の節（`### 作業の外へ残るactionの差し込み`、`## visual-inspector` 等） | 手引きだけであり、変えない |

- b. 事実の行を消すだけにし、手引きは戻さない。見出しだけの節が残り、利用先で何を書けばよいかが分からない

#### 検討記録（論点4・イテレーション0）

決める範囲: 今の雛形の各節のうち、どの見出し・記入の手引き・本文を配る雛形に残し、どれをこのrepositoryのinstanceへ移すか。
既決の条件: 論点2の分け方によらず、配る雛形には、どの利用先にも当てはまるものだけを残す（論点2の提案0の条件1）。
残る不足:

- 節ごとの仕分け。例えば `### 置き場所の一覧` の見出しを空で残すか、`### UI確認環境` 等の「なし。このrepositoryは…」の行をどう扱うか
- validatorが雛形に求めている文との突き合わせ

##### 調査: 雛形に、このrepositoryの事実が入った時の変更

問い: 今の雛形のどの行が、このrepositoryの事実か。事実が入る前は、各節に何が書かれていたか。
方法: 雛形の変更履歴（`git log`）を見て、事実を入れたcommit 07bf921 の差分と、その一つ前の版（`07bf921^`）の手引きを読んだ。
その後のcommitで足された節（基盤の参考実装、ドメイン駆動設計の採用等）は、今の版で手引きと事実の行を分けた。

結果:

- 07bf921 は、`## task-design` の直下の手引き、`### UI確認環境`、`### Git / GitHub公開条件`、`### Branch / issue 契約`、
  `## 共通` の6項目の手引きを消し、このrepositoryの事実の行に置き換えた。`### version bump` もこの時に足された
- その後、`### UI確認環境` と `### Branch / issue 契約` の手引きは、事実の行の上に書き直されて戻った
- `### 置き場所の一覧` は commit 9b3ac32（2026-11-22）で足された
- `### 基盤の参考実装` と `### ドメイン駆動設計の採用` は、手引きと「なし。このrepositoryは…」の行の両方を持つ

#### 提案0へのフィードバック（論点4）

**結果:** 合意（a）

> ok

論点3・4・6・8・17をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点4）

配る雛形には、見出しと記入の手引き（HTML comment）だけを残す。
このrepositoryの事実の行は、すべてこのrepository自身のcontextへ移す。
commit 07bf921（2026-09-01）が手引きをこのrepositoryの事実に置き換えた節は、置き換える前の手引きへ戻す。

| 節 | 配る雛形 |
| --- | --- |
| `## doc-enricher` の `### 置き場所の一覧` | 見出しと表を消す。`## doc-enricher` の直下の手引きは残す |
| `## task-design` の `### version bump` | 見出しと本文を消す |
| `## task-design` の直下 | 手引き「技術検証 command、成果物配置、技術検証制約、tasklist設計で必要な事項だけこの下に記載」を戻す |
| `### Git / GitHub公開条件` | 事実の行を消し、手引き「commit、push、PRをtasklistへ含められる条件、remote、branch規約。公開を常に要求する記述にはしない」を戻す |
| `### UI確認環境`、`### Branch / issue 契約`、`### 基盤の参考実装`、`### ドメイン駆動設計の採用` | 今の手引きを残し、「なし。このrepositoryは…」等の事実の行を消す |
| `## 共通` の6項目 | 事実の行を消し、下の手引きを戻す |
| 他の節（`### 作業の外へ残るactionの差し込み`、`## visual-inspector` 等） | 手引きだけであり、変えない |

`## 共通` の6項目へ戻す手引き（07bf921の一つ前の版）:

- `### プロジェクト指示`: 「例: `AGENTS.md`。skill が読むべき instruction file と役割を記載」
- `### アーキテクチャ文書`: 「例: `docs/architecture.md`。設計意図・責務境界を知る文書だけ記載」
- `### 開発規約`: 「例: `docs/development/formatting.md`。命名、formatting、test 方針などを記載」
- `### テスト方針`: 「例: test の配置・命名・必須範囲を記載。実行 command は書かない」
- `### 全体 test command`: 「例: package test suite を実行する command と前提条件を記載」
- `### 全体 lint command`: 「例: repository 全体の lint / format check command と前提条件を記載」

選んだ理由: 配る雛形には、どの利用先にも当てはまるものだけを置く（論点2の提案0の条件1）。
事実の行を消すだけでは、見出しだけの節が残り、利用先で何を書けばよいかが分からない。

## 論点5: `AGENTS.md` の見本を、どのskillがどの時点で配置するか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 中。どのskillの手順と説明が変わるか、見本をどこに置くか、配布versionの上げ方が答えで変わる。戻しにくさ: 中。新しいskillを作ると、利用者と他のskillがその名前で呼ぶようになる。他は小）

### イテレーション0（論点5）: 配置する担当と時点の候補を洗い出す

#### 提案0（論点5）

##### 何が困っているか

利用先repositoryに `AGENTS.md` が無いと、skillが読む「プロジェクト指示」が無い。
プロジェクト指示は、作業の開始時に必ず読まれる、repository全体の作業の決まりである。
今は、どのskillも `AGENTS.md` の有無を確かめていない。
引き渡しの元の利用先では、利用者が無いことに気づき、このrepositoryの `AGENTS.md` を写して、合わない箇所を手で直した。
別の利用先でも、「memory を使わない」節を手で書いていた。
利用者が気づくまで、`AGENTS.md` が無いまま作業が進む。

##### 担う形が満たすこと

1. 利用先で作業を始める時に、利用者が気づかなくても、`AGENTS.md` が無いことに気づく。
   根拠は利用者の原文「なかったらそれを配置するっていう」（handoff-input.md の1）
2. 配置を担うskillの名前と説明が約束する範囲に、repositoryのrootへ `AGENTS.md` を置くことが入る。
   根拠は `docs/development_standards/naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」

##### a. （推奨）新しいskillを作り、task-designが新しい作業を始める時に呼ぶ

- 新しいskillは、repositoryのrootに `AGENTS.md` が無ければ、見本から置く。利用者が直接呼ぶこともできる
- task-designは、設計の記録を用意した直後、設計前調査でプロジェクト指示を読む前に、このskillを呼ぶ。
  位置は `task-design/SKILL.md` のPrepareStep 3の初めである
- 条件1を満たす。task-designは新しい作業の入口であり、`advance-roadmap` の各phaseもtask-designを通る
- 条件2を満たす。新しいskillの名前と説明を、`AGENTS.md` を置くことに合わせて付けられる。
  名前は、見本の置き場所と一緒に論点6で問う
- 代わりに、skillが一つ増え、配布versionはMINORになる（論点13）。
  task-designを通らずに始めた作業では気づかない。その時は利用者が直接呼ぶ

##### b. `prepare-design-record` の手順に足す

- 手順6（`.design-records/.gitignore` に見本の行が無ければ、提案して足す）の隣に、`AGENTS.md` の確かめを足す
- 条件1を満たす。task-designが新しい作業を始める時に必ず通る
- 条件2を満たさない。名前と説明は「新しい作業の設計の記録を用意する」であり、repositoryのrootの `AGENTS.md` は入らない。
  手順6の `.gitignore` は `.design-records/` の中のfileなので入る。手順6を先例に広げると、名前が中身を表さなくなる
- skillは増えない

##### c. `maintenance-plugin-context` に足す

- skillが「プロジェクト指示」を求めた時に、`AGENTS.md` が無ければ、配置を提案する
- 条件1を最も広く満たす。プロジェクト指示を求める7つのskill（`think-through`、`task-design`、`tasklist-executor` 等）のどこから来ても気づく
- 条件2を満たさない。説明は「repository context、作業限定の暫定指示、配布version規約を管理する」であり、
  `AGENTS.md` そのものを作ることは入らない
- 加えて、`think-through` のように毎ターン呼ばれるskillの途中に、置くかどうかの問いが割り込む

##### 推す理由

aを推す。条件1と2の両方を満たすのはaだけである。bとcは、既にあるskillの名前と説明の範囲を外れる。
aの代償のうち、task-designを通らない作業で気づかないことは、残しても困ることが少ない。
`tasklist-executor` と `advance-roadmap` は、task-designが作った計画を実行するため、その前にtask-designを通っている。

#### 検討記録（論点5・イテレーション0）

利用者の原文（handoff-input.md の1）:

> エスカレで、AGENTS.md.sampleをプラグイン側で置いて欲しいな。なかったらそれを配置するっていう。

決める範囲: 利用先に `AGENTS.md` が無いことを、どのskillがどの時点で確かめ、見本を配置するか。配置の前に利用者の承認を挟むか。
前例: `prepare-design-record` の手順6は、`.design-records/.gitignore` に見本 `.gitignore.sample` の行が無ければ、
足す行を利用者へ提案し、承認されたら足す。
候補（未比較）:

- `maintenance-plugin-context`: 共通項目「プロジェクト指示」が `AGENTS.md` を指す
- `prepare-design-record`: 新しい作業の始めに必ず通る
- 新しいskill

残る不足:

- 各候補の名前と説明が約束する範囲に、`AGENTS.md` の配置が入るか。
  確かめ方は `docs/development_standards/naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」
- 利用先で最初に通る時点の比較
- Claude Code は `CLAUDE.md` を読むため、このrepositoryと同じく `CLAUDE.md` を `AGENTS.md` へのsymbolic linkにするか

##### 判断: `AGENTS.md` の配置を、どのskillがどの時点で担うか

###### 判断対象・必須条件・根拠

判断するのは、利用先に `AGENTS.md` が無いことに気づき、見本から置く担当と時点である。
必須条件は、提案0の「担う形が満たすこと」の1と2とした。
上の決める範囲のうち、次の三つは、どのskillが担うかと別に答えられるため、別の論点に分けた。

- `CLAUDE.md` だけがあるrepositoryで、見本を置くか: 論点15
- 見本を置く時に、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして作るか: 論点16
- 見本を置く前に、利用者の承認を挟むか: 論点17

###### 調べた事実

- 今、`AGENTS.md` の有無を確かめるskillは無い。
  pluginの中の `AGENTS.md` への言及は、`doc-enricher/place-map.md` の置き場所の例と、雛形の置き場所の一覧（このrepositoryの事実）だけである
- 「プロジェクト指示」を `maintenance-plugin-context` へ求めるskillは7つある。
  `think-through`、`doc-enricher`、`task-design`、`advance-roadmap`、
  `visual-inspector`、`tasklist-executor`、`test-runner` である
  （`maintenance-plugin-context/SKILL.md` の「選択的読取」の表）
- 候補の名前と入口の説明（`description`）:
  - `prepare-design-record`: 「新しい作業の設計の記録（`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/`）を用意する」
  - `maintenance-plugin-context`: 「tumeda-dev pluginのrepository context、作業限定の暫定指示、配布version規約を管理する」
- 先例: `prepare-design-record` の手順6は、新しい作業を始める時に、`.design-records/.gitignore` を見本と照らす。
  足りない行を提案し、承認されたら足す。見本（`.gitignore.sample`）は、そのskillのdirectoryにある
- 過去の設計の記録の「決定」の節に、利用先へ `AGENTS.md` を置くことを決めたものは無い。
  `.design-records/` の議論記録を `AGENTS.md` で検索し、当たった決定の節を読んだ

###### 案の評価

- a: 条件1と2を満たす。代償は、skillが一つ増えることと、task-designを通らない作業で気づかないこと
- b: 条件2を満たさない。手順6が先例に見えるが、`.gitignore` は名前の範囲（設計の記録）に入り、`AGENTS.md` は入らない。
  naming/core.md の、既に入っている中身の一つを根拠に範囲を読み広げる失敗に当たる
- c: 条件2を満たさない。気づける経路は最も広いが、毎ターン呼ばれるskillの途中に問いが割り込む
- 採らなかった形:
  - 自動では確かめず、利用者が新しいskillを呼んだ時だけ置く。条件1（原文「なかったらそれを配置する」）を満たさない
  - task-designの手順の中で、task-design自身が置く。task-designの説明は設計の進め方であり、条件2を満たさない。
    aでtask-designへ足すのは、新しいskillを呼ぶ一行だけである

aを推す。決め手は条件2であり、aが引き受ける代償は、skillが一つ増えることと、task-designを通らない作業での見落としである。

#### 提案0へのフィードバック（論点5）

**結果:** 問い返し（aの場合にどんなskillになるかを見てから選ぶ）

> 決まりじゃないけど、aの場合にどんなスキルになるかによってどれを選ぶか決まる

「決まりじゃないけど」は、この返事が論点5の決定ではない、という意味に読んだ（2026-12-03、chat）。
提案0は、aで作る新しいskillを「`AGENTS.md` が無ければ見本から置く」としか書いておらず、中身と大きさが読めなかった。
次の回で、aの場合のskillの中身を示して問い直す。

### イテレーション1（論点5）: aの場合の新しいskillの中身を示して問い直す

#### 提案1（論点5）

##### aの場合の新しいskill（見込み）

まだ決まっていない部分は、どの論点で決めるかと、今の見込みを添えて示す。

```text
plugins/tumeda-dev/skills/prepare-agents-md/   仮の名前。名前と置き場所は論点6で問う
├── SKILL.md                                   数十行の見込み
└── AGENTS.md.sample                           見本。中身は論点7で問う
```

入口の説明（`description`）の見込み:

> 利用先repositoryのrootに `AGENTS.md` が無い時に、見本から置く。
> task-designが新しい作業を始める時に呼ぶ。利用者が直接呼んでもよい。`AGENTS.md` が既にあれば何もしない。

手順の見込み:

1. Gitのrootを取得する。取れなければ、置かずに返す
2. rootに `AGENTS.md` があれば、何もせずに返す。中身は読まず、直さない
3. `CLAUDE.md` だけがある時の扱い。論点15で問う
4. 見本の中身を示し、置くかを利用者に問う。
   論点17で問う。見込みは、`prepare-design-record` の手順6と同じく承認を挟む
5. 承認されたら `AGENTS.md` を置く。
   `CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置くかは、論点16で問う
6. 置いたことと、利用先ごとに書き足す箇所（repositoryの役割と構成への導線等）を伝えて返す

このほか、すべてのskillと同じく、「作業限定の暫定指示を取得する」節を持つ。

##### 他のfileの変更

- `task-design/SKILL.md`: PrepareStep 3の初めに、このskillを呼ぶ一行を足す
- `scripts/verification/validate-plugin.mjs`: 暫定指示の節を検査するskillの一覧（`overrideConsumers`）へ足す
- 配布version: MINOR（論点13）

##### このskillに入れないこと

既にある `AGENTS.md` へ、見本の更新（共通の節の追加・修正）を届けることは入れない。
原文は「なかったらそれを配置するっていう」であり、既にある時のことは言っていないためである。
入れると、このskillは「無い時に一度だけ置く」ものから、「見本と照らし続ける」ものに変わる。
入れるかは、論点18で別に問う。

##### 比べるための、b・cの場合の変更

- b: `prepare-design-record/SKILL.md` の手順に一つ足し、見本を `prepare-design-record/` に置く。
  skillの名前と説明は「設計の記録を用意する」のまま、説明の範囲を外れた手順を持つ
- c: `maintenance-plugin-context/SKILL.md` に節を一つ足し、見本をそのdirectoryに置く。
  プロジェクト指示を返す処理の途中に、置くかの問いが入る

##### 案

案は提案0と同じである。

- a. （推奨）新しいskillを作り、task-designが新しい作業を始める時に呼ぶ
- b. `prepare-design-record` の手順に足す
- c. `maintenance-plugin-context` に足す

aを推す理由も提案0と同じである。条件1（作業の始めに無いことに気づく）と条件2（担うskillの名前と説明の範囲に入る）の両方を満たすのは、aだけである。
aのskillは小さいが、一つの仕事だけを持つ小さなskillは、今のpluginにもある（`name-work-directory`）。

#### 検討記録（論点5・イテレーション1）

##### 調査: aで作る新しいskillの中身と大きさ

###### 問い・探索先・方法

問い: aで作る新しいskillは、どんな中身と大きさになるか。新しいskillを足すと、他にどのfileが変わるか。
探索先と方法:

- 一つの仕事だけを持つ既存のskill: `plugins/tumeda-dev/skills/` の各 `SKILL.md` の行数と役割を見た
- skillの登録: `plugins/tumeda-dev/.claude-plugin/plugin.json` と `.codex-plugin/plugin.json` を読んだ
- 全skillへの検査: `scripts/verification/validate-plugin.mjs` を、`作業限定の暫定指示` で検索した
- 手順のうち未決の部分: 論点6・7・15〜17の決める範囲と照らした

###### 結果

- `name-work-directory/SKILL.md` は64行で、作業のdirectoryのbasenameを決めることだけを持つ。
  `prepare-design-record` から呼ばれる
- skillの登録: Codexのmanifestは `"skills": "./skills/"` とdirectoryを指す。Claude Codeのmanifestにskillの一覧は無い。
  `skills/` の下にdirectoryを置けば読み込まれ、manifestへの追記は要らない
- 全skillへの検査: validatorは、`overrideConsumers` に並べたskillの `SKILL.md` が
  「## 作業限定の暫定指示を取得する」節を持つことを検査する（1566〜1569行）。新しいskillも、この節を持ち、一覧へ足す

###### 解釈と案への影響

- aのskillの手順のうち、3〜5は論点15〜17の答えで変わる。提案1では、見込みとして示した
- 原文は、無い時に置くことだけを言う。
  既にある `AGENTS.md` へ見本の更新を届けるかは、skillの中身を大きく変えるが、原文に無い。
  利用者が選ぶ材料になるため、提案1に入れないことを明示し、論点18として立てた

#### 提案1へのフィードバック（論点5）

**結果:** 修正要求（aの新しいskillを、このpluginを使い始めるrepositoryの初期化skillにする）

> そんな薄いスキルだったら、このプラグイン適用においての初期化スキルとかにしてほしいな

提案1のaは、`AGENTS.md` を置くことだけを持つ薄いskillだった（2026-12-03、chat）。
利用者は、新しいskillを作るなら、`AGENTS.md` だけでなく、このpluginを使い始める時の初期化を受け持つskillにすることを求めた。
新しいskillを作る方向（a）は保ち、skillの範囲を変える修正である。初期化に何を入れるかは、利用者の原文では決まっていない。

### イテレーション2（論点5）: 新しいskillを、このpluginを使い始める時の初期化skillにして問い直す

#### 提案2（論点5）

##### 初期化skillの見込み

```text
plugins/tumeda-dev/skills/initialize-repository-for-plugin/   仮の名前。名前と置き場所は論点6で問う
├── SKILL.md
└── AGENTS.md.sample                                          見本。中身は論点7で問う
```

入口の説明（`description`）の見込み:

> 利用先repositoryが、tumeda-dev pluginを使うために置いておく物を確かめ、足りない物を見本から置く。
> task-designが新しい作業を始める時に呼ぶ。利用者が直接呼んでもよい。足りない物が無ければ何もしない。

##### 初期化で確かめる物

| 物 | 扱い |
| --- | --- |
| rootの `AGENTS.md` | 入れる。今回の引渡しの提案1である |
| `.design-records/.gitignore` | 今は `prepare-design-record` の手順6が、新しい作業のたびに確かめる。初期化skillへ移すかは、論点19で問う |
| repositoryのcontext（`.agents/skills/tumeda-dev-plugin-context.md`） | 入れない。作成と更新は `maintenance-plugin-context` だけが行い、skillが事実を求めた時に作る。初期化で空のまま作ると、その決まりに反する |
| think-throughを毎ターン差し込むhook（このrepositoryの `.claude/hooks/`） | 入れない。引渡しの4件の範囲外である |

##### 手順の見込み

1. Gitのrootを取得する。取れなければ、何も置かずに返す
2. 確かめる物ごとに有無を見る。全部あれば、何もせずに返す
3. 足りない物を一覧にし、置く中身を示して、置くかを利用者に問う。承認を挟むかは論点17で問う
4. 承認された物だけを置く。`AGENTS.md` を置く時の `CLAUDE.md` の扱いは、論点15と16で問う
5. 置いた物と、利用先ごとに書き足す箇所（repositoryの役割と構成への導線等）を伝えて返す

後で、pluginを使い始める時に置く物が増えたら、「初期化で確かめる物」に足す。

##### 呼ぶ時点と、他のfileの変更

提案1と同じである。

- task-designは、設計の記録を用意した直後、設計前調査でプロジェクト指示を読む前に、このskillを呼ぶ（PrepareStep 3の初め）
- `scripts/verification/validate-plugin.mjs` の `overrideConsumers` へ足す
- 配布versionはMINOR（論点13）

##### 問うこと

論点5を、この初期化skillを新しく作り、task-designが新しい作業を始める時に呼ぶ形で決めてよいか。
提案0の条件1（作業の始めに無いことに気づく）と条件2（担うskillの名前と説明の範囲に入る）を、この形も満たす。

#### 検討記録（論点5・イテレーション2）

##### 調査: 利用先repositoryに置く物で、初期化に入りうるもの

###### 問い・探索先・方法

問い: このpluginを使い始める時に利用先repositoryへ置く物は、`AGENTS.md` のほかに何があるか。
探索先と方法:

- `plugins/tumeda-dev/` の追跡しているfileを、`sample`、`hook`、`settings` で探した
- skillとdocsを、「利用先repository」と「置く」「複製」「コピー」の組、`.sample` で検索した
- このrepositoryの `.claude/` の中身を見た

###### 結果

- pluginの中の見本は、`prepare-design-record/.gitignore.sample` だけである。
  `prepare-design-record/SKILL.md` の手順6と「.gitignoreの見本」、`tasklist-executor/blocker-resolution.md` が、利用先での複製を書く
- repositoryのcontextは、`maintenance-plugin-context` が作る。
  同skillは、consumer skillがcontextを直接作成・更新しないこと、事実の依頼が無ければ空のcontextを作らないことを定める
- このrepositoryの `.claude/hooks/` には、think-throughを毎ターン差し込むscriptがある。
  `think_through_session_start.sh` と `think_through_user_prompt.sh` である。
  pluginはこのhookを配っていない。引渡しの1の具体例は、利用先にこのhookが無いことを書いている

###### 解釈と案への影響

- 初期化には、`AGENTS.md` を入れる
- `.design-records/.gitignore` は、移すと `prepare-design-record` の手順が変わる。
  `prepare-design-record` だけを呼ぶ作業（task-designを通らない調査の記録等）での確かめ方も変わる。
  そのため、論点19として分けた
- repositoryのcontextは、`maintenance-plugin-context` の決まりに反するため入れない
- think-throughのhookは、初期化に入りうるが、引渡しの4件の範囲外である。範囲に入れるかは利用者が決める

#### 提案2へのフィードバック（論点5）

**結果:** 合意

> ok

提案2（初期化skillを新しく作り、task-designが新しい作業を始める時に呼ぶ）への合意である（2026-12-03、chat）。

### 決定（論点5）

利用先repositoryに `AGENTS.md` が無い時に見本から置くことは、新しく作る初期化skillが受け持つ。
初期化skillは、利用先repositoryがtumeda-dev pluginを使うために置いておく物を確かめ、足りない物を見本から置く。

- 呼ぶ時点: task-designが新しい作業を始める時に呼ぶ。
  設計の記録を用意した直後、設計前調査でプロジェクト指示を読む前（`task-design/SKILL.md` のPrepareStep 3の初め）である。
  利用者が直接呼んでもよい。足りない物が無ければ何もしない
- 初期化で確かめる物: rootの `AGENTS.md`。`.design-records/.gitignore` を移すかは論点19で決める
- 入れない物:
  - repositoryのcontext。作成と更新は `maintenance-plugin-context` だけが行い、skillが事実を求めた時に作る
  - think-throughを毎ターン差し込むhook。引渡しの4件の範囲外である
- 手順: Gitのrootを取得し、確かめる物ごとに有無を見て、足りない物を示して置き、置いた物と書き足す箇所を伝える。
  承認を挟むかは論点17、`CLAUDE.md` の扱いは論点15と16、既にある `AGENTS.md` への更新は論点18で決める
- 他のfileの変更: `task-design/SKILL.md` に、このskillを呼ぶ一行を足す。validatorの `overrideConsumers` へ足す。
  skillの名前と見本の置き場所は、論点6で決める

選んだ理由: 条件1（利用者が気づかなくても、作業の始めに無いことに気づく）と、
条件2（担うskillの名前と説明が約束する範囲に入る）の両方を満たす。
`prepare-design-record` と `maintenance-plugin-context` へ足す案は、名前と説明の範囲を外れる。
`AGENTS.md` を置くだけのskillは薄すぎるため、利用者の求めにより、pluginを使い始める時の初期化を受け持つskillにした。
