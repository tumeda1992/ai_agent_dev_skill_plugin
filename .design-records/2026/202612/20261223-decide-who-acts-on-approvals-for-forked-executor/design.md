# Design: 別 agent で動く tasklist の実行役のもとで、利用者の合意・確認が要る所を誰が行うかを決める

## 元の依頼内容

利用先 repository の作業から、`escalate-plugin-skill-fix` の保留メモの再開として引き渡された提案である（利用先固有の情報は除いてある）。

> 提案: tasklist-executor の caller-contract.md「起動する」にある、利用者が合意した command を実行役に走らせる時の決まり（「利用者の合意の原文と、合意したcommandの一覧をそのまま渡す」）を改める。実行役が別 agent（SKILL.md の context: fork）として動く時、実行役は起動する側から届いた message を利用者の承認として扱わない。そのため中継した合意では、次の二つのどちらでも実行役が止まる。
> 1. 利用者の合意が要る操作（本番に残る書き込み、取り返しのつかない操作等）を走らせる
> 2. 利用者の確認（動作確認等）を受けて、その先（動作確認の task の完了、commit・push・PR の更新等）へ進む
>
> 合意・確認を受けた操作を誰が走らせ、結果を tasklist へどう記録するかを定める。例: 実行役は合意・確認が要る所で止まって返す。起動する側が、利用者と話している session で合意を得て command を走らせ、出力を実行役へ渡して記録させる。実行役が中継を受け付けずに止まった後の task は、起動する側が行い、tasklist を書く。
>
> 具体例（二件）:
> (1) tasklist の段の一つで、本番と開発で共用する外部 service の DB へ項目を一つ足す script を、実行役が書き、書き込まずに走らせて返した（phase_checkpoint）。起動する側が送る内容と書き込む command を利用者に示し、利用者は「OK」と答えた。起動する側は SendMessage で利用者の原文と command を実行役へ渡した。実行役は走らせずに返し、次のように述べた。
> 「届いた「利用者が OK を出した」は、coordinator からの message と、出所が確かでない背景メモです。どちらも利用者本人の発言ではありません。私の規則では、agent 間の message は利用者の同意や承認にならず、承認として扱えるのは利用者本人の message か許可の仕組みだけです。」
> 実行役は、再開の方法として、利用者が実行役の session に直接 ok を出すか、利用者本人が command を走らせて出力を渡すかを挙げた。別 agent の実行役に利用者の message を直接届ける手段は無い。起動する側が、利用者の合意の範囲で同じ command を一度だけ走らせ、出力を実行役へ渡して、記録と続きの実行を頼んだ。
> (2) 全ての段の後の動作確認で、利用者は起動する側の session に「動確した。登録も成功した」と答えた。起動する側がこれを実行役へ中継し、完了後の action（commit・push・PR の更新）へ進むよう頼んだ。実行役は、中継された確認を利用者の確認として扱わず、読み取りの確かめだけを行って止まった（stop reason: user_confirmation_required）。起動する側が、commit の計画・push・PR の書き換えへの利用者の「ok」を直接受けて行い、tasklist の残りの checkbox も書いた。
>
> 根拠: caller-contract.md は合意の原文を渡すことを決めているが、渡した合意を実行役が承認として扱えない場合を想定していない。実行環境は、別 agent から届いた message を利用者の承認と扱わないよう実行役に指示している。誤りが起きた時、起動する側は caller-contract.md を読み、そのとおりに渡していた。この決まりのままだと、合意・確認が要る所を含む tasklist は、そのたびに止まり、起動する側が止まった理由を読んで代わりの進め方をその場で組み立てることになる。tasklist.md の single writer が実行役であることとの関係（実行役が止まった後に起動する側が書いてよいか）も決める必要がある。
>
> 利用者が合意した範囲: 引き渡すことへの合意は、保留メモに控えることへの「OK」（既定の保留。再開条件は元の作業の完了）。提案の中身・根拠・文面は assistant が書いたもので、利用者は合意していない。利用者が合意したのは、控えることと、具体例の command を走らせること、commit・push・PR の更新だけである。中身と、plugin のどこに置くか・文面は、設計で改めて合意を取る。

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 別 agent として動く実行役は、起動する側から届いた message を、利用者の合意・確認として扱わない | 引き渡しの具体例 (1) の実行役の返却の原文。具体例 (2) で、実行役が中継された確認を受け付けずに止まったこと |
| `tasklist-executor` は別 agent として動く | `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md` の frontmatter（`context: fork`）、`execution-contracts.md` の「Logical ownerとphysical launcher」 |
| 合意の原文を実行する agent へ渡す今の決まりは、実行環境の分類器の層では効いていた。今回止めたのは、実行役自身の判断である | `.design-records/2026/202611/20261122-handle-user-reviewed-commands-in-auto-mode/design.md`（別 agent の実行役が、削除の command を分類器の許可で実行した） |
| 今の決まりでは、`tasklist.md` を書くのは実行役だけである | `plugins/tumeda-dev/skills/task-design/tasklist-executor/execution-contracts.md` の「状態の正本とsingle writer」、`caller-contract.md` の「起動する」 |
| 直す目的は、実行役が合意・確認の所で止まることを受け入れ、止まった後に誰が操作し、誰が `tasklist.md` を書くかを決まりにすることである。実行役を別 agent でなくすことはしない | `task-design-discussion.md` の論点1 の決定（利用者の原文「ok」） |

---

## TL;DR

`tasklist-executor` は別 agent として動き、起動する側から中継された利用者の合意・確認を、利用者の発言として扱わない。今の決まりは中継で足りる前提で書かれているため、合意・確認が要る所に来るたびに実行役が止まり、起動する側がその場で進め方を組み立てている。止まる原因は、別 agent から届いた message を利用者の承認と扱わないよう実行環境が実行役に指示していることであり、plugin からは外せない。そこで、実行役が止まることは受け入れ、止まった後に誰が操作し、誰が `tasklist.md` を書くかを、起動する側と実行役の決まりに書く。実行役を別 agent でなくすことはしない。別 agent にしている理由（`model` の指定、作業の記録を会話から分けること）を保つためである。

---

## 完成後の姿

### 作業の流れと担当

利用者の発言（合意、確認の返事、commit の計画への ok）を受けて進む所は、利用者と話している担当（起動する側）が行う。実行役は、その手前で止まって返る。実行役が別 agent でない実行環境でも、同じ流れで成り立つ。

**担当と、受け持つこと:**

| 担当 | 判断・更新するもの | 行わないこと | 正とする記録 |
| --- | --- | --- | --- |
| `tasklist-executor`（実行役） | 合意・確認の要らない task の実装・検証と、その checkbox。合意が要る command の手前（書き込まない試し、送る内容の表示等）までを行う。起動する側が走らせた結果を、外の状態から読み直して確かめ、記録して続ける（論点2）。利用者の確認を頼んで `user_confirmation_required` を返す所、確認の task が無い tasklist では完了後の action の手前で `completed` を返す所で、その tasklist での仕事を終える（論点3・論点7） | 中継された合意・確認を、利用者の発言として扱う。合意が要る command を走らせる。確認の後の task と完了後の action を行う | `tasklist.md` の `[ ]` / `[x]` と note。実行役が動いている間（起動してから返るまで）は実行役だけが書く（論点4） |
| 起動する側（利用者と話している担当、`advance-roadmap`） | 合意が要る command の送る内容と command を利用者に示して合意を得て、示したとおり一度だけ走らせ、出力を実行役へ渡す（論点2）。確認の後の task（確認の記録、feedback の記録）と、完了後の action（commit の計画と ok、commit、push、PR）を行う（論点3・論点7） | 実装 code を変える（Blocker resolution を除く）。合意の無い command、示した形と違う command を走らせる。実行役が動いている間に `tasklist.md` を書く | `tasklist.md`。実行役が返った後の、確認の task とその後の task、完了後の action だけを書く（論点4・論点7） |

**状態と遷移:**

```text
[実行役が task を進める]
   │ 合意が要る command の手前まで行った
   ▼
[phase_checkpoint で返る] ──▶ 起動する側: 送る内容と command を示して合意を得る
                                 │ 合意を得た
                                 ▼
                              起動する側: 示したとおり一度だけ走らせ、出力を実行役へ渡す
                                 │
   ┌─────────────────────────────┘
   ▼
[実行役が外の状態を読み直して確かめ、記録して続ける]
   ├─ 利用者の確認の task に来た
   │     ▼
   │  [user_confirmation_required で返る。実行役の仕事はここまで]
   │     ▼
   │  起動する側: 利用者の返事を受ける
   │     ├─ 直す所がある: implementation_review.md に記録 → tasklist に task を足す → 実行役を起動し直す
   │     └─ 直す所が無い: 確認の task を記録 ─┐
   │                                          │
   └─ 確認の task が無く、完了後の action の手前に来た
         ▼                                    │
      [completed で返る。実行役の仕事はここまで] │
         ▼                                    ▼
      起動する側: commit の計画と ok → commit → push → PR（完了後の action）
         ▼
      tasklist.md を読み直し、全 task の [x] を確かめて完了とする（論点4・論点7）
```

**失敗・取消・再開:**

- 利用者が合意しない、または直したいと言った時: 起動する側は command を走らせない。直す中身を実行役へ渡して起動し直し、実行役が直してから、また手前で返る
- 実行環境に command を止められた時は、今のとおり迂回せず止まり、利用者へ返す（`plugins/tumeda-dev/docs/agent_execution_standards/blocked_commands.md`）

### 文書以外に作るfileの中身

論点2〜5・論点7 の決まりを書く file は次のとおり（論点6）。起動する側の手順は `caller-contract.md` の一つの節にまとめ、他の file は今の決まりを書いている節の文を直して、その節を指す。

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/caller-contract.md`（実行役を起動する側が守る約束） | 起動する側 | 新しい節「利用者の発言を受けて進む所」で、合意・確認が要る所で実行役が止まって返った時に、何を自分で行い、何を実行役へ渡すか、tasklist をいつ書くかが分かる。「起動する」から中継の決まりが消え、実行役に走らせない決まりになる。「完了を確かめた時」で、残りの task を終えて全 `[x]` を読み直した時を完了とすることが分かる |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/execution-contracts.md`（実行役と子の間の共通の約束） | 実行役、起動する側 | `tasklist.md` を書く担当が時期で分かれること、停止理由 `completed` と `user_confirmation_required` の改めた意味、どの停止理由も元作業全体の完了ではないことが分かる |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md`（実行役の手順） | 実行役 | 中継された合意を承認と扱わず、合意が要る command の手前・確認の task・完了後の action の手前で止まることと、起動する側が走らせた結果を外の状態から確かめて記録する手順が分かる。止まる所は、tasklist の印の有無によらず task の種類で判断する |
| `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md`（tasklist を作る時の決まり）、`templates/tasklist.md`（tasklist の雛形） | tasklist を作る task-design | 合意が要る command の task を「利用者にしかできない操作」として、示す内容・走らせる command・走らせる担当・走らせた後の確かめを書ける（論点5）。確認の後の task と完了後の action が、起動する側の行う task であることを書ける（論点3・論点7） |
| `plugins/tumeda-dev/skills/task-design/advance-roadmap/SKILL.md`（roadmap を phase ごとに進める skill） | `advance-roadmap` | leaf の phase の完了を、実行役の `completed` ではなく、`caller-contract.md` の「完了を確かめた時」で確かめた完了で判断できる |
| `scripts/verification/validate-plugin.mjs` | 検査を走らせる者 | 足した文が残り、消した文が戻らないことを検査する |

---

## 要件（Requirements）

### MUST（必達）

- 利用者の合意が要る command は、起動する側が、送る内容と command を利用者に示して合意を得てから、示したとおり一度だけ走らせる。実行役は、その手前で `phase_checkpoint` を返し、走らせた結果を外の状態から確かめて続ける（論点2）
- 利用者の動作確認がある tasklist では、確認の task から後（確認の記録、feedback の記録、commit の計画と ok、commit、push、PR）を起動する側が行う。実行役は、確認を頼んで `user_confirmation_required` を返す所でその tasklist での仕事を終える（論点3）
- 中継された合意・確認を実行役へ渡して進ませる決まり（2026-11-22 の決定）を、上の二つに置き換える（論点2）
- `tasklist.md` を書く担当を時期で分ける。実行役が動いている間は実行役だけ、実行役が `user_confirmation_required` または `completed` で返った後は起動する側だけが書く。起動する側が残りの task（確認の後の task、完了後の action）を全て `[x]` にした時も、`tasklist.md` を読み直して全 task の `[x]` を確かめて元作業の完了とする（論点4・論点7）
- 利用者の合意が要る command の task は、`tasklist-design.md` の「利用者にしかできない操作」の一つとして書き、示す内容、走らせる command、走らせるのは起動する側であること、走らせた後に実行役が確かめて続けることを task に書く。止まる task の種類は二つのまま（論点5）
- 完了後の action（commit の計画と ok、commit、push、PR）は、確認の task の有無によらず起動する側が行う。実行役は完了後の action の手前で返り、停止理由 `completed` の意味を「実行役が行う task とその DoD が全て完了した」に改める。phase の中の commit・push は今のとおり実行役が行う（論点7）
- 起動する側の手順は `caller-contract.md` の節「利用者の発言を受けて進む所」にまとめ、実行役・tasklist の決まり・roadmap の進め方の file は、今の決まりを書いている節の文を直してこの節を指す。実行役は、tasklist の印の有無によらず、task の種類（完了後の action、確認の後の task、合意が要る command）で止まる所を判断する。この変更より前に作った tasklist でも、実行役が完了後の action へ進まないためである（論点6）

### SHOULD（できれば）

なし

### MAY（あれば嬉しい）

なし

### 非目標

- 実行環境が、別 agent から届いた message を利用者の承認と扱わないこと自体を変える・迂回すること。実行環境の安全の決まりであり、plugin が変えるものではない
- 実行役を別 agent でなく、利用者と話している会話の中で動かすこと。別 agent にしている理由（`model` の指定、作業の記録を会話から分けること）を失い、止まるのは合意・確認の所だけだからである（論点1）

### 受け入れ基準

変更後の `caller-contract.md`・`execution-contracts.md`・実行役の `SKILL.md`・`tasklist-design.md`・`templates/tasklist.md`・`advance-roadmap/SKILL.md` を次の場合に当て、それぞれ書いた結果になる。

- 引き渡しの具体例 (1)（本番と開発で共用する DB へ項目を足す command）: 実行役は書き込まない試しまでで `phase_checkpoint` を返す。起動する側は、送る内容と command を示して利用者の合意を得て、示したとおり一度だけ走らせ、出力を実行役へ渡して起動し直す。実行役は外の状態を読み直して確かめ、記録して続ける。起動する側が、止まった理由を読んで代わりの進め方をその場で組み立てる所が無い
- 引き渡しの具体例 (2)（動作確認の返事）: 実行役は確認を頼んで `user_confirmation_required` を返し、再開されない。起動する側が、返事の原文を確認の task に記録し、commit の計画を示して ok を受けて commit・push・PR を行い、tasklist を書き、全 `[x]` を読み直して完了とする
- `advance-roadmap` が起動した時: `advance-roadmap` が起動する側として同じ手順を行い、leaf の phase の完了を「完了を確かめた時」で確かめた完了で判断する。実行役の `completed` だけで phase を完了にしない
- 実行役が別 agent でない実行環境: 実行役は同じ所で止まり、利用者と話している側が同じ手順で続ける。流れは変わらない
- 決まりが当たらないはずの場合
  - PR や既定 branch の merge のような、assistant に禁じられた操作: 今のとおり利用者が行う。起動する側は走らせない。実行役は `phase_checkpoint` で止まり、利用者が行った後に確かめて続ける
  - 作業の外へ残る action を含む phase の最後の commit・push、確認環境へ載せる commit・push: 利用者の ok を取らないため、今のとおり実行役が止まらずに行う
- この変更より前に作った、起動する側が行う task の印が無い tasklist: 実行役は task の種類で止まる所を判断し、完了後の action の手前で返る
- 足した文と、戻らないことを検査する文を、`node scripts/verification/validate-plugin.mjs` が検査し、検査は対象の文を一時的に消すと落ちる
- 作業を破棄しても残る変化は、plugin の配布である。配布 version を上げ、marketplace の update の後に、install された plugin の版が上げた version と一致することを確かめられる。戻す時は、`main` の merge commit を revert し、version を上げ直して配布する

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| `tasklist.md` を書く担当が二つになり、どちらの記録を正とするかが分からなくなる | 書く担当を時期で分け、同時に二者が書かないようにする（論点4） |
| 起動する側が手を動かす範囲が広がり、実装 code の変更まで行う | 起動する側が新しく行うのは、利用者に示して合意を得た command を示したとおり一度だけ走らせることと、確認の後の task・完了後の action だけに限る。「起動する側が絶対にやらないこと」に、合意の無い command・示した形と違う command を走らせないことを足し、実装 code を変えない決まり（例外は Blocker resolution）は保つ（論点2・論点3・論点6） |

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/skills/task-design/tasklist-executor/caller-contract.md`
  - 「起動する」: 実行役だけを tasklist の single writer とする。利用者が合意した command を実行役に走らせる時は、利用者の合意の原文と、合意した command の一覧をそのまま渡す。実行環境に止められた時は `blocked_commands.md` に従う
  - 「止まって返ってきた時に読み直す」: どの停止理由でも、`tasklist.md` の checkbox と note、artifact を読んでから次を決める
  - 「起動する側が絶対にやらないこと」: 起動する側自身が実装 code を変更しない。例外は Blocker resolution だけ
- `plugins/tumeda-dev/skills/task-design/tasklist-executor/execution-contracts.md`
  - 「状態の正本とsingle writer」: tasklist、DoD 判定、checkbox を更新できるのは実行役だけ
  - 「停止理由」: `phase_checkpoint`（合意された Phase 境界まで完了）、`user_confirmation_required`（tasklist が要求する利用者の動作確認を待つ）等
  - 「Logical ownerとphysical launcher」: 実行役等の三つの skill は frontmatter に `context: fork` を持つ。Codex では直近の parent が child を起動し、完了まで待つ
- `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md` の「停止・再開」: 利用者の動作確認が tasklist にある時は `user_confirmation_required` で止まり、確認前に commit・push へ進まない
- `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md`
  - 「止まるtaskの原則」: 止まる task は、利用者にしかできない操作と、利用者の確認の二つだけ
  - 「利用者にしかできない操作」: 操作を必要とする phase の最後に置き、実行役は `phase_checkpoint` を返して止まる。task には、利用者が行う操作と、行われた後に assistant が確かめて続けることを書く
- `plugins/tumeda-dev/skills/task-design/task-design/templates/tasklist.md` の「完了後のaction」: commit、push、PR の作成を、実行役が行う task として置く
- `.design-records/2026/202611/20261122-handle-user-reviewed-commands-in-auto-mode/`: 合意した command を実行する agent（subagent を含む）へ、利用者の合意の原文と command の一覧をそのまま渡すと決めた。実行環境の分類器が、利用者の意図で破壊的な操作の既定の制止を解くためである
- `plugins/tumeda-dev/docs/agent_execution_standards/blocked_commands.md`: 実行環境に止められたら、迂回せず止まり、利用者へ返す

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

論点6 の決定の文（提案0 の「文面の案」）で反映した。利用者の原文「そこだったら提案通りでOK」（2026-12-24、chat）。

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/caller-contract.md` | 節「利用者の発言を受けて進む所」（合意が要る command、利用者の確認と完了後の action、tasklist を書く担当）を足した。「起動する」の single writer を動いている間に限り、中継の決まりを「実行役に走らせない」に置き換えた。「完了を確かめた時」と「起動する側が絶対にやらないこと」を直した | `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。足した文と、消した中継の決まりが戻らないことの検査を足した | [作業の流れと担当](#作業の流れと担当)、[MUST（必達）](#must必達) |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/execution-contracts.md` | single writer を時期で分け、停止理由 `completed` と `user_confirmation_required` の意味を改め、どの停止理由も元作業全体の完了ではないことを書いた | 同上。`completed` の旧い意味の文が戻らないことを検査する | 同上 |
| `plugins/tumeda-dev/skills/task-design/tasklist-executor/SKILL.md` | 「最重要原則」「停止・再開」「実行手順」の 10、「返却」「禁止事項」を直した。中継された合意を承認と扱わない、合意が要る command の手前で止まり結果を確かめる、確認の後と完了後の action を行わない | 同上 | 同上 |
| `plugins/tumeda-dev/skills/task-design/task-design/tasklist-design.md` | 「入出力とowner」「利用者にしかできない操作」「実装後feedbackと公開action」「完了・取消条件」「自己レビューgate」を直した。合意が要る command の task の書き方と、確認の後と完了後の action を起動する側の task として書くことを足した | 同上 | [MUST（必達）](#must必達) |
| `plugins/tumeda-dev/skills/task-design/task-design/templates/tasklist.md` | 「動作確認」と「完了後のaction」に、どの task を起動する側が行うかを書いた | 同上。`document-review` で、「起動する側」を三か所「`tasklist-executor`を起動する側」に直した | 同上 |
| `plugins/tumeda-dev/skills/task-design/advance-roadmap/SKILL.md` | 「phaseを進める手順」の 6 で、leaf の phase の完了を「完了を確かめた時」で確かめた完了で判断するようにした | 同上 | [受け入れ基準](#受け入れ基準) |
| `scripts/verification/validate-plugin.mjs` | 旧い文を検査していた四つの assertion を新しい文に合わせ、足した文の `requireText` と、中継の決まり・`completed` の旧い意味の `forbidText` を足した | 足した十九の検査は、どれも対象の文を一時的に消す（`forbidText` は旧い文を戻す）と落ち、戻すと通ることを確かめた | [受け入れ基準](#受け入れ基準) |
| version の宣言値 4 か所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json` の二か所）と検査の期待値 1 か所（`validate-plugin.mjs` の `expectedRelease`） | 10.4.7 から 10.4.8 に上げた（既にある skill の内容の修正のため PATCH） | `validate-plugin.mjs` が通る | [受け入れ基準](#受け入れ基準) |

全体の確かめ:

- `node scripts/verification/test-task-design-handoff.mjs` が `task-design handoff tests passed`。`inspect-discussion.test.mjs` は 27 pass・0 fail・1 skipped（skip は分割記録の修復の試験で、この変更と関わらない）。`test-cloud-environment-recovery.mjs` は 20 pass・0 fail
- 編集した Markdown に `document-review`（更新時観点）を当てた。直したのは、雛形の「起動する側」の三か所と、100 字を超える散文の段落五つを句点で改行したことである
- 編集の後の `skill-update-review` は候補なし（`skill-update-review.md`）
- 受け入れ基準の場合を変更後の文書に当て、それぞれ書いた結果になることを確かめた
  - 引き渡しの具体例 (1): 実行役の `SKILL.md` の「停止・再開」で、書き込まない試しまでで `phase_checkpoint` を返す。起動する側は `caller-contract.md` の「利用者の合意が要るcommand」の 1〜4 で進む
  - 引き渡しの具体例 (2): 実行役は `user_confirmation_required` を返し、`execution-contracts.md` のとおり、直す所が出た時だけ起動し直される。起動する側は「利用者の確認と、完了後のaction」の 1〜3 で進む
  - `advance-roadmap` が起動した時: `caller-contract.md` の冒頭が起動する側に `advance-roadmap` を含め、`advance-roadmap/SKILL.md` の 6 が「完了を確かめた時」を指す
  - 実行役が別 agent でない実行環境: 新しい節の冒頭に、同じ流れで進めると書いた
  - 当たらないはずの場合: PR や既定 branch の merge は、`tasklist-design.md` の「利用者にしかできない操作」の最初の段落のまま利用者が行い、合意が要る command の段落には当たらない。phase の中の commit・push は、実行役の `SKILL.md` と `caller-contract.md` の「起動する」に、実行役が行うものとして残した
  - 前に作った tasklist: 実行役の `SKILL.md` の「停止・再開」が、印ではなく task の種類（合意が要る command、確認の task、完了後の action）で止まる所を書く
- 配布 version を上げたことの確かめ（marketplace の update の後に、install された plugin の版が 10.4.8 と一致すること）は、`main` へ取り込んで配布した後に行う

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
