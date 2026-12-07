# plugins/tumeda-dev/skills/

## このREADMEの位置付け

このディレクトリは Claude Code / Codex 用の skill を格納している。

AI は各 skill の `SKILL.md` 冒頭の description を読めば、
いつ起動すべきか・何をする skill かを把握できる。
したがって **このREADMEは AI 向けではなく、人間が skill 群の全体像を俯瞰するための目次** として用意した。

このpluginは「リポジトリ横断でよく使う開発 skill 集」であり、
repository固有のfactは各利用先の `.agents/skills/tumeda-dev-plugin-context.md` に置く
（本文の作成・更新・読取範囲は `maintenance-plugin-context` が管理する）。

## このREADMEを書くときの方針

- **個々の skill の詳細は書かない**。詳細は各 skill ディレクトリの `SKILL.md` を見れば足りる。
  ここでは1行程度の概略にとどめる。
- **「トップ階層に何があるか」を一目で把握できること** を最優先する。
- そのために、見出しは群の directory を、字下げはオーケストレータ skill が呼び出す下位 skill を表す。字下げは群をまたがない。
- 注意点として、字下げした skill も単独起動可能であり、特定のオーケストレータ専用ではない。
  ただし「トップ階層を見渡す」という観点では、配下を畳んだ方が見通しがよいため、便宜上ぶら下げて表示している。
- skill が増減したらこのREADMEも更新する。詳細は書かず、見出し1行の追加・削除で済むように保つ。

## 階層構造

skill は、依存し合う組を群（`SKILL.md` を持たない directory）にまとめて置く。群は、入口の skill と、その流れの中で呼ばれる skill の組である。呼ぶ関係だけで決まらない時は、契約を変える時に一緒に直す組にする。決め方は [../docs/agent_execution_standards/skill_placement.md](../docs/agent_execution_standards/skill_placement.md) の「群は依存の組にする」が持つ。

### `task-design/` — 作業の入口と、その流れの中で呼ばれる skill

- **task-design** — 作業の入口。task全体で一つの完成後の姿を設計・合意し、対象成果物変更を分類・適用する。tasklist・roadmapに載せて実行する変更がある場合だけ排他的な`tasklist.md | roadmap.md`を設計・review・合意し、対象zeroならplanなしで公開まで完了するowner。結果を返す前に`wrap-up.md`で締めくくりの確認と実行開始の確認を行う。
  - **prepare-design-record** — 新しい作業の設計の記録（`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/`）を用意する。命名、directory、前月summary、任意のbranch。task-designを通さない調査の設計からも呼べる。
  - **name-work-directory** — 作業成果物を格納するディレクトリの安定した basename を決める。prepare-design-record が呼ぶ。
  - **application-ui-design-screens** — 人が見て操作するアプリの画面を設計する。見る人のWHYと見せるもの（WHAT）を利用者の言葉で揃え、画面の構成と配置をassistantが提案し、端末の幅で撮って確かめた見本で合意する。task-designが完成後の姿に画面を選んだ時に呼ぶ。
  - **facilitate-discussion** — 明示された議論を進行し、提案・feedback・決定・導出変更を記録し、長い議論を原文保持で分割する。
  - **doc-enricher** — 作業で払った手間（探した・誤った・決めた）のうち、次の作業者が再び払うものを見つけ、払わずに済むようにする文書の変更（追加・導線・失敗例・訂正）と置き場所を提案する（デフォルトは提案のみ）。
  - **skill-update-review** — 汎用skillのSKILL.mdと内部指示から、切り出せる工程を候補として知らせる。
  - **document-review** — md ファイルを作成・更新したら emit 前に通すレビューゲート。
- **advance-roadmap** — 合意済みのroadmapを依存順に一phaseずつ進める。phaseごとにtask-designで設計させ、返ったplanを実行させ、status・完了日を書く。
- **tasklist-executor** — task-designが生成した`tasklist.md`を上から順に実装・テスト・更新するsingle execution writer。roadmapは更新せず、完了resultをcallerへ返す。
  - **test-runner** — テスト実行と失敗分析。executor が共通契約で child 委譲する。
  - **visual-inspector** — Playwright で UI をスクリーンショット目視確認。executor が委譲する（task-design も現状のファクト確認に、application-ui-design-screens も設計の見本の確認に使う）。
  - **unattended-execution** — 利用者が応答できない間、既承認scopeで独立作業を進め、新たな承認が必要な操作を保留する。

### `plugin-maintenance/` — plugin 自身の保守と、利用先 repository との関係

保守の規約を変える時に一緒に直す組である。escalate-plugin-skill-fix と initialize-repository-for-plugin は task-design の流れからも呼ばれるが、maintenance-plugin-context の規約に依るため、ここに置く。import-into-plugin は、escalate-plugin-skill-fix が引き渡す提案から固有情報を除く規約を持つため、ここに置く。

- **maintenance-plugin-context** — repository fact、作業限定の暫定指示、配布version規約を管理するメタskill。全 skill が依存する土台。
- **import-into-plugin** — 他のrepository（移植元・利用先）の内容をpluginへ取り込む時の規約。固有情報を抜いて汎用知識だけを書くことと、差分がどちら側で生まれたか・両側で別々に育った差分・逆向きの同期の見分け方を持つ。
- **escalate-plugin-skill-fix** — 利用先repositoryで生じたこのpluginの成果物への修正提案を、
  既定では元の作業の保留メモに控えて作業の後に、利用者が即時を指示した時はその場で、plugin repositoryの`task-design`へ引き渡すrouting skill。
- **initialize-repository-for-plugin** — 利用先repositoryがpluginを使うために置いておく物（rootの`AGENTS.md`）を確かめ、足りない物を見本から置き、pluginが管理する範囲を見本と照らす。task-designが新しい作業を始める時に呼ぶ。利用者が直接呼んでもよい。

### `git/` — commit の計画と、作業中の中身の公開

- **plan-commits** — 実差分を意味のある仕事へ分け、コミットメッセージ・依存・revert時の効果を計画する。
- **share-work-in-progress** — 作業中branchの内容を、依頼者がGitHub上で読める状態にする。動作確認の完了を待たない点でtasklist-executorのcommit・push・PR契約とは前提が逆。plan-commits の判断を使う。

### 群に入らない skill（`skills/` の直下）

- **think-through** — 議論・思考プロセスの作法。毎ターン適用する想定の常時注入型。task-design / advance-roadmap を呼ぶ前段にも効く。思考標準の本体は[../docs/think_standards/](../docs/think_standards/README.md)にある。
- **exhaustive-review** — 高知能モデルで全体・指定範囲・差分を複数の観点から繰り返し精査し、問題を徹底的に洗い出す。指摘と改善案を指定directoryへ独立保存し、合意した修正は1指摘1コミットで適用する。
- **recover-cloud-environment** — クラウド作業の接続中の準備、障害時の待機・通知・実確認を行い、元の担当へ結果を返す。

## skills の直下に置くもの

`skills/` の直下には、群の directory、群に入らない skill の directory、この README だけを置く。群を足す・消す時は、Claude Code の manifest（[../.claude-plugin/plugin.json](../.claude-plugin/plugin.json)）の `skills` も直す。一つの skill が持つ手順・契約・雛形・対応表は、他の skill が読むものでも、その skill の directory の中へ置く。複数の skill を横断する規範は `docs/` の群へ置く。

例えば、利用先 repository に置く context ファイルの雛形は、それを写す `maintenance-plugin-context` の `templates/` に置く。

## 詳細を知りたいとき

各 skill ディレクトリ配下の `SKILL.md` を参照する。
