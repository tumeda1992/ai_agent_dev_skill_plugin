# Terraform の版を固定する

Terraform の CLI、provider、CI で Terraform を入れる action の版を、repository の file で固定する決まり。上げると決めるまで版が動かない状態をどう作るかを持つ。版を上げる手順は [version の上げ方](../../development_flow/version_upgrade.md) が持つ。

## 固定する理由

版を固定しないと、次のことが起きる。

- CI と手元で、違う版の Terraform や provider が動く。手元の `plan` で確かめた結果と、CI の `apply` の結果が食い違いうる。
- 利用者が上げると決めていない時に、新しい版が入る。`init` を走らせた時点の新しい版が選ばれるため、いつ、どの版に変わったかが repository から読めない。
- 配布元で問題が報じられた時に、問題のある版を取り込みうる。固定していれば、上げると決めるまで今の版のまま動く。例えば 2026-12 に、Terraform の配布元の release の仕組みに関わる問題が報じられ、対処の完了が公表されるまで、版を固定し、lock file を保ち、自動の更新を止めることが勧められた（[Aikido の記事](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk)）。

## CLI の版を一つに固定する

Terraform の CLI の版を、repository の file に一つ書く。例えば `.terraform-version` に版を一つ書き、手元では版を切り替える tool（tfenv 等）が、CI では Terraform を入れる action が、同じ file を読む。

`terraform` block の `required_version` は、その code が動く版の範囲（`>= 1.11` 等）を書くものであり、動かす版を一つに決めない。範囲だけを書くと、範囲の中の新しい版が入る。

## CI で Terraform を入れる action を commit の SHA で固定する

CI で Terraform を入れる action（`hashicorp/setup-terraform` 等）は、tag ではなく commit の SHA で指す。tag は後から別の commit へ付け替えられるため、tag で指すと、workflow の file が同じまま、中身の違う action が動きうる。

```yaml
- uses: hashicorp/setup-terraform@<commit の SHA> # 対応する tag
```

SHA の後ろの comment に対応する tag を書くと、読む人が版を追える。action を上げる時も、上げる先の tag が指す commit の SHA を確かめて書き換える。

## provider の lock file を commit し、CI では書き換えない

`terraform init` が作る provider の lock file（`.terraform.lock.hcl`）を commit する。lock file は provider の版と checksum を持ち、次の `init` は同じ版と checksum の provider だけを入れる。

- CI の `terraform init` には `-lockfile=readonly` を付ける。lock file と合わない provider を入れようとすると、`init` が失敗する。
- CI で `terraform init -upgrade` を走らせない。`-upgrade` は、版の制約の範囲で新しい provider を選び、lock file を書き換える。
- provider を上げる時は、手元で `terraform init -upgrade` を行い、lock file の差分を PR で見て merge する。

## 配布元で問題が報じられた時

Terraform の CLI、provider、CI の action の配布元で、release の仕組みの問題が報じられた時は、次のようにする。

- 配布元が対処の完了を公表するまで、CLI、provider、action の版を上げない。lock file も書き換えない。
- 上げる時は、報じられた日より前に公開された版を選ぶ。入れる物の checksum を、配布元が配る一覧だけでなく、別の信頼できる情報源（配布元の公式の告知、配布元とは別の経路で得た一覧等）でも確かめる。

## やってしまいがちな失敗

- やってしまいがちな行動: `required_version` に範囲を書き、CLI の版を固定したと考える
- それをやると何が起きるか: 範囲の中の新しい版が入り、CI と手元で版が分かれる
- 正しい判断のための問い: 「動かす版を一つに決めている file はどれか。CI と手元は、その file を読んでいるか」

- やってしまいがちな行動: CI だけで `terraform init -upgrade` を走らせ、provider を上げる
- それをやると何が起きるか: CI で動く provider と、commit された lock file が食い違う。手元の `plan` は lock file の版で動き、CI は新しい版で動く。版がいつ変わったかも repository に残らない
- 正しい判断のための問い: 「provider の版を変える変更は、lock file の差分として PR に載っているか」
