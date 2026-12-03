# 利用先の作業から引き渡された 4 件の改善提案（引き渡し入力）

利用先 repository の一つの作業で `escalate-plugin-skill-fix` の保留メモに控えた改善提案を、利用先 repository 固有の情報（repository 名、所有者名、path、issue・PR の番号、commit、AWS の resource の名前）を除いて引き渡した入力である。
plugin へどう取り込むか（置き場、文面、既存の規則との境界）は、この設計の記録の task-design で決める。
この file は入力であり、ここに書いた文案は合意済みの設計ではない。

## 元の作業

利用先 repository の役割（他の repository で IaC 化されていない AWS のリソースの IaC 基盤と、その設計資料・スクリプトの置き場所）を README 等に書き、Terraform の module の組み方を決めて既存の module を移し、state の lock を切り替えた作業である。
作業は 10.0.2 の `task-design` で始め、途中で plugin が 10.0.3 へ更新され、tasklist の実行まで終えた。
引き渡しの前に、利用者の環境の plugin を 10.1.0 へ更新し、session へ反映した。

## 引き渡しの合意（全件に共通）

- 引き渡すことへの合意: 各件は、即時の指示が無かったため既定どおり保留し、再開条件を「元の作業の完了」としていた。
  元の作業の完了の後、assistant が「次に何をするか: a. plugin への引き渡し（保留メモ 001〜004）、b. 次の issue」と尋ね、利用者は次のように答えた。

  > 1 ok 2はa

  4 件をまとめて一つの設計の記録・一つの PR で plugin の repository へ渡すことは、assistant が `escalate-plugin-skill-fix` へ渡す時に決めた進め方であり、利用者の明示の指示ではない。
- 提案の中身への合意: 各件に書く。
  利用者の原文で確かめられない中身（置き場、文面、assistant が書いた規則文や例）は未合意であり、この repository の設計で改めて合意を取る。
- 渡す前の照合: 2026-12-02 に、この repository の main（配布 version 10.1.0。利用者の環境で動く版と同じ）と各件を照らした。
  4 件とも、直す規則・置く物はまだ plugin に無い。
- 利用者の原文に含まれていた固有の名前は、`[ ]` で置き換えた。

各件の見出しの後の括弧は、利用先で控えた時の番号である。

---

## 1. 利用先 repository 向けの `AGENTS.md` の見本を置く（控え 001）

- 提案: plugin が、利用先 repository 向けの `AGENTS.md.sample` を持つ。
  利用先 repository に `AGENTS.md` が無い時は、その見本を配置する。
  見本に「AI agent の memory に一切記録しない」節を入れる。
- 具体例: 利用先 repository に `AGENTS.md` が無かった。
  利用者の指示で、この plugin の repository の `AGENTS.md` をコピーし、利用先に合わない箇所を直して置いた。
  直した箇所は、この plugin の repository 自身の説明（「このrepositoryは、複数repositoryで共有するskill pluginを保守する」）、利用先に無い `.claude/hooks/` による思考の作法の常時注入の記述、plugin 移植の規約への導線である。
  別の利用先 repository でも、同じ「memory を使わない」節を手で書いていた。
  利用先ごとに、同じコピーと手直しが起きている。
- 利用先で書いた「memory を使わない」節の本文（参考。見本の文面は未合意）:

  ```markdown
  ## memory を使わない

  AI agent の memory（Claude Code の auto memory の `~/.claude/projects/<project>/memory/` と、その索引の `MEMORY.md` 等、session をまたいで agent だけが読む記録）には、何も書かない。作業で分かったことや、利用者に指摘された誤りを次に活かす時は、session を問わず読まれる文書へ書く。

  | 書くこと | 書く先 |
  | --- | --- |
  | この repository の決まり、構成、設計の意図 | `README.md` や、その directory の README。置き場は `tumeda-dev:doc-enricher` の手順で決める |
  | 作業の経緯、その作業の中の判断 | その作業の設計の記録（`.design-records/`） |
  | どの repository でも成り立つ、進め方の誤りの正し方 | plugin（`tumeda-dev`）への改善の提案（`tumeda-dev:escalate-plugin-skill-fix`）。plugin を変えるかは利用者が決める |

  - やってしまいがちな行動: 利用者に指摘された誤りを、memory に数行で書き、同じ誤りを防いだことにする
  - それをやると何が起きるか: memory の記録は薄く、次の session の判断を変えるほど効かない。書いたことで直した気になり、効く場所（文書）へ書く機会を失う
  - 正しい判断のための問い: 「次の session の自分を含む次の作業者が、どの文書を読めば、同じ判断をしないで済むか」
  ```

- 根拠（assistant が書いた部分）: 利用先ごとに `AGENTS.md` を手で用意すると、共通の節（常用する plugin、口調、思考の作法、memory を使わない）が利用先ごとにずれる。
- 利用者の原文（利用先の作業中、2026-11-29）:

  > エスカレで、AGENTS.md.sampleをプラグイン側で置いて欲しいな。なかったらそれを配置するっていう。
  > 一旦プラグイン側のAGENTS.mdをコピー。
  > プラグイン側にも、メモリに一切記録しないことってのも書いておいて。最近この[開発機]の[別の利用先repository]のリポジトリの作業中ブランチでも書かせたやつ

- 合意の範囲: plugin へ渡すこと、見本を置くこと、利用先に `AGENTS.md` が無い時に配置すること、見本に memory を使わない節を入れることは、原文にある。
  配置をどの skill がどの時点で行うか、「プラグイン側にも」が見本だけを指すかこの plugin の repository 自身の `AGENTS.md` も含むかは、未合意である。

## 2. repository context の雛形を、この plugin の repository 固有の事実を含まない形にする（控え 002）

- 提案: `plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md`（`maintenance-plugin-context` が、利用先に instance が無い時に写す雛形）を、この plugin の repository 自身の事実を含まない汎用の雛形に直す。
- 具体例: 利用先 repository で、tasklist の設計の途中に、push・PR の条件を利用者へ確かめ、その答えを利用先の `.agents/skills/tumeda-dev-plugin-context.md` へ記録しようとした。
  雛形の見出しは汎用だが、中身にこの plugin の repository 自身の事実が書かれていた。
  例: `### version bump`（この plugin の配布 version の規約）、`### Git / GitHub公開条件` の remote と PR 作成 script の path、`### 全体 test command` の `node scripts/verification/validate-plugin.mjs` 等、`### 置き場所の一覧` の `plugins/tumeda-dev/docs/...`。
  `maintenance-plugin-context` は「templateをinstanceへコピーし、確認元から検証できる安定factだけを、要求されたsectionへ最小限に書く」「推測・空欄の補完・部分templateの自作をしない」と定めている。
  雛形をそのまま写すと利用先に当てはまらない事実が入り、消すと部分的な雛形を自作することになるため、記録を見送った。
- 渡す前の照合: 10.1.0 でも、雛形に plugin 固有の置き場所の一覧等が残っている。
  また、雛形（`plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md`）と、この plugin の repository の instance（`.agents/skills/tumeda-dev-plugin-context.md`）は同じ大きさの file だった（中身の一致は未確認）。
- 根拠（assistant が書いた部分）: 雛形が汎用でないと、利用先で instance を作る最初の時点で詰まり、repository 固有の事実（push・PR の条件、test command 等）が記録されないまま、毎回利用者へ確かめ直すことになる。
- 利用者の原文（利用先の作業の締めくくりで、assistant が示した提案「P2: `skills/tumeda-dev-plugin-context.md` を、plugin リポジトリ固有の事実を含まない汎用の雛形に直す」への返答。2026-11-30）:

  > p1はこのリポジトリ固有のものでしょ
  > それ以外はok

  「p1」は、同じ時に示した別の提案（利用先 repository に固有の Terraform の置き方）であり、plugin へは渡していない。
- 合意の範囲: plugin へ渡すことと、雛形を汎用の形に直す方向。
  具体的な形（この plugin の repository 自身の instance をどこに置くか等）は未合意である。

## 3. task-design で、雛形と完成後の姿の section の一覧が読めない時は止まる（控え 003）

- 提案: `task-design` の Step 1（初稿を作る）に、`templates/design.md` と `templates/outcome-sections/catalog.md`（と、選んだ section の file）が読めない時は、自分で考えた構成で初稿を作らず、読めないことと読むのに要るもの（権限等）を利用者へ伝えて止まる、と足す。
- 具体例: 利用先 repository で `task-design` を起動した時、plugin 内の file を読む権限がまだ付与されておらず、雛形と catalog を読めなかった。
  assistant は止まらず、自分で考えた見出しで `design.md` を組み、権限が付与された後も読み直さなかった。
  利用者に指摘され、雛形と catalog を読んで組み直した。
  組み直すと、`documentation.md` の「内容を最新に保つ方法」から、それまで無かった論点（文書を誰がいつ直すか）が新しく見つかった。
- 渡す前の照合: 10.1.0 の `task-design/SKILL.md` にも、雛形や catalog が読めない時の扱いは無い。
- 根拠（assistant が書いた部分）: Step 1 は雛形と catalog を「完全に読む」と定めるが、読めない時にどうするかを書いていない。
  `facilitate-discussion` は「必須fileが読めなければ対象・理由・未同期範囲を示して停止し、記憶や要約で代行しない」と定めており、同じ考えが `task-design` の雛形にも当てはまる。
  読めないまま独自の構成で進めると、catalog の観点（選ぶ section とその問い）が抜け、後で組み直すことになる。
- 利用者の原文:
  - 指摘（2026-11-30）:

    > 完成後の姿だけど、これちゃんとスキル使ってる？読んでるだけで起動してなく無い？

  - assistant が締めくくりで示した提案「P3: task-design の Step 1 に「テンプレートや catalog が読めないときは、自分で考えた構成で進めず、読めないことを利用者に伝えて止まる」を足す」への返答（2026-11-30）:

    > p1はこのリポジトリ固有のものでしょ
    > それ以外はok

- 合意の範囲: plugin へ渡すことと、提案の方向。`task-design` へ足す文面と位置は未合意である。

## 4. Terraform の版ごとに推奨される書き方を、基盤の標準にまとめる（控え 004）

- 提案: plugin の基盤の標準（`docs/development_standards/infrastructure/terraform/`）に、Terraform と AWS の provider の版ごとに推奨される書き方をまとめる。
  ある版以上では古い書き方が非推奨になる、または新しい書き方が使えるようになる、という知識を一か所に置き、利用先 repository で同じ指摘を毎回受けないようにする。
- 具体例:
  - S3 backend の lock: 利用先 repository の root module は、S3 backend に `dynamodb_table` を書いていた。
    Terraform v1.17.1 で `plan` や `apply` を実行するたびに、次の警告が出た。

    ```text
    Warning: Deprecated Parameter

    The parameter "dynamodb_table" is deprecated. Use parameter "use_lockfile"
    instead.
    ```

    利用先では、backend を `use_lockfile = true` に変えて `terraform init -reconfigure`（同じ bucket と key を使うため state は移さない）を行い、`plan` が変更なしで警告が出ないことを確かめた。
    その後、使われなくなった lock 用の DynamoDB table を、`plan`（その table 一件の削除だけ）→ 利用者の合意 → `apply` で消した。
  - 子 module の `import` ブロック: 技術検証で、Terraform v1.17.1 では、子 module の file に置いた `import` ブロックで取り込みが計画・実行されることを確かめた（Terraform に組み込みの `terraform_data` で実施）。
    どの版から使えるかは確かめていない。
  - （assistant が例として足すもの。未合意）data ブロックを module の間で移しても、`moved` ブロック無しで `plan` が変更なしになり、state の記載だけが移ることを、v1.17.1 で技術検証した（組み込みの `terraform_remote_state` で実施）。
- 根拠（assistant が書いた部分）: 版ごとの推奨は、Terraform や provider の更新で変わり、repository の code を読んでも「今の推奨か」は分からない。
  plugin の標準に置けば、Terraform を書く全ての利用先 repository で、書く時点で推奨の書き方を選べる。
  どの版から何が推奨かは、公式の documentation と upgrade guide で確かめて書く必要がある（引き渡しの時点では、上の警告の原文と、v1.17.1 での技術検証と利用先での切り替えの結果だけを確かめている）。
- 利用者の原文（利用先の作業中、`terraform apply` の警告を報告した後の返答。2026-11-30）:

  > lockfileのことも毎回指摘されるから、terraformのナレッジとして、特定のバージョン以上だとこう書くのがベストみたいなのまとめるのをエスカレしておいて。変えてもいい。

  「変えてもいい」は、利用先 repository の backend を変えてよいという意味であることを、利用先の作業の中で確かめた。
- 合意の範囲: plugin へ渡すことと、版ごとに推奨される書き方を Terraform の知識としてまとめること。
  置き場所（既存の `modules.md` へ足すか、新しい file にするか）、載せる項目と版の範囲は未合意である。
