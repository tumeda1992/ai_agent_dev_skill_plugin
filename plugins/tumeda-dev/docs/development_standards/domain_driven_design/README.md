# ドメイン駆動設計

ドメイン駆動設計を採用する repository で、code をどう分け、新しい code をどこへ置くかの判断基準。

この群の標準を当てるのは、repository の context instance（`.agents/skills/tumeda-dev-plugin-context.md`）の `## task-design` にある `### ドメイン駆動設計の採用` が、採用を宣言している repository だけである。宣言が無い repository には当てない。

当てる時は、宣言が指す文書（その repository の module・directory と、[layers.md](./layers.md) の「層ごとに置くもの・置かないもの」の四つの層の対応）を先に読む。その repository の directory を四つの層へ対応づけてから、この標準を使う。

entity の切り方と名付け方は [entity_modeling/](../entity_modeling/README.md) と [naming/](../naming/README.md) が持つ。

## 各 file の守備範囲

file は、読み手がその file を開く場面で分けている。中身を足す時は、その中身を読む場面の file に置く。どの file の場面にも当たらなければ、新しい file を作る。

- [adoption.md](./adoption.md) — 採用していると言える三つの状態と、その恩恵（何のためか）。正統に則っているかは論点にしない。採用しているかを判断する時、指摘を論点にするかを決める時に開く。
- [layers.md](./layers.md) — 層ごとに置くもの・置かないもの、新しい code の置き場の決め方、層で書いた失敗。code の置き場を決める時に開く。
- [module_agreement.md](./module_agreement.md) — module の追加・分割・名前・境界を、設計で合意してから作ること。module を足す・分ける設計の時に開く。
- [external_services.md](./external_services.md) — 外の service を呼ぶ code（依頼を組む code、応答を読む code）の置き場。外の service を呼ぶ code の置き場を決める時に開く。
