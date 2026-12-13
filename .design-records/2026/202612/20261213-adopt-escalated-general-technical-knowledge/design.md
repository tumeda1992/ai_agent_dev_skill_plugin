# Design: Secrets Manager の料金の数え方と、Terraform の版の固定を plugin の docs に置く

## 元の依頼内容

利用先 repository の一つの作業から、`escalate-plugin-skill-fix` で引き渡された 2 件である。引き渡しの入力は [`handoff-input.md`](./handoff-input.md)。利用者の原文（利用先の文書を指す所は〔〕で言い換えた）は次のとおり。

引き渡すこと:

> いつもだったらタスク完了後で良いんだけど、自分の時間やトークン残量的に、今向き合える時間あるから、例外的にエスカレを先に対応するわ

1 件目（誤解しやすい技術の一般知識）:

> そうだよね。その説明をしてくれたら別に0.8ドルでいいのよ。
> それをもう1つ値増やしたら1.6ドルとかいうから誤解させた。
>
> terraformのimprtの説明もそうだけど、表面知ってるだけの超初心者が知らないことや誤解しそうなことはナレッジに残していい。
> というか、導入において安心感を感じる内容はナレッジに限りその技術の一般知識においてもナレッジに加えていい。
>
> セットになるのは実際にあったテクニカルな面への聞き手の不安。特に誤解を招くもの。不安例や上位互換の誤解例と併記する。今回においては料金体系として、さっきの言い方は暗号化変数1つ$0.4という誤解を生む

> 作った。〔利用先 repository の infrastructure の README〕ってどこ？ 作ってほしいのはpluginの中のdocsなんだけど

2 件目（Terraform の版の固定）:

> 別件だけどこれ読める？
> 〔post の URL〕
> エスカレ対象に挙げておいて

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 表面だけを知る人が知らないこと・誤解しそうな技術の一般知識は、実際にあった聞き手の不安・誤解の例と組にして、知識として残してよい | 「表面知ってるだけの超初心者が知らないことや誤解しそうなことはナレッジに残していい。」「セットになるのは実際にあったテクニカルな面への聞き手の不安。特に誤解を招くもの。不安例や上位互換の誤解例と併記する。」 |
| その知識の置き場は plugin の docs であり、利用先 repository の文書ではない | 「作ってほしいのはpluginの中のdocsなんだけど」 |
| Secrets Manager の料金は入れ物（secret）の数で数え、値一つごとに掛かると読むのは誤解である | 「その説明をしてくれたら別に0.8ドルでいいのよ。」「さっきの言い方は暗号化変数1つ$0.4という誤解を生む」。元の作業の決定に利用者が「ok」で合意した（`handoff-input.md` の「合意の範囲」） |
| Terraform の版の固定を、plugin への改善の提案として扱う | 「エスカレ対象に挙げておいて」 |
| 2 件を、元の作業の完了を待たずに今扱う | 「いつもだったらタスク完了後で良いんだけど、…例外的にエスカレを先に対応するわ」と、群に分けて渡す進め方への「OK」 |
| plugin へ書く文面と置き場、決まりをどこへ置くか、2 件目の決まりの中身は未合意であり、この設計で合意する | `plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」（中身が合意済みでも、置き場と文面は未合意として扱う）。`handoff-input.md` の「合意の範囲」 |

---

## TL;DR

表面だけを知る人が誤解しやすい技術の性質は、どの repository の設計でも同じ不安を生み、説明する assistant も同じ誤解を招く言い方をしうる。元の作業では、Secrets Manager の費用を「secret が一つ増えると」と示し、聞き手は値一つごとに料金が掛かると読んだ。利用者は、この種の知識を実際の誤解の例と組にして plugin の docs に置くとした。あわせて、Terraform の CLI・provider・CI の action の版を固定する決まりが plugin に無く、配布元で問題が報じられた時に問題のある版を取り込まない形を持つかが、利用先ごとの作り手の判断に任されている。

この作業の終了時には、`infrastructure/cost_judgment.md` に件数で課金されるものの数え方の決まりと Secrets Manager の例が、新しい `infrastructure/terraform/version_pinning.md` に版を固定する決まりが置かれている。

---

## 完成後の姿

### 文書にまとめる知識と、その保ち方

**文書にする知識:**

- 暗黙知・散らばった知識・困りごと:
  - 件数で課金されるものを、数える単位を言葉にせずに示すと、聞き手は自分の思う「一つ」で増え方を読む。例: Secrets Manager の料金を、暗号化して置く値一つごとに掛かると読む。plugin の `cost_judgment.md` は、サービスごとの料金と性質を写さないと定めており、この知識を置く所が無かった。
  - Terraform の CLI・provider・CI の action の版を固定する決まり（版を一つ書く file、action の SHA、lock file の扱い、配布元で問題が報じられた時の版の選び方）が plugin に無い。
- 再び使える原則へ引き上げるもの: 件数で課金されるものは、何を一件と数えるかを確かめてから費用を示す。

**読者と、読んでできるようになる判断:**

| 読者 | 読む場面 | codeや過去の会話を調べ直さずにできるようになる判断・作業 | 最初に開く場所・読む順序・検索語 |
| --- | --- | --- | --- |
| 利用先で基盤を設計する assistant | task-design の設計前調査（`development_standards/` を全部読む）。費用を利用者へ示す時 | 件数課金の費用を、数える単位を書いて示す。Secrets Manager は入れ物（secret）の数で示す | `development_standards/infrastructure/cost_judgment.md` の「課金の型を分けて考える」 |
| 技術の表面を知る利用者 | その技術の導入を考える時 | 料金の増え方を誤解せずに導入を判断する | 同上 |
| 利用先で Terraform を CI で動かす構成を作る assistant | 設計前調査。基盤と CI の設計 | CLI と action の版の固定、lock file の扱い、配布元で問題が報じられた時の版の選び方を決める | `development_standards/README.md` の `infrastructure/` の一覧から `terraform/version_pinning.md` |

**知識の並べ方:**

- `cost_judgment.md`: 既にある「課金の型を分けて考える」の件数課金の行の後に、決まり（何を一件と数えるかを確かめてから示す）、例（Secrets Manager）の順に置く。「サービスごとの料金は写さない」の末尾に、課金の単位を例として持つ例外を置く。
- `version_pinning.md`: 固定する理由の後、何を固定するかの順（CLI、action、provider の lock file）、いつ上げないか（配布元で問題が報じられた時）、やってしまいがちな失敗の順に置く。読む人は、自分の作る物の節だけを引ける。

**決まりの理由と、当てはめる範囲:**

- 料金の数え方: 課金の単位を持つのは、聞き手が実際に読み違えた service に限り、額は持たない。課金の単位も service の性質に当たり、「サービスごとの料金は写さない」と食い違わないよう、例外を一文で書く。読み違えの実例で絞るのは、`naming/misreadable_words.md` が実際に読み違えた語だけを足すのと同じ形である。
- 版の固定: Terraform を手元と CI で動かす repository のすべてに当てはまる。版の上げ方は `development_flow/version_upgrade.md` が持ち、この文書は上げると決めるまで版が動かない状態を持つ。

**内容を最新に保つ方法:**

- 料金の数え方は額を持たないため、料金の改定では直さない。service の課金の単位が変わった、または別の service で数え方の読み違えが起きた時に、利用先の作業の assistant が `escalate-plugin-skill-fix` で plugin へ渡し、plugin の作業で直す。
- 版の固定は、Terraform の特定の版に依らない決まりである。`init` の lock file の扱いや action の指し方が変わった時に、同じ経路で plugin へ渡して直す。

**完成後の文書の構成:**

- Secrets Manager の料金の数え方: `infrastructure/cost_judgment.md` を変える（`task-design-discussion.md` の論点3 の決定）。
  - 「課金の型を分けて考える」の件数課金の行の後に、「件数で課金されるものは、何を一件と数えるかを確かめてから費用を示す。」の決まりと、Secrets Manager の例（secret（入れ物）一つごとの月額と API の呼び出しの数で課金される。値をいくつ入れても secret 一つの料金。「secret が一つ増えると」と示して値一つごとと読まれた。「入れ物（secret）が一つ増えると」と単位を書く。connection ごとに secret を作る service では、値が一つでも入れ物が一つ増える）を足す。
  - 「サービスごとの料金は写さない」の末尾に、「ただし、何を一件と数えるか（課金の単位）は、聞き手が実際に読み違えた service に限り、上の「課金の型を分けて考える」に例として持つ。額は持たない。」を足す。
  - 決まりだけで例を持たない形は、利用者が誤解の例と併記するとしたため採らない。料金の数え方を集める別の文書は、中身が一つの service だけで作る理由を示せないため作らない。
- Terraform の CLI と provider の版の固定: 新しい文書 `infrastructure/terraform/version_pinning.md`（題「Terraform の版を固定する」）を一つ作る（`task-design-discussion.md` の論点2 の決定）。見出しと中身は次のとおり（`task-design-discussion.md` の論点1 の決定）。
  - 冒頭: CLI・provider・CI で Terraform を入れる action の版を、repository の file で固定することを決める。版を上げる手順は `development_flow/version_upgrade.md` が持ち、導線だけを置く。
  - 固定する理由: 固定しないと、CI と手元で違う版が動き、上げると決めていない時に新しい版が入る。配布元で問題が報じられた時も、固定していれば上げると決めるまで今の版のまま動く。2026-12 に配布元の release の仕組みに問題が報じられた件の記事（Aikido の記事）を出典に挙げる。
  - CLI の版を一つに固定する: 版を repository の file（例: `.terraform-version`）に一つ書き、CI と手元が同じ file を読む。`required_version` は使える版の範囲であり、動かす版を一つに決めない。
  - CI で Terraform を入れる action を commit の SHA で固定する: tag は後から別の commit へ付け替えられるため。
  - provider の lock file を commit し、CI では書き換えない: `.terraform.lock.hcl` を commit し、CI の `terraform init` に `-lockfile=readonly` を付け、CI で `-upgrade` を走らせない。provider は手元で `terraform init -upgrade` して上げ、lock file の差分を PR で見る。
  - 配布元で問題が報じられた時: 配布元が対処の完了を公表するまで版を上げない。上げる時は、報じられた日より前に公開された版を選び、checksum を別の情報源でも確かめる。
  - やってしまいがちな失敗。
  - 決まりを、何を固定するか（CLI、action、provider）と、いつ上げないかで分けるのは、読む人が自分の作る物の節だけを引けるためである。`syntax_by_version.md` の表は版ごとに推奨の書き方が変わる項目を持ち、どの版でも成り立つ版の固定は表の形に合わないため、表には足さない。
- `development_standards/README.md`: `infrastructure/` の一覧に `terraform/version_pinning.md` の一行を足し、「維持規律」を 39 file・約 180KB と、`infrastructure/` の名前に `terraform/version_pinning` を足した形に直す。
- `scripts/verification/validate-plugin.mjs`: `version_pinning.md` の存在、README の一覧の行、節の順、要の文と、`cost_judgment.md` の足した文を確かめる assertion を足す。

---

## 要件（Requirements）

### MUST（必達）

- 置き場は plugin の docs とし、利用先 repository の文書を前提にしない。
- 技術の一般知識は、実際にあった聞き手の誤解の例と組にして書く。
- 料金の額を書かない。
- 利用先に固有の情報（repository 名、path、設計の記録の名前、issue の番号、利用先の構成）を書かない（`import-into-plugin` の「リポジトリ固有情報の除去」）。

### SHOULD（できれば）

なし

### MAY（あれば嬉しい）

なし

### 非目標

- 技術の一般知識を置いてよい条件と、利用先の作業から plugin の docs へ知識を届ける経路は、この作業では決めない。利用者が範囲を 2 件に絞った（2026-12-13、chat:「今回はAWSSecretManagerとterraformのバージョンの話ができればいいのよ」）。改めて扱うのは、利用者が別に渡した時である。
- 引き渡しの入力の 1-b は扱わない。利用者がこの設計の中で外した（2026-12-13、chat）。改めて扱うのは、利用者が別に渡した時である。
- 元の作業で誤解を生んだ assistant の答え方（利用者の語を、利用者の普段の意味で読まなかった）は扱わない。`docs/documentation_standards/everyday_wording.md` が既に扱っており、引き渡しの入力も除いている。

### 受け入れ基準

- `cost_judgment.md` の「課金の型を分けて考える」に件数課金の数え方の決まりと Secrets Manager の例があり、「サービスごとの料金は写さない」に例外の一文がある。額を書いていない。
- `infrastructure/terraform/version_pinning.md` があり、決めた見出しを決めた順に持ち、`development_standards/README.md` の一覧から辿れる。
- `node scripts/verification/validate-plugin.mjs` が `plugin validation passed` を出す。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| file が増え、`development_standards/` を設計前調査で読み切れなくなる（`development_standards/README.md` の「維持規律」） | 増えるのは一 file（39 file・約 180KB）。料金の数え方は既にある文書へ足し、新しい file を作らない |
| 料金の数え方や Terraform の振る舞いが変わり、書いた知識が古いまま正として読まれる | 額を持たない。版の固定は特定の版に依らない決まりとして書く。変わった時は `escalate-plugin-skill-fix` で plugin へ渡す |

---

## テスト方針

- validator: assistant が `node scripts/verification/validate-plugin.mjs` を repository root で実行し、`plugin validation passed` を確かめる。今の環境で使える。
- 文面: `version_pinning.md`（作成時観点）、`cost_judgment.md` と `development_standards/README.md`（更新時観点）を、assistant が `document-review` に通す。文面そのものは、論点ごとに利用者が chat で読んで合意した。
- 固有情報: assistant が、足した文面に利用先に固有の情報が無いことを、引き渡しの入力と突き合わせて確かめる。

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/docs/development_standards/README.md`: 「この群の置き方」は、新しい標準を扱う対象で置き分け、新しい file と群を作る前に既に読まれている文書に置けないかを確かめる。`infrastructure/terraform/` は、Terraform の標準が増える姿が見えて作った群として挙げられている。「維持規律」は、`task-design` が配下をすべて読む契約が成り立つかを file を増やす時に確かめ、今の file 数と名前を列挙する（この作業の前は 38 file）。
- `plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md`: 「課金の型を分けて考える」は、時間で課金されるものと、保存の量・件数で課金されるものを分ける。「サービスごとの料金は写さない」は、どの service がいくらか、どの metric が無料か等の料金と性質を持たず、参考実装の最新か公式の料金表を読むとする。理由は、料金は変わり、構成ごとに違うため（決めた作業: `.design-records/2026/202611/20261121-incorporate-escalated-infrastructure-design-improvements/` の論点6）。
- `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/syntax_by_version.md`: 版によって推奨される書き方が変わる項目を、確かめた版と出典付きで持つ。版の固定は持たない。
- `plugins/tumeda-dev/docs/development_standards/development_flow/version_upgrade.md`: 版の上げ方だけを持ち、版の固定は持たない。
- `plugins/tumeda-dev/docs/development_standards/naming/misreadable_words.md`: 読み手によって指すものが割れる語を語ごとに集め、実際に読み違えが起きた語だけを足す。

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 参照する design section | validation |
| --- | --- | --- |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/cost_judgment.md` | 完成後の文書の構成の「Secrets Manager の料金の数え方」 | validator 通過。document-review（作成時・更新時観点）で指摘一件（`version_pinning.md` の「別の信頼できる情報源」に例を足した）。直した後、指摘なし |
| `plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/version_pinning.md`（新規） | 完成後の文書の構成の「Terraform の CLI と provider の版の固定」 | validator 通過。document-review（作成時・更新時観点）で指摘一件（`version_pinning.md` の「別の信頼できる情報源」に例を足した）。直した後、指摘なし |
| `plugins/tumeda-dev/docs/development_standards/README.md` | 完成後の文書の構成の `development_standards/README.md` | validator 通過（「維持規律」の数と一覧の照合を含む） |
| `scripts/verification/validate-plugin.mjs` | 完成後の文書の構成の `validate-plugin.mjs` | validator 通過 |
| 配布 version 10.4.4（四つの宣言値と `expectedRelease`） | `task-design-discussion.md` の論点4 の決定 | validator 通過 |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
