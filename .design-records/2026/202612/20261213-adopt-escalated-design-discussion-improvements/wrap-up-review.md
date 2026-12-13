# 締めくくりの確認

## 議論の記録から抜き出した訂正

`task-design-discussion.md`（単一形式。論点1〜9）の応答欄を全件取り出した。設計の骨格への「OK」と、論点1〜9 への返事である。利用者が assistant の前提・案・進め方を正した訂正は無い。論点6 の提案0 への返事は、案に無かった「設計を終えた時の commit」を足す指示で、提案1 で扱い合意した。この作業に `discussion.md` は無い。

assistant が自分で気づいて直した誤りが四件ある。利用者の訂正ではないが、1と2の材料に含める。

| 誤り・指示 | 出どころ | 扱った先 |
| --- | --- | --- |
| 論点6 の提案0 に、設計を終えた時の commit が無かった（利用者の指示） | 論点6 の提案0 への返事 | 論点6 の提案1 と決定。`wrap-up.md` に節「planを実行する前に、設計をcommitする」を置いた |
| 論点3 の決定を反映する時に、配布 version を規範から PATCH と導き、問わずに `design.md` に書いて報告で済ませた | 論点3 の反映の後に、論点5 の境目を場面に当てて気づいた | 論点9 として立て直して問い、合意した。論点5 の決定（決定に無い判断は仮決めで問う）が、この場面を名指している。追加の提案は作らない（下の2） |
| `development_standards/README.md` の「維持規律」の数が、前の作業で足した 2 file を数えていなかった（28 file・約 136KB のまま）。前の作業の締めくくりは、この節が数を持たないと読んでいた | 論点3 で `build_depth.md` を足し、数を直す時に気づいた | 論点3 の反映で 31 file・約 157KB に直した。検査が文を一字一句で固定するだけで実数と照らさないため、下の1で「文書以外で直せるもの」として示す |
| 汎用 skill の内部指示を変える決定（論点5〜8）を合意する前に、`skill-update-review` を当てなかった（task-design の Step 2） | 締めくくりで `skill-update-review` を当てる時に気づいた | 編集後に当てた（下の「skill-update-review」）。文書の変更はしない（下の2） |
| 論点7 の提案0 の他の案と決定で、`maintenance-plugin-context` の節を元の作業の版の見出し（「安定factと暫定指示の依頼を分ける」）で書いた。今の版は「依頼の種類で進む先を分ける」 | 締めくくりで `maintenance-plugin-context` の見出しを読んだ時に気づいた | 決定の文を今の見出しに直し、旧い見出しで書いた理由を添えた。文書の変更はしない（下の2） |

## 1. doc-enricher

文書以外で直せるものが一件ある。文書の提案は無い。

- 文書以外で直せるもの: `development_standards/README.md` の「維持規律」の file 数。次に `development_standards/` へ file を足す人も、数と一覧を直し漏らす。前の作業と今回の二度、漏れた。`scripts/verification/validate-plugin.mjs` は「現在は 31 file・約 157KB である」の文を一字一句で固定するだけで、file を足しても検査は通る。検査を、`development_standards/` の `.md` を数えて「現在は N file」の N と照らし、各 file の名前（拡張子を除く）が同じ段落の一覧にあることを確かめる形に変えれば、数か一覧を直し漏らした時に検査が落ちる。分量（KB）は、文書を直すたびに変わるため照らさない。
  - 利用者が「OK」と答え、この作業で直した。`validate-plugin.mjs` の「現在は 31 file・約 157KB である」の固定を、数と一覧を実際の file と照らす検査に変えた。`development_standards/` に仮の file を一つ足すと、数と一覧の二つで落ち、消すと通ることを確かめた。
- 決めた: 各論点の決定の理由は、足した文書の本文と失敗の形、議論記録の決定に書いた。次に同じ場面に来る人は、足した文書を読む。
- 誤った（上の表）: version の件は論点5 の決定が、見出しの件は `maintenance-plugin-context` の今の文書が、次の作業者に正しく読ませる。捨てた。

## 2. 再発防止の review

- 議論全体: 根本原因は、元の作業で利用者が正した進め方の誤り（引き渡し入力の各件）である。この作業が、各件を誤りの起きる場面で読まれる plugin の文書へ置いた。追加の提案は無い。
- 論点6 の指示: plan がある設計では、設計の記録が実行の後の commit まで入らない間があり、plugin はそれを扱っていなかった（設計 process の不足）。この作業で `wrap-up.md` に置いた。追加の提案は無い。
- 表の version の件: 決まりの不足だった（規範から一つに導ける判断と、決定を書き留める後続の境目が書かれていなかった）。論点5 で置いた。追加の提案は無い。
- 表の README の数の件: 上の1の提案。
- 表の `skill-update-review` の件と見出しの件: 共有されていなかった知識は無い。前者は task-design の Step 2 に書かれ、読んでいた。後者は、引き渡し入力を今の版の文書と照らす時に見出しを読み直さなかった。提案は作らない。

## 3. task-design skill 自身

この作業で task-design（3-5 の違反シグナル、§4 の段落、`wrap-up.md` の節）を変えた。追加の変更は要らない。

## document-review

対象: 変えた docs（`development_standards/README.md`、`development_flow/work_scope.md`、新しい `development_flow/build_depth.md`、`think_standards/making_and_choosing_options.md`、`think_standards/receiving_feedback.md`）と skill（`task-design/SKILL.md`、`task-design/wrap-up.md`、`facilitate-discussion/SKILL.md`、`facilitate-discussion/round-trip.md`、`doc-enricher/SKILL.md`、`maintenance-plugin-context/SKILL.md`、同じ skill の `templates/tumeda-dev-plugin-context.md`）。作成時観点（新しい file）と更新時観点を当てた。

- 直したもの: `making_and_choosing_options.md` の論点4 の節の誤字（「変わりうった」を「変わりえた」に）。
- 指摘なし: 条件の列挙の直後に失敗の形の列挙を置く形（`build_depth.md`）は、既存の文書（`agent_execution_standards/skill_placement.md`、`think_standards/updating_types.md` 等）と同じ書き方である。元の作業の固有の名前（repository、利用者、業務の語、外の service）は無い。

## skill-update-review（編集後）

構造案の採用前の review は当てていない（上の表）。編集後に当てた。読んだ file: `task-design` の `SKILL.md` 全文と `wrap-up.md` 全文、`facilitate-discussion` の `SKILL.md` の見出しの構成と編集した二節（「変更の権限から経路を選ぶ」、origin review の段落）の全文、`round-trip.md` の見出しの構成と編集した節の全文、`doc-enricher` の `SKILL.md` 全文、`maintenance-plugin-context` の `SKILL.md` の見出しの構成と「依頼の種類で進む先を分ける」「選択的読取」の全文。他の内部指示（`tasklist-design.md`、`roadmap-design.md`、`work-handoff-contracts.md`、`codex-design-process.md`、`iteration.md`、`read-discussion.md`、`resolve-discussion.md`、`split-discussion.md`、`record-recovery.md`、`place-map.md`、`temporary-overrides.md`、`plugin-version.md`）は file の一覧だけを見た。

候補なし。

- `task-design`: 足した節「planを実行する前に、設計をcommitする」は、`wrap-up.md` の終わりの並び（締めくくりの確認、plan 無しの公開、実行を始めてよいかの確認）の一段で、commit の計画は `plan-commits` が持つ。commit する条件を変える変更 case は `tasklist-design.md` の一か所で、記録の分け方を変える変更 case は「記録をcommitへ載せる順序」の一か所で閉じる。§4 の段落は、数を変える変更 case で一段落だけを直す。
- `facilitate-discussion`: 三つ目の経路は、既にある経路の分け方（判断は変更の権限、状態は適用と報告）の一つで、固有の状態や完了条件を持たない。後続に当たるものを足す変更 case は、「変更の権限から経路を選ぶ」の一項目を直す。`round-trip.md` はそこを案内する一文だけである。
- `doc-enricher`: 「運用」の例外は、既にある承認の決まりの例外で、新しい工程を持たない。
- `maintenance-plugin-context`: 足した段落は、instance に何を書くかの既にある決まり（選択的読取）の続きで、雛形の説明は同じ決まりの写しである。

返却先: この作業の task-design。保存先: この file。
