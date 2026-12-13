# 引き渡し入力

利用先 repository の一つの作業（app から外の AI に依頼し、Web の百科事典の記事から人物の情報を調べる機能の設計）で見つかった、plugin への改善の提案のうち、plugin の docs に技術の一般知識を置くことに関わる 2 件を引き渡す。利用先の repository 名、path、設計の記録の名前、issue の番号は除いた。利用者の原文の中で利用先の文書を指す所は〔〕で言い換えた。技術の名前（AWS Secrets Manager、EventBridge、Terraform、HashiCorp 等）は、知識そのものの主題であり、利用先に固有の情報ではないため残した。

## 合意の範囲

- 引き渡すことへの合意: 利用者の原文（2026-12-13、chat。元の作業の design の合意の後、tasklist の設計の前）「いつもだったらタスク完了後で良いんだけど、自分の時間やトークン残量的に、今向き合える時間あるから、例外的にエスカレを先に対応するわ」。保留の 18 件を三つの群に分け、設計・議論の進め方の群、code の構成の規範の群の後に、この群（2 件）を引き渡す進め方に、利用者が「OK」で合意した。
- 提案の中身: 項目ごとに下の「合意の範囲」に書く。plugin へ書く文面と置き場は、2 件とも assistant が書いた候補であり、未合意である。この設計で改めて合意を取る。

## 1. 誤解しやすい技術の一般知識を、実際の誤解の例と並べて plugin の docs に置いてよいとする（元の保留メモ 003）

- 提案: 表面だけを知る初心者が知らないこと・誤解しそうなこと、導入する時に安心できる内容は、その技術の一般知識（repository の外でも成り立つ知識）であっても、plugin の docs に加えてよいとする。加える時は、実際に起きた技術面での聞き手の不安、特に誤解を招いたものと組にし、不安の例や誤解の例と併記する。これを plugin の既定として書く。
- 今の plugin とのずれ（保留した時点の 10.3.1 で確かめた。今の版でも確かめ直す）:
  - `doc-enricher` の「1. 払った手間を挙げる」は、手間の種類を「探した」「誤った」「決めた」とし、聞き手が不安を持った・誤解した手間を挙げない。
  - 同じ skill の「4. 当てはまる範囲を測る」は、範囲が repository の外まで広がった知識を置かず、呼出し側へ返す。返された知識をどこへ置くかの決まりが無い。技術の一般知識は repository の外まで広がるため、今の skill では repository の文書に置かれず、plugin の docs へ渡す経路も無い。
  - 決まりの置き場の候補: `doc-enricher` の「1」と「4」、または文書の標準（`docs/documentation_standards/`）。どこへ何を書くかは、この設計で決める。
- あわせて、元の作業で出た次の二つの一般知識を plugin の docs へ加える。

### 1-a. Secrets Manager の料金の数え方

- 知識: 料金は、secret（入れ物）一つあたりの月額と、API の呼び出しの数で数える。一つの secret に key と値を JSON でいくつ入れても、secret 一つの料金である。EventBridge の API destination の connection は、EventBridge が connection ごとに secret を一つ作って管理する。
- 誤解しやすい例: 「secret が一つ増えると月 0.40 ドル増える」を、暗号化して置く値（key）一つごとに月 0.40 ドル掛かると読む。入れ物が増えなければ、値を増やしても料金は増えない。逆に、connection を一つ増やすと、値が一つでも入れ物が一つ増える。
- 元の作業で利用先の文書に置く形で書いた文面の案（元の作業の論点の提案。利用先の文書に置かないと正された後、具体の知識として控えた。利用先の構成の記述を含むため、plugin の docs の形には書き直しが要る）:

  > - **Secrets Manager の料金の数え方**: 料金は、secret（入れ物）一つあたりの月額と、API の呼び出しの数で数える。一つの secret に key と値を JSON でいくつ入れても、secret 一つの料金である。〔調査を起こす〕API destination の connection は、EventBridge が connection ごとに secret を一つ作って管理し、〔GitHub の token〕だけを持つ。〔connection は review と本番に一つずつあり、secret は二つになる。〕
  >   - 誤解しやすい例: 「secret が一つ増えると月 0.40 ドル増える」を、暗号化して置く値（key）一つごとに月 0.40 ドル掛かると読む。入れ物が増えなければ、値を増やしても料金は増えない。逆に、connection を一つ増やすと、値が一つでも入れ物が一つ増える。
  >   - 金額は https://aws.amazon.com/secrets-manager/pricing/ で確かめる。

- 置き場の候補: `docs/development_standards/infrastructure/cost_judgment.md` の「課金の型を分けて考える」。同じ文書の「サービスごとの料金は写さない」（料金と性質は持たず、公式の料金表を読む）との関係を、この設計で決める。

### 1-b. Terraform の import

- 知識: Terraform で resource を指す書き方は、Terraform が作って変え・消す `resource` と、既にあるものを読むだけの `data` の二つだが、`import` block で既にある resource を state へ取り込めば、以後は `resource` として変え・消せる。取り込む時は、`resource` を既にある設定に合わせて書き、plan が import だけ（作り直しと destroy が 0）であることを確かめてから apply し、取り込んだ後に import block を消す。
- 誤解しやすい例: 手で作った resource は `data` で参照するしかなく、Terraform で変えたければ消して作り直すしかない、と考える。
- 元の作業で利用先の文書に置く形で書いた文面の案（利用先の手順書への案内を除いた）:

  > 既に手や CLI で作った resource も、Terraform で持てる。Terraform で resource を指す書き方は、Terraform が作って変え・消す `resource` と、既にあるものを読むだけの `data` の二つだが、`import` block で既にある resource を state へ取り込めば、以後は `resource` として変え・消せる。取り込む時は、`resource` を既にある設定に合わせて書き、plan が import だけ（作り直しと destroy が 0）であることを確かめてから apply し、取り込んだ後に import block を消す。
  >
  > - 誤解しやすい例: 手で作った resource は `data` で参照するしかなく、Terraform で変えたければ消して作り直すしかない、と考える。

- 置き場の候補: `docs/development_standards/infrastructure/terraform/` の下。今ある `syntax_by_version.md` は、版ごとの `import` block の書き方（子 module に置けるか等）を持つが、既にある resource を取り込めるという導入の考え方は持たない。

### 具体例

元の作業の論点（app から GitHub Actions の workflow をどう起こすか）で、assistant は、EventBridge の API destination の connection が Secrets Manager の secret を環境ごとに一つ作り、月 0.80 ドル掛かると示した。

- 利用者は「もう1つシークレット増えたら1.6ドルになる？」と問うた。利用者の「シークレット」は、入れ物の中の値を指していた。
- assistant は入れ物の意味で受け取り、「環境ごとに一つ増えたら四つで 1.60 ドル」と答えた。値一つごとに料金が掛かるように読める答えだった。
- 利用者は、別の repository で Secrets Manager を使った時に、入れ物一つに料金が掛かり、中の値が増えても同じ料金だと聞いていた。その理解は正しかった。
- 利用者は次のように述べた。

  > そうだよね。その説明をしてくれたら別に0.8ドルでいいのよ。
  > それをもう1つ値増やしたら1.6ドルとかいうから誤解させた。
  >
  > terraformのimprtの説明もそうだけど、表面知ってるだけの超初心者が知らないことや誤解しそうなことはナレッジに残していい。
  > というか、導入において安心感を感じる内容はナレッジに限りその技術の一般知識においてもナレッジに加えていい。
  >
  > セットになるのは実際にあったテクニカルな面への聞き手の不安。特に誤解を招くもの。不安例や上位互換の誤解例と併記する。今回においては料金体系として、さっきの言い方は暗号化変数1つ$0.4という誤解を生む

- Terraform の import の件の中身は、利用者が次のように述べた。

  > terraformのimportの件は新規リソースはresource、既存リソースはdataでしか指し示せない中に、importで、既存リソースをterraformの中に引っ張れるということを知れたという導入動線

- assistant は最初、二つの知識を利用先 repository の文書に置く案を出した。利用者は置き場所を plugin の docs と正した。

  > 作った。〔利用先 repository の infrastructure の README〕ってどこ？ 作ってほしいのはpluginの中のdocsなんだけど

- 誤解を生んだ assistant の答え方（利用者の語を、利用者の普段の意味で読まなかった）は、plugin の `docs/documentation_standards/everyday_wording.md` が既に扱っている。この提案には含めない。

### 合意の範囲

- 誤解しやすい技術の一般知識を、実際の不安・誤解の例と併記して plugin の docs に加えてよいことは、上の利用者の原文にある。置き場所が plugin の docs であることも、上の原文にある。
- 1-a と 1-b の知識の中身（Secrets Manager は入れ物の数で数える、import で既にある resource を `resource` として持てる）と誤解しやすい例は、上の原文と、元の作業でそれぞれの決定に利用者が「ok」で合意したことに基づく。
- plugin へ書く文面、置き場、`doc-enricher` か文書の標準のどこに決まりを置くかは、assistant が書いた候補であり、未合意である。

## 2. Terraform の CLI と provider の配布元が侵害された時に備える決まりを、plugin の docs に置く（元の保留メモ 005）

- 提案: plugin の Terraform の開発標準（`docs/development_standards/infrastructure/terraform/` の下）に、配布元（HashiCorp 等）の署名鍵や CI が侵害された時に、利用先の repository が侵害された版を取り込まないための決まりを置く。
- 決まりの候補（文面と置き場は、この設計で決める）:
  - Terraform の CLI の版を、repository の file（例: `.terraform-version`）で一つに固定し、CI と手元が同じ版を使う。
  - CI で Terraform を入れる action（`hashicorp/setup-terraform` 等）を、tag ではなく commit の SHA で固定する。
  - provider の lock file（`.terraform.lock.hcl`）を commit し、CI の `terraform init` に `-lockfile=readonly` を付ける。CI で `terraform init -upgrade` を走らせない。
  - 配布元の侵害が報じられた時は、配布元が対処の完了を公表するまで、CLI・provider・action の版を上げない。上げる時は、報じられた日より前に公開された版を選び、checksum を別の信頼できる情報源でも確かめる。
- 具体例: 利用者が共有した注意喚起（Aikido Community Japan の X の post、2026-12-07）。
  - 元の post: https://x.com/aikidocommjp/status/2129887391007813939
  - 元の記事: https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk
  - 要旨: 2026-12-05 に HashiCorp の二つの bot の account が悪用され、12 の GitHub の repository に不正な branch が作られた。少なくとも六つの repository の CI/CD から認証情報が流出し、release の署名鍵、署名の service、成果物の配布に関わる認証情報を含むとみられる。公開済みの release に悪性の code は見つかっていないが、署名鍵が盗まれていれば、次の release は正しい署名が付いていても安全とは限らない。対処の完了の公表まで、版の固定、既存の `.terraform.lock.hcl` の保持、`terraform init -upgrade` と自動更新の停止、2026-12-05 より前の版の使用、download 先と checksum の別の情報源での確認を勧める。
  - 利用先 repository の一つは、上の決まりの形を既に持っていた（CLI の版を `.terraform-version` で固定、CI の共通 action で `hashicorp/setup-terraform` を commit の SHA で固定して `terraform init -lockfile=readonly` を使う、環境ごとの `.terraform.lock.hcl` を commit）。決まりが plugin の文書に無いため、他の利用先 repository が同じ形を持つかは、各 repository の作り手の判断に任されている。
- 根拠: 保留した時点（10.3.1）の `docs/development_standards/infrastructure/terraform/` は `syntax_by_version.md` だけを持ち、版の固定や供給元の侵害への備えを書いていなかった（今の版でも確かめ直す）。
- 合意の範囲: 利用者は、この post を読めるかを問い、plugin への引き渡しの対象に挙げるよう指示した。

  > 別件だけどこれ読める？
  > 〔post の URL〕
  > エスカレ対象に挙げておいて

  plugin の文書へ何を書くか（上の決まりの候補）と置き場は、assistant が書いたものであり、未合意である。
