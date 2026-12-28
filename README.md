# ai_agent_dev_skill_plugin
tumedaが、リポジトリ横断でよく使うskill集としてのplugin。
特定テーマに特化したものは順次切り出す

## 運用契約

- 共有するskill本文はこのpluginだけが保持する。利用先repositoryへ同じskill本文をコピーしない。
- pluginのskillが求めるrepository固有の事実（文書の在り処、command、branchの形式）は、`<repository-root>/.agents/skills/tumeda-dev-plugin-context.md`に置く。決まりそのものはrepositoryの文書に置き、contextはその在り処を指す。作成・更新・読取範囲の解決は`maintenance-plugin-context`だけが担う。
- shared skillはrepository固有の固定path・固定commandを暗黙に読まない。必要な文脈はcontext maintainerから返された範囲だけを使う。
- hostごとのmodel差は`plugins/tumeda-dev/model-profiles.md`の能力profileで吸収する。provider固有model名をskill手順が直接参照する基準にしない。
- このrepository自身も`<repository-root>/.agents/skills/tumeda-dev-plugin-context.md`のcontextを持つ。pluginを開発する時もshared skillは同じcontract上で動くため、このrepositoryだけを例外にしない。
  - `.agents/skills`は普通のdirectoryであり、`plugins/tumeda-dev/skills`の各skillのdirectory（群に入るskillは群の下の実体）へのsymlinkと、このrepository自身のcontext（普通のfile）を置く。
  - `plugins/tumeda-dev/skills`では、依存し合うskillを群（`SKILL.md`を持たないdirectory）にまとめ、`skills/<群>/<skill>/`に置く。どの群の流れにも入らないskill（単独で使うskillと、think-throughのような多くのskillが使う土台）は`skills/`の直下に置く。土台でも、契約を変える時に一緒に直すskillを持つなら、その組の群に入れる（maintenance-plugin-context）。群の決め方は`plugins/tumeda-dev/docs/agent_execution_standards/skill_placement.md`の「群は依存の組にする」が持つ。
  - Claude Codeは既定の`skills/`を1階層しか見ないため、群を`plugins/tumeda-dev/.claude-plugin/plugin.json`の`skills`に並べる。Codexは`skills/`の下を再帰的に探すため、`plugins/tumeda-dev/.codex-plugin/plugin.json`の`skills`は`./skills/`のままにする。群を足す・消す時は、Claude Codeのmanifestも直す。
  - pluginの中にはsymlinkを作らない。Codexはinstallの時にsymlinkを写さない。
  - 利用先へ配るcontextの雛形は`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`にあり、このrepositoryのcontextとは別のfileである。雛形には、このrepositoryの事実を書かない。
  - skillを足す・消す・名前を変える時は、`.agents/skills`のsymlinkも直す。直し忘れは`scripts/verification/validate-plugin.mjs`が検出する。

## 変更時の検証と前提

- このrepositoryは `node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、
  `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`、
  `node --test plugins/tumeda-dev/skills/task-design/task-design/scripts/validate-wrap-up-review.test.mjs`、
  `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.test.mjs`、
  `node --test plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs`、
  `node --test scripts/verification/test-cloud-environment-recovery.mjs` で検証する。
  新scriptは `node --check` も実行する。
  Codexからこのrepositoryのskillが見えるかは、repository rootで `codex debug prompt-input` を実行し、出力の「Skill roots」に `.agents/skills` が出て、確かめたいskillが一覧に出ることで確かめる。
  assertion（`requireText` / `requireExists` / `requireFrontmatter` / `requireAbsent` / `forbidText` / `requireOrderedText` 等）でskillとdocsの内容を検査する。
  helper自己testはNode標準のtest runnerを使う。
  lint、formatter、CI設定は存在しない。
    - skillまたはdocsを追加・変更したら、対応するassertionをこのfileへ追加する。
    - 既存assertionがピン留めしている文字列を変更したら、そのassertionも追随させる。見出し、step番号、章番号、契約文の変更はすべてこれに当たる。
    - `forbidText` を先に確認する。`requireText` は追随を怠ると検査が落ちて気づけるが、`forbidText` は落ちないまま無力化する。禁止した文字列が新formatで出現不能になると、その禁止は何も守らなくなる。注意は、自動で検出できない側へ割く。
- agent behavior smokeの期待値は、contractで定義した観測可能な意味条件をMUSTとして検証する。contractで定義していないstatus literalを固定しない。
- 同一contractの複数caseでprocess isolation自体が受け入れ条件でなければ、fixtureを分離したまま単一fresh agent processをSHOULDで使い、skillとcontextの重複読込を避ける。process分離を検証するcaseだけ別processにする。
- skill内容はsession開始時にcacheされる。skillを変更したsession内では変更が反映されない。変更後のskillで動作を確認するには新しいsessionで起動する。
