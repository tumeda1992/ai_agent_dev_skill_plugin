# 議論記録

この作業の範囲は、利用者の指示（2026-12-13、chat:「今回はAWSSecretManagerとterraformのバージョンの話ができればいいのよ」）で、Secrets Manager の料金の数え方と、Terraform の版の固定の 2 件に絞った（`design.md` の非目標）。

## 論点1: Terraform の CLI と provider の版を固定する決まりを、plugin の docs にどう書くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（戻しにくさ 中: 利用先の基盤の作業が、この決まりに従って版の固定の仕組みを作る。確かめる手間 中: 新しい文書の構成と各節の中身を読む。他は小）

### イテレーション0（論点1）: 新しい文書の見出しと、各見出しが持つ中身を決める

#### 提案0（論点1）

Terraform の CLI、provider、CI で Terraform を入れる action の版を、repository の file で固定する決まりを、新しい文書として置く。置き場と file 名は論点2 で決める。見出しと、各見出しが持つ中身は次のとおり。

| 見出し | 持つ中身 |
| --- | --- |
| （冒頭） | この文書が決めること: CLI・provider・action の版を repository の file で固定する。版を上げる手順そのものは `development_flow/version_upgrade.md` が持つ |
| 固定する理由 | 固定しないと、CI と手元で違う版が動く。利用者が上げると決めていない時に、新しい版が入る。配布元で問題が報じられた時も、固定していれば、上げると決めるまで今の版のまま動く。実例として、2026-12 に配布元の release の仕組みに問題が報じられた件の記事（Aikido の記事）を出典に挙げる |
| CLI の版を一つに固定する | 版を repository の file（例: `.terraform-version`）に一つ書き、CI と手元が同じ file を読む。`required_version` は使える版の範囲を書くもので、動かす版を一つに決めない |
| CI で Terraform を入れる action を commit の SHA で固定する | `hashicorp/setup-terraform` 等を、tag ではなく commit の SHA で指す。tag は後から別の commit へ付け替えられる |
| provider の lock file を commit し、CI では書き換えない | `.terraform.lock.hcl` を commit する。CI の `terraform init` に `-lockfile=readonly` を付け、CI で `-upgrade` を走らせない。provider を上げる時は、手元で `terraform init -upgrade` を行い、lock file の差分を PR で見る |
| 配布元で問題が報じられた時 | 配布元が対処の完了を公表するまで、CLI・provider・action の版を上げない。上げる時は、報じられた日より前に公開された版を選び、checksum を配布元とは別の情報源でも確かめる |
| やってしまいがちな失敗 | 「やってしまいがちな行動 / それをやると何が起きるか / 正しい判断のための問い」の形で、CI だけ `-upgrade` で provider を上げ、手元と CI の lock file がずれる等を書く |

この案を推す理由:

- 引き渡しの入力の 2 件目（`handoff-input.md`）の決まりの候補四つを、それぞれ一つの見出しにした。四つは、何を固定するか（CLI、action、provider）と、いつ上げないか（問題が報じられた時）で分かれ、読む人が自分の作る物の節だけを引ける。
- 版を上げる手順は既に `development_flow/version_upgrade.md` にあり、版の固定は持たない（同 file の見出しを確かめた）。上げる手順を写さず、導線だけを置く。

#### 検討記録（論点1・イテレーション0）

##### 今の plugin に、版の固定の決まりがあるか

- `docs/development_standards/infrastructure/terraform/` には `modules.md`（module の分け方）と `syntax_by_version.md`（版ごとの推奨の書き方）だけがある。版の固定、lock file、action の固定を書いた所は無い。
- `docs/development_standards/development_flow/version_upgrade.md` の見出しは「上げる前に基準を作る」「一つの段には一種類の変更だけを入れる」「大きく上げ、動かない時だけ刻む」「細かく刻む時は、SemVer の上の桁から入れ子で刻む」「最終の版で動くかが不確かな時は、手前の版を経由する」で、版の上げ方だけを持つ。

##### 中身の出所

- 四つの決まりは、引き渡しの入力の 2 件目の「決まりの候補」による。assistant が書いた候補であり、未合意である（`handoff-input.md` の「合意の範囲」）。
- 利用先の repository の一つは、四つのうち前の三つの形を既に持っていた（`handoff-input.md`）。決まりが plugin に無いため、他の利用先が同じ形を持つかは作り手の判断に任されている。

##### 採らなかった形

- `syntax_by_version.md` の表に足す形: 同 file は、版によって推奨の書き方が変わる項目を、確かめた版と出典付きで持つ。版の固定は版によって変わる書き方ではなく、どの版でも成り立つ決まりのため、表の形に合わない。

#### 提案0へのフィードバック（論点1）

**結果:** 合意（提案0、a）

> OK

### 決定（論点1）

Terraform の CLI、provider、CI で Terraform を入れる action の版を、repository の file で固定する決まりを、新しい文書として一つ置く。置き場と file 名は論点2 で決める。見出しと中身は次のとおり。

- 冒頭: この文書が決めること（CLI・provider・action の版を repository の file で固定する）。版を上げる手順は `development_flow/version_upgrade.md` が持ち、導線だけを置く。
- 固定する理由: 固定しないと、CI と手元で違う版が動き、上げると決めていない時に新しい版が入る。配布元で問題が報じられた時も、固定していれば上げると決めるまで今の版のまま動く。2026-12 に配布元の release の仕組みに問題が報じられた件の記事（Aikido の記事）を出典に挙げる。
- CLI の版を一つに固定する: 版を repository の file（例: `.terraform-version`）に一つ書き、CI と手元が同じ file を読む。`required_version` は使える版の範囲であり、動かす版を一つに決めない。
- CI で Terraform を入れる action を commit の SHA で固定する: tag は後から別の commit へ付け替えられるため。
- provider の lock file を commit し、CI では書き換えない: `.terraform.lock.hcl` を commit し、CI の `terraform init` に `-lockfile=readonly` を付け、CI で `-upgrade` を走らせない。provider は手元で `terraform init -upgrade` して上げ、lock file の差分を PR で見る。
- 配布元で問題が報じられた時: 配布元が対処の完了を公表するまで版を上げない。上げる時は、報じられた日より前に公開された版を選び、checksum を別の情報源でも確かめる。
- やってしまいがちな失敗。

選択理由: 決まりは、何を固定するか（CLI、action、provider）と、いつ上げないかで分かれ、読む人が自分の作る物の節だけを引ける。`syntax_by_version.md` の表は版ごとに推奨の書き方が変わる項目を持ち、どの版でも成り立つ版の固定は表の形に合わない。

## 論点2: 論点1 の文書の置き場と file 名

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小）

**依存先:** 論点1（文書が持つ中身が決まれば、範囲の合う群と、中身を表す名前を決められる）

### イテレーション0（論点2）: 置き場と file 名を決める

#### 提案0（論点2）

仮決め: `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/version_pinning.md` に置き、題を「Terraform の版を固定する」にする。

- a.（仮決め）`infrastructure/terraform/version_pinning.md`
- b. `development_flow/` の下（版の上げ方の `version_upgrade.md` の隣）

あわせて、決定から一意に決まる変更として、`development_standards/README.md` の `infrastructure/` の一覧に一行を足し、「維持規律」の file 数と名前を直し（38 から 39 file）、`scripts/verification/validate-plugin.mjs` に、新しい文書の要の文と README の一覧の行を確かめる assertion を足す。

#### 検討記録（論点2・イテレーション0）

- 根拠: `development_standards/README.md` の「この群の置き方」は、`infrastructure/terraform/` を、Terraform の標準が増える姿が見えて作った群として挙げる。論点1 の決定の中身は、Terraform の CLI・provider・CI の action だけを扱い、Terraform の標準に当たる。
- b を採らない理由: `development_flow/version_upgrade.md` は、言語・library・基盤を問わない版の上げ方を持つ。論点1 の中身は Terraform に限るため、範囲の合わない群へ足すことになる（同 README「範囲の合わない既存の文書へ足さない」）。上げ方への導線は、論点1 の決定どおり新しい文書の冒頭に置く。
- 名前: 同じ群の `modules.md`、`syntax_by_version.md` と同じく、何を決める文書かを snake_case で表した。

#### 提案0へのフィードバック（論点2）

**結果:** 合意（提案0、a）。論点3・論点2・論点4 をまとめて示した往復で「OK」と答えられた

> OK

### 決定（論点2）

論点1 の文書を `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/version_pinning.md` に置き、題を「Terraform の版を固定する」にする。決定から一意に決まる変更として、`development_standards/README.md` の `infrastructure/` の一覧へ一行を足し、「維持規律」の file 数と名前を直し、`scripts/verification/validate-plugin.mjs` に新しい文書の要の文と README の一覧の行を確かめる assertion を足す。

選択理由: 中身は Terraform の CLI・provider・CI の action だけを扱い、`infrastructure/terraform/` は Terraform の標準を置く群として作られた（`development_standards/README.md` の「この群の置き方」）。`development_flow/` は言語・基盤を問わない版の上げ方を持ち、範囲が合わない。

## 論点3: Secrets Manager の料金の数え方を、`infrastructure/cost_judgment.md` にどう書くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 同じ文書の「サービスごとの料金は写さない」と、料金の数え方を書くことの境目を、利用者が決める。他は小）

### イテレーション0（論点3）: 書く位置と文面を決める

#### 提案0（論点3）

`plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md` の「課金の型を分けて考える」と「サービスごとの料金は写さない」を変更する。diff 外の節は変更しない。

```diff
 - 保存の量・件数で課金されるもの: 量に比例し、量を抑える設定がある。入れるかではなく、どれだけ持つかの判断になることが多い。
+
+件数で課金されるものは、何を一件と数えるかを確かめてから費用を示す。数える単位を言葉にせずに「一つ増えると月額が増える」と示すと、聞き手は自分の思う「一つ」で増え方を読む。
+
+- 例: Secrets Manager は、secret（入れ物）一つごとの月額と、API の呼び出しの数で課金される。一つの secret に key と値を JSON でいくつ入れても、secret 一つの料金である。「secret が一つ増えると月額が増える」と示した時、聞き手は、暗号化して置く値一つごとに料金が掛かると読んだ。示す時は「入れ物（secret）が一つ増えると」と、数える単位を書く。逆に、EventBridge の API destination の connection のように、service が connection ごとに secret を一つ作るものは、値が一つでも入れ物が一つ増える。
```

```diff
 どの service がいくらか、どの metric が無料か等の料金と性質は、この文書に持たない。料金は変わり、構成ごとに違うためである。参考実装の最新か、その時の公式の料金表を読む（[`reference_implementation.md`](./reference_implementation.md)）。
+
+ただし、何を一件と数えるか（課金の単位）は、聞き手が実際に読み違えた service に限り、上の「課金の型を分けて考える」に例として持つ。額は持たない。
```

- a.（推奨）上の diff のとおり、件数課金の節に決まりと Secrets Manager の例を足し、「写さない」に例外を一文足す
- b. 決まり（件数課金は数える単位を書いて示す）だけを足し、Secrets Manager の例は持たない
- c. 料金の数え方を集める文書を別に作る

#### 検討記録（論点3・イテレーション0）

##### 「写さない」との境目

- 「サービスごとの料金は写さない」は、料金と性質（どの service がいくらか、どの metric が無料か）を持たない。理由は、料金は変わり、構成ごとに違うためである（この節を決めた作業: `.design-records/2026/202611/20261121-incorporate-escalated-infrastructure-design-improvements/` の論点6。参考実装の service ごとの料金と性質を入れないと決めた）。
- 何を一件と数えるかも service の性質に当たり、例外を書かずに足すと同じ文書の中で食い違う。そこで、額は持たず、聞き手が実際に読み違えた service の数える単位だけを例として持つ、と例外を一文で書く。足す service を読み違えの実例で絞るのは、`naming/misreadable_words.md` が、実際に読み違えが起きた語だけを足すのと同じ形である。

##### 文面の出所

- 知識と誤解の例は、引き渡しの入力の 1-a（`handoff-input.md`）による。元の作業の文面の案から、利用先の構成（環境の数、secret に入れる値）と額を除いた。
- 「示す時は「入れ物（secret）が一つ増えると」と、数える単位を書く」は、利用者の原文「その説明をしてくれたら別に0.8ドルでいいのよ。それをもう1つ値増やしたら1.6ドルとかいうから誤解させた。」から、示す側の書き方として assistant が書いた。

##### 採らなかった案

- b: 利用者は、誤解しやすい技術の一般知識を、実際の誤解の例と併記して残すとした（「不安例や上位互換の誤解例と併記する」）。例を持たないと、この知識が残らない。
- c: 中身が一つの service だけで、新しい file を作る理由を今の中身から示せない（`development_standards/README.md` の「新しい file と群を作る前に」）。費用を示す場面で既に読まれる `cost_judgment.md` に置ける。

#### 提案0へのフィードバック（論点3）

**結果:** 合意（提案0、a）。論点3・論点2・論点4 をまとめて示した往復で「OK」と答えられた

> OK

### 決定（論点3）

`plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md` を次のとおり変える。

- 「課金の型を分けて考える」の件数課金の行の後に、件数で課金されるものは何を一件と数えるかを確かめてから費用を示す決まりと、その例として Secrets Manager の数え方（secret（入れ物）一つごとの月額と API の呼び出しの数。値をいくつ入れても secret 一つの料金。「secret が一つ増えると」と示して値一つごとと読まれた誤解。「入れ物（secret）が一つ増えると」と単位を書く。connection ごとに secret を作る service では値が一つでも入れ物が増える）を足す。文面は提案0 の diff のとおり。
- 「サービスごとの料金は写さない」の末尾に、課金の単位は聞き手が実際に読み違えた service に限り例として持ち、額は持たない、という例外の一文を足す。

選択理由: 課金の単位も service の性質に当たり、例外を書かずに足すと「写さない」と食い違う。足す service を実際の読み違えで絞り、額を持たないことで、料金が変わり構成ごとに違うという「写さない」の理由を保つ。別の文書は、中身が一つの service だけで作る理由を示せない。

## 論点4: 配布 version の上げ方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小）

### イテレーション0（論点4）: 上げる区分を決める

#### 提案0（論点4）

仮決め: PATCH（10.4.3 から 10.4.4）。四つの宣言値と `scripts/verification/validate-plugin.mjs` の `expectedRelease` を揃えて直す。

- a.（仮決め）PATCH（10.4.4）
- b. MINOR（10.5.0）

#### 検討記録（論点4・イテレーション0）

- 根拠: `maintenance-plugin-context` の「Plugin version」は、consumer が新たに呼べるもの（skill、parameter）が増えれば MINOR、docs の追加・変更は PATCH とし、新規 file の追加それ自体は MINOR の根拠にしない。この作業の変更は docs の追加・変更だけである。

#### 提案0へのフィードバック（論点4）

**結果:** 合意（提案0、a）。論点3・論点2・論点4 をまとめて示した往復で「OK」と答えられた

> OK

### 決定（論点4）

PATCH で 10.4.3 から 10.4.4 へ上げる。四つの宣言値と `scripts/verification/validate-plugin.mjs` の `expectedRelease` を揃えて直す。

選択理由: この作業の変更は docs の追加・変更だけであり、`maintenance-plugin-context` の「Plugin version」で PATCH に当たる。
