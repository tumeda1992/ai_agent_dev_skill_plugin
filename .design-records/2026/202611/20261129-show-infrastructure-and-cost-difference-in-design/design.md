# Design: 完成後の姿で、インフラの構成と料金の差額を一つの姿として読めるようにする

## 元の依頼内容

利用先 repository の作業から、`escalate-plugin-skill-fix` の即時の引渡しで受けた。引き渡された内容（利用先 repository 固有の情報を除いた形）をそのまま記す。

1. 提案: task-design の完成後の姿の section（`plugins/tumeda-dev/skills/task-design/templates/outcome-sections/`）に、インフラの構成を一つの姿として書く section を足す。インフラとアプリケーションの両方を変える設計で、どの部品がどこで動き、何がどこへ繋がり、どの呼び出しが結果を待ち（同期）どれが後で走るか（非同期）、ローカルと本番で何が違うかを、処理の流れや code の配置の記述から切り離して読めるようにする。あわせて、インフラの料金、特に今の請求との差額を併記して表せるようにする（別の提案を同じ引渡しに含める。既存の `plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md` との関係も設計で決める）。

2. 具体例（汎用化済み）: ある利用先 repository の設計で、記録の登録を serverless の API がその場で行い、時間のかかる計算を batch の job が後で行い、DB へは private な network の中からだけ繋ぎ、API は IPv6 の外向きの経路で job を投入し、ローカルでは同じ計算を別の process で走らせる構成を決めた。design.md は、これらを操作の流れ、runtime・設定・環境構築、code の責務配置の各 section に処理ごとに書いた。利用者は design.md を読んで、ローカルと本番のそれぞれで、どこが同期でどこが非同期か、どのタイミングで結果を見るか、インフラの構成がどうなるかを読めなかった。利用者はふだんインフラだけ、またはアプリケーションだけを変える作業をしており、その時は読めていた。料金については、構成の案を比べた時、案ごとの固定の月額と今の請求との差額を、議論の記録にしか書けなかった。完成後の姿に料金と差額を書く欄が無く、private な network の中だけに開く案を NAT gateway の固定の月額だけで選び、後から要るもの（VPC endpoint 等）の費用を比べ損ねたことが、利用者の指摘で分かった。

3. 根拠（assistant が書いた部分）: 今の outcome section の catalog は、操作、画面、data、呼び出し元の契約、code の構造、runtime と設定等を対象にし、インフラの構成を一つの姿として書く section を持たない。インフラを runtime・設定や操作の流れに混ぜて書くと、部品の配置、繋がり、同期・非同期の境目、環境ごとの違い、料金が処理ごとに散り、全体の構成を一度に読めない。インフラだけ、またはアプリケーションだけを変える作業では混ざらないため、問題が見えにくい。料金と差額は、構成の判断を分けたのに、完成後の姿に書く場所が無かった。

4. 利用者が合意した範囲: 今すぐ plugin へ引き渡すことと、料金・差額の提案を一緒に引き渡すことは、利用者の原文で指示された。section の中身（何の欄を持つか、既存の section との境界、料金の欄をどこに置くか）は未合意で、この設計で合意する。

利用者の原文（今回）:

> ok。design.md読んだけど、同期非同期読めないな。
>
> というより、処理にぐちゃっと纏まってるから、インフラ構成も読めない。いつもインフラしか変えないとかアプリケーションしか変えないから読めてたけど混ざると読めなくなるな。
>
> コストの差額併記のエスカレだけ共連れして、インフラの完成後の姿のテンプレをエスカレで作っちゃうか

利用者の原文（料金・差額の提案の時）:

> あと、エスカレとして、完成の姿のテンプレに、インフラ料金、特に差額併記を表現できるようになりたいな。新しく作るでも、適切なところがあるならそこに混ぜ込むでも。インフラは今アプリケーションでの表現と同じように扱ってるけど、今のままでいいのかと独立させた方がいいか迷う

---

## TL;DR

インフラとアプリケーションの両方を変える設計で、design.md の完成後の姿がインフラを処理ごとに散らして書き、読み手は、どこで何が動くか、どこが同期でどこが非同期か、ローカルと本番で何が違うか、料金が今といくら変わるかを、一度に読めなかった。task-design の完成後の姿に、インフラの構成を一つの姿として書く section を足し、その中で料金と今の請求との差額を書けるようにする。終了時には、インフラを変える設計で task-design がこの section を選び、読み手が一つの section だけで構成と料金の差額を読める。

---

## 完成後の姿

### 文書以外に作るfileの中身

**対象と読者:**

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/infrastructure.md`（design.md での見出しは `### インフラの構成`） | task-design で design.md を書く assistant | インフラを変える設計で、構成と料金の差額を一つの section に書ける |
| 同上を使って書かれた design.md | design を読んで合意する利用者 | 構成、同期・非同期の境目、環境ごとの違い、料金の差額を一つの section で読める |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/catalog.md` | task-design | 新しい section を選ぶかを判断できる |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/README.md` | task-design | 新しい section を design.md のどこへ並べるかを判断できる |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` | 利用先から plugin repository へ提案を引き渡す assistant | plugin repository へ移った直後に、既定 branch の遅れと plugin の版の食い違いに気づき、作業を始める前に更新と反映を案内できる（締めくくりの doc-enricher の提案。`task-design-discussion.md` 論点8） |

**完成後の内容と構造:**

**新しい section の範囲（`task-design-discussion.md` 論点1）:**

`infrastructure.md` は「インフラの構成」を受け持つ。環境（ローカル、review、本番等）ごとに、どの部品（process、container、cloud の service、入口）がどこで動くか、部品の間の繋がり（呼ぶ向き、network の経路、どこから到達できるか）、どの呼び出しが結果を待ち（同期）どれが後で走るか（非同期）と結果がいつ見えるか、何を一つの単位として届けるか（container の image、function 等）、選んだ構成の料金と今の請求との差額。

README の「追加を検討中のsection」の「architecture（codeの構造以外）」は、この section で実現したものとして候補から外す。security、performance、compatibility の候補は残す。

名前を `architecture.md` にしないのは、security や runtime まで入る広すぎる名前だからである（code の構造の section の名前を `code-structure.md` にした時と同じ理由。`.design-records/2026/202608/20260808-focus-tasklists-on-staged-implementation/task-design-discussion.md` の論点23）。同期・非同期の境目を同じ section に置くのは、境目が環境ごとに違い、部品の配置と並べないと読めないためである。


**記入の形（`task-design-discussion.md` 論点2）:**

design.md の `### インフラの構成` の下に、次の四つの欄をこの順で持つ。

1. **構成図**: 部品と、部品の間の繋がりを描く。繋がりには同期か非同期かを書き、今回足す部品・変える部品・消す部品に印を付ける。
2. **部品**: 表。行は部品、列は置き場、届ける単位、その部品が呼べるもの（権限）。
3. **繋がり**: 表。行は呼ぶ側から呼ばれる側への一本の繋がり、列は経路（network、入口、認証）、同期か非同期か、呼んだ側がその場で受け取るもの、結果が見えるまで。
4. **料金**: 下の「料金の欄」の形で書く。

環境（ローカル、review、本番等）は、他の環境と違いがある環境だけを書く。多くの作業ではローカルと本番が違うため、両方を書く。本番と同じ環境（review 環境等）は書かない。構成図は書く環境ごとに描き、表の置き場、経路、結果が見えるまでの列も、書く環境ごとに分ける。どの環境にも違いが無ければ、構成図も列も一つにする。違いの無い環境を書かないのは、同じ内容が重なり、違いのある所が埋もれるためである。

図で全体を先に見て、表で一つの部品・一本の繋がりごとの値を比べる順にする。部品の表に権限と届ける単位を置くのは、基盤の作業の design は実際に作る resource と権限を具体的に書くと決まっているためである（`docs/development_standards/infrastructure/reference_implementation.md`）。構成図の記法は `documentation_standards/expression_notation.md` の選び方に従い、template では固定しない。

起点の具体例をこの形で書くと、繋がりの表は次の二行になり、ローカルと本番のどこが同期でどこが非同期か、結果をいつ見るかが読める（template の具体的な記述例に使う）。

| 呼ぶ側 → 呼ばれる側 | 経路 | 同期／非同期 | 呼んだ側がその場で受け取るもの | 結果が見えるまで |
| --- | --- | --- | --- | --- |
| 登録を頼む人 → 登録の入口 | 本番は HTTPS・署名、ローカルは shell | 同期 | 登録の結果 | その場 |
| 登録の入口 → 計算 | 本番は IPv6 の外向きで job を投入、ローカルは同じ container の別 process を起こす | 非同期 | 投入を受け付けたことだけ | 計算の結果は、job（ローカルは process）の起動と計算の後 |


**料金の欄（`task-design-discussion.md` 論点3）:**

- 課金される resource ごとの表を持つ。行は、部品の表の部品だけでなく、その構成で動かすために付いてくる resource（NAT gateway、VPC endpoint、log の保存、image の保管等）も一行ずつ挙げる。列は、課金の型（時間で課金 ／ 使った量で課金 ／ 一度だけ）、見積もりの前提（使う量、動かす時間）、月額の見積もり、出典と時点（公式の料金表と読んだ日）。
- 表の後に、この構成で変わる範囲の今の請求（出典と期間）、この構成の後の月額の見積もり、差額を書く。金額は請求と同じ通貨で書く。
- 比べた構成の案の料金は議論の記録に同じ表の形で残す。design には、料金の差が選んだ理由になった時だけ、採らなかった案の料金を設計意図として書く（`outcome-sections/README.md` の「設計意図をどこに置くか」の代替案の条件）。

行を課金される resource ごとにするのは、起点の具体例の失敗（NAT gateway の固定の月額だけで案を選び、後から要る VPC endpoint の費用を数え漏れた）を、表の欠けとして見えるようにするためである。課金の型と出典・時点の列は、`cost_judgment.md` の「課金の型を分けて考える」「サービスごとの料金は写さない」に合わせる。


**既存の section との書き分けと並べる位置（`task-design-discussion.md` 論点4）:**

| 内容 | 書く section |
| --- | --- |
| 部品がどこで動き、どう繋がり、どの呼び出しが同期か非同期か、結果がいつ見えるか、届ける単位、料金 | `infrastructure.md` |
| 操作する人が何をした時、どの呼び出しが何回、どの順で起きるか | `interaction-flow.md`（どの部品で動くかは `infrastructure.md` の部品の名前で参照する） |
| 部品へどの設定の値をどこから渡し、足りない時にどうなるか | `runtime-and-configuration.md` |
| code の中の責務、module、依存の向き | `code-structure.md` |

既存の三つの section の comment に、送り先として `infrastructure.md` を一文ずつ足す。

- `interaction-flow.md` の「このsectionに書くこと・書かないこと」: 「各stepがどの部品（process、cloudのservice等）で動くか、どの呼び出しが同期か非同期かは`infrastructure.md`に書き、このsectionでは部品の名前で参照する。」
- `runtime-and-configuration.md` の「記述のMUST」の後: 「部品の配置、部品の間の繋がり、同期・非同期の境目、料金は`infrastructure.md`に書き、このsectionでは部品へ渡す設定と、足りない時の挙動だけを書く。」
- `code-structure.md` の「このsectionに書くこと・書かないこと」の送り先の一文（「data schema、実行環境・deployの条件、security、performanceは、それぞれを扱うsectionへ送る」）に、「部品の配置と繋がりは`infrastructure.md`」を足す。

README の並べ方:

- 「今あるsectionの前後関係」に足す: 「`infrastructure.md`は、同じ部品を扱う`interaction-flow.md`と`runtime-and-configuration.md`より前へ置く。部品の名前と置き場を先に読むと、操作の各stepや設定がどの部品のものかを推測せずに読める。」
- 「前後が決まらない時の並び順」で、`skill-policy.md` の次、`interaction-flow.md` の前に `infrastructure.md` を入れる。

送り先の一文を既存の section の側に置くのは、起点の具体例の失敗（インフラを既存の section に処理ごとに書き込んだ）を、既存の section を書いている時点で止めるためである。


**選ぶ条件（`task-design-discussion.md` 論点5）:**

`catalog.md` の表に足す行:

| 完成後に変わるもの | 読むsection | 主な移行元 | 選ぶかを決める問い |
| --- | --- | --- | --- |
| 部品（process、container、cloudのservice、入口）の置き場、部品の間の繋がりと同期・非同期、届ける単位、料金 | `infrastructure.md` | `outcome-sections/README.md`の追加候補「architecture（codeの構造以外）」 | 部品を足す・消す・置き場を変えるか、部品の間の繋がり（経路、同期・非同期）を変えるか、インフラの料金が変わるか |

「codeが中心でない作業で必ず選ぶsection」に足す行:

| 作業の中心 | MUSTで選ぶsection | 条件に応じて併用 |
| --- | --- | --- |
| 基盤（cloudのresourceとその構成、それを届けるworkflow）の新設・変更 | `infrastructure.md` | 部品へ渡す設定と、足りない時の挙動を設計する`runtime-and-configuration.md`、基盤を届けるworkflowを設計する`workflow.md` |

問いを具体 case に当てた結果: 起点の構成、review 環境を足す作業、既にある server から新しい外部の service を呼ぶ作業では選ばれ、method の名前の変更、既にある部品へ渡す設定の値だけの変更では選ばれない。基盤の作業を必ず選ぶ表に足すのは、基盤だけの作業は code が中心でなく、問いだけに任せると選び漏れる経路が残るためである。


**`cost_judgment.md` との分担（`task-design-discussion.md` 論点6）:**

費用で入れるかを決める基準は `cost_judgment.md` が持ち、`infrastructure.md` の料金の欄はその基準を写さずに参照する。`cost_judgment.md` の「入れるかを金額で決める手順」の末尾に、次の一文を足す。

> 選んだ構成の料金と、今の請求との差額は、task-designの`design.md`の`### インフラの構成`の料金の欄に書く。比べた案の料金は、その設計の議論の記録に残す（書く形は[`infrastructure.md`](../../../skills/task-design/templates/outcome-sections/infrastructure.md)）。


**配置・形式:**

- 配置: `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/`。他の section と同じく、HTML の comment に「なぜ必要か」「NG」「具体的な記述例」「記述のMUST」「判断基準」を持ち、その後に記入の形を持つ。
- 正とする記述と重複の防止: 費用の判断の基準（入れるかを費用で決める考え方）は `cost_judgment.md` を正とし、新しい section へ写さない。サービスごとの料金は plugin へ写さない（`cost_judgment.md` の「サービスごとの料金は写さない」）。

---

## 要件（Requirements）

### MUST（必達）

- インフラとアプリケーションの両方を変える設計で、部品の置き場、部品の間の繋がり、同期・非同期の境目、環境ごとの違いを、一つの section で読める。
- その section で、選んだ構成の料金と、今の請求との差額を書ける。
- 既存の section と同じ内容を写さない（catalog の「同じ内容を複数のsectionへ写さない」）。
- サービスごとの料金と性質を plugin へ写さない。

### SHOULD（できれば）

なし

### MAY（あれば嬉しい）

なし

### 非目標

- 利用先 repository の既存の design.md を、新しい section の形へ書き直すこと。利用先の作業で、その作業の design として行う。
- README の「追加を検討中の section」の security、performance、compatibility。今回の不足（インフラの構成と料金が読めない）とは別の候補であり、必要になった作業で範囲を決める。

### 受け入れ基準

- 具体例（汎用化した構成）を新しい section の形で書いた時、ローカルと本番のそれぞれで、どこが同期でどこが非同期か、結果をいつ見られるか、料金が今といくら変わるかが、その section だけで読める。
- 起点の具体例以外に、新しい section を選ぶはずの case と、選ばないはずの case（アプリケーションだけを変える作業等）に catalog の問いを当て、意図どおりに分かれる。
- `scripts/verification/validate-plugin.mjs` が通る。
- 配布 version が 10.0.2 になり、宣言値の四箇所と `scripts/verification/validate-plugin.mjs` の `expectedRelease` が同じ値である（`task-design-discussion.md` 論点7。PATCH: 呼び出し方は増えない）。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 部品が多い構成で、繋がりの表が長くなり読みにくくなる（起点の具体例では二行で足り、多い構成では確かめていない） | 実際の設計で読みにくくなったら、その作業から plugin への改善の提案として扱う。今は表の行の絞り方を決めない |
| インフラとアプリケーションの両方を変える設計で、操作の流れや設定の section にも部品の置き場を書いてしまい、同じ内容が二箇所に出る | 既存の三つの section（`interaction-flow.md`、`runtime-and-configuration.md`、`code-structure.md`）の comment に、`infrastructure.md` への送り先の一文を置いた |
| 利用者の環境の plugin が更新されるまで、task-design が新しい section を選べない | 取り込みの後に plugin を更新し、利用者が `/reload-plugins` を打つ（`escalate-plugin-skill-fix` の「取り込みと反映」） |

---

## テスト方針

- assistant が `scripts/verification/validate-plugin.mjs` を走らせ、通ることを確かめる。新しい file の存在、catalog の行、README の前後関係の一文、`cost_judgment.md` の案内の一文を検査する。
- assistant が `document-review` を、新しい `infrastructure.md` に作成時と更新時の観点で、変えた既存の md に更新時の観点で当てる。
- assistant が `skill-update-review` を、構造案の採用前と編集後に当てる。
- 選ぶ問いを具体 case に当てた結果（選ぶはずの三つ、選ばないはずの二つ）は、議論の記録の論点5 で確かめた。
- 利用者にしか確かめられないこと（この section で書いた design.md を読んで、構成・同期非同期・結果を見るタイミング・料金の差額が読めるか）は、元の作業（利用先 repository）で design.md をこの section で書き直した時に、利用者が読んで確かめる。この作業の中では確かめない。

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/catalog.md`: 完成後に変わるものごとに section を選ぶ。同じ内容を複数の section へ写さない。選ぶかを決める問いを各行に持つ。
- `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/README.md`: 新しい section を正式に採り入れる時は、他 section との書き分け、前後関係、前後が決まらない時の並び順での位置をこの README へ足す。位置が決まらないまま catalog へ足さない。「追加を検討中のsection」に「architecture（codeの構造以外）」（process や service の構成、deploy の単位等）が候補として載っており、他 section との書き分け、正式な名前、template が未決である。
- `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/runtime-and-configuration.md`: 設定名と値の取得元、環境別の完成状態（配置・起動条件と外から確かめられる結果）、不足・不整合時の挙動を書く。
- `plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md`: 基盤の resource を構成に入れるかを費用で決める判断基準。継続的な費用は積み上がった額で考え、時間で課金されるものと量で課金されるものを分ける。サービスごとの料金は写さず、参考実装の最新かその時の公式の料金表を読む。
- `plugins/tumeda-dev/docs/development_standards/infrastructure/reference_implementation.md`: design の完成後の姿には、参考実装への参照ではなく、実際に作るもの（directory の構成、resource と権限、workflow の手順等）を具体的に書く。
- 過去の決定: `.design-records/2026/202611/20261121-incorporate-escalated-infrastructure-design-improvements/`。基盤に固有の知識は、すべての設計で通る skill の手順へ足さず、`docs/development_standards/infrastructure/` の標準として置いた。費用の判断はそこで `cost_judgment.md` として作った。

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/infrastructure.md` | 新設。`### インフラの構成` の comment（移行元、なぜ必要か、NG、具体的な記述例、記述のMUST、書くこと・書かないこと、判断基準）と、構成図・部品・繋がり・料金の記入の形 | document-review（作成時・更新時の観点）で、移行元の参照を「旧」と分かる書き方へ直した。skill-update-review（設計時・編集後）は候補なし。skill-creator は使わず直接編集した | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/catalog.md` | 選ぶ行と、「codeが中心でない作業で必ず選ぶsection」の基盤の作業の行を足した | validator が `infrastructure.md` の行を検査して通る。document-review で移行元の参照を直した | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/README.md` | 前後関係の一文と、並び順の 3 番目に `infrastructure.md` を足した。追加候補「architecture（codeの構造以外）」を外した | validator が前後関係の一文を検査して通る。document-review で直す所は無かった | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `interaction-flow.md`、`runtime-and-configuration.md`、`code-structure.md`（同じ directory） | `infrastructure.md` への送り先の一文を足した | document-review（更新時の観点）で直す所は無かった | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md` | 「入れるかを金額で決める手順」の末尾に、料金と差額を書く場所への案内を足した | validator が案内の一文を検査して通る。相対 link が `infrastructure.md` を指すことを確かめた | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `scripts/verification/validate-plugin.mjs` | outcome section の一覧に `infrastructure.md` を足し、catalog・README・`cost_judgment.md` の検査を三つ足した。`expectedRelease` を 10.0.2 にした | `node scripts/verification/validate-plugin.mjs` が `plugin validation passed` | [受け入れ基準](#受け入れ基準) |
| 配布 version の宣言値の四箇所 | 10.0.1 から 10.0.2 にした | validator の version の照合が通る | [受け入れ基準](#受け入れ基準) |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` | 「作業対象の切り替え」に、移った直後に既定 branch を remote の最新へ揃え、正本の配布 version と利用者の環境の plugin の版を比べ、正本が新しければ更新と反映を先に案内する段落を足した（締めくくりの doc-enricher の提案。`task-design-discussion.md` 論点8） | document-review（更新時の観点）で、plugin repository を指す「正本」を「plugin repository」へ直した（この repository は自身を文脈なく「正本」と呼ばない）。skill-update-review（編集後）は候補なし（移った直後の確かめは引渡しの経路の一段で、独立した工程を抱え込まない） | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし

