# Design: 引き渡された 7 件の改善を取り込む（締めくくりと再発防止の進め方）

## 元の依頼内容

`escalate-plugin-skill-fix` の引き渡しによる。利用先 repository の一つの作業から引き渡された、締めくくりと再発防止の進め方の改善 7 件（群 1）を plugin に取り込む。7 件の提案・具体例・根拠・合意の範囲は、同じ directory の [`handoff-input.md`](handoff-input.md) が持つ（利用先に固有の情報を抜いた物）。

- 1: 再発防止の案は、件ごとの表から作り、手当ての各部分に効く件を書き、確かめは件ごとに手当てが作る物を書いて示す
- 2: 指示で直せることと構造上の問題を分け、構造上の問題は反省として取り合わない
- 3: 締めくくりで、決まりが既にある訂正は、決まりの文がその場面を問うているかと、その時に読める状態だったかを session の記録で確かめてから分ける
- 4: 締めくくりで、応答欄の訂正が表に一件ずつ載ったかを script で照らす（試し）
- 5: 実装の終わりに、実行の記録の応答を全件並べ、設計の締めくくりと同じく扱う task を tasklist の雛形に置く
- 6: 締めくくりの 3 を、表の全行を並べて再発防止の案の組を振り返る段に置き換える
- 7: 締めくくりの表の行のうち、原因と手当てを利用者と揃えていない行を、原因ごとの子論点にして揃えてから保留メモにする

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 7 件の手当ての中身は、元の作業で利用者と合意済みである。置き場と文面は未合意で、この作業で決める | [`handoff-input.md`](handoff-input.md) の「合意の範囲」と各件の「合意」。`escalate-plugin-skill-fix/SKILL.md` の「中身が元の作業で合意済みでも、plugin のどこに置くか（file、節、索引の並び）と、置き場に合わせた文面は…未合意として扱う」 |
| 1 の 6 番目（hook が件ごとの表を照らす）は、この作業で扱わない。群 2 で扱う | [`handoff-input.md`](handoff-input.md) の「群をまたぐ依存」。群の分け方と順は元の作業で利用者が「OK」と答えて合意した |
| 変えた skill・docs の契約は、`scripts/verification/validate-plugin.mjs` の assertion で検査する | `.agents/skills/tumeda-dev-plugin-context.md` の「テスト方針」 |

---

## TL;DR

利用者に正されたことが、次の作業でまた同じ形で正されないよう、締めくくりと再発防止の進め方を直す。

- 締めくくりで訂正を見直す段を、task-design の新しい内部指示 `prevent-recurring-corrections.md` に移し、設計の終わり（`wrap-up.md` から）と実装の終わり（tasklist の新しい節から）の両方で同じ手順を読む。
- 訂正は、議論の記録の応答から script（`validate-wrap-up-review.mjs`）で全件並べ、応答ごとに表の行にする（試し）。行ごとの原因は、決まりが既にある時に、決まりの文が場面を問うていたかと、その時に読める状態だったかを session の記録で確かめてから分ける。
- 表の全行を並べて再発防止の案の組を振り返り、揃えていない行は子論点にして利用者と揃えてから保留メモや文書にする。
- 再発防止の案は件ごとの表から作り（`route-to-cause-owner.md`）、読める状態だったのに繰り返し外れた等の構造上の問題は反省として取り合わない（`doc-enricher`）。

---

## 完成後の姿

### 作業の流れと担当

利用者の訂正を見直す段は、task-design の新しい内部指示 `skills/task-design/task-design/prevent-recurring-corrections.md` が持つ（名前は `task-design-discussion.md` の論点2。得られる状態、同じ訂正を次の作業で受けないことを名指す）。読む側は二つある（`task-design-discussion.md` の論点1）。

| 読む側 | 読む時 | 渡す議論の記録 | 正とする記録 |
| --- | --- | --- | --- |
| task-design（`wrap-up.md` の「締めくくりの確認」から） | 設計を終えて result を返す直前 | `task-design-discussion.md`、`discussion.md` | `wrap-up-review.md` |
| `tasklist-executor` を起動する側（tasklist の新しい節「実装の終わりの見直し」から） | 動作確認の後、完了後の action の前 | `discussion.md`、`implementation_review.md` | `wrap-up-review.md` |

新しい内部指示が持つ段は、訂正を表にする段、行ごとに原因と扱う先を決める段、行を並べて振り返る段、揃えていない行を子論点にして揃える段の四つである。`wrap-up.md` には、締めくくりの確認をいつ行うか、新しい内部指示で見直すこと、`doc-enricher` の起動、ファインプレー即時記録の原則が残り、その後の段（plan 無しの完了と公開、記録を commit に載せる順、設計の commit、実行を始めてよいかの確かめ）は変わらない。

一か所に置くのは、二つの読む側が同じ手順を読み、見直し方の変更が一か所で済むためである。`wrap-up.md` の他の段は、見直しの段と別の理由で変わる。`wrap-up.md` へ足して二つの場合を書き分ける形と、雛形へ同じ手順を写す形は採らなかった。前者は task-design の締めくくりの文の中に実装の終わりの読み方が混ざり、後者は見直し方を変えるたびに二か所を直すことになる。`doc-enricher` を `wrap-up.md` に残すのは、実装の終わりに設計の終わりと同じ扱いをするのが訂正の見直し（今の 2 と 3）だけだからである。


- `wrap-up-review.md` には、設計の終わりは「設計の終わりの訂正」、実装の終わりは「実装の終わりの訂正」の見出しで、列 `#`・`記録`・`論点`・`応答の見出し`・`訂正の中身`・`原因の種類`・`扱った先` の表を置く（`task-design-discussion.md` の論点11）。`記録`・`論点`・`応答の見出し` の組で行を応答に結び付け、script が一字一句照らす。応答の見出しには論点の番号の無い以前の形もあるため、論点を別の列にした。
- 揃えていない行は、設計の終わりは `task-design-discussion.md`、実装の終わりは `implementation_review.md` に立てる締めくくりの訂正の親の論点の、子論点にして利用者と揃える（論点15）。訂正を受けた論点の中で揃え済みの行と `訂正でない` の行は論点にしない。原因の違う行はまとめない。表を一度に示して受けた「ok」は行ごとの合意ではないためである。子論点の中の訂正は子論点の中で扱い、script で並べ直さない。並べ直すと見直しが終わらない。
- `wrap-up.md` の「締めくくりの確認」は、いつ行うかの段落の後に、`prevent-recurring-corrections.md` を読み `--stage design` で、表を作る → 表を `doc-enricher` へ渡す → 新しい内部指示の残りの三つの段を順に行う、と書く（論点20）。`doc-enricher` の提案を利用者が承認して適用した行は、その文書を「扱った先」に書いて揃え済みとして扱う。`doc-enricher` は提案ごとに利用者の承認を取るためである。番号の見出しは外し、「doc-enricherを提案modeで起動する」と「ファインプレー即時記録の原則」の節を残す。
- 実装の終わりの見直しは、`tasklist-executor` を起動する側が、tasklist の新しい節「実装の終わりの見直し」で行う（論点13）。節は動作確認の節の後、完了後の action の節の前に置き、動作確認の節が無い tasklist にも置く。動作確認の返事にも訂正が入りうるため確認の後に、閉じる保留メモを最後の commit に入れるため commit の前に置く。`tasklist-executor` はこの節の手前で返る。

### 文書以外に作るfileの中身

改善ごとに、置く file と中身を書く。文面は、`task-design-discussion.md` の各論点の決定にある。

- 1（件ごとの表から作る）は、`skills/task-design/facilitate-discussion/route-to-cause-owner.md` の「一般則と具体ケースの順」の後に新しい節として置き、冒頭の読む時の一つ目を、再発防止の案を作るところまで含む形に直す（`task-design-discussion.md` の論点3）。この file は、訂正を扱う論点で具体案を作る前に必ず読まれ、plugin へ渡す案にも利用先の文書へ書く案にも届く。保留メモの手順（案が決まった後に読まれる）と `think-through` の「考え始め」（全文が読まれる時が案を作る時と結び付かない）は採らなかった。節の名前は「再発防止の案を、件ごとの表から作る」とし、件ごとの表（件・起きたこと・原因・要った物）から始めて検討記録に置く、案の各部分に効く件と原因を書く、他の論点の仕組みは原因が同じ時だけ使う、確かめは件ごとに案が作る物を書く、代償や効き目を疑われたら折衷を作らず表に戻る、の五つを書く（論点4）。冒頭の読む時の一つ目は「具体案を作る前に、原因を分類し、再発防止の案を件ごとの表から作る」にする。
- 2（構造上の問題を取り合わない）の本体は、`skills/task-design/doc-enricher/SKILL.md` の手順5 の「読んでいたのに、守れなかった時」の表の後に一か所だけ置く。読めなかった理由が仕組みにある件と、読める状態で繰り返し外れた件を構造上の問題として捨て、機械で止める案は手順2 の「文書以外で直せるもの」として返す。`escalate-plugin-skill-fix` の起動gate の三つ目と、`route-to-cause-owner.md` の原因の表の skill の行から、本体を指す一文ずつを足す（`task-design-discussion.md` の論点5）。導線を張らない形は、再発防止の案を作る時と plugin へ渡すかを決める時に分け方が読まれず、近い文も書き直す形は分け方を三か所に持つため、採らなかった。本体の段の名前は「指示で直せることと、構造上の問題を分ける」とし、構造上の問題を、決まりが読める状態に置かれない仕組みから起きた手間と、読める状態だったのに二度以上外れた手間の二つと定める（論点6）。どちらも導線・失敗例・注意書きを足さずに捨て、機械で止める案は「文書以外で直せるもの」として返す。「二度以上」と決めると、今の表の一度だけ外れた件と分けられる。起動gate の文は、読める状態で繰り返し外れた誤りも文を足す提案にせず、機械で止める案は提案として扱う形にし、`route-to-cause-owner.md` の skill の行は、読める状態で繰り返し外れた時も skill の不足にしないと書く。
- 3（決まりが既にある訂正の分け方）は、`prevent-recurring-corrections.md` に移す二問目に足す（論点7）。今の四つの値と扱いを移して値を `` ` `` で囲み、表の「原因の種類」に書く語とする。値を四つ足す（`構造上の問題`、`一度だけ外れた`、`確かめていない`、`訂正でない`）。決まりが既にある時は、値を選ぶ前に、決まりの文が場面を問うているか、誤りの時に読める状態だったか（実行環境が残す session の記録で、最後に読んだ時とその後の要約の有無を見る）、一度だけか繰り返しか、記録を読めるかを順に当てる。「決まりの抜け」は値にせず、抜けた決まりを書く先を今の四つで決める。値を増やすと、書く先の決め方が二か所になるためである。
- `escalate-plugin-skill-fix/SKILL.md` の起動gate の三つ目の判断の問いの下に、覚えや当時のフィードバックでなく session の記録（その skill を最後に起動した時と、その後の要約の有無）で答える、の子の行を足す（論点8）。
- 4 の照らす script（`task-design-discussion.md` の論点9）:
  - task-design に新しく作る（`skills/task-design/task-design/scripts/validate-wrap-up-review.mjs`。名前は論点17 で、照らす記録と、満たさなければ失敗する検査であることを名指す）。議論の記録の応答を並べ、`wrap-up-review.md` の表と照らし、足りない物があれば終了 code 1 で返す。test も新しく作り、全体 test の一覧（`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」と、root の `README.md` の「変更時の検証と前提」）に足す。
  - 応答欄を並べる処理は、`skills/task-design/facilitate-discussion/scripts/inspect-discussion.mjs` に関数 `listResponses` として足して export し、新しい script が相対 path で読み込む（論点18）。`listResponses` は全ての応答欄を、記録の file、論点、回、応答の見出し、利用者の原文、答え方の行の外の文を持つかの印を付けて返し、`validate-wrap-up-review.mjs` は印の付いた応答だけを表と照らす。`inspect-discussion.test.mjs` に test を足す。
  - 議論の記録の読み方は facilitate-discussion の helper に一つだけ置き、表の形は表の持ち主の task-design だけが持つ。両方を `inspect-discussion.mjs` に置く形は表を変えるたびに別の skill の script を直すことになり、task-design に読み方まで自前で持つ形は読み方を二か所に持つため、採らなかった。skill の間で script を相対 path で読み込む形は、この plugin に初めて入る。
  - 答え方の行の形の定めは、`skills/task-design/facilitate-discussion/round-trip.md` の「答え方を毎回添える」に、添える一文が求める形として書き、`listResponses` は code の comment でこの節を指す（論点10）。定めは、合意の語（「ok」「OK」「全部ok」）、案の記号（「a」「1」等。後ろに「で」「でok」が付いてもよい）、論点の番号と答えの組（「8はb」「8:b」「論点26はok」「他はok」）と、その組み合わせだけとし、言い回しの違い（「全部オッケー」「bでいいよ」）は答え方の行の外の文として並べる（論点19）。並べ漏れると訂正が表から落ちるが、余分に並んだ応答は表の一行で済むためである。
  - script は試しとして入れ、試しであること、理由、見直す条件、見直した後にすることを、`prevent-recurring-corrections.md` の script を走らせる段に書く（論点12）。見直す条件は、取り込んだ後、初めてこの script を使う締めくくりの後に、script で並べられたかと、行の数と手間に見合ったかを利用者と確かめることである。見合えば段落を消し、見合わなければ script を外すか照らす物を減らす。利用先の作業で見直した結果は `escalate-plugin-skill-fix` で plugin へ渡す。次に script を走らせる人が必ず読む段に書き、`design.md` や script の comment には書かない。
  - 「訂正を表にする」段は、script で応答を全件並べ、並んだ応答ごとに一行以上を書き（原因の違う訂正は行を分け、複数の応答を一行にまとめず、訂正でない応答も理由を一行に書く）、原因と扱った先を書いた後にもう一度走らせて、終了 code 0 になるまで締めくくりを済みにしない（論点11）。command は `node <このfileのdirectory>/scripts/validate-wrap-up-review.mjs --directory <設計の記録のdirectory> --stage design|implementation` で、`--stage` が読む記録（設計の終わり: `task-design-discussion.md` と `discussion.md`、実装の終わり: `discussion.md` と `implementation_review.md`）と照らす表を選ぶ。
  - script は、並べた応答の数、表に行の無い応答、決められた値でない原因の種類の行、並べた応答に無い行を出し、足りない物があれば終了 code 1 で終える。原因の種類の値の一覧は script に持ち、`validate-plugin.mjs` で二問目の値と一字一句同じかを照らす。script が文書から値を読む形は、文書の書き方を変えると script が壊れるため採らなかった。
- 5（実装の終わりの見直し）は、`templates/tasklist.md` の「動作確認」と「完了後のaction」の間に新しい節「実装の終わりの見直し」を置く（論点13）。task は plugin の `prevent-recurring-corrections.md` を読んで `--stage implementation` で見直し、表が並んだ応答を覆って script の終了 code が 0 になったことと、揃えていない行を子論点で揃えたことを済みの印にする。並べる応答が無ければ「なし」で済む。訂正を受けた時に三問を当てる今の task は残す。起動する側の task と `tasklist-executor` が返る所を名指す九か所の文（`tasklist-design.md` の四か所、`tasklist-executor/execution-contracts.md`、`tasklist-executor/caller-contract.md` の四か所、`tasklist-executor/SKILL.md`）に、実装の終わりの見直しを足す。`tasklist-design.md` には、節を置く位置と理由、自己レビューgate の項目を足す。引き渡し入力が名指した「Documentation reviewと実装後振り返り」の節は動作確認より前にあり、合意済みの時期と合わないため採らなかった。
- 6（締めくくりの 3 の置き換え）は、`prevent-recurring-corrections.md` の三つ目の段「行を並べて、再発防止の案の組を振り返る」にする（論点14）。全ての行を扱った後に表の全行を並べ、手当ての形で行を分ける、同じ仕組みを使う行の原因を照らす、行ごとに捕まえられたはずの時点を書く、を問い、答えを `wrap-up-review.md` の「案の組の振り返り」に書く。今の「3. task-design skill自身を確認する」は外し、task-design 自身の不足は二問目の `設計processの不足` で扱う。
- 7（揃えていない行を子論点にする）は、`prevent-recurring-corrections.md` の四つ目の段「揃えていない行を、子論点にして揃える」にする（論点15）。子論点は `facilitate-discussion` で揃え、原因と手当ては `route-to-cause-owner.md` の件ごとの表から作り、一往復に示す数は `round-trip.md` の重さで決める。今の `wrap-up.md` の「1から3は、三つとも見直してから、出た提案を一度に示す。…」の段落は外す。
- 変えた契約ごとに、`scripts/verification/validate-plugin.mjs` の assertion を同じ変更で足す・直す。今の assertion のうち、直す文を検査する物: `wrap-up.md` の「1から3は、三つとも見直してから、出た提案を一度に示す。…」、`route-to-cause-owner.md` の「skillに書かれていたが、誤りが起きた時にそのskillを読んでいなかった時は、skillの不足にしない（`escalate-plugin-skill-fix`の起動gate）」。
- 原因の種類の値の一覧が `validate-wrap-up-review.mjs` と `prevent-recurring-corrections.md` の二問目で一字一句同じかを、`validate-plugin.mjs` で照らす。新しい内部指示と移した文（「訂正を表にする」段の見出し、「表の無い締めくくりを完了にしない」に当たる文、判断の問い）を検査する assertion は、検査する file を `prevent-recurring-corrections.md` へ直す。
- 配布 version を `10.4.9` から `10.5.0` にする（論点16）。利用側が呼ぶ command（`validate-wrap-up-review.mjs` の `--directory`・`--stage`）と export する関数（`listResponses`）が増え、`plugin-version.md` の「consumerが新たに呼べるものが増えたか」に当たる。以前の版の成果物を読めなくなる変更は無い。

---

## 要件（Requirements）

### MUST（必達）

- 7 件の手当てを、元の作業で合意した中身のまま plugin に入れる（1 は 1〜5 だけ）。
- 置き場と文面を、この作業の議論で利用者と合意してから入れる。
- 4 の script は試しとして入れ、見直す条件（取り込んだ後、初めて script を使う締めくくりの後に、並べられたかと、行の数と手間に見合ったかを利用者と確かめる）を残す。

### 非目標

- 1 の 6 番目（hook が件ごとの表を照らす）。群 2 で扱う。
- 群 2〜群 5 の提案。それぞれの群の作業で扱う。

### 受け入れ基準

- 7 件（1 は 1〜5）が、`task-design-discussion.md` の論点1〜論点20 の決定の置き場と文面で入っている。
- `validate-wrap-up-review.mjs` と `listResponses` の test が通る。test は少なくとも次を確かめる。
  - 答え方の行の形だけの応答（「ok」「a」「8はb、他はok」等）を並べず、それ以外の文を持つ応答（「全部オッケー」、訂正の文）を並べる。
  - 分けた形の議論の記録と、論点の番号の無い以前の見出しの応答を読める。
  - 表に行の無い応答、決められた値でない原因の種類の行、並べた応答に無い行のどれかがあれば終了 code 1、どれも無ければ 0 で終える。並べる応答が無ければ、表が無くても 0 で終える。
  - `--stage design` と `--stage implementation` が、それぞれ決めた記録を読み、決めた見出しの表を照らす。
- この作業の議論の記録（`task-design-discussion/`）に `validate-wrap-up-review.mjs --stage design` を走らせ、並んだ応答が、この作業で利用者が「ok」の外の文を返した応答（論点9 の「日本語にして」等）と一致する。
- 起点の具体例以外の具体例二つ（うち一つは当てはまらないはずのもの）に、件ごとの表の決まり（`route-to-cause-owner.md`）と、構造上の問題の分け方（`doc-enricher`）を当てた結果を、`skill-update-review.md` と同じ directory の検証の記録に書く。
- `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`、新しい script の test、`node --test scripts/verification/test-cloud-environment-recovery.mjs` が通る。
- 変えた md に `document-review` を通し、編集後の `skill-update-review` の結果を `skill-update-review.md` に残す。
- 配布 version の宣言 4 箇所と `expectedRelease` が `10.5.0` で揃う。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| `listResponses` が答え方の行の形を見分け違え、訂正を並べ落とす | 定めを、添える一文が求める形だけに狭め、言い回しの違いは並べる側に倒す（論点19）。試しの見直しで、並べられたかを利用者と確かめる（論点12） |
| 表の行が増え、締めくくりが重くなる | 訂正でない応答は一行で済ませる。試しの見直しで、行の数と手間に見合ったかを確かめ、見合わなければ script を外すか照らす物を減らす |
| 議論の記録が利用者の返事を引用（`>`）で書いていないと、`listResponses` が原文として読めず、並べ落とす | `facilitate-discussion` の雛形の「受領応答の本文」が、返事を原文のまま引用で書くと定める。この作業の論点9 では、二つの返事のうち一つを地の文に書いていたため、締めくくりで引用の形に直した。試しの見直しで、並べられたかを確かめる |
| 原因の種類の値が、script と文書で食い違う | `validate-plugin.mjs` で一字一句同じかを照らす |
| skill の間の相対 path の読み込みが、directory の移動で壊れる | `validate-wrap-up-review.mjs` の test が `listResponses` を読み込んで走るため、移動すると test が落ちる |
| 締めくくりの往復が増える（子論点で揃える） | 訂正を受けた論点の中で揃えた行は論点にしない。揃えるほど、締めくくりに残る行は減る（引き渡し入力の 7 の受け入れた代償） |

---

## （付録）前提とする既存仕様

- `task-design/wrap-up.md` の「締めくくりの確認」: 応答欄を全件取り出して訂正を抜き出し、一件ずつ `wrap-up-review.md` の表にする（11/29 の作業の決定で足した）。1 `doc-enricher` の提案mode、2 三問の再発防止review、3 task-design skill 自身の確認。1〜3 を見直してから、出た提案を一度に示す（11/22 の作業で steering から移した時の形）。
- `facilitate-discussion/route-to-cause-owner.md`: 認識齟齬・修正要求の原因を、成果物固有・repository知識・skill に分ける。skill の行に「skillに書かれていたが、誤りが起きた時にそのskillを読んでいなかった時は、skillの不足にしない（`escalate-plugin-skill-fix`の起動gate）」。
- `escalate-plugin-skill-fix/SKILL.md` の起動gate: 起動しない場合の三つ目に、既に書かれている決まりを、誤りが起きた時にその skill を読んでいなかったために守れなかった誤り。判断の問いは「誤りが起きた時、その決まりを書いたskillを、その場の文脈で読んでいたか」。
- `doc-enricher/SKILL.md` の手順5: repository の状態を四つに分ける。「読んでいたのに、守れなかった」時は、読み違えの形があれば記述へ足し、読み違えが無ければ捨てる（lint・test で防げるなら「文書以外で直せるもの」）。
- `task-design/templates/tasklist.md` の「Documentation reviewと実装後振り返り」: feedback が生じた時に `implementation_review.md` で一件ずつ三問を当てる task だけを持つ。節は「動作確認」と「完了後のaction」より前にある。
- `tasklist-executor` は、利用者の確認のtaskで確認を頼んで `user_confirmation_required` で返り、確認のtaskが無ければ完了後のactionの手前で `completed` で返る（`tasklist-executor/caller-contract.md` の「利用者の確認と、完了後のaction」）。
- `facilitate-discussion/scripts/inspect-discussion.mjs`: 議論の記録を読む read-only の helper。操作は `resolve`、`read`、`check`、`snapshot`、`compare`、`check-candidate`。応答欄の文を答え方の行の内外で分ける操作は無い。

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `skills/task-design/task-design/prevent-recurring-corrections.md`（新規） | 締めくくりの訂正の見直しを、`wrap-up.md` から移して書いた。訂正を表にする（script、表の列、試しの段落）、行ごとに原因と扱う先を決める（二問目の値と、決まりが既にある時の四つの順）、行を並べて案の組を振り返る、揃えていない行を子論点にする（論点1・2・7・11・12・14・15） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/task-design/task-design/wrap-up.md` | 締めくくりの確認を、新しい内部指示を指す三つの順に置き換え、`doc-enricher` の節の見出しを直した（論点1・20） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/task-design/facilitate-discussion/route-to-cause-owner.md` | 「再発防止の案を、件ごとの表から作る」の節と、原因owner の表の skill の行の除外を足した（論点3・4・6） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/task-design/facilitate-discussion/round-trip.md` | 「答え方を毎回添える」に、答え方の行の形を足した（論点10・19） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `skills/task-design/doc-enricher/SKILL.md` | 手順5 に「指示で直せることと、構造上の問題を分ける」を足した（論点5・6） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` | 起動gate の三つ目の除外に、読める状態で繰り返し外れた誤りと、session の記録で答える問いを足した（論点5・6・8） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/task-design/task-design/templates/tasklist.md`、`skills/task-design/task-design/tasklist-design.md` | 新しい節「実装の終わりの見直し」と、節を置く位置の決まり、自己レビューgate の項目を足した（論点13） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/task-design/tasklist-executor/`（`SKILL.md`、`caller-contract.md`、`execution-contracts.md`） | 起動する側の task と返る所を名指す文に、実装の終わりの見直しを足した（論点13）。`execution-contracts.md` の「状態の正本とsingle writer」の文は論点13 の九か所に入っていなかったが、同じ決定の機械的な適用として足した | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [作業の流れと担当](#作業の流れと担当) |
| `skills/task-design/facilitate-discussion/templates/discussion_entry.md` | 「受領応答の本文」を、利用者の返事を全て原文のまま引用で書く形に直した（締めくくりの確認で利用者が承認。`wrap-up-review.md` の doc-enricher の提案1） | validate-plugin.mjs が「plugin validation passed」を出す。`document-review` を通した | [リスクと対策](#リスクと対策) |
| `scripts/verification/validate-plugin.mjs` | 移した文と足した文を照らす検査を、新しい内部指示と新しい文面に合わせて直した | 「plugin validation passed」。`test-task-design-handoff.mjs`、`inspect-discussion.test.mjs`、`test-cloud-environment-recovery.mjs` も通った | [受け入れ基準](#受け入れ基準) |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

| 対象 | 掲載理由 | 参照するdesign section |
| --- | --- | --- |
| `skills/task-design/facilitate-discussion/scripts/inspect-discussion.mjs` の `listResponses` と、`inspect-discussion.test.mjs` の test | plugin に入って利用者の作業で走る library の動作を変え、test で正しさを確かめる（`task-design-discussion.md` の論点21） | 「文書以外に作るfileの中身」の 4 |
| `skills/task-design/task-design/scripts/validate-wrap-up-review.mjs` と、その test | plugin に入って利用者の作業で走る command を作り、test で正しさを確かめる | 同上 |
| `scripts/verification/validate-plugin.mjs` の、原因の種類の値の一覧を照らす検査と、全体 test の一覧（`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」、root の `README.md` の「変更時の検証と前提」）と、二つの一覧が同じ組かを照らす検査 | 上の script と同じ変更で揃える検査と test の一覧 | 同上 |
| 配布 version の `10.5.0`（宣言 4 箇所と `expectedRelease`） | 上の script を入れた後の配布に揃える | 「文書以外に作るfileの中身」の version |
