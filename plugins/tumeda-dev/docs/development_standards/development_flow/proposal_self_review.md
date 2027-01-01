# 提案を示す前の自己レビュー

開発の進め方のうち、答えを待つ提案を利用者へ示す前に、書き手が自分の提案に当てる問いを扱う。
問いは、案がすることの種類ごとに表へ並べる。
表の各行は、既にある file の問いを指す。問いの文は、指した先の file が持ち、ここへ写さない。

task-design は、この file を「提案を示す前に当てる物」として facilitate-discussion へ渡す。
議論の記録の check（facilitate-discussion の `inspect-discussion.mjs check`）は、状態が応答待ちの論点がある時に、この file の全文を出す。

## 当て方

答えを待つ提案ごとに、案がすることに当たる行を選び、その行の問いに答えてから示す。
答えで案が変わる所だけを直し、問いに答えたことを示すための文や比べは足さない。

## 案がすることの種類ごとの問い

| 案がすること | 問いのある所 |
| --- | --- |
| 1. 別の作業・後の段・利用者の判断へ回す | [`work_scope.md`](work_scope.md) |
| 2. 決まりの文・失敗例を足す | [`doc-enricher` の「5. repositoryが今どうなっているかを読んで確かめる」](../../../skills/task-design/doc-enricher/SKILL.md#5-repositoryが今どうなっているかを読んで確かめる)、[task-design の `unsolved_problems/README.md`](../../../skills/task-design/task-design/unsolved_problems/README.md) |
| 3. 仕組み（hook、script、確かめる工程、書き手でない読み手）を足す・直す・削る | [facilitate-discussion の `route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」](../../../skills/task-design/facilitate-discussion/route-to-cause-owner.md#再発防止の案を誤りが起きた場面の一つずつから作る)、[task-design の `unsolved_problems/README.md`](../../../skills/task-design/task-design/unsolved_problems/README.md) |
| 4. 前例・既にある作り・前の決定に倣う | [facilitate-discussion の `round-trip.md` の「根拠にする前例を探す」](../../../skills/task-design/facilitate-discussion/round-trip.md#根拠にする前例を探す)、[`making_and_choosing_options.md` の「正しい判断のための問い」](../../think_standards/making_and_choosing_options.md#正しい判断のための問い) |
| 5. 新しい形を作る（操作の印、守り方、手順） | [`making_and_choosing_options.md` の「提案を出す前に確かめる」](../../think_standards/making_and_choosing_options.md#提案を出す前に確かめる) |
| 6. 新しい物を置く・名付ける、既にある物の使い方を変える | [`comparison_with_existing.md`](comparison_with_existing.md) |
| 7. 推さない案を並べる | [`making_and_choosing_options.md` の「補助: 相手の案は、欠けを埋めた一番強い形と比べる」](../../think_standards/making_and_choosing_options.md#補助-相手の案は欠けを埋めた一番強い形と比べる) |

## どの案にも当てる問い

| 当てる所 | 問いのある所 |
| --- | --- |
| 自分で付けた呼び名 | [`everyday_wording.md`](../../documentation_standards/everyday_wording.md) |
| 根拠と比べる基準 | [`making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」](../../think_standards/making_and_choosing_options.md#補助-提案には相手が答えるのに要る情報を全て載せる) |
| chat で示す | [facilitate-discussion の `round-trip.md` の「答え方を毎回添える」](../../../skills/task-design/facilitate-discussion/round-trip.md#答え方を毎回添える) |
