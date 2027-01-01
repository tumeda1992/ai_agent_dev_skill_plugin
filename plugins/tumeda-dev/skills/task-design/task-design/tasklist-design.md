# Tasklist design

このfileは外部referenceではなく、長さのために`SKILL.md`から分割したtask-design本体の一部である。leaf判定後、`tasklist.md`を作る直前に先頭から末尾まで完全に読む。

## 入出力とowner

- 入力は同じ`working_dir`の合意済み`./design.md`と、`maintenance-plugin-context`がconsumer=`task-design`へ返した許可済みrepository contextである。
- 出力は同じdirectoryの`tasklist.md`だけであり、`roadmap.md`と併存させない。
- task-designがtasklistの構造、自己レビュー、ユーザーレビュー、designへの差し戻しを所有する。
- tasklist-executorが、動いている間のsingle writerとなる。tasklist-executorが返った後の、利用者の確認の後のtask、実装の終わりの見直し、完了後のactionは、tasklist-executorを起動する側が行って書く（[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「利用者の発言を受けて進む所」）。task-designはtaskを実行しない。
- 親roadmapを探索・更新するtaskを含めない。callerはtasklist完了resultを受けて必要なorchestrationを行う。

## 作成手順

このskill directoryの`templates/tasklist.md`を元に`tasklist.md`を作り、**詳細taskまで**記載する。設計参照は常に`./design.md`とする。

tasklist作成途中では、解消対象を可視化するために`TBD`を使用できる。その場合は前提と解消方法を併記する。ただし、TBDを実装者へ残してはならない。`tasklist_ready`を返す前にすべて解消し、実装可能で今回の完了に必要なtaskだけを残す。

### 止まるtaskの原則

tasklistは、止めずに最後まで進む前提で作る。止まるtaskを置くのは、次の二つだけである。

- 利用者にしかできない操作（下の「利用者にしかできない操作」）
- 利用者の確認（「実装後feedbackと公開action」）

止まるtaskには、どちらに当たるかを書く。どちらにも当たらない止まるtaskを置かない。

- やってしまいがちな行動: 止まる場所が用意されていること自体を、止めてよい根拠にする。
- それをやると何が起きるか: 止まるtaskは「どこで止めても安全」と読まれて広がる。phaseごとに利用者の確認が置かれたり、利用者が確かめるものの無い確認で作業が止まったりする。利用者は、確かめる必要の無い待ちを何度も受ける。
- 正しい判断のための問い: 「このtaskで止まる理由は、二つのどちらか」

### 利用者にしかできない操作

assistantが行うことを禁じられている操作と、assistantの権限では実行できないcommandは、利用者が行う。例えば、PRのmerge、既定branchへのmerge（どちらを禁じるかは、repositoryのcontext fileとpluginの規則が決める）、assistantに権限の無い設定の変更である。

- そのtaskは、操作を必要とするphaseの最後に置く。`tasklist-executor`はそこで`phase_checkpoint`を返して止まる。
- taskには、利用者が行う操作と、行われた後にassistantが確かめて続けることを書く。
- 判断の問い: 「この操作を、assistantが行ってよく、行えるか」。どちらかがNoなら、利用者にしかできない操作である。

利用者の合意が要るcommand（本番に残る書き込み、取り返しのつかない操作等）も、この操作に当たる。
利用者が行う操作は、示された内容とcommandに合意することである。
`tasklist-executor`は起動する側から届いた合意を利用者の承認として扱わないため、commandは起動する側が走らせる（[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「利用者の発言を受けて進む所」）。
taskには次を書く。

- 利用者に示す内容（送る内容、書き込まない試しの結果）と、走らせるcommand
- commandを走らせるのは起動する側であること
- 走らせた後に、`tasklist-executor`が外の状態を読み直して確かめ、続けること

下の「作業の外へ残るactionを含むphaseの原則」が置くcommit・pushも、assistantが行えない時はこの操作に当たる。

### 作業の外へ残るactionを含むphaseの原則

`SKILL.md`のStep 4（design合意判定）で特定した、作業を破棄しても残る変化を起こすactionを対象actionとし、それを含むphaseに次のMUSTを当てる。判定の問い・例・判定に使わない観点はStep 4が正本であり、ここへ写さない。

- **MUST**: 対象actionを含むphaseは必ず単独phaseとして切り出す。
- **MUST**: そのphaseの最後に、対象actionの元になった変更（migrationのfile、Terraformの定義等）と、そのphaseまでの作業記録をcommitし、作業branchをpushするtaskを置く。止まらずに次のphaseへ進む。対象actionがmergeで動く適用（PRをmergeするとapplyが動く等）なら、元になった変更はmergeの前にremoteにあるため、このtaskは要らない。
- **MUST**: Step 4で受け入れ基準へ入れた引き継ぎの観点（この作業を破棄しても残る変化を、後から更新・確認・復旧できること）を前提にする。`design.md`の受け入れ基準に入っていなければ、tasklistを作らず`design.md`へ戻す。phaseの最後のcommit・pushの前に、設計時点に決めた運用documentの記述と実態が合っているかを照合する。実装の過程で方針が変わっていた場合は、その場でdocumentを書き換えず`design.md`へ戻す。
- 理由: 対象actionは作業を破棄しても残る。対象actionの後に作業環境（開発機のworking tree）が失われると、外の状態だけが進み、それを生んだ変更がどこにも無くなって、外の状態とrepositoryを同期できなくなる。例えば、共有のDBへmigrationを当てた後にworking treeを失うと、DBに当たっているmigrationのfileがどこにも無い。pushしておけば、別の環境から続きを行える。
- やってしまいがちな行動: 対象actionのphaseの最後で止まり、利用者に適用の結果を確かめてもらう。
- それをやると何が起きるか: 利用者は、assistantがcommandの出力で判定できる結果を見せられ、確かめるものの無い待ちを受ける。止まっても、対象actionの元になった変更はremoteに無いままで、その間に作業環境を失うと同期できなくなる。
- 正しい判断のための問い: 「対象actionの元になった変更は、remoteにあるか」

#### 利用先固有の差し込み

対象actionを含むphaseがある時は、`maintenance-plugin-context`へconsumer=`task-design`として「作業の外へ残るactionの差し込み」宣言を要求する。宣言の内容をplugin側が推測して補完しない。

| 宣言の形 | tasklist初稿のreview時 | phaseの最後へ書くもの |
| --- | --- | --- |
| actionを定める | 問わない | 宣言された内容 |
| 問いを定める | review依頼へ併せて出す | ユーザーの回答 |
| 宣言なし、または`unavailable` | 問わない | commit・pushのtaskのみ |

常に問う形にしない。利用先が既に決めている判断を毎回ユーザーへ差し戻すことになり、「実装中に新しい判断が生まれない状態を作る」というtask-designの目的と逆を向く。毎回問いたい利用先は、宣言を「問いを定める」形で書く。

ユーザーの選択はreview後にphaseの最後のtaskへ書き込む。実行時に`tasklist-executor`が問い直さない。設計段階で決められる判断を実行時まで持ち越さない。

### phase分割の方針

- **MUST**: incremental developmentを基本とし、各phaseを独立して完結・検証できる変更単位にする。phase完了時に、そのphaseの変更だけをDoDで検証できなければならない。
  - 完了とするまとまりの内外の整合性は[段階的に作る時の整合性](../../../docs/development_standards/development_flow/incremental_consistency.md)で判定し、各phaseのDoDと確認方法へ反映する。
- 良い分割: `準備 → 一覧機能（完結） → 新規作成機能（完結） → 編集機能（完結） → 品質check → documentation review`。
- 悪い分割: `backend実装 → frontend実装 → test`。layerを横切る分割は一つの利用者操作を分断し、独立した検証単位にならないため原則禁止する。
- **MUST**: 各phaseのDoDを「ユーザーが一つの操作をした時、何を確認できるか」の形で書く。
  - DoDに作成・更新・削除・一覧取得など異なる操作が混在したらphaseを分割する。
  - 悪い例: 「`ProjectBoard`のCRUDができる」。複数操作をまとめたため、大きすぎるphaseを検知できない。
  - 良い例: 「`createProjectBoard` APIで保存できる」「一覧画面で作成したboardが表示される」。
  - DoDが抽象的なままreviewへ進むことを禁止する。具体化できない時はdesignへ戻る。
- 「まとめすぎ」のsignalは次の通り。いずれかがあれば分割を検討する。
  - DoDに複数の利用者操作が混在する。
  - DoDの確認項目が多すぎて、失敗時の原因を特定しにくい。
  - testとscreenshotの対象が複数contextにまたがる。
  - phaseの分割軸がbackend / frontendなどのlayerになっている。
- 各taskは対象file、変更内容、順序、依存、確認方法が分かる着手可能な粒度にする。
- 主要taskまたはphaseにDoDを置く。
- 「将来やるかもしれないtask」「検討中のtask」「別taskで後から行うtask」を入れない。
- 未開拓の実行基盤を伴う作業では、基盤を立てるphaseを最初に置き、そのphaseのDoDへ実測結果を含める。完了後は実測結果を入力として`design.md`へ戻る前提でplanを作る。基盤phaseの外側にある後続phaseは、実測が得られるまで詳細を確定できないため、基盤phase完了後に改めて設計する。

### test作成・変更

- **MUST**: 各phaseで変更した挙動に対応するtestを、そのphase内で作成または変更する。test実行とgreen確認だけでは足りない。
- 新しいprops・挙動を追加した場合は、その挙動をcoverするtestを追加する。
- 既存props・interfaceを変更した場合は、既存testを新interfaceへ書き直す。
- bug修正では、修正対象を再現する退行防止testを追加する。
- 「既存testが通ればよい」は不十分である。変更した挙動が今後も担保されるtestを必要とする。
- testを書けない、または書きにくい時は、技術的理由をtask commentへ記録する。

### 汎用skillの構造review

`skill-update-review`の対象となる汎用skillの新設・更新を実装するphaseには、skill-creatorによる編集後・DoD判定前の`skill-update-review`明示起動をtaskとDoDへ含める。
編集後の`SKILL.md`と内部指示、構造案、元作業と返却先を渡す。同じ担当による明示reviewを認める。
結果を既存の検証記録または実装reviewへ保存する。切り出しの候補が返ったら、executorは自分で切り出さず、実装feedbackとして返す。
document-review、機能・安全・独立した動作検証、利用者確認を代替しない。

### 品質check

- **MUST**: repository contextが返したrepository全体のstatic analysis、lint、format check、test commandを含める。固定commandを推測しない。
- 特定fileだけでなくrepository全体への影響を確認する。新規codeが既存codeへ与える影響を早期に発見するためである。
- 新規fileに対するlintと、許可済み全体commandを使うrepository全体のlintを区別してtask化する。
- errorがあれば修正、再実行、error zero確認までをsubtaskにする。

### UI変更の追加要件

- **MUST**: UIの見た目に関わる変更があるphaseでは、そのphaseのDoDへscreenshot確認taskを含める。品質checkだけへまとめない。
- 品質check phaseでは、各phaseの確認を代替せず、全体の最終確認として改めてscreenshotを確認する。
- pluginの`visual-inspector` skillをchildとして使い、実際の見た目を目視確認する。
- `npx playwright`またはPlaywright toolの直接呼び出しは禁止する。
- 確認項目の例: color barの色、layout、今日highlight、responsive崩れ。
- UI変更の判定は広めに取る。次はすべて対象に含む。
  - 新規component作成
  - style変更（CSS / Tailwind class変更）
  - 表示内容・表示条件に影響するcomponent props変更
  - component refactoring
  - 既存componentへの差し替え・組み込み
- 「refactoringだからUI確認不要」と判断しない。内部構造の変更にも表示崩れriskがある。

### 実装前から確立しているdocument

- product仕様、architecture原則、test方針など、設計前に確立済みの知識を既存documentへ記録するtaskは最初の実装phaseへ置く。
- 判断質問は「このdocumentは実装が終わるまで書けないか」である。答えがNoなら実装後へ送らない。
- docs整備を最後へまとめると、設計前から確立済みの知識と実装で初めて得た知識を混同し、知識を揮発させるため禁止する。

### 実装後feedbackと公開action

- 完了後のactionのpush・PRは、[push と PR を作る場面の型](../../../docs/development_standards/development_flow/branch_pr_issue.md#push-と-pr-を作る場面の型)のn（検証のためのmergeならo）に当たる。pushの承認はcommitの計画へのokに含めて一度だけ問い、pushを別に問い直さない。
- code readingまたは実装で得た永続的知識は、contextが熱いうちに`doc-enricher`へ提案modeで渡す。tasklist末尾へ単に先送りせず、提案と承認判断をその場で完了させる。書込みはユーザー承認後だけ行う。
- 実装、review、validation、ユーザー動作確認から生じたfeedbackは、直接受領したworkflow ownerがpluginの`facilitate-discussion`を`discussion_directory=<working_dir>`、`discussion_file_name=implementation_review.md`で適用するtaskにする。特定caller名へ固定しない。
- 各feedbackについて次の三問を順に扱う。
  1. このfeedback・ずれが起きた根本原因、すなわち共有されていなかった知識の前提は何か。
  2. その知識はcodeを読めば分かるか、読んでも分からない設計意図か、process不足か。
  3. どこに書けば次回この議論が不要になるか。変更は合意後だけ行う。
- feedbackがdesignまたはplan構造へ影響する場合は、同じ`working_dir`でtask-designを`create_working_dir=false`として再開する。review後に実装を自動再開しない。
- 利用者の確認のtaskに入れるのは、利用者にしか確かめられない次のものだけにする。
  - 利用者が触って確かめるもの: 画面を操作した時の感触、利用者の端末での表示。部品を消すだけでも、表示が変わるなら入る。自動testとscreenshotは機械的確認であり、これを代替しない。
  - 利用者のところにだけ届くもの: 利用者の受信箱に届くemail、利用者の端末への通知、利用者のaccountでしか見えない結果。
  - それ以外の確認（commandのexit codeやログ、test、APIのresponse、差分がdesignのとおりかの照合）は、そのphaseのDoDと品質checkのtaskに入れ、tasklist-executorが自分で行う。
  - 判断の問い: 「この確認の合否を、assistantがcommandの出力・file・撮影した画面から判定できるか」
- 利用者の確認のtaskは、利用者が触れるものがすべて揃った後に一度だけ置く。phaseごとに置かず、途中に置く例外も作らない（上の「止まるtaskの原則」）。
- 利用者の確認の後のtask（確認の記録、feedbackの記録）、実装の終わりの見直し、完了後のaction（commitの計画と利用者のok、commit、push、PR）は、`tasklist-executor`を起動する側が行うtaskとして書く。`tasklist-executor`は利用者のokを受けて進めないため、確認を頼んで返る所、確認のtaskが無ければ実装の終わりの見直しの手前で返る所で、そのtasklistでの仕事を終える（[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「利用者の発言を受けて進む所」）。
- 実装の終わりの見直しの節は、どのtasklistにも、動作確認の節の後、完了後のactionの節の前に置く。動作確認の節が無いtasklistにも置く。動作確認の返事にも訂正が入りうるため確認の後に、閉じる保留メモを最後のcommitに入れるためcommitの前に置く。見直しの手順は[`prevent-recurring-corrections.md`](prevent-recurring-corrections.md)が持つ。
- 利用者が触れるものがcommit・push・PRより前に揃うなら、その確認の後にcommit・push・PRをする。確認の前に行ってよいのは、次の二つだけである。それ以外のcommit・push・PRは確認の後に行う。
  - 確認環境へ載せるcommit・push: repositoryのcontext fileの`UI確認環境`が、確認環境へ載せるのにcommit・pushが要ると定めている場合、そのcommit・pushは確認の前に行ってよい。その場合は、動作確認の依頼taskの前に、`UI確認環境`が定める載せ方で確認環境へ載せるtaskを置く。
  - 作業の外へ残るactionのcommit・push: 作業の外へ残るactionを含むphaseの最後のcommit・push（上の「作業の外へ残るactionを含むphaseの原則」）。
  - 確認の前のcommitが作業branchにある場合、確認で直したところは既存のcommitを書き換えず、追加のcommitにする。
- 利用者が触れるものが本番へ入れた後に初めて現れるなら、commit・pushは機械的確認の後に進め、利用者の確認はそれが現れた後に置く。最後まで利用者が触れるものが無い作業には、利用者の確認のtaskを置かない。
- `.agents/skills/tumeda-dev-plugin-context.md`にlocal Git運用条件の記載がある場合、またはユーザーが明示的にcommitを要求した場合だけcommit sectionを生成する。phase単位かつ意味単位で分け（分け方の基準は`plan-commits`に従い、commit taskの実行時は実差分へ`plan-commits`を当てて境界を決める）、部分承認なら承認範囲だけをcommitする。作業の記録（`design.md`、議論記録、`tasklist.md`のcheckbox、`implementation_review.md`）をどのcommitへ載せるかは、[`wrap-up.md`の「記録をcommitへ載せる順序」](wrap-up.md#記録をcommitへ載せる順序)に従い、commit taskに記録の分け方を書く。同fileに該当項目が無い場合は縮退も停止もせず利用者へ確認する。利用者の回答は`maintenance-plugin-context`が同fileへ書き戻し、否定の回答（`commitしない`等）もfactとして記載する。
- `.agents/skills/tumeda-dev-plugin-context.md`にGitHub公開条件の記載があり、tasklistに実行可能なcommit taskが一件以上あり、current branchが公開可能なnon-default branchである場合だけpush・PR sectionを生成し、`scripts/github/create_or_get_pr.sh`を使う。同fileに該当項目が無い場合は縮退も停止もせず利用者へ確認する。利用者の回答は`maintenance-plugin-context`が同fileへ書き戻し、否定の回答もfactとして記載する。
- 既定branchへのmergeを含む場合は、[`branch_pr_issue.md`](../../../docs/development_standards/development_flow/branch_pr_issue.md)を引き、issue完了のmergeか検証のためのmergeかを判定してからsectionを生成する。判定の中身は同fileが正本であり、ここへ写さない。
- push・PRの実行直前に、commit taskの結果としてlocal commitが実際に一件以上存在することを確認する。commit taskが取消完了になった等の理由でcommitが一件もなければ、push・PRを実行しない。
- plan合意時点で適用できないcommit・push・PR actionは、条件付きの未確定taskとして残さずsection自体を生成しない。
- 親roadmapのpath探索、status、完了日の更新taskは作らない。

### 確認の担当と手段

`design.md`が定める確認（各段の確認、受け入れ基準）のそれぞれについて、誰が（assistantか利用者か）、どの手段で確かめるかを、tasklistを作る時に決める。designでは、[`templates/design.md`の受け入れ基準](templates/design.md)が定める確認を除いて決めない。

1. 各確認を、このfileの定石に当てる。定石は次の五つである。
    - 変更した挙動のtest（「test作成・変更」）
    - repository全体のcommand（「品質check」）
    - 画面の撮影（「UI変更の追加要件」）
    - 利用者の確認（「実装後feedbackと公開action」）
    - 利用者にしかできない操作（「利用者にしかできない操作」）
2. 当たった確認は、当たった定石のtaskとDoDに、担当と手段を書く。
3. どの定石にも当たらない確認があれば、tasklistの作成を止めて`SKILL.md`のStep 3へ戻る。戻って決めるのは、その確認の確かめ方だけである。確かめる手段を整える作業を今回の範囲へ入れるか、確かめる担当・手段を変えるかを決め、`design.md`の受け入れ基準のその項目の下に書いて利用者の合意を得てから、tasklistの作成へ戻る。

- 実行環境の実行許可の画面（agentがtoolを実行する前に利用者へ出す確認）を、利用者が確かめる手段にしない。画面が出るかはpermission modeで変わる。例えば、Claude Codeのauto modeでは画面は既定で出ず、分類器がcommandを通すか止めるかを決める。利用者が見てから通すべきcommand（取り返しのつかない操作等）は、実行する形のままchatまたはtasklistで示し、利用者の明示の合意を得ることを手段にする
    - やってしまいがちな失敗: 基盤を作る作業のdesignで、一度だけ行う操作の確かめを「利用者は各commandをtoolの実行の許可で確かめる」とした。sessionはauto modeで、Terraformのapply、secretsの登録、旧いdeployの仕組みの削除が、画面を経ずに分類器の許可で走った。結果はdesignどおりだったが、利用者はcommandを見ていなかった
- 判断の問い: 「この確認を、定石のどれかのtaskで、今の環境で確かめられるか」
- 具体例: designの各段の確認に「formで名前を入れると読み仮名が自動で入る」を入れて合意した。tasklistを作る段で、これはbrowserでJavaScriptを動かさないと確かめられず、画面の検査環境がrepositoryのcontextに無いと分かった。designへ戻り、この確認の確かめ方だけを決め直した。

### 完了・取消条件

- tasklistの`[ ]` / `[x]`を完了状態の正本とし、taskとsubtaskは実測完了の直後に更新させる。phase末や作業末にまとめて更新させない。
- `tasklist-executor`が行う全taskを完了するまで作業を継続し、未完了taskを残して`completed`を返させない。起動する側が行うtask（利用者の確認の後のtask、実装の終わりの見直し、完了後のaction）は、起動する側が完了させる。
- taskが大きすぎる場合は、このfileへsubtaskを追記して一つずつ完了させる。
- 取消完了は、合意済みplanの変更により元taskが不要または別実装へ置換された場合だけ許す。実装方針、architecture、依存関係の変更、またはユーザーがplan変更としてscopeから除外した場合に限定し、具体的理由と合意を記録する。
- 時間不足、難しさ、host停止、tool制限、外部環境未準備を取消理由にしない。これらは未完了のまま適切な停止・再開状態を返す。
- 同じfeatureの追加taskは、designとplanを再合意した後に既存tasklistへ追記する。tasklistは「このfeatureを完成させるためのchecklist」であり、納品物はtasklistではなくfeatureなので、追加要件が判明しても同じfeatureの完成まで生き続ける。

## 自己レビューgate

tasklistを書いたら、ユーザーへ提示する前にゼロベースで次を確認する。一つでも不合格なら必ずtasklistを修正し、「だいたい合っている」で通過させない。特に一つのphaseへ異なるendpointまたはcomponent変更が混在していないかを厳しく見る。

- [ ] **各phaseのDoDが一つの操作で検証できるか**: 作成・更新・削除・一覧取得などが混在していないか。
  - 外部serviceへの接続検証が複数serviceにまたがる場合はserviceごとに分ける。例: external storage APIとnotification APIは別phaseにする。
  - 検証commandが複数段階にまたがる場合は検証手段の境界で分ける。例: `docker compose build`と、起動後のbrowser確認は別phaseにする。
  - 同一endpointでも`case ... when`等の内部分岐ごとに修正対象moduleや修正patternが異なるなら、code経路をphase境界として検討する。
  - 判断基準は、分岐内で「修正対象」と「修正pattern（既存流用 / 新設 / 自明な追加）」が異なるかである。異なれば別phaseにする。
  - 失敗例: 同じendpointというだけで一phaseに集約し、DoDへtype別の複数分岐caseを並列に置く。
- [ ] **各phaseにDoDがあるか**: 完了条件が明確か。
- [ ] **各phaseにtest作成・変更があるか**: 実行だけでなく、変更挙動を担保するtestがあるか。
- [ ] **DoDの各項目に、それを担保するtaskがあるか**: DoDに書いた観測可能な結果が、testまたは確認taskのどれにも対応していない状態になっていないか。
  - DoDから順にたどり、各項目を担保するtaskを指させることを確認する。taskから逆にたどらない。taskから辿ると、存在するtaskはすべて何かを担保しているため必ず整合して見える。欠落は「DoD側に対応先が無い項目がある」という形でしか現れない。
  - 前項がtestの不在を見るのに対し、この項目は網羅の欠落を見る。片方が通っても他方は通らない。
  - やってしまいがちな失敗: testの一覧を先に作り、DoDと突き合わせずに揃ったとみなす。DoDに書いたのにtestが無い項目は、実装者に「書かなくてよい」と読まれる。
- [ ] **`design.md`が定める確認の一つ一つに、担当と手段を書いたtaskがあるか**: designの側から辿る。定石に当たらない確認を、designへ戻さずにtasklistの中で確かめ方を決めて済ませていないか。
- [ ] **UI変更phaseにscreenshot確認があるか**: 品質checkだけへまとめていないか。
- [ ] **横切りになっていないか**: 実装phaseの後にtest phaseを置くようなlayer分割になっていないか。
- [ ] **利用者の確認のtaskは、利用者にしか確かめられないものだけを持ち、利用者が触れるものが揃った後に一度だけあるか**: 揃うのがcommit・push・PRより前なら、確認の後にcommit・push・PRがあるか（確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除く）。
  - 失敗例: 機械的確認を「動作確認済み」と読み替え、tasklist-executorがそのままcommit・pushまで進む。
  - 失敗例: assistantが自分で確かめられる確認（commandのexit code、差分の照合）だけで利用者の確認のtaskを作り、利用者が確かめるものの無い待ちで作業を止める。
- [ ] **既定branchへのmergeを含む場合、どちらの経路か判定したか**: `Closes`の有無とbranchの扱いが経路に合っているか。
  - 失敗例: 検証のためのmergeへ`Closes`を付け、残作業があるのにissueが閉じる。
- [ ] **完了後actionがrepository contextへ従うか**: local commitとGitHub公開を別条件で判定し、plan時点では実行可能なcommit task、runtimeでは実際のcommitを確認し、適用不能なsectionを生成していないか。
- [ ] **実装の終わりの見直しの節を、動作確認の節の後、完了後のactionの節の前に置いたか**: 動作確認の節が無いtasklistにも置いたか。
- [ ] **利用者の確認の後のtask、実装の終わりの見直し、完了後のactionを、起動する側が行うtaskとして書いたか**: `tasklist-executor`に行わせる形（commitの計画へのokを`tasklist-executor`が受ける等）になっていないか。
- [ ] **対象actionを含むphaseの最後に、元になった変更と作業記録のcommit・pushのtaskがあるか**: 止まるtaskにしていないか。mergeで動く適用には置いていないか。
- [ ] **利用者にしかできない操作のtaskが、操作を必要とするphaseの最後にあり、利用者が行う操作と、その後にassistantが確かめて続けることを書いているか**: assistantが行ってよく、行える操作で止めていないか。合意が要るcommandなら、示す内容、command、走らせるのが起動する側であることを書いているか。
- [ ] **対象actionを含むphaseで、差し込み宣言を要求したか**: `maintenance-plugin-context`へ要求し、返却の有無に応じてphaseの最後のtaskを書いたか。
  - 宣言が返らなければcommit・pushのtaskだけを置く。要求自体を省略しない。
  - やってしまいがちな失敗: 宣言が無い前提で進める。この契約は「宣言がなければ何もしない」ため、要求を忘れてもtasklistは正常に見え、差し込みが黙って落ちる。宣言が返らなかった場合と要求を忘れた場合が成果物の上で区別できない。
- [ ] **設計前に確立済みの知識を記録するdocumentがPhase 1にあるか**: 実装終了まで書けないものかを問い、Noなら早期配置する。
- [ ] **各deliverableのDoDが完成後の状態を具体的に示すか**: 「整備される」「作成する」というlistingだけになっていないか。
  - 抽象的なDoDがあれば`SKILL.md` Step 3へ戻り、完成後の状態を設計してからtasklistへ戻る。
  - 悪い例: 「`architecture.md`が整備される」。
  - 良い例: 「`architecture.md`に各layerの責務、判断基準、anti-patternがあり、実装者がcodeを読まずに設計判断できる」。
- [ ] **`design.md`が定める変更対象を、tasklistのtaskが覆っているか**: `design.md`の付録「変更の実行区分」と完成後の姿が挙げる対象を一つずつ辿り、対応するtaskがあることを確認する。
  - design側から辿る。taskから逆に辿らない。taskから辿ると、存在するtaskはすべて何かを実装しているため必ず整合して見える。欠落は「design側に対応taskが無い対象がある」という形でしか現れない。
  - やってしまいがちな失敗: discussionで中心的に扱った対象だけをphaseへ落とす。中心でなかった対象が静かに落ち、tasklistだけを見ても欠落に気づけない。
  - 前項の「DoDの各項目に、それを担保するtaskがあるか」はtasklist内部の整合を見る。この項目はdesignとtasklistの間の覆域を見る。片方が通っても他方は通らない。
- [ ] **designの条件付きの記述が、条件を確かめるtaskになっているか**: designの「〜なら」「〜が無ければ」「〜の時だけ」の記述を辿り、条件を確かめるtaskと、条件が成り立たない時の扱い（taskを行わずに閉じる等）がtasklistにあるかを見る。
  - やってしまいがちな失敗: 条件付きの記述を、条件を落とした無条件のphaseにする。例えば、designの「applyのroleにこのroleを作る権限が無ければ、先に別のPRで足してapplyする」を、「applyのroleに権限を足すPRを作る」phaseにした。実行の時に権限が既にあると分かり、phaseのtaskはどれも要らなくなった
  - 判断の問い: 「このtaskの元になったdesignの文に、条件は無いか。あるなら、条件を確かめるtaskはどこか」
- [ ] **task順と依存が明示され、実装者へ設計判断を残していないか**。
- [ ] **今回実装可能なtaskだけか**: 将来候補、検討中、未解消TBDを含まないか。
- [ ] **取消条件がplan変更による不要・置換だけか**: 時間や環境を理由にしていないか。
- [ ] **roadmapを作成・探索・更新するtaskがないか**。
- [ ] **同じworking directoryに`roadmap.md`がないか**。

## ユーザーレビューとfeedback routing

tasklistのphaseと主要taskを短く示し、自然言語でreviewを依頼する。特定の承認keywordを強制しない。修正要求は次に分類する。

- task順、task粒度、検証手順、適用可能な実行時actionだけが変わる: `tasklist.md`を更新し、自己レビューから繰り返す。
- 完成後の姿、要件、設計根拠、公開API、module境界が変わる: tasklistを未合意のままにし、`SKILL.md` Step 3へ戻る。
- 二つ以上のstrictly narrowerな子design loopが必要と判明した: leaf / composite判定へ戻り、plan種別の合意後にtasklistを正本として残さずroadmapへ切り替える。

tasklistの自然言語での合意と、designへ戻る未解消feedbackがないことを確認したら`SKILL.md` Step 6へ返す。task-design自身はtasklistを実行せず、callerはtask-designのready resultを受け取った後も、自身に定められた実装前gateを飛ばしてはならない。
