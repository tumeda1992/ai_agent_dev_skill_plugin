# 議論記録

## 提案を書く前に読む物

渡したconsumer: task-design

- plugin（tumeda-dev）の `docs/development_standards/development_flow/comparison_with_existing.md`

## 提案を示す前に当てる物

渡したconsumer: task-design

- plugin（tumeda-dev）の `docs/development_standards/development_flow/proposal_self_review.md`

## 論点一覧

- [論点1: 提案1（操作の近道が別の意図で押される場面を数える問い）を足すか、どこに足すか](task-design-discussion-1-5.md)
- [論点2: 提案1 の、画面の設計の skill の方針に足す九つ目の節（操作の近道が別の意図で押される場面を数えて示す）の文面](task-design-discussion-1-5.md)
- [論点3: 提案2（前例を仮決めの根拠にする時、前例の条件が今回も成り立つかを確かめる問い）を足すか、どこに足すか](task-design-discussion-1-5.md)
- [論点4: 提案2 の、思考の標準 `making_and_choosing_options.md` の前例の失敗例を広げる文面](task-design-discussion-1-5.md)
- [論点5: 提案3（操作の印の形を、端末の design の指針の慣習で確かめてから提案する問い）を足すか、どこに足すか](task-design-discussion-1-5.md)
- [論点6: 提案3 の、画面の設計の skill の方針に足す八つ目の節（操作の印の形を端末の design の指針で確かめる）の文面](task-design-discussion-6-10.md)
- [論点7: 提案4（撮影で押すと外へ書き込む操作を、visual-inspector が読む所から辿れるようにする）を足すか、どこに足すか](task-design-discussion-6-10.md)
- [論点8: 提案4 の、context の雛形に足す欄の名前と、雛形と `visual-inspector` の `SKILL.md` に足す文面](task-design-discussion-6-10.md)
- [論点9: 配布 version の上げ方](task-design-discussion-6-10.md)
- [論点10: 提案5（会話の要約をまたいだ往復で、要約の前に開いた file を開いていないと hook が止める）を、この作業で直すか](task-design-discussion-6-10.md)
- [論点11: 提案5 の直し方のうち、hook が「その往復で開いたか」を数える範囲](task-design-discussion-11-15.md)
- [論点12: 提案5 の直し方のうち、hook に止められた時に決まりを読み直す文](task-design-discussion-11-15.md)
- [論点13: 提案4 で、context から `作業の外へ残る書き込み` の欄が得られない時の `visual-inspector` の扱い](task-design-discussion-11-15.md)
- [論点14: 提案4 で、`visual-inspector` の標準ワンショット例（表示名を保存し、再読込で残ることを確かめる例）を、保存を差し替える repository でどう読ませるか](task-design-discussion-11-15.md)
- [論点15: 提案4 の欄を、この repository 自身の context にも足すか](task-design-discussion-11-15.md)
- [論点16: この repository の context に、雛形の task-design の節にある、比べる既にある物の path の欄が無い不備を、この作業で拾うか](task-design-discussion-16-20.md)
- [論点17: この repository の context の、比べる既にある物の path の欄に書く、種類ごとの path](task-design-discussion-16-20.md)
- [論点18: 前の決定を探す script が「、」を含む語を出すと、hook が「探した語」を読み違えて止める不備を、この作業で拾うか](task-design-discussion-16-20.md)
- [論点19: 論点を示す chat の hook が、書く側の手順に無い決まりや書く側と違う読み方で照らし、毎回止める不備を、この作業で拾うか](task-design-discussion-16-20.md)
- [論点20: 論点を示す chat の hook と書く側の手順を、同じ決まりと同じ読み方に揃える直し方](task-design-discussion-16-20.md)
- [論点21: 会話の要約の後に論点を示す前に、標準の file を開き直す工程と、開く file の一覧を、書く側のどこに置くか](task-design-discussion-21-25.md)
- [論点22: hook が示した論点と数える物を、書く側の「示す」に揃える形](task-design-discussion-21-25.md)
- [論点23: hook が案に出る新しい名前と数える物を、書く側の決まりに揃える形と、書く側の決まりにある hook を通すためだけの行の扱い](task-design-discussion-21-25.md)
- [論点24: 前の決定の節の「探した語」を、hook が script の出した形のまま読む形](task-design-discussion-21-25.md)
- [論点25: chat に「比べる基準」の語があるかの照らしを、書く側の決まりに足すか、hook から外すか](task-design-discussion-21-25.md)
- [論点26: 書き手が書く側の手順どおりに書いて止められた時に、書き手がすること](task-design-discussion-26-30.md)
- [論点27: 要約の後に開き直す標準のうち、書く側の工程と hook で開く条件が違う物を揃える形](task-design-discussion-26-30.md)
- [論点28: hook が「最後の要約の後」と数える境目を、書き手の文脈で要約の文の後にある物に揃える形](task-design-discussion-26-30.md)
- [論点29: hook が、Bash の入力にある見出しを、その往復で書き込んだ提示と数えるか](task-design-discussion-26-30.md)
- [論点30: hook を作った元の問題（各場面で要る決まりや資料を当てずに書く）を、hook の代わりに何で直すか](task-design-discussion-26-30.md)
- [論点31: 案がすることの種類ごとの表の行と、各行の問いの文面](task-design-discussion-31-35.md)
- [論点32: 案がすることの種類ごとの表の置き場と名前](task-design-discussion-31-35.md)
- [論点33: 論点を示すまでに当てうる 15 file の失敗例 42 個を、表の行へ振り分ける形](task-design-discussion-31-35.md)
- [論点34: 訂正から再発防止の案を作る手順から、解けていない問題の記録へ案内する所と文面](task-design-discussion-31-35.md)
- [論点35: hook と照らし役が外れた記録を、task-design の側のどこに、どの形で残すか](task-design-discussion-31-35.md)
- [論点36: hook を作った元の問題（要る資料を開かずに書く）の次の版に、何を、どう確かめてから試すか](task-design-discussion-36-40.md)
- [論点37: plan-commits の「既にある commit を書き換えない」を、push した commit に限るか](task-design-discussion-36-40.md)
- [論点38: push と PR を作る場面の型と、push の承認を取る時点を、どこにどう書くか](task-design-discussion-36-40.md)
- [論点39: 実行環境に止められた command の決まりを、禁止と一時止めで分けるか](task-design-discussion-36-40.md)
- [論点40: 会話の要約の後に、起動済みの skill が古い版の本文のまま「背景として示す」扱いになり、手順が守られなくなるのを、どう防ぐか](task-design-discussion-36-40.md)
- [論点41: facilitate-discussion が扱う物・扱わない物と、扱わない物を扱いたくなった時の対処を、どこに、どう書くか](task-design-discussion-41-45.md)
- [論点42: facilitate-discussion が扱う物・扱わない物を書いた file の名前（今は `scope.md`）を、どうするか](task-design-discussion-41-45.md)
- [論点43: 要約の後に起動済みの skill を起動し直させる hook の file の名前](task-design-discussion-41-45.md)
- [論点44: 議論の記録を照らす check が表を書き手に出す形](task-design-discussion-41-45.md)
- [論点45: 訂正から決まりを足す手順を、自己レビューの表の行が指す問いを直す形にする文面](task-design-discussion-41-45.md)
- [論点46: 案を比べる基準の一覧（提案の節「比べる基準」）を、提案と chat から外すか](task-design-discussion-46-50.md)
- [論点47: 既にある同じ種類の物と比べた結果の表を、提案から外すか](task-design-discussion-46-50.md)
- [論点48: design.md の非目標に何を書くか（過去の設計の記録の扱い）](task-design-discussion-46-50.md)
- [論点49: 設計の終わりに並べた利用者の訂正のうち、原因と再発防止の案を利用者と揃えていない行を揃える](task-design-discussion-46-50.md)
- [論点50: 読める状態の決まりを、書き手が自分の場合に当てずに外した訂正を、解けていない問題の記録にどう残すか](task-design-discussion-46-50.md)
- [論点51: 作業を終える前に branch の直しを手元の session で使うやり方を、plugin のどこに書くか](task-design-discussion-51-55.md)
- [論点52: 決めた直しが今の作業の残りの進め方を変える時に、次の論点へ進む前に入れるか](task-design-discussion-51-55.md)
- [論点53: plugin の文書で、コンテキストの圧縮（出来事）と要約（その時に作られる文）を書き分けるか](task-design-discussion-51-55.md)
- [論点54: 締めくくりで訂正を並べる script が、議論の記録の返事の欄の外で受けた訂正を並べない件をどう直すか](task-design-discussion-51-55.md)
- [論点55: 認識合わせや提案を示す chat で、何を決める問いかを、経緯や表より先に書くか](task-design-discussion-51-55.md)
- [論点56: `main` へ取り込む前に、task-design の締めくくりの確認（議論を見直して再発防止を揃える工程）を終えていることを、取り込みの手順に明記するか](task-design-discussion-56-60.md)
