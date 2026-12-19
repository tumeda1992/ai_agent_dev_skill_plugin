# skill-update-review の結果

## 構造案の採用前（task-design の Step 2）

対象: `plugins/tumeda-dev/skills/task-design/facilitate-discussion/`（既存の更新）。構造案は、新しい file・skill を作らず、既にある節（`SKILL.md` の「decisionの境界を判定する」「認識齟齬を原因ownerへ戻す」「合意したdecisionを確定する」、`round-trip.md` の「利用者の指示を優先する」）の決まりに、読み違えの形と判断の問いを足す・直す。置き場の最終は議論記録の論点で決める。

読んだ file: `SKILL.md`、`round-trip.md`、`iteration.md`、`read-discussion.md`、`resolve-discussion.md`、`split-discussion.md`、`record-recovery.md`、`templates/discussion_entry.md`、`templates/internal_record.md`、`templates/proposal-sections/README.md`、`templates/consideration-records/README.md`、`agents/openai.yaml` の全文。`templates/proposal-sections/` と `templates/consideration-records/` の各記入形は file の一覧だけを見た。

### 候補: 原因ownerへのroutingと、決定の後のorigin review

`SKILL.md` の「認識齟齬を原因ownerへ戻す」のうち、認識齟齬に当たるかの判定の後の部分（原因の三つのownerへの分類、一般則と具体の件の順、plugin への控え、一般則を修正案として示すこと、即時反映の後に `doc-enricher` を origin ごとに一度だけ起動する review）。

- 持つ判断: 原因を成果物固有・repository知識・skill のどれへ分類するか。一般則と具体の件のどちらを主の decision にし、どの順で合意するか。`escalate-plugin-skill-fix` へ渡すか。origin review の候補を適用するか、提案するか。
- 持つ状態: 同じ origin の decision について、`doc-enricher` の review を既に一度起動したか（repository知識の分類の時に起動済みなら、それを一回と数える）。
- 持つ完了条件: origin review の結果（適用した候補、提案した候補、候補が無く review 済みであること）が議論記録に保存された。
- 改訂理由: 再発防止の進め方の改善。handler の他の工程（書込みの範囲、scope と親子、論点の選び方、reparent、取下げ、返却前の同期）は、議論記録の保存形と一貫性の理由で改訂され、理由が独立している。今回の 6 件のうち 3・5・6 はこの部分を直す候補であり、前の同じ種類の作業（`.design-records/2026/202612/20261213-adopt-escalated-design-discussion-improvements/` の論点5）も origin review を直した。
- 当てた変更 case: 5（具体の件と一般則の順）を当てると、この部分の段落だけを直す。一般則の論点を具体の件の論点を依存先にして待たせる形は、handler の「scopeと親子関係」の既にある依存先の仕組みを使うだけで、その節は直さずに済む。抱え込みの根拠は、混線の実績ではなく、上の判断・状態・完了条件と独立した改訂理由である。
- 分ける先: 同じ skill の内部指示。
  - 読む条件: handler が、選んだ decision が認識齟齬または修正要求を扱うと判定した時と、consumer が決定を即時反映した後（origin review）。
  - handler に残すもの: 認識齟齬または修正要求に当たるかの判定（全経路で行う）。判定を内部指示へ移すと、判定を誤った時に内部指示が読まれず、分類そのものが起きない。3 の誤りは、この判定の読み違えだった。
  - 親への返却: 分類の結果、立てる一般則の論点と依存先、`escalate-plugin-skill-fix` への受け渡し、origin review の結果。

返却先: この作業の task-design。今の作業で切り出すかは、task-design が `work_scope.md` の二段目で判定し、その判定を推す案として議論記録の論点で合意する。

判定: 今の作業で切り出す。`work_scope.md` の二段目の三つの条件のどれにも当たらないことを推す案とし、利用者が合意した（議論記録の論点1、2026-12-19）。

## 編集後（skill-creator による編集の後、完了の前）

対象: `plugins/tumeda-dev/skills/task-design/facilitate-discussion/`（既存の更新）。議論記録の論点1〜9 の決定を適用した後の実物。

読んだ file: `SKILL.md`、`route-to-cause-owner.md`（新設）、`round-trip.md`、`iteration.md`、`read-discussion.md`、`resolve-discussion.md`、`split-discussion.md`、`record-recovery.md` の全文。`templates/` 配下は今回の編集で変わっておらず（`git diff` で差分なし）、構造案の採用前に読んだ内容のままである。

### 候補なし

- 構造案の採用前の候補（原因ownerへのroutingと、決定の後のorigin review）は、`route-to-cause-owner.md` へ切り出した。`SKILL.md` には、認識齟齬または修正要求に当たるかの判定と、読む条件（「実行経路」と「認識齟齬を原因ownerへ戻す」の冒頭、「合意したdecisionを確定する」の即時反映の文）だけが残る。
- 今回足した決まりは、どれも既にある工程の判断に属し、新しい判断・状態・完了条件を持つ工程を増やしていない。
  - 1（タイトルに並べた対象を一つずつ問う）は「decisionの境界を判定する」の問いを当てる対象を広げた。
  - 2（決定に書く範囲）は「合意したdecisionを確定する」の書き方である。
  - 3（提案の形への指摘も修正要求）は、`SKILL.md` に残した判定の段落に属する。
  - 4（数の指示と読むもの）と 6（案の行へ中身を載せる）は、`round-trip.md` の一往復の組み方と示し方に属する。
  - 5（一般則と具体ケースの順）は `route-to-cause-owner.md` の中で閉じる。
- 当てた変更 case: 5 の順の決まりをもう一度直す改訂を当てると、`route-to-cause-owner.md` の「一般則と具体ケースの順」だけを直し、`SKILL.md` の他の工程（書込みの範囲、scope と親子、論点の選び方、reparent、取下げ、返却前の同期）は直さずに済む。6 の示し方を直す改訂は `round-trip.md` の「答え方を毎回添える」だけで閉じる。

返却先: この作業の task-design。候補が無いため、今の作業で切り出すかの判定は要らない。
