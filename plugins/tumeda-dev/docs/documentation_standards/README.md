# ドキュメンテーション標準

docs の書き方・構造化に関する標準を置く場所。

## 収録している標準

- **[core_readers.md](./core_readers.md)** — ドキュメントの読者を「関与の仕方」で捉え、執筆者が深さを測る物差しとして定義する標準（誰に向けて、どの深さで書くか）。
- **[content_density.md](./content_density.md)** — 書いたものが読者を下駄を履いた状態にする濃さに達しているかを扱う標準。薄さの検知方法と、比較でしか見つからない 4 つの崩れを定める。
- **[information_structuring/](./information_structuring/README.md)** — 巨大なナレッジをドメイン単位で、正しさの上に理解容易さを積んで構造化するための標準（何をどこに置くか）。overview の書き方は [information_structuring/writing_overview.md](./information_structuring/writing_overview.md)、モジュールの中身の書き方は [information_structuring/writing_module.md](./information_structuring/writing_module.md)。
- **[case_coverage/](./case_coverage/README.md)** — あるドメインの「起こりうるケース」を漏れなく挙げ、漏れていないと読み手が確かめられる形で書くための標準（網羅の作り方）。information_structuring §5（cases）の深掘り。
- **[expression_notation.md](./expression_notation.md)** — 内容を散文・箇条書き・表・図のどれで書き表すかの標準（記法の使い分け）。
- **[how_to_write_workflow.md](./how_to_write_workflow.md)** — 任意の成果物内にあるworkflow記述を、scopeとsemantic roleの二軸で構造化し、実行関係に合う記法で表すための標準。
- **[business_specification.md](./business_specification.md)** — docs に書くのは実装が変わっても変わらないビジネス仕様であるとして、何を・どの粒度で書くかを定める標準（記載レベル）。
- **[modify_description_policy.md](./modify_description_policy.md)** — すでにある doc を直すときに固有の失敗を扱う標準（議論の経緯や指摘への反論を本文に持ち込まない）。
- **[stock-and-flow-information.md](./stock-and-flow-information.md)** — 情報を寿命（永続・使い捨て・ゴールまで）で分類し、置き場所と書き方を変えるための上位方針。
- **[supplier-consumer-relation.md](./supplier-consumer-relation.md)** — 提供側と使う側の間で、知識と複雑さをどちらへ寄せるかの上位方針（consumer を薄く、supplier を厚く）。
- **[file_naming.md](./file_naming.md)** — ファイル名の規約は命名標準側が正本であることを示すポインタ。
- **[referent_explicitness.md](./referent_explicitness.md)** — 文中の語が指す実体を、読み手がその文だけから復元できるかを扱う標準（指示対象の明示）。
- **[confidentiality.md](./confidentiality.md)** — その記述が公開されたとき読んだ人が何をできるようになるかで、document へ書いてよいかを判定する標準（機密性）。他の標準と判定の向きが逆で、読者が使えるかではなく、書いてはいけないものが入っていないかを見る。
- **[everyday_wording.md](./everyday_wording.md)** — 書いた表現を、読み手が普段使っている意味のまま読んで、書き手の意図どおりに受け取れるかを扱う標準（普段の言葉）。耳馴染みがない表現と、聞き慣れた語にここだけの意味を載せた表現を、箇所ごとに普段の言葉で書き直す。
- **[provisionality_explicitness.md](./provisionality_explicitness.md)** — 今回の範囲に限った判断を書くとき、暫定であること・理由・見直す条件を落とさず、読み手が恒久の方針と取り違えないようにする標準（暫定性の明示）。

## 標準の置き方

- 各標準は **基本 1 ファイル**。
- ただし、1 つの標準を説明するのに複数ファイルが要る場合は **ディレクトリ化してよい**。
- 標準を増やしたら、それが emit 前に当てる観点かを判断する。観点なら `document-review` の観点 list へ足す。判断の問いは「この標準は、書かれた文に当てて、満たすか満たさないかを判定できるか」。何を書くか・どこに置くか・誰に向けて書くかを扱う標準は観点でない。これらは `document-review` の能力境界の外である。
- 観点には向きが 2 つある。読者がその doc で使えるかを見るものと、書いてはいけないものが入っていないかを見るものである。向きが違うと適用範囲が違う。前者は読者向けの doc にだけ当たり、`.design-records/` の作業記録には当たらない。後者は公開範囲へ置かれるものすべてに当たるため、`document-review` へ足すだけでは届かず、作業記録を書く skill 側にも trigger が要る。ただし前者でも、後続の作業が `.design-records/` の作業記録を前提として読み、その記録の書き方で失敗が起きる標準は、作業記録を書く skill 側に trigger を置く。`provisionality_explicitness.md` がこれに当たる。標準を増やすとき、どちらの向きかを判断してから参照側を決める。
  - やってしまいがちな失敗: 「書いてはいけないものが入っていないか」を見る標準を作り、`document-review` の観点 list へ足して完了とする。`document-review` の対象は docs と skill 本体であり、`.design-records/` の作業記録には当たらないため、作業記録へ書く経路が塞がらない。

（README／テーブル記述などの汎用雛形は [`../doc_templates/`](../doc_templates/) にある。この標準群は「構造化の思想・型」を扱い、雛形置き場とは役割が違う。）
