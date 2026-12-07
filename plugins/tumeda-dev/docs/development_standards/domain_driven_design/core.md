# ドメイン駆動設計の基本

ドメイン駆動設計を採用する repository で、code をどう分け、新しい code をどこへ置くかの判断基準。

この標準を当てるのは、repository の context instance（`.agents/skills/tumeda-dev-plugin-context.md`）の `## task-design` にある `### ドメイン駆動設計の採用` が、採用を宣言している repository だけである。宣言が無い repository には当てない。

当てる時は、宣言が指す文書（その repository の module・directory と、下の「層ごとに置くもの・置かないもの」の四つの層の対応）を先に読む。その repository の directory を四つの層へ対応づけてから、この標準を使う。

entity の切り方と名付け方は [entity_modeling/](../entity_modeling/README.md) と [naming/](../naming/README.md) が持つ。

## 採用していると言える状態

次の三つを満たしている時、ドメイン駆動設計を採用していると言える。

### 業務の領域ごとに module に分かれている

code が業務の領域（注文、請求、在庫等）ごとの module に分かれ、module の名前と境界が業務の言葉で決まっている。table ごと、画面ごと、技術の種類ごとの分け方は、これに当たらない。

### 依存の向きがオニオンアーキテクチャになっている

domain 層を中心に置き、その外側に application 層、interface 層、infrastructure を置く。依存は外から内へだけ向く。domain 層は、自分がどこから（HTTP、CLI、job）呼ばれるか、data がどこに（DB、外部 API）あるかを知らない。ヘキサゴナルアーキテクチャも、同じ依存の向きを指す。

別の app の間（画面の app と、それが呼ぶ API の app 等）で、呼び出し方を誰の都合で決めるかは、task-design の完成後の姿の [`caller-contracts.md`](../../../skills/task-design/task-design/templates/outcome-sections/caller-contracts.md) の判断基準が持つ。

### 業務の決まりが object の振る舞いになっている

状態を見て判断する code を、その状態を持つ object の method にする。

架空の例: 注文を取り消せるかを、取消を呼ぶ側が注文の状態を読んで if で判断するのではなく、注文の `cancel` が自分の状態から判断し、取り消せない時は取り消せないことを返す。

### 正統に則っているかを論点にしない

三つの状態は守る。三つの状態から得られる恩恵（下の「何のためか」）を受けられるのに、外すことはしない。

一方、正統なドメイン駆動設計（戦略的設計、戦術的パターンの作法）に則っているか、「軽量DDD」と呼ばれる形かは、設計や review の論点にしない。外れてもよい。戦術的パターン（entity、value object、repository 等）は多くの場合そのまま使うが、それに則っていること自体に恩恵は無い。則っているかの議論は盛り上がりやすく、細部の話で時間が長くなるが、作るものの出来をほとんど変えない。

- やってしまいがちな行動: 正統なパターンから外れていることを見つけ、それ自体を指摘や論点にする
- それをやると何が起きるか: 議論が長くなり、作るものは変わらない
- 正しい判断のための問い: 「この指摘は、三つの状態か『何のためか』のどれを損なうか」。言えないなら、則っているかの議論であり、論点にしない

## 層ごとに置くもの・置かないもの

| 層 | 置くもの | 置かないもの | 依存してよい先 |
| --- | --- | --- | --- |
| domain | 業務の決まり。entity、value object、業務の判断をする method、業務の操作（作る・変える）の入口、repository の interface | HTTP・CLI・job からの呼ばれ方の扱い、DB の具体的な読み書き、外部 API の呼び方 | 同じ層の、他の module が公開しているもの |
| application | 一つの利用の場面を、domain の振る舞いを組み合わせて進める手順。transaction の境界 | 業務の判断 | domain |
| interface | 外からの入口（HTTP の handler、CLI、job の handler）。入力の形を変換し、application か domain を呼び、結果を外の形で返す | 業務の判断 | application、domain |
| infrastructure | DB の読み書き、外部 API の呼び出し。domain にある repository の interface の実装 | 業務の判断 | domain（実装する interface） |

application 層を持たず、interface 層から domain 層を直接呼ぶ repository もある。どの directory がどの層に当たるかは、repository の宣言が指す文書が持つ。

## 新しい code の置き場を決める

新しい code の置き場は、その code 自身が何をするか（自分で決めること、自分で書き換える data）で決める。呼ぶ先が何をするかでは決めない。

1. その code 自身が決めることと、書き換える data を書き出す。呼ぶ先が決めることと書き換える data は、別に書き出す。
2. 同じ責務を持つ既存の実装を探す。あれば、それと同じ層を最初の候補にする。
3. repository の宣言が指す層の対応に当てはめて、directory を決める。

- やってしまいがちな行動: 呼ぶ先の性質（業務の data を書き換える等）を根拠に、呼ぶ側の code を domain 層に置く
- それをやると何が起きるか: 入口や手順だけの code が domain 層に入り、domain 層が外からの呼ばれ方を知る形になる。例えば、計算を待っている記録を引いて既存の計算の処理を呼ぶだけの入口を、呼ぶ先が計算の結果を書き換えることを根拠に、domain 層へ置こうとした。同じ役割の既存の入口は interface 層にあった
- 正しい判断のための問い: 「この code が自分で決めることは何か。それを、呼ぶ先が決めることと分けて書き出したか」

## module の構成は table の定義と同じ重さで扱う

module の追加・分割・名前・境界は、table と column と同じく、設計で合意してから作る。実装中に決めない。

一度作った module は呼ぶ側が増え、後から名前や境界を変えると、呼ぶ側をすべて直すことになる。今の形を前提に作られるものが増えるほど、後で変える費用は上がる（[making_and_choosing_options.md](../../think_standards/making_and_choosing_options.md) の「補助: 「後からでもできる」は、延期の間に作られるものを数えてから使う」と同じ構造）。

module を足す・分ける設計では、task-design の完成後の姿の `code-structure.md`（code の責務の配置）を使い、module の名前・責務・公開する入口を合意する。

## 何のためか

迷った時は、次の二つのどちらに効くかで判断する。

- 業務の決まりを module の振る舞いとして持つと、新しい操作は既存の振る舞いを組み合わせて作れ、決まりを写さずに済む。
- module、table、column、method の名前を業務の言葉で付けると、設計の話を業務の言葉のまま行える。scaffold のような紋切り型（table ごとの作成・更新・削除、汎用的な名前）の構造では、やりたいことと構造がずれ、構造の都合で変更が阻まれる。

## やってしまいがちな失敗

失敗は層で書く。class の種類の名前（service、command）で書くと、domain 層の中に command の object を置く repository で誤読されるためである。

### トランザクションスクリプト

HTTP の handler や CLI に、手順と業務の判断が並ぶ。

当たらない例: 入力の形の変換（JSON の file を読む、引数を値に直す）は interface 層の仕事で、handler や CLI にあってよい。

### 業務の決まりが外へ漏れる

application 層や interface 層の object が、entity の属性を読んで判断し、結果を書き戻す（貧血ドメインモデル）。判断は、その属性を持つ entity の method にする。

### 形だけの module 層

module の directory はあるが、中身は table ごとの作成・更新・削除だけで、業務の決まりは別の場所（handler、application 層）にある。
