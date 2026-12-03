# Design: 利用先の作業から引き渡された4件の改善を取り込む

## 元の依頼内容

利用先repositoryの作業で `escalate-plugin-skill-fix` の保留メモに控えた4件を、元の作業の完了の後に、このrepositoryへ引き渡した。
引き渡しの入力は [handoff-input.md](handoff-input.md) にある（提案、具体例、根拠、利用者の原文、合意の範囲）。

利用者の引渡しの指示（2026-12-01、chat）:

```text
1 ok 2はa
```

（assistantの問い「次に何をするか: a. plugin への引き渡し（保留メモ 001〜004）、b. 次の issue」への返答）

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 4件を一つの設計の記録・一つのPRで扱う | 利用者の原文「ok」（2026-12-03、chat。骨格と、4件を一つの設計の記録・一つのPRで扱う前提を問うた論点1への返答） |
| 配る雛形と、このrepository自身のcontextを、`.agents/skills` を普通のdirectoryにして別のfileに分ける | 利用者の原文「a」（2026-12-03、chat。論点2の提案2への返答） |
| `AGENTS.md` が無い時に見本から置くことは、新しく作る初期化skillが受け持ち、task-designが新しい作業を始める時に呼ぶ | 利用者の原文「そんな薄いスキルだったら、このプラグイン適用においての初期化スキルとかにしてほしいな」と「ok」（2026-12-03、chat。論点5の提案1への修正要求と、提案2への返答） |
| 既にある `AGENTS.md` へ見本の更新を届ける。共通の節を印で囲んだ、pluginが管理する範囲として置き、初期化skillが見本と照らす | 利用者の原文「ok」（2026-12-03、chat。論点18の「a・b・cのどれにするか」への返答。推奨のbへの合意と読んだ） |
| 見本は、範囲の外に `## repository の構成`、範囲の中に「常用するplugin」「口調」「毎ターン適用する思考の作法」「memory を使わない」「文書の言語」を持つ | 利用者の原文「ok」（2026-12-03、chat。論点7の提案0への返答） |
| `CLAUDE.md` だけがある時は `AGENTS.md` へ移すことを提案する。両方無い時は `CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置く。`.design-records/.gitignore` の確かめは `prepare-design-record` に残す | 利用者の原文「ok」（2026-12-03、chat。論点15・16・19をまとめて示した往復への返答） |
| 配る雛形は `maintenance-plugin-context/templates/` へ移し、見出しと記入の手引きだけを残す。初期化skillの名前は `initialize-repository-for-plugin`、見本は `AGENTS.md.sample`。このrepositoryの `AGENTS.md` も管理する範囲を持つ。見本を置く前に承認を取る | 利用者の原文「ok」（2026-12-03、chat。論点3・4・6・8・17をまとめて示した往復への返答。どれも仮決めのaへの合意） |
| task-designが読むと定めたfileのどれかが読めない時は止まる規則を、Step 1に限らず一箇所に書く。Terraformの版ごとの書き方は `infrastructure/terraform/syntax_by_version.md` に置く。配布versionは10.2.0にする。PRの本文に `Closes #29` を付ける | 利用者の原文「ok」（2026-12-03、chat。論点20・10・13・14をまとめて示した往復への返答。どれも仮決めのaへの合意） |
| Terraformの版ごとの書き方には、S3 backendのlockと、子moduleの `import` ブロックの2項目を載せる。各項目に確かめた版と出典を書き、利用先の警告や指摘で食い違いに気づいたら引き渡して直す。読めない時に止まる規則はtask-designのsection 5の冒頭に書く | 利用者の原文「ok」（2026-12-03、chat。論点11・12・9をまとめて示した往復への返答。11と12は推奨のa、9は仮決めのaへの合意） |
| このrepositoryの `AGENTS.md` の管理する範囲が見本と同じかを、validatorで検査する | 利用者の原文「ok」（2026-12-03、chat。論点21の仮決めのaへの返答） |
| `AGENTS.md` があり `CLAUDE.md` が無い時はsymbolic linkを置くことを、両方が別のfileの時は `AGENTS.md` へ移すことを提案する。印の無い `AGENTS.md` には範囲を末尾に置く | 利用者の原文「ok」（2026-12-03、chat。論点22・23・24をまとめて示した往復への返答。どれも仮決めのaへの合意） |
| （変更前の事実）このrepositoryは、雛形 `plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md` を自分のcontextとしても使っている | `.agents/skills` は `plugins/tumeda-dev/skills/` へのsymbolic linkであり、`.agents/skills/tumeda-dev-plugin-context.md` は雛形と同じfileである（`git ls-files .agents` と `diff` で確認） |
| 雛形の中のこのrepository固有の文を、validatorが検査している | `scripts/verification/validate-plugin.mjs` の `contextTemplate` への `requireText`（例: `` `plugins/tumeda-dev/docs/agent_execution_standards/` ``、`default branchの上で直接commitしない。作業はbranchで行う。`） |

---

## TL;DR

利用先repositoryの作業で、利用者が4つの改善をpluginへ求めた。
利用先ごとに手で用意している `AGENTS.md` の見本をpluginが持つこと、repository contextの雛形をこのrepository固有の事実から切り離すこと、task-designが雛形を読めない時に止まること、Terraformの版ごとに推奨される書き方を基盤の標準にまとめることである。
終了時に、4件がpluginへ入り、配布versionが上がって、利用先の環境へ反映できる状態になる。
提案1は、pluginを使い始める時の初期化を受け持つskillを新しく作り、`AGENTS.md` が無ければ見本から置く（論点5）。
提案2は、`.agents/skills` を普通のdirectoryにして、このrepository自身のcontextを配る雛形と別のfileにする（論点2）。
提案3は、task-designが読むと定めたfileのどれかが読めない時に、自分で考えた構成で代わりに埋めず止まるようにする（論点20、論点9）。
提案4は、Terraformの版ごとに推奨される書き方を、確かめた版と出典付きで基盤の標準に置く（論点10〜12）。

---

## 完成後の姿

### 文書にまとめる知識と、その保ち方

対象: 提案4（Terraformの版ごとに推奨される書き方）。

- 置き場所: 新しいfile `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/syntax_by_version.md`（論点10）。
  `docs/development_standards/README.md` の「収録している標準」に一行足し、「維持規律」のfile数・分量・一覧を直す。
  validatorの、READMEの一覧とfile数の文への検査も直す
- 載せる項目と版の範囲（論点11）:

  | 項目 | 推奨する書き方 | 使える版 | それより前の版 | 出典 |
  | --- | --- | --- | --- | --- |
  | S3 backendのlock | `use_lockfile = true` を書き、`dynamodb_table` を書かない | 1.11以上（1.10で追加、1.11で一般提供） | `dynamodb_table` でlockする | v1.10のCHANGELOG、v1.11のupgrade guide、v1.17.xのS3 backendの文書 |
  | 子moduleで、既にあるresourceを取り込む | 取り込むresourceを定義する子moduleの中に `import` ブロックを置く | 1.16.0以上 | rootの `import` ブロックの `to` に、子moduleのresourceのaddressを書く | v1.16.0のCHANGELOG |

  - S3 backendのlockの項目には、DynamoDBの引数が1.11で非推奨になり、1.17.xでも残るが今後のminor版で消える予定であることと、
    移し方（`use_lockfile = true` を足して `dynamodb_table` を消し、`terraform init -reconfigure`。bucketとkeyが同じならstateは移らない。
    使わなくなったDynamoDBのtableは別に消す）を書く
  - 子moduleの `import` ブロックの「それより前の版」の書き方は、実装の時に `import` ブロックの公式の文書で確かめてから書く
  - dataブロックのmodule間の移動は載せない。他の項目とAWSのproviderの項目は、利用先で指摘・訂正が起きた時に同じ表へ足す
- 内容を最新に保つ方法（論点12）:

  | 保つべき内容 | 正とする記述の置き場所 | 直す人 | 直すきっかけ | 古くなったと気づく兆候・あわせて確認する文書 |
  | --- | --- | --- | --- | --- |
  | 各項目の推奨する書き方と、使える版・非推奨になった版 | `syntax_by_version.md` の各項目。確かめた版（例: 「v1.17.xの文書で確かめた」）と、公式の出典を書く | 利用先の作業で食い違いに気づいたassistantが、利用者の合意を得て `escalate-plugin-skill-fix` で渡し、pluginの作業で直す | 利用先の `init`・`plan`・`apply` が非推奨の警告を出した。利用先でTerraformやproviderの版を上げた（`development_flow/version_upgrade.md`）。標準に無い書き方を指摘されて直した | 警告の文と載っている書き方が食い違う。確かめた版より新しい版で、項目に書いた予定（例: DynamoDBの引数を消す）が起きた |

  fileの冒頭に、この保ち方（確かめた版と出典を書くこと、食い違いに気づいたら引き渡すこと）を書く

### 担当、状態、引き継ぎを持つ作業の流れ

- 提案1: 新しく作る初期化skill（`initialize-repository-for-plugin`。論点6）が、
  利用先repositoryがpluginを使うために置いておく物を確かめ、足りない物を見本から置く（論点5）。
  task-designが新しい作業を始める時（PrepareStep 3の初め）に呼ぶ。利用者が直接呼んでもよい。足りない物が無ければ何もしない。
  確かめる物はrootの `AGENTS.md`。`.design-records/.gitignore` の確かめは、`prepare-design-record` の手順6に残す（論点19）。
  repositoryのcontextと、think-throughを差し込むhookは入れない。
  既にある `AGENTS.md` へは、見本の更新を届ける（論点18）。共通の節を印で囲んだ、pluginが管理する範囲として置く。
  初期化skillは呼ばれるたびに範囲の中を見本と比べ、違えば差分を示して置き換えるかを問う。範囲の外は利用先が自由に書く。
  印の無い既にある `AGENTS.md` は、初めて比べる時に、同じ見出しの節を範囲へ置き換えるかを問う。
  範囲はfileの末尾に置き、他の節はそのままの順で範囲の前に残す。同じ見出しの節が無い時も末尾に足す（論点24）。
  `CLAUDE.md` だけがある時は、中身を `AGENTS.md` の範囲の外へ移し、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkに置き換えることを、差分を示して提案する（論点15）。
  `AGENTS.md` も `CLAUDE.md` も無い時は、`AGENTS.md` を置き、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置く（論点16）。
  `AGENTS.md` があり `CLAUDE.md` が無い時は、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置くことを示して問う（論点22）。
  両方が別のfileとしてある時は、`CLAUDE.md` の中身を `AGENTS.md` の範囲の外へ移し、symbolic linkに置き換えることを、差分を示して提案する（論点23）。
  見本を置く前に、見本の中身を示して置くかを問う。承認されたら置き、断られたら置かずに進んで次の新しい作業でまた問う（論点17）
- 提案2: このrepositoryも、利用先と同じ `<git-root>/.agents/skills/tumeda-dev-plugin-context.md` を自分のcontextとして読み書きする。
  `maintenance-plugin-context` の手順に、このrepository用の分岐を作らない（論点2）。
  `maintenance-plugin-context` は、雛形を自分のdirectoryの `templates/tumeda-dev-plugin-context.md` から写す（論点3）
- 提案3: task-designが読むと定めたfileのどれかが読めない時は、そのfileを使う工程へ進まずに止まる（論点20）。
  対象は、Step 1の雛形・catalog・選んだsectionのfile、`codex-design-process.md`、`work-handoff-contracts.md`、
  `tasklist-design.md` または `roadmap-design.md`、`wrap-up.md`。
  Step 1には、雛形とcatalogが読めないまま自分で考えた見出しで初稿を作った例を、失敗例として添える。
  止まる時は、読めないfile、読めない理由、読むのに要るものを利用者へ伝える。規則はsection 5の冒頭に書く（論点9）

### 文書以外に作るfileの中身

- 提案1: 初期化skill `plugins/tumeda-dev/skills/initialize-repository-for-plugin/`
  （`SKILL.md` と見本 `AGENTS.md.sample`。論点6）。見本は次の構成とする（論点7）。
  - 管理する範囲の外: `## repository の構成`（利用先ごとに書く。見本には書き方の説明だけ）
  - 管理する範囲の中: 「常用するplugin」（genshijin、tumeda-dev）、「口調」、「毎ターン適用する思考の作法」、「memory を使わない」、「文書の言語」。
    利用先ごとの事実（文書のpath、hookによる注入等）は書かない
  - 印: `<!-- tumeda-dev:managed:begin` （範囲は初期化skillが見本と同じに保つ、という説明付き）と `<!-- tumeda-dev:managed:end -->`
  - このrepository自身の `AGENTS.md` も、見本と同じ管理する範囲（「memory を使わない」を含む）を持つ（論点8）。
    このrepository固有の行は、範囲の外の節へ移す。

    ```text
    AGENTS.md（このrepository）
    ├── ## repository の構成          範囲の外。複数repositoryで共有するskill pluginを保守する。実体は `plugins/tumeda-dev/`。
    │                                 他のrepositoryから移植してpluginを育てる時は、`maintenance_policies/migration.md` を参照する
    ├── ## 思考の作法の常時注入        範囲の外。`.claude/hooks/` の `SessionStart` と `UserPromptSubmit` で think-through を常時注入する。
    │                                 skill本体は `plugins/tumeda-dev/skills/think-through/SKILL.md`
    └── 管理する範囲                   見本と同じ（常用するplugin、口調、毎ターン適用する思考の作法、memory を使わない、文書の言語）
    ```
  - 初期化skillを足すことに伴って変えるもの（root `README.md` と `plugins/tumeda-dev/skills/README.md` の決まりから導ける）:
    - `task-design/SKILL.md` のPrepareStep 3の初めに、初期化skillを呼ぶ一行（論点5）
    - `plugins/tumeda-dev/skills/README.md` の「階層構造」に、初期化skillの一行
    - `.agents/skills/` に、初期化skillへのsymbolic link（論点2）
    - validator: `overrideConsumers` へ足す（論点5）。`SKILL.md` と見本の存在、見本の印、task-designの呼ぶ一行への検査。
      このrepositoryのrootの `AGENTS.md` の管理する範囲が、見本の同じ範囲と一字一句同じかの検査（論点21）
- 提案2（論点2で決定）: `.agents/skills/` を普通のdirectoryにし、skillごとのsymbolic linkと、このrepository自身のcontextを置く。

  ```text
  .agents/skills/                         普通のdirectory（今はsymbolic link）
  ├── advance-roadmap -> ../../plugins/tumeda-dev/skills/advance-roadmap
  ├── ...（skillのdirectoryごとに一つ。今は19個）
  ├── visual-inspector -> ../../plugins/tumeda-dev/skills/visual-inspector
  └── tumeda-dev-plugin-context.md        このrepository自身のcontext（普通のfile）
  ```

  - 今の雛形にあるこのrepositoryの事実は、このrepository自身のcontextへ移す。`.claude/skills` → `../.agents/skills` のsymbolic linkは残す
  - validator: このrepository固有の文の検査を、雛形からこのrepository自身のcontextへ移す。雛形には汎用の見出しと記入の手引きの検査を残す。
    `plugins/tumeda-dev/skills/` の各skillのdirectoryに対応するsymbolic linkが `.agents/skills/` にあり、余分なsymbolic linkが無いことを検査する
  - 説明を直すfile: root `README.md` の運用契約、`.agents/AGENTS.md`、`plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」。
    利用者が読む文の「instance」を「context」と言い直す
  - 実装の時に、このrepositoryでCodexからskillを使えることを確かめる。
    この開発機には codex-cli 0.169.0（`~/.local/bin/codex`）がある。論点2の提案0の検討記録の「この手元にCodexが無い」は誤りだった
  - 雛形は、`plugins/tumeda-dev/skills/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`
    へ移す（論点3）。
    `maintenance-plugin-context/SKILL.md` の「解決とmaintenance」4の、雛形を読む場所を変える。
    `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」から、雛形を直下に置く例外の段落を消す。
    validatorの雛形のpath（`contextTemplate` 等）と、例外の段落への検査を直す
  - 配る雛形には、見出しと記入の手引き（HTML comment）だけを残す（論点4）。このrepositoryの事実の行は、すべてこのrepository自身のcontextへ移す。
    commit 07bf921 が手引きをこのrepositoryの事実に置き換えた節は、置き換える前の手引きへ戻す。

    | 節 | 配る雛形 |
    | --- | --- |
    | `## doc-enricher` の `### 置き場所の一覧` | 見出しと表を消す。`## doc-enricher` の直下の手引きは残す |
    | `## task-design` の `### version bump` | 見出しと本文を消す |
    | `## task-design` の直下 | 手引き「技術検証 command、成果物配置、技術検証制約、tasklist設計で必要な事項だけこの下に記載」を戻す |
    | `### Git / GitHub公開条件` | 事実の行を消し、手引き「commit、push、PRをtasklistへ含められる条件、remote、branch規約。公開を常に要求する記述にはしない」を戻す |
    | `### UI確認環境`、`### Branch / issue 契約`、`### 基盤の参考実装`、`### ドメイン駆動設計の採用` | 今の手引きを残し、「なし。このrepositoryは…」等の事実の行を消す |
    | `## 共通` の6項目 | 事実の行を消し、07bf921の一つ前の版の手引き（例: 「例: `AGENTS.md`。skill が読むべき instruction file と役割を記載」）を戻す。6項目の文面は論点4の決定にある |
    | 他の節（`### 作業の外へ残るactionの差し込み`、`## visual-inspector` 等） | 手引きだけであり、変えない |
  - issue #29 は、この作業で閉じる。PRの本文に `Closes #29` を付ける（論点14）
- 提案3（論点9）: `task-design/SKILL.md` の section 5「進め方（フロー）」の冒頭の説明の次に、次の文を足す。

  ```markdown
  このSKILL.mdが読むと定めたfile（雛形、catalog、選んだsectionのfile、長さのために分けた手順のfile等）のどれかが読めない時は、そのfileを使う工程へ進まずに止まる。
  読めないfile、読めない理由（権限が無い、fileが無い等）、読むのに要るもの（付与する権限等）を利用者へ伝える。
  そのfileの中身を、記憶や自分で考えた構成で代わりに埋めない。読めるようになったら、そのfileを読んでから工程を始める。
  ```

  Step 1の「`templates/design.md`と`templates/outcome-sections/catalog.md`を完全に読む。…」の段落の次に、次の文を足す。

  ```markdown
  - やってしまいがちな失敗: pluginのfileを読む権限がまだ無く、雛形とcatalogを読めなかったのに、自分で考えた見出しで`design.md`を組む。読めるようになった後も読み直さない
  - それをやると何が起きるか: catalogの観点（選ぶsectionと、そのsectionが問うこと）が抜ける。例えば、`documentation.md`の「内容を最新に保つ方法」が問う、文書を誰がいつ直すかが論点にならないまま設計が進み、後で雛形とcatalogを読んで組み直す
  - 判断の問い: 「いま書いている見出しと観点は、読んだ雛形とsectionのfileから来たか」
  ```

  validatorに、section 5へ足す規則の一文目を `requireText` で検査する行を足す
- 4件に共通: 配布versionを 10.1.0 から 10.2.0 にする（論点13）。
  `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、
  rootの `.claude-plugin/marketplace.json` の2箇所の `version` と、validatorの `expectedRelease` を一度に変える

---

## 要件（Requirements）

### MUST（必達）

- 4件を、議論の記録で決めた変更先と文面で、pluginのskill・docs・見本・validatorへ入れる（完成後の姿のとおり）。
- 変えたskill・docsごとに、`scripts/verification/validate-plugin.mjs` へ検査を足し、三つの全体 test command が通る（root `README.md` の「skillまたはdocsを追加・変更したら、対応するassertionをこのfileへ追加する」）。
- pluginへ書く文に、利用先repository固有の情報を入れない（`maintenance-plugin-context/maintenance_policies/migration.md`）。
- 配布versionを10.2.0へ一度だけ上げる（宣言値4箇所と `expectedRelease`）。
- PRを記録として作り（本文に `Closes #29`）、手元で `main` へ `--no-ff` で取り込み、利用者の環境のpluginを更新する（`escalate-plugin-skill-fix/integrate-plugin-changes.md`）。

### SHOULD（できれば）

- 実装の時に、このrepositoryでCodexからskillを使えることを確かめる（論点2の決定）。

### MAY（あれば嬉しい）

- なし

### 非目標

- 利用先の作業の残り（利用先repositoryの記録の更新、次のissue）。この作業のreleaseの後に、利用先の作業が新しい版のskillで進める。
- think-throughを毎ターン差し込むhookを、初期化skillで配ること（論点5の決定で範囲外とした）。
- 4件の外の改善。この作業の中で新しい改善提案が出たら、`escalate-plugin-skill-fix` の通常の流れで扱う。

### 受け入れ基準

- 完成後の姿の各変更が、対象のfileに入っている。決定の文面を指定した箇所（論点4の手引き、論点7の印、論点9の文）は、決定の文面と一致する。
- `node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` が通る。
- `.agents/skills/` が普通のdirectoryで、`plugins/tumeda-dev/skills/` の各skillのdirectoryへのsymbolic linkと、このrepository自身のcontextを持つ。配る雛形にこのrepositoryの事実が無い。
- このrepositoryのrootの `AGENTS.md` の管理する範囲が、見本と一字一句同じである（validatorの検査で確かめる）。
- 利用先固有の名前（利用先のrepository名、所有者名、利用先の設計の記録の名前、AWSのresourceの名前）を、この作業で変えたfileにgrepして、当たりが0件である。
- 利用者の環境のpluginのinstallされているcommitが、取り込んだ後の `main` の先端と一致する。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| `.agents/skills` を普通のdirectoryにした後、skillを足す・消す時にsymbolic linkを直し忘れ、Claude CodeやCodexからそのskillが見えない | validatorで、各skillのdirectoryに対応するsymbolic linkがあり、余分なものが無いことを検査する（論点2） |
| 雛形を移した後、利用先で `maintenance-plugin-context` が雛形を読めず、contextを作れない | 移した先のpathをvalidatorで検査する。`SKILL.md` の雛形を読む手順と、実在のpathを照らす |
| 初期化skillが、利用先の既にある `AGENTS.md` を、利用者が気づかないまま書き換える | 置く・移す・置き換える前に、必ず中身か差分を示して承認を取る（論点15、17、18） |
| Terraformの版の情報が古くなる | 各項目に確かめた版と出典を書き、利用先の警告や指摘を契機に引き渡して直す（論点12） |
| `development_standards` の「配下をすべて読む」契約の分量を超える（今は26 file・約126KB） | 足すのは1 fileである。足した後の分量を `wc -c` で測り、READMEの維持規律へ書く |

---

## テスト方針

| 確認 | 担当 | 手段 | 今の環境で使えるか |
| --- | --- | --- | --- |
| 決めた文面が、議論の記録の決定と一致する | assistant | 変更の後のdiffを、決定と照らす | 使える |
| skill・docsの契約の文が残り、symbolic linkと管理する範囲が揃っている | assistant | `node scripts/verification/validate-plugin.mjs`（足した検査を含む） | 使える（repository contextの「全体 test command」） |
| task-designの引き継ぎと、議論の読取helperが壊れていない | assistant | `node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` | 使える |
| Claude Codeから、`.agents/skills` を通してskillが見える | assistant | `.claude/skills` から各skillの `SKILL.md` を辿れることを `ls -L` で確かめる | 使える |
| Codexから、このrepositoryのskillが見える | assistant | codex-cli 0.169.0（`~/.local/bin/codex`）で、skillの一覧に初期化skillが出るかを確かめる | 使える見込み（確かめ方は実装の時に `codex --help` で決める。使えなければ、その旨を記録して利用者へ伝える） |
| 変えたdocs・skillが書き方の観点を満たす | assistant | `document-review`（更新時観点。新しいfileは作成時観点も） | 使える |
| 新設・更新した汎用skillが、工程を抱え込んでいない | assistant | `skill-update-review`。新しい初期化skillの構造は設計時に当て、候補なしだった。編集後に、初期化skill、task-design、maintenance-plugin-contextへ当てる | 使える |
| 利用先固有の情報が入っていない | assistant | 変えたfileへのgrep | 使える |
| 新しい版のskillが、利用者のsessionで効く | 利用者 | pluginの更新の後に `/reload-plugins` を打つ | 使える（agentからは実行できないため、利用者が行う） |

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md` の「解決とmaintenance」4〜7: repositoryのcontext（SKILLの語ではinstance）が無く、repository固有文脈が必要なら、pluginの `skills/` rootの `tumeda-dev-plugin-context.md` をtemplateとして読み、`.agents/skills/` へコピーし、要求されたsectionだけへ確認できるfactを書く。推測・空欄の補完・部分templateの自作をしない
- `plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md`: 見出しは汎用だが、中身にこのrepositoryの事実（version bump、Git / GitHub公開条件のremoteとscriptのpath、全体 test command、置き場所の一覧のplugin内のpath等）を持つ。このrepositoryの `.agents/skills/tumeda-dev-plugin-context.md` と同じfileである
- issue #29「plugin repository の context と、配布する context の雛形を分ける」: 提案2と同じ題材を、別の作業（`.design-records/2026/202611/20261122-reorganize-shared-skill-references/`）が切り出したissueである。問いは「どう分けるか」と「分けた後、雛形とこのrepositoryのinstanceをどこから読むか」
- `plugins/tumeda-dev/skills/prepare-design-record/.gitignore.sample`: 利用先repositoryが `.design-records/.gitignore` へ複製して使う見本。pluginにある唯一の `.sample` のfileである
- `plugins/tumeda-dev/skills/doc-enricher/place-map.md`: `AGENTS.md` を「repository全体の作業の決まり、すべての作業の開始時に必ず読まれる」置き場所として挙げる
- `plugins/tumeda-dev/skills/task-design/SKILL.md` のStep 1: `templates/design.md` と `templates/outcome-sections/catalog.md` を完全に読み、選んだsectionのfileも完全に読む、と定める。読めない時の扱いは書かれていない
- `plugins/tumeda-dev/skills/facilitate-discussion/SKILL.md`: 必須fileが読めなければ、対象・理由・未同期範囲を示して停止し、記憶や要約で代行しない
- `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/modules.md`: moduleは意味のある単位でまとめること、作る順に制約があるresourceは変更の入れ方（PRとapplyの順）で解くことを持つ。Terraformの版ごとの書き方は持たない
- `plugins/tumeda-dev/docs/development_standards/README.md` の「新しい file と群を作る前に」と「維持規律」: 新しいfileは、既に読まれている文書に置けないかを確かめてから作る。配下をすべて読む契約が成立し続けるかを確かめる

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `.design-records/2026/202611/summary.md` | `prepare-design-record` の手順で、11月の設計の記録のsummaryを作った（26件。状態は完了24件、不明2件） | 各作業の `design.md` の付録の旧名を `task-design/templates/breaking_changes/20261115-rename-template-labels.md` で新名として読んだ。不明の2件は、付録に判断待ちの変更、または分類保留の節がある | なし（設計の記録の置き場所の規約） |
| `.agents/skills`（symbolic linkから普通のdirectoryへ）と `.agents/skills/<skill名>`（20個） | 提案2: `plugins/tumeda-dev/skills` へのsymbolic linkを消し、普通のdirectoryに各skillのdirectoryへのsymbolic linkを置いた（初期化skillを含む） | validatorのsymbolic linkの検査を通った。1つ消すと検査が落ちることを確かめた。`ls -L .claude/skills/task-design/SKILL.md` で辿れる。`codex debug prompt-input` のskill rootに `.agents/skills` が出て、初期化skillが一覧に出た | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `.agents/skills/tumeda-dev-plugin-context.md` | 提案2: このrepository自身のcontext。変更前の雛形（このrepositoryの事実を含む）を写した | validatorで、`### version bump`、`### 置き場所の一覧` 等の事実の節を持つことを確かめた | 同上 |
| `plugins/tumeda-dev/skills/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`（`skills/` の直下から移した） | 提案2: 論点3で移し、論点4の表のとおり、見出しと記入の手引きだけにした | validatorで、戻した手引き8つがあり、このrepositoryの事実（`plugins/tumeda-dev`、`scripts/`、「なし。このrepository」、2つの節）が無いことを確かめた | 同上 |
| `plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md` | 提案2: 「解決とmaintenance」4の、雛形を読む場所を `templates/tumeda-dev-plugin-context.md` へ変えた | validatorで新しい文があり、旧い文が無いことを確かめた。雛形のpathを変えただけで工程は増えないため、編集後の `skill-update-review` は変更した手順4の前後だけを読んで候補なし | 同上 |
| root `README.md`、`.agents/AGENTS.md`、`plugins/tumeda-dev/skills/README.md` | 提案2: `.agents/skills` の形と雛形の置き場所の説明を直し、「instance」を「context」と言い直した。skillsのREADMEの例外の段落を、雛形を `maintenance-plugin-context/templates/` に置く例に変えた。提案1: skillsのREADMEの「階層構造」に初期化skillを足した | validatorで、例外の段落が無く、新しい例と初期化skillの行があることを確かめた | 同上 |
| `plugins/tumeda-dev/skills/initialize-repository-for-plugin/`（`SKILL.md`、`AGENTS.md.sample`、`agents/openai.yaml`） | 提案1: 新規。手順は「担当、状態、引き継ぎを持つ作業の流れ」の提案1、見本は論点7の構成のとおり | validatorで、手順の表、承認、範囲を置く位置、見本の節の順と印を確かめた。編集後の `skill-update-review` は候補なし | [担当、状態、引き継ぎを持つ作業の流れ](#担当状態引き継ぎを持つ作業の流れ) |
| root `AGENTS.md` | 提案1: 論点8のとおり、範囲の外に `## repository の構成` と `## 思考の作法の常時注入` を置き、管理する範囲を見本から写した | validatorで、範囲が見本と一字一句同じことを確かめた。範囲の中を1文字変えると検査が落ちることを確かめた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案1: PrepareStep 3の初めに、初期化skillを呼ぶ段落。提案3: section 5の冒頭に、読めない時に止まる規則。Step 1に失敗例（論点9の文面。Step 1の段落に続く箇条書きの後に置いた） | validatorで3つの文を確かめた。編集後の `skill-update-review` は、変更した節（PrepareStep 3、section 5の冒頭、Step 1）とそこから辿る工程だけを読んで候補なし。`SKILL.md` 全体と内部指示の読み直しはしていない | 同上 |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/syntax_by_version.md` | 提案4: 新規。保ち方、引き方、項目の表と各項目の節。子moduleの `import` の1.16より前の書き方は、v1.15.xの `import` ブロックの文書の例（`to = module.group[...]...`）で確かめた | validatorで、保ち方が冒頭にあること、表の行、移し方を確かめた。`document-review` で、表のセルを短くし、「一般提供」を言い換えた | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 提案4: 「収録している標準」に一行足し、維持規律を「27 file・約 133KB」に直した（`wc -c` の実測） | validatorで確かめた | 同上 |
| `scripts/verification/validate-plugin.mjs` | 提案1〜4の検査を足し、雛形のpathと、このrepositoryの事実の検査先を移した | `plugin validation passed`、`task-design handoff tests passed`、`inspect-discussion.test.mjs` 27 pass・1 skip、`test-cloud-environment-recovery.mjs` 20 pass | 各提案 |
| `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json`（2箇所）、validatorの `expectedRelease` | 10.1.0 から 10.2.0 へ上げた（論点13） | `plugin validation passed`。`10.1.0` の残りが無いことをgrepで確かめた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` | 締めくくりの確認の提案A: 「補助: 提案は、何が困るかの具体から書く」に、直すかを決める材料を書く段と失敗例を足した（`wrap-up-review.md`） | validatorで足した文を確かめた。`plugin validation passed` | なし（締めくくりの確認） |
| root `README.md` | 締めくくりの確認の提案B: 「変更時の検証と前提」に、Codexからskillが見えるかの確かめ方を足した | validatorで足した文を確かめた | なし（締めくくりの確認） |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし（skill、docs、見本、validatorの変更であり、合意した内容から一意に反映でき、一つの連続した反映と検証で終わる。`task-design/SKILL.md` のStep 5）
