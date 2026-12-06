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
- そのために、オーケストレータ skill が呼び出す下位 skill は **階層構造で表現** する。
- 注意点として、階層配下の skill も単独起動可能であり、特定のオーケストレータ専用ではない。
  ただし「トップ階層を見渡す」という観点では、配下を畳んだ方が見通しがよいため、便宜上ぶら下げて表示している。
- skill が増減したらこのREADMEも更新する。詳細は書かず、見出し1行の追加・削除で済むように保つ。

## 階層構造

- **exhaustive-review** — 高知能モデルで全体・指定範囲・差分を複数の観点から繰り返し精査し、問題を徹底的に洗い出す。指摘と改善案を指定directoryへ独立保存し、合意した修正は1指摘1コミットで適用する。

- **think-through** — 議論・思考プロセスの作法。毎ターン適用する想定の常時注入型。task-design / advance-roadmap を呼ぶ前段にも効く。思考標準の本体は[../docs/think_standards/](../docs/think_standards/README.md)にある。
- **facilitate-discussion** — 明示された議論を進行し、提案・feedback・決定・導出変更を記録し、長い議論を原文保持で分割する。
- **skill-update-review** — 汎用skillのSKILL.mdと内部指示から、切り出せる工程を候補として知らせる。
- **task-design** — 作業の入口。task全体で一つの完成後の姿を設計・合意し、対象成果物変更を分類・適用する。tasklist・roadmapに載せて実行する変更がある場合だけ排他的な`tasklist.md | roadmap.md`を設計・review・合意し、対象zeroならplanなしで公開まで完了するowner。結果を返す前に`wrap-up.md`で締めくくりの確認と実行開始の確認を行う。
  - **prepare-design-record** — 新しい作業の設計の記録（`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/`）を用意する。命名、directory、前月summary、任意のbranch。task-designを通さない調査の設計からも呼べる。
  - **initialize-repository-for-plugin** — 利用先repositoryがpluginを使うために置いておく物（rootの`AGENTS.md`）を確かめ、足りない物を見本から置き、pluginが管理する範囲を見本と照らす。task-designが新しい作業を始める時に呼ぶ。利用者が直接呼んでもよい。
  - **application-ui-design-screens** — 人が見て操作するアプリの画面を設計する。見る人のWHYと見せるもの（WHAT）を利用者の言葉で揃え、画面の構成と配置をassistantが提案し、端末の幅で撮って確かめた見本で合意する。task-designが完成後の姿に画面を選んだ時に呼ぶ。
- **advance-roadmap** — 合意済みのroadmapを依存順に一phaseずつ進める。phaseごとにtask-designで設計させ、返ったplanを実行させ、status・完了日を書く。
- **recover-cloud-environment** — クラウド作業の接続中の準備、障害時の待機・通知・実確認を行い、元の担当へ結果を返す。
- **unattended-execution** — 利用者が応答できない間、既承認scopeで独立作業を進め、新たな承認が必要な操作を保留する。
- **tasklist-executor** — task-designが生成した`tasklist.md`を上から順に実装・テスト・更新するsingle execution writer。roadmapは更新せず、完了resultをcallerへ返す。
  - **test-runner** — テスト実行と失敗分析。executor が共通契約で child 委譲する。
  - **visual-inspector** — Playwright で UI をスクリーンショット目視確認。executor が委譲する（task-design も現状のファクト確認に、application-ui-design-screens も設計の見本の確認に使う）。
- **doc-enricher** — 作業で払った手間（探した・誤った・決めた）のうち、次の作業者が再び払うものを見つけ、払わずに済むようにする文書の変更（追加・導線・失敗例・訂正）と置き場所を提案する（デフォルトは提案のみ）。
- **plan-commits** — 実差分を意味のある仕事へ分け、コミットメッセージ・依存・revert時の効果を計画する。
- **share-work-in-progress** — 作業中branchの内容を、依頼者がGitHub上で読める状態にする。動作確認の完了を待たない点でtasklist-executorのcommit・push・PR契約とは前提が逆。
- **escalate-plugin-skill-fix** — 利用先repositoryで生じたこのpluginの成果物への修正提案を、
  既定では元の作業の保留メモに控えて作業の後に、利用者が即時を指示した時はその場で、plugin repositoryの`task-design`へ引き渡すrouting skill。
- **maintenance-plugin-context** — repository fact、作業限定の暫定指示、配布version規約を管理するメタskill。

## skills の直下に置くもの

`skills/` の直下には、skill の directory とこの README だけを置く。一つの skill が持つ手順・契約・雛形・対応表は、他の skill が読むものでも、その skill の directory の中へ置く。複数の skill を横断する規範は `docs/` の群へ置く。

例えば、利用先 repository に置く context ファイルの雛形は、それを写す `maintenance-plugin-context` の `templates/` に置く。

## 詳細を知りたいとき

各 skill ディレクトリ配下の `SKILL.md` を参照する。
