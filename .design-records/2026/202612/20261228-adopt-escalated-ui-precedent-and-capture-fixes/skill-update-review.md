# skill-update-review の結果

## 設計時（構造案の採用前、2026-12-29）

置き場を論点ごとに決める前に、置き場の候補になる四つの skill に当てた。どの構造案も、既にある file の既にある節に文か節を足すもので、内部指示を移す・分ける案は無い。

読んだ file（plugin 10.6.0 の install 先の写し。plugin repository の `main` と同じ版）:

- `application-ui-design-screens`: `SKILL.md`、`draw-and-check-mockups.md`（この skill の内部指示の全て）
- `facilitate-discussion`: `SKILL.md`、`round-trip.md`、`iteration.md`、`route-to-cause-owner.md`、`resolve-discussion.md`、`read-discussion.md`、`record-recovery.md`、`split-discussion.md`、`templates/discussion_entry.md`、`templates/consideration-records/` の `README.md`・`judgment.md`・`diagnosis.md`、`templates/proposal-sections/README.md`。`templates/` の残りの雛形（提案の型ごとの file、検討記録の他の型）と `scripts/` は読んでいない
- `visual-inspector`: `SKILL.md`、`example/inspect.mjs`。`example/result.md` は読んでいない
- `maintenance-plugin-context`: `SKILL.md`、`templates/tumeda-dev-plugin-context.md`。`temporary-overrides.md`・`plugin-version.md` は見出しの構成だけを読んだ

結果: 四つとも候補なし。

- `application-ui-design-screens`
  - `SKILL.md` は、方針（七つの節）と段1〜3・5・6 の対話を持つ。見本を描いて確かめる段4 は、既に `draw-and-check-mockups.md` へ分かれている。
  - 当てた変更 case「操作の近道を足す時の問いを足す」（提案1）で直すのは、段2 の「画面からする操作」の箇条か、方針の新しい節だけ。「操作の印の形を慣習で確かめる問いを足す」（提案3）で直すのは、方針の新しい節、段4 の本文、`draw-and-check-mockups.md` の「描く」のどれか一か所。他の段と方針の節は直さない。
- `facilitate-discussion`
  - `SKILL.md` は、論点の選び方、scope と親子、原因の振り分け、変更の権限、決定の確定、reparent、取り下げ、記録の同期を持つ。一往復の組み方は `round-trip.md`、提示と応答は `iteration.md`、原因の分類と決定の後の review は `route-to-cause-owner.md` へ既に分かれている。
  - 当てた変更 case「前例を根拠にする時の確かめを足す」（提案2）で直すのは、`round-trip.md` の「根拠にする前例を探す」だけ。重さの付け方、組の数、返事の振り分けは直さない。
  - `SKILL.md` の reparent の手順は、固有の確かめ（一親、循環の禁止）と、親の status の同期を持つ。ただ、確かめの決まりは「scopeと親子関係」の節と共有しており、reparent の手順を直す変更は、親子の決まりの節も一緒に直す。分けると親子の決まりが二か所に分かれるため、候補にしない。
- `visual-inspector`
  - `SKILL.md` は、入力、repository 固有入力、実行手順、設計の見本を撮る依頼、Codex の受け渡し、禁止事項、手本の例を持つ。
  - 当てた変更 case「撮影で押す操作が外へ書き込む時に差し替える工程を足す」（提案4）で直すのは、repository 固有入力の必要な節の一覧、実行手順の一段、手本の例への添え書きである。設計の見本を撮る依頼（app を起動しない）と Codex の受け渡しは直さない。直す三か所は、どれも動いている app を撮る一つの流れの部分であり、別の判断・状態・完了を持つ工程ではない。
- `maintenance-plugin-context`（雛形）
  - 当てた変更 case「`visual-inspector` の節に欄を一つ足す」で直すのは、雛形の `## visual-inspector` の下だけ。`SKILL.md` の「選択的読取」の表は `共通` の項目の表であり、consumer の節の中の欄を足しても直さない。

## 設計時（論点21 の採用前、2026-12-31）

論点21 の提案0 で、`facilitate-discussion` の `SKILL.md` の「実行経路」に、会話の要約の後に手順の file を読み直す時点を足す案（a）を推す前に当てた。比べる案には、`SKILL.md` に開く標準の一覧も書く案（b）がある。

読んだ file（plugin repository の branch の写し。`SKILL.md` は 10.6.0 の install 先の写しと同じ）:

- `SKILL.md`、`round-trip.md`、`iteration.md`、`route-to-cause-owner.md`、`resolve-discussion.md`、`read-discussion.md`、`record-recovery.md`、`templates/discussion_entry.md`、`templates/consideration-records/README.md`、`templates/proposal-sections/README.md`。`split-discussion.md` は一部だけを読んだ。
- このうち `resolve-discussion.md`、`read-discussion.md`、`record-recovery.md`、`split-discussion.md`、`templates/consideration-records/README.md` は、2026-12-31 の会話の要約の前に読んだ。要約の後には、`SKILL.md`、`iteration.md`、`round-trip.md`（1〜205 行）、`route-to-cause-owner.md`、`templates/discussion_entry.md`、`templates/proposal-sections/README.md` を読み直した。

結果: 候補なし。

- 当てた変更 case「要約の後に手順の file を読み直す時点を足す」で直すのは、`SKILL.md` の「実行経路」の 136〜138 行の段落だけ。手順の file（`iteration.md`、`round-trip.md`）と、論点の選び方・決定の確定・記録の同期は直さない。
- この時点を内部指示へ分けると、要約の後に、読み直す時点そのものが読めなくなる。要約の後も文脈に付くのは `SKILL.md` の本文だけである。分ければ入口の読む時点が欠けるため、候補にしない。
- b の一覧は、手順の file が名指す標準の写しで、独立した判断・状態・完了を持つ工程ではない。切り出しの候補ではなく、論点21 の比べる基準2（一か所に書くか）で比べる。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点38・39 の適用、2027-01-01）

対象: `share-work-in-progress/SKILL.md`（実行workflow の頭に二文）、`task-design/tasklist-design.md`（実装後feedbackと公開action に一行）、`task-design/wrap-up.md`（公開の段落に一文）、`escalate-plugin-skill-fix/integrate-plugin-changes.md`（main へ取り込む の頭に一文）。

結果: 候補なし。どれも、共有の文書（`branch_pr_issue.md` の節）を引く一文で、独立した判断・状態・完了条件を持つ工程を足していない。型の中身と承認の決まりは共有の文書が持ち、各手順は始めに型を決めて従うだけである。

## 編集後（論点36 の適用、2027-01-01）

対象: `facilitate-discussion/iteration.md`（「判断材料を確かめ、検討記録を育てる」の最初の段落）、`facilitate-discussion/SKILL.md`（「入力」に一段落）、`task-design/SKILL.md`（§4 の一項目）。共有の文書 `comparison_with_existing.md` の「比べ方」も直したが、skill の内部指示ではない。

読んだ file: `facilitate-discussion` の `SKILL.md`、`iteration.md`、`route-to-cause-owner.md`、`templates/discussion_entry.md`（いずれも 2027-01-01 の会話の要約の後に読んだ）。`task-design/SKILL.md`（同じく要約の後に起動し直して読んだ）。

結果: 候補なし。

- 当てた変更 case「回ごとに読む物の決め方を変える」で直すのは、`comparison_with_existing.md` の「比べ方」だけで、facilitate-discussion と task-design の skill は直さない。決め方を、渡す側の文書に置いたためである。
- facilitate-discussion に足したのは、渡された文書を読む時点と、記録の冒頭の節に書く入力だけで、独立した判断・状態・完了条件を持つ工程ではない。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 設計時（論点41 の採用前、2027-01-01）

論点41 の提案0 で、`facilitate-discussion` の `SKILL.md` の「責務境界」の一覧を新しい内部の file（`scope.md`、仮の名前）へ移し、扱わない物と対処を足す案（a）を推す前に当てた。比べる案には、file を作らず `SKILL.md` の節を書き換える案（b）がある。

読んだ file: `SKILL.md`、`iteration.md`、`route-to-cause-owner.md`、`templates/discussion_entry.md`（いずれも 2027-01-01 の会話の要約の後に読んだ）。`read-discussion.md`、`resolve-discussion.md`、`split-discussion.md`（一部）、`record-recovery.md` は、前の回の review（2026-12-31）の後に変わっていないことを git の履歴で確かめ、その時の読み取りを使った。`round-trip.md` は、その後に論点20・22・24 の commit（`e9a9fb1`、`32b821b`、`427f7d0`）で変わったため、その差分（hook を指す三文の削除、示す論点の名指し方の四文、前の決定の節の一文の書き換え）を読んだ。どれも既にある節の中の文で、工程を足していない。

結果: 候補なし。

- 扱う物・扱わない物の一覧は、独立した判断・状態・完了条件を持つ工程ではなく、この skill の範囲を書く参照である。分けても、入口の gate・状態・返却は欠けない。
- 当てた変更 case「使う側が持つ物を一つ足す」で直すのは、`scope.md` の表の一行と、`SKILL.md` の「責務境界」の要点の一語である。手順の file は直さない。
- 扱わない物の名前まで内部の file へ移すと、要約の後に `SKILL.md` の本文からそれが消える（論点21 の review と同じ理由）。a は名前を `SKILL.md` に残す形で、この点を満たす。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点41 の適用、2027-01-01）

対象: `facilitate-discussion/SKILL.md`（「責務境界」を要点と案内の三文にした）、`facilitate-discussion/scope.md`（新しい内部の file）。

結果: 候補なし。設計時の review と同じく、`scope.md` は扱う物・扱わない物と対処を書く参照で、独立した判断・状態・完了条件を持つ工程ではない。扱わない物の名前は `SKILL.md` に残した。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点42 の適用、2027-01-01）

対象: `facilitate-discussion/scope.md` の名前を `facilitate-discussion/responsibility-boundary.md` に改め、`facilitate-discussion/SKILL.md` の「責務境界」の案内の link を直した。

結果: 候補なし。名前と案内の link だけを変え、`SKILL.md` と内部の file の中身と構造は、論点41 の適用の後の確認と同じである。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点44 の適用、2027-01-01）

対象: `facilitate-discussion` に、入力「提案を示す前に当てる物」、議論の記録の節 `## 提案を示す前に当てる物`、`check` の出力の `apply_before_presenting`、示す前に `check` を走らせて当てる工程を足した（`SKILL.md` の「入力」、`iteration.md` の「保存した回を提示可能にする」、`read-discussion.md` の「判断に使う版を固定して読む」の 2、`responsibility-boundary.md` の「扱わない物」の表、`scripts/inspect-discussion.mjs`）。

読んだ file: 変えた四つの md の変えた節と、`responsibility-boundary.md` の全文、`SKILL.md` の節の構成、`scripts/inspect-discussion.mjs` の `check` の全体。ほかの内部の file は、論点41 の適用の後の review から変えていない。

結果: 候補なし。足した工程は、示す前の保存と同期（`iteration.md` の「保存した回を提示可能にする」）の一部で、独自の状態も完了条件も持たない。何を当てるか、どう当てるかは使う側の file が持つため、表を直す変更（行を足す等）は facilitate-discussion の file を直さない。出力の欄の名前を変える変更 case では、`SKILL.md`・`iteration.md`・`read-discussion.md`・script と test を直す。これは script の出力を名指す所を直すだけで、ほかの処理を直す必要は出ない。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点32 の適用、2027-01-01）

対象: task-design の `SKILL.md` の §4 の「`facilitate-discussion`へ渡す設計context」に、表の file（`docs/development_standards/development_flow/proposal_self_review.md`）を「提案を示す前に当てる物」として渡す一行を足した。

読んだ file: `SKILL.md` の §4 の「`facilitate-discussion`へ渡す設計context」の節の全体と、`SKILL.md` の節の構成。
ほかの内部の file（`tasklist-design.md`、`roadmap-design.md`、`wrap-up.md`、`work-handoff-contracts.md`、`codex-design-process.md`、`prevent-recurring-corrections.md`）は、今回変えず、足した一行から呼ばれない。

結果: 候補なし。足した行は、渡す context の箇条の一つで、「提案を書く前に読む物」の行と同じ形であり、独立した判断・状態・完了条件を持つ工程を足していない。
表の行を足す・直す変更 case では、表の file だけを直し、task-design の `SKILL.md` は直さない。表の file を移す・名前を変える変更 case では、この一行の link と path だけを直す。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点34 の適用、2027-01-02）

対象:

- `doc-enricher` の `SKILL.md` の手順5: 「指示で直せることと、構造上の問題を分ける」の段落の最後の文を、機械で止める案を作る前に解けていない問題の記録の「いつ読むか」を当てる二文に置き換えた。
- `escalate-plugin-skill-fix` の `SKILL.md` の起動gate の三つ目: 機械で止める案を提案として扱うかを、`doc-enricher` の手順5 へ預ける文にした。
- task-design の `prevent-recurring-corrections.md`: 「行を並べて、再発防止の案の組を振り返る」に、記録の「いつ読むか」を当てる段落を足した。

読んだ file: `doc-enricher` の `SKILL.md` の全文、`escalate-plugin-skill-fix` の `SKILL.md` の全文、`prevent-recurring-corrections.md` の全文、task-design の `SKILL.md` の節の構成。
ほかの内部の file（`escalate-plugin-skill-fix` の `pending-escalations.md`・`integrate-plugin-changes.md`、task-design の `tasklist-design.md`・`roadmap-design.md`・`wrap-up.md`・`work-handoff-contracts.md`・`codex-design-process.md`）は、今回変えず、足した文から呼ばれない。

結果: 候補なし。足した段落と文は、既にある段（手順5 の状態の分け方、起動gate の起動しない場合、締めくくりの案の組の振り返り）の中で、何を先に当てるかを決めるだけで、独立した状態も完了条件も持たない。
解けていない問題の記録の「いつ読むか」を直す変更 case では、記録の README だけを直し、三つの文は直さない（見分けを写していないため）。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点45 の適用、2027-01-02）

対象:

- `doc-enricher` の `SKILL.md` の手順5: 「辿り着けなかった」の例の後に、提案への訂正で自己レビューの表を読んでいた文書とし、置き場をその表から決める段落を足した。
- task-design の `prevent-recurring-corrections.md`: 三問目の下に、その段落を指す一行を足した。

読んだ file: 論点34 の適用の後の review と同じ（同じ日に続けて読んだ）。

結果: 候補なし。足した段落は、手順5 の状態の分け方の中で、提案への訂正で何を読んでいた文書とし、置き場をどこから決めるかを決めるだけで、独立した状態も完了条件も持たない。
自己レビューの表を移す・名前を変える変更 case では、段落の link を直すだけで、ほかの段は直さない。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点6 の適用、2027-01-02）

対象: `application-ui-design-screens` の `SKILL.md` の「方針」に、八つ目の節（操作に使う印とkeyは、使う環境で既に持つ意味と慣習を確かめてから案に出す）を足した。

読んだ file: `application-ui-design-screens` の `SKILL.md` の全文と `draw-and-check-mockups.md`（この skill の内部指示の全て）。

結果: 候補なし。足した節は、「方針」の他の七つの節と同じく、段を通して当てる問いを一つ持つだけで、独立した状態も完了条件も持たない。段の流れ（段1〜6）と、段4 で読む `draw-and-check-mockups.md` への分け方は変わらない。
確かめる先（指針・型・仕様）を足す変更 case では、この節の導入の一文だけを直し、段の本文と `draw-and-check-mockups.md` は直さない。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（提案4 の適用、2027-01-02）

対象:

- `visual-inspector` の `SKILL.md`: 「repository固有入力」に欄 `作業の外へ残る書き込み`（`persistentWrites`）と、操作のある依頼で得られなければ実行しない一文を足し、「実行手順」に、操作を押す前に差し替える新しい 3 を足して今の 3〜8 を繰り下げ、「設計の見本を撮る依頼」と「標準ワンショット例」に足した。
- `maintenance-plugin-context` の `templates/tumeda-dev-plugin-context.md`: `## visual-inspector` に欄を足した。

読んだ file: `visual-inspector` の `SKILL.md` の全文、`example/inspect.mjs`。`maintenance-plugin-context` の `SKILL.md` と雛形の全文。

結果: 候補なし。足した工程（押す操作を欄と照らし、入っていれば差し替えてから押す）は、実行手順の中で script を書く前に一度通る確かめで、独立した状態も完了条件も持たない。欄が無い時の振る舞いは、同じ節の既にある決まり（必要な値が得られなければ実行しない）に一文を足しただけである。
差し替えの手段（Playwright の `page.route`）を変える変更 case では、実行手順の 3 の括弧の中だけを直し、欄と雛形は直さない。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。

## 編集後（論点46 の適用、2027-01-02）

対象: `facilitate-discussion` の `templates/proposal-sections/compact-options.md`・`detailed-options.md`（頭の「比べる基準」の節を消し、最後の行を、推奨の理由を目的に照らして総合した判断として書く形にし、型の注記を直した）、`templates/consideration-records/judgment.md`（評価軸に出どころを添える一文を足した）。

読んだ file: 変えた三つの file の全文、`templates/consideration-records/README.md` の全文、`templates/proposal-sections/README.md` の節の構成、`SKILL.md` の節の構成。いずれも 2027-01-02 の会話の要約の後に読んだ。

結果: 候補なし。直したのは型の記入の手引きの一行と注記、判断の記録に書く物の一文で、どれも新しい工程・状態・完了条件を持たない。消した節は、提案に書く一覧で、それを読む工程も無い。

推奨の理由の書き方を変える変更 case では、`making_and_choosing_options.md` の手順3 を直し、型は最後の行だけを合わせる。

返却先: この作業の task-design（設計の記録 `.design-records/2026/202612/20261228-adopt-escalated-ui-precedent-and-capture-fixes/`）。
