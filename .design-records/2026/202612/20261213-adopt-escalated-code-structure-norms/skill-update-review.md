# skill-update-review の結果

## 構造案の採用前（議論記録の論点1）

対象: `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/caller-contracts.md` の注記の「判断基準:」の二つ目の項目の下に、子の項目を四つ足す（引き渡し入力の 6）。

読んだ file: `task-design` の `SKILL.md` 全文、`templates/outcome-sections/caller-contracts.md` 全文、`templates/outcome-sections/catalog.md` と `README.md` の見出しの構成と `caller-contracts.md` を指す行。他の内部指示（`tasklist-design.md`、`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md`、`wrap-up.md`、他の outcome section）は file の一覧だけを見た。

候補なし。

- 足す子の項目は、既にある判断基準の一つ（引数を理解できるか）の読み違えの形で、新しい工程、状態、完了条件を持たない。
- 変更 case: 引数に何を渡すかの基準を変える時は、この子の項目だけを直す。`caller-contracts.md` の他の判断基準、NG、記述例、`code-structure.md` は直さずに済む。

返却先: この作業の task-design。

## 編集後（task-design、maintenance-plugin-context）

対象と変更:

- `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/caller-contracts.md`: 判断基準の二つ目の項目の下の子の項目四つ（議論記録の論点1）。
- 同 `code-structure.md`: 判断基準の一項目の link 先を `domain_driven_design/core.md` から `domain_driven_design/layers.md` へ変えた（議論記録の論点9）。
- 同 `data.md`: 判断基準「null、空、placeholder、既存値との互換を実装者が決めずに済むか。」の下に、`entity_modeling/table_mapping.md` への案内の子の項目を一つ足した（議論記録の論点15）。
- `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`: 記入の手引き（HTML comment）の参照先を `domain_driven_design/core.md` から `domain_driven_design/` へ変えた（議論記録の論点9）。

読んだ file: `task-design` の `SKILL.md` 全文、編集した三つの outcome section の編集後の全文、`templates/outcome-sections/catalog.md`。`maintenance-plugin-context` は `SKILL.md` 全文と、編集した template の該当の節。他の内部指示は file の一覧だけを見た。

候補なし。

- 三つの outcome section への変更は、どれも既にある判断基準の一項目の下の問いか、参照先の変更で、新しい工程、状態、完了条件を持たない。判断の中身は開発標準（`domain_driven_design/`、`entity_modeling/table_mapping.md`、`object_fields.md`）が持ち、section は問いと案内だけを持つ。
- 変更 case: table の分け方の基準を変える時は `entity_modeling/table_mapping.md` だけを直し、`data.md` の案内は直さずに済む。層の置き場の基準を変える時は `layers.md` だけを直す。
- `maintenance-plugin-context` の template は、記入の手引きの参照先だけが変わり、context の作成・更新の手順と返す範囲は変わらない。

返却先: この作業の task-design。

## 編集後（doc-enricher、escalate-plugin-skill-fix）

対象と変更:

- `plugins/tumeda-dev/skills/task-design/doc-enricher/SKILL.md`: 手順 5 に、「記述へ足す」は変更の種類を決め、足す file は 6 の範囲の照合で決める段落を足した。手順 6 の「やってしまいがちな失敗」と「それをやると何が起きるか」に、読み違えた記述の file を照合せずに選ぶ形と、作業の型を本体の置き場にする形と、例を足した（議論記録の論点17）。
- `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md`: 「引き渡す内容」の受け取った側の扱いに、中身が合意済みでも置き場と置き場に合わせた文面は未合意として扱う段落を足した（議論記録の論点18）。

読んだ file: 二つの `SKILL.md` の全文。内部指示は file の一覧と、`doc-enricher` の `templates/proposal.md`・`place-map.md` の見出しを見た。

候補なし。

- どちらも、既にある手順（`doc-enricher` の手順 5・6、`escalate-plugin-skill-fix` の受け取った側の扱い）の読み違えの形を足したもので、新しい工程、状態、完了条件を持たない。
- 変更 case: 置き場の照合の仕方を変える時は、`naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」と、`doc-enricher` の手順 6 だけを直す。

## 構造案の検討（task-design、議論記録の論点19）

利用者の提案（task-design の Step 3 の 2 を task-design の directory の一つの file に切り出す）を、`skill-update-review` の見方で見た。読んだ file: task-design の `SKILL.md` の Step 3 と、`work_scope.md` の全文。

候補に当たらない。Step 3 の 2 の判断の中身は既に `work_scope.md` にあり、状態と完了は Step 3 の loop のもの、改訂理由（基準の変更）は `work_scope.md` の側で起きる。利用者と、切り出さないと決めた（議論記録の論点19）。

返却先: この作業の task-design。

