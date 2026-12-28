# code の module

code の module（Ruby の module、Python の package のように、code をまとめる名前空間）の境界と入れ子の決め方。module の名前の付け方は [naming/](./naming/README.md) が持つ。

## module は code を業務の概念でまとめる

module は、code を業務の概念ごとにまとめる。module を入れ子にすると、「この概念は、外側の module の概念の一部である」ことを表す。

object の間や DB の行の間の関係（どちらがどちらを持つか、どちらが先に消えるか）は、module の入れ子では表さない。それらは class の関連や table の外部キーが表す。

## code を置く module は、概念が含まれるかで決める

code を既にある module の中へ置くか、新しい module を作るかは、その code が表す概念が、既にある module の概念に含まれるかで決める。新しい module を作ると先に決めた場面でも、作る前に照合する。照合の仕方（範囲を決めるのは名前と入口の説明であり、既に入っている中身の一つではない等）は、[`docs/common_standard/content_placement_policy.md`](../common_standard/content_placement_policy.md) が持つ。

1. 同じ階層と一つ上の module ごとに、まとめている概念を、名前と入口の説明（README、冒頭の説明）から一文で書く。
2. 置く code が表す概念を一文で書き、どの module の概念に含まれるかを見る。
3. 含まれれば、その module の中へ置く。どれにも含まれなければ、新しい module を作る。

- やってしまいがちな行動: 概念でない性質を根拠に、module の内か外かを決める。性質の例は、その code を書き換える呼び出し元の数、data が何を持つか、DB の行がどちらより長く残るか
- それをやると何が起きるか: 同じ概念の code が別々の module に分かれ、読み手はその概念の code を一つの場所で見つけられない。例えば、一人分の計算の module（計算の記録の行、一人分を計算する command、結果を引く finder）の隣に、一人分の計算を後で走らせる依頼の module を新しく作った。根拠は「依頼は計算の結果を持たない」「二か所から書かれる」だった。後から理由を問われた時の答えも、「計算の行は作り直されるが、依頼の行は残る」という DB の行の関係だった。依頼は計算の概念に含まれ、計算の module の中へ移した
- 正しい判断のための問い: 「この根拠は、code が表す概念についてのものか。呼び出し元、持つ data、DB の行の関係についてのものではないか」
