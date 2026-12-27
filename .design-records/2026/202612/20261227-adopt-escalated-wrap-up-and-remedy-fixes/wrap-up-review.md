# 締めくくりの確認の記録

task-design の締めくくり（plugin 10.4.9 の `wrap-up.md` の「締めくくりの確認」）の記録である。この作業で入れる `prevent-recurring-corrections.md` と `validate-wrap-up-review.mjs` は、まだ配布されていないため、10.4.9 の手順で行った。表は、tasklist の Phase 2 でこの作業の記録に script を走らせる時に照らせるよう、script の列で書いた。

## 設計の終わりの訂正

議論の記録（`task-design-discussion/` の論点1〜論点21）の応答欄を全件取り出した（21件。`discussion.md` は無い）。答え方の行の外の文を持つ応答は、論点9 の一件だけである。他の20件は「ok」か「OK」だけである。

論点9 の応答欄は、二つの返事のうち「日本語にして」を、雛形（`facilitate-discussion/templates/discussion_entry.md` の「受領応答の本文」）の引用でなく地の文に書いていた。この確認で、言葉を変えずに引用の形に直した。

| # | 記録 | 論点 | 応答の見出し | 訂正の中身 | 原因の種類 | 扱った先 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | task-design-discussion-6-10.md | 9 | 提案0へのフィードバック（論点9） | 提案を英語で示し、日本語で示し直すよう正された（「日本語にして」） | 構造上の問題 | 扱わない。会話を日本語で書く決まりは、`AGENTS.md` と各 skill にあり、読める状態だったのに、作業をまたいで繰り返し外れた。`doc-enricher` の手順5 の「指示で直せることと、構造上の問題を分ける」の例と同じ件であり、決まりを足さずに捨てる（利用先の作業の保留メモ 023 の手当て） |

## 利用者に正されていないが、作業の中で見つけたこと

| # | 見つけたこと | 見つけた時 | 扱った先 |
| --- | --- | --- | --- |
| A | 論点9 の利用者の返事の一つを、雛形の引用でなく地の文に書いていた。新しい script は引用だけを原文として読むため、この形のままでは並べ落とす | 締めくくりで応答欄を全件取り出した時 | 記録を引用の形に直した。`design.md` のリスクに足した。雛形の文を直した（下の `doc-enricher` の提案1。利用者が承認し、適用した） |
| B | 設計時の `skill-update-review` の記録の「この結果を見直す時」に書いた条件（`tasklist-executor` の内部指示を変えると決まった時に設計時の review を行う）を、論点13 の決定の時に行わなかった | 編集後の `skill-update-review` の時 | 編集後の review で `tasklist-executor` を読み、候補が無いことを確かめた（`skill-update-review.md`）。後の決定で対象が変わった時に review の条件を確かめ直す手当ては、利用先の作業の保留メモ 027 が別の群で扱う |
| C | 全体 test の一覧が、root の `README.md` の「変更時の検証と前提」と、context の「全体 test command」の二か所にある。設計では context だけを変更対象にしていた | tasklist を作る時 | `design.md` と tasklist の Phase 2 に `README.md` を足した。二か所の食い違いを止める検査を、tasklist の Phase 2 に足した（下の「文書以外で直せるもの」。利用者が承認した） |

## doc-enricher の結果（提案mode）

提案2件と、文書以外で直せるもの1件。

### 提案1: 追加 — `plugins/tumeda-dev/skills/task-design/facilitate-discussion/templates/discussion_entry.md` の「受領応答の本文」

| 欄 | 内容 |
| --- | --- |
| 払った手間 | 誤った。論点9 で、英語で示した chat への返事「日本語にして」を、示し直した後の返事「OK」だけを引用にし、前の返事を地の文に書いた。締めくくりで応答欄を取り出した時に見つけた |
| 次の作業者も払う理由 | 雛形は「必要な範囲で原文のまま示す」とだけ書き、同じ回に返事が二つ以上ある時（示し直す前の返事を含む）にどれを引用にするかを問うていない。新しい script（`validate-wrap-up-review.mjs`）は引用だけを利用者の原文として読むため、地の文に書いた返事の訂正は表から落ちる |
| 書いてあれば済んだこと | 利用者の返事は、同じ回に二つ以上あれば、示し直す前の返事も含めて全てを原文のまま引用で書く。締めくくりの script は引用だけを利用者の原文として読むためである。review 等の長い文は、必要な範囲を引用でよい |
| 当てはまる範囲 | `facilitate-discussion` が書く議論の記録の全体（`task-design-discussion.md`、`discussion.md`、`implementation_review.md`）。三つとも同じ雛形の「受領応答の本文」で応答を書き（`iteration.md` の「既存提示への応答を扱う」）、script が `--stage` で読む |
| repositoryの今の状態 | 書かれていない（場面を問う文が無い）。読んで確かめたfile: `facilitate-discussion/templates/discussion_entry.md`、`facilitate-discussion/iteration.md` |
| 本体の置き場所 | `templates/discussion_entry.md` の「受領応答の本文」。応答欄に書く形を定める所で、`iteration.md` が応答を書く時に全文を読ませる。選ばなかった置き場所: `round-trip.md` の「答え方の行の形」— 示し方の決まりで、記録の書き方を持たない |
| 導線 | 不要（応答を書く時に読む所が本体の置き場所） |

#### 足す・直す文面

直す前:

```markdown
> {user feedback、review等を必要な範囲で原文のまま示す}
```

直した後:

```markdown
> {利用者の返事を原文のまま全て示す。同じ回に返事が二つ以上あれば（示し直す前の返事を含む）、どれも引用で書く。締めくくりのscript（`validate-wrap-up-review.mjs`）は、引用だけを利用者の原文として読む。review等の長い文は必要な範囲でよい}
```

あわせて、`scripts/verification/validate-plugin.mjs` に、直した後の文の検査を足す。

### 提案2: 追加 — tasklist の Phase 2 の `validate-wrap-up-review.mjs` の import の comment

| 欄 | 内容 |
| --- | --- |
| 払った手間 | 決めた。論点9 で、議論の記録の読み方を `facilitate-discussion` の helper に一つだけ置き、表の形を表の持ち主の task-design が持つと決めた。script は別の skill の helper を相対 path で読み込む（この plugin で初めての形） |
| 次の作業者も払う理由 | 理由は `design.md` にだけあり、script を読んでも、なぜ別の skill の helper を読み込むかが分からない。読み方を変える人や directory を移す人が、読み方を script に写すか、読み込みを外すかを、もう一度議論する |
| 書いてあれば済んだこと | 議論の記録の読み方は `facilitate-discussion` の helper（`listResponses`）に一つだけ置き、この script は表の形と照らし方だけを持つ。読み方を写すと二か所に持つことになる。directory を移すと、この相対 path の読み込みが壊れ、test が落ちる |
| 当てはまる範囲 | 一箇所（script の import） |
| repositoryの今の状態 | 書かれていない（script はまだ無い） |
| 本体の置き場所 | `validate-wrap-up-review.mjs` の import の上の comment。tasklist の Phase 2 の「引数を読み、記録の応答を並べる処理を書く」に、この comment を書く項目を足す |
| 導線 | 不要 |

#### 足す・直す文面（tasklist に足す一項）

```markdown
- import の上の comment に、議論の記録の読み方を `facilitate-discussion` の helper に一つだけ置き、この script は表の形と照らし方だけを持つことと、directory を移すとこの読み込みが壊れて test が落ちることを書く。
```

### 捨てた候補

- 論点9 で英語の提案を示した（表の一行目） — 5: 構造上の問題（読める状態で繰り返し外れた）。決まりを足さずに捨てる
- 論点13 の時に設計時の `skill-update-review` を行わなかった（B） — 2: 今回の作業の記録に自分で書いた条件で、`task-design` の手順は論点13 の決定にこの時点の review を求めていない。後の決定で対象が変わった時の手当ては、利用先の作業の保留メモ 027 が扱う

### 文書以外で直せるもの

- 全体 test の一覧が二か所にあり、設計で片方だけを変更対象にした（C） — `scripts/verification/validate-plugin.mjs` に、root の `README.md` の「変更時の検証と前提」に並ぶ command と、`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」の command が同じ組かを照らす検査を足す。今は四つで揃っており、検査は通る。tasklist の Phase 2 で新しい test を片方だけに足すと止まる。今は、`README.md` が cloud の test の command を持つかだけを見ている（`validate-plugin.mjs` の `requireText("README.md", "node --test scripts/verification/test-cloud-environment-recovery.mjs")`）

## 再発防止の review（10.4.9 の `wrap-up.md` の 2）

- 表の一行目（論点9）: 根本原因は、会話を日本語で書く決まりが読める状態でも外れること。知識の種類は、指示で直せない構造上の問題。どこにも書かない（上の表）。
- 論点1〜論点21 のうち、論点9 の他は「ok」か「OK」だけで合意し、認識齟齬は無かった。

## task-design skill 自身の確認（10.4.9 の `wrap-up.md` の 3）

この作業の議論から、task-design skill 自身の変更は要らない。B（後の決定で対象が変わった時の review）は、利用先の作業の保留メモ 027 が別の群で扱う。

## 利用者の判断

提案1、提案2、文書以外で直せるものの三つを示し、利用者は次のように返した（2026-12-27、chat）。

> ok

- 提案1: 雛形の文と、その検査を `validate-plugin.mjs` に入れた。
- 提案2: tasklist の Phase 2 の「引数を読み、記録の応答を並べる処理を書く」に、comment の項目を足した。
- 文書以外で直せるもの: tasklist の Phase 2 に、二つの一覧を照らす検査の task を足した。
