# 層と code の置き場

ドメイン駆動設計の採用を宣言した repository だけに当てる。当てる条件と、先に読む文書は [README.md](./README.md) が持つ。

## 層ごとに置くもの・置かないもの

| 層 | 置くもの | 置かないもの | 依存してよい先 |
| --- | --- | --- | --- |
| domain | 業務の決まり。entity、value object、業務の判断をする method、業務の操作（作る・変える）の入口、repository の interface | HTTP・CLI・job からの呼ばれ方の扱い、DB の具体的な読み書き、外部 API の呼び方（依頼を組むこと、応答を読んで値に直すことを含む） | 同じ層の、他の module が公開しているもの |
| application | 一つの利用の場面を、domain の振る舞いを組み合わせて進める手順。transaction の境界 | 業務の判断 | domain |
| interface | 外からの入口（HTTP の handler、CLI、job の handler）。入力の形を変換し、application か domain を呼び、結果を外の形で返す | 業務の判断 | application、domain |
| infrastructure | DB の読み書き、外部 API の呼び出し（依頼を組み、応答を読んで domain の値に直すまで）。domain にある repository の interface の実装 | 業務の判断 | domain（実装する interface、作る値） |

外の service を呼ぶ code（依頼を組む code、応答を読む code）の置き場の詳しい決まりは、[external_services.md](./external_services.md) が持つ。

application 層を持たず、interface 層から domain 層を直接呼ぶ repository もある。どの directory がどの層に当たるかは、repository の宣言が指す文書が持つ。

## 新しい code の置き場を決める

新しい code の置き場は、その code 自身が何をするか（自分で決めること、自分で書き換える data）で決める。呼ぶ先が何をするかでは決めない。

1. その code 自身が決めることと、書き換える data を書き出す。呼ぶ先が決めることと書き換える data は、別に書き出す。
2. 同じ責務を持つ既存の実装を探す。あれば、それと同じ層を最初の候補にする。
3. repository の宣言が指す層の対応に当てはめて、directory を決める。

- やってしまいがちな行動: 呼ぶ先の性質（業務の data を書き換える等）を根拠に、呼ぶ側の code を domain 層に置く
- それをやると何が起きるか: 入口や手順だけの code が domain 層に入り、domain 層が外からの呼ばれ方を知る形になる。例えば、計算を待っている記録を引いて既存の計算の処理を呼ぶだけの入口を、呼ぶ先が計算の結果を書き換えることを根拠に、domain 層へ置こうとした。同じ役割の既存の入口は interface 層にあった
- 正しい判断のための問い: 「この code が自分で決めることは何か。それを、呼ぶ先が決めることと分けて書き出したか」

## やってしまいがちな失敗

失敗は層で書く。class の種類の名前（service、command）で書くと、domain 層の中に command の object を置く repository で誤読されるためである。

### トランザクションスクリプト

HTTP の handler や CLI に、手順と業務の判断が並ぶ。

当たらない例: 入力の形の変換（JSON の file を読む、引数を値に直す）は interface 層の仕事で、handler や CLI にあってよい。

### 業務の決まりが外へ漏れる

application 層や interface 層の object が、domain の object（entity、value object、外の応答から直した値）の属性を読んで判断し、結果を書き戻す（貧血ドメインモデル）。判断は、その属性を持つ object の method にする。

当たらない例: 操作の結果（成功したか）を見て手順を分ける（transaction を戻す、次の段へ進まない）のは、application 層の手順の仕事である。

- やってしまいがちな行動: 判断が読む属性の持ち主が entity でない（外の応答から作った値、計算の途中の値）ことを理由に、「entity の属性」に当たらないと考え、application 層の手順の中で判断する
- それをやると何が起きるか: 業務の決まりが手順の中に埋まり、同じ判断が要る別の手順へ写すことになる。例えば、AI に調べさせた人物の生年月日が揃わない時に、その人の出来事を調べずに調査を失敗で終える決まりを、application 層の command の中に条件分岐で書いた。生年月日を持つのは AI の出力から作った値で、entity ではなかった
- 正しい判断のための問い: 「この判断が読む属性を持つ object は何か。entity でなくても、その object の method にできないか」

### 形だけの module 層

module の directory はあるが、中身は table ごとの作成・更新・削除だけで、業務の決まりは別の場所（handler、application 層）にある。
