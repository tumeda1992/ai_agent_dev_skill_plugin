# Design: 確認の担当と手段を、tasklist を作る時に決める

## 元の依頼内容

利用先の作業から `escalate-plugin-skill-fix` で引き渡された提案（利用先固有の情報を除いた形）:

> 提案: task-design の Step 4（design 合意判定）にある「確認の担当と手段」を、design 合意の関門から外す。
> - design で決めるのは、受け入れ基準の「何が成り立てばよいか」までにする
> - 誰が・何で確かめるか（テスト方針）は、tasklist を作る時に、tasklist の定石で決める。その時に定石で確かめられない確認が見つかったら、その確認の確かめ方だけ design へ戻って決める
> - design のうちに問うのは、検証方法が明らかに迷うものだけにする
> - 実装の中身（何を作るか）は、これまでどおり design で必ず決める。緩めるのはテストだけである
>
> 具体例: 一覧の画面に検索を足す作業の design で、受け入れ基準と、その一つ一つを誰が何で確かめるかの表（利用者が確認環境で確かめる項目、assistant が読み取りの script で確かめる項目、自動 test の spec の一覧）を一つの論点にして合意を求めた。どの確認も、repository の test の決まりと、確認環境で利用者が確かめる既定の流れから決まるものだった。利用者は「最近テスト方法や受け入れ方針を聞かれるけど、何でこれ聞かれるようになった？」と問い、「今回の提案でタスクリストの仮案見せられて合意するのが先取りしすぎで嫌だった」と述べた。
> 起点の失敗（「確認の担当と手段」を足した時のもの。この plugin repository の 2026-11-20 の作業「incorporate-escalated-improvements-from-runtime-upgrade」の design の 4）は、tasklist を作る段で、design で合意した確認（form で名前を入れると読み仮名が自動で入る）を確かめる手段が環境に無いと気づき、design へ戻ったものである。実装の前に気づいており、払ったのは design への一往復だった。
>
> 根拠（利用者の原文）:
> 「フリガナの件、design.mdが完成した後でtasklist側の定石でテストできるかチェックして例外があったことに気づいた時でもいいかもな。
> というか、問題視されたから再発防止に気付いたけど、別にタスクリストできた時にテストのやり方だけはまたdesign戻って考え直してもいいかな。タスク作って初めてわかるわけだし。今回の提案でタスクリストの仮案見せられて合意するのが先取りしすぎで嫌だったから指摘したように。もちろん、実装になってからノリで作ったものを私が気づいたらボコボコにするくらい指摘するから絶対デザインで決めるように再発防止に努めるけど、テストは違うかな。あからさまに検証方法が迷うものが先にデザインで問われるのは構わない」
>
> 合意の範囲: 四つの箇条は assistant が利用者の発言を言い直したもので、利用者が「OK」と答えた（2026-12-22）。中身には合意済み。plugin のどこに置くか（task-design の Step 4、templates/design.md のテスト方針、tasklist-design.md 等）と文面は未合意。引き渡すことへの合意: 利用者の原文「エスカレの002だけもう適用しちゃいたい。というのも、同時並行で動いてるtask-designがいて、そいつにテスト方法のこととか同じこと言いたくない」（即時の指示）。利用者は、並行して動いている別の task-design にこの変更を早く効かせたい。

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| Step 4（design を合意してよいかを判定する条件の一覧）から、一項「確認の担当と手段」を消す | 利用者が四つの箇条に「OK」と答えた（元の依頼内容の「合意の範囲」） |
| design で決める確認は、受け入れ基準の「何が成り立てばよいか」までにする | 同上 |
| 誰が・何で確かめるかは、tasklist を作る時に tasklist の定石で決める。定石で確かめられない確認だけ、その確かめ方を design へ戻って決める | 「design.mdが完成した後でtasklist側の定石でテストできるかチェックして例外があったことに気づいた時でもいいかもな」「タスクリストできた時にテストのやり方だけはまたdesign戻って考え直してもいいかな。タスク作って初めてわかるわけだし」 |
| design のうちに確かめ方を問うのは、検証方法が明らかに迷うものだけにする | 「あからさまに検証方法が迷うものが先にデザインで問われるのは構わない」 |
| 何を作るかは、これまでどおり design で決め切る。緩めるのは確かめ方だけである | 「実装になってからノリで作ったものを私が気づいたらボコボコにするくらい指摘するから絶対デザインで決めるように再発防止に努めるけど、テストは違うかな」 |
| 一項「確認の担当と手段」の中にある「実行環境の実行許可の画面を、利用者が確かめる手段にしない」決まりは、一項を消しても残す | 決まりを足した作業の design（`.design-records/2026/202611/20261122-handle-user-reviewed-commands-in-auto-mode/design.md`）。利用者はこの決まりを外すとは言っていない |
| 変更は task-design の中で適用し、tasklist を作らない | `plugins/tumeda-dev/skills/task-design/task-design/SKILL.md` の Step 5（skill・template の内容と、それを検査する script は、本番成果物でない限り tasklist に載せない） |
| 配布の version は PATCH を上げる（10.4.6 → 10.4.7） | `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md`（既存 skill の内容修正は PATCH） |

---

## TL;DR

task-design の Step 4 は、design が定める確認の全部について、誰が・何で確かめるかを design 合意の前に書くことを求めている。このため、tasklist の定石で決まる確かめ方まで design で問い、利用者は tasklist の仮案に先回りして合意させられていた。この作業で、design が決める確認を受け入れ基準の「何が成り立てばよいか」までにし、誰が・何で確かめるかは tasklist を作る時に定石で決め、定石で確かめられない確認だけ design へ戻す流れに変える。何を作るかを design で決め切る決まりは変えない。

---

## 完成後の姿

### 作業の流れと担当

**担当と、受け持つこと:**

| 担当 | 判断・更新するもの | 行わないこと | 正とする記録 |
| --- | --- | --- | --- |
| task-design の design の段（Step 1〜4） | 受け入れ基準（何が成り立てばよいか）。定石のどれにも当たらないと design の時点で分かっている基準だけ、その基準の下に確かめ方を書く | 定石で決まる確かめ方（誰が・何で）を決めて、利用者に合意を求めること。分かっていない基準を、一つずつ定石に当てて探すこと | `design.md` の受け入れ基準 |
| task-design の tasklist を作る段（Step 5、`tasklist-design.md`） | 各確認の担当と手段を定石で決め、各 phase の task と DoD、動作確認の task に書く。どの定石にも当たらない確認を見つけたら、tasklist の作成を止めて Step 3 へ戻す。手順は `tasklist-design.md` の節「確認の担当と手段」が持つ | 定石で確かめられない確認の確かめ方を、tasklist の中で決めること | `tasklist.md` |
| task-design の Step 3（tasklist を作る段から戻った時） | 定石で確かめられない確認の確かめ方だけを決める（確かめる手段を整える作業を範囲に入れるか、担当・手段を変えるか） | 戻った確認と関係の無い決定を見直すこと | `design.md` の受け入れ基準の、その基準の下 |

**状態と遷移:**

```mermaid
flowchart TB
  A["design の合意"] --> B["tasklist を作る<br>各確認を定石に当てる"]
  B -->|全部当たる| C["tasklist の review"]
  B -->|定石で確かめられない確認がある| D["Step 3: その確認の確かめ方だけを決める"]
  D -->|design を直して合意を得る| B
```

- 全部当たる時は、design へ戻らずに tasklist の review へ進む。担当と手段は tasklist の task と DoD に書き、tasklist の合意で利用者が見る
- 定石で確かめられない確認がある時だけ、Step 3 へ戻る。戻って決めるのは、その確認の確かめ方（確かめる手段を整える作業を範囲に入れるか、担当・手段を変えるか）だけである

「定石」は、`tasklist-design.md` の次の五つの節が定める確かめ方を指す（論点3）。

- 変更した挙動の test（「test作成・変更」）
- repository の context が返す全体の command（「品質check」）
- 画面の撮影（「UI変更の追加要件」。`visual-inspector` を使う）
- 利用者の確認（「実装後feedbackと公開action」。利用者が触って確かめるもの、利用者のところにだけ届くもの）
- 利用者にしかできない操作（「利用者にしかできない操作」）

判定の問いは「この確認を、定石のどれかの task で、今の環境で確かめられるか」である。画面の撮影は、画面の検査環境が repository の context に無ければ使えない。

### 文書以外に作るfileの中身

**対象と読者:**

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/task-design/SKILL.md` | task-design を進める assistant | design を合意してよいかを、担当と手段を条件にせずに判定できる |
| `plugins/tumeda-dev/skills/task-design/task-design/templates/design.md` | `design.md` を書く assistant | 受け入れ基準に確かめ方を書く時と書かない時が分かる |
| `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md` | tasklist を作る assistant | 各確認の担当と手段を定石で決め、決まらない確認を design へ戻せる |
| `scripts/verification/validate-plugin.mjs` | この plugin を保守する assistant | 新しい文が残り、消した一項と節が戻らないことを、検査で知れる |
| version の宣言値 4 か所と検査の期待値 1 か所 | 配布 | 10.4.7 として配布できる |

**完成後の内容と構造:**

- `SKILL.md` の Step 4（design を合意してよいかを判定する条件の一覧）: 一項「確認の担当と手段」を消す。代わりの段落は足さない（論点2）。Step 4 の一覧は、論点を出し終えて合意してよいかを判定する時に読まれ、担当と手段の表を論点にしてしまう時点（初稿とテスト方針を埋める時）より後だからである
- 「実行環境の実行許可の画面を、利用者が確かめる手段にしない」決まりと、その失敗例（論点4）: 文を変えずに `tasklist-design.md` の節「確認の担当と手段」の中へ移す。置く位置は、手順の箇条の後、判断の問いの前である。利用者が何で確かめるかを決める所がこの節になったため、手段にしてはいけないものの決まりも同じ所に置く。task-design の中に置くことは、2026-11-22 の作業の置き場の原則のとおりである。「利用者にしかできない操作」は assistant が行えない操作の決まりで、確かめる手段の決まりではないため、そこへは移さない。Step 4 に単独の一項として残すと、design で担当と手段を決めなくなったため、合意の条件として当てる中身が残らない。失敗例は design で起きた実際の出来事なので、そのまま残す
- `templates/design.md`（論点2）:
  - 「テスト方針」の節を消す。後の工程でこの節を読む所は無く（`tasklist-design.md`、`templates/tasklist.md`、tasklist-executor、wrap-up のどれも参照しない）、中身は tasklist の定石で作り直されていた。節が残る限り、空の節や TBD が design で決めることと読まれ、同じ問いが出うる
  - 冒頭の comment の「リスクとテスト方針は担保」を「リスクは担保」に、「リスクとテスト方針は削除・統合しない」を「リスクと対策は削除・統合しない」にする
  - 受け入れ基準の comment に三文を足す。各基準を誰が・どの手段で確かめるかは書かず、tasklist を作る時に、`tasklist-design.md` の「確認の担当と手段」が挙げる定石（変更した挙動の test、画面の撮影、利用者の確認等）から決める。確かめ方まで書くのは、定石のどれにも当たらないと design の時点で分かっている基準だけで、その基準の下に書く。分かっていない基準を design の時点で一つずつ定石に当てて探さず、tasklist を作る時に見つかればその基準だけ design へ戻る。失敗例として、一覧の画面に検索を足す作業で、受け入れ基準ごとの担当と手段の表を論点にし、利用者に「タスクリストの仮案見せられて合意するのが先取りしすぎ」と言われた件を添える
  - 見分け方を「定石のどれにも当たらない」にしたのは、tasklist を作る段で design へ戻す条件と同じ物差しにするためである。「確かめるために作る物を足す必要がある」で見分けると、担当を利用者へ変えれば済む確認を design で問う理由が言えない
- `tasklist-design.md`（論点3）:
  - 作成手順の中、「実装後feedbackと公開action」の後・「完了・取消条件」の前に、節「確認の担当と手段」を置く。中身は、`design.md` が定める確認（各段の確認、受け入れ基準）の担当と手段を tasklist を作る時に決めること、上の五つの定石に当てる手順、当たった確認を定石の task と DoD に書くこと、どれにも当たらない確認があれば tasklist の作成を止めて Step 3 へ戻り、その確認の確かめ方だけを決めて `design.md` の受け入れ基準のその項目の下に書き、合意を得てから戻ること、実行許可の画面を利用者が確かめる手段にしない決まりとその失敗例（論点4）、判断の問い、読み仮名の自動入力の具体例である
  - 自己レビューgateの「DoDの各項目に、それを担保するtaskがあるか」の後に、「`design.md`が定める確認の一つ一つに、担当と手段を書いたtaskがあるか」の一項を足す。design の側から辿り、定石に当たらない確認を design へ戻さずに tasklist の中で済ませていないかを見る
  - 担当と手段は task を書く時に書き込むものなので、書いた後に照らす自己レビューgateだけでなく、作成手順の節に置く。「実装後feedbackと公開action」は利用者の確認と公開の決まりの節であり、全ての確認の担当を決める手順を入れると範囲が広がるため、別の節にした。「ユーザーレビューとfeedback routing」は利用者の review の後の戻り道で、作る途中で見つけた確認の戻り道とはきっかけが違うため、そこには足さない
- `validate-plugin.mjs`: 消す文と移す文を検査している `requireText`（`taskDesignSkill` の「確認の担当と手段」の一行、`taskDesignTemplate` の記入例、実行許可の画面の一行）を、置き場と文面に追随させる。雛形の見出しの一覧から `## テスト方針` を外す。実行許可の画面の一行は、検査する file を `tasklist-design.md` に変える。新しい文（雛形の受け入れ基準の手引き二文、`tasklist-design.md` の節の見出し・手順3・自己レビューgateの一項）を `requireText` で検査する。消した一項と節が書き戻されないよう、`forbidText` を三つ足す（論点5）: task-design の `SKILL.md` の「`- **確認の担当と手段**: designが定める確認`」、雛形の「`## テスト方針`」、雛形の記入例の「`誰が（assistantか利用者か）どの手段で検証するか`」。消した決まりが戻らないよう `forbidText` で禁じる形は、検査 script の中で 100 か所余り使われている

**配置・形式:**

- 形式: 既存の Markdown の書き方に合わせる。`tasklist-design.md` の新しい節は、同じ file の他の節と同じく、手順、判断の問い、具体例の形を使う。雛形の comment は、受け入れ基準の既にある comment に続けて書く
- 正とする記述と重複の防止: 利用者が確かめる項目に入れてよいものの判定は、今までどおり `tasklist-design.md` の「実装後feedbackと公開action」が正本であり、他の file へ写さない

---

## 要件（Requirements）

### MUST（必達）

- Step 4（design を合意してよいかを判定する条件の一覧）に、design が定める確認の全部について担当と手段を書くことを求める項目が無い
- design の雛形に「テスト方針」の節が無く、受け入れ基準が、全ての基準について担当と手段を書くことを求めない
- tasklist を作る時に、各確認の担当と手段を tasklist の定石で決める手順が `tasklist-design.md` にある
- 定石で確かめられない確認が見つかった時に、その確認の確かめ方だけを design へ戻って決める道が `tasklist-design.md` にある
- design のうちに確かめ方を問うのは検証方法が明らかに迷う確認だけだと、design の段で読める
- 何を作るかを design で決め切る決まり（Step 4 の他の項目、2-2 のネガティブ定義等）を弱めない
- 実行環境の実行許可の画面を、利用者が確かめる手段にしない決まりを失わない
- 検査 script が、新しい文と移した文を検査し、通る
- 配布の version の宣言値 4 か所と検査の期待値 1 か所を 10.4.7 に揃える

### SHOULD（できれば）

なし

### MAY（あれば嬉しい）

なし

### 非目標

- tasklist の定石そのもの（UI 変更の確認、品質 check、利用者の確認に入れてよいもの、止まる task の原則）は変えない。今回変えるのは、確かめ方を決める時期と、決まらない時の戻り道である
- Step 4 の「作業の外へ残る変化の引き継ぎ」は変えない。後から更新・確認・復旧できることを受け入れ基準へ入れる決まりであり、何が成り立てばよいかの基準だからである
- 過去の作業の `design.md` に書かれた担当と手段の表は直さない。各作業の記録であり、その時点の決まりで書かれている

### 受け入れ基準

- 変更後の `SKILL.md`・`templates/design.md`・`tasklist-design.md` だけを読んだ assistant が、次の二つの作業で次のとおり判断できる
  - 一覧の画面に検索を足す作業: design では受け入れ基準の「何が成り立てばよいか」だけを書き、担当と手段を問わずに合意へ進む。tasklist を作る時に、定石から担当と手段を決める
  - form で名前を入れると読み仮名が自動で入ることを確かめる作業で、画面の検査環境が repository の context に無い: tasklist を作る時にその確認が定石で確かめられないと見つけ、その確認の確かめ方だけを design へ戻って決める
- 実行環境の実行許可の画面を、利用者が確かめる手段にしない決まりが、変更後の task-design の文書のどこかに残り、検査 script がそれを検査する
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed` を出す。他の三つの検証 command も通る

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| design で確かめ方を問わなくなり、確かめる手段が無いことに実装の段まで気づかない | tasklist を作る段で、各確認を定石に当てる手順と自己レビューの項目を置き、tasklist の合意の前に見つける |
| 「検証方法が明らかに迷う」の読みが広がり、また定石で決まる確かめ方を design で問い始める | 見分け方を「定石のどれにも当たらないと design の時点で分かっている」とし、受け入れ基準の comment に失敗例と一緒に書く |
| Step 4 の一項「確認の担当と手段」を消す時に、その中にある実行許可の画面の決まりも一緒に消える | 決まりを `tasklist-design.md` の節「確認の担当と手段」へ移し、検査 script の `requireText` の検査先を移した先に変える |
| 並行して動いている別の作業の task-design に、変更が届かない | 取り込みの後に plugin を update し、その session に reload が要ることを利用者に伝える（[取り込みと反映](../../../../plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md)） |

---

## テスト方針

- 検査: `node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`、`node --test scripts/verification/test-cloud-environment-recovery.mjs` を通す
- 足した・移した `requireText` のそれぞれについて、検査する文の途中へ一文字足すと `validate-plugin.mjs` が落ちることを確かめ、元に戻す
- 新しい判断基準（検証方法が明らかに迷うかの見分け方、定石で確かめられないかの判定）を、起点以外の具体 case 二つ以上（当てはまらないはずの case を一つ以上含む）に当て、意図した所へ落ちることを確かめる
- 編集した Markdown に `document-review`（更新時観点）を通す。編集の後に `skill-update-review` を通す

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/skills/task-design/task-design/SKILL.md` の Step 4「確認の担当と手段」: design が定める確認（各段の確認、受け入れ基準、テスト方針の項目）の全部について、誰が・どの手段で確かめるか、その手段が今の環境で使えるかを `design.md` のテスト方針に書けていなければ、design 合意へ進まない。2026-11-20 の作業（`.design-records/2026/202611/20261120-incorporate-escalated-improvements-from-runtime-upgrade/`、論点6）で足した。起点は、読み仮名の自動入力の確認を tasklist を作る段で確かめられないと気づき、design へ戻った件である。2026-11-22 の作業（`.design-records/2026/202611/20261122-handle-user-reviewed-commands-in-auto-mode/`、論点2）で、実行許可の画面を利用者が確かめる手段にしない決まりと、その失敗例がこの項目の中に足された。足した理由は、利用先の作業で誤ったのが design の時（design の作業の流れに「利用者は各 command を tool の実行の許可で確かめる」と書いた）だったためである
- `plugins/tumeda-dev/skills/task-design/task-design/templates/design.md` のテスト方針: 記入例は `{何を、どの観点で、誰が（assistantか利用者か）どの手段で検証するか。その手段が今の環境で使えるか}`。2026-11-20 の作業で、それまでの `{何を、どの観点で検証するか}` に担当・手段・使えるかを足した
- `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md`: tasklist の定石を持つ。各 phase の test 作成・変更（「test作成・変更」）、repository の context が返した全体の command による品質 check（「品質check」）、UI 変更の phase の screenshot 確認（「UI変更の追加要件」、`visual-inspector` を使う）、利用者の確認に入れてよいものと一度だけ置くこと（「実装後feedbackと公開action」）、利用者にしかできない操作（「利用者にしかできない操作」）、止まる task は二種類だけ（「止まるtaskの原則」）。確かめ方を決める工程として独立した節は無く、定石で確かめられない確認を design へ戻す道も書かれていない。「ユーザーレビューとfeedback routing」は、完成後の姿・要件・設計根拠等が変わる時に Step 3 へ戻ると定める
- `scripts/verification/validate-plugin.mjs`: 「確認の担当と手段」の一行（`taskDesignSkill`）、テスト方針の記入例（`taskDesignTemplate`）、実行許可の画面の一行（`task-design/SKILL.md`）を `requireText` で検査している
- 2026-11-22 の作業（`.design-records/2026/202611/20261122-reorganize-shared-skill-references/`）の置き場の原則: 実行許可の画面の決まりは、変える担当が task-design だけなので、task-design の中に残す（docs へ出さない）
- 利用者の確認の環境: repository の context（`.agents/skills/tumeda-dev-plugin-context.md`）の `## task-design` の `### UI確認環境` が、利用者の動作確認に使う環境と載せ方を宣言する

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/task-design/SKILL.md` | Step 4 の一覧から一項「確認の担当と手段」を消した（論点1・論点2）。利用者の原文「ok」（2026-12-22、chat） | `validate-plugin.mjs` が `plugin validation passed`。消した一項の見出しの文を書き戻すと `forbidText` で落ちることを確かめた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/skills/task-design/task-design/templates/design.md` | 「テスト方針」の節を消し、冒頭の comment の二か所を直し、受け入れ基準の comment に三文を足した（論点2）。`document-review` で、「定石」が指すものを手引きの文の中で読めるよう、例（変更した挙動の test、画面の撮影、利用者の確認等）を添えた | 同上。足した二文は、文の途中へ一文字足すと `requireText` で落ちる。`## テスト方針` と旧い記入例は、書き戻すと `forbidText` で落ちる | 同上 |
| `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md` | 作成手順に節「確認の担当と手段」を足し、実行許可の画面の決まりと失敗例を Step 4 から移した。自己レビューgateに一項を足した（論点3・論点4） | 同上。節の見出し、手順3、自己レビューgateの一項、実行許可の画面の一行は、文の途中へ一文字足すと `requireText` で落ちる | 同上 |
| `scripts/verification/validate-plugin.mjs` | 雛形の見出しの一覧から `## テスト方針` を外し、消す文の `requireText` を外した。新しい文の `requireText` を五つ、`forbidText` を三つ足し、実行許可の画面の一行の検査先を `tasklist-design.md` に変えた（論点5） | 足した・移した検査の九つ全てで、文を崩す・書き戻すと落ち、戻すと `plugin validation passed` になることを確かめた | 同上 |
| version の宣言値 4 か所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json` の二か所）と検査の期待値 1 か所（`validate-plugin.mjs` の `expectedRelease`） | 10.4.6 から 10.4.7 に上げた | `validate-plugin.mjs` が `plugin validation passed`。`test-task-design-handoff.mjs` が `task-design handoff tests passed`。`inspect-discussion.test.mjs` が 27 pass・1 skip・0 fail（skip は手元に分割記録の実物が無い時の既定の skip）。`test-cloud-environment-recovery.mjs` が 20 pass・0 fail | 同上 |

全体の確かめ:

- 編集した三つの Markdown に `document-review`（更新時観点）を当てた。直したのは上の一か所（雛形の「定石」）である
- 編集の後の `skill-update-review` は候補なし（`skill-update-review.md`）
- 新しい判断基準（design の時点で確かめ方を書くのは、定石のどれにも当たらないと分かっている基準だけ）は、起点以外の case（利用者の受信箱に email が届く: 当たらない。外部 service の代わりの偽の server が要る: 当たる）に当て、意図した所へ落ちた（`task-design-discussion.md` の論点2・論点3 の検討記録）
- 受け入れ基準の二つの作業を、変更後の文書に当てた。一覧の画面に検索を足す作業では、雛形の受け入れ基準の手引きが担当と手段を書かせず、`tasklist-design.md` の節の手順1・2 で定石から決まる。読み仮名の自動入力の作業では、画面の撮影の定石に当たらない（画面の検査環境が無い）ため、手順3 で Step 3 へ戻り、その確認の確かめ方だけを決める

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
