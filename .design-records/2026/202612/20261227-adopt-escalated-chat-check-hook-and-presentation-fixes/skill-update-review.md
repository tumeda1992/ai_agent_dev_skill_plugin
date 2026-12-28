# skill-update-review の結果

## 設計時（構造案の採用前、2026-12-27）

- 対象（どれも既存 skill の更新）:
  - `plugins/tumeda-dev/skills/task-design/facilitate-discussion/`
    - 変える所: `round-trip.md` の「根拠にする前例を探す」と答え方、`iteration.md` の「提案または認識合わせを形にする」、`templates/discussion_entry.md` の `**重さ:**`
    - 足す物: `templates/proposal-sections/` の型、`scripts/` の前の決定を引く script
    - 置き場が未決の物: hook が何を照らし、止められた時にどう直すかの説明、案が作る物の種類ごとのカタログ
  - `plugins/tumeda-dev/skills/task-design/task-design/`（`SKILL.md` の PrepareStep 3 の手順2）
- 構造案（未合意の初稿、[`design.md`](design.md)）:
  - plugin に Stop の hook を足し、論点を示す chat を照らす。
  - 照らす決まりは、既にある内部指示と docs に置く。
  - 前の決定を引く script を足す。
  - 案が作る物の種類ごとのカタログは、専用の skill にするか内部指示にするかが未決である。
- 読んだ file:
  - `facilitate-discussion`:
    - 全文: `SKILL.md`（この session で起動した時に読み込んだ版と、10.5.0 の file が同じことを確かめた）、`iteration.md`、`round-trip.md`、`read-discussion.md`、`record-recovery.md`、`resolve-discussion.md`、`split-discussion.md`、`route-to-cause-owner.md`、`templates/discussion_entry.md`、`templates/internal_record.md`、`templates/proposal-sections/README.md`、`templates/consideration-records/README.md`
    - 一覧と見出しだけ: 他の `proposal-sections/` と `consideration-records/` の file
  - `task-design`:
    - 全文: `SKILL.md`（この session で起動した時に読み込んだ全文、10.5.0）
    - file の一覧だけ: 他の内部指示（`wrap-up.md`、`prevent-recurring-corrections.md`、`tasklist-design.md`、`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md`）。この作業で変えず、変える PrepareStep 3 の手順2 はこれらを読まないため

### 候補: hook に止められた時に直す工程と、hook が照らす項目の一覧

- 工程: hook が応答を止めた時、止めた理由（外れた項目）を読み、当たる決まりを読み直し、議論の記録と chat を直して答え直す。hook が照らす項目の一覧と、各項目が照らす決まりの在りかも持つ。
- 持つ判断: 外れた項目ごとに、議論の記録を直すか（重さの判定した回等）、chat だけを直すか（file 名、番号、答え方の文、記号）。二回目も外れた時の扱い。
- 持つ状態: 止められた応答と、答え直した応答。
- 完了条件: 答え直した応答を hook が照らし直して通ること。または、二回目の扱いで利用者に知らせて通すこと。
- 改訂の理由: hook に照らす項目を足す・変える時。群 3 の保留メモの多くは、この理由で改訂する（[`handoff-input.md`](handoff-input.md) の「合意の範囲」）。`round-trip.md` の一往復の組み方や `iteration.md` の提示の準備は、これと別の理由で改訂される。
- 当てた変更 case: 群 3 で「既定と同じ選択は論点にしない」を照らす項目を足す。
  - `round-trip.md` か `iteration.md` に置いた場合: 一往復の組み方や提示の準備の節の間に、照らす項目の行と直し方を足すことになり、関係しない節と同じ file を直す。
  - 分けた場合: 項目の一覧の file と hook の script だけを直す。
- 分ける先: 同じ skill（`facilitate-discussion`）の内部指示。
  - 読む条件: hook が応答を止めた時（止めた理由の文がこの file を指す）。hook に項目を足す作業の時。
  - 所有する判断と状態: 上の判断と、照らす項目と決まりの在りかの対応。
  - 親への返却: 答え直した後、handler の通常同期へ戻る。
  - 別 skill にはしない。止められるのは facilitate-discussion の論点を示す chat だけで、単独で起動する具体の要求は今は無い。

- 扱い（[論点2](task-design-discussion/task-design-discussion-1-5.md) の決定）: この作業で分ける。分ける先は facilitate-discussion の内部指示でなく、facilitate-discussion の外の、hook の側の説明の file にする。照らす項目の決まりが四つの持ち主に分かれ、facilitate-discussion の中に置くと開発の標準のカタログの行を抱えるためである。置き場と名前は論点17 で決める。facilitate-discussion には一行の導線だけを足す。

### 候補: 案が作る・変える物の種類ごとのカタログを当てる工程

- 工程: 案に、repository に無い名前や既にある列の名前が出た時、または論点が操作フローを変える時、当たる種類を選び、その種類の照らす既にある物と当たる標準をその往復で開き、対応の表を案に書く。カタログに無い種類なら、照らす物をその場で挙げて検討記録に書く。作業の後、その一覧をカタログへ足す。
- 持つ判断: 当たる種類、照らす物の一覧（カタログに無い時はその場の一覧）、対応の表の中身。
- 持つ状態: 検討記録に書く、照らした物の一覧と対応の表。作業の後にカタログへ足す一覧。
- 完了条件: 当たる種類の物を、その往復で全部開き、案に対応の表があること（hook が照らす）。
- 改訂の理由: 種類と照らす物の型を足す・直す時（作業ごとに、カタログに無い種類が出るたびに足す）。`iteration.md` の「判断材料を確かめ、検討記録を育てる」の他の決まりや、task-design の PrepareStep 3 の他の手順は、これと別の理由で改訂される。
- 当てた変更 case: 新しい外部 service を足す作業で、カタログに無い種類「外部 service」が出て、作業の後にカタログへ足す。
  - `iteration.md` か task-design の `SKILL.md` に置いた場合: 提示の準備の段か設計前調査の段の間に、種類の行を一つ足す。足すたびに、関係しない段と同じ file を直す。
  - 分けた場合: カタログの file だけを直す。
- 分ける先: 内部指示。どの skill に置くか（`facilitate-discussion` か `task-design` か）は、置き場の議論で決める。
  - 読む条件: 案を形にする時（`iteration.md` から）。設計前調査で類似実装を探す時（task-design の PrepareStep 3 から）。
  - 所有する判断と状態: 上の判断と状態。
  - 親への返却: 照らした物と対応の表を検討記録と案に書いた後、案を形にする段へ戻る。
  - 別 skill にするかは、[`handoff-input.md`](handoff-input.md) の 2 で plugin repository の議論で決めるとされた。今わかっている呼ぶ側は二つ（facilitate-discussion の案を形にする段、task-design の設計前調査）で、どちらも task-design の流れの中にある。利用者が単独で起動する具体の要求は、今は無い。

- 扱い（[論点3](task-design-discussion/task-design-discussion-1-5.md) の決定）: この作業で分ける。分ける先は内部指示でなく、plugin の開発の標準（`docs/development_standards/development_flow/` の新しい file）にする。facilitate-discussion は議論を進めて記録する skill で開発に閉じておらず、task-design だけに置くと、実装の後の feedback の議論で使う分が task-design の受け持つ範囲から外れるためである。file の名前と中身、各所からの指し方は論点22 で決める。

### 候補なし

- `round-trip.md` の「根拠にする前例を探す」: 前の決定を script が引く形に変えても、推す案の根拠を探し、重さ（利用者の前提への依存）を決める同じ段である。持つ状態（論点の回の検討記録）と完了条件（最初の案を示す時）も、同じ file の論点の扱いと同じである。当てた変更 case「探す語の取り方を変える」では、script とこの節だけを直す。
- `iteration.md` の「提案または認識合わせを形にする」: 仮の名前の決まりを足すのは、提案を形にする時の判断の一つで、新しい工程ではない。
- `templates/discussion_entry.md`: `**重さ:**` に判定した回を足すのは、保存形の一欄の形を変えるだけである。
- `templates/proposal-sections/`: データの例の型は、既にある型と同じく一つの file に置き、`README.md` の一覧に一行足す。今の構成のとおりである。
- task-design の `SKILL.md`: PrepareStep 3 の手順2 は、`round-trip.md` の節を指す一文を直すだけで、新しい工程ではない。

## 設計時（論点22 の決定の後、2026-12-28）

[論点22](task-design-discussion/task-design-discussion-21-25.md) の決定が、task-design の内部指示 `wrap-up.md` に締めくくりの一段を足し、tasklist-executor の内部指示 `implementation-feedback.md` と task-design の `SKILL.md` に渡す物を一つずつ足す。上の「この結果を見直す時」の一つ目（他の skill に内部指示を増やす決定が出た時）に当たると読み、設計時の review を行った。

task-design の `SKILL.md` は、汎用 skill の内部指示を増やす決定を合意する前に review を行うと定める。この review は論点22 に合意した後に行った。論点22 の案を示す前に、上の条件に照らしていなかった。結果が候補なしのため、論点22 の決定は変えない。

- 読んだ file:
  - 全文: task-design の `wrap-up.md`、`SKILL.md`（10.5.0）。tasklist-executor の `implementation-feedback.md`。
  - 見出しだけ: tasklist-executor の `SKILL.md`。変える `implementation-feedback.md` の、facilitate-discussion へ渡す物の一行は、`SKILL.md` の他の節を読まないため。
- 候補なし:
  - `wrap-up.md`: 足すのは、カタログに無い種類の一覧を、種類と照らす物の型は `escalate-plugin-skill-fix` へ、repository の path は `maintenance-plugin-context` へ渡す一段である。持つ状態（検討記録の一覧）と完了条件（締めくくりの確認を終える時）は、同じ節の `doc-enricher` の段と同じである。当てた変更 case「カタログへ足す時期を、論点の決定の時に早める」では、この一段だけを直し、他の節を直さない。
  - `implementation-feedback.md`: facilitate-discussion へ渡す物の一覧に、カタログを一つ足すだけで、新しい工程ではない。
  - task-design の `SKILL.md`: 「`facilitate-discussion`へ渡す設計context」の一覧に、カタログと repository の文脈の節を一つ足すだけで、新しい工程ではない。
- 候補の扱いの更新: 上の「案が作る・変える物の種類ごとのカタログを当てる工程」の、作業の後にカタログへ足す担当は、論点22 で task-design の締めくくりに置くと決めた。実装の後の feedback の議論で出た種類は、論点29 で決める。

### この結果を見直す時

- 置き場の議論で、上の他の skill（`task-design` の内部指示、`doc-enricher` 等）に、内部指示を増やす・移す・分ける決定が出た時は、その skill について設計時の review を行う。
- hook の script を `facilitate-discussion` の `scripts/` 以外に置くと決まった時は、置いた先の skill について設計時の review を行う。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/`）。候補を今の作業で切り出すかは、task-design が `work_scope.md` で判定し、推奨として議論で合意する。

## 設計時（論点26 の決定の後、2026-12-28）

- 論点26 の決定は、`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` の `## task-design` に節を一つ足す。雛形の節の追加で、汎用 skill の内部指示の file を増やす・移す・分ける決定ではないため、構造案の採用前の review の条件に当たらない。
- 論点27・論点28・論点29 の決定は、docs の新しい file の名前、カタログの表の一行、tasklist の雛形の「実装の終わりの見直し」への task の一行で、汎用 skill の内部指示の file を増やす・移す・分ける決定ではないため、構造案の採用前の review の条件に当たらない。
- 論点12・論点15 の決定は、既にある docs の節の書き換えと、既にある提案の型・`route-to-cause-owner.md` への節と表の形の追加で、汎用 skill の内部指示の file を増やす・移す・分ける決定ではないため、構造案の採用前の review の条件に当たらない。論点34 は hook の照らす項目の決定で、skill の内部指示を変えない。
- 論点33 の決定は、`route-to-cause-owner.md` の既にある節を書き直す決定で、汎用 skill の内部指示の file を増やす・移す・分ける決定ではないため、構造案の採用前の review の条件に当たらない。論点35・論点37 は取り下げた。
- 論点14 の決定は、facilitate-discussion の提案の型（`templates/proposal-sections/`）に file を一つ足す。型の一覧に並ぶ表示の型の追加で、内部指示の工程を増やす・移す・分ける決定ではないため、構造案の採用前の review の条件に当たらない。論点13・論点36 は既にある docs と内部指示の文の追加と書き直しである。

## 編集後（設計の中で適用した後、2026-12-28）

- 対象（どれも既存 skill の更新）:
  - `facilitate-discussion`: `route-to-cause-owner.md`、`round-trip.md`、`iteration.md`、`templates/discussion_entry.md`、`templates/proposal-sections/`（`README.md`、`compact-options.md`、`detailed-options.md`、新しい `stored-data-rows.md`）
  - `task-design`: `SKILL.md`、`wrap-up.md`、`templates/tasklist.md`
  - `tasklist-executor`: `implementation-feedback.md`
  - `maintenance-plugin-context`: `templates/tumeda-dev-plugin-context.md`
- 除いた変更: `doc-enricher/SKILL.md`、`task-design/prevent-recurring-corrections.md` の link、`task-design/templates/outcome-sections/documentation.md` は、指す先を `naming/core.md` から `docs/common_standard/content_placement_policy.md` へ移しただけで、移した節の文は一字も変えていない（[`content-placement-move-ledger.md`](content-placement-move-ledger.md)）。`prevent-recurring-corrections.md` の「件」「手当て」の書き直しは、`route-to-cause-owner.md` の節の名前と語に揃えただけで、工程を変えていない。
- 読んだ file:
  - 全文: `route-to-cause-owner.md`、`round-trip.md`、`wrap-up.md`、`tasklist-executor/implementation-feedback.md`、`templates/proposal-sections/` の変えた四つ、`templates/discussion_entry.md` の変えた二つの節
  - 変えた節と見出しの全体: `iteration.md`（「提案または認識合わせを形にする」）、task-design の `SKILL.md`（「`facilitate-discussion`へ渡す設計context」。この session で起動した時に読み込んだ全文、10.5.0）、tasklist-executor の `SKILL.md`（見出しだけ。変えた `implementation-feedback.md` の一文は、`SKILL.md` の他の節を読まないため）、雛形の `## task-design`
  - `facilitate-discussion/SKILL.md` は、この適用で変えていない。設計時の review で全文を読んだ。

### 候補なし

- `route-to-cause-owner.md`: 書き直した節は、原因の分類の後に再発防止の案を作る、同じ工程の手順である。持つ状態（提案の検討記録）と完了条件（場面ごとの確かめを書いた案を示す時）は、書き直す前の節と同じである。当てた変更 case「仕組みを作る案で、挙げる場面の種類を足す」は、この節の手順1 だけを直す。
- `round-trip.md`: 判定した回と横展開の印は、重さを判定し直す段と、回を重ねた論点を組む段の、それぞれの記録の仕方である。新しい判断・状態・完了条件を持たない。
- `iteration.md`: 仮の名前の段落は、提案を形にする時の判断の一つで、新しい工程ではない（設計時と同じ）。
- `templates/discussion_entry.md`、`templates/proposal-sections/`: 保存形の欄と、型の一覧に並ぶ表示の型である。`stored-data-rows.md` は、既にある型と同じく一つの file で、`README.md` の一覧に一行足しただけである。
- `wrap-up.md`、task-design の `SKILL.md`、`templates/tasklist.md`、`implementation-feedback.md`: 設計時（論点22 の決定の後）の判断のとおり、既にある段と一覧への一つずつの追加である。カタログを当てる工程は、設計時の候補の扱い（論点3）のとおり、plugin の開発の標準 `comparison_with_existing.md` へ分けた。
- `maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`: `## task-design` に、repository ごとの path を書く節を一つ足しただけで、雛形の工程（instance の作り方、選択的読取）を変えない。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes/`）。


## 実装の時の編集後（Phase 1）

前の決定を引く script（`facilitate-discussion/scripts/search-past-decisions.mjs`）と、`round-trip.md` の「根拠にする前例を探す」の 3、task-design の `SKILL.md` の PrepareStep 3 の手順2 の最後の箇条を書き換えた後に、`skill-update-review` の見方（独立した判断・状態・完了条件・改訂理由を持つ工程を抱え込んでいないか）で読んだ。

- 読んだ file: 編集後の `round-trip.md` の「根拠にする前例を探す」の節、task-design の `SKILL.md` の PrepareStep 3、`search-past-decisions.mjs`。
- 候補なし:
  - `round-trip.md` の 3: script の走らせ方と、検討記録に節を置く条件を足したが、持つ状態（論点の最初の回の検討記録の節）と完了条件（最初の案を示す時）は、同じ節の 1・2 と同じである。当てた変更 case「語の取り方を変える」では script と test だけを直し、この節を直さない。
  - task-design の `SKILL.md` の箇条: 走らせる script と、倣う決定を根拠に名指すことを足しただけで、新しい工程ではない。
  - script は node の標準 module だけで読取専用であり、判断（使う・関係しない）は書き手が持つ。

## 実装の時の編集後（Phase 6）

facilitate-discussion の `SKILL.md` の不変条件へ一行（hook が照らすことと、止められたら説明の file を読むこと）を足し、`round-trip.md` と `route-to-cause-owner.md` の決まりのそばへ、hook が照らすことを書いた一行を足した後に、`skill-update-review` の見方で読んだ。

- 読んだ file: 編集後の `SKILL.md` の不変条件の節、`round-trip.md` の三か所、`route-to-cause-owner.md` の節。
- 候補なし: どれも既にある決まりへの導線の一行で、新しい判断・状態・完了条件を持つ工程を足していない。止められた時の直し方と項目の一覧は、論点2 の決定のとおり facilitate-discussion の外の hook の説明の file が持ち、facilitate-discussion は一行の導線だけを持つ。当てた変更 case「群 3 で項目を足す」では、hook の説明の file と script と、決まりのそばの一行だけを直し、`SKILL.md` の他の節を直さない。

## 実装の時の編集後（論点1・論点2 の直し、Phase 1・Phase 2・Phase 8）

- 対象: `facilitate-discussion/round-trip.md` の「根拠にする前例を探す」の 3（前の決定を引く script を走らせる形に、`--root` と `--exclude` を足した）。`task-design/SKILL.md` は、この回は変えていない。
- 読んだ物: `round-trip.md` の 3 の変更後の全文、`search-past-decisions.mjs` の `--exclude` の解き方。
- 結果: 候補なし。足したのは、既にある手順（script を走らせる）の command の形だけで、独立した判断・状態・完了条件・改訂の理由を持つ工程は増えていない。

## 実装の後の編集後（起動する側が通し直した、2026-12-28）

上の「実装の時の編集後」の三つの節は、`tasklist-executor` が skill を起動せずに、変えた節だけを読んで書いた。`skill-update-review` は対象 skill の全体を読むことを求めるため、起動する側が skill を起動して通し直した。

- 対象と段階: facilitate-discussion と task-design の、実装の後の実物（branch の plugin）。編集後。
- 読んだ file:
  - facilitate-discussion: `SKILL.md`（インストール済みの版との差分が、不変条件の一行だけであることを確かめた）、`round-trip.md`、`iteration.md`、`route-to-cause-owner.md`、`read-discussion.md`、`resolve-discussion.md`、`split-discussion.md`、`record-recovery.md` の全文。`templates/` は、保存形と表示の型の file で工程を持たないため、見出しを確かめた（`discussion_entry.md`、`proposal-sections/README.md`、`consideration-records/README.md`）。
  - task-design: `SKILL.md`（インストール済みの版との差分が、PrepareStep 3 の手順2 の箇条と、文書の一覧のカタログの一行だけであることを確かめた）、`wrap-up.md`、`prevent-recurring-corrections.md`、`tasklist-design.md`、`roadmap-design.md`、`codex-design-process.md`、`work-handoff-contracts.md` の全文。`templates/` は見出しを確かめた（`outcome-sections/README.md`、`tasklist.md`）。
- 当てた変更 case:
  1. 前の決定を引く script の出し方を変える（上位 10 件を 5 件にする）。直すのは、script と hook と、`round-trip.md` の「根拠にする前例を探す」の 3 の一文である。task-design の `SKILL.md` の箇条は「script の形は `round-trip.md` の 3 と同じ」と指すため、直さない。`round-trip.md` の重さの判定、組の作り方、返事の振り分けは直さない。前例を探す段は、重さの「利用者の前提への依存」と仮決めの根拠を探す段の一部で、同じ節の 1・2 と同じ時点に読まれ、独立した状態と完了を持たない。
  2. hook が照らす項目を一つ足す。直すのは、hook の説明（`hooks/validate-topic-presentation.md`）、script、決まりの file のそばの一行である。facilitate-discussion の `SKILL.md` の一行は説明の file を指すだけで、直さない。
  3. 設計の途中で commit を促す論点の数え方を変える（task-design の `SKILL.md` の §4 の段落）。直すのはその段落だけで、他の工程は直さない。この段落は、決定の反映と再評価の切れ目で走る外側の loop の一段で、数える物は git の差分から毎回導き、別に持つ状態は無い。完了は commit で、loop はそのまま続く。独立した工程として切り出す候補にしない。
- 結果: 候補なし。
- 返却先: この作業の tasklist の実行（起動する側）。保存先: この file。

