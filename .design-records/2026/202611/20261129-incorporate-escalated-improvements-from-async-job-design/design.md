# Design: 利用先の作業から引き渡された 22 件の改善提案を取り込む

## 元の依頼内容

利用先 repository の一つの作業（Rails の app で、人物を一人ずつ登録する API と、時間のかかる計算を後で行う job の基盤を、AWS の Lambda と SQS で設計した作業）で、`escalate-plugin-skill-fix` の保留メモに控えた 22 件の改善提案である。その作業の tasklist の実行を始める前に、利用者が次のように指示した。

> タスクリスト遂行の前にエスカレ全部解消しておきたい

assistant が「保留中の 22 件をまとめて一つの設計の記録・一つの PR で plugin の repository へ渡す。渡す前に各メモを今の plugin と照らす。終わったら PR を記録として作り、手元で main へ取り込み、plugin を更新し、`/reload-plugins` を頼む」と示し、利用者は「ok」と答えた。

22 件の提案・具体例・根拠・合意の範囲と利用者の原文は、利用先 repository 固有の情報を除いて [引き渡し入力](./handoff-input.md) に置いた。この design では、各件を引き渡し入力の番号（提案 1〜22）で指す。

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書の path） |
| --- | --- |
| 「解消」は、plugin 側で直して main へ取り込み、利用者の環境の plugin を更新し、session へ反映するまでを指す | 「タスクリスト遂行の前にエスカレ全部解消しておきたい」と、assistant がこの意味を前提に書いた計画への「ok」（2026-11-29、chat） |
| 22 件を一つの設計の記録・一つの PR で取り込む | 同じ計画（「22 件を一つの記録にまとめる」を名指しで問うた）への「ok」 |
| 各件の採否・置き場・文面は利用者と一件ずつ決める。置き場が規範から一つに決まる件は、置き場と文面を一緒に示す | design の骨格への「ok」（2026-11-29）と、進め方の問いへの「b」（2026-11-30、chat） |

---

## TL;DR

利用先の一つの設計作業（約 80 の論点）で、assistant は、推す根拠が当たっているかを確かめない、合意していない前提の上に論点を積む、考え尽くす前に別の作業へ切り出す、記録を読み直さずに締めくくる、といった誤りを繰り返し、利用者が何度も正した。正した内容は 22 件の改善提案に控えたが、plugin に入らなければ、次の作業でも同じ誤りを繰り返す。利用者は、その作業の残り（tasklist の実行）を、直った skill で進めたい。

この作業では、22 件の一件ずつについて、取り込むか、どの skill・docs のどこへどう書くかを利用者と決め、plugin へ反映して一つの release にする。終了時には、採った件が plugin の該当する skill・docs に入り、validator が通り、配布 version が上がり、利用者の環境の plugin が新しい版になっている。

---

## 完成後の姿

引き渡された 22 件と、この作業の中で利用者が足した 1 件（言い換えを原文と並べる。提案45）を、変更先の群でまとめる。各行は、決まった変更先と決定の要点である。足した文面そのものは、変更先の file と、議論の記録の各論点の決定が持つ。

### 思考の作法（`docs/think_standards/`）

推す・残す・決める・切り出す前に、何を確かめるか。

| 提案 | 要旨 | 変更先 | 決定の要点 |
| --- | --- | --- | --- |
| 10 | 前提が変わった時の既決の論点の棚卸しで、決定が要った理由が残るかを見る | `docs/think_standards/questioning_existing.md` の補助の節 | 決定・反映済み: 既決の決定は、言葉が成り立つかではなく、要った理由が新しい前提でも残るかで棚卸しする。この場面の主軸（必然性だけを残す）の補助として置く |
| 11 | 利用者の案を退ける前に、欠けを埋めた一番強い形を作って比べる | `docs/think_standards/making_and_choosing_options.md` の補助の節 | 決定・反映済み: 欠けを理由に退ける前に、欠けを埋めた形と比べ、推す案が上位互換でなければそう示す |
| 15 | 別の app の慣習を根拠にする時は、その慣習を選んだ理由が今の問いに当たるかを確かめる | `docs/think_standards/making_and_choosing_options.md` の「提案を出す前に確かめる」と末尾の問い | 決定・反映済み: 「導出元」の失敗の形として、既にある節に行動・起きること（GraphQL の例）・問いを足した。補助の節は増やさない |
| 18 | 範囲の外に及ぶ判断を、考え尽くす前に別の作業へ切り出さない | `docs/development_standards/development_flow/work_scope.md` の「一段目: 目的の内か外か」 | 決定・反映済み: 判断が他の repository や account にも効くことを目的の外と読み、考えることごと切り出す失敗の形を足した。一段目は結論で今の作業が変わるかで判定し、外にも効く判断も考え尽くす。作業の置き場は二段目で決める |
| 19 | 技術の選択を、後続に強いる依存まで辿ってから決める | 本体: `docs/think_standards/making_and_choosing_options.md` の補助の節。案内: `docs/development_standards/infrastructure/cost_judgment.md` の手順の 2 | 決定・反映済み: 技術の選択は、後続に強いる依存（resource、経路、料金、他の選択の制約）まで辿って全体で比べる。`cost_judgment.md` は、手段の額に後続の resource の額も含めると書いて案内する |
| 20 | 前提の上に立てた問いへの答えを、前提への合意と扱わない | `task-design/SKILL.md` の Step 2 と 3-1、`task-design/templates/design.md` の「前提と根拠」 | 決定・反映済み: 骨格を示す時に、骨格が立つ前提を根拠（前提そのものを述べた原文、または文書の path）と並べて design.md に書く。根拠が依頼の語の言い直しや前提の上の問いへの答えだけなら、前提そのものを問う。`receiving_feedback.md` に読み違えの形を足す案は、誤りが生まれる場面で読まれず防げないため採らない |
| 45 | 利用者の言葉を言い換えて判断に使う時は、原文と並べる（この作業で利用者が足した提案） | `docs/think_standards/receiving_feedback.md` の補助の節 | 決定・反映済み: 言い換えを根拠にする時は原文と並べて変わった点を書き、利用者しか持たない情報に関わる違いだけを問う。それ以外は自分で決め、並べた形を記録に残す |

### 議論の進め方と、利用者へ示す文（`facilitate-discussion`、`task-design`）

| 提案 | 要旨 | 変更先 | 決定の要点 |
| --- | --- | --- | --- |
| 1 | 議論の提案・design.md・chat の文へ、指示対象の明示の標準を当てる | `task-design/SKILL.md` §1 | 決定・反映済み: 利用者へ向けて書く文（成果物と chat）に標準を当てる一文へ、`referent_explicitness.md` を `everyday_wording.md` と並べて足した。議論の記録も task-design の成果物として及ぶ。facilitate-discussion へは足さない |
| 7 | 次の論点を、前の決定の「決めないこと」からではなく、残る未決の問いの上位から選び直す | `docs/think_standards/advancing_discussion.md` の主軸の節 | 決定・反映済み: 前の決定の「決めていないこと」をそのまま次の問いにする読み違えの形、標準出力の例、判断の問いを足した |
| 14 | 子 phase の決定を提案する前に、上位roadmap制約と照らす | `task-design/SKILL.md` §4「`facilitate-discussion`へ渡す設計context」の一覧 | 決定・反映済み: 子 roadmap phase の上位roadmap制約（親 design の MUST、親 phase の目的・scope・scope外・DoD、親へ戻る条件）を、提案を作る時の材料として渡す。食い違う時は提案の中で示し、親を直すか提案を変えるかを問う。失敗の形と判断の問いを添える |
| 16 | design.md の完成の確認の grep と、discussion への参照を認める決まりの食い違いを解く | `task-design/SKILL.md` Step 4 の「design.md 完成設計書チェック」 | 決定・反映済み: Stage 1 で議論の記録への参照を当たりから除き、Stage 2 で参照だけで理由を省いていないかを見る |
| 21 | 提案は、何が問題かの具体から書き、解き方の仕組みはその後に置く | `docs/think_standards/making_and_choosing_options.md` の補助の節 | 決定・反映済み: 提案は、何が起きるか（どの順で何をすると、どこで何が失敗するか）を具体で書いてから、それを解く仕組みを書く |

### 締めくくりの確認（`task-design/wrap-up.md`、`facilitate-discussion`）

| 提案 | 要旨 | 変更先 | 決定の要点 |
| --- | --- | --- | --- |
| 22 | 再発防止の確認を、記録から利用者の訂正を抜き出して行い、扱った先を表に残す | `task-design/wrap-up.md` の「締めくくりの確認」、`prepare-design-record/SKILL.md` の「記録に入るもの」、`facilitate-discussion/SKILL.md` の「認識齟齬を原因ownerへ戻す」 | 決定・反映済み: 締めくくりの前に、議論の記録の応答欄から利用者の訂正をすべて抜き出し、扱った先の表を `wrap-up-review.md` に残す（表の無い締めくくりは完了にしない）。doc-enricher へは表を渡す。訂正の原因 owner が plugin の skill・docs なら、訂正の時点で `escalate-plugin-skill-fix` へ渡す |

### code の設計の標準（`docs/development_standards/`）

| 提案 | 要旨 | 変更先 | 決定の要点 |
| --- | --- | --- | --- |
| 2 | 使う側に合わせて、提供する側の形や作る時期を決めない | 本体: `task-design/templates/outcome-sections/caller-contracts.md` の判断基準と NG。案内: `docs/development_standards/development_flow/work_scope.md` の二段目 | 決定・反映済み: 呼び出し方は提供する側の責務と業務の決まりで決め、特定の呼び出し元のためだけの形は BFF 等の層を置く。提供する側だけで作れる呼び出し方は、呼び出し元の作りを待たせない。`work_scope.md` に、提供する側を使う側の作業へ回す失敗の形を置いて案内する。新しい群と file（`component_design/`）は、話題が一つのうちは作らない（早すぎる最適化）。話題が増えて固まった時に切り出す |
| 4 | 新しい code の置き場を、その code 自身の責務で決める | ドメイン駆動設計を採用する repository: `domain_driven_design/core.md` の「新しい code の置き場を決める」。採用しない repository も含めて: `task-design/templates/outcome-sections/code-structure.md` の判断基準 | 決定・反映済み: 置き場は、その code 自身が決めること・書き換える data で決め、呼ぶ先の働きで決めない。同じ責務の既存の実装を最初の候補にする。`code-structure.md` には問いと `core.md` への案内だけを置き、本文を写さない |
| 5 | ドメイン駆動設計を採用する repository の基本 | `docs/development_standards/domain_driven_design/core.md`（新規）、`skills/tumeda-dev-plugin-context.md` の `## task-design` の `### ドメイン駆動設計の採用`、`development_standards/README.md` の一覧 | 決定・反映済み: 当てるのは context の宣言がある repository だけで、宣言は層の対応の文書を指す。採用していると言える三つの状態（業務の領域ごとの module、オニオンアーキテクチャの依存の向き、業務の決まりが object の振る舞い）を守り、恩恵を受けられるのに外さない。正統な DDD に則っているか・軽量DDD かは論点にしない（外れてもよい。議論が長くなるのに出来を変えないため）。層ごとに置くもの、新しい code の置き場の決め方（その code 自身の責務で決める）、module の構成を設計で合意すること、何のためか、層で書いた失敗を持つ。当てる条件をアーキテクチャ文書から読み取る案は、判定がぶれるため採らない |
| 6 | 命名で、違いを類義語への置き換えで示したつもりになる失敗の形 | `docs/development_standards/naming/core.md` の「表現が同じでも、名前空間が違えば別の意味を持つ」 | 決定・反映済み: 類義語へ置き換えて違いを示したことにする失敗の形、判断の問い、✗/○ の例を足した。差別化要素は、隣に同じ語の名前がある時だけ名前に足す |

### 基盤の標準と、インフラの構成の section（`docs/development_standards/infrastructure/`、`templates/outcome-sections/infrastructure.md`）

| 提案 | 要旨 | 変更先 | 決定の要点 |
| --- | --- | --- | --- |
| 9 | 非同期の繋がりの終わりを、呼んだ側がどう知るかを書けるようにする | `task-design/templates/outcome-sections/infrastructure.md` の繋がりの表、記述の MUST、判断基準 | 決定・反映済み: 繋がりの表に列「終わりと結果を知る手段」を足し、非同期の繋がりでは報告・記録・見に行く場所を書く。定常的に見る結果は app の data に置く（`log_role.md`）。同期か非同期かは、待っている結果がいつ・どこで分かるかで見る |
| 12 | 定常的に見る状態を log に置かず、app の data に置く | `docs/development_standards/infrastructure/log_role.md`（新規。ログの役割）、`log_retention.md` の冒頭の案内、`development_standards/README.md` の一覧 | 決定・反映済み: ログは障害を調べる時の最終手段で、利用者が定常的に見る状態は app の data に持ち、画面か API で見せる。非同期の終わりは `infrastructure.md` の繋がりの表に書くと案内する |
| 13 | 重い container image の build を、各 repository の CI へ任せる規約 | 本体: `docs/development_standards/infrastructure/image_build.md`（新規）。案内: `task-design/SKILL.md` の「技術検証実装の配置・運用」、`development_standards/README.md` の一覧 | 決定・反映済み: 重い build（土台の image が無く依存の install を一から行う）は CI で build して置き場へ push し、使う側は取得する。使い捨ての image でも同じ。手元に土台がある小さな作り直しは手元で行う。仕組み（CI の service、権限、置き場）は各 repository が持ち、標準はいつ作り・いつ使うかだけを持つ。技術検証では push の前に合意を取り、終わったら片付け、push の権限を名前で絞る |
| 17 | Terraform の module の分け方と、作る順に制約がある resource を足す時の作法 | `docs/development_standards/infrastructure/terraform/modules.md`（新規）、`development_standards/README.md` の一覧 | 決定・反映済み: module は意味のある単位でまとめ（最初も最後も無い。application の module と同じ考え方）、作る順に制約がある resource は、module の切り替えや順のための分割ではなく、PR と apply の順で入れる |

### 単独の skill の手順（`share-work-in-progress`、`prepare-design-record` 等）

| 提案 | 要旨 | 変更先 | 決定の要点 |
| --- | --- | --- | --- |
| 3 | 引き継ぎの作業用 directory を git の管理外にする導線（一部は既にある） | `prepare-design-record/SKILL.md` の手順の 6 と「.gitignoreの見本」 | 決定・反映済み: `.design-records/.gitignore` が見本の行を持っていない時、足す行を示して提案し、承認されたら足す。承認されなければ、引き継ぎで止まることがあると伝えて進む |
| 8 | 作業中の共有でも、commit を意味の単位で作る | `skills/share-work-in-progress/SKILL.md` | 決定・反映済み: 一つの WIP の commit をやめた。未 commit の変更は `plan-commits` で意味の単位に計画し、依頼者の ok の後に計画どおりに commit してから push・PR へ進む。ok が無ければ commit せずに停止し、feedback があれば計画し直して示す。「起動gate」は、共有の commit も同じ branch の PR の履歴として読まれるため意味の単位で作る、と書き、依頼文の「WIP」を一つの WIP の commit と読む失敗の形を置く。既にある commit を書き換えない決まり（`plan-commits`）は変えない。2026-10-31 の作業で決めた「意味の単位になっているとは限らない」は置き換えた（当時の利用者の考えは既にある commit の書き換えについてで、食い違わない）。共有の往復が一回増えることを受け入れる |

---

## 要件（Requirements）

### MUST（必達）

- 22 件の一件ずつ（と、この作業の中で利用者が足した件）について、採る・形を変えて採る・採らないのどれかを、利用者と合意する。採らない件は、採らない理由をこの design に残す。
- 採った件は、合意した変更先と文面で plugin の skill・docs へ入れる。
- 採った件の変更ごとに、`scripts/verification/validate-plugin.mjs` へ assertion を足し、三つの検証 command が通る。
- plugin へ書く文に、利用先 repository 固有の情報を入れない（`maintenance-plugin-context/maintenance_policies/migration.md`）。
- 配布 version を、全件の変更に見合う区分で一度だけ上げる（宣言値 4 箇所と `expectedRelease`）。
- PR を記録として作り、手元で main へ `--no-ff` で取り込み、利用者の環境の plugin を更新する（`escalate-plugin-skill-fix/integrate-plugin-changes.md`）。

### SHOULD（できれば）

- 同じ文書へ複数の件が入る時は、件ごとに見出しを増やすのではなく、既存の構成の中で読める形にする。

### MAY（あれば嬉しい）

- なし

### 非目標

- 利用先の作業の残り（tasklist の実行）。利用先の作業が、この作業の release の後に、新しい版の skill で進める。
- 利用先の作業限定の暫定指示（提案 8 と同じ動き）を終わらせる記録。終わらせるかは、利用先の作業が新しい版を確かめて決める。
- 22 件の外の改善。この作業の中で新しい改善提案が出たら、`escalate-plugin-skill-fix` の通常の流れで扱う。

### 受け入れ基準

- 22 件のそれぞれに、この design の「完成後の姿」で、決まった変更先と文面の要点、または採らない理由がある。
- `node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` が通る。
- 利用先固有の名前（repository 名、利用先の class 名、利用先の設計の記録の名前）を、この作業で変えた file に grep して、当たりが 0 件である。
- 利用者の環境の plugin の install されている commit が、取り込んだ後の main の先端と一致する。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 論点が 22 件あり、往復が増えて利用先の作業の再開が遅れる | 軽い件はまとめて一往復で示す（`facilitate-discussion/round-trip.md`）。採否が独立した件を一つの提案に詰めない |
| 同じ文書（`making_and_choosing_options.md` 等）へ複数の件が入り、文書が膨らむ・似た規則が並ぶ | 同じ文書へ入る件は、足す先を決める時に、既存の文と互いの境界を照らす。境界は引き渡し入力の「提案の間の関係」から始める |
| `development_standards` の「配下をすべて読む」契約の分量を超える（今は 21 file・約 98KB） | 提案 5 で新しい file を足すかを決める時に、`development_standards/README.md` の維持規律で読み切れるかを確かめる |
| 過去の決定と逆の変更を、過去の決定を知らずに入れる | 同じ主題の過去の決定を、論点の検討記録で示す。例: 提案 8 は、2026-10-31 の作業（`20261031-adopt-escalated-commit-practice-improvements`）の論点6 で決めた `share-work-in-progress` の文と食い違う |
| 汎用 skill の内部指示を増やす・移す変更を、構造の確認なしに入れる | 汎用 skill の内部指示を増やす・移す・分ける決定の前に `skill-update-review` を当てる |

---

## テスト方針

| 確認 | 担当 | 手段 | 今の環境で使えるか |
| --- | --- | --- | --- |
| 採った件の文面が、合意した文面と一致する | assistant | 変更の後の diff を、議論の記録の決定と照らす | 使える |
| skill・docs の契約の文が残り、撤去した文が戻っていない | assistant | `node scripts/verification/validate-plugin.mjs`（足した assertion を含む） | 使える（repository の context の「全体 test command」） |
| task-design の引き継ぎと議論の読取 helper が壊れていない | assistant | `node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` | 使える |
| 変えた docs・skill が書き方の観点を満たす | assistant | `document-review`（更新時観点。新しい file は作成時観点も） | 使える |
| 汎用 skill の内部指示を増やす・移す変更が、工程を抱え込んでいない | assistant | `skill-update-review`（決定の前と編集の後） | 使える |
| 利用先固有の情報が入っていない | assistant | 変えた file への grep | 使える |
| 文面が、利用者の意図した意味で読める | 利用者 | 論点ごとに、提案の文面を読んで合意する | 使える（議論の記録と chat） |
| 新しい版の skill が、利用者の session で効く | 利用者 | plugin の更新の後に `/reload-plugins` を打つ | 使える（agent からは実行できないため、利用者が行う） |

---

## （付録）前提とする既存仕様

- 引き渡し入力: [handoff-input.md](./handoff-input.md)。22 件の四点と、提案の間の関係（assistant の読み）。
- plugin の版: 2026-11-29 に main（10.0.2）と各件を照らした。提案 3 だけは一部が既にある（`prepare-design-record/.gitignore.sample` が `*/*/*/task-design-catch-up/` を含み、`prepare-design-record/SKILL.md` の「.gitignoreの見本」が、利用先がこれを `.design-records/.gitignore` へ複製して使うと書く）。
- `task-design/SKILL.md` §1: design.md と chat の文へ当てる標準として `everyday_wording.md` だけを指す。`referent_explicitness.md` は指していない（提案 1）。
- `task-design/SKILL.md` Step 4: 「design.md 完成設計書チェック」の Stage 1 は `grep -n "TBD\|論点\|案 [a-c]\|採用理由\|（決定）"` の当たり 0 件を求める。同じ Step は、最終設計の理解に必要な代替案と棄却理由を design.md に残し、discussion への link だけで理由を省かないと書く（提案 16）。
- `task-design/wrap-up.md` の「2. discussionを元に再発防止先をreviewする」: 各 discussion について三問（根本原因、code で分かるか、どこに書くか）を順番に扱う。記録から訂正を抜き出す手順と、行った証拠は持たない（提案 22）。
- `share-work-in-progress/SKILL.md` の「実行workflow」3: 未 commit の変更を untracked を含めて一つの commit にし、message を `WIP: share work in progress` にする。「起動gate」の二段落目は、2026-10-31 の作業の論点6 の決定で「このskillが作るcommitは、作業中の内容を見せるためのcommitであり、意味の単位になっているとは限らない。後から整理するかは利用者が決める。既にあるcommitの扱いは`plan-commits`に従う。」になった。この時、利用者は WIP の commit を作り直さない理由を「コミット単位は、歴史を理解する単位として厳密にするけど、強硬派のように、コミットを書き換えてでも間違った歴史にしない強制力をするほどじゃ無い」「うまい単位にならない可能性もある」と述べた（提案 8）。
- `plan-commits/SKILL.md`: 「commitの単位は、歴史を理解する単位として、これから作るcommitで厳密に守る。一方、既にあるcommitを、履歴の単位を整えるためだけに書き換えない」（2026-10-31 の作業の論点5 の決定）。
- `task-design/templates/outcome-sections/infrastructure.md`: 繋がりの表の列は「呼ぶ側 → 呼ばれる側」「経路（ローカル）」「経路（本番）」「同期／非同期」「呼んだ側がその場で受け取るもの」「結果が見えるまで」。終わりを呼んだ側がどう知るかの列は無い（提案 9）。
- `docs/development_standards/naming/core.md`: 「表現が同じでも、名前空間が違えば別の意味を持つ」（意味が違えば別の名前にする）と「何をもって宣言的とするか」（優先順位 3・4 で input・処理を名前に入れる）を持つ。類義語への置き換えの失敗の形は無い（提案 6）。
- `docs/development_standards/development_flow/work_scope.md`: 作業中の判断・不備を、目的の内外（一段目）と、目的の外の不備を拾うか切り出すか（二段目）で判定する。作業を切り出すことと考えることを切り出すことの区別は無い（提案 18）。
- `docs/development_standards/infrastructure/`: log_retention・change_verification・database_separation・reference_implementation・review_environment・cost_judgment・decommissioning の 7 file。何を log でなく data に持つか（提案 12）、image の build の置き場（提案 13）、Terraform の module の分け方（提案 17）は持たない。
- `docs/development_standards/README.md` の維持規律: 「配下をすべて読む」契約が成り立つかを、file を増やす時に確かめる。今は 21 file で、`wc -c` で約 98KB（README の記載は約 94KB）。

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/skills/share-work-in-progress/SKILL.md` | 提案8: 一つの WIP の commit をやめ、`plan-commits` で計画して依頼者の ok の後に commit する（「目的と成果」「起動gate」「実行workflow」の 3「失敗の扱い」） | `document-review`（更新時観点）で一箇所を直して通過。`skill-update-review`（編集後）は候補なし | [単独の skill の手順](#単独の-skill-の手順share-work-in-progressprepare-design-record-等) |
| `scripts/verification/validate-plugin.mjs` | 提案8: 新しい文の `requireText` と、一つの WIP の commit の文を禁じる `forbidText` へ差し替えた | `node scripts/verification/validate-plugin.mjs` が `plugin validation passed` | [単独の skill の手順](#単独の-skill-の手順share-work-in-progressprepare-design-record-等) |
| `plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md` | 提案5: 新規。構成は「完成後の姿」の提案5 の行のとおり | `document-review`（作成時観点・更新時観点）で指摘なし。8,596 byte | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md` | 提案5: `## task-design` に `### ドメイン駆動設計の採用` を足した（この repository は「なし」） | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 提案5: 「収録している標準」に `domain_driven_design/` を足した | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `scripts/verification/validate-plugin.mjs` | 提案5: 新しい file の存在、当てる条件、正統への準拠を論点にしない見出し、置き場の決め方、失敗を層で書く理由、template の節、README の項目の assertion を足した | `plugin validation passed`。期待値を変えると `plugin validation failed` になることを確かめた | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/image_build.md` | 提案13: 新規。構成は「完成後の姿」の提案13 の行のとおり | `document-review`（作成時観点・更新時観点）で指摘なし。2,599 byte | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案13: 「技術検証実装の配置・運用」の「実行環境」の次に `image_build.md` への一行を足した | `document-review`（更新時観点）で指摘なし。`skill-update-review` は task-design への変更を全部終えた後に当てる | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 提案13: infrastructure の一覧に `image_build.md` を足した | `document-review`（更新時観点）で指摘なし | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `scripts/verification/validate-plugin.mjs` | 提案13: 新しい file、各節の要の文、task-design の一行、README の項目の assertion を足した | `plugin validation passed`、`task-design handoff tests passed` | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案14: §4 の一覧に上位roadmap制約の一行と、失敗の形、判断の問いを足した | `document-review`（更新時観点）で指摘なし。`skill-update-review` は task-design への変更を全部終えた後に当てる | [議論の進め方と、利用者へ示す文](#議論の進め方と利用者へ示す文facilitate-discussiontask-design) |
| `plugins/tumeda-dev/docs/development_standards/development_flow/work_scope.md` | 提案18: 一段目に二つ目の失敗の形を足した | `document-review`（更新時観点）で指摘なし | [思考の作法](#思考の作法docsthink_standards) |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/code-structure.md` | 提案4: 判断基準に、置き場をその code 自身の責務で決める問いと、`core.md` への案内を足した | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `scripts/verification/validate-plugin.mjs` | 提案4・14・18: 足した文の assertion を足した | `plugin validation passed`、`task-design handoff tests passed` | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案1: §1 の利用者へ向けて書く文の一文に `referent_explicitness.md` を足した。提案16: Step 4 の Stage 1 と Stage 2 を直した | `document-review`（更新時観点）で指摘なし。`skill-update-review` は task-design への変更を全部終えた後に当てる | [議論の進め方と、利用者へ示す文](#議論の進め方と利用者へ示す文facilitate-discussiontask-design) |
| `plugins/tumeda-dev/docs/development_standards/naming/core.md` | 提案6: 類義語への置き換えの失敗の形、判断の問い、✗/○ の例、差別化要素を足す条件 | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/infrastructure.md` | 提案9: 繋がりの表の列「終わりと結果を知る手段」、記述の MUST、判断基準 | `document-review`（更新時観点）で指摘なし | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/docs/think_standards/questioning_existing.md` | 提案10: 「補助: 前提が変わった時の既決の決定は、要った理由で棚卸しする」 | `document-review`（更新時観点）で指摘なし | [思考の作法](#思考の作法docsthink_standards) |
| `scripts/verification/validate-plugin.mjs` | 提案1・6・9・10・16: 足した文の assertion を足した | `plugin validation passed`、`task-design handoff tests passed` | [議論の進め方と、利用者へ示す文](#議論の進め方と利用者へ示す文facilitate-discussiontask-design) |
| `plugins/tumeda-dev/docs/think_standards/advancing_discussion.md` | 提案7: 主軸の節に読み違えの形と判断の問い | `document-review`（更新時観点）で指摘なし | [思考の作法](#思考の作法docsthink_standards) |
| `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` | 提案15: 「提案を出す前に確かめる」と末尾の問いに、慣習を根拠に推す失敗の形 | `document-review`（更新時観点）で指摘なし | [思考の作法](#思考の作法docsthink_standards) |
| `scripts/verification/validate-plugin.mjs` | 提案7・15: 足した文の assertion | `plugin validation passed` | [思考の作法](#思考の作法docsthink_standards) |
| `plugins/tumeda-dev/skills/prepare-design-record/SKILL.md` | 提案3: 手順の 6（`.gitignore` の不足を提案する段）と「.gitignoreの見本」の一文 | `document-review`（更新時観点）で指摘なし | [単独の skill の手順](#単独の-skill-の手順share-work-in-progressprepare-design-record-等) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/log_role.md` | 提案12: 新規 | `document-review`（作成時観点・更新時観点）で指摘なし | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/log_retention.md` | 提案12: 冒頭に `log_role.md` への案内 | `document-review`（更新時観点）で指摘なし | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/modules.md` | 提案17: 新規 | `document-review`（作成時観点・更新時観点）で指摘なし | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` | 提案11・19・21: 補助の節を三つ | `document-review`（更新時観点）で指摘なし | [思考の作法](#思考の作法docsthink_standards) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md` | 提案19: 手順の 2 に、後続の resource の額と補助への案内 | `document-review`（更新時観点）で指摘なし | [思考の作法](#思考の作法docsthink_standards) |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 提案12・17: infrastructure の一覧に `log_role.md` と `terraform/modules.md` | `document-review`（更新時観点）で指摘なし | [基盤の標準と、インフラの構成の section](#基盤の標準とインフラの構成の-sectiondocsdevelopment_standardsinfrastructuretemplatesoutcome-sectionsinfrastructuremd) |
| `scripts/verification/validate-plugin.mjs` | 提案3・11・12・17・19・21: 足した文と新しい file の assertion | `plugin validation passed`、`task-design handoff tests passed` | [思考の作法](#思考の作法docsthink_standards) |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/caller-contracts.md` | 提案2: 判断基準に二つ、NG に一つ | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/docs/development_standards/development_flow/work_scope.md` | 提案2: 二段目に失敗の形と `caller-contracts.md` への案内 | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/docs/development_standards/domain_driven_design/core.md` | 提案2: 「依存の向き」の案内先を `caller-contracts.md` に直した | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 維持規律の file 数と分量を「25 file・約 118KB」に直した（`wc -c` の実測） | `document-review`（更新時観点）で指摘なし | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 論点2 の origin review（`doc-enricher`）の提案: 「### 新しい file と群を作る前に」を足し、「既存の群に当たらなければ新設する」を案内に直した（利用者の補足を入れた） | `document-review`（更新時観点）で指摘なし。`plugin validation passed` | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/skills/task-design/wrap-up.md` | 提案22: 「見直しの材料を、議論の記録から抜き出す」の節、手順1 の渡すもの、手順2 の冒頭 | `document-review`（更新時観点）で指摘なし。`skill-update-review` は task-design への変更を全部終えた後に当てる | [締めくくりの確認](#締めくくりの確認task-designwrap-upmdfacilitate-discussion) |
| `plugins/tumeda-dev/skills/prepare-design-record/SKILL.md` | 提案22: 「記録に入るもの」に `wrap-up-review.md` | `document-review`（更新時観点）で指摘なし | [締めくくりの確認](#締めくくりの確認task-designwrap-upmdfacilitate-discussion) |
| `plugins/tumeda-dev/skills/facilitate-discussion/SKILL.md` | 提案22: 原因 owner が plugin の skill・docs なら `escalate-plugin-skill-fix` へ渡す一文 | `document-review`（更新時観点）で指摘なし | [締めくくりの確認](#締めくくりの確認task-designwrap-upmdfacilitate-discussion) |
| `scripts/verification/validate-plugin.mjs` | 提案22: 足した文の assertion | `plugin validation passed`、`task-design handoff tests passed`、`inspect-discussion.test.mjs` 27 pass・1 skip | [締めくくりの確認](#締めくくりの確認task-designwrap-upmdfacilitate-discussion) |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案20: Step 2 に前提を根拠と並べる段・失敗の形・判断の問い、3-1 の違反シグナルに読み違えの形 | `document-review`（更新時観点）で指摘なし。`skill-update-review` は task-design への変更を全部終えた後に当てる | [議論の進め方と、利用者へ示す文](#議論の進め方と利用者へ示す文facilitate-discussiontask-design) |
| `plugins/tumeda-dev/skills/task-design/templates/design.md` | 提案20: 「元の依頼内容」の次に「前提と根拠」の節 | `document-review`（更新時観点）で指摘なし。`test-task-design-handoff.mjs` 通過 | [議論の進め方と、利用者へ示す文](#議論の進め方と利用者へ示す文facilitate-discussiontask-design) |
| `scripts/verification/validate-plugin.mjs` | 提案20: 足した文と節の assertion | `plugin validation passed`、`task-design handoff tests passed` | [議論の進め方と、利用者へ示す文](#議論の進め方と利用者へ示す文facilitate-discussiontask-design) |
| `plugins/tumeda-dev/docs/think_standards/receiving_feedback.md` | 論点45: 補助「利用者の言葉を言い換えて使う時は、原文と並べる」 | `document-review`（更新時観点）で指摘なし。`plugin validation passed` | [思考の作法](#思考の作法docsthink_standards) |
| `scripts/verification/validate-plugin.mjs` | 提案2: 足した文の assertion、`core.md` が `component_design/` を指さない `forbidText`、README の数 | `plugin validation passed`、`task-design handoff tests passed` | [code の設計の標準](#code-の設計の標準docsdevelopment_standards) |
| `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json`（二箇所）、`scripts/verification/validate-plugin.mjs` の `expectedRelease` | 配布 version を 10.0.2 から 10.0.3 へ上げた。区分は PATCH（既存の skill と docs の内容の修正・追加で、consumer が新たに呼べる skill・parameter は増えていない。template への section の追加は、以前の成果物を読めなくしないため、`breaking_changes/` の記録は要らない） | `plugin validation passed`（宣言値 4 箇所と `expectedRelease` の一致） | [要件（Requirements）](#要件requirements) |
| `task-design`・`facilitate-discussion`・`prepare-design-record` の編集後の `skill-update-review` | 三つとも候補なし。読んだ範囲: `prepare-design-record` は `SKILL.md` 全文と内部指示の見出し。`facilitate-discussion` は `SKILL.md` 全文と内部指示の見出し。`task-design` は `SKILL.md` の見出し全体、今回変えた節、独立した工程になりうる節（技術検証実装の配置・運用、skill / docs 改善が必要になったとき、8. このスキル自体の更新について）と、内部指示の見出し。変更 case（前提の一覧、締めくくりの表、plugin へ渡す一文、`.gitignore` の段、image の build の一行）は、どれもその節だけを直し、関係の無い処理に及ばなかった。「8. このスキル自体の更新について」は読む場面（この skill を直す時）と改訂理由が他と分かれるが、状態と完了条件を持つ工程ではなく、候補にしない | 記録のみ（file の変更なし） | [テスト方針](#テスト方針) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
