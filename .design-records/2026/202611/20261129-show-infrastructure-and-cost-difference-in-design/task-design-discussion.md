# 議論記録

## 論点1: 新しい section が受け持つ範囲と、その名前

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及 大: 範囲が欄・既存 section との書き分け・選ぶ条件・料金の欄の置き場をすべて決める。戻しにくさ 中: 名前を catalog・README・validator が参照する。他は小）

### イテレーション0（論点1）: 範囲と名前を決める

#### 提案0（論点1）

##### この提案で使う語

- 部品: 処理を動かす単位。process、container、cloud の service（function、job の実行基盤、DB 等）、network の入口（HTTP の入口、queue）を含む。
- 環境: ローカル（開発機）、review、本番のように、同じ部品の集まりを別の場所で動かす単位。

##### 決める範囲

新しい section が何を受け持ち、何と呼ぶか。欄の並べ方（論点2）、料金の欄の形（論点3）、既存の section との書き分けと並べる位置（論点4）、選ぶ条件（論点5）は、この範囲の上に別に決める。

##### 案

- a.（推奨）範囲を「インフラの構成」とし、名前を `infrastructure.md`（design.md での見出しは `### インフラの構成`）にする。
    - 受け持つもの: 環境ごとに、どの部品がどこで動くか。部品の間の繋がり（呼ぶ向き、network の経路、どこから到達できるか）。どの呼び出しが結果を待ち（同期）、どれが後で走るか（非同期）と、結果がいつ見えるか。何を一つの単位として届けるか（container の image、function 等）。選んだ構成の料金と、今の請求との差額。
    - README の「追加を検討中のsection」の「architecture（codeの構造以外）」（process や service の構成、deploy の単位等）は、この section で実現したものとして候補から外す。security、performance、compatibility の候補は残す。
- b. 範囲を「architecture（codeの構造以外）」全体とし、名前を `architecture.md` にする。
    - security、performance 等まで入れられる名前で、何を書けば足りるかが名前から決まらない。
- c. 新しい section を作らず、`runtime-and-configuration.md` に構成図と料金の欄を足す。
    - `runtime-and-configuration.md` は設定ごとの値の取得元と、その設定が決める挙動を書く section で、部品の配置と繋がり、料金はそこに入らない。
- d. 範囲を cloud の resource だけに絞り、ローカルの部品と同期・非同期の境目を入れない。
    - 起点の具体例で読めなかったのは、ローカルと本番のそれぞれでどこが同期でどこが非同期かであり、ローカルの部品と同期・非同期の境目を外すと、起点の不足が残る。

##### 推す理由

- 利用者は「インフラの完成後の姿のテンプレ」を作ると言い、読めなかったものを「インフラ構成」と呼んだ。名前を利用者の言葉に合わせ、何が入るかを名前から想像できるようにする。
- 名前を `architecture` にしない理由は、過去の決定（`.design-records/2026/202608/20260808-focus-tasklists-on-staged-implementation/task-design-discussion.md` の論点23）と同じである。そこでは code の構造の section を `architecture.md` にすると「security、runtime、deployment等まで含められて広すぎ」るため、対象を絞った `code-structure.md` にした。
- 同期・非同期の境目は、部品の間の繋がりの性質（呼んだ側が結果を待つか）として、構成と同じ section で読む。起点の具体例では、ローカルは同じ container の中の別 process、本番は別の cloud の service で後から計算しており、境目が環境ごとに違う。部品の配置と一緒に見ないと読めない。

##### この提案で決めないこと

- 欄の並べ方と、構成図をどう描くか（論点2）。
- 料金の欄の形（論点3）。
- 既存の section との書き分けと、README の並べ方の位置（論点4）。
- catalog で選ぶ問いと、必ず選ぶ作業（論点5）。

#### 検討記録（論点1・イテレーション0）

##### 起点

- 利用先の作業の design.md が、インフラを操作の流れ・runtime・code の配置に処理ごとに書き、利用者がローカルと本番の同期・非同期、結果を見るタイミング、インフラの構成を読めなかった（`design.md` の「元の依頼内容」）。
- 利用者の原文（今回）: 「処理にぐちゃっと纏まってるから、インフラ構成も読めない。いつもインフラしか変えないとかアプリケーションしか変えないから読めてたけど混ざると読めなくなるな。…インフラの完成後の姿のテンプレをエスカレで作っちゃうか」。料金の提案の時の原文: 「新しく作るでも、適切なところがあるならそこに混ぜ込むでも。インフラは今アプリケーションでの表現と同じように扱ってるけど、今のままでいいのかと独立させた方がいいか迷う」。今回の原文で、独立した template を作る方向が示された。

##### 確かめた既存の記述（2026-11-29）

- `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/README.md` の「追加を検討中のsection」に「architecture（codeの構造以外）」がある。対象の候補は「processやserviceの構成、deployの単位等、codeの構造、実行環境の設定、security、performanceの各sectionだけでは完成後の全体の構成を表せない、architecture上の変化」で、未決事項は「独立したarchitectureのsectionが要るか、必要な具体case、他sectionとの書き分け、正式な名前、template」。
- 同じ README の「候補を扱う時の制約」は、「根幹だから」「横断するから」という理由だけで汎用の section へまとめず、既存の section と異なる完成の判定・固有の失敗例・固有の書き方の手引きが要る場合だけ足すと定める。今回は、固有の失敗例（起点の具体例）と、既存の section と異なる完成の判定（構成・同期非同期・料金を一つの section で読めるか）がある。
- `runtime-and-configuration.md` は、設定名と値の取得元、環境別の完成状態（配置・起動条件と、外から確かめられる結果）、不足・不整合時の挙動を書く。部品の間の繋がりと料金の欄は持たない。
- `code-structure.md` は「data schema、実行環境・deployの条件、security、performanceは、それぞれを扱うsectionへ送る」と書き、code の外の構成を受け持たない。
- 過去の決定: `.design-records/2026/202608/20260808-focus-tasklists-on-staged-implementation/task-design-discussion.md` の論点23 は、code の構造の section の名前について「`architecture.md`はsecurity、runtime、deployment等まで含められて広すぎ」として `code-structure.md` を選んだ。

##### 案の比較

- b は、名前が広すぎるという過去の決定の理由がそのまま当たる。
- c は、`runtime-and-configuration.md` の範囲（設定ごとの条件と挙動）に部品の配置・繋がり・料金を足すことになり、名前と入口の説明が約束する範囲に入らない（plugin の `naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」）。
- d は、起点の不足（ローカルと本番の同期・非同期）を残す。
- a の「インフラ」は、ローカルの container や process まで含めて呼ぶ。利用者の言葉で、部品がどこで動きどう繋がるかを指す。初見の読み手が「サーバ、cloud の resource、network とその繋がり」を想像する方向と一致する（`naming/review.md` の「誤解の方向で判定する」）。

##### skill-update-review（設計時）の結果

- 対象: `plugins/tumeda-dev/skills/task-design/SKILL.md`（更新、設計時）。構造案: `templates/outcome-sections/` に新しい template の file を一つ足し、catalog と README に行を足す。`SKILL.md` 本体と他の内部指示の手順は変えない。
- 結果: 候補なし。新しい section は独立した template の file で、`SKILL.md` と他の内部指示へ工程を抱え込まない。「料金の欄を直す」という変更 case を当てると、新しい file だけを直せば済む。
- 読んだ範囲: `SKILL.md` は全文。`wrap-up.md`、`work-handoff-contracts.md`、`roadmap-design.md`、`tasklist-design.md` は各行の先頭 220 字まで。一部の section の template（`data.md`、`screen.md` 等）は読んでいない。どれも一つの section を一つの file に持ち、既に分かれている。

#### 提案0へのフィードバック（論点1）

**結果:** a で合意。

> ok

### 決定（論点1）

新しい section は「インフラの構成」を受け持つ。file は `plugins/tumeda-dev/skills/task-design/templates/outcome-sections/infrastructure.md`、design.md での見出しは `### インフラの構成` とする。

- 受け持つもの: 環境（ローカル、review、本番等）ごとに、どの部品（process、container、cloud の service、入口）がどこで動くか。部品の間の繋がり（呼ぶ向き、network の経路、どこから到達できるか）。どの呼び出しが結果を待ち（同期）、どれが後で走るか（非同期）と、結果がいつ見えるか。何を一つの単位として届けるか（container の image、function 等）。選んだ構成の料金と、今の請求との差額。
- README の「追加を検討中のsection」の「architecture（codeの構造以外）」は、この section で実現したものとして候補から外す。security、performance、compatibility の候補は残す。

選択理由: 名前を利用者の言葉（インフラ構成）に合わせ、何が入るかを名前から想像できるようにする。`architecture` は security や runtime まで入る広すぎる名前として、code の構造の section の名前を決めた時に退けている（`.design-records/2026/202608/20260808-focus-tasklists-on-staged-implementation/task-design-discussion.md` の論点23）。同期・非同期の境目は、部品の間の繋がりの性質として構成と同じ section で読む。境目は環境ごとに違い、部品の配置と並べないと読めない。`runtime-and-configuration.md` に足す案は、設定ごとの条件と挙動を書く section の範囲に入らない。cloud の resource だけに絞る案は、起点の不足（ローカルと本番の同期・非同期）を残す。

## 論点2: 新しい section の欄と、構成の描き方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及 大: 欄が template の本体になる。確かめる手間 中: 具体例を書いた形で確かめる。他は小）

**依存先:** 論点1（範囲が決まれば、範囲に入るものを欄へ並べる案を作れる）

### イテレーション0（論点2）: 欄と、その並べ方を決める

#### 提案0（論点2）

##### 決める範囲

`infrastructure.md` の記入の形（design.md の `### インフラの構成` の下に何の欄を、どの順で持つか）。料金の欄の中身は論点3、既存の section との書き分けは論点4 で決める。ここでは料金の欄を置く位置だけを決める。

##### 案

- a.（推奨）次の四つの欄を、この順で持つ。
    1. **環境ごとの構成図**: 環境ごとに一枚。部品と、部品の間の繋がりを描く。繋がりには同期か非同期かを書き、今回足す部品・変える部品・消す部品に印を付ける。
    2. **部品**: 表。行は部品、列は環境ごとの置き場、届ける単位、その部品が呼べるもの（権限）。同じ部品が環境ごとにどこで動くかを横に並べて比べられる。
    3. **繋がり**: 表。行は呼ぶ側から呼ばれる側への一本の繋がり、列は経路（network、入口、認証）、同期か非同期か、呼んだ側がその場で受け取るもの、結果が見えるまで（環境ごと）。
    4. **料金**: 形は論点3。
- b. 環境ごとの構成図と料金だけを持ち、表を持たない。
    - 同期・非同期、結果が見えるまで、権限のように一本の繋がりや一つの部品が持つ値を、図の線や箱に書き込むことになり、比べにくい。
- c. 環境ごとに小 section（「ローカルの構成」「本番の構成」）を分け、それぞれに構成・繋がり・料金を書く。
    - 同じ部品が二つの小 section に分かれて出るため、環境の違い（どこが同期でどこが非同期か）を見比べるには二つを行き来する。

##### a で書いた例

起点の具体例（汎用化した構成）を a の形で書くと、次のようになる。

**環境ごとの構成図（本番）:**

```text
登録を頼む人 ──HTTPS・署名──▶ [新] API（function。private network に繋ぐ）──同期──▶ DB（private network の中）
                                   │
                                   └──非同期・IPv6 の外向き──▶ [新] job の実行基盤 ──▶ DB
                                                                   └──失敗──▶ [新] 通知 ──▶ 運用する人の email
```

**環境ごとの構成図（ローカル）:**

```text
開発者の shell ──▶ app の container（登録の task）──同期──▶ DB（本番と共用）
                        │
                        └──非同期・別 process を起こす──▶ 同じ container の計算の process ──▶ DB
```

**部品:**

| 部品 | ローカル | 本番 | 届ける単位 | 呼べるもの（権限） |
| --- | --- | --- | --- | --- |
| 登録の入口 | app の container の task | API（function） | app の image | DB、job の投入 |
| 計算 | 同じ container の別 process | job の実行基盤 | 同じ app の image | DB |
| DB | 本番と共用 | private network の中の DB | なし | なし |

**繋がり:**

| 呼ぶ側 → 呼ばれる側 | 経路 | 同期／非同期 | 呼んだ側がその場で受け取るもの | 結果が見えるまで |
| --- | --- | --- | --- | --- |
| 登録を頼む人 → 登録の入口 | 本番は HTTPS・署名、ローカルは shell | 同期 | 登録の結果（作った人、既にいた人、誤り） | その場 |
| 登録の入口 → 計算 | 本番は IPv6 の外向きで job を投入、ローカルは別 process を起こす | 非同期 | 投入を受け付けたことだけ | 計算の結果は、本番は job の起動と計算の後、ローカルは process の起動と計算の後 |

（料金の欄は論点3 の形で続く）

##### 推す理由

- 構成図で全体を先に見て、表で一つの部品・一本の繋がりごとの値を比べる順にする。図は配置と繋がりを一度に見せるのに向き、値の比較には向かない（plugin の `documentation_standards/expression_notation.md`「図」の弱点、「表 — 規則的な交差の関係」）。
- 起点の具体例で読めなかった「ローカルと本番のどこが同期でどこが非同期か」「結果をいつ見るか」は、繋がりの表の一行で、環境ごとに横に並ぶ。
- 部品の表に権限と届ける単位を置くのは、基盤を作る作業の design が、参考実装への参照ではなく実際に作るもの（resource と権限等）を具体的に書くと決まっているためである（`docs/development_standards/infrastructure/reference_implementation.md`）。

##### この提案で決めないこと

- 料金の欄の中身（論点3）。
- 構成図の描き方の記法（mermaid かアスキーアートか）。`expression_notation.md` の選び方に従い、この section の template では固定しない。
- 既存の section と重なる内容をどちらに書くか（論点4）。

#### 検討記録（論点2・イテレーション0）

- 起点: 論点1 の決定（受け持つもの: 部品の置き場、繋がり、同期・非同期と結果が見えるまで、届ける単位、料金と差額）。
- 欄の作り方: 決定の受け持つものを、一つの部品が持つ値（置き場、届ける単位、権限）と、一本の繋がりが持つ値（経路、同期・非同期、受け取るもの、結果が見えるまで）に分けた。二つは行の単位が違うため一つの表にできず、表を二つにした。全体を一度に見る図を先頭に置いた。
- 起点の具体例を当てて確かめた: 上の「a で書いた例」を書き、繋がりの表の二行で、利用者が読めなかった「同期か非同期か」と「結果をいつ見るか」がローカルと本番の両方について読めることを確かめた。
- b と c の比較: b は、繋がりごとの値（同期・非同期、結果が見えるまで）を図の線へ書き込むことになり、環境が二つ以上あると線ごとに比べにくい。c は、同じ部品が環境ごとの小 section に分かれ、利用者が求めた「ローカルと本番の違い」を見比べにくい。
- 未確認: 繋がりが多い構成（部品が十を超える等）で、繋がりの表が長くなりすぎないか。起点の例では二行で足りた。

#### 提案0へのフィードバック（論点2）

**結果:** a で合意。環境ごとに分けるのは、環境の間に違いがある時だけにする修正を加える。

> まぁこれでいいけど、環境ごとっていうのは差分がある時だけでいい。

利用者が修正を一意に指定したため、再承認を求めずに決定へ反映する。当てはめ: 構成図は、構成が環境の間で違う時だけ環境ごとに描き、違わなければ一枚にしてどの環境にも同じだと書く。部品の表の置き場の列と、繋がりの表の経路・結果が見えるまでの列も、環境の間で値が違う時だけ環境ごとに分ける。

### イテレーション1（論点2）: 環境の書き分けの当てはめを、利用者の補足で直す

#### 検討記録（論点2・イテレーション1）

- 起点: 決定を chat で報告した後の、利用者の補足（2026-11-29）。

    > 差分がある環境については書く。だから、大抵ローカルと本番は書かれる。レビュー環境は本番と同じだから書かれない

- イテレーション0 の当てはめは、「構成が環境の間で同じなら構成図を一枚にしてどの環境にも同じだと書く」とした。利用者の補足は、環境ごとに、他の環境と違いのある環境を書き、違いの無い環境（本番と同じ review 環境等）は書かない、というものである。「どの環境にも同じだと書く」は利用者の言った範囲を超えていたため外す。
- 利用者が一意に指定したため、再承認を求めずに決定を直した。

### 決定（論点2）

`infrastructure.md` の記入の形（design.md の `### インフラの構成` の下）は、次の四つの欄をこの順で持つ。

1. **構成図**: 部品と、部品の間の繋がりを描く。繋がりには同期か非同期かを書き、今回足す部品・変える部品・消す部品に印を付ける。
2. **部品**: 表。行は部品、列は置き場、届ける単位、その部品が呼べるもの（権限）。
3. **繋がり**: 表。行は呼ぶ側から呼ばれる側への一本の繋がり、列は経路（network、入口、認証）、同期か非同期か、呼んだ側がその場で受け取るもの、結果が見えるまで。
4. **料金**: 形は論点3 で決める。

環境（ローカル、review、本番等）は、他の環境と違いがある環境だけを書く。多くの作業ではローカルと本番が違うため、両方を書く。本番と同じ環境（review 環境等）は書かない。構成図は書く環境ごとに描き、表の置き場、経路、結果が見えるまでの列も、書く環境ごとに分ける。どの環境にも違いが無ければ、構成図も列も一つにする。

構成図の記法は `documentation_standards/expression_notation.md` の選び方に従い、template では固定しない。

選択理由: 図で全体を先に見て、表で一つの部品・一本の繋がりごとの値を比べる順にする。図は配置と繋がりを見せるのに向き、値の比較に向かない。一つの部品が持つ値と一本の繋がりが持つ値は行の単位が違うため、表を二つにする。部品の表に権限と届ける単位を置くのは、基盤の作業の design は実際に作る resource と権限を具体的に書くと決まっているためである（`docs/development_standards/infrastructure/reference_implementation.md`）。違いの無い環境を書かないのは、同じ内容が重なり、違いのある所が埋もれるためである（利用者の修正と補足）。構成図と料金だけの案は、繋がりごとの値を図へ書き込むことになり比べにくい。環境ごとに小 section を分ける案は、同じ部品が別々の小 section に出て、違いを見比べにくい。

## 論点3: 料金の欄の形と、構成の案の比較をどこに残すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 継続的な費用の型と差額の示し方は、利用者の読み方で変わりうる。他は小）

**依存先:** 論点1（料金を新しい section に置くかが決まれば、その欄の形を作れる）

### イテレーション0（論点3）: 料金の欄の形を決める

#### 提案0（論点3）

##### 決める範囲

`### インフラの構成` の四つ目の欄「料金」に何を書くか。あわせて、比べた構成の案の料金を design と議論の記録のどちらに残すか。

##### 案

- a.（推奨）料金の欄は、課金される resource ごとの表と、今との差額の行を持つ。
    - 表の行: 課金される resource。部品の表の部品だけでなく、その構成で動かすために付いてくる resource（NAT gateway、VPC endpoint、log の保存、image の保管等）も一行ずつ挙げる。
    - 表の列: 課金の型（時間で課金 ／ 使った量で課金 ／ 一度だけ）、見積もりの前提（使う量、動かす時間）、月額の見積もり、出典と時点（公式の料金表と読んだ日）。
    - 表の後: この構成で変わる範囲の今の請求（出典と期間）、この構成の後の月額の見積もり、差額。金額は請求と同じ通貨で書く。
    - 比べた構成の案の料金は議論の記録に同じ表の形で残し、design には、選んだ理由として料金の差が効いた時だけ、採らなかった案の料金を設計意図として書く（README の「設計意図をどこに置くか」の代替案の条件）。
- b. 料金の欄は月額の合計と差額の一行だけにする。
    - 何に掛かるかが見えず、付いてくる resource の数え漏れに読み手が気づけない。
- c. 比べた構成の案ごとの料金表も design の料金の欄に並べる。
    - design は選んだ完成後の姿を書く場所で、採らなかった案を並べると、どれが作るものか読み分けが要る。

##### 推す理由

- 起点の具体例の失敗（private network の中だけに開く案を NAT gateway の固定の月額だけで選び、後から要る VPC endpoint の費用を比べ損ねた）は、付いてくる resource を行として数えなかったことが原因である。行を課金される resource ごとにすれば、数え漏れが表の欠けとして見える。
- 課金の型の列は、時間で課金されるものと量で課金されるものを分けて考えるという既存の基準に合わせる（`docs/development_standards/infrastructure/cost_judgment.md`「課金の型を分けて考える」）。
- 出典と時点の列は、サービスごとの料金を plugin へ写さず、その時の公式の料金表を読むという既存の決まりに合わせる（同「サービスごとの料金は写さない」）。料金は変わるため、design に読んだ日を残す。
- 差額は利用者が求めた形である（「インフラ料金、特に差額併記を表現できるようになりたい」）。

##### この提案で決めないこと

- `cost_judgment.md` からこの欄への案内を足すか（論点6）。

#### 検討記録（論点3・イテレーション0）

- 起点: 論点1・2 の決定（料金と今の請求との差額を `### インフラの構成` の四つ目の欄に置く）。利用者の原文（料金の提案の時）「完成の姿のテンプレに、インフラ料金、特に差額併記を表現できるようになりたいな」。
- 起点の具体例の失敗の原因: 構成の案を比べた時、案ごとの固定の月額を NAT gateway の有無で比べ、private network の中から AWS の API を呼ぶために後から要る VPC endpoint の費用を数えていなかった。月額を合計だけで比べたため、数え漏れが見えなかった。
- 確かめた既存の記述（2026-11-29）: `cost_judgment.md` は、継続的な費用を積み上がった額で考え、時間で課金されるものと保存の量・件数で課金されるものを分け、サービスごとの料金は写さずにその時の公式の料金表を読むと定める。費用を design のどこに書くかは定めていない。README の「設計意図をどこに置くか」は、代替案を設計意図へ含める四つの条件（実際に検討された、採らなかった理由が合意済み、理由を失うと読み誤る、最終状態の理解に要る）を定める。
- 案の比較: b は起点の失敗の原因（数え漏れが見えない）を残す。c は design に採らなかった案を並べ、README の代替案の条件を満たさない案まで design に入る。
- 未確認: 今の請求を取れない作業（新しい account や、今は何も動いていない場合）では、今の請求を 0 とし出典に「動いているものが無い」と書けば足りると見込むが、具体例では確かめていない。

#### 提案0へのフィードバック（論点3）

**結果:** a で合意。論点3〜5 をまとめて示した往復で「ok」と答えられた（その前の返事は論点2 の補足で、論点3〜5 には触れていなかった）。

> ok

### 決定（論点3）

`### インフラの構成` の四つ目の欄「料金」は、課金される resource ごとの表と、今との差額を持つ。

- 表の行: 課金される resource。部品の表の部品だけでなく、その構成で動かすために付いてくる resource（NAT gateway、VPC endpoint、log の保存、image の保管等）も一行ずつ挙げる。
- 表の列: 課金の型（時間で課金 ／ 使った量で課金 ／ 一度だけ）、見積もりの前提（使う量、動かす時間）、月額の見積もり、出典と時点（公式の料金表と読んだ日）。
- 表の後: この構成で変わる範囲の今の請求（出典と期間）、この構成の後の月額の見積もり、差額。金額は請求と同じ通貨で書く。
- 比べた構成の案の料金は議論の記録に同じ表の形で残す。design には、料金の差が選んだ理由になった時だけ、採らなかった案の料金を設計意図として書く（`outcome-sections/README.md` の「設計意図をどこに置くか」の代替案の条件）。

選択理由: 起点の具体例の失敗（NAT gateway の固定の月額だけで案を選び、後から要る VPC endpoint の費用を数え漏れた）は、付いてくる resource を行として数えなかったことが原因である。行を課金される resource ごとにすると、数え漏れが表の欠けとして見える。課金の型の列と出典・時点の列は、既存の基準（`docs/development_standards/infrastructure/cost_judgment.md` の「課金の型を分けて考える」「サービスごとの料金は写さない」）に合わせる。差額は利用者が求めた形である。合計の一行だけの案は数え漏れが見えない。案ごとの料金表を design に並べる案は、採らなかった案が design に混ざる。

## 論点4: 既存の section との書き分けと、README の並べ方での位置

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及 中: 既存の section の comment に書き分けの一文を足すかが変わる。他は小）

**依存先:** 論点1、論点2（範囲と欄が決まれば、既存の section と重なる所を特定できる）

### イテレーション0（論点4）: 書き分けと並べる位置を決める

#### 提案0（論点4）

##### 決める範囲

`infrastructure.md` と、重なりうる既存の section（`interaction-flow.md`、`runtime-and-configuration.md`、`code-structure.md`）の境目をどこに書くか。README の並べ方で `infrastructure.md` をどこに置くか。

##### 案

- a.（推奨）境目は次のとおりにし、既存の三つの section の comment に、送り先として `infrastructure.md` を一文ずつ足す。並べ方では、同じ部品を扱う `interaction-flow.md` と `runtime-and-configuration.md` より前に置く。
    - 境目:

        | 内容 | 書く section |
        | --- | --- |
        | 部品がどこで動き、どう繋がり、どの呼び出しが同期か非同期か、結果がいつ見えるか、届ける単位、料金 | `infrastructure.md` |
        | 操作する人が何をした時、どの呼び出しが何回、どの順で起きるか | `interaction-flow.md`（どの部品で動くかは `infrastructure.md` の部品の名前で参照する） |
        | 部品へどの設定の値をどこから渡し、足りない時にどうなるか | `runtime-and-configuration.md` |
        | code の中の責務、module、依存の向き | `code-structure.md` |

    - 既存の section に足す一文:
        - `interaction-flow.md` の「このsectionに書くこと・書かないこと」: 「各stepがどの部品（process、cloudのservice等）で動くか、どの呼び出しが同期か非同期かは`infrastructure.md`に書き、このsectionでは部品の名前で参照する。」
        - `runtime-and-configuration.md` の「記述のMUST」の後: 「部品の配置、部品の間の繋がり、同期・非同期の境目、料金は`infrastructure.md`に書き、このsectionでは部品へ渡す設定と、足りない時の挙動だけを書く。」
        - `code-structure.md` の「このsectionに書くこと・書かないこと」の送り先の一文（「data schema、実行環境・deployの条件、security、performanceは、それぞれを扱うsectionへ送る」）に、「部品の配置と繋がりは`infrastructure.md`」を足す。
    - README の並べ方:
        - 「今あるsectionの前後関係」に足す: 「`infrastructure.md`は、同じ部品を扱う`interaction-flow.md`と`runtime-and-configuration.md`より前へ置く。部品の名前と置き場を先に読むと、操作の各stepや設定がどの部品のものかを推測せずに読める。」
        - 「前後が決まらない時の並び順」で、`skill-policy.md` の次、`interaction-flow.md` の前に `infrastructure.md` を入れる。
- b. 書き分けを `infrastructure.md` の comment にだけ書き、既存の section は変えない。
    - 既存の section を書いている時に、部品の配置や同期・非同期をそこへ書き込む失敗（起点の具体例の失敗）を止める文が、既存の section の側に無い。
- c. `infrastructure.md` を `interaction-flow.md` の後に置く。
    - 操作の流れを先に読むと、各 step がどの部品のものかを、後の section を読むまで推測することになる。起点の具体例で利用者が読めなかった形と同じになる。

##### 推す理由

- 起点の具体例の失敗は、インフラを操作の流れ・runtime・code の配置の各 section に処理ごとに書いたことだった。書く側が既存の section を書いている時に送り先が分かるよう、送り先の一文を既存の section の側に置く。
- README は、新しい section を正式に採り入れる時に、他 section との書き分け、前後関係、並び順での位置を README へ足すと定める（「前後が決まらない時の並び順」の末尾）。
- README の「読者が理解するための依存」は、`A` の WHAT を読まないと `B` の用語・対象を推測で補うことになる時だけ `A → B` とする。`interaction-flow.md` の各 step と `runtime-and-configuration.md` の設定は、どの部品のものかを `infrastructure.md` の部品の名前で読むため、`infrastructure.md → interaction-flow.md`、`infrastructure.md → runtime-and-configuration.md` になる。

##### この提案で決めないこと

- catalog で選ぶ問い（論点5）。

#### 検討記録（論点4・イテレーション0）

- 起点: 論点1・2 の決定と、起点の具体例の失敗（インフラを処理ごとに既存の section へ散らした）。
- 確かめた既存の記述（2026-11-29）:
    - `interaction-flow.md` には「このsectionに書くこと・書かないこと」があり、error の表し方は `caller-contracts.md`、画面の配置は `screen.md` へ送ると書いている。部品の配置や同期・非同期の送り先は無い。
    - `runtime-and-configuration.md` には「書くこと・書かないこと」の段は無く、「記述のMUST」に設定名と値の取得元、環境ごとの違い、不足時の挙動を書くとある。
    - `code-structure.md` の「このsectionに書くこと・書かないこと」は「data schema、実行環境・deployの条件、security、performanceは、それぞれを扱うsectionへ送る」と書く。
    - README の「前後が決まらない時の並び順」は 1 `research-findings.md`、2 `skill-policy.md`、3 `interaction-flow.md`、… 9 `runtime-and-configuration.md`、10 `code-structure.md` の順で、「新しい完成後の姿のsectionを正式に採り入れる時は、…前後が決まらない時の並び順での位置もこのREADMEへ足す」と定める。
- 起点の具体例で順を確かめた: `infrastructure.md` を先に置くと、操作の流れの「登録の入口が計算を投入する」が、どの部品（本番は function から job の実行基盤、ローカルは container の中の別 process）かを先に知った上で読める。後に置くと、操作の流れを読む間は部品が分からない。
- 案の比較: b は、送り先の文が既存の section の側に無く、書き手が既存の section に部品の配置を書き込むのを止められない。c は、起点の具体例と同じく、操作の流れを部品を知らずに読む順になる。

#### 提案0へのフィードバック（論点4）

**結果:** a で合意。論点3〜5 をまとめて示した往復で「ok」と答えられた（その前の返事は論点2 の補足で、論点3〜5 には触れていなかった）。

> ok

### 決定（論点4）

境目を次のとおりにし、既存の三つの section の comment に送り先として `infrastructure.md` を一文ずつ足す。README の並べ方では、`infrastructure.md` を同じ部品を扱う `interaction-flow.md` と `runtime-and-configuration.md` より前に置く。

| 内容 | 書く section |
| --- | --- |
| 部品がどこで動き、どう繋がり、どの呼び出しが同期か非同期か、結果がいつ見えるか、届ける単位、料金 | `infrastructure.md` |
| 操作する人が何をした時、どの呼び出しが何回、どの順で起きるか | `interaction-flow.md`（どの部品で動くかは `infrastructure.md` の部品の名前で参照する） |
| 部品へどの設定の値をどこから渡し、足りない時にどうなるか | `runtime-and-configuration.md` |
| code の中の責務、module、依存の向き | `code-structure.md` |

- `interaction-flow.md` の「このsectionに書くこと・書かないこと」に足す: 「各stepがどの部品（process、cloudのservice等）で動くか、どの呼び出しが同期か非同期かは`infrastructure.md`に書き、このsectionでは部品の名前で参照する。」
- `runtime-and-configuration.md` の「記述のMUST」の後に足す: 「部品の配置、部品の間の繋がり、同期・非同期の境目、料金は`infrastructure.md`に書き、このsectionでは部品へ渡す設定と、足りない時の挙動だけを書く。」
- `code-structure.md` の「このsectionに書くこと・書かないこと」の送り先の一文に、「部品の配置と繋がりは`infrastructure.md`」を足す。
- README の「今あるsectionの前後関係」に足す: 「`infrastructure.md`は、同じ部品を扱う`interaction-flow.md`と`runtime-and-configuration.md`より前へ置く。部品の名前と置き場を先に読むと、操作の各stepや設定がどの部品のものかを推測せずに読める。」
- README の「前後が決まらない時の並び順」で、`skill-policy.md` の次、`interaction-flow.md` の前に `infrastructure.md` を入れる。

選択理由: 起点の具体例の失敗は、インフラを既存の section に処理ごとに書き込んだことだった。書き手が既存の section を書いている時に送り先が分かるよう、送り先の一文を既存の section の側に置く。`interaction-flow.md` の各 step と `runtime-and-configuration.md` の設定は、どの部品のものかを `infrastructure.md` の部品の名前で読むため、README の「読者が理解するための依存」により前に置く。書き分けを新しい section にだけ書く案は、既存の section に書き込むのを止められない。`interaction-flow.md` の後に置く案は、部品を知らずに操作の流れを読む順になる。

## 論点5: catalog で選ぶかを決める問いと、必ず選ぶ作業

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及 中: 選ぶ条件で、インフラだけ・アプリケーションだけを変える作業に効くかが変わる。他は小）

**依存先:** 論点1（範囲が決まれば、選ぶ問いを作れる）

### イテレーション0（論点5）: 選ぶ問いと、必ず選ぶ作業を決める

#### 提案0（論点5）

##### 決める範囲

`catalog.md` の表に足す一行（完成後に変わるもの、読む section、主な移行元、選ぶかを決める問い）と、「codeが中心でない作業で必ず選ぶsection」の表に行を足すか。

##### 案

- a.（推奨）catalog に次の一行を足し、「codeが中心でない作業で必ず選ぶsection」に基盤の作業の行を足す。
    - catalog の行:

        | 完成後に変わるもの | 読むsection | 主な移行元 | 選ぶかを決める問い |
        | --- | --- | --- | --- |
        | 部品（process、container、cloudのservice、入口）の置き場、部品の間の繋がりと同期・非同期、届ける単位、料金 | `infrastructure.md` | `outcome-sections/README.md`の追加候補「architecture（codeの構造以外）」 | 部品を足す・消す・置き場を変えるか、部品の間の繋がり（経路、同期・非同期）を変えるか、インフラの料金が変わるか |

    - 必ず選ぶ section の行:

        | 作業の中心 | MUSTで選ぶsection | 条件に応じて併用 |
        | --- | --- | --- |
        | 基盤（cloudのresourceとその構成、それを届けるworkflow）の新設・変更 | `infrastructure.md` | 部品へ渡す設定と、足りない時の挙動を設計する`runtime-and-configuration.md`、基盤を届けるworkflowを設計する`workflow.md` |

- b. catalog の行だけを足し、必ず選ぶ section には足さない。
    - 基盤だけを変える作業で、「インフラを変える作業だから構成は自明」として section を選ばず、resource・権限・料金の差額が design に残らない経路が残る。
- c. アプリケーションの code を変える作業では選ばず、基盤の作業でだけ選ぶ。
    - 起点の具体例は、アプリケーションと基盤を同時に変える作業だった。そこで選ばれなければ、起点の不足が残る。

##### 選ぶ問いを具体 case に当てた結果

| case | 問いへの答え | 選ぶか |
| --- | --- | --- |
| 起点: 登録を API でその場で行い、計算を job で後から行う構成を作る | 部品を足し、繋がり（同期・非同期）を変える | 選ぶ |
| review 環境を足す（基盤だけを変える） | 部品を足し、料金が変わる | 選ぶ |
| 既にある server から、新しい外部の service の API を呼ぶ | 部品（外部の service）と繋がりを足す | 選ぶ |
| method の名前を変える | どれも変えない | 選ばない |
| 既にある部品へ渡す設定の値だけを変える | どれも変えない（`runtime-and-configuration.md` を選ぶ） | 選ばない |

##### 推す理由

- 選ぶ問いは、論点1 で決めた受け持つもの（部品の置き場、繋がりと同期・非同期、料金）が変わるかをそのまま問う。catalog の他の行と同じく、file の種類ではなく何が変わるかで選ぶ（catalog の冒頭）。
- 基盤の作業を必ず選ぶ section の表に足すのは、既存の表が「codeが中心でない作業」で選び漏れを防ぐ表だからである。基盤だけの作業は code が中心でなく、問いだけに任せると選び漏れる経路が残る。
- 当てた case のうち、選ばないはずの二つ（method の名前、設定の値だけ）で問いが働かないことを確かめた。

##### この提案で決めないこと

- 配布 version の区分（論点7）。

#### 検討記録（論点5・イテレーション0）

- 起点: 論点1 の決定。
- 確かめた既存の記述（2026-11-29）: `catalog.md` の各行は「完成後に変わるもの」「読むsection」「主な移行元」「選ぶかを決める問い」の四列を持つ。「codeが中心でない作業で必ず選ぶsection」の表は、documentation、skill、template、調査、作業の流れ、移行の六種類の作業ごとに MUST の section を持ち、基盤の作業の行は無い。
- 当てた case: 上の表の五つ。選ぶはずの case 三つ（起点、基盤だけ、外部の service を呼ぶ）と、選ばないはずの case 二つ（名前の変更、設定の値だけ）に当て、意図どおりに分かれた。
- 外部の service を新しく呼ぶ case で選ぶことになる点: 呼ぶ先の service と、そこへの経路・認証・料金が完成後に増えるため、選ぶ方が起点の不足（構成と料金が読めない）を防ぐ側に倒れる。

#### 提案0へのフィードバック（論点5）

**結果:** a で合意。論点3〜5 をまとめて示した往復で「ok」と答えられた（その前の返事は論点2 の補足で、論点3〜5 には触れていなかった）。

> ok

### 決定（論点5）

`catalog.md` の表に次の一行を足し、「codeが中心でない作業で必ず選ぶsection」に基盤の作業の行を足す。

| 完成後に変わるもの | 読むsection | 主な移行元 | 選ぶかを決める問い |
| --- | --- | --- | --- |
| 部品（process、container、cloudのservice、入口）の置き場、部品の間の繋がりと同期・非同期、届ける単位、料金 | `infrastructure.md` | `outcome-sections/README.md`の追加候補「architecture（codeの構造以外）」 | 部品を足す・消す・置き場を変えるか、部品の間の繋がり（経路、同期・非同期）を変えるか、インフラの料金が変わるか |

| 作業の中心 | MUSTで選ぶsection | 条件に応じて併用 |
| --- | --- | --- |
| 基盤（cloudのresourceとその構成、それを届けるworkflow）の新設・変更 | `infrastructure.md` | 部品へ渡す設定と、足りない時の挙動を設計する`runtime-and-configuration.md`、基盤を届けるworkflowを設計する`workflow.md` |

選択理由: 選ぶ問いは、論点1 で決めた受け持つもの（部品の置き場、繋がりと同期・非同期、料金）が変わるかをそのまま問い、catalog の他の行と同じく何が変わるかで選ぶ。基盤の作業を必ず選ぶ section の表に足すのは、基盤だけの作業は code が中心でなく、問いだけに任せると選び漏れる経路が残るためである。具体 case に当て、選ぶはずの三つ（起点の構成、review 環境を足す、新しい外部の service を呼ぶ）で選ばれ、選ばないはずの二つ（method の名前の変更、設定の値だけの変更）で選ばれないことを確かめた。必ず選ぶ表に足さない案は基盤だけの作業で選び漏れる。基盤の作業でだけ選ぶ案は、起点の具体例（アプリケーションと基盤を同時に変える作業）で選ばれない。

## 論点6: `cost_judgment.md` との役割分担

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 費用の判断基準は `cost_judgment.md`、design に書く欄は新しい section という分担を、既存の決まり「サービスごとの料金は写さない」から導ける見込み）

**依存先:** 論点3（料金の欄の形が決まれば、`cost_judgment.md` から案内を足すかを決められる）

### イテレーション0（論点6）: `cost_judgment.md` との分担を決める

#### 提案0（論点6）

##### 案

- a.（仮決め）費用で入れるかを決める基準は `cost_judgment.md` に残し、`infrastructure.md` の料金の欄はその基準を写さずに参照する。`cost_judgment.md` の「入れるかを金額で決める手順」の末尾に、結果を書く場所への案内を一文足す。
    - 足す一文: 「選んだ構成の料金と、今の請求との差額は、task-designの`design.md`の`### インフラの構成`の料金の欄に書く。比べた案の料金は、その設計の議論の記録に残す（書く形は[`infrastructure.md`](../../../skills/task-design/templates/outcome-sections/infrastructure.md)）。」
    - `infrastructure.md` の comment には、入れるかの判断の基準は `cost_judgment.md` を読むと書き、基準の中身を写さない。
- b. `cost_judgment.md` は変えず、`infrastructure.md` からの参照だけにする。
    - `cost_judgment.md` を読んで費用を比べた人が、比べた結果を design のどこへ書くかを知らないまま進む。

##### 仮決めの根拠

- 費用の判断基準を基盤の標準（`docs/development_standards/infrastructure/`）に置いた過去の決定: `.design-records/2026/202611/20261121-incorporate-escalated-infrastructure-design-improvements/`（基盤に固有の知識は、すべての設計で通る skill の手順へ足さず、標準として置いた）。
- catalog の「同じ内容を複数のsectionへ写さない」と、`cost_judgment.md` の「サービスごとの料金は写さない」。基準と料金は写さず、参照でつなぐ。
- task-design は設計前調査で `docs/development_standards/` をすべて読むため、`cost_judgment.md` の一文から書く場所へ辿れる。

#### 検討記録（論点6・イテレーション0）

- 起点: 論点3 の決定（料金の欄の形）と、引き渡された提案の「既存の `cost_judgment.md` との関係も設計で決める」。
- 確かめた既存の記述（2026-11-29）: `cost_judgment.md` の「入れるかを金額で決める手順」は、防ぐ損失の見積もり、同じ目的の手段の額の比較、継続的な費用と防ぐ損失の比較の三段で、比べた結果をどこへ書くかは書いていない。
- 足す一文が `cost_judgment.md` の範囲（基盤の resource を構成に入れるかを費用で決める判断基準）に入るか: 判断の結果を書く場所への案内であり、判断基準を使う時に続けて要る案内として範囲に入る（plugin の `naming/core.md`「中身を足す前に、名前が約束する範囲に入るかを確かめる」）。

#### 提案0へのフィードバック（論点6）

**結果:** a（仮決め）で合意。論点6・7 をまとめて示した往復で「ok」と答えられた。

> ok

### 決定（論点6）

費用で入れるかを決める基準は `docs/development_standards/infrastructure/cost_judgment.md` が持ち、`infrastructure.md` の料金の欄はその基準を写さずに参照する。`cost_judgment.md` の「入れるかを金額で決める手順」の末尾に、次の一文を足す。

> 選んだ構成の料金と、今の請求との差額は、task-designの`design.md`の`### インフラの構成`の料金の欄に書く。比べた案の料金は、その設計の議論の記録に残す（書く形は[`infrastructure.md`](../../../skills/task-design/templates/outcome-sections/infrastructure.md)）。

選択理由: 基盤に固有の知識は標準に置く過去の決定（`.design-records/2026/202611/20261121-incorporate-escalated-infrastructure-design-improvements/`）と、catalog の「同じ内容を複数のsectionへ写さない」、`cost_judgment.md` の「サービスごとの料金は写さない」に合わせ、基準と料金は写さず参照でつなぐ。`cost_judgment.md` を変えない案は、費用を比べた人が結果を書く場所を知らないまま進む。

## 論点7: 配布 version の区分

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: `maintenance-plugin-context` の「Plugin version」の規約から導ける）

**依存先:** 論点1〜6（変更の範囲が決まれば、規約に当てて区分を決められる）

### イテレーション0（論点7）: 配布 version の区分を決める

#### 提案0（論点7）

##### 案

- a.（仮決め）PATCH を上げ、10.0.1 から 10.0.2 にする。宣言値の四箇所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の tumeda-dev の `version`）と、`scripts/verification/validate-plugin.mjs` の `expectedRelease` を一度に変える。
- b. MINOR を上げ、10.1.0 にする。
    - 新しい skill や parameter のように、利用側の呼び出し方は増えない。

##### 仮決めの根拠

- `maintenance-plugin-context` の「Plugin version」: 「MINORとPATCHの境界は『consumerが新たに呼べるものが増えたか』で判定する。…既存skillの内容修正、docsの追加・変更はPATCH。新規fileの追加それ自体はMINORの根拠にならない」。今回の変更は task-design の template の file を一つ足し、既存の template と docs に文を足すだけで、呼び出し方は増えない。
- 前例: `.design-records/2026/202611/20261121-incorporate-escalated-infrastructure-design-improvements/` は、`docs/development_standards/infrastructure/` に文書を三つ足して 9.0.2 から 9.0.3（PATCH）へ上げた。
- 論点6 が a でも b でも、変更は docs と template に留まるため区分は変わらない。

#### 検討記録（論点7・イテレーション0）

- 起点: 論点1〜5 の決定で、変更の範囲が template の file の追加と、既存の template・README・catalog・docs への文の追加に決まった。
- 確かめた既存の記述（2026-11-29）: `plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md` の「Plugin version」（上の引用）と、宣言値四箇所と `expectedRelease` を一度に変える決まり。今の版は 10.0.1。

#### 提案0へのフィードバック（論点7）

**結果:** a（仮決め）で合意。論点6・7 をまとめて示した往復で「ok」と答えられた。

> ok

### 決定（論点7）

配布 version を PATCH で 10.0.1 から 10.0.2 にする。宣言値の四箇所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の tumeda-dev の `version`）と、`scripts/verification/validate-plugin.mjs` の `expectedRelease` を一度に変える。

選択理由: `maintenance-plugin-context` の「Plugin version」は、consumer が新たに呼べるものが増えたかで MINOR と PATCH を分け、docs の追加・変更と新規 file の追加それ自体は PATCH とする。今回は template の file を一つ足し、既存の template と docs に文を足すだけで、呼び出し方は増えない。

## 論点8: plugin repository へ移った時に、版の食い違いを先に確かめる（締めくくりの doc-enricher の提案）

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 一つの skill の一段落の追加で、利用者の判断は採否だけ）

### イテレーション0（論点8）: 締めくくりの doc-enricher の提案を採るかを決める

#### 提案0（論点8）

`plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」の最初の段落の後に、次の段落を足す。今回の作業で一緒に入れ、配布 version は今回の 10.0.2 にまとめる。

> 移ったら、作業branchを作る前に、既定branchをremoteの最新へ揃え、正本の配布version（`plugins/tumeda-dev/.claude-plugin/plugin.json`の`version`）と、利用者の環境で実行中のpluginの版を比べる。正本の方が新しければ、作業を始める前に利用者へpluginの更新と反映（[取り込みと反映](integrate-plugin-changes.md)の8）を案内し、反映の後に続ける。古い版のskillのまま始めると、正本で変わった手順や記録の置き場と食い違う記録を作る。

捨てた候補:

- 名前で `architecture` を避けた前例を、README の候補の記述から辿れず grep で探した件: 今回、その候補を README から外して実現したため、次の作業者は探さない。
- 論点2 で、環境ごとに必ず分ける案を出して利用者に直された件: template の「記述のMUST」に入れたため、次の作業者は同じ案を出さない。

#### 検討記録（論点8・イテレーション0）

- 起点: task-design の締めくくり（`wrap-up.md` の 1）で、`doc-enricher` を提案 mode で起動した。
- 払った手間: 利用先の作業から即時の引渡しで plugin repository へ移った時、既定 branch が remote より 69 commit 遅れ、利用者の環境の plugin（9.1.5）も plugin repository の版（10.0.1）より古かった。古い版の `steering` で記録を `.steering/` に作りかけ、pull して食い違いに気づいて止め、利用者に plugin の更新と `/reload-plugins` を頼んでからやり直した。
- 確かめた既存の記述（2026-11-29）: `escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」は working directory を移すことだけを書き、remote の最新へ揃えることも、版を比べることも書いていない。`integrate-plugin-changes.md` は作業の後の取り込みと更新だけを書く。次に引き渡す作業者も同じ所で止まる。
- 範囲: plugin repository へ引き渡すすべての作業に当たる。置き場は、引渡しの経路を持つ `escalate-plugin-skill-fix` の「作業対象の切り替え」とした。
- 議論からの再発防止（`wrap-up.md` の 2）と task-design 自身の確認（同 3）では、上の件のほかに直すところは無かった。

#### 提案0へのフィードバック（論点8）

**結果:** 合意。今回の作業で一緒に入れる。

> ok

適用の時の document-review で、提案の文の「正本」（plugin repository を指す）を「plugin repository」へ直した。この repository は自身を文脈なく「正本」と呼ばないと決めている（`.design-records/2026/202609/20260909-apply-infrastructure-steering-feedback/design.md`）。意味は変えていない。

### 決定（論点8）

`plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」の最初の段落の後に、次の段落を足す。今回の作業で一緒に入れ、配布 version は今回の 10.0.2 にまとめる。

> 移ったら、作業branchを作る前に、既定branchをremoteの最新へ揃え、plugin repositoryの配布version（`plugins/tumeda-dev/.claude-plugin/plugin.json`の`version`）と、利用者の環境で実行中のpluginの版を比べる。plugin repositoryの方が新しければ、作業を始める前に利用者へpluginの更新と反映（[取り込みと反映](integrate-plugin-changes.md)の8）を案内し、反映の後に続ける。古い版のskillのまま始めると、plugin repositoryで変わった手順や記録の置き場と食い違う記録を作る。

選択理由: plugin repository へ移った時に、既定 branch が remote より遅れていたり、利用者の環境の plugin が正本より古かったりすると、古い版の skill の手順で、plugin repository の今の手順・置き場と食い違う記録を作る。移った直後に揃えて比べれば、作業を始める前に止められる。
