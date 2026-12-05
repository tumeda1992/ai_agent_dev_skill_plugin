# Design: tasklist の実行の中で見つかった 4 件の改善を取り込む

## 元の依頼内容

利用先repositoryの一つの作業の tasklist の実行と、それに要った別の基盤のrepositoryの作業の中で、assistant が plugin の改善の候補を 4 件挙げた。利用者は、4 件を一つの設計の記録にまとめて引き渡すことに「全部まとめて」と答えた（2026-12-05、chat）。4 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。提案の中身は assistant が書いたもので、この design で一件ずつ合意を取る。

## 前提と根拠

| 前提 | 根拠 |
| --- | --- |
| 4 件を一つの設計の記録・一つの PR で取り込む | 利用者の「全部まとめて」（assistant の推した案「4 件を一つの設計の記録にまとめて引き渡す」への応答） |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で main へ取り込み、利用者の環境の plugin を更新するまでを指す | `escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 各件の採否・置き場・文面は利用者と決める。置き場が規範から一つに決まる件は、置き場と文面を一緒に示す | 前の同じ種類の作業の進め方（`.design-records/2026/202611/20261129-incorporate-escalated-improvements-from-async-job-design/` の議論で利用者が選んだ「b」） |

## TL;DR

tasklist の実行で、executor は止まってよい理由に無い理由で止まり、file で確かめていない checkbox を報告し、tasklist に無い判断を決めて進めた。task-design は、design の条件を tasklist で落とし、IaC の変更の design で plan を試さずに apply の手順を決めた。どれも、既にある規則の近くで起き、その規則が誤りの起きた場面で働かなかった。この作業では、4 件の一件ずつについて、誤りが起きる時点で読まれる場所に、確かめる手順か失敗の形を足すかを利用者と決め、plugin へ反映して一つの release にする。

## 完成後の姿

4 件とも取り込み、それぞれ既にある規則の隣に、確かめる時点か読み違えの形を足した。

| 提案 | 変更先 | 足したもの |
| --- | --- | --- |
| 1 | `tasklist-executor/SKILL.md` の「停止・再開」と「返却」 | 作業の量やcontextの多さを理由に止まる失敗の形と、停止理由のどれに当たるかの問い。停止理由を一覧から名指すことと、返却に書く完了状態を返す直前にtasklist.mdを読み直して確かめること |
| 2 | `tasklist-executor/SKILL.md` の「禁止事項」 | 後のtaskや他のresourceを縛る判断（名前、権限の範囲、公開する形）を決めて進めることの禁止。小さく見えても止め、`implementation-feedback.md` に従って記録し `blocked` で返す |
| 3 | `task-design/tasklist-design.md` の自己レビューgate | designの条件付きの記述が、条件を確かめるtaskと、条件が成り立たない時の扱いになっているかを見る項目 |
| 4 | `task-design/SKILL.md` の 3-4 の「違反シグナル」と「問い」 | 読むだけで安く走らせられる確かめ（IaCのplan等）があるのに結果を机上で決める形と、合意の前に見られないかの問い |

置き場は、誤りが起きた時に読まれていた file の、既にある規則の隣にした。止まる・報告する判断は `tasklist-executor/SKILL.md` の「停止・再開」「返却」、進むか止まるかは同じ file の「禁止事項」、tasklist を作る時は `tasklist-design.md` の自己レビュー、design の判断の前は task-design の 3-4 で読まれる。既にある規則はどれも、守る時点に確かめる手順が無いか、読み違えの形（小さいから決めてよい、机上で決まる）を持たなかったため、規則を重ねず、その時点と形を足した。委譲の契約の `execution-contracts.md`、止まった後の記録の `implementation-feedback.md`、基盤の標準は、判断の時に読まれるとは限らないため置かない。

## 要件（Requirements）

### MUST（必達）

- 4 件の一件ずつについて、取り込むか、どの file のどこへどう書くかを、利用者と合意する。取り込まない件は理由をこの design に残す。
- 足す文は、誤りが起きる時点で読まれる場所に置き、既にある規則と同じ趣旨の文を別の file に重ねない（`docs/think_standards/starting_to_think.md` の原因の段）。
- 足した文を `scripts/verification/validate-plugin.mjs` の検査で確かめ、`plugin validation passed` になる。
- 配布 version を上げ、四つの宣言値と `expectedRelease` を揃える。

### 非目標

- 利用先repositoryの記録を直すこと。利用先の記録は利用先の作業が持つ。

### 受け入れ基準

- 4 件それぞれの決定と反映先が、この design と議論の記録から辿れる。
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。

## テスト方針

| 確かめること | 担当 | 手段 |
| --- | --- | --- |
| 足した文が入っている | assistant | `node scripts/verification/validate-plugin.mjs` |
| 足した文が文書の観点を満たす | assistant | `document-review`（更新時観点） |
| skill の構造が工程を抱え込んでいない | assistant | `skill-update-review`（`tasklist-executor`、`task-design` の編集後） |

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 変更 | 内容 | 確かめ |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/tasklist-executor/SKILL.md` | 提案1・2 | `document-review`（更新時観点）、`skill-update-review`（編集後）で候補なし |
| `plugins/tumeda-dev/skills/task-design/tasklist-design.md` | 提案3 | `document-review`（更新時観点） |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 提案4 | `document-review`（更新時観点）、`skill-update-review`（編集後）で候補なし |
| `scripts/verification/validate-plugin.mjs` | 提案1〜4 の足した文の検査 | `plugin validation passed` |
| 四つの宣言値と `expectedRelease` | 配布 version を 10.2.1 から 10.2.2 へ上げた（PATCH。既存の skill の内容の追加で、呼び出し方は増えない） | `plugin validation passed` |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
