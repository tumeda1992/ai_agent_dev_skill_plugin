# 締めくくりの確認

## 利用者の訂正と、扱った先

`task-design-discussion.md` の応答欄を全件読み、利用者が assistant の前提・案・進め方を正した訂正を抜き出した。

| 論点・応答 | 訂正の内容 | 根本原因（共有されていなかった前提） | 扱った先 |
| --- | --- | --- | --- |
| 論点2・提案0へのフィードバック | 案 a（skill の実体を群の下へ移す）を、利用者は「symlink の並びを足す」形と読んだ。案の書き方が、置き方の形を一つに決めていなかった | 置き方の案を文だけで示し、今の形と案の形を tree で並べなかった。読み手は自分の知っている形（移植元の symlink の並び）で読む | 次の回で、今の形・a・d を tree で並べて解消した。進め方の誤りとして、締めくくりの再発防止の見直しで扱う（下） |
| 論点2・提案1へのフィードバック | 「skills 直下にないと動かないのは知っている。だから移植元では直下に symlink を張っている」。assistant は、利用者が知っている前提を理由に symlink の並び（b）を退けかけた。良し悪しは動くかで決める | b を退ける本当の理由（Codex が install の写しで symlink を捨てる）を、実機で確かめる前に、文書から推して判断した | 実機で確かめ、結果を `skill_placement.md` の「host は skill をどう見つけるか」の表と「plugin の skill」に書いた。利用先の作業者は表を読めば同じ判断ができる |
| 論点3・提案0へのフィードバック | 「似てるカテゴリを集めたいんじゃなくて、依存関係があるやつをセットにしてモジュールみたいにしたい」。ゼロベースで見直すよう求めた。assistant は役目の似た skill で群を組み、依存を相対 link だけで数えて「他の skill は docs だけを参照」と誤って述べた | 群を作る目的（依存の組を module として読む）が、plugin の文書に無かった | `skill_placement.md` の「群は依存の組にする」に、二つの失敗（似た役目で集める、依存を相対 link だけで数える）と判断の問いを書いた |

## 再発防止の見直し

### 三問の見直し

- 論点2の一つ目の訂正: 共有されていなかったのは、読み手が案の文をどの形として読むかである。code を読めば分かる知識ではなく、設計の進め方の不足である。案の形を tree で並べる決まりは、facilitate-discussion の `iteration.md` と `templates/proposal-sections/README.md` に既にあり、読んでいたのに守れなかった。守れなかった分かれ目は、compact の書き方のままにするかを決める `compact-options.md` の最終段落である。doc-enricher の提案1として、ここに失敗例を足した（利用者が採用）
- 論点2の二つ目の訂正: 共有されていなかったのは、Codex が install の写しで symlink を捨てることである。code を読んでも分からない host の性質なので、`skill_placement.md` の host ごとの読み方に書いた
- 論点3の訂正: 共有されていなかったのは、群を作る目的（依存の組を module として読む）である。`skill_placement.md` の「群は依存の組にする」に書いた。締めくくりの文書レビューで、論点3で決めたもう一つの理由（契約を変える時に一緒に直す組）が標準に無く、この plugin 自身の群分けが標準と食い違って読めると分かったため、書き足した

### doc-enricher（提案 mode）の結果

| 候補 | 扱い |
| --- | --- |
| 提案1: `facilitate-discussion/templates/proposal-sections/compact-options.md` の最終段落の後に、置き方が違う案を一文で書けても nested list に収まると考えない、という失敗例を足す | 利用者が「採る」と答え、足した。検査 script に、足した文の assertion を足した |
| 検査 script に、相対 link を文字列のまま求める assertion が 8 件残っていた。3 件は、本文の長い link の一部として一致し、正しい link を検査せずに通っていた | 8 件とも、置き場から link を計算する形に直した（この作業の変更に含める） |
| `skills/README.md` で initialize-repository-for-plugin が二つの節に載っていた | 直した（文書レビューの指摘と同じ） |
| `.agents/skills/tumeda-dev-plugin-context.md` の skill 本体の path が、群を入れる前の形だった | 直した |
| 群を足す時に manifest も直すことへの導線 | 捨てた。root `README.md` の運用契約、`skills/README.md`、`skill_placement.md` に書いてあり、直し忘れは検査 script が落とす |
| sandbox が `plugins/tumeda-dev/skills/` への Bash の書き込みを止めること | 捨てた。この環境に固有で、repository を使う全員に当たる性質ではない |
| 論点2の一つ目の訂正を `think_standards/` へ置く案 | 捨てた。提案の表示の形は facilitate-discussion の提案の雛形の持ち分である |

### 文書レビューの結果

`skill_placement.md` の基準の不足（上の論点3）、群を組み直した時に壊れる path、Claude Code の repository の skill の確かめ方、個人用・保管用の群の置き場所、出典の書き分け（実機と source・test）、`skills/README.md` の重複と群の定義、root `README.md` の「依存の無い skill は直下」の誤りを指摘された。すべて直した。

### task-design skill 自身の確認

変更は要らない。今回の訂正は、提案の表示（facilitate-discussion の持ち分）と、skill の置き方の知識（今回の標準）に属し、task-design の流れ（論点の立て方、変更の実行区分、締めくくり）は働いた。
