# Design: documentation_standards を、移植元で前回の追随以降に育った内容へ追随させる

## 元の依頼内容

移植元を特定する語は `{移植元}` へ伏せた（記録に移植元を書かない指示による）。それ以外は原文のままである。

> task-design スキルを使って {移植元の repository の path} のドキュメントの同期を b829c62cac0c12eacb7e2e9625aea0e5a9ab29ca コミットみたいにやりたい。でもそのときどんなプロンプト使ったか覚えていない。あと記録の際{移植元}から同期した旨は書かないこと。AGENTS.local.mdに以前の同期の記録が残っている。新しいブランチ作ってやりたい。シンボリックリンクでの階層化も学びたいことかも

> プラグイン側も結構進んだから最新のmainを取り込んだほうが良いかも

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 移植元で前回の追随以降に増えた内容を、全量取り込む | 原文「ドキュメントの同期を b829c62cac0c12eacb7e2e9625aea0e5a9ab29ca コミットみたいにやりたい」。同 commit の作業の記録 `.design-records/2026/202608/20260810-sync-documentation-standards-upstream-growth/function-migration-ledger.md` の A-003「移植元 baseline→current の成長全量をpluginへ取り込む」 |
| 向きは移植元から plugin だけである。plugin で育った内容は、移植元に無いことを理由に削除・上書きしない | `plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md` の「差分分析を委譲する時は方向の不変条件を渡し、結果を再検証する」と「同じ標準が両側に存在する場合、独立に育っている前提で差分を見る」。前例の ledger §1「baseline時点で確認したplugin側の既存差分（巻き戻し禁止）」 |
| 移植元にある内容のうち、plugin から移植元へ渡した内容と、そのとき移植元向けに書き換えた箇所は、移植元の成長として扱わない | 利用者の手元の同期履歴（追跡外の `AGENTS.local.md`）が指す、移植元側の同期の記録。そこに plugin から移植元への同期が記録されている。上の一つ目の前提の「移植元で増えた内容」に当たらない |
| 移植元固有の情報を抜き、例は汎用の題材へ置き換える | `migration.md` の「リポジトリ固有情報の除去（移植・追随時 MUST）」 |
| 記録・commit・PR に移植元を特定できる語を書かない。総称の「移植元」で書き、追随の作業であることは書く | 原文「記録の際{移植元}から同期した旨は書かないこと」。総称で書くことは `task-design-discussion.md` の論点1で決定 |
| plugin 側は最新の main（`46f3253`、10.3.1）を土台にする | 原文「プラグイン側も結構進んだから最新のmainを取り込んだほうが良いかも」「mainをマージした」 |

---

## TL;DR

移植元では、前回の追随以降も documentation_standards が実際の文書づくりの失敗から育った。plugin はそれを持たないため、plugin を使う作業では、モジュールの中身の書き方、小見出しの記法、ケースの塊への置き方、古くなった写しの扱いを判断できない。今回、移植元固有の例を汎用の題材へ置き換えて取り込む。終了時には、前回と同じ対応表と照合で、移植元の成長が欠けず、plugin で育った内容も消えていない状態が成り立つ。

---

## 完成後の姿

### 文書にまとめる知識と、その保ち方

**文書にする知識:**

- 散らばった知識・困りごと: 移植元で、前回の追随以降に次の五つの規範が育った。plugin にはどれも無い。plugin を使う作業でナレッジのモジュールを書くと、器を先に決める、一つのfileに詰める、横に並べる、実装を確かめる糸口を残さない、という失敗を止められない。
    1. モジュールの中身の書き方（新しい file）。構造は実質から導く。実質は概念の働き（目録、経路と分岐、合成、式）である。器は「同じ改修で一緒に触るか」で測る。実装の入口には叩かれる口を並べる
    2. 小見出しの記法（`expression_notation.md` の新しい節）。1 項目が背負う内容の量で選ぶ。これから育つ分類を箇条書きで始めない。既に 1 行に収まらない項目は昇格させる。頭出しの箇条書きは昇格させなくてよい
    3. ケースの末端の分け方と、ケースを置く塊の決め方（`case_coverage/presentation.md` への追記）。状況で分け、見る手段で分けない。結果を決めている条件を持つ塊へ置く
    4. 古くなった写しの扱い（`modify_description_policy.md` への追記）。別の doc が正本として持つ詳細の写しなら、直さずに消す
    5. 「実装の入口」の定義と置き場所の変更（論点2）。裏取りの根拠を各トピック末尾へ隔離する場所から、仕様がどのユースケースで使われるかの糸口へ変わる。叩かれる口（画面、API、バッチ、運用 command）を、どのユースケースの入口かと一緒に並べる。置き場所は `writing_module.md` の「テクニック」になり、`business_specification.md` と `information_structuring/README.md` からは外れる
- 再び使える原則へ引き上げるもの: 五つとも、移植元で既に原則・理由・失敗例・判断の問いの形になっている。今回は意味を変えずに移す。この作業が新たに決めるのは、例の置き換え（論点5）、file 間の導線（論点3、論点4）、`content_density.md` の既存の書き換えを戻すこと（論点6）だけである。

**読者と、読んでできるようになる判断:**

| 読者 | 読む場面 | 調べ直さずにできるようになる判断・作業 | 最初に開く場所 |
| --- | --- | --- | --- |
| ナレッジの文書を書く・review する人（AI agent を含む） | モジュールの中身を書く | 実質を先に出し切り、器を「同じ改修で一緒に触るか」で決める。実装の入口に何を並べるかを決める | `information_structuring/README.md` の §4 から `information_structuring/writing_module.md`（論点4） |
| 同上 | 箇条書きの項目が育ってきた | 小見出しへ昇格させるか、頭出しとして残すかを決める | `expression_notation.md` の「小見出し」 |
| ケースの網羅を書く人 | ケースを章の末端と塊へ置く | 見る手段で分けず、結果を決める条件を持つ塊へ置く | `case_coverage/presentation.md` の「章（節）をケースまで分ける」 |
| 既存の doc を直す人 | 変更で古くなった記述を見つけた | 書き換えるか、写しとして消すかを決める | `modify_description_policy.md` |
| `document-review` を当てる人 | emit 前の review | 内容の濃さ、記法、既存記述の直し方の観点に、上の規範が入った状態で当てる | `plugins/tumeda-dev/skills/document-review/SKILL.md`（変更しない） |

**知識の並べ方:**

```text
documentation_standards/
├── README.md                     収録標準の索引（実内容に揃える）
├── information_structuring/
│   ├── README.md                 §4 から writing_module.md へ導線、§8・§9 から「実装の入口」を外す
│   ├── writing_overview.md       （変更なし）
│   ├── writing_module.md         新設: モジュールの中身
│   └── README.template.md        （変更なし）
├── expression_notation.md        小見出しの節を足す
├── case_coverage/presentation.md 末端の分け方と、塊への置き方を足す
├── modify_description_policy.md  古くなった写しを消す節を足す
├── content_density.md            writing_module.md を参照先・例の現物として名指し、例の語を揃える
└── business_specification.md     §3 から「実装の入口」を外し、writing_module.md への導線を一文置く
```

**決まりの理由と、当てはめる範囲:**

- 取り込む五つの規範の理由、MUST、例外、誤った当てはめは、移植元の各節が既に持つ。それを意味を変えずに移すため、ここへ写さない。
- この作業で決める決まりは、例の置き換え（下の「例の置き換え」）と、file 間の導線だけである。

**例の置き換え（論点5）:**

移植元固有の例は、plugin が既に使っている題材へ置き換える。前回の追随の語彙（受注・在庫・出荷・配達・顧客）と、`content_density.md` が既に使う語（`inventory_summary/`、`order_fulfillment/`、返品と交換）、`case_coverage/` の題材（旅行の予約）に揃えるためである。移植元に構造が近い金銭の流れの題材は、例の組み合わせから移植元の業務を推測できるため使わない（`confidentiality.md` の document 全体での判定）。

| 例が描く出来事（移植元の題材は伏せる） | 置き換え後の題材 | 現れる箇所 |
| --- | --- | --- |
| 要素を符号つきで集計して量を作るモジュール。1 件が複数の期間へ散る経路を持つ | 在庫数のモジュール（`inventory_summary/`） | `writing_module.md` の思想 1 と思想 2 の一部、`expression_notation.md` の小見出しの悪い例 2 つ |
| 外から届く記録を、待っている記録へ照合するモジュール。7 節が 3 束に割れ、7 file が並んだ | 注文の履行のモジュール（`order_fulfillment/`）。配送業者から届く配達報告を注文へ照合する | `writing_module.md` の思想 2 の一部と「実装の入口」、`expression_notation.md` の小見出しの良い例 |
| 終端へ運ぶ処理の 2 種。同じ改修で触るので割らない | 返品処理（`returns/`）の返品と交換 | `writing_module.md` の「割らない判定も同じ問いで出る」 |
| ケースを置く塊の例 3 つ | 旅行の予約 | `case_coverage/presentation.md` の追記 |
| 索引が子 doc の失敗条件の数と列挙を写していた例 | 配送ドメインの送り状の発行 | `modify_description_policy.md` の追記 |
| 移植元の skill への参照 | 「→ この標準を読み込む skill（[README](./README.md) 冒頭）」 | `writing_module.md` の隣接トピック |
| 移植元の path への link | `./supplier-consumer-relation.md` | `modify_description_policy.md` の追記 |

各題材で使う語（在庫明細の 4 要素、一括・分納・都度の 3 経路、注文の履行の 7 節・3 束・7 file・改修 3 つ、旅行の予約の 3 例、送り状の発行の失敗条件等）は、`task-design-discussion.md` の論点5の提案0の一覧に、提案1の直しを当てたものを正とする。置き換えた箇所ごとの意味を保つ根拠は、[function-migration-ledger.md](./function-migration-ledger.md) の G-101〜G-123 が持つ。

置き換えで守ること:

- 数（7 節、7 file、3 束、改修 3 つ、2 束、6 項目、5〜6 ファクト、60 行、4 要素、3 経路）は保つ。数は失敗の規模と判定の根拠を示すためである
- 字数を述べる箇所（`expression_notation.md` の「1 項目が 3 文・約 170 字」）は、置き換えた後の実数に直す
- 例が持つ内部の構造を保つ。詰めたバレットの「2 つの方式 × 可否」の規則的な対応、経路の「1 件だけが複数の期間へ散る分岐」、合成の「要素どうしの相殺」、ケースの塊の「二つの条件のどちらが結果を決めるか」の対比
- 置き換えた語どうし、置き換えた語と周りの規則が食い違わないようにする（例: 可否の対象と経路の説明、同じものの発行元、条件となる日付の前後）
- 同じ出来事を指す例は、file が違っても同じ語にする

**内容を最新に保つ方法:**

| 保つべき内容 | 正とする記述の置き場所 | 直す人 | 直すきっかけ | 古くなったと気づく兆候・あわせて確認する文書 |
| --- | --- | --- | --- | --- |
| 移植元の成長を取り込んだ状態 | 各標準 file と、この作業の [function-migration-ledger.md](./function-migration-ledger.md) | 利用者が起動する追随の作業 | 移植元の documentation_standards が育った時 | 移植元と plugin の差に、移植元固有の書き換え以外の差が出る。次の追随は、この作業の ledger が記録する移植元の版を起点にする |
| 例の置き換えの語彙 | ledger の汎用化の表 | 同上 | 移植元の例が変わった時、plugin 側で同じ出来事を指す例を直した時 | 同じ出来事を指す例が、file によって違う語を使っている |

**完成後の文書の構成:**

- 配置: `plugins/tumeda-dev/docs/documentation_standards/` の既存の構成を保つ。新しい file は `information_structuring/writing_module.md` だけである。
- 既存の document へ統合するか: 移植元と同じ置き場所にする。`information_structuring/` は「何をどこに置くか」の傘であり、その中の 1 トピックとして `writing_overview.md` と並べる。モジュールの中身はこの傘の名前と入口の説明（README §4）が約束する範囲に入る。
- 各 file の変更:

| file | 変更 | 決めた所 |
| --- | --- | --- |
| `information_structuring/writing_module.md` | 移植元の版の全体を新設する。例は「例の置き換え」に従って置き換え、隣接トピックの手順の行は「→ この標準を読み込む skill（[README](./README.md) 冒頭）」にする | 前提の一つ目、論点2、論点5 |
| `expression_notation.md` | 移植元が足した 3 箇所（記法の表の後の小見出しの注記、「小見出しへ昇格」の後半の節への送り、`## 小見出し — 内容が豊かな存在を書く` の節）を、同じ位置に足す。plugin の「表現記法 tips」の tip は保つ | 前提の一つ目、論点5 |
| `case_coverage/presentation.md` | 「章（節）をケースまで分ける」の箇条に、移植元が足した 2 項目（末端は状況で分ける、ケースの結果を決める塊）を同じ位置に足す | 前提の一つ目、論点5 |
| `modify_description_policy.md` | 冒頭の段落の後の一文と、末尾の `## 古くなった記述が別の doc の詳細の写しなら、直さずに消す` の節を足す | 前提の一つ目、論点5 |
| `business_specification.md` | §1 の分岐、§3 の見出しと本文を論点2のとおりに変え、§3 に導線の一文を足す。例は今のまま | 論点2、論点3 |
| `information_structuring/README.md` | §8・§9 の該当文を論点2のとおりに変え、§4 の箇条書きの後に導線の一文を置く | 論点2、論点4 |
| `content_density.md` | 参照 2 箇所と例 3 箇所を `writing_module.md` の名指しへ戻し、例の語を揃える | 論点6 |
| `README.md`（documentation_standards） | `information_structuring/` の行に「モジュールの中身の書き方は [information_structuring/writing_module.md](./information_structuring/writing_module.md)」を足す | 前回の追随の A-005（索引は移植に忠実でなく現状に忠実にする） |

### 移行で変えない振る舞いと、意図して変える差分

**移行前の基準と、照合の記録:**

| 項目 | 内容 |
| --- | --- |
| 移行前の基準 | plugin: `46f3253` の `plugins/tumeda-dev/docs/documentation_standards/` 全体。移植元: 前回の追随で取り込んだ版と、今回取り込む版（移植元の develop の 2026-12-03 の commit）。移植元の版の識別子は公開物に書かず、利用者の手元の同期履歴（追跡外の `AGENTS.local.md`）に記録する（論点7） |
| 対象範囲 | 移植元の前回の版から今回の版までの documentation_standards の差分と、plugin の documentation_standards 全体 |
| 移行の対応表 | [function-migration-ledger.md](./function-migration-ledger.md)。照合の結果は [verification.md](./verification.md) |
| 移行手順を定める文書 | [`function_migration_policy.md`](../../../../plugins/tumeda-dev/docs/common_standard/function_migration_policy.md)、[`migration.md`](../../../../plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md) |

**変わるものと、保存されるもの:**

次に書く変化だけが変わる。plugin の documentation_standards のその他の全ての意味単位は、意味、条件、順序、強さ、判断の力を保存する。plugin で育った内容（`confidentiality.md`、`stock-and-flow-information.md`、`supplier-consumer-relation.md`、`expression_notation.md` の「記法をまたいで分割したら、同じ対象を指す語を揃える」等）と、前回の追随で汎用化した例も保存する。

**完成後に変わること:**

| 完成後に変わる意味 | 移行前との違い | 詳細を書いたsection | 根拠 |
| --- | --- | --- | --- |
| モジュールの中身の書き方の標準を引ける | 以前はモジュールを立てる判断（README §4）までで、中身の書き方の標準が無かった | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) | 前提の一つ目。ledger の S-001、C-WM-001〜C-WM-018、G-101〜G-113 |
| 小見出しを、1 項目が背負う内容の量で選べる | 以前は箇条書きのバリエーション「小見出しへ昇格」だけだった | 同上 | 前提の一つ目。ledger の S-002〜S-004、C-EN-001〜C-EN-010、G-114〜G-116 |
| ケースの末端を状況で分け、結果を決める条件を持つ塊へ置ける | 以前は「どのケースも、どこかの末端に載る」までだった | 同上 | 前提の一つ目。ledger の S-005、C-PR-001〜C-PR-007、G-117〜G-119 |
| 古くなった記述が写しなら、直さずに消す | 以前は議論の経緯や反論を持ち込まないことだけを扱っていた | 同上 | 前提の一つ目。ledger の S-006、S-007、C-MD-001〜C-MD-007、G-120〜G-122 |
| 「実装の入口」は、叩かれる口を並べてユースケースの糸口にするもので、モジュールの末尾に置く | 以前は裏取りの根拠（メソッド名・`file:line`・SQL）を各トピック末尾へ隔離する場所だった。`business_specification.md` §3 は「根拠として残す価値がある実装参照は本文と分けて置く」だけになり、根拠を置く場所（各トピック末尾）と場面の例（調査中・レビュー用など）の指定は無くなる。`information_structuring/README.md` §8・§9 から言及が外れる | 同上 | 論点2。ledger の S-008、S-009、C-BS-001〜C-BS-003、C-IS-001、C-IS-002、C-WM-018 |
| `business_specification.md` §3 から、`writing_module.md` の「実装の入口」へ辿れる | 移植元の版の §3 には分けて置く先への導線が無い。plugin では「ナレッジのモジュールでは、仕様がどのユースケースで使われるかの糸口として、末尾の「実装の入口」に叩かれる口を並べる」の一文で導線を張る | 同上 | 論点3。ledger の S-013、C-BS-004 |
| `information_structuring/README.md` §4 から `writing_module.md` へ辿れる | 移植元の版の README には `writing_module.md` への導線が無い。plugin では §3 と同じ形の一文で導線を張る | 同上 | 論点4。ledger の S-014、C-IS-003 |
| `content_density.md` は `writing_module.md` を参照先として、また例の現物として名指す | 以前は plugin に `writing_module.md` が無かったため、参照 2 箇所を `information_structuring/README.md` の §4・§8 へ付け替え、例 3 箇所を「ある構造化標準の草案」と匿名にしていた。同じ出来事を指す例の語（「在庫モジュール」「注文経路」「配送状態」）を、`writing_module.md` と同じ語（注文の履行、在庫数、返品処理）へ揃える | 同上 | 論点6。ledger の S-012、C-CD-001〜C-CD-003、G-123 |

取り込まない移植元の差分（前提の三つ目による）:

| 移植元の差分 | 取り込まない理由 |
| --- | --- |
| `everyday_wording.md`、`how_to_write_workflow.md`、`provisionality_explicitness.md`、`referent_explicitness.md` の追加と、`README.md` の対応する索引行 | plugin から移植元へ渡した内容である。`referent_explicitness.md` の例の差し替えは、plugin の内部を指す例を移植元向けに書き換えたもの |
| `file_naming.md` の参照先 path | 移植元での置き場所に合わせた書き換え |
| `README.md` の「この傘の外にある関連標準」節 | 移植元で一つの標準を別の置き場所に置いている事情の注記。plugin では同じ標準が同じ directory にある |
| `business_specification.md` の例の、業務の事実の訂正 | plugin の例は前回の追随で汎用の題材へ置き換え済みで、訂正の対象の業務を持たない |

---

## 要件（Requirements）

### MUST（必達）

- 移植元で前回の追随以降に増えた内容を、前提の三つ目に当たるものを除いて全量、plugin へ取り込む
- 取り込んだ範囲に、移植元を特定できる語（repository 名、絶対 path、移植元の path、移植元固有の業務の語、移植元の commit hash）を残さない
- plugin で育った内容と、前回の追随で汎用化した例を、移植元に無いことを理由に消さない・戻さない
- 例を置き換えても、例が担う意味（比べる二つの形、数の規模、当たる例と当たらない例の対比）を保つ
- 同じ出来事を指す例は、file が違っても同じ語で書く（論点5、論点6）
- `function_migration_policy.md` の完了 gate（未監査 0、未分類削除 0、未分類追加 0）を満たす
- 記録・commit・PR では、移植元を総称の「移植元」と書き、移植元を特定できる語（repository 名、path、commit hash、移植元固有の業務の語）を書かない。commit は前回と同じ「docs: documentation_standardsを移植元の成長へ追随」の形にする（論点1）

### SHOULD（できれば）

- なし

### MAY（あれば嬉しい）

- なし

### 非目標

- 移植元にある、skill を symlink で階層に分けて置く方法の取り込み。documentation_standards の外の知識であり、この作業の目的（documentation_standards の追随）の外にある。取り込むなら別の作業として設計の記録を作る（作るかは利用者の判断）
- plugin で育った内容を移植元へ渡すこと。向きが逆の同期であり、移植元側の手順で行う

### 受け入れ基準

- `function-migration-ledger.md` の完了集計が `未監査 0 / 未分類削除 0 / 未分類追加 0` である
- 移植元の今回の版と plugin の完成後の差を file ごとに取ると、残る差がすべて ledger に載っている（汎用化、plugin の成長、取り込まない差分のどれか）
- `documentation_standards/` 全体を移植元固有の語で検索して 0 件である
- `documentation_standards/` 配下の全ての相対 link が実在の file を指す
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed` を出す

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 例を置き換える時に、例が担う意味（比べる形、数の規模、当たらない例）を落とす | ledger の汎用化の表に、置き換えごとに意味を保つ根拠を書く。数を含む例は数を保つか、置き換え後の実数へ直して理由を書く |
| 移植元固有の語が残る | 受け入れ基準の検索を、取り込んだ範囲だけでなく `documentation_standards/` 全体と、この作業の記録に当てる |
| 移植元にある plugin 由来の内容を、移植元の成長と取り違えて取り込む | 前提の三つ目の判定を、移植元側の同期の記録と、移植元の版どうしの差分で裏付けてから分類する |
| 同じ出来事を指す例が、file ごとに違う語になる | 置き換えの対応を一つに決めた（論点5）。`content_density.md` の既存の例も同じ語へ揃える（論点6） |

---

## テスト方針

- white-box の照合（順方向、逆方向、境界、情報量）: assistant が `function_migration_policy.md` の 7 に従って行い、`verification.md` に記録する。手段は git の差分と、移植元の版から書き出した tree との比較。今の環境で使える（設計前調査で書き出して比較できた）
- 移植元固有の語の検索: assistant が `grep` で行う。今の環境で使える
- 相対 link の解決: assistant が行う。今の環境で使える
- root `README.md` の「変更時の検証と前提」の 4 つの command（`node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs`、`node --test scripts/verification/test-cloud-environment-recovery.mjs`）: assistant が実行する。今の環境で使える
- `validate-plugin.mjs` に足す assertion（論点9）: `writing_module.md` の存在と、その「貫く 1 原則」「測る問いは 1 つ」「実装の入口」の見出し。`expression_notation.md` の「小見出し — 内容が豊かな存在を書く」「頭出しの箇条書きは昇格させなくてよい」。`case_coverage/presentation.md` の追記 2 項目の太字の文。`modify_description_policy.md` の新しい節の見出し。`writing_module.md` への導線 4 箇所（索引の README、`information_structuring/README.md`、`business_specification.md`、`content_density.md`）。外した旧い文が戻らないことを、`business_specification.md` の旧い「実装の入口」の定義、`information_structuring/README.md` の旧い隔離の文、`content_density.md` の「ある構造化標準の草案」で検査する
- 移植元固有の語は assertion にしない。検査 script は公開されるため、禁止する語を書くとその語自体を公開することになる。固有の語が無いことは上の検索で確かめる
- 配布 version（論点8）: 宣言値 4 箇所と `expectedRelease` が 10.3.2 で揃うことを `validate-plugin.mjs` が検査する
- `document-review`: assistant が、変更した docs に emit 前に当てる
- 利用者: design と、締めくくりで公開する PR の差分を読んで確かめる

---

## （付録）前提とする既存仕様

- 前回の追随: `.design-records/2026/202608/20260810-sync-documentation-standards-upstream-growth/`。ledger と verification。汎用化の語彙（受注・在庫・出荷・配達・顧客）、索引の README は移植に忠実でなく現状に忠実にする方針（A-005）、移植元が分割時に落とした限定を plugin で復元した 2 件（C-IS-016、C-IS-017）
- `function_migration_policy.md`: baseline の固定、二層の ledger、`ADD | CHANGE | RETIRE` は利用者の明示の指示か合意が要る、white-box 検証、完了 gate
- `migration.md`: 移植元固有情報の除去（`.design-records/` の成果物と slug にも当てる）、方向の不変条件、両側で独立に育つ前提
- `confidentiality.md`: 公開範囲へ置かれる document 全体で、読んだ人が何をできるようになるかを判定する
- plugin の `documentation_standards/` の現状（`46f3253`。前回の追随の後の最後の変更から変わっていない）: 前回の追随の後、plugin で `confidentiality.md`、`content_density.md`（移植元の版を汎用化して取り込み済み）、`everyday_wording.md`、`provisionality_explicitness.md`、`referent_explicitness.md` が加わり、`expression_notation.md` に tip が一つ加わった。`content_density.md` は、plugin に `writing_module.md` が無いため、移植元で `writing_module.md` を指す 2 箇所の参照を `information_structuring/README.md` の §4 と §8 へ付け替え、`writing_module.md` の過去の版を名指す 3 箇所の例を「ある構造化標準の草案」へ書き換えている
- 「実装の入口」を参照しているのは `documentation_standards/` の中だけである（`business_specification.md` §1・§3、`information_structuring/README.md` §8・§9、`content_density.md`）。skill と検査 script からの参照は無い
- `scripts/verification/validate-plugin.mjs`: docs の契約の文を文字列で検査する。今回変える file への assertion は `README.md` の索引行と `expression_notation.md` の存在のみ

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `information_structuring/writing_module.md`（新設）、`expression_notation.md`、`case_coverage/presentation.md`、`modify_description_policy.md` | 移植元の成長を、例を置き換えて取り込んだ（前提の一つ目、論点2、論点5） | 移植元の版との差が置き換え（G-101〜G-122）だけであることを file ごとに確かめた。移植元固有の語は 0 件。review で見つけた例の食い違いを論点5のイテレーション1で直した | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |
| `business_specification.md` | §1・§3 から「実装の入口」を外し、§3 に `writing_module.md` への導線を置いた（論点2、論点3） | 外した旧い文が無く、導線が実在の file を指すことを `validate-plugin.mjs` で確かめた | 同上 |
| `information_structuring/README.md` | §8・§9 から「実装の入口」を外し、§4 に `writing_module.md` への導線を置いた（論点2、論点4） | 同上 | 同上 |
| `content_density.md` | 参照 2 箇所と例 3 箇所を `writing_module.md` の名指しへ戻し、同じ出来事を指す例の語を揃えた（論点6） | 「ある構造化標準の草案」が無く、`writing_module.md` を名指すことを `validate-plugin.mjs` で確かめた。語の一致を通読で確かめた | 同上 |
| `documentation_standards/README.md` | `information_structuring/` の行に `writing_module.md` を足した（A-005） | `validate-plugin.mjs` で確かめた | 同上 |
| 配布 version の宣言値 4 箇所と `expectedRelease` | 10.3.1 から 10.3.2 へ（論点8） | `validate-plugin.mjs` が宣言値と期待値の一致を確かめた | [テスト方針](#テスト方針) |
| `scripts/verification/validate-plugin.mjs` | 足した節が残ることと、外した旧い文が戻らないことの assertion を足した（論点9） | root `README.md` の 4 つの command がすべて通った | [テスト方針](#テスト方針) |
| [function-migration-ledger.md](./function-migration-ledger.md)、[verification.md](./verification.md) | 対応表と照合の結果 | `未監査 0 / 未分類削除 0 / 未分類追加 0` | [移行で変えない振る舞いと、意図して変える差分](#移行で変えない振る舞いと意図して変える差分) |

### 設計中に反映する、他の判断を待っている変更

なし

利用者の手元の同期履歴（追跡外の `AGENTS.local.md`）への記録（論点7）は、この作業の記録の更新であり、対象成果物の変更として分類しない。締めくくりの公開の後に行う。

### tasklist・roadmapに載せて実行する変更

なし。変更は docs、検査 script の assertion、version の宣言値で、本番の application の coding、段階を踏む実行、利用者の指定のどれにも当たらない（論点10）。tasklist と roadmap は作らない
