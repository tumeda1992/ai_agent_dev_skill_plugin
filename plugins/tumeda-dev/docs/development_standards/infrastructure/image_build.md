# container image の build の置き場

開発機で container image を build する時に、手元で build するか、repository の CI の build の仕組みで build するかの判断基準。

## 重い build は、repository の CI の build の仕組みへ任せる

重い build が要る時は、repository の CI で build して image の置き場（container の registry）へ push し、使う側はそれを取得する。重い build とは、土台の image が手元に無く、依存（native の拡張を含む library 等）の install を一から行う build である。手元の環境（小さな開発機等）は非力なことが多く、こうした build に時間がかかる。

技術検証のように使い捨ての image でも、同じく CI へ任せる。

一方、手元に土台の image がある小さな作り直しは、手元で行う。CI に任せると、作り直すたびに branch への push と CI の待ち（分単位）が挟まる。例えば、開発機に既にある開発用の image を土台にできた技術検証では、code の置き場と失敗の返し方を直すために三回作り直し、どれも数秒で終わった。

判断の問い: **「この build は、手元に土台の image がある小さな作り直しか。依存の install を一から行う重い build か」**

## 仕組みは各 repository が持つ

CI の service（GitHub Actions、CodeBuild 等。どれでもよい）、image を push する権限、image の置き場は、その repository が持つ。無ければ作る。この標準が持つのは、仕組みをいつ作り、いつ使うかだけである。

仕組みの細部（workflow の手順、権限の書き方）は、[`reference_implementation.md`](./reference_implementation.md) に従い、参考実装の最新に倣う。

## 技術検証で使う時

CI で build するには、捨てる code も remote の branch へ push することになる。push は作業の外へ残る操作であり、push の前に利用者の合意を取る。

検証が終わったら、push した branch と、置き場に入れた image を片付ける。消す範囲の決め方は [`decommissioning.md`](./decommissioning.md) が持つ。

CI の権限が技術検証用の image の置き場へ push できる範囲は、名前で絞る。例えば、技術検証用の置き場を `spike-` で始まる名前にし、push の権限をその名前だけに付ける。名前で絞ると、技術検証の image を push する権限が、本番の置き場へ及ばない。
