# Design: code の構成の規範について引き渡された 7 件の改善を取り込む

## 元の依頼内容

利用先 repository の一つの作業（app から外の AI に依頼して人物の情報を調べる機能の設計）で、利用者が assistant の code の構成の決め方を正し、plugin への改善として控えた保留メモのうち、code の構成の規範に関わる 7 件。元の作業の完了を待たず、利用者の即時の指示で引き渡された（2026-12-13）。7 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。

> いつもだったらタスク完了後で良いんだけど、自分の時間やトークン残量的に、今向き合える時間あるから、例外的にエスカレを先に対応するわ

## 前提と根拠

| 前提 | 根拠 |
| --- | --- |
| 7 件を一つの設計の記録・一つの PR で取り込む。同じ元の作業の残りの保留（文書と基盤 2 件）は、この作業の後に別の作業で受ける | 保留の 18 件を三つの群に分け、設計・議論の進め方の群の次にこの群を渡す進め方を assistant が推し、利用者が「OK」と答えた（2026-12-13、chat） |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で main へ取り込み、利用者の環境の plugin を更新するまでを指す | `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 2〜7 は、足す中身（文面の方針）を元の作業で利用者が合意している。plugin のどこに置くか（file、節、索引の並び）と、置き場に合わせた文面は、この作業の議論で一件ずつ決める。1 は中身の文面も決める | 利用者の原文（2026-12-13、chat。骨格への「OK」の後に、assistant が 2〜7 を議論なしで plugin へ反映した時）「骨子を合意しただけで、文面の方針決まっても配置場所などもまだ議論必要」。[引き渡し入力](./handoff-input.md) の 2 の「合意の範囲」（元の作業の決定は、最終の文面と置き場を plugin repository の議論で決め直すとした） |
| 7 で決めないとした二つの扱い、2 の索引の一行も、利用者と決める | [引き渡し入力](./handoff-input.md) の 2・7 の「合意の範囲」 |
| 規範を足したら、同じ理由を型の中に書いた型を探し、規範への link に置き換える | `plugins/tumeda-dev/docs/development_standards/code_structure_patterns/README.md` の「型と規範の境目」と「型を足す・直す」の最後の段落 |

## TL;DR

元の作業で利用者は、assistant の code の構成の決め方を何度も正した。table を分ける理由の取り違え、DB の行の関係で決めた module の境界、外の service の応答を読む code の置き場、entity でない値への判断の置き場、判断が読む状態を持たない object への判断の置き場、使う物を全て持つ大きな物を渡す引数、method の間の受け渡しに使うインスタンス変数である。どれも repository を問わず起きるため、7 件それぞれを、code の構成を決める時に読まれる plugin の開発標準か task-design の完成後の姿の section に置き、一つの release（10.4.3）にする。置き場を決める中で、何でも入る入れ物になっていた `domain_driven_design/core.md` を、読み手が開く場面ごとの file に分け、`entity_modeling/core.md` の table の分け方の判断を `entity_modeling/table_mapping.md` へ移した。

## 完成後の姿

| 提案 | 変更先（候補。置き場は議論で決める） | 足すもの |
| --- | --- | --- |
| 1 table を分ける理由を、必須の列に制約をかけられるかで判断させる | `plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md`（新しい file。`entity_modeling/core.md` の §1 を意味を変えずに移し、同じ節の末尾に 1 を置く。議論記録の論点12）。`entity_modeling/README.md` の「この群の置き方」と「各fileの守備範囲」、`development_standards/README.md` の「維持規律」。task-design の完成後の姿の `data.md` の判断基準からの案内（議論記録の論点15） | 利用者が書いた文面（議論記録の論点11。assistant は文面を書かず、写さない）。`entity_modeling/` の file の置き分けに、ライフサイクルとは別に table の持ち方の軸を足す（application のエンティティと table は一対一とは限らないため） |
| 2 code の module の境界を、code が表す業務の概念で決める | `plugins/tumeda-dev/docs/development_standards/module.md`（直下の新しい file。議論記録の論点2）。`development_standards/README.md` の索引と「維持規律」 | 合意した中身（[引き渡し入力](./handoff-input.md) の 2。例の〔〕の印を外した）。索引では `domain_driven_design/` の項の後、`object_fields.md` の前に、境界と入れ子の決め方を要約した一行を載せる（議論記録の論点7） |
| 3 外の service への依頼と応答の読み取りを infrastructure 層に置く | `plugins/tumeda-dev/docs/development_standards/domain_driven_design/layers.md` の「層ごとに置くもの・置かないもの」の表の domain 層と infrastructure 層の行と、`domain_driven_design/external_services.md`（新しい file。題「外の service を呼ぶ code」）（議論記録の論点4） | 表には括弧書きと、`external_services.md` への案内の一文。`external_services.md` には失敗の節の中身（[引き渡し入力](./handoff-input.md) の 3。当たらない例の参照を link に直す） |
| `domain_driven_design/core.md` を分ける（利用者の「core自体も解体するか。魔法の入れ物になってしまう」） | `plugins/tumeda-dev/docs/development_standards/domain_driven_design/` の `README.md`・`adoption.md`・`layers.md`・`module_agreement.md`。`core.md` は消す（議論記録の論点9） | 今の節を意味を変えずに移す。file は読み手が開く場面で分け、`README.md` に各 file の守備範囲と、中身を足す時の置き方（読む場面の file に置き、どの場面にも当たらなければ新しい file を作る）を置く。core.md を指す link と validator の検査は、移した先へ直す |
| 4 entity でない値の属性を読む判断も、その値の method にする | `plugins/tumeda-dev/docs/development_standards/domain_driven_design/layers.md` の「業務の決まりが外へ漏れる」（議論記録の論点5） | 一文を domain の object（entity、value object、外の応答から直した値）の属性と、その属性を持つ object の method に差し替え、当たらない例と三項目を続ける（[引き渡し入力](./handoff-input.md) の 4） |
| 5 判断の method を、判断が読む状態を持つ object に置く | `plugins/tumeda-dev/docs/development_standards/domain_driven_design/adoption.md` の「業務の決まりが object の振る舞いになっている」の架空の例の後（議論記録の論点6） | 「その状態を持つ object」の意味の一文と三項目（[引き渡し入力](./handoff-input.md) の 5） |
| 6 引数に、受け取る側がその時点で使う物を渡す | `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/caller-contracts.md` の注記の「判断基準:」の二つ目の項目の下（議論記録の論点1） | 合意した中身（[引き渡し入力](./handoff-input.md) の 6） |
| 7 object には、その object に必然性を持って属する値だけを持たせる | `plugins/tumeda-dev/docs/development_standards/object_fields.md`（直下の新しい file。議論記録の論点3）。`development_standards/README.md` の索引と「維持規律」 | 合意した中身（[引き渡し入力](./handoff-input.md) の 7）。索引では `module.md` の後に、元の作業で合意した一行を載せる（議論記録の論点7）。決めないとした二つのうち、framework が instance 変数を受け渡しの口として定めている所（Rails の controller が view へ渡す値等）は当たらない例として書く（議論記録の論点10）。memo 化も禁じず、当たらない例として書く（議論記録の論点16） |
| 3・6・7 に伴う型の直し | `plugins/tumeda-dev/docs/development_standards/code_structure_patterns/external_ai_request.md` の「理由」の節 | 規範になった理由（依頼文と出力の読み取りを domain・入口に置かない、呼び出しの記録をインスタンスの変数に持たせず引数で渡す）を、規範への link に置き換える |

## 要件（Requirements）

### MUST（必達）

- 2〜7 を、議論で決めた置き場に、合意した文面の方針で足す。
- 1 を、利用者が書いた文面で `entity_modeling/table_mapping.md` に足す（議論記録の論点11・12）。
- 型の中に理由として書いた、規範になった部分を、規範への link に置き換える。
- `scripts/verification/validate-plugin.mjs` に、足した文の検査を足す。
- 配布 version を PATCH の 10.4.3 にする（議論記録の論点8）。宣言値の四か所と、`validate-plugin.mjs` の `expectedRelease` を揃える。

### 非目標

- 同じ元の作業の残りの保留（文書と基盤 2 件）。この作業の後に、別の設計の記録で受ける。

### 受け入れ基準

- 各件の変更が、誤りの起きた場面で読まれる場所にあること。1〜5・7 は設計の前に全てが読まれる `development_standards/`、6 は呼び出し方を設計する時に選ばれる task-design の完成後の姿の section である。
- 1 の文面について、元の作業の具体例と、元の作業以外の場面（当てはまらないはずの場面を一つ以上含む）に当てた結果が、議論記録の論点の検討記録にあること。2〜7 は元の作業の議論で同じ確かめを終えている（[引き渡し入力](./handoff-input.md) の各件の「別の場面に当てて確かめた」）。
- `node scripts/verification/validate-plugin.mjs` が通る。
- 変えた docs と skill に `document-review` を、変えた汎用 skill（task-design の `caller-contracts.md`・`code-structure.md`・`data.md`）に `skill-update-review` を通す。

## テスト方針

| 確認 | 担当 | 手段 |
| --- | --- | --- |
| 足した文、file の数と一覧、配布 version の検査 | assistant | `node scripts/verification/validate-plugin.mjs` |
| 変えた docs・skill の書き方 | assistant | `document-review` |
| 汎用 skill の切り出しの候補 | assistant | `skill-update-review`（構造案の採用前と編集後） |
| 1 の文面が誤りを防ぐか | 文面は利用者が書き、assistant が当てた結果を議論記録に残す | 元の作業の具体例と、元の作業以外の場面に当てた結果を論点に載せる |

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 変更 | 参照する design section | 検査 |
| --- | --- | --- |
| `plugins/tumeda-dev/docs/development_standards/module.md` を作り、引き渡し入力の 2 の中身を置いた（例の〔〕の印を外した）（議論記録の論点2） | 完成後の姿の 2 | 論点9 の反映の後に `validate-plugin.mjs` が通った |
| `plugins/tumeda-dev/docs/development_standards/object_fields.md` を作り、引き渡し入力の 7 の中身を置いた（議論記録の論点3） | 完成後の姿の 7 | 同上 |
| `caller-contracts.md` の判断基準の二つ目の項目の下に、引き渡し入力の 6 の子の項目四つを置いた（議論記録の論点1）。反映の前に `skill-update-review`（構造案の採用前）を当て、候補なし（[結果](./skill-update-review.md)） | 完成後の姿の 6 | 同上 |
| `domain_driven_design/core.md` を `README.md`・`adoption.md`・`layers.md`・`module_agreement.md` に分け、core.md を消した。core.md を指す link（`development_standards/README.md` の索引、`code_structure_patterns/README.md`、`external_ai_request.md`、task-design の `code-structure.md`、context の雛形とこの repository の context の注記）を移した先へ直し、「維持規律」の数と一覧を 37 file に直した（直下の `module`・`object_fields` を含む）（議論記録の論点9） | 完成後の姿の core.md を分ける行 | `validate-plugin.mjs` が通る。core.md が無いこと、README の守備範囲の行、移した節の文を検査に足した |
| `layers.md` の表の domain 層・infrastructure 層の行に括弧書きと `external_services.md` への案内を足し、`external_services.md` を作った（議論記録の論点4） | 完成後の姿の 3 | `validate-plugin.mjs` が通る。表の括弧書き、案内、足した節の題と問いを検査に足した |
| `external_ai_request.md` の「理由と、採らなかった形」で、規範で決まる部分（層ごとに置くもの、依頼文と出力の読み取りの置き場、呼び出しの記録を引数で渡すこと）を `layers.md`・`external_services.md`・`object_fields.md`・`caller-contracts.md` への link にし、型の中の理由（採らなかった形の二項目、呼び出しの記録の段落）を消した | 完成後の姿の「3・6・7 に伴う型の直し」 | `validate-plugin.mjs` が通る |
| `layers.md` の「業務の決まりが外へ漏れる」に、引き渡し入力の 4 の中身を置いた（議論記録の論点5） | 完成後の姿の 4 | `validate-plugin.mjs` が通る。差し替えた一文と問いを検査に足した |
| `adoption.md` の「業務の決まりが object の振る舞いになっている」に、引き渡し入力の 5 の中身を置いた（議論記録の論点6） | 完成後の姿の 5 | `validate-plugin.mjs` が通る。足した一文と問いを検査に足した |
| `development_standards/README.md` の索引に、`module.md` と `object_fields.md` の行を `domain_driven_design/` の項の後に載せた（議論記録の論点7）。「維持規律」の分量を約 171KB に直した | 完成後の姿の 2・7 | `validate-plugin.mjs` が通る。索引の並び、`module.md`・`object_fields.md`・`caller-contracts.md` に足した文を検査に足した |
| 配布 version を 10.4.3 にした（宣言値の四か所と `expectedRelease`）（議論記録の論点8） | MUST の配布 version | `validate-plugin.mjs` が通る |
| `object_fields.md` の例の後に、framework が定める受け渡しの口を当たらない例として置いた（議論記録の論点10） | 完成後の姿の 7 | `validate-plugin.mjs` が通る。足した当たらない例を検査に足した |
| `plugins/tumeda-dev/docs/development_standards/entity_modeling/table_mapping.md` を作り、`entity_modeling/core.md` の §1 と、利用者が書いた 1 の文面を移した。§1 と §2 の間の参照を file の間の link にし、移した文面の書式と § の参照を機械的に直した。`entity_modeling/README.md` と `development_standards/README.md` の「維持規律」（38 file・約 173KB）を直した（議論記録の論点12） | 完成後の姿の 1 | `validate-plugin.mjs` が通る。題・見出し・link・README の問いと行・§ の番号が残らないことを検査に足した。1 の当て方を、元の作業の例、当たらない場面、別の当たる場面に当てた（議論記録の論点12 の反映の後の検討記録） |
| task-design の `data.md` の判断基準「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、`entity_modeling/table_mapping.md` への案内の子の項目を置いた（議論記録の論点15） | 完成後の姿の 1 | `validate-plugin.mjs` が通る。足した項目と link を検査に足した。`skill-update-review`（編集後）は、task-design の他の編集とまとめて当てる |
| `object_fields.md` の framework の口の当たらない例の後に、memo 化を当たらない例として置いた（議論記録の論点16） | 完成後の姿の 7 | `validate-plugin.mjs` が通る。足した当たらない例を検査に足した |
| 変えた docs と skill（`module.md`、`object_fields.md`、`domain_driven_design/` の五つ、`entity_modeling/` の三つ、`development_standards/README.md`、`code_structure_patterns/` の二つ、task-design の三つの outcome section、`maintenance-plugin-context` の template）に `document-review`（作成時観点と更新時観点）を当てた。`external_services.md` で、当たらない例の箇条と「やってしまいがちな行動」の箇条が空行だけで続き一つの箇条に読めたため、当たらない例を節の末尾へ移した。他に指摘は無かった。task-design の三つの outcome section と `maintenance-plugin-context` の template に `skill-update-review`（編集後）を当て、候補なし（[結果](./skill-update-review.md)） | MUST の確認 | `validate-plugin.mjs` が通る |
| 締めくくりの確認（[`wrap-up-review.md`](./wrap-up-review.md)）から、`doc-enricher` の手順 5・6 に読み違えの形の置き場の決め方と作業の型を本体の置き場にしない形を足し（議論記録の論点17）、`escalate-plugin-skill-fix` の「引き渡す内容」に、中身が合意済みでも置き場は未合意として扱う段落を足した（論点18） | 締めくくりの確認 | `validate-plugin.mjs` が通る。足した文を検査に足した |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし。どれも docs と skill の内容と、その検査の変更で、合意した内容から一つに決まり、一度の反映と検査で終わる。
