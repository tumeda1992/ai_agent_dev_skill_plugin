# task-design-discussion

## 論点11: Terraformの版ごとの書き方に載せる項目と、版の範囲

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（確かめる手間: 中。項目ごとの版を、公式のdocumentationとupgrade guideに照らして読む必要がある。他は小）

### イテレーション0（論点11）: 引き渡された例の版を、公式のdocumentationで確かめる

#### 提案0（論点11）

- a. （推奨）引き渡された例のうち、次の2項目だけを載せる。dataブロックのmodule間の移動は載せない。
  他の項目は、利用先で実際に指摘・訂正が起きた時に、論点12の経路で足す。

  | 項目 | 推奨する書き方 | 使える版 | それより前の版 | 出典 |
  | --- | --- | --- | --- | --- |
  | S3 backendのlock | `use_lockfile = true` を書き、`dynamodb_table` を書かない | 1.11以上（1.10で追加、1.11で一般提供） | `dynamodb_table` でlockする | v1.10のCHANGELOG、v1.11のupgrade guide、v1.17.xのS3 backendの文書 |
  | 子moduleで、既にあるresourceを取り込む | 取り込むresourceを定義する子moduleの中に `import` ブロックを置く | 1.16.0以上 | rootの `import` ブロックの `to` に、子moduleのresourceのaddressを書く | v1.16.0のCHANGELOG |

  S3 backendのlockの項目には、次も書く。
  - DynamoDBの引数は1.11で非推奨になり、1.17.xでも非推奨のまま残る。今後のminor版で消える予定である
  - 移し方: `use_lockfile = true` を足して `dynamodb_table` を消し、`terraform init -reconfigure` を行う。
    bucketとkeyが同じなら、stateは移らない。使わなくなったDynamoDBのtableは、別に消す
- b. aの2項目に加え、upgrade guideから、版で書き方が変わる既知の項目も載せる
  （例: 1.7の `removed` ブロック、1.7の `import` ブロックの `for_each`）
- c. aの2項目に加え、dataブロックのmodule間の移動も、技術検証で確かめた事実として載せる

##### 推す理由（論点11）

aを推す。利用者の原文「lockfileのことも毎回指摘されるから」が求めるのは、利用先で繰り返し指摘される書き方を一か所に置くことである。
bは、誰も手間を払っていない項目まで載せ、確かめて保つ手間だけが増える。
cのdataブロックの移動は、版で変わる書き方ではなく、公式の文書にも記載が無い（検討記録の調査）。
引き渡しでもassistantが足した未合意の例である。

#### 検討記録（論点11・イテレーション0）

引き渡された例（handoff-input.md の4）は次の三つである。

- S3 backendのlock: `dynamodb_table` が非推奨になり、`use_lockfile` を使う。Terraform v1.17.1で非推奨の警告が出ることを確かめた
- 子moduleの `import` ブロック: v1.17.1で、子moduleに置いた `import` ブロックで取り込めることを技術検証で確かめた。どの版から使えるかは未確認
- （assistantが足した例。未合意）dataブロックをmoduleの間で移しても、`moved` ブロック無しで `plan` が変更なしになる

決める範囲: 載せる項目（引き渡された例に加えて、版で書き方が変わる項目を足すか）と、項目ごとの版の範囲・出典。
残る不足: 各項目が使えるようになった版と、非推奨になった版を、公式のdocumentationとupgrade guideで確かめること。

##### 調査: 各項目の版を、公式の文書で確かめる

問い: 各項目は、どの版から使え、どの版で非推奨になったか。
方法: 次の公式の文書を読んだ（2026-12-03）。

- Terraformの `CHANGELOG.md`（v1.10のbranch、v1.16.3のtag）
- upgrade guide（v1.11.x）
- S3 backendの文書（v1.17.x。文書の版の一覧では、v1.17.xが最新である）
- `import` ブロックの文書（v1.17.x）
- moduleのrefactoringの文書（v1.16.x）
- Terraformのsource（`internal/addrs/move_endpoint.go`）

結果:

- S3 backendのlock:
  - v1.10.0のCHANGELOGに「backend/s3: The s3 backend now supports S3 native state locking.」とある。
    同じ箇所に、DynamoDBの仕組みは今後のminor版で非推奨にする、とある
  - v1.11のupgrade guideに「S3 native state locking is now generally available.」と、DynamoDBの引数を非推奨にした旨がある。
    移す間は、DynamoDBとS3のlockを併用してよい
  - v1.17.xのS3 backendの文書に「DynamoDB-based locking is deprecated and will be removed in a future minor version.」とある。
    `dynamodb_table` は「Deprecated」と記されたまま残る。消す版は書かれていない
- 子moduleの `import` ブロック:
  - v1.16.0（2026-08-26）のCHANGELOGに「import: `import` blocks inside modules are now supported.」とある
  - 1.16より前の版で、子moduleの `import` ブロックがerrorになるか無視されるかは、公式の文書に記載が無い。
    公式でない記事には、1.15.8では警告なしに無視され、新しく作るplanになったという報告がある。
    どちらであっても、1.16より前では子moduleに置かない、と書けば足りる
  - 1.16より前の書き方（rootの `import` ブロックの `to` に子moduleのaddressを書く）は、実装の時に `import` ブロックの文書で確かめる
- dataブロックのmodule間の移動:
  - refactoringの文書は、`moved` ブロックで管理するresourceをdataのresourceへ変えられない、とだけ書く。
    dataブロックを移す時に `moved` ブロックが要るかは、記載が無い。sourceにも、dataのresourceへの言及は無い
  - 引き渡しの例は、利用先の技術検証（v1.17.1）で `plan` が変更なしになったという観察だけである

AWSのproviderについて: 引き渡しの提案は「Terraform と AWS の provider の版ごと」とするが、具体例にproviderの項目は無い。
fileの形は、providerの項目も同じ表に足せるようにする。

#### 提案0へのフィードバック（論点11）

**結果:** 合意（a）

> ok

論点11・12・9をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
推奨のaへの合意である（2026-12-03、chat）。

### 決定（論点11）

`syntax_by_version.md` に載せるのは、次の2項目である。

| 項目 | 推奨する書き方 | 使える版 | それより前の版 | 出典 |
| --- | --- | --- | --- | --- |
| S3 backendのlock | `use_lockfile = true` を書き、`dynamodb_table` を書かない | 1.11以上（1.10で追加、1.11で一般提供） | `dynamodb_table` でlockする | v1.10のCHANGELOG、v1.11のupgrade guide、v1.17.xのS3 backendの文書 |
| 子moduleで、既にあるresourceを取り込む | 取り込むresourceを定義する子moduleの中に `import` ブロックを置く | 1.16.0以上 | rootの `import` ブロックの `to` に、子moduleのresourceのaddressを書く | v1.16.0のCHANGELOG |

- S3 backendのlockの項目には、次も書く
  - DynamoDBの引数は1.11で非推奨になり、1.17.xでも非推奨のまま残る。今後のminor版で消える予定である
  - 移し方: `use_lockfile = true` を足して `dynamodb_table` を消し、`terraform init -reconfigure` を行う。
    bucketとkeyが同じなら、stateは移らない。使わなくなったDynamoDBのtableは、別に消す
- 子moduleの `import` ブロックの項目の「それより前の版」の書き方は、実装の時に `import` ブロックの公式の文書で確かめてから書く
- dataブロックのmodule間の移動は載せない
- 他の項目は、利用先で実際に指摘・訂正が起きた時に、論点12の保ち方で足す。AWSのproviderの項目も同じ表に足せる形にする

選んだ理由: 利用者の原文「lockfileのことも毎回指摘されるから」が求めるのは、利用先で繰り返し指摘される書き方を一か所に置くことである。
upgrade guideの既知の項目まで載せる案は、誰も手間を払っていない項目まで確かめて保つ手間を増やす。
dataブロックの移動は、版で変わる書き方ではなく、公式の文書にも記載が無く、引き渡しでもassistantが足した未合意の例だった。

## 論点12: Terraformの版ごとの書き方を、最新に保つ方法

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存: 中。誰がいつ直すかは、利用者がTerraformの更新をどう扱っているかで変わる。他は小）

### イテレーション0（論点12）: 内容が古くなる時と、それに気づく場面を挙げる

#### 提案0（論点12）

- a. （推奨）次の形で保つ。`task-design/templates/outcome-sections/documentation.md` の「内容を最新に保つ方法」の欄に沿って書く。

  | 欄 | 中身 |
  | --- | --- |
  | 保つべき内容 | 各項目の推奨する書き方と、使える版・非推奨になった版 |
  | 正とする記述の置き場所 | `syntax_by_version.md` の各項目。各項目に、確かめた版（例: 「v1.17.xの文書で確かめた」）と、公式の出典（CHANGELOG、upgrade guide、文書）を書く |
  | 直す人 | 利用先の作業で食い違いに気づいたassistantが、利用者の合意を得て `escalate-plugin-skill-fix` でpluginへ渡す。pluginの作業で直す |
  | 直すきっかけ | 利用先で、`init`・`plan`・`apply` が、載っている書き方に非推奨の警告を出した。利用先でTerraformやproviderの版を上げた（`development_flow/version_upgrade.md` の作業）。標準に無い書き方を、利用者やreviewに指摘されて直した |
  | 古くなったと気づく兆候 | 警告の文と、載っている書き方が食い違う。確かめた版より新しい版で、項目に書いた予定（例: DynamoDBの引数を消す）が起きた |

  fileの冒頭に、この保ち方（確かめた版と出典を書くこと、食い違いに気づいたら引き渡すこと）を書く
- b. aに加えて、Terraformの新しいminor版が出るたびに、全項目をupgrade guideで確かめ直す
- c. 版と出典を書かず、公式の文書へのlinkだけを置く。読む人が、その都度公式の文書で今の推奨を確かめる

##### 推す理由（論点12）

aを推す。古くなったことは、利用先でTerraformを使う時の警告や指摘として表に出る。
その場面で気づいて引き渡せば、使われている書き方から直る。
bは、誰も使っていない項目まで確かめる手間が、版が出るたびに掛かる。新しい版が出たことに気づく仕組みも無い。
cは、読む人が毎回公式の文書を読み直すことになり、一か所にまとめる目的（同じ指摘を毎回受けない）を果たさない。

#### 検討記録（論点12・イテレーション0）

task-designのoutcome section `documentation.md` の「内容を最新に保つ方法」は、文書を誰がいつ直すかを問う。
版ごとの推奨は、Terraformやproviderの更新で変わる（handoff-input.md の4の根拠）。
決める範囲:

- 項目ごとに書く、確かめた版と出典
- 古くなったことに気づく場面（利用先での非推奨の警告等）
- 気づいた時に直す経路（`escalate-plugin-skill-fix`）

残る不足: 既存の基盤の標準（`docs/development_standards/infrastructure/`）が、外の製品の版に依存する内容をどう保っているかの前例。

##### 調査: 外の製品の版に依存する内容の前例

問い: 既存の標準は、外の製品の版に依存する内容を、どう保っているか。
方法: `docs/development_standards/` を、版の番号や「時点」等の語で検索した。
`docs/documentation_standards/stock-and-flow-information.md` と、
`task-design/templates/outcome-sections/documentation.md` の「内容を最新に保つ方法」を読んだ。

結果:

- 外の製品の版の番号を書いた標準は無い。前例は無い
- 近いのは `infrastructure/reference_implementation.md` で、参考実装は読んだ時点の情報で後で変わるため、
  どれをいつ読んだかを設計の記録に書くとする
- `documentation.md` の「内容を最新に保つ方法」は、保つべき内容、正とする記述の置き場所、直す人、直すきっかけ、
  古くなったと気づく兆候を書くとする

前例が無いため、`documentation.md` の欄に沿って、保ち方を新しく決める。

#### 提案0へのフィードバック（論点12）

**結果:** 合意（a）

> ok

論点11・12・9をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
推奨のaへの合意である（2026-12-03、chat）。

### 決定（論点12）

`syntax_by_version.md` の内容は、次の形で保つ。

| 欄 | 中身 |
| --- | --- |
| 保つべき内容 | 各項目の推奨する書き方と、使える版・非推奨になった版 |
| 正とする記述の置き場所 | `syntax_by_version.md` の各項目。各項目に、確かめた版（例: 「v1.17.xの文書で確かめた」）と、公式の出典（CHANGELOG、upgrade guide、文書）を書く |
| 直す人 | 利用先の作業で食い違いに気づいたassistantが、利用者の合意を得て `escalate-plugin-skill-fix` でpluginへ渡す。pluginの作業で直す |
| 直すきっかけ | 利用先で、`init`・`plan`・`apply` が、載っている書き方に非推奨の警告を出した。利用先でTerraformやproviderの版を上げた（`development_flow/version_upgrade.md` の作業）。標準に無い書き方を、利用者やreviewに指摘されて直した |
| 古くなったと気づく兆候 | 警告の文と、載っている書き方が食い違う。確かめた版より新しい版で、項目に書いた予定（例: DynamoDBの引数を消す）が起きた |

fileの冒頭に、この保ち方（確かめた版と出典を書くこと、食い違いに気づいたら引き渡すこと）を書く。

選んだ理由: 古くなったことは、利用先でTerraformを使う時の警告や指摘として表に出る。
その場面で気づいて引き渡せば、使われている書き方から直る。
新しいminor版ごとに全項目を確かめ直す案は、新しい版が出たことに気づく仕組みが無く、手間だけが増える。
linkだけを置く案は、読む人が毎回公式の文書を読み直すことになり、一か所にまとめる目的を果たさない。

## 論点13: 配布versionの上げ方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `maintenance-plugin-context/SKILL.md` の「Plugin version」）

**依存先:** 論点5（見本の配置に新しいskillを作るならMINOR、既存のskillの内容を直すだけならPATCHになる）

### イテレーション0（論点13）: 論点5の決定を、versionの規約に当てる

#### 提案0（論点13）

- a. （仮決め）MINORを上げ、10.1.0 から 10.2.0 にする。
  宣言値4箇所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、
  rootの `.claude-plugin/marketplace.json` の2箇所）と、validatorの `expectedRelease` を一度に変える。
  根拠: `maintenance-plugin-context/SKILL.md` の「Plugin version」は、新しいskillのように利用側の呼び出し方が増えるならMINORとする。
  初期化skill `initialize-repository-for-plugin` は新しいskillである（論点5、論点6）。
  MAJORに当たる変更は無い（検討記録の判断）
- b. PATCHを上げ、10.1.1 にする。初期化skillを、task-designが内部で呼ぶ手順とみなす案である。
  利用者が直接呼んでもよいと決まっており（論点5）、利用側の呼び出し方は増える

#### 検討記録（論点13・イテレーション0）

論点5は、新しいskill（初期化skill）を作ると決まった（2026-12-03）。
`maintenance-plugin-context/SKILL.md` の「Plugin version」は、consumerが新たに呼べるものが増えたかでMINORとPATCHを分ける。
新しいskillはこれに当たる。
残る不足: 他の論点の決定に、MAJORに当たる変更（以前の版のskillが作った成果物を、見出しやpathで読めなくなる変更）が無いかの確認。

##### 判断: MAJORに当たる変更が無いか

`maintenance-plugin-context/SKILL.md` の「Plugin version」は、以前の版のskillが作った成果物を、
今の版のskillやscriptが見出し・labelの名前や置き場所のpathで読めなくなる変更をMAJORとする。
決まった論点と、残る論点の変更を、この線に照らした。

- 雛形の移動と中身（論点3、論点4）: 利用先のcontextのpath（`.agents/skills/tumeda-dev-plugin-context.md`）は変わらない。
  雛形から消す `### version bump` と `### 置き場所の一覧` は、名前で読むskillやscriptが無い
  （`plugins/tumeda-dev/` を検索して確かめた。`create_or_get_pr.sh` が名前で読むのは `### Branch / issue 契約` で、残る）。
  既にある利用先のcontextに、この二つの節があっても、読めなくなるものは無い
- `.agents/skills` を普通のdirectoryにすること（論点2）: このrepositoryの中だけの変更である
- 初期化skillと `AGENTS.md` の見本（論点5〜8、15〜19）: 新しく足すものであり、既にある成果物の読み方を変えない
- task-designが読めない時に止まること（論点9、論点20）と、Terraformの書き方の文書（論点10〜12）:
  skillの手順と文書の追加であり、成果物の見出しやpathを変えない

どれもMAJORに当たらない。新しいskillがあるため、MINORになる。

#### 提案0へのフィードバック（論点13）

**結果:** 合意（a）

> ok

論点20・10・13・14をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点13）

配布versionはMINORを上げ、10.1.0 から 10.2.0 にする。次の5箇所を一度に変える。

- `plugins/tumeda-dev/.codex-plugin/plugin.json` の `version`
- `plugins/tumeda-dev/.claude-plugin/plugin.json` の `version`
- rootの `.claude-plugin/marketplace.json` の `version`
- rootの `.claude-plugin/marketplace.json` の `plugins[]` 内、`name: tumeda-dev` の `version`
- `scripts/verification/validate-plugin.mjs` の `expectedRelease`

選んだ理由: `maintenance-plugin-context/SKILL.md` の「Plugin version」は、新しいskillのように利用側の呼び出し方が増えるならMINORとする。
初期化skill `initialize-repository-for-plugin` は新しいskillであり、利用者が直接呼んでもよい（論点5）。
以前の版のskillが作った成果物を、名前や置き場所で読めなくなる変更は無く、MAJORには当たらない（検討記録の判断）。

## 論点14: issue #29 を、この作業で閉じるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小）

**依存先:** 論点2、論点3（issue #29 の二つの問い「どう分けるか」「分けた後、雛形とこのrepositoryのinstanceをどこから読むか」に、二つの論点の決定が答えるかで決まる）

### イテレーション0（論点14）: issue #29 の問いと事実を、論点2〜4の決定に照らす

#### 提案0（論点14）

- a. （仮決め）閉じる。このPRの本文に `Closes #29` を付ける。
  根拠: issue #29 の二つの問いと、問いの元になった事実に、論点2〜4の決定が答える（検討記録）。
  `escalate-plugin-skill-fix/integrate-plugin-changes.md` の2は、PRのmergeでissueの作業が終わる時だけ `Closes` を付けるとする
- b. 閉じない。PRの本文からissue #29 を参照だけし、issueは開けたままにする

#### 検討記録（論点14・イテレーション0）

論点2（2026-12-03）と論点3（2026-12-03）が決まり、依存先が揃った。

##### 調査: issue #29 の問いと、決まった論点の対応

問い: issue #29 が問うことのすべてに、この作業の決定が答えるか。
方法: `gh issue view 29` で本文を読み、「事実」と「問い」の各項目を、論点2〜4の決定と突き合わせた。

結果:

| issue #29 の項目 | 答える決定 |
| --- | --- |
| 問い: このrepositoryのcontextと、配る雛形を、どう分けるか | 論点2: `.agents/skills` を普通のdirectoryにし、このrepository自身のcontextを普通のfileとして置く |
| 問い: 分けた後、`maintenance-plugin-context` が雛形を読む場所 | 論点3: `maintenance-plugin-context/templates/tumeda-dev-plugin-context.md` |
| 問い: 分けた後、このrepositoryが自身のcontextを読む場所 | 論点2: 利用先と同じ `<git-root>/.agents/skills/tumeda-dev-plugin-context.md` |
| 事実: このrepositoryで `doc-enricher` の置き場所の一覧を保存すると、利用先へ配る雛形に入る | 論点2と論点4: 保存先はこのrepository自身のcontextになる。配る雛形から `### 置き場所の一覧` の節を消す |

すべての項目に答えがある。

##### 調査: 手元でmergeしたPRの `Closes` が、issueを閉じるか

問い: このrepositoryは、PRを記録として作り、mergeは手元で行う（`integrate-plugin-changes.md`）。
その形でも、PRの本文の `Closes` でissueが閉じるか。
方法: `git log --merges` で手元でmergeしたPRを探し、`gh pr view` と `gh issue list --state closed` で、閉じたissueと時刻を見た。

結果: PR #30 は手元でmergeされた（merge commit「Merge pull request #30: steeringの自走力を上げる」）。
PR #30 は issue #2 を閉じる参照を持ち、issue #2 はPRのmergeと同じ時刻（2026-11-22T12:13:16Z）に閉じた。

#### 提案0へのフィードバック（論点14）

**結果:** 合意（a）

> ok

論点20・10・13・14をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点14）

issue #29 は、この作業で閉じる。この作業のPRの本文に `Closes #29` を付ける。

選んだ理由: issue #29 の二つの問い（どう分けるか、分けた後にどこから読むか）と、
問いの元になった事実（このrepositoryで保存した置き場所の一覧が、配る雛形に入る）に、論点2〜4の決定が答える。
`escalate-plugin-skill-fix/integrate-plugin-changes.md` の2は、PRのmergeでissueの作業が終わる時だけ `Closes` を付けるとする。
手元でmergeしたPRでも、`Closes` でissueが閉じる（PR #30 と issue #2 の前例）。

## 論点15: `CLAUDE.md` だけがあるrepositoryで、`AGENTS.md` の見本を置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存: 中。この開発機の利用先には `CLAUDE.md` だけがあるrepositoryが無く、前例が無い。既にある `CLAUDE.md` をどう扱いたいかは、利用者の運用で変わる。他は小）

### イテレーション0（論点15）: `CLAUDE.md` だけがある場合を、置く条件に照らす

#### 提案0（論点15）

##### 何が困るか

Claude Codeは、repositoryのrootの `CLAUDE.md` を作業の決まりとして読む。Codexは `AGENTS.md` を読む。
`CLAUDE.md` だけがあるrepositoryに、初期化skillが `AGENTS.md` を別に置くと、作業の決まりが二つのfileに分かれる。
管理する範囲（論点18）は `AGENTS.md` に置くため、Claude Codeが `AGENTS.md` を読まなければ、範囲の決まりはClaude Codeでは効かない。
Claude Codeが `AGENTS.md` を直接読むかは、確かめられていない（検討記録）。

##### 案

- a. （推奨）`CLAUDE.md` を `AGENTS.md` へ移すことを提案する。
  `CLAUDE.md` の中身を `AGENTS.md` の管理する範囲の外へ移し、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkに置き換える。
  移す前に、移した後の `AGENTS.md` と、管理する範囲へ置き換える節の差分を示す。
  承認されたら移し、以後は `AGENTS.md` があるrepositoryと同じに扱う。断られたら何も置かず、決まりが二つに分かれる理由を伝える
- b. 置かずに知らせるだけにする。`CLAUDE.md` を `AGENTS.md` へ移す手順を伝え、利用者が手で移す
- c. `CLAUDE.md` はそのままにして、`AGENTS.md` を別に置く

##### 推す理由

aを推す。移した後の形は、`AGENTS.md` がある今の4つのrepository（このrepositoryと利用先3つ）と同じになり、
Claude CodeとCodexが同じ決まりを読む。bは、手で移す手間が利用者に残る。cは、決まりが二つのfileに分かれる。

#### 検討記録（論点15・イテレーション0）

論点5で分けた論点である。
利用者の原文は「なかったらそれを配置する」であり、何が無い時かは `AGENTS.md` の有無として書かれている。
Claude Codeを使うrepositoryには、`AGENTS.md` が無く、`CLAUDE.md` だけがあるものがありうる。
その時に見本を置くと、作業の決まりが二つのfileに分かれる。

この開発機の利用先repositoryを調べた。
`AGENTS.md` があるものは、どれもrootの `CLAUDE.md` を `AGENTS.md` へのsymbolic linkにしている。
`CLAUDE.md` だけがあるものは無かった。

決める範囲: `CLAUDE.md` だけがある時に、見本を置くか、置かずに知らせるか。
残る不足: 置かない場合に、利用者へ何を知らせるか（`CLAUDE.md` を `AGENTS.md` へ移す手順を示すか）。

##### 判断: `CLAUDE.md` だけがある時の扱い

###### 判断対象・必須条件・根拠

判断するのは、`CLAUDE.md` だけがあるrepositoryで、初期化skillが何をするかである。
必須条件は、作業の決まりを一つのfileに保つことと、管理する範囲（論点18）の決まりがClaude CodeとCodexの両方で効くこととした。
根拠は、`AGENTS.md` がある4つのrepositoryが、どれも `CLAUDE.md` を `AGENTS.md` へのsymbolic linkにしていることである。
Claude Codeが `AGENTS.md` を直接読むかの確認は、論点16の検討記録に書いた（判定できなかった）。

###### 案の評価

- a: 二つの条件を満たす。代償は、初期化skillが既にある `CLAUDE.md` を動かす手順を持つことである。承認と差分の提示で、利用者が確かめてから動かす
- b: 利用者が手で移せば条件を満たすが、移すまでは満たさない
- c: 決まりが二つに分かれ、条件を満たさない

#### 提案0へのフィードバック（論点15）

**結果:** 合意（a）

> ok

論点15・16・19をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
推奨のaへの合意である（2026-12-03、chat）。

### 決定（論点15）

`CLAUDE.md` だけがあるrepositoryでは、初期化skillは `CLAUDE.md` を `AGENTS.md` へ移すことを提案する。

- `CLAUDE.md` の中身を `AGENTS.md` の管理する範囲の外へ移し、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkに置き換える
- 移す前に、移した後の `AGENTS.md` と、管理する範囲へ置き換える節の差分を示す
- 承認されたら移し、以後は `AGENTS.md` があるrepositoryと同じに扱う
- 断られたら何も置かず、作業の決まりが二つのfileに分かれる理由を伝える

選んだ理由: 移した後の形は、`AGENTS.md` がある今の4つのrepositoryと同じになり、Claude CodeとCodexが同じ決まりを読む。
置かずに知らせるだけの案は、手で移す手間が利用者に残る。別に置く案は、決まりが二つのfileに分かれる。
