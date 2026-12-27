# skill-update-review の結果

## 設計時（構造案の採用前、2026-12-27）

- 対象（どれも既存 skill の更新）:
  - `plugins/tumeda-dev/skills/task-design/task-design/`（`wrap-up.md`、`templates/tasklist.md`、`tasklist-design.md`）
  - `plugins/tumeda-dev/skills/task-design/facilitate-discussion/`（`route-to-cause-owner.md`）
  - `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/`（`SKILL.md` の起動gate）
  - `plugins/tumeda-dev/skills/task-design/doc-enricher/`（`SKILL.md` の手順5）
- 構造案（未合意の初稿、`design.md`）: 締めくくりの確認（`wrap-up.md`）に、応答欄を script で全件並べること、表を応答ごとの行にすること、決まりが既にある訂正の分け方、締めくくりの 3 の置き換え（再発防止の案の組の振り返り）、揃えていない行を子論点にすることを足す。実装の終わりにも同じ見直しを、tasklist の雛形の task として置く。件ごとの表から再発防止の案を作る決まりと、構造上の問題を取り合わない決まりを、原因を分ける所（`route-to-cause-owner.md`、`doc-enricher`）に足す。
- 読んだ file:
  - `task-design`: `SKILL.md`（この session で起動した時に読み込んだ全文）、`wrap-up.md` 全文、`tasklist-design.md` 全文、`templates/tasklist.md` 全文、`templates/design.md` 全文。`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md` は、この作業で変えないため file の一覧だけを見た。
  - `facilitate-discussion`: `SKILL.md`（この session で起動した時に読み込んだ全文）、`route-to-cause-owner.md` 全文。他の内部指示（`iteration.md`、`round-trip.md`、`read-discussion.md`、`record-recovery.md`、`resolve-discussion.md`、`split-discussion.md`）は見出しの構成を見た。
  - `escalate-plugin-skill-fix`: `SKILL.md`（起動した時に読み込んだ全文）、`pending-escalations.md` 全文。`integrate-plugin-changes.md` は file の一覧だけを見た。
  - `doc-enricher`: `SKILL.md`（起動した時に読み込んだ全文）。`place-map.md`、`templates/` は見出しの構成を見た。

### 候補: 締めくくりの確認（`wrap-up.md` の「締めくくりの確認」）

- 工程: 議論の記録から利用者の訂正を抜き出して表にし、行ごとに原因と扱う先を決め、再発防止の案を利用者と揃える。
- 持つ判断: 行ごとの原因の種類（2 の二問目の分け方、決まりが既にある時の分け方）、扱う先（文書、skill、保留メモ）、行を並べた振り返り（3 の置き換え）、どの行を子論点にするか。
- 持つ状態: `wrap-up-review.md` の表（応答ごとの行、原因の種類、扱った先）と、子論点の未決・決定。
- 完了条件: 並べた応答の全件に行があり、原因の種類が決められた値であること（script で照らす）、全行の扱う先が決まり、子論点が全部決まったこと。
- 改訂の理由: 訂正の見直し方と再発防止の案の作り方を変える時である。今回の 7 件のうち 6 件（2〜7）がこの理由の改訂である。`wrap-up.md` の他の段（plan 無しの完了と公開、記録を commit に載せる順、plan を実行する前の設計の commit、実行を始めてよいかの確かめ）は、これと別の理由で改訂される。
- 呼ぶ側: 構造案のとおりなら二つになる。設計の終わり（task-design の締めくくり）と、実装の終わり（tasklist の雛形の task。行うのは `tasklist-executor` を起動する側）。
- 当てた変更 case: 「揃えていない行を子論点にしてから保留メモにする」（7）を取り込むと、`wrap-up.md` の「1から3は、三つとも見直してから、出た提案を一度に示す」を直す。構造案では、実装の終わりの task も「同じ形にする」ため、雛形の task が `wrap-up.md` の節を指すか、同じ文を雛形に写すことになる。指す時は、実装の終わりに読む人が、設計の終わりにだけ要る段（plan 無しの公開、実行を始めてよいかの確かめ）と同じ file を読む。写す時は、見直し方を変えるたびに二か所を直す。一方、「plan を実行する前の設計の commit」を変える case では、締めくくりの確認の段は直さない。
- 分ける先: 同じ skill（`task-design`）の内部指示。
  - 読む条件: 設計の締めくくり（`wrap-up.md` から）と、実装の終わり（雛形の task から）。
  - 所有する判断と状態: 上の判断と、`wrap-up-review.md` の表。
  - 親への返却: 見直しの結果（扱った先、子論点の決定、保留メモの path）を、呼んだ側（`wrap-up.md` の次の段、または実装の終わりの task の次の task）へ返す。
  - 別 skill にはしない。二つ目の呼ぶ側も `task-design` の雛形から辿り着き、利用者が単独で起動する具体の要求は今は無い。

### 候補なし

- `task-design` の `SKILL.md`、`tasklist-design.md`、`templates/tasklist.md`: 雛形に足すのは、実装の終わりの task 一つで、上の候補の内部指示を指す。`tasklist-design.md` に足す物があっても、「実装後feedbackと公開action」の一項で、新しい工程ではない。
- `facilitate-discussion` の `route-to-cause-owner.md`: 件ごとの表から再発防止の案を作る決まり（1）は、原因を分類した後に一般則の案を作る段（「一般則と具体ケースの順」）の作り方である。持つ状態は論点の回、完了条件は論点の決定で、同じ file の工程と同じである。当てた変更 case「案の作り方の決まりを変える」で直すのは、その節だけで、「原因を分類する」「決定の後にreviewする」は直さない。
- `escalate-plugin-skill-fix` の `SKILL.md`: 起動gate の判断の問いに、session の記録で答えることを足すだけで、新しい工程ではない。
- `doc-enricher` の `SKILL.md`: 構造上の問題を取り合わない決まり（2）は、手順5 の「読んでいたのに、守れなかった時」の分け方を足すもので、同じ手順の中の判断である。

### 候補を今の作業で切り出すか（2026-12-27）

候補（締めくくりの確認のうち、利用者の訂正を見直す段）は、この作業で task-design の新しい内部指示へ切り出すと決まった（`task-design-discussion.md` の論点1、利用者の「OK」）。`work_scope.md` の一段目で、切り出すかの結論がこの作業の 7 件を書く場所を変えるため、目的の内として扱った。

### この結果を見直す時

- 置き場の議論で、上の他の skill の `SKILL.md` か内部指示に、内部指示を増やす・移す・分ける決定が出た時は、その skill について設計時の review をやり直す。
- `tasklist-executor` の内部指示（`caller-contract.md` 等）を変えると決まった時は、`tasklist-executor` について設計時の review を行う。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261227-adopt-escalated-wrap-up-and-remedy-fixes/`）。候補を今の作業で切り出すかは、task-design が `work_scope.md` で判定し、推奨として議論で合意する。

## 編集後（skill-creator で編集した後、完了の前、2026-12-27）

- 対象: 設計時と同じ skill に、`tasklist-executor` を加えた。どれも既存 skill の更新で、`task-design` には新しい内部指示 `prevent-recurring-corrections.md` を作った。
- 読んだ file（実物）:
  - `task-design`: `prevent-recurring-corrections.md` 全文、`wrap-up.md` 全文、`templates/tasklist.md` の新しい節、`tasklist-design.md` の差分。`SKILL.md` は変えておらず、この session で起動した時に読み込んだ全文を使った。`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md` は変えていないため、file の一覧と行数だけを見た。
  - `facilitate-discussion`: `route-to-cause-owner.md` 全文、`round-trip.md` の差分。`SKILL.md` は起動した時に読み込んだ全文。他の内部指示は file の一覧と行数だけを見た。
  - `doc-enricher`: `SKILL.md` の差分（手順5 に足した段）。全文は、この session で以前に起動した時に読み込んだもの。
  - `escalate-plugin-skill-fix`: `SKILL.md` の起動gate の差分。全文は、起動した時に読み込んだもの。
  - `tasklist-executor`: `caller-contract.md`、`execution-contracts.md`、`implementation-feedback.md` 全文、`SKILL.md` の前半（役割から実行手順まで）全文と後半の見出し・項目。`blocker-resolution.md` は見出しだけを見た。

### 候補なし

- `task-design` の `prevent-recurring-corrections.md`: 四つの段（訂正を表にする、行ごとに原因と扱う先を決める、行を並べて案の組を振り返る、揃えていない行を子論点にする）は、`wrap-up-review.md` の表という一つの状態を共有し、完了条件も一つ（script の終了 code が 0 で、全ての行の扱った先が決まっている）である。改訂の理由も、訂正の見直し方を変える時の一つである。当てた変更 case「原因の種類に値を一つ足す」では、二つ目の段の二問目（と validator の値の一覧）だけを直し、他の段は直さない。
- 設計時の候補を切り出した効果: 当てた変更 case「表に列を一つ足す」では、`prevent-recurring-corrections.md` の「訂正を表にする」と script だけを直し、`wrap-up.md`、tasklist の雛形、`caller-contract.md` は直さない。設計時に見た、実装の終わりの task が `wrap-up.md` を指すか文を写すかの問題は、二つの読む側が同じ内部指示を指す形で無くなった。
- `task-design` の `wrap-up.md`: 残る段（締めくくりの確認の入口と `doc-enricher`、plan 無しの完了と公開、記録を commit へ載せる順、plan を実行する前の commit、実行を始めてよいかの確かめ）は、設計を締めくくる一続きの順で、どれも設計の終わりにだけ読む。当てた変更 case「plan を実行する前の commit の条件を変える」では、その節だけを直す。
- `facilitate-discussion` の `route-to-cause-owner.md`: 足した節は、原因を分類した後に一般則の案を作る段の作り方で、持つ状態（論点の回）と完了条件（論点の決定）は同じ file の他の段と同じである。当てた変更 case「件ごとの表の列を変える」では、その節だけを直す。`round-trip.md` に足した答え方の行の形は、「答え方を毎回添える」の定めの一部である。
- `doc-enricher` の `SKILL.md`: 足した段は、手順5 の状態の分け方の一つで、同じ手順の判断である。
- `escalate-plugin-skill-fix` の `SKILL.md`: 起動gate の三つ目の除外に、除外する誤りと、問いへの答え方を一つずつ足しただけで、新しい工程ではない。
- `tasklist-executor`: 足したのは、起動する側の task の一覧に実装の終わりの見直しを足す文と、`caller-contract.md` の手順の一項（tasklist の節のとおりに行う）だけで、見直しの中身は `task-design` の内部指示が持つ。当てた変更 case「見直しの手順を変える」では、`tasklist-executor` の file を直さない。

### 設計時の review を行わなかった所

設計時の結果の「この結果を見直す時」に、`tasklist-executor` の内部指示を変えると決まった時は、`tasklist-executor` について設計時の review を行うと書いた。論点13 で `caller-contract.md` 等を変えると決めた時に、この review を行わなかった。この編集後の review で `tasklist-executor` を読み、候補が無いことを確かめた。

返却先: この作業の task-design。候補が無いため、今の作業で切り出すかの判定は無い。

## 実装の時の編集後（Phase 1、facilitate-discussion、2026-12-27）

- 対象: `plugins/tumeda-dev/skills/task-design/facilitate-discussion/`（編集後）。変えたのは `scripts/inspect-discussion.mjs` への `listResponses` の追加と `scripts/inspect-discussion.test.mjs` の test の追加だけで、`SKILL.md` と内部指示は Phase 1 では変えていない（`round-trip.md` の「答え方の行の形」は設計中に足した済みの変更）。構造案は `design.md` の「文書以外に作るfileの中身」4。
- 読んだ file: `SKILL.md` は見出しの構成と、helper を指す箇所を確かめた。`read-discussion.md`、`resolve-discussion.md` は見出しの構成と冒頭を確かめた。`iteration.md`、`round-trip.md`、`record-recovery.md`、`split-discussion.md`、`route-to-cause-owner.md` は、設計時と編集後（設計中の変更の review）で全文を読んだ内容から変わっていないため、file の一覧と行数だけを見た。`scripts/inspect-discussion.mjs` は全文。

### 候補なし

- `inspect-discussion.mjs` に足した `listResponses` は、既にある `resolveDiscussion`、`filesFor`、`load` の読み方を使い、議論の記録を読む read-only の helper という同じ役割の中の操作である。新しい判断・状態・完了条件を持たない（応答欄を見つけ、答え方の行の外の文を持つかの印を付けて返すだけで、表への採否は task-design の script が持つ）。
- 当てた変更case「答え方の行の形に合意の語を一つ足す」では、`round-trip.md` の「答え方の行の形」と `listResponses` の `isAnswerForm` だけを直し、`resolveDiscussion` などの他の操作は直さない。当てた変更case「記録の分け方（索引・範囲 file）を変える」では、`filesFor` を直せば `listResponses` も追随し、`listResponses` 側の直しは要らない。

返却先: この作業の tasklist-executor（tasklist の Phase 1）。

## 実装の時の編集後（Phase 2、task-design、2026-12-27）

- 対象: `plugins/tumeda-dev/skills/task-design/task-design/`（編集後）。Phase 2 で足したのは `scripts/validate-wrap-up-review.mjs` と `scripts/validate-wrap-up-review.test.mjs` で、`SKILL.md` と内部指示は変えていない（`prevent-recurring-corrections.md` が script を指す文は設計中に足した済みの変更）。構造案は `design.md` の「文書以外に作るfileの中身」4。
- 読んだ file: `prevent-recurring-corrections.md` 全文と `wrap-up.md` は、設計中と編集後の review で全文を読んだ内容から変わっていないため、行数と script を指す箇所だけを確かめた。`SKILL.md`（972 行）、`tasklist-design.md`、`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md` は、この Phase で変えておらず、見出しの構成と script を指す箇所（`extract-handoff-input.mjs`）だけを確かめた。script は全文を書いた。

### 候補なし

- `validate-wrap-up-review.mjs` は、`prevent-recurring-corrections.md` の「訂正を表にする」段が持つ完了条件（終了 code 0）を機械で照らす道具で、新しい判断・状態を持たない。表の形と照らし方だけを持ち、議論の記録の読み方は `facilitate-discussion` の helper に置いた。
- 当てた変更case「表に列を一つ足す」では、`prevent-recurring-corrections.md` の「訂正を表にする」と script の `columns`・test だけを直す。当てた変更case「原因の種類に値を一つ足す」では、二問目、script の `causeKinds`（`validate-plugin.mjs` が食い違いを止める）だけを直し、他の段は直さない。
- `SKILL.md` の長さ（972 行）は、今回の変更と関係しないため見ていない（行数では判断しない）。

返却先: この作業の tasklist-executor（tasklist の Phase 2）。
