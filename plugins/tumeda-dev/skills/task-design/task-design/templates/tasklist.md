## Phase 1: {一つの利用者操作または成果状態}

### DoD（完了条件）

- {一つの操作として実測できる完了条件}

### Tasks

- [ ] {task 1}
  - [ ] {subtask 1-1}
  - [ ] {変更挙動を担保するtestの作成・変更}
  - [ ] {testのgreen確認}
  - [ ] {UI変更時だけvisual-inspectorによる確認}

- [ ] {task 2}
  - [ ] {subtask 2-1}
  - [ ] {subtask 2-2}

### 各task詳細

#### {task 1}

##### {subtask 1-1}

{対象file、変更内容、依存、確認方法}

## Phase 2: {一つの利用者操作または成果状態}

### DoD（完了条件）

- {一つの操作として実測できる完了条件}

### Tasks

- [ ] {task 1}
  - [ ] {subtask 1-1}
  - [ ] {変更挙動を担保するtestの作成・変更}
  - [ ] {testのgreen確認}
  - [ ] {UI変更時だけvisual-inspectorによる確認}

### 各task詳細

#### {task 1}

##### {subtask 1-1}

{対象file、変更内容、依存、確認方法}

## Phase 3: 品質checkと修正

### DoD（完了条件）

- 全testがgreen
- repository contextで許可されたrepository全体のlint・static analysis・format checkにerrorがない
- UI変更がある場合、最終screenshotで見た目を目視確認済み

> ⚠️ screenshot確認は最後にまとめて行うものではない。UIへ変更を加えた各phaseのDoDにscreenshot確認を含める。このphaseでは全体の最終確認だけを行い、phase内確認を代替しない。

### Tasks

- [ ] 全test実行
  - [ ] すべてgreenであることを確認する

- [ ] lint実行（新規file）
  - [ ] 新規fileに対してlintを実行する
  - [ ] errorがあれば修正して再実行する
  - [ ] error zeroを確認する

- [ ] repository contextが全体lint commandを返した場合だけ、repository全体のlint・static analysis・format checkを実行する
  - [ ] 返された全体commandを実行する
  - [ ] 新規codeが既存codeへ与えた影響を確認する
  - [ ] errorがあれば修正して再実行する
  - [ ] error zeroを確認する

- [ ] UI変更がある場合だけ、最終screenshotで見た目を目視確認する
  - [ ] pluginの`visual-inspector` skillをchildとして使いscreenshotを撮る
  - [ ] 全体のdesign・layoutが意図どおりか確認する
  - [ ] 問題があれば修正して再確認する
  - ⚠️ `npx playwright`またはPlaywright toolを直接呼ばない。必ずpluginの`visual-inspector` skillを使う。

## 汎用skillを新設・更新する場合のreview

<!-- 対象skillがある場合だけ、該当する実装phaseのtask・DoDへ以下を組み込む。対象外ならこのsectionを生成しない。 -->

- [ ] skill-creatorによる編集後・DoD判定前に`skill-update-review`を明示適用する
  - [ ] 編集後の`SKILL.md`と内部指示・構造案・元作業と返却先を渡す
  - [ ] 結果を既存の検証記録または実装reviewへ保存する
  - [ ] 切り出しの候補が返ったら、自分で切り出さず、実装feedbackとして返す
  - [ ] document-review・機能・安全・独立した動作検証・利用者確認を維持する

## Documentation reviewと実装後振り返り

- [ ] codeを読んだ時や実装で、長く残す価値のある知識を得た場合、その場でdoc-enricherを提案modeで適用する
  - [ ] 提案がある場合だけユーザー承認後に、承認された文書へ反映する
  - [ ] 提案・承認判断を別taskへ先送りしない
- [ ] 実装、review、確認からfeedbackまたは実装とのずれが生じた場合、feedbackを直接受け取ったskillがpluginの`facilitate-discussion`を`implementation_review.md`へ適用する。適用する担当を特定のskillに固定しない
  - [ ] `discussion_directory=<working_dir>`と`discussion_file_name=implementation_review.md`を渡す
  - [ ] 原文、関連する実装・design・plan、原因、採用方針、決定を渡し、修正済みでも記録を省略しない
  - [ ] 「共有されていなかった知識の前提は何か」を確認する
  - [ ] 「codeを読めば分かるか、設計意図か、作業の進め方の不足か」を確認する
  - [ ] 「どこに書けば次回この議論が不要になるか」を確認し、合意後だけ反映する
  - [ ] 決まった判断を呼び出し元へ返し、designまたはtasklist・roadmapの構造が変わる場合は同じworking directoryでtask-designへ戻す
  - [ ] review後に実装を自動再開しない

---

## 動作確認

<!-- 利用者の確認の規則（tasklist-design.md の「実装後feedbackと公開action」）に従って置く。利用者が触れるものが無い作業では、この節を作らない。利用者が触れるものが本番へ入れた後に現れる作業では、この節をその phase の後へ置く。確認の依頼までは`tasklist-executor`が行い、`user_confirmation_required`で返る。返事の記録とその後のtaskは、`tasklist-executor`を起動する側が行う。 -->

### DoD

Tasks に挙げた確認をユーザーが行い、期待どおりであることを確認した。

### Tasks

- [ ] 確認環境へ載せる（`UI確認環境`が載せ方を定めている場合だけ。{載せ方}）
- [ ] ユーザーに動作確認を依頼する（{利用者にしか確かめられないもの〈触って確かめる操作、届くもの〉と、何を観測できれば満たすか}）。依頼は`tasklist-executor`が行う。返事の原文を記録して`[x]`にするのは`tasklist-executor`を起動する側
- [ ] （`tasklist-executor`を起動する側が行う）feedbackがあれば、feedbackを直接受け取ったskillがpluginの`facilitate-discussion`を`implementation_review.md`へ適用し、決まった判断を呼び出し元へ返す
  - [ ] designまたはtasklist・roadmapの構造が変わる場合は同じworking directoryでtask-designへ戻す
  - [ ] feedbackがなければ`[x] ~~feedback収集~~（feedbackなし）`の形式で完了扱いにする

---

## 実装の終わりの見直し

<!-- 動作確認の節の後、完了後のactionの節の前に置く。動作確認の節が無い時も置く。このsectionのtaskは`tasklist-executor`を起動する側が行う。`tasklist-executor`はこのsectionの手前で返る。 -->

- [ ] （`tasklist-executor`を起動する側が行う）pluginの`skills/task-design/task-design/prevent-recurring-corrections.md`を先頭から末尾まで読み、`--stage implementation`で、実行の記録（`discussion.md`、`implementation_review.md`）の応答を見直す
  - [ ] `wrap-up-review.md`の「実装の終わりの訂正」の表が、scriptが並べた応答ごとに一行以上を持ち、scriptの終了codeが0になった
  - [ ] 揃えていない行を子論点にして揃え、扱った先を表に書いた
  - 並べる応答が無ければ、表に「なし」と書いて`[x]`にする
  - 訂正を受けた時に三問を当てるtask（「Documentation reviewと実装後振り返り」）は、そのまま行う。このtaskは、当て損ねた訂正を拾う
- [ ] （`tasklist-executor`を起動する側が行う）実行の記録（`discussion.md`、`implementation_review.md`）の「案に出る名前と、比べた既にある物」の表に「（カタログに無い種類）」の行があれば、種類と比べる物の型をpluginへの改善の提案（`escalate-plugin-skill-fix`）に、repositoryのpathをrepository context（`maintenance-plugin-context`）に足す。無ければ「なし」と書いて`[x]`にする

---

## 完了後のaction

> ⚠️ この section より前に動作確認phaseがある時は、確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除き、動作確認phaseが完了するまでcommit、push、PRを促したり実行したりしない。急かすことも禁止する。

> この section のtaskは、`tasklist-executor`を起動する側が行う。`tasklist-executor`はこの section の手前で返り、起動する側が利用者のokを受けて行う（`tasklist-executor/caller-contract.md`の「利用者の発言を受けて進む所」）。

<!-- local Git運用条件が返された場合、またはユーザーがcommitを明示要求した場合だけ、次のsectionを生成する。条件を満たさない場合はsection自体をtasklistへ残さない。 -->

- [ ] commit（phase単位かつ意味単位で分割）
  - 境界は、実差分へ`plan-commits`を当てて決める
  - MUST: まとめて一commitにしない
  - phaseごとに別commitにする
  - 同一phase内でも意味的に異なる変更を分割する
    - 例: DB migration、domain model、GraphQL、frontendは別commit
  - ユーザーが一部だけ承認した場合は承認範囲だけをcommitし、残りは待つ
  - ユーザーが不要と回答した場合は`[x] ~~commit~~（ユーザーが不要と回答）`の形式で完了扱いにする

<!-- GitHub公開条件が返され、tasklistに実行可能なcommit taskが一件以上あり、current branchが公開可能なnon-default branchの場合だけ、次のsectionを生成する。条件を満たさない場合はsection自体をtasklistへ残さない。 -->

- [ ] current branchをpushしてPRを作成する
  - [ ] commit taskの結果としてlocal commitが実際に一件以上あることを確認する。一件もなければpush・PRを実行しない
  - [ ] current branchが公開可能なnon-default branchであることを確認する
  - [ ] `git push -u origin <current-branch>`を実行する
  - [ ] pluginの直下にある `scripts/github/create_or_get_pr.sh` を実行する
    - pathの起点はpluginの直下である。利用先repositoryからの相対pathではない
    - このscriptは`gh pr create`のwrapperではない。同じhead branchのopen PRがあれば新規作成せずそのURLを返し、repositoryが`feature-<issue番号>`契約を宣言していればbranch名からissue番号を導いてPR bodyへ`Closes #<番号>`を入れる
    - `--title`と`--body`を渡すとissueからの導出は行われない。issueへ紐づける場合はbody側へ明示する
  - このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。前に見た状態を、今の状態として告げない。mergeの時期は利用者が決めるため、関係の無い返事に、PRの状態やmergeを促す言葉を添えない。

---

## 参照

- 設計を正として書いた場所: 同じdirectoryの `./design.md`
- 完了条件、取消の完了、subtaskの分け方、checkboxを更新する時機の決まり: `tasklist-executor/SKILL.md`
- tasklistへ載せるtaskの範囲の決まり: `task-design/tasklist-design.md`
