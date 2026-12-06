# 締めくくりの見直しの材料

`task-design` の `wrap-up.md` の「見直しの材料を、議論の記録から抜き出す」で作った表。

## 抜き出した範囲

- `task-design-discussion.md` の応答欄 12 件（論点1〜論点10 の提案0、論点5・論点6 の提案1）を全件読んだ。どれも推す案への合意で、assistant の前提・案・進め方を正した訂正は無かった。
- 議論の記録の外で、利用者が assistant の進め方を正した発言が chat に 1 件あったため、表に加える。
- review（`document-review` の観点の適用）が見つけた assistant の誤りも、同じ表で扱う。

## 訂正と、扱った先

| # | 訂正・誤り | 出典 | 原因 | 扱った先 |
| --- | --- | --- | --- | --- |
| 1 | 作業 branch を、remote から取り込めていない古い local の main から作っていた。利用者が「プラグイン側も結構進んだから最新のmainを取り込んだほうが良いかも」と正した | chat（依頼の 2 通目） | 実行環境から `git fetch` が通らず、assistant は local の main が最新かを確かめないまま、`prepare-design-record` へ branch の作成を渡した。`prepare-design-record` は「基点となるbranchが意図どおりかはcallerが保証する」と定めるが、caller の `task-design` には基点を確かめる手順が無い | 提案5で、plugin の skill の改善として保留メモに控えた（[pending-escalations/001-check-base-branch-before-work-branch.md](./pending-escalations/001-check-base-branch-before-work-branch.md)） |
| 2 | 置き換えた例に、規則の反例や、置き換えた語どうしの食い違いを 9 件残した | review（verification.md §8） | 例を置き換える時に、置き換えた語が周りの規則や他の例と食い違わないかを確かめる手順を持たなかった。`migration.md` の「やり方」は固有の例を汎用の仮名へ置き換えることまでで、置き換えた後の確かめを持たない | 論点5・論点6 のイテレーション1で直した。再発防止は提案2で `migration.md` へ足した |
| 3 | 移植元にある、plugin から移植元へ渡った内容を、移植元の成長と分けて扱う必要があった（誤りではなく、設計前調査で気づいた点） | 設計前調査 | 双方向に同期している標準では、移植元の差分に逆向きの同期の結果が混ざる。`migration.md` は方向の不変条件を持つが、逆向きの同期で渡った内容の見分け方を持たない | 提案1で `migration.md` へ足した |

## 締めくくりの提案

`doc-enricher` の手順（`plugins/tumeda-dev/skills/doc-enricher/SKILL.md`。`.claude/skills` の symlink が作業 tree から消えて skill として呼べなかったため、file を読んで従った）、再発防止の見直し、`task-design` 自体の見直しから出た提案。

### 提案1: 追加 — `migration.md` の「移植の進め方」

上の表の 3 から。双方向に同期している標準を追随する次の作業者は、逆向きの同期で渡った内容を移植元の成長と取り違える手間を、同じように払う。`migration.md` の「同じ標準が両側に存在する場合、独立に育っている前提で差分を見る」は、両側で独立に育つことを扱うが、一方から他方へ渡って書き換えられた内容の見分け方を持たない（読んで確かめた）。
範囲は「移植・追随の規約」で、skill の追随（plugin から利用先への同期を何度もしている task-design 系の skill）でも同じことが起きる。`### 同じ標準が両側に存在する場合、独立に育っている前提で差分を見る` の後へ、次の節を足す。

```markdown
### 双方向に同期している時は、逆向きの同期で渡った内容を移植元の成長に数えない

移植元と移植先の間で、逆向き（移植先から移植元）の同期もしている時、移植元の差分には、移植先から渡した内容と、そのとき移植元向けに書き換えた箇所が混ざる。それらは移植元の成長ではない。取り込む候補から除く。

- 見分け方: 逆向きの同期の記録（いつ、移植先のどの版を移植元のどの版へ渡したか）を読み、移植元の差分の各 file・各節が、その同期で入ったものかを確かめる。逆向きの同期で入った file は、渡した移植先の版と比べ、移植元で後から変わった箇所だけを候補にする。
- なぜ: 書き換えた箇所（移植元の置き場所に合わせた path、移植先の内部を指していた例の差し替え等）を成長と読むと、移植先で正しかった記述を、移植元の事情に合わせた記述で上書きする。

やってしまいがちな失敗: 移植元の前回の版から今の版までの差分を、そのまま取り込む候補の一覧にする。逆向きの同期で足した file が、移植元で新しく増えた file に見える。
判断の問い: 「この差分は、移植元で書かれたものか。移植先から渡したものを、移植元が受け取った跡か」
```

### 提案2: 追加 — `migration.md` の「リポジトリ固有情報の除去」の「やり方」

上の表の 2 から。例を汎用の題材へ置き換える次の作業者は、置き換えた例が規則の反例になる、置き換えた語どうしが食い違う、という誤りを同じように残す。「やり方」は「固有例は汎用の仮名・抽象説明に置換する」までで、置き換えた後の確かめを持たない（読んで確かめた）。
別の実例: 前回 `content_density.md` を取り込んだ時、同じ出来事を指す例を、箇所ごとに別の語へ置き換えていた（今回の論点6で揃えた）。「固有例は汎用の仮名・抽象説明に置換する」の項の後へ、次の項を足す。

```markdown
- 例を置き換えたら、置き換えた後の例を周りの規則へ当て直す。移植元の題材では暗黙に成り立っていた前提（ある日付が必ず別の日付より前に来る、ある番号を発行する担当が一つに決まっている等）が、置き換えた題材では成り立たず、例が規則の反例になることがある。置き換えは語ごとに行うため、置き換えた語どうしの食い違い（可否の対象と経路の説明、同じものの発行元）は、一つずつ見ても気づけない。同じ出来事を複数の file が例に使っているなら、全 file で同じ語にする。
```

### 提案3: 文書以外で直せるもの — `scripts/verification/validate-plugin.mjs`

手間: 検査 script が、`plugins/tumeda-dev/skills/` の下の `.claude/`（Claude Code が作業 directory に作る、追跡外の directory）を skill の directory とみなし、「`.agents/skills/.claude`: skillのdirectoryへのsymbolic linkが無い」で落ちた。次に skills の下を作業 directory にした人も同じ失敗を見る。文書ではなく、検査 script が `.` で始まる名前を skill として数えないようにすれば起きなくなる（skills の directory の一覧と `.agents/skills` の一覧の両方）。今の作業の目的の外の不備だが、小さく、この作業の review・revert の単位を崩さないため、今の作業で拾う（`work_scope.md`）。commit は分ける。

### 提案4: このrepositoryの外へ返すもの — 利用者の手元の `AGENTS.local.md`

手間: 利用者は、前回の同期で何を頼んだかを覚えていなかった（依頼の原文）。移植元側には plugin から移植元へ同期する時の手順の文書があるが、移植元から plugin へ同期する向きの手順はどこにも無い。移植元を名指すため公開物には置けず、追跡外の `AGENTS.local.md` の同期履歴の節に置く。論点7の識別子の記録と同じ時に足す。

```markdown
始め方（移植元 → plugin）:
- 両方の repository を fetch してから、「task-design スキルを使って、移植元の documentation_standards の前回の同期以降の成長を plugin へ取り込みたい。前回の同期は AGENTS.local.md の同期履歴にある。記録には移植元から同期した旨を書かないこと。新しいブランチで行う」と頼む。
- 起点は下の同期履歴の最新の行の移植元の commit。移植元の mainline の祖先に残る commit を使う。
- 移植元の差分から、plugin から移植元へ渡した内容（移植元の同期の文書の「同期履歴」）を除く。
- 前例は .design-records/2026/202611/20261125-sync-documentation-standards-upstream-growth/。
```

### 提案5: このrepositoryの外へ返すもの — `task-design` / `prepare-design-record`（plugin の skill）

上の表の 1 から。`prepare-design-record` は「基点となるbranchが意図どおりかはcallerが保証する」と定めるが、caller の `task-design` は基点の default branch が remote と揃っているかを確かめない。fetch が実行環境から通らないと、古い local の main から branch を作る。skill の変更は、それ自体の設計と `skill-update-review` が要るため、この作業では変えない。`escalate-plugin-skill-fix` の既定（この作業の保留メモに控え、作業の後に引き渡す）で扱う。

## 提案への応答と適用

> ok。あれ、「シンボリックリンクでの階層化も学びたいことかも」はどこで適用された？ git restore .claude/skills を打つけど、あなたが操作した後なんか消えるんだよな。打った直後ちゃんといるのに。もううつの3回目

提案1・提案2・提案3 をまとめて示し、答え方を「全部そのままなら『ok』」と添えた往復への返事で、「ok」を三つ全部への合意として読む。

- 提案1・提案2: 示した文面のまま `plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md` へ足した。`validate-plugin.mjs` に二つが残ることの assertion を足した。skill の指示を変える更新のため、`skill-update-review` を当てた（結果は下）。
- 提案3: `validate-plugin.mjs` が skills の directory と `.agents/skills` の一覧で `.` で始まる名前を数えないようにした。`.claude/` を置いた複製で通ることを確かめた。

> 全部ok。

提案4・提案5 をまとめて示し、答え方を「両方そのままなら『ok』」と添えた往復への返事で、二つへの合意として読む。

- 提案4: 示した文面を、利用者の手元の `AGENTS.local.md`（追跡外）の同期履歴の節へ、論点7の識別子と一緒に、公開の後に書く。
- 提案5: [pending-escalations/001-check-base-branch-before-work-branch.md](./pending-escalations/001-check-base-branch-before-work-branch.md) に保留した。再開条件は、この作業の完了。

## `skill-update-review` の結果（`migration.md` の編集後）

対象は `maintenance-plugin-context`（更新、編集後）。`SKILL.md`、`temporary-overrides.md`、`maintenance_policies/migration.md`、`templates/` の 2 file、`agents/openai.yaml` を通読した（review は別の agent が行った）。

- 今回足した 2 項は、切り出しの候補にならない。例の当て直しは「固有情報の除去」の「やり方」の一部、逆向きの同期の見分け方は「移植の進め方」の差分の見方の一部で、既存の節と同じ時点に読まれ、独自の状態を持たない。
- 今回の追記より前からある構成について、候補が 2 件返った。
  - 候補1: `maintenance_policies/migration.md` を別の skill にする。移植・追随の判断・状態（起点の版、同期の記録）・完了条件（commit 前の確認、両立しない時の停止）・改訂理由を持ち、親が管理する 3 つ（repository context、暫定指示、配布 version）のどれとも共有しない。`AGENTS.md` と `escalate-plugin-skill-fix/SKILL.md` が親を通さずに直接読む。分けると `AGENTS.md`、`escalate-plugin-skill-fix`、`validate-plugin.mjs` の path を直す。
  - 候補2: `SKILL.md` の「Plugin version」節を、同じ skill の内部指示へ分ける。判断（どの桁を上げるか、`breaking_changes/` に記録するか）・状態（宣言値 4 箇所と `expectedRelease`）・完了条件を、context instance の処理と共有しない。分けると `prepare-design-record/breaking_changes/README.md` と `task-design/templates/breaking_changes/README.md` の参照先を直す。
- 候補にしなかったもの: `temporary-overrides.md`（同じ状態を一箇所で扱う設計）、`migration.md` の中の分割（読む時点が同じ）。

候補ごとに今の作業で切り出すかは、下の「提案6・提案7」で扱う。

## 提案6・提案7・提案8

`skill-update-review` の候補 2 件を、今の作業で切り出すかを `work_scope.md` の二段目で判定し、推奨として示した。あわせて、次にやる順番を問うた。

- 提案6: 候補1（`migration.md` を独立した skill にする）を、別の作業へ切り出して保留メモに控える（推奨）。参照の書き換えが複数の file に及び、今の作業の review・revert の単位を崩すため
- 提案7: 候補2（「Plugin version」節を同じ skill の内部指示へ分ける）を、別の作業へ切り出して保留メモに控える（推奨）。今の作業の目的の外の構成の変更のため
- 提案8: 記録の commit を足したら、階層化（skill を symlink で階層に分けて置く方法の取り込み）の task-design を新しい branch で始め、保留メモの引き渡しは階層化の後にまとめて行う（推奨）

> ok

三つをまとめて示し、答え方を「全部そのままなら『ok』」と添えた往復への返事で、三つ全部への合意として読む。

- 提案6: [pending-escalations/002-extract-migration-policy-into-skill.md](./pending-escalations/002-extract-migration-policy-into-skill.md) に保留した
- 提案7: [pending-escalations/003-split-plugin-version-section.md](./pending-escalations/003-split-plugin-version-section.md) に保留した
- 提案8: 保留メモ 001〜003 の引き渡しの時点を、階層化の作業の完了とした。001 は「関連情報」に変更を追記した
