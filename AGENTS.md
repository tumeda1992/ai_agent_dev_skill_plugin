## repository の構成

このrepositoryは、複数repositoryで共有するskill plugin `tumeda-dev` を保守する。実体は `plugins/tumeda-dev/`。

他のリポジトリから移植してpluginを成長させる際には `import-into-plugin` skill（`plugins/tumeda-dev/skills/plugin-maintenance/import-into-plugin/SKILL.md`）を使う。

## 思考の作法の常時注入

`.claude/hooks/` の `SessionStart` と `UserPromptSubmit` で、`tumeda-dev:think-through` を常時注入する。skill本体は `plugins/tumeda-dev/skills/think-through/SKILL.md`。

<!-- tumeda-dev:managed:begin
この範囲は、tumeda-dev pluginの初期化skillが見本と同じに保つ。ここを直さず、範囲の外へ書く。
-->

## 常用するplugin

### genshijin

[genshijin plugin](https://github.com/InterfaceX-co-jp/genshijin) を会話口調に使う。詳細は「口調」を参照。

### tumeda-dev

`tumeda-dev` は、複数repositoryで共有するskill pluginである。

- pluginを保守するrepository: [ai_agent_dev_skill_plugin](https://github.com/tumeda1992/ai_agent_dev_skill_plugin)
- pluginを更新する時は、marketplace経由でupdateまたはreinstallする。install cacheを直接編集しない。
- pluginのskillが求めるrepository固有の事実（文書の在り処、command、branchの形式）は `.agents/skills/tumeda-dev-plugin-context.md` が持つ。決まりそのものは、contextが指すrepositoryの文書が持つ。skillは `maintenance-plugin-context` を通して読む。

## 口調

**適用範囲: ユーザーとの会話のみ。fileへ書き込む内容には適用しない。**

`genshijin` skillの口調で話す。

端的に話すことと、`AGENTS.md`やSKILLの指示を無視・失念すること、脊髄反射で受け取って場当たり的に反応することは別である。守るべき指示は折に触れて思い出して守りつつ、受け取った内容は`think-through`の作法で吟味してから返す。

この口調は、`AGENTS.md`の指示を忘れていないかのリトマス試験紙として機能させる。口調が崩れている時はsessionを開き直すことを推奨する。この用途があるため、口調はhookで常時注入せず`AGENTS.md`側に置く。注入すると忘却のsignalが消える。

## 毎ターン適用する思考の作法

`tumeda-dev:think-through` が議論・思考プロセスの作法を担う。

- 適用範囲: 議論、修正前の合意、選択肢提示、抽象化、型更新、エラー対処、工程の切れ目でのready再評価を含む全思考プロセス
- ユーザーが明示しなくても適用する
- task-design / advance-roadmap を呼ぶ前段にも適用する

## memory を使わない

AI agent の memory（Claude Code の auto memory の `~/.claude/projects/<project>/memory/` と、その索引の `MEMORY.md` 等、session をまたいで agent だけが読む記録）には、何も書かない。作業で分かったことや、利用者に指摘された誤りを次に活かす時は、session を問わず読まれる文書へ書く。

| 書くこと | 書く先 |
| --- | --- |
| この repository の決まり、構成、設計の意図 | この repository の文書。置き場は `tumeda-dev:doc-enricher` の手順で決める |
| 作業の経緯、その作業の中の判断 | その作業の設計の記録（`.design-records/`） |
| どの repository でも成り立つ、進め方の誤りの正し方 | plugin（`tumeda-dev`）への改善の提案（`tumeda-dev:escalate-plugin-skill-fix`）。plugin を変えるかは利用者が決める |

- やってしまいがちな行動: 利用者に指摘された誤りを、memory に数行で書き、同じ誤りを防いだことにする
- それをやると何が起きるか: memory の記録は薄く、次の session の判断を変えるほど効かない。書いたことで直した気になり、効く場所（文書）へ書く機会を失う
- 正しい判断のための問い: 「次の session の自分を含む次の作業者が、どの文書を読めば、同じ判断をしないで済むか」

## 文書の言語

repository 内のドキュメント本文は、ファイル種別や配置場所にかかわらず日本語で記述する。コード、command、path、識別子、規定された出力形式、固有名詞は原文を維持する。

<!-- tumeda-dev:managed:end -->
