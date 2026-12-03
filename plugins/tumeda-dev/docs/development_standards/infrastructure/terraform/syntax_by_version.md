# Terraform の版ごとの書き方

Terraform と provider の版によって、推奨される書き方が変わる項目をまとめる。ある版から古い書き方が非推奨になる、または新しい書き方が使えるようになる、という知識である。

Terraform を書く時、repository の既存の code を読んでも、その書き方が今の版で推奨されるものかは分からない。古い書き方のまま書くと、`plan` や `apply` のたびに非推奨の警告が出て、利用者やreviewに同じ指摘を毎回受ける。書く前にこの表を引き、使う版に合った書き方を選ぶ。

## 保ち方

この表の内容は、Terraform と provider の更新で古くなる。次の形で保つ。

- 各項目に、確かめた版と、公式の出典（CHANGELOG、upgrade guide、文書）を書く。版の範囲は、出典で確かめたものだけを書く
- 利用先の作業で次のどれかが起きたら、その作業の assistant が、利用者の合意を得て `tumeda-dev:escalate-plugin-skill-fix` でこの plugin へ渡す。plugin の作業で表を直す
  - `init`・`plan`・`apply` が、表にある書き方に非推奨の警告を出した
  - Terraform や provider の版を上げた（[version の上げ方](../../development_flow/version_upgrade.md)の作業）
  - 表に無い書き方を、利用者や review に指摘されて直した
- 古くなったと気づく兆候: 警告の文と、表にある書き方が食い違う。確かめた版より新しい版で、項目に書いた予定（例: DynamoDB の引数を消す）が起きた

項目を足す時は、利用先で実際に指摘・訂正が起きたものだけを足す。provider の項目も、同じ表に足す。

## 引き方

1. 対象の repository が使う Terraform の版を確かめる（`terraform version`、`required_version` 等）。
2. 下の表から、書こうとしている項目を探す。
3. 使う版が「使える版」に入っていれば「推奨する書き方」で書く。入っていなければ「それより前の版」の書き方で書く。

表に無い項目は、この表から推奨を判断しない。公式の文書で確かめる。

## 項目

| 項目 | 推奨する書き方 | 使える版 | それより前の版 | 確かめた版と出典 |
| --- | --- | --- | --- | --- |
| [S3 backend の lock](#s3-backend-の-lock) | `use_lockfile = true` を書き、`dynamodb_table` を書かない | 1.11 以上（1.10 で追加、1.11 で正式な機能になった） | `dynamodb_table` で lock する | v1.17.x の文書（出典は下の節） |
| [子 module で、既にある resource を取り込む](#子-module-で既にある-resource-を取り込む) | 取り込む resource を定義する子 module の中に `import` ブロックを置く | 1.16.0 以上 | root の `import` ブロックの `to` に、子 module の resource の address を書く | v1.17.x の文書（出典は下の節） |

### S3 backend の lock

1.11 以上では、state の lock を S3 の lock file で行う。

```hcl
terraform {
  backend "s3" {
    bucket       = "..."
    key          = "..."
    region       = "..."
    use_lockfile = true
  }
}
```

- `dynamodb_table` 等の DynamoDB の引数は、1.11 で非推奨になった。1.17.x でも非推奨のまま残るが、今後の minor 版で消える予定である。書いたままにすると、`plan` や `apply` のたびに「The parameter "dynamodb_table" is deprecated.」の警告が出る
- 1.10 では `use_lockfile` を書けるが、正式な機能になったのは 1.11 からである

`dynamodb_table` から移す手順:

1. backend に `use_lockfile = true` を足し、`dynamodb_table` を消す。移す間は、両方を併用してもよい（v1.11 の upgrade guide）。
2. `terraform init -reconfigure` を行う。bucket と key が同じなら、state は移らない。
3. `plan` が変更なしで、警告が出ないことを確かめる。
4. 使わなくなった lock 用の DynamoDB の table は、別に消す。table を Terraform で管理しているなら、その削除だけの `plan` を確かめてから `apply` する。

出典:

- [Terraform v1.10 の CHANGELOG](https://github.com/hashicorp/terraform/blob/v1.10/CHANGELOG.md)（「backend/s3: The s3 backend now supports S3 native state locking.」）
- [Upgrading to Terraform v1.11](https://developer.hashicorp.com/terraform/language/v1.11.x/upgrade-guides)（「S3 native state locking is now generally available.」と、DynamoDB の引数の非推奨）
- [S3 backend（v1.17.x）](https://developer.hashicorp.com/terraform/language/v1.17.x/backend/s3)（「DynamoDB-based locking is deprecated and will be removed in a future minor version.」）

### 子 module で、既にある resource を取り込む

1.16.0 以上では、取り込む resource を定義する子 module の中に `import` ブロックを置ける。resource の定義と取り込みが同じ module に並ぶため、module を読むだけで、どの resource を取り込んだかが分かる。

```hcl
# 子 module の中
import {
  to = aws_vpc.main
  id = "vpc-..."
}

resource "aws_vpc" "main" {
  # ...
}
```

1.16 より前は、`import` ブロックを root の module にしか置けない。root の `import` ブロックの `to` に、子 module の resource の address（`module.network.aws_vpc.main` のように、module と resource の名前を並べて resource を指す書き方）を書く。

```hcl
# root の module の中
import {
  to = module.network.aws_vpc.main
  id = "vpc-..."
}
```

- やってしまいがちな行動: 1.16 より前の版で、子 module の中に `import` ブロックを置く
- それをやると何が起きるか: 1.16 より前の版での扱い（error になるか、無視されるか）は、公式の文書に書かれていない。無視された場合は、`plan` が既にある resource を取り込まず、新しく作る計画になる
- 正しい判断のための問い: 「この repository が使う Terraform の版は、1.16.0 以上か」

出典:

- [Terraform v1.16.3 の CHANGELOG](https://github.com/hashicorp/terraform/blob/v1.16.3/CHANGELOG.md) の 1.16.0 の項（「import: `import` blocks inside modules are now supported.」）
- [import block（v1.15.x）](https://developer.hashicorp.com/terraform/language/v1.15.x/block/import)（`to = module.group[...].aws_s3_bucket.this[...]` のように、`to` に module の中の resource の address を書く例）
