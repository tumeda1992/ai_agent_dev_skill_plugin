# 外の service を呼ぶ code

ドメイン駆動設計の採用を宣言した repository だけに当てる。当てる条件と、先に読む文書は [README.md](./README.md) が持つ。

層の名前と、層ごとに置くもの・置かないものは、[layers.md](./layers.md) の「層ごとに置くもの・置かないもの」に従う。

## 外の service への依頼と応答の読み取りが、domain 層・application 層に入る

外の service（外部 API、AI、外の process）を呼ぶ時の依頼を組む code と、受けた応答を読んで domain の値に直す code が、domain 層や application 層にある。
依頼と応答の項目の名前・形・誤りの印は外の service が決めたもので、変わる理由は外の service の側にある。
domain 層が持つのは、直した後の値と、その値への業務の判断である。

- やってしまいがちな行動: 応答の中身が業務の値（日付、金額、出来事等）であることや、依頼の文が業務の決まりを写していることを理由に、依頼を組む code や応答を読む code を業務の決まりと考え、domain 層に置く。または、応答を受けた application 層の手順の中で読む
- それをやると何が起きるか: domain 層が外の service の依頼と応答の形を知り、外の service の形が変わるたびに domain を直す。domain の test に、外の応答の形の data が要る。例えば、AI に人物の人生の出来事を調べさせる機能で、AI への依頼文と、AI の出力（決まった形の JSON、表の形の文）を読む code を、出来事の評価の決まりを写した物だからと domain 層に置き、別の箇所では出力を application 層の command の中で読んだ。外の記事を取得した応答（題、版、脚注の書き方）を読む code も、domain 層の値に置いた
- 正しい判断のための問い: 「この code が組む・読む項目の名前と形は、誰が決めたか。呼ぶ外の service が決めたなら、その code は infrastructure に置く」

当たらない例:

- 外から呼ばれた入口が受けた入力（webhook の body、upload された file）を値に直すのは、interface 層の仕事である（[layers.md の「トランザクションスクリプト」](./layers.md#トランザクションスクリプト)の当たらない例と同じ）。
- domain の値が、外の文（記事の本文等）を中を読まずに持ち、次の外への依頼にそのまま渡すのは当たらない。
