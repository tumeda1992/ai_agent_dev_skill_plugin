# 議論記録

## 論点21: 変更を、task-design の中で適用する物と、tasklist に載せて実行する物に分ける

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（利用者の前提への依存 小: 分け方は task-design の Step 5 の掲載の条件が定める。他も小）

### イテレーション0（論点21）: 分け方を確かめる

#### 提案0（論点21）（仮決め）

| 分け | 変更 | 理由 |
| --- | --- | --- |
| task-design の中で適用する（設計中に反映を終えた変更） | skill・docs・雛形の文（`route-to-cause-owner.md`、`doc-enricher/SKILL.md`、`escalate-plugin-skill-fix/SKILL.md`、新しい `prevent-recurring-corrections.md`、`wrap-up.md`、`round-trip.md`、`templates/tasklist.md`、`tasklist-design.md`、`tasklist-executor` の三つの file）と、それらの文を確かめる `validate-plugin.mjs` の `requireText` 等 | 合意済みの文面から一意に変えられ、一つの続いた反映と `validate-plugin.mjs` で確かめ終えられる。Step 5 は、skill・docs・template の文と、それを検査する補助の tool を、掲載の条件の一つ目に含めない |
| tasklist に載せて実行する | `inspect-discussion.mjs` の `listResponses` とその test、`validate-wrap-up-review.mjs` とその test、原因の種類の値の一覧を照らす `validate-plugin.mjs` の検査、`.agents/skills/tumeda-dev-plugin-context.md` の全体 test の一覧、配布 version の `10.5.0` | 二つの script は plugin の中に入って利用者の作業で走る command と library で、test で正しさを確かめる。Step 5 の掲載の条件の一つ目（利用者へ届ける CLI 等の動作を変え、test で正しさを確かめる coding）に当たり、補助の tool でも利用者へ届ける物は条件から外さない。version は、この二つを入れた後の配布に揃える |

仮決めの根拠: `skills/task-design/task-design/SKILL.md` の Step 5 の掲載の条件。同じ repository の前例では、利用者の作業で走る仕組みを順に作る変更（`.design-records/2026/202609/20260921-preserve-design-reasoning-across-handoffs/`）を tasklist に載せ、文の変更だけの作業（直前の `20261227-adopt-escalated-state-refetch-and-ui-scene-fixes` 等）は task-design の中で適用した。

この分けで決まれば、文の変更を先に適用して設計の全体の合意を取り、その後に tasklist を作る。

#### 検討記録（論点21・イテレーション0）

- 文の変更は、新しい script の command を指すが、script の動作には頼らない。同じ branch の中で、tasklist の実行を終えた時に揃う。
- 全てを task-design の中で適用する形は、script と test の作成を、合意した phase と確かめの段なしに行うことになる。Step 5 は、利用者へ届ける code の coding を tasklist に載せるとする。
- 全てを tasklist に載せる形は、文の変更に tasklist の合意と実行の段が重なる。Step 5 の「やってしまいがちな行動」（文書の作業を tasklist に載せ、往復だけが増える）に当たる。

#### 提案0へのフィードバック（論点21）

**結果:** 仮決めで合意

> OK

### 決定（論点21）

- skill・docs・雛形の文（`route-to-cause-owner.md`、`doc-enricher/SKILL.md`、`escalate-plugin-skill-fix/SKILL.md`、新しい `prevent-recurring-corrections.md`、`wrap-up.md`、`round-trip.md`、`templates/tasklist.md`、`tasklist-design.md`、`tasklist-executor` の `SKILL.md`・`execution-contracts.md`・`caller-contract.md`）と、それらの文を確かめる `validate-plugin.mjs` の検査は、task-design の中で適用する。
- `inspect-discussion.mjs` の `listResponses` とその test、`validate-wrap-up-review.mjs` とその test、原因の種類の値の一覧を照らす `validate-plugin.mjs` の検査、`.agents/skills/tumeda-dev-plugin-context.md` の全体 test の一覧、配布 version の `10.5.0` は、tasklist に載せて実行する。
- 選んだ理由: 二つの script は plugin に入って利用者の作業で走る command と library で、test で正しさを確かめるため、`task-design/SKILL.md` の Step 5 の掲載の条件の一つ目に当たる。文の変更は合意済みの文面から一意に変えられ、一つの続いた反映と検査で確かめ終えられる。
- 順: 文の変更を先に適用し、設計の全体の合意を取ってから tasklist を作る。
