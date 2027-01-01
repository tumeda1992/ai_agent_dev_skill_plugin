# 開発標準

開発にまつわる標準を置く場所。

## 収録している標準

- **[naming/](./naming/README.md)** — 名前を付けるあらゆる場面で守る標準。判断基準（対象を問わない原則の core、対象種別ごとの file・method、語ごとの misreadable_words）と、手段（索引の what_to_try、検算の reverse_translation、レビューの review）を持つ。
- **[entity_modeling/](./entity_modeling/README.md)** — エンティティ設計の判断基準。
- **[domain_driven_design/](./domain_driven_design/README.md)** — ドメイン駆動設計を採用する repository の基本。repository の context の宣言がある時だけ当てる。当てる条件と、各 file を開く場面は、群の README が持つ。
  - [adoption.md](./domain_driven_design/adoption.md) — 採用していると言える三つの状態と、その恩恵。正統に則っているかは論点にしない。
  - [layers.md](./domain_driven_design/layers.md) — 層ごとに置くもの・置かないもの、新しい code の置き場の決め方、層で書いた失敗。
  - [module_agreement.md](./domain_driven_design/module_agreement.md) — module の追加・分割・名前・境界を、設計で合意してから作ること。
  - [external_services.md](./domain_driven_design/external_services.md) — 外の service を呼ぶ code（依頼を組む code、応答を読む code）の置き場。
- **[module.md](./module.md)** — code の module（名前空間）の境界と入れ子の決め方。module は code を業務の概念でまとめ、入れ子は概念の一部を表す。code を置く module は、概念が含まれるかで決める。置き場の照合は `docs/common_standard/content_placement_policy.md` を参照する。
- **[object_fields.md](./object_fields.md)** — object に持たせる値（instance 変数）。その object に必然性を持って属する値だけを持たせ、method の間の受け渡しに使わない。
- **[code_structure_patterns/](./code_structure_patterns/README.md)** — 作業ごとに決めた code の構成のうち、repository を問わず使える部分の型。当てはまる型を構成の最初の案にし、型との差分だけを論点にする。型を足す・直す経路と、型の一覧を持つ。
- **development_flow/** — 開発の進め方の判断基準。
  - [branch_pr_issue.md](./development_flow/branch_pr_issue.md) — branch・PR・issue の対応と、merge が何を終わらせるか。
  - [work_scope.md](./development_flow/work_scope.md) — 作業中に出た判断や気付いた不備を、今の作業で扱うか。依頼が制限しない限り目的は本番で運用できる形までを含むこと、作業の目的の内外の判定と、目的の外の不備を拾うか切り出すか。
  - [build_depth.md](./development_flow/build_depth.md) — 作るものをどこまで作り込むか。既定の深さと、骨子で止めてよい時・微修正を重ねてよい時。
  - [incremental_consistency.md](./development_flow/incremental_consistency.md) — 段階的に作る時、将来の不足と作成済み部分の不整合を分け、現在の役割・受渡し・変更の影響を確かめる。
  - [version_upgrade.md](./development_flow/version_upgrade.md) — runtime・framework・library の version を、複数の版をまたいで上げる進め方。上げる前に基準を作り、一つの段には一種類の変更だけを入れ、大きく上げて動かない時だけ SemVer の上の桁から刻む。
  - [comparison_with_existing.md](./development_flow/comparison_with_existing.md) — 案が新しい物を作る・既にある物の使い方を変える時、物の種類ごとに、比べる既にある物と読む標準を引き、比べた結果を案に書く。
  - [proposal_self_review.md](./development_flow/proposal_self_review.md) — 答えを待つ提案を示す前に、書き手が当てる問いを、案がすることの種類ごとに並べた表。
- **infrastructure/** — 基盤（cloud の resource とその構成、環境の分け方）の作り方の判断基準。
  - [log_retention.md](./infrastructure/log_retention.md) — ログをどれだけ残すか。application のログは無期限に残し、cloud の service が自分で持つログは service と一緒に消えてよい。
  - [log_role.md](./infrastructure/log_role.md) — ログを何に使うか。ログは障害を調べる時の最終手段で、利用者が定常的に見る状態は app の data に持ち、画面か API で見せる。
  - [change_verification.md](./infrastructure/change_verification.md) — 基盤を作る・変えた後に、何を確かめれば完了とするか。変えた component の影響下にある動きを、すべて実物で確かめる。
  - [database_separation.md](./infrastructure/database_separation.md) — 開発の DB を本番と分けるか。個人用の service は共用してよく、他の人が使うことになる service や、溜まったデータを毀損しない形にしたい service は、分けるかを利用者と検討する。
  - [reference_implementation.md](./infrastructure/reference_implementation.md) — 基盤を建てる・変える時に、利用者が別の repository に持つ同じ形の基盤（参考実装）をどう使うか。最新を読んで同じ形を最初の案にし、差分だけを論点にする。
  - [review_environment.md](./infrastructure/review_environment.md) — 本番へ入れる前の変更を、開発機の外の実物で確かめる review 環境をどう持つか。作ることを既定にし、止めている状態を既定にして使う時だけ起動する。
  - [cost_judgment.md](./infrastructure/cost_judgment.md) — 基盤の resource を構成に入れるかを費用で決める。ゼロは目指さないが、継続的な費用は一件の額ではなく積み上がった額で考える。
  - [decommissioning.md](./infrastructure/decommissioning.md) — 使わなくなった基盤の仕組みを消す時に、何を消し何を残すか。作ったもの・付けたものまで辿って一覧にし、共有されているものは残す。消す前に他から使われていないことを、消した後に一覧と実物が合うことを確かめる。
  - [image_build.md](./infrastructure/image_build.md) — container image を手元で build するか、repository の CI で build するか。重い build は CI へ任せ、仕組みは各 repository が持つ。技術検証で使う時は、push の前に合意を取り、終わったら片付け、push の権限を名前で絞る。
  - [terraform/modules.md](./infrastructure/terraform/modules.md) — Terraform の module を意味のある単位でまとめる。作る順に制約がある resource は、module の切り替えではなく、PR と apply の順で入れる。
  - [terraform/syntax_by_version.md](./infrastructure/terraform/syntax_by_version.md) — Terraform と provider の版によって推奨される書き方が変わる項目（S3 backend の lock、子 module の `import` ブロック）。使う版に合った書き方を、確かめた版と出典付きで引く。
  - [terraform/version_pinning.md](./infrastructure/terraform/version_pinning.md) — Terraform の CLI、provider、CI で Terraform を入れる action の版を、repository の file で固定する。lock file を commit して CI では書き換えず、配布元で問題が報じられた時は版を上げない。

## この群の引き方

- `task-design` は、設計判断へ入る前にこの群の配下をすべて読む。「今回は命名判断を含むか」「entity 設計に該当するか」を skill 側で判定しない。
- `name-work-directory` は `naming/README.md` を入口とし、そこの引き方に従う。個別 file を名指ししない。

## この群の置き方

新しい標準をどこへ置くかは、次の問いで判断する。

**この標準が扱う対象は何か。**

- 開発そのもの（何を作るか、どう名付けるか、どう進めるか） → この群の配下。既存の群に当たらない時は、下の「新しい file と群を作る前に」に従う
- docs の書き方・構造化 → `documentation_standards/`
- 思考・議論のプロセス → `think_standards/`

docs を書くことも開発の一部だが、**書き方**の標準は `documentation_standards/` が持つ。この群が持つのは、開発の成果物と手順についての判断基準である。

### 新しい file と群を作る前に

新しい標準を置く時は、まず、その標準が判断される場面で既に読まれている文書（他の群の file、task-design の完成後の姿の section 等）に置けないかを確かめる。置けなければ、範囲が合う群の中に新しい file を作ることを提案する。範囲の合わない既存の文書へ足さない。

新しい群（directory）を作るのは、次のどれかに当たる時だけにする。

- 作る理由が、その時点の中身から示せる
- 群の名前が、豊かな領域を示す手堅い名前で、その後に増える中身が見える。例えば `infrastructure/terraform/` は、file が一つの時に、Terraform の標準が増える姿が見えて作った
- 既にある複数の file をまとめる、適切な親になる

当たらないのに群を作ると、群もその中の file も一つの話題のためだけになり、群の名前を将来の中身を見込んで付けることになる。作る理由を後から作り上げることにもなりやすい。

- やってしまいがちな失敗: 既存の群に当たらないことだけを理由に、一つの話題のための群を作る。例えば、API の呼び出し方を提供する側の都合で決める原則のために、部品の設計を扱う群を作ろうとした。原則は、呼び出し方を設計する時に読まれる task-design の完成後の姿の section と、作業の範囲の標準に置けた
- 判断の問い: 「この群を作る理由を、今ある中身から言えるか。将来の中身を見込んだ名前になっていないか」

## 維持規律

「配下をすべて読む」契約は、配下の file 数と分量に依存する。file を増やすときは、増やした後もこの契約が成立し続けるかを確認する。

判断の問い: **「増やした後の file 数と分量で、設計前調査の一段階として読み切れるか」**

読み切れないなら、file を増やす前に参照契約自体を見直す。数値上限は置かない。分量が file 数に比例しないためである。

現在は 41 file・約 200KB である（`naming/` に README・core・file・method・what_to_try・reverse_translation・review・misreadable_words、`entity_modeling/` に README・core・table_mapping・evacuation、`domain_driven_design/` に README・adoption・layers・module_agreement・external_services、`code_structure_patterns/` に README・external_ai_request、`development_flow/` に branch_pr_issue・work_scope・build_depth・incremental_consistency・version_upgrade・comparison_with_existing・proposal_self_review、`infrastructure/` に log_retention・log_role・change_verification・database_separation・reference_implementation・review_environment・cost_judgment・decommissioning・image_build・terraform/modules・terraform/syntax_by_version・terraform/version_pinning、直下に module・object_fields、この README）。

このうち `naming/` の手段（`what_to_try.md`、`reverse_translation.md`、`review.md`）は、名前を作る場面・評価する場面でのみ引く。判断基準（`core.md`、`file.md`、`method.md`）とは使う場面が違うが、**「詰まったときだけ読む」という例外を設けない**。例外を設けると「詰まっているか」の判定が入り、詰まっていることに気づいていない状態で標準に触れないまま進む経路ができる。判定を挟まないことがこの契約の目的である。
