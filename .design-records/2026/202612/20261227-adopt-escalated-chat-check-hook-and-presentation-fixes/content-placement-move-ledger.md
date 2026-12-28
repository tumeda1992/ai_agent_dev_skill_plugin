# 置き場の照らし方の移動の記録（論点23・論点24）

[`function_migration_policy.md`](../../../../plugins/tumeda-dev/docs/common_standard/function_migration_policy.md) の 4 に従い、移す前の文を固定し、移した後に全部あることを確かめた記録である。

## baseline

- 移す前の source: commit `19a954a` の `plugins/tumeda-dev/docs/development_standards/naming/core.md` の 194 行目から末尾まで（節「中身を足す前に、名前が約束する範囲に入るかを確かめる」の全体。空でない行 24）。この commit の後、移すまでにこの file は変えていない。
- 方向: `naming/core.md` → `docs/common_standard/content_placement_policy.md`。
- 移す前から合意済みの変更: `naming/core.md` は節があった場所から新しい file を link で指すだけにし、説明の文は置かない（論点23）。
- この節へ依存していた側: `docs/README.md` の「群の置き方」、`docs/development_standards/module.md`、`docs/development_standards/README.md` の module の行、`skills/task-design/doc-enricher/SKILL.md` の手順6、`skills/task-design/task-design/templates/outcome-sections/documentation.md`、`skills/task-design/task-design/prevent-recurring-corrections.md`、`scripts/verification/validate-plugin.mjs`（節の文と link を照らす行）。

## 構造の記録

| source | 役割 | destination | 分類 | 合意 | 確かめ |
| --- | --- | --- | --- | --- | --- |
| `naming/core.md` 194 行目〜末尾 | 節（見出し、照らす理由、範囲を約束する三つ、失敗の形三つと判断の問い、入らない時の三つの選び方、範囲に入る例、照らしても働かない入れ物） | `content_placement_policy.md` の同じ見出しの節 | MOVE（下の 4 行は ADAPT） | 論点23 | 空でない 24 行が、同じ文か下の読み替えの文で、全部 destination にある（script で照らした） |
| — | file の見出しと、範囲と名前の標準との関係を述べる冒頭の二段落 | `content_placement_policy.md` の冒頭 | ADD | 論点23（新しい file に置く。名前の標準から link で指す理由） | 目で確かめた |
| `naming/core.md` の節の本文 | — | 節の見出しと新しい file への link 一行だけを残す | 論点23 | 論点23 | validator が照らす |

## 意味を変えない読み替え（ADAPT）

同じ file の中の節を指していた link を、`naming/core.md` の節を指す link へ読み替えた。指す節と文は変えていない。

| 移す前 | 移した後 |
| --- | --- |
| 「名前は変わらず実態だけが広がるため、命名後のレビューの場面が来ない。」（隣の節を、link なしで指していた） | 「命名後のレビューの場面（`naming/core.md` の「命名後、名前と実態の対応をレビューする」への link）」 |
| `[名前を単独で評価しない](#名前を単独で評価しない)` | `naming/core.md` の「名前を単独で評価しない」への link |
| `[中身が大まかにわかる具体性](#中身が大まかにわかる具体性を備える)` | `naming/core.md` の同じ節への link |
| `[中身が大まかにわかる具体性を備える](#中身が大まかにわかる具体性を備える)` | `naming/core.md` の同じ節への link |
