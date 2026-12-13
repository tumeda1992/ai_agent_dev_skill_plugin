# Design: 設計の議論の進め方について引き渡された 9 件の改善を取り込む

## 元の依頼内容

利用先 repository の一つの作業（app から外の AI に依頼して人物の情報を調べる機能の設計）で、利用者が assistant の進め方を正し、plugin への改善として控えた保留メモのうち、設計・議論の進め方に関わる 9 件。元の作業の完了を待たず、利用者の即時の指示で引き渡された（2026-12-13）。9 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。

> いつもだったらタスク完了後で良いんだけど、自分の時間やトークン残量的に、今向き合える時間あるから、例外的にエスカレを先に対応するわ

## 前提と根拠

| 前提 | 根拠 |
| --- | --- |
| 9 件を一つの設計の記録・一つの PR で取り込む。同じ元の作業の残りの保留（code の構成の規範 7 件、文書と基盤 2 件）は、この作業の後に別の作業で受ける | 保留の 18 件を三つの群に分け、この群を最初に渡す進め方を assistant が推し、利用者が「OK」と答えた（2026-12-13、chat） |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で main へ取り込み、利用者の環境の plugin を更新するまでを指す | `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 4（提案に答えるのに要る情報を全て載せる）と 5（説明の欠けへの指摘には説明で応える）は、足す文面と置く位置まで元の作業で利用者が合意している。この作業では、置く位置が今の版でも成り立つことを確かめて、そのまま足す | [引き渡し入力](./handoff-input.md) の 4 と 5 の「合意の範囲」（元の作業の議論で、文面を読んだ利用者の「OK」） |
| 残る 7 件の採否・置き場・文面は利用者と決める。置き場が規範から一つに決まる件は、置き場と文面を一緒に示す | 前の同じ種類の作業の進め方（`.design-records/2026/202612/20261205-adopt-escalated-fixes-from-plan-execution/design.md` の「前提と根拠」） |
| think_standards へ足す時は、場面から引けること、各場面の主軸を一つに保つこと、失敗起点の知識を残すことを守り、足すものは補助の節にする | `plugins/tumeda-dev/docs/think_standards/evolution_policy.md` |

## TL;DR

元の作業で利用者は、assistant の設計・議論の進め方を何度も正した。本番を外した範囲の推し方、一方の案だけの確かめ、作り込みの深さの誤り、答えるのに要る情報を欠いた提案、説明を求められて案を変える応え方、確かめていない事態への先回り、決まった後続を別の往復で問う遅さ、commit の溜め込み、repository の context への決まりの書き込みである。どれも repository を問わず起きるため、9 件それぞれを、誤りが起きる時に読まれる plugin の思考の標準か skill に置き、一つの release にする。

## 完成後の姿

各件の変更先と文面を決めた議論は、[議論記録](./task-design-discussion.md) の次の論点にある。1→論点1、2→論点2、3→論点3、6→論点4、7→論点5、8→論点6、9→論点7・8。4 と 5 は元の作業で文面まで合意している。

| 提案 | 変更先 | 足すもの |
| --- | --- | --- |
| 1 本番で運用できる形を前提にする | `plugins/tumeda-dev/docs/development_standards/development_flow/work_scope.md` の冒頭の前提の後。`plugins/tumeda-dev/skills/task-design/task-design/SKILL.md` の 3-5 の違反シグナル | 節「目的は、本番で運用できる形までを含む」（依頼が制限しない限り本番で運用できる形までが目的。本番で動かす障害は動かす方法を探す理由。別の作業へ回す前に本懐を言い、本懐に入るものは同じ設計で扱う。失敗の形二つ）。3-5 には、「作るもの」を仕組みに狭めて作業の核を外す読み違えの形と、`work_scope.md` への案内 |
| 2 比べる全ての案に同じ条件で確かめを当てる | `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` の「補助: 相手の案は、欠けを埋めた一番強い形と比べる」の後 | 「補助: 案を比べるための確かめは、比べる全ての案に同じ条件で当てる」（同じ入力・同じ正解・同じ数え方。計画を示す時点でその形にする）と失敗の形 |
| 3 作り込みの深さの既定 | `plugins/tumeda-dev/docs/development_standards/development_flow/build_depth.md`（新しい file） | 既定（そこそこ動き、そこで起きるエラーの扱いを効かせる。指示があればその基準だけ作り込む）、骨子で止めてよい二つの時と失敗の形、微修正を重ねてよい二つの時と失敗の形 |
| 4 提案に答えるのに要る情報を全て載せる | `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` の「補助: 提案は、何が困るかの具体から書く」の後、「正しい判断のための問い」の前 | 「補助: 提案には、相手が答えるのに要る情報を全て載せる」の節（[引き渡し入力](./handoff-input.md) の 4 の文面） |
| 5 説明の欠けへの指摘には説明で応える | `plugins/tumeda-dev/docs/think_standards/receiving_feedback.md` の「補助: 利用者の言葉を言い換えて使う時は、原文と並べる」の後、「正しい判断のための問い」の前 | 「補助: 説明の欠けへの指摘には、説明で応える」の節（[引き渡し入力](./handoff-input.md) の 5 の文面） |
| 6 確かめられていない事態に備える物を先に作らない | `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` の「補助: 「後からでもできる」は、延期の間に作られるものを数えてから使う」の後 | 「補助: 確かめられていない事態への備えは、起きてから作る費用と比べてから作る」（作らない二つの条件、止まった時に失う物と備えの手間・費用を並べる、逆の向きの対であること、確かめられた障害は `work_scope.md` へ案内）と失敗の形 |
| 7 合意した決定から中身が決まる後続を別の往復で問わない | `facilitate-discussion/SKILL.md` の「変更の権限から経路を選ぶ」と origin review の段落、`facilitate-discussion/round-trip.md` の「確かめるだけの論点は仮決めで示す」、`doc-enricher/SKILL.md` の「運用」と「9.」 | 三つ目の経路「合意した決定を書き留める後続」（問わずに適用し、次の提示と同じ message で報告。決定に無い判断は問う）と失敗の形。origin review と `doc-enricher` の承認の例外。仮決めで問うのは決定に無い判断であることの一文 |
| 8 commit していない論点が溜まったら commit の計画を促す | `plugins/tumeda-dev/skills/task-design/task-design/wrap-up.md` の「実行を始めてよいかを確かめる」の前と「記録をcommitへ載せる順序」。`plugins/tumeda-dev/skills/task-design/task-design/SKILL.md` の §4「discussionを開始する時と返却後」の最後 | 節「planを実行する前に、設計をcommitする」（`tasklist_ready | roadmap_ready` で締めくくりの後に `plan-commits` で計画を示し、ok で commit。条件は plan 無しの公開と同じ。push・PR はしない。実行開始の確認と同じ message で示してよい）。設計の途中で、前の commit の後に記録を変えた論点が 30 に達したら、同じ commit を切れ目で促す段落 |
| 9 repository の context は plugin が求めた情報の差し込み場所 | `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/SKILL.md` の「選択的読取」の、instance へ書かないものの段落の後。同じ skill の `templates/tumeda-dev-plugin-context.md` の「開発規約」「テスト方針」の説明 | instance の役（plugin の skill が求めた情報の差し込み場所。求めていない決まりは repository の文書へ、plugin の進め方の改善は `escalate-plugin-skill-fix` へ）と失敗の形。雛形の二つの説明は、決まりを書いた文書の path と範囲を書くよう求め、決まりそのものは写さない |

## 要件（Requirements）

### MUST（必達）

- 4 と 5 の節を、合意した文面で足す。
- 1〜3、6〜9 の変更を、議論記録の各論点で合意した文面で足す（完成後の姿の表）。
- `scripts/verification/validate-plugin.mjs` に、足した文の検査を足す。
- 配布 version を PATCH で 10.4.1 から 10.4.2 へ上げる。どの件も既存の docs・skill・雛形の説明の内容の変更で、consumer が新たに呼べるものを増やさない（`maintenance-plugin-context` の「Plugin version」）。四つの宣言値と `validate-plugin.mjs` の `expectedRelease` を変える。

### 非目標

- 同じ元の作業の残りの保留（code の構成の規範 7 件、文書と基盤 2 件）。この作業の後に、別の設計の記録で受ける。
- 元の作業で当てている暫定指示（7 と 8）を終えること。終えるかは元の作業の側で扱う。

### 受け入れ基準

- 各件の変更が、誤りの起きた場面で読まれる場所にあること。2・4・6 は案を作る直前に全文が読まれる `making_and_choosing_options.md`、5 は指摘を受けた時の `receiving_feedback.md`、1・3 は設計の前に全てが読まれる `development_standards/`、7 は変更の経路を選ぶ所と決定の後の review、8 は決定を反映する所と設計を終える所、9 は context を書く担当が書く前に読む所である。
- 元の作業の具体例と、元の作業以外の場面（当てはまらないはずの場面を一つ以上含む）に文面を当てた結果が、議論記録の各論点の検討記録にあること。
- `node scripts/verification/validate-plugin.mjs` が通る。
- 変えた docs と skill に `document-review` を、変えた汎用 skill に `skill-update-review` を通す。

## テスト方針

| 確認 | 担当 | 手段 |
| --- | --- | --- |
| 足した文と配布 version の検査 | assistant | `node scripts/verification/validate-plugin.mjs` |
| 変えた docs・skill の書き方 | assistant | `document-review` |
| 汎用 skill の切り出しの候補 | assistant | `skill-update-review`（構造案の採用前と編集後） |
| 各件の文面が誤りを防ぐか | assistant が案を作り、利用者が論点で合意する | 元の作業の具体例と、元の作業以外の場面に当てた結果を論点に載せる |

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 変更 | 参照する design section | 検査 |
| --- | --- | --- |
| `plugins/tumeda-dev/docs/think_standards/making_and_choosing_options.md` の「補助: 提案は、何が困るかの具体から書く」の後に、「補助: 提案には、相手が答えるのに要る情報を全て載せる」を合意した文面で足した（引き渡し入力の 4。例の段の名前の〔〕の印だけを外した） | 完成後の姿の 4 | `validate-plugin.mjs` は通った。締めくくりで `document-review` を当てた（[締めくくりの確認](./wrap-up-review.md)） |
| `plugins/tumeda-dev/docs/think_standards/receiving_feedback.md` の「補助: 利用者の言葉を言い換えて使う時は、原文と並べる」の後に、「補助: 説明の欠けへの指摘には、説明で応える」を合意した文面で足した（引き渡し入力の 5） | 完成後の姿の 5 | 同上 |
| `work_scope.md` に節「目的は、本番で運用できる形までを含む」を足し、task-design の 3-5 の違反シグナルに読み違えの形と案内を足し、`development_standards/README.md` の索引の行に要旨を足した（議論記録の論点1） | 完成後の姿の 1 | `validate-plugin.mjs` は通った（4・5 と、この変更の検査を足した）。締めくくりで `document-review` を当てた（[締めくくりの確認](./wrap-up-review.md)） |
| `facilitate-discussion/SKILL.md`・`round-trip.md`・`doc-enricher/SKILL.md` に、合意した決定を書き留める後続の経路と例外を足した（議論記録の論点5） | 完成後の姿の 7 | `validate-plugin.mjs` は通った（検査を足した）。締めくくりで `document-review` と `skill-update-review`（編集後）を当てた（[締めくくりの確認](./wrap-up-review.md)） |
| `making_and_choosing_options.md` に、案を比べる確かめの補助と、確かめられていない事態への備えの補助を足した。`maintenance-plugin-context/SKILL.md` に instance の役と失敗の形を足した（議論記録の論点2・4・7） | 完成後の姿の 2・6・9 | `validate-plugin.mjs` は通った（検査を足した）。締めくくりで `document-review` と `skill-update-review`（編集後）を当てた（同上） |
| context の雛形の「開発規約」「テスト方針」の説明を直し、配布 version を 10.4.2 にした（議論記録の論点8・9） | 完成後の姿の 9、MUST の配布 version | `validate-plugin.mjs` は通った（雛形の説明を固定する文と `expectedRelease` を直した）。締めくくりで `document-review` を当てた（同上） |
| `wrap-up.md` に節「planを実行する前に、設計をcommitする」を足し、「記録をcommitへ載せる順序」の場面に足した。task-design の SKILL.md §4 に、論点が 30 に達したら commit を促す段落を足した（議論記録の論点6） | 完成後の姿の 8 | `validate-plugin.mjs` は通った（検査を足した）。締めくくりで `document-review` と `skill-update-review`（編集後）を当てた（同上） |
| `validate-plugin.mjs` の「維持規律」の数の固定を、数と一覧を `development_standards/` の実際の file と照らす検査に変えた（締めくくりの確認で出た提案に、利用者が合意） | 完成後の姿の 3 | `validate-plugin.mjs` は通った。仮の file を一つ足すと、数と一覧の二つで落ちた（[締めくくりの確認](./wrap-up-review.md)） |
| `development_flow/build_depth.md` を作り、`development_standards/README.md` の一覧に行を足し、「維持規律」の数を 31 file・約 157KB に直した（前の作業の直し漏れの 2 file を含む）（議論記録の論点3） | 完成後の姿の 3 | `validate-plugin.mjs` は通った（file と行の検査を足し、数の期待値を直した）。締めくくりで `document-review` を当てた（同上） |

### 設計中に反映する、他の判断を待っている変更

なし。4 と 5 は、他の件の置き場の候補（`making_and_choosing_options.md` の別の補助の後）と位置が重ならず、待つ判断が無いと分かったため反映した。

### tasklist・roadmapに載せて実行する変更

なし。どれも docs と skill の内容と、その検査の変更で、合意した内容から一つに決まり、一度の反映と検査で終わる。
