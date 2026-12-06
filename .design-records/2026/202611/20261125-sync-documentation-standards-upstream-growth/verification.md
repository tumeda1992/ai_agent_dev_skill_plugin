# White-box検証結果

対象ledger: [`function-migration-ledger.md`](./function-migration-ledger.md)

## 1. 完了集計

```text
適合 5 / 合意済み追加 55 / 合意済み変更 7 / 明示廃止 0 / 取り込まない（合意済み）2 / 未監査 0 / 未分類削除 0 / 未分類追加 0
```

内訳の索引:

- 適合（`KEEP | ADAPT`）: S-011、S-012、C-CD-001〜C-CD-003
- 合意済み追加（`ADD`、根拠は前提1、論点3、論点4、A-005）: S-001〜S-007、S-013〜S-015、C-WM-001〜C-WM-018、C-EN-001〜C-EN-010、C-PR-001〜C-PR-007、C-MD-001〜C-MD-007、C-BS-004、C-IS-003、C-RD-001
- 合意済み変更（`CHANGE`、根拠は論点2）: S-008、S-009、C-BS-001〜C-BS-003、C-IS-001、C-IS-002
- 取り込まない（前提3、および plugin の例が汎用化済みであること）: S-010、S-016
- 例の置き換え（`ADAPT`）は G-101〜G-123 で、上の各行の verification から辿る

数は各件の evidence へ辿る索引であり、正しさの代替ではない。

## 2. 順方向の照合

移植元の baseline から current までの差分（file 単位）すべてに、移植先の owner か、取り込まない理由がある（ledger §1「移植元の差分の振り分け」）。

取り込んだ新しい範囲（`writing_module.md` の全体、`expression_notation.md` の 3 箇所、`presentation.md` の 2 項目、`modify_description_policy.md` の一文と新しい節）は、移植元の current の文面に、合意した置き換え（G-101〜G-122）を一件ずつ当てて作った。置き換えは、対象の文字列が移植元の文面にちょうど一回現れることを確かめてから当てた。

移植元の current と plugin の完成後を file ごとに比べ、残る差がすべて ledger の記載であることを確かめた。

| 移植先 | 移植元 current との差 | 根拠 |
| --- | --- | --- |
| `information_structuring/writing_module.md` | 35 行。すべて置き換え 32 件に当たる（一行に二件当たる行と、二行にまたがる置き換えがある） | G-101〜G-113 |
| `expression_notation.md` | 前回の追随の汎用化と plugin の tip に加え、小見出しの節の置き換え | 前回の G、baseline の既存差分、G-114〜G-116 |
| `case_coverage/presentation.md` | 前回の汎用化に加え、追記 2 項目の例 3 つ | 前回の G-009〜G-011、G-117〜G-119 |
| `modify_description_policy.md` | 前回の汎用化と導線の削除に加え、新しい節の例と link | 前回の A-004・G-006、G-120〜G-122 |
| `business_specification.md` | 前回の汎用化した例（移植元の例の業務の事実の訂正は取り込まない）と、§3 の導線の一文 | 前回の G-001〜G-005、S-010、C-BS-004 |
| `information_structuring/README.md` | 前回の汎用化と、§4 の導線の一文 | 前回の G、C-IS-003 |
| `content_density.md` | plugin が取り込んだ時の汎用化（通知手段の例、`inventory_summary/`、`order_fulfillment/`、返品と交換）と、今回揃えた語 | baseline の既存差分、G-123 |
| `README.md` | plugin の索引（plugin 固有の標準の行、並び、「標準の置き方」節）。移植元の「この傘の外にある関連標準」節は取り込まない | A-005、S-016 |
| `referent_explicitness.md`、`file_naming.md` | 移植元向けの書き換え | S-016 |

移植元にあって plugin に無い file は 0 件。plugin にあって移植元に無い file は `confidentiality.md`、`stock-and-flow-information.md`、`supplier-consumer-relation.md` で、いずれも plugin 固有の成長であり削除していない。

## 3. 逆方向の照合

`git diff` の削除行 20 行をすべて逆引きした。

| file | 削除行 | 対応する contract |
| --- | --- | --- |
| `README.md` | 1 | C-RD-001（同じ行へ書き足した） |
| `business_specification.md` | 3 | C-BS-001〜C-BS-003 |
| `content_density.md` | 13 | C-CD-001（参照 2 行）、C-CD-002（名指しへ戻した例 4 行）、C-CD-003（語を揃えた 7 行） |
| `expression_notation.md` | 1 | C-EN-002（同じ文を二行に分けて送りを挟んだ） |
| `information_structuring/README.md` | 2 | C-IS-001、C-IS-002 |

追加行も逆引きした。`writing_module.md` は C-WM-001〜C-WM-018、`expression_notation.md` の 162 行は C-EN-001〜C-EN-010、`presentation.md` の 22 行は C-PR-001〜C-PR-007、`modify_description_policy.md` の 38 行は C-MD-001〜C-MD-007、`business_specification.md` の 3 行は C-BS-001〜C-BS-004、`information_structuring/README.md` の 4 行は C-IS-001〜C-IS-003、`content_density.md` の 13 行は C-CD-001〜C-CD-003、`README.md` の 1 行は C-RD-001 に当たる。ledger に載らない追加・削除は 0 件。

二重正本の検査: 旧い「実装の入口」の定義（裏取りの根拠の隔離先）は `business_specification.md` と `information_structuring/README.md` から外れ、新しい定義は `writing_module.md` だけが持つ。`business_specification.md` §3 と `content_density.md` は参照だけを置き、定義を写していない。

## 4. 境界の照合

- 相互リンク: `documentation_standards/` 配下の全 `.md` の相対 link を実体へ解決し、壊れた link は 0 件。
- 委譲先の実在: `writing_module.md` が指す `./README.md` §4・§6、`../expression_notation.md`、`../case_coverage/README.md`、`../core_readers.md` と、`modify_description_policy.md` が指す `./supplier-consumer-relation.md`（「なぜか — 1:N の変更コスト」）、`./information_structuring/README.md` §2 は、plugin の実配置で解決する。
- 依存する側: 「実装の入口」を参照していたのは `documentation_standards/` の中だけで、skill と検査 script からの参照は無かった（設計前調査）。変更後も skill からの参照は無い。
- 同じ出来事の語: 在庫数（`inventory_summary/`、`stock_items/`、`quantity_calculation/`）、注文の履行（`order_fulfillment/`）、返品処理（`returns/`）が、`writing_module.md`、`expression_notation.md`、`content_density.md` で同じ語になっていることを確かめた。

## 5. 情報量と構造の異常signal（§7.4）

plugin baseline から減った行は 20 行で、すべて置き換え（C-BS、C-IS、C-CD、C-EN-002、C-RD-001）であり、章や節を要旨へ畳んだ縮退は無い。
`business_specification.md` §3 は本文が短くなったが、外れた指定（各トピック末尾という置き場所、調査中・レビュー用などの場面の例）は論点2で合意した `CHANGE` であり、根拠を本文と分けて置くことは残り、新しい「実装の入口」への導線も足した。

## 6. 固有情報のself check（`migration.md` MUST）

`documentation_standards/` 全体、この作業の記録（design、discussion、ledger、verification）、`scripts/verification/validate-plugin.mjs` に対し、移植元の社名、repository 名、絶対 path、移植元の path、移植元固有の業務の語、移植元の skill 名、移植元の commit hash を検索し、**0 件**を確かめた。
検索語は公開物に書かない（書くと語そのものを公開することになる）。

## 7. 通常検証

root `README.md` の「変更時の検証と前提」の 4 つの command を実行した。

| command | 結果 |
| --- | --- |
| `node scripts/verification/validate-plugin.mjs` | `plugin validation passed`。最初の実行では、追跡外の `plugins/tumeda-dev/skills/.claude/`（Claude Code が以前の session で作った空の directory）を skill の directory とみなして 1 件落ちた。利用者がこの directory を消した後、作業 tree で通った |
| `node scripts/verification/test-task-design-handoff.mjs` | `task-design handoff tests passed` |
| `node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` | pass 27 / fail 0 |
| `node --test scripts/verification/test-cloud-environment-recovery.mjs` | pass 20 / fail 0 |

`validate-plugin.mjs` には論点9の assertion を足し、配布 version を 10.3.2 へ上げた（論点8）。

## 8. Black-box の確かめ

white-box の後、`document-review` の観点（内容の濃さ、記法、既存記述の直し方、普段の言葉、指示対象）を、変更した docs に当てた。置き換えた例が周りの規則と同じ要点を担っているか（数、規則的な対応、散る分岐、二つの条件の対比、file をまたいだ語の一致、字数）を重点に読んだ。結果は下に記す。

最初の review で、置き換えた例の食い違いが 9 件見つかった。どれも置き換えた語どうし、または置き換えた語と周りの規則の間の食い違いで、移植元の版には無かった（旅行の予約の別の条件の例が規則の反例になる、引当の可否が経路の説明と食い違う、同じ事実を別の語で書く、都度が一括と区別できない、棚卸を相殺として書く、送り状番号の発行元が二箇所で食い違う、返品に当たらない改修の言い方、手順の行の形）。
論点5・論点6を開き直して直しを合意し（task-design-discussion.md の論点5・論点6 のイテレーション1）、置き換えの対応を直して、移植元の版から作り直した。作り直した後、数（7 節、7 file、3 束、改修 3 つ、6 項目、3 経路、4 要素、失敗 3 → 4）、2 方式 × 可否、1 件だけ散る分岐、相殺、二つの条件の対比、file をまたいだ語の一致、字数（約 160 字）を確かめた。

review の指摘のうち直さなかったもの:

- `business_specification.md` §3 の導線の一文が、「実装の入口」を裏取りの根拠の置き場と読ませるという指摘。一文は何を並べるか（叩かれる口）と目的（ユースケースの糸口）を書き、メソッド名を並べることを求めていない。並べ方の制約は `writing_module.md` の「実装の入口」が持つ。
- 移植元の文面に由来する 3 件（`expression_notation.md` の「1 項目が 3 文」が句点で数えると 2 文であること、同じ節の悪い例と良い例が別の話題であること、`writing_module.md` の「置き場は §6」の file が書かれていないこと）。置き換えとは関係なく、移植元の版のまま移した。
