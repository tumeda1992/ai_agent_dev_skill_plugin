# Design: 引き渡された 2 件の改善を取り込む（外部の状態を取得し直してから告げる、挙げられた場面を使い道の全てと読まない）

## 元の依頼内容

利用先 repository の二つの作業で、利用者が assistant の誤りを正し、plugin への改善として控えた保留メモ 2 件。どちらも元の作業の完了で保留の再開条件が成り立ち、引き渡された。2 件の提案・具体例・根拠・合意の範囲は [引き渡し入力](./handoff-input.md) にある。

二件の引き渡し方への利用者の原文（chat、この作業を始める直前）。assistant が「二件を、それぞれ別の新しい作業として始める。始めるなら、どちらを先にするかも書いて」と問うたのに対して:

> どっちも1回で投げて良いんじゃ無い？

作業の置き場への利用者の原文（chat）。assistant が「plugin repository の元の checkout は別の session の作業が使っているため、`origin/main` から worktree を作り、そこで二件をまとめた task-design を始める」案を推したのに対して:

> OK

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 2 件を一つの設計の記録・一つの branch・一つの PR で取り込む | 上の「元の依頼内容」の利用者の「どっちも1回で投げて良いんじゃ無い？」 |
| 論点は改善ごとに立て、commit も改善ごとに分ける | 論点: `skills/task-design/facilitate-discussion/SKILL.md` の「一つのleaf論点を一つのdecisionに限定する」。commit: `skills/git/plan-commits/SKILL.md` の「意味で分ける」 |
| 作業は plugin repository の worktree で行い、元の checkout には触れない | 上の「元の依頼内容」の、worktree の案への利用者の「OK」 |
| 取り込みは、plugin repository で直し、PR を記録として作り、手元で `main` へ取り込み、利用者の環境の plugin を更新するまでを指す | `skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md` |
| 2 件とも、採否・置き場・文面は未合意で、利用者と決める | [引き渡し入力](./handoff-input.md) の「合意の範囲」。`skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」（原文で確かめられない中身・置き場は未合意として扱う） |
| 置き場は、知識が当てはまる範囲と、置き場の名前・入口の説明が約束する範囲を照らして決める | `docs/README.md` の「群の置き方」。`docs/development_standards/naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」 |
| think_standards へ足す時は、場面から引けること、各場面の主軸を一つに保つこと、失敗起点の知識を残すことを守る | `docs/think_standards/evolution_policy.md` |

path は `plugins/tumeda-dev/` からの相対である（`scripts/` で始まるものを除く）。

## TL;DR

利用先の二つの作業で、assistant は二つの誤りをした。一つは、取得し直していない手元の状態から、利用者が既に merge した PR を未 merge と言い切り、関係の無い返事にも添え続けた。もう一つは、画面の設計で、利用者の「その使い方はある」という答えを「それにしか使わない」と読み、他の使い方をできなくする案を推した。前者は、PR を作って merge を利用者へ任せる二つの手順（tasklist の完了後の操作、plan の無い作業の公開）の PR を作る所に、PR の状態を告げる前に毎回取り直し、関係の無い返事に PR の状態や merge を促す言葉を添えない、という一文を置く。後者は、同じ形の誤りが画面の外（依頼に添えられた例を対象の全てと読んだ件）にもあったため、思考の標準の「ユーザーから指摘・提案を受領したとき」に、利用者が挙げたものをそれしか無いと読まない補助を足し、画面の設計の skill の段2・段3 から指す。あわせて、この作業の中で利用者に正された誤りの再発防止として、改善を引き渡す skill に範囲と置き場の決め方を指す段落を、思考の標準の索引に操作の決まりを思考の標準へ寄せる読み違えの形を足す。まとめて一つの release（10.4.9）にする。

---

締めくくりで、議論の中で文書に足す文面を四度続けて正されたことから、文面を示す前に `document-review` の観点を当てる決まりが無いと分かり、この作業で拾った（論点9）。

## 完成後の姿

### 文書以外に作るfileの中身（1・2 の skill の文、検査、版）

**対象と読者:**

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `skills/task-design/task-design/templates/tasklist.md`（完了後の操作の「current branchをpushしてPRを作成する」） | tasklist の完了後に PR を作る assistant | PR を作った後に、その PR の状態（merge されたか等）に触れる時、手元の ref で判断せず、取り直してから告げる。merge の時期は利用者が決めると分かり、関係の無い返事に PR の状態や merge を促す言葉を添えない |
| `skills/task-design/task-design/wrap-up.md`（公開の段） | plan の無い作業を公開して PR を作る assistant | 同上 |
| `docs/think_standards/README.md`（「扱うことと扱わないこと」） | 思考の標準へ記述を足すかを判断する assistant | 操作の決まりから判断らしい一文を切り出した時、その一文が操作を離れても考え方を変えるかを確かめ、操作の理由としてしか読めなければ、操作の担当へ置く |
| `skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md`（「引き渡す内容」） | plugin への改善を保留メモに控える assistant、引き渡された改善を受け取って設計する assistant | 改善が当てはまる範囲を確かめた実例の段から測り、別の実例を名指しして確かめた時だけ広げる。置き場を、約束する範囲が一致する所にし、よく読まれる所を読まれるという理由で選ばない |
| `docs/think_standards/receiving_feedback.md`（補助を一つ足す） | 利用者の答えや依頼から、扱う範囲を読み取る assistant | 利用者が挙げたもの（答え、例）を、それしか無いと読まない。挙げられていないものを切り捨てる案になる時は、推さずに、切り捨ててよいかを利用者に問う |
| `skills/task-design/application-ui-design-screens/SKILL.md`（段2・段3） | 画面を設計する assistant | 操作が何をするかを、段1 で挙げられた使い方だけに合わせて決めず、挙げられなかった使い方をできなくする時は、できなくしてよいかを利用者に問う |
| `skills/task-design/facilitate-discussion/iteration.md`（示す直前の確かめ） | 議論で提案を示す assistant | 文書・skill に入る文面を示す前に、その文面へ `document-review` の観点を当て、利用者に文面の見直しを代わりにさせない |
| `scripts/verification/validate-plugin.mjs` | plugin の保守者 | 足した文が消えた時に、検査で気づける |
| 版の宣言 4 箇所と、検査の期待値 `expectedRelease` | 利用者の環境で plugin を更新する人 | 変更が新しい版として配布される |

**完成後の内容と構造:**

- 1: 二つの手順の、PR を作る所に一文ずつ足す。文には、取り直してから告げることに加え、merge の時期は利用者が決めること、関係の無い返事に PR の状態や merge を促す言葉を添えないことを入れる（論点3）。利用者の原文は、取り直さなかったことと、何度も添えたことの両方を正していた。取り直すことだけでは、PR が本当に未 merge の時に添え続けることが止まらない。`templates/tasklist.md` では「current branchをpushしてPRを作成する」の下の項目に一つ足し、`wrap-up.md` では「この段はPRの作成で終わり、PRのmergeは行わない。」の直後に足す。足す文は次のとおり（論点2）。

    > このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。前に見た状態を、今の状態として告げない。mergeの時期は利用者が決めるため、関係の無い返事に、PRの状態やmergeを促す言葉を添えない。

  - 文は、取り直す仕組み（手元の ref に merge が現れない）とやり方（`gh pr view`）を書かない。誤りの元は、やり方を知らなかったことではなく、告げる時に取り直さなかったことである
  - 条件「mergeを利用者に任せた時は」を付けるのは、plugin repository の作業で、公開の後に assistant が手元で取り込むためである
  - PR を作る所に置くのは、誤りの元になった「merge は利用者が行う」という知識が、PR を作った時に手に入るためである。その時に読む所に置けば、その知識と一緒に「後で触れる時は取り直す」が入る
  - tasklist の設計の決まり（`tasklist-design.md` の「実装後feedbackと公開action」）にだけ置くと一か所で済むが、tasklist を設計する時に読まれ、PR を作る時には読まれない
  - 思考の標準や `AGENTS.md` の見本のように、どの会話でも読まれる所には置かない。外の状態を取りに行くことは操作であり、思考の標準の範囲（考え方・判断の仕方）に入らない。また、確かめた実例は PR の merge の一件だけで、どの会話でも起きる振る舞いとして確かめていない。毎 session 読まれる所は、確かめていない範囲の決まりで太らせない
  - 限界: PR を作った後の会話では、PR を作った時に読んだことに頼る
- 改善の範囲と置き場の決め方（論点8）: `escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」の、置き場を未合意として扱う段落の直後に、次の段落と失敗例を足す。文は `task-design-discussion.md` の論点8・提案0 の a のとおり
  - 段落: 提案が当てはまる範囲と置き場の候補は、`doc-enricher` の「4. 当てはまる範囲を測る」と「6. 置き場所を決める」の測り方で決める。範囲の段は plugin の中で数える（手順の一か所 → 一つの skill → skill や docs の群 → plugin 全体）。確かめた具体例の段から始め、広げるのは、別の実例を名指しして確かめた時だけにする。置き場は、約束する範囲がその範囲と一致する所にする。保留メモに控える時も、引き渡された提案を受け取って設計する時も、同じ測り方で決める
  - 失敗例: 一件の具体例から決まりを見込みで広げ、どの会話でも読まれる所を、読まれるという理由で置き場に推す。例は、この作業の論点1 の提案0・提案1 と、利用者の二つの訂正の原文
  - 正しい判断のための問い: 「この範囲で成り立つと確かめた、今回とは別の実例を名指せるか。この置き場を選ぶ理由は、範囲が一致することか、よく読まれることか」
  - ここに置くのは、範囲と置き場が決まる二つの時点（保留メモに控える時、引き渡された提案を受け取って設計する時）の両方で、この `SKILL.md` が読まれるためである。原因の分類の表（`facilitate-discussion/route-to-cause-owner.md`）は原因の分類を通った時だけ読まれ、`doc-enricher` は改善を控える・受け取る流れから読まれない
  - 限界: `escalate-plugin-skill-fix` を通らずに改善を設計する作業には効かない
- 思考の標準の索引（論点7）: `docs/think_standards/README.md` の「扱うことと扱わないこと」の末尾に、切り出した一文が操作を離れても考え方を変えるかを確かめる一文と、読み違えの形（やってしまいがちな行動、それをやると何が起きるか、正しい判断のための問い）を足す。文は `task-design-discussion.md` の論点7・提案0 の a のとおり
  - 改善1 の置き場を決める時、索引の「両方が混ざる場合は汎用の思考作法をここへ残し」を当てて、操作の決まりから「前に見た状態は、見た時点のもの」を切り出し、思考の標準に置く案を推した。索引の問いを読んだうえで別の意味に読めたため、読み違えの形を足す（`doc-enricher` の「読んでいたのに、守れなかった時」）
- 2: 本体は `receiving_feedback.md`（ユーザーから指摘・提案を受領したとき）に補助を一つ足し、「補助: 利用者の言葉を言い換えて使う時は、原文と並べる」の直後に置く（論点4）。画面の設計の skill の段2「画面からする操作」と段3 の本文から、この補助を一文ずつで指す。文面は論点5 で決め、設計中に反映した（下の付録「設計中に反映を終えた変更」）
  - 思考の標準に置くのは、同じ形の誤りが画面の設計の外（雛形の表現を直す作業で、依頼に添えられた例を対象の全てと読んだ件）でも起きていたためである。挙げられていないものの有無は利用者しか持たない情報で、「それしか無い」と読むのは推論で埋めることであり、この場面の主軸（問うか自分で埋めるかは、情報の持ち主で決まる）の一つの形になる
  - 新しい場面は作らない。作ると、この場面の主軸と同じ判断が別の場面の主軸になり、同じ決まりが二か所に分かれる。この場面は、作業の始めに依頼を読む時も含む
  - 画面の設計の skill から指すのは、画面の件が、範囲を読んでいる自覚の無いまま、操作の振る舞いを決める時に起きたためである

- 締めくくりで拾った不備（論点9）: `iteration.md` の示す直前の確かめ（chat の語を確かめる段落）の直後に、文書・skill に入る文面を示す前に `document-review` の観点を当てる段落と失敗例を足す
  - 示す前に当てるのは、利用者が示された文面がそのまま入ると読んで合意し、適用した後の `document-review` で直すと、合意した文面と入る文面が食い違うためである
  - この作業の目的（引き渡された二件の取り込み）の外の不備だが、直す所が一段落で、版も同じ PATCH に入るため、今の作業で拾った

**検査:** 足した文の要の一文を、`requireText` で検査する。論点8 の段落は一文目を、論点7 の索引は確かめ方の一文を確かめる。1 は二つの手順の一文目を、2 は `receiving_feedback.md` の補助の見出しと画面の設計の skill の段2 の一文目を、論点9 は `iteration.md` の段落の一文目を確かめる

**版:** PATCH を一つ上げる。既存 skill の内容の修正と docs の変更であり、呼び出し方は増えないため（`skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md`）。宣言 4 箇所と `expectedRelease` を `10.4.9` にする。設計を終えた時の `origin/main` は `10.4.8` だった。並行する別の作業が先に `main` へ入って版を上げた時は、後から入れる方が版を上げ直す

---

## 要件（Requirements）

### MUST（必達）

- PR を作って merge を利用者へ任せる二つの手順（`templates/tasklist.md` の完了後の操作、`wrap-up.md` の公開の段）が、PR を作る所で、後でその PR の状態に触れる時は取り直してから告げることを持つ
- `receiving_feedback.md` が、利用者が挙げたものをそれしか無いと読む誤りと、その時に利用者へ問うことを補助として持ち、`application-ui-design-screens` の段2・段3 がそれを指す
- 思考の標準の索引が、操作の決まりから判断らしい一文を切り出して思考の標準へ置く読み違えの形を持つ（論点7）
- `escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」が、改善の範囲と置き場を `doc-enricher` の測り方で決めることと、その失敗例を持つ（論点8）
- `facilitate-discussion/iteration.md` の示す直前の確かめが、文書・skill に入る文面へ示す前に `document-review` の観点を当てることを持つ（論点9）
- 足した文を `scripts/verification/validate-plugin.mjs` が検査し、検査が通る
- 版を PATCH で上げ、宣言 4 箇所と `expectedRelease` が揃う
- 足した・直した docs と skill に `document-review` を通す。`application-ui-design-screens` には設計時と編集後に、`task-design`、`escalate-plugin-skill-fix`、`facilitate-discussion` には編集後に、`skill-update-review` を通す

### 非目標

- 改善1 の決まりを、PR の merge 以外の外の状態（CI の結果、deploy、issue、外部 service の設定、別の session や利用者が触る file、install された plugin の版）へ広げない。確かめた実例が PR の merge の一件だけのためである（論点1）。暫定の判断であり、PR の merge 以外の外の状態を古いまま告げた誤りが引き渡された時に、その実例で範囲を測り直す

### 受け入れ基準

- 置いた決まりを、今回の具体例（前に見た PR の状態を今の状態として告げる）と、別の具体例二つ（うち一つは当てはまらないはずのもの）に当て、意図した所で働き、当てはまらないものには働かないことを、design に書ける
- `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。ほかの検査（`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`、`node --test scripts/verification/test-cloud-environment-recovery.mjs`）も通る
- 利用者の環境に install された plugin の commit が、取り込んだ後の `main` の先端と一致する


**置いた決まりを他の例に当てた結果:**

| 決まり | 当たる例 | 当たらないはずの例 |
| --- | --- | --- |
| PR を作る二つの手順の一文（論点2） | 利用先 repository で tasklist の完了後に PR を作り、merge を利用者に任せた後、別の話の返事で PR の状態に触れる: 告げる前に取り直し、merge を促す言葉を添えない | plugin repository の作業で、`wrap-up.md` の公開の後に assistant が手元で取り込む（`integrate-plugin-changes.md`）: merge を利用者に任せていないため、条件「mergeを利用者に任せた時は」で当たらない |
| 思考の標準の索引の確かめ方（論点7） | 「前に見た状態は、見た時点のもの」を、PR の状態を取り直す決まりから切り出す: 操作をする理由としてしか読めず、PR を作る手順に置く | 「「ある」は「それしか無い」ではない」（論点5）: どの操作も伴わず、言葉の読み方の判断を変えるため、思考の標準に置いてよい |
| 改善の範囲と置き場の決め方（論点8） | 11/29 の作業で、クラウド環境の復帰を think-through の入口から起動する案を推した件: 読まれるという理由で入口を選ぶのを止める | `AGENTS.md` の見本の「memory を使わない」: memory に書くことはどの turn でも起きるため、範囲と置き場が一致し、止めない |
| 挙げられたものをそれしか無いと読まない（論点5） | 画面の設計で「ある人の投稿をまとめて見る使い方はあるか」への「ある」を、名前を押す操作の唯一の使い道と読む件。雛形の表現を直す依頼で、挙がった例を対象の全てと読んだ件 | 利用者が「x だけ」と答えた時、絞り込みを全部外すボタンのように目的が一つに決まっている物: 合わせてよい |
| 文面を示す前に `document-review` の観点を当てる（論点9） | 論点5 で、汎用の文書に足す節を示した件 | 論点1 のように、置き場の候補を選んでもらう提案で、文書に入る文面そのものを示していない時: chat の語の確かめだけが当たる |

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| plugin repository で並行して進む別の作業が、版の 5 箇所を変え、後から `main` に入れる方で衝突する。別の作業は `docs/think_standards/evolution_policy.md` と `integrate-plugin-changes.md` も変える見込み | 版は、`main` に入れる時点の版の次の PATCH にする。この作業は `evolution_policy.md` と `integrate-plugin-changes.md` に触れない |
| 置いた決まりが、自分の場合に当たると気づくことに頼り、読まれていても働かない（`docs/think_standards/starting_to_think.md` の「原因を、再発を止められる深さまで降ろす」） | 1 は、merge を利用者へ任せると決まる所（PR を作る所）に置き、その知識と一緒に読まれるようにした。PR を作った後の会話で読み直されない限界は残る。2 は、画面の設計では、範囲を読んでいる自覚の無いまま操作を決める段2・段3 の一文から補助を指した。他の作業では、「ユーザーから指摘・提案を受領したとき」の場面と判定されることに頼る限界が残る |

---

## （付録）前提とする既存仕様

- `skills/task-design/task-design/SKILL.md` の Step 4「確認範囲が主張範囲を覆っているか」: design 合意判定の条件の一つ。検証できる事実を `design.md` または会話で断定する前に、確認した範囲が主張する範囲を覆っているかを問う。量化子（すべて、N箇所、この入力で）の範囲を問い、確認した時点は問わない
- `docs/think_standards/README.md`: 場面から引く標準群。思考・判断の作法を置き、仕事を実行する workflow、tool・command の操作、状態の監視・保存・再開の手順は置かない。具体例を使って作法を説明することは含める
- `docs/think_standards/evolution_policy.md`: 場面名は「〜とき」。各場面の主軸は一つ。コアには場面を問わず例外なく常時適用するものだけを置く
- `docs/think_standards/receiving_feedback.md`（ユーザーから指摘・提案を受領したとき）: 主軸は「問うか自分で埋めるかは、情報の持ち主で決まる」。「ユーザーの内部にしかない情報を、推論で埋めない」は、作業の始めに依頼を受けて設計文書の初稿を書き、何が痛みかを推論で埋めた例を持つ。補助「利用者の言葉を言い換えて使う時は、原文と並べる」は、言い換えで変わった点（狭めた、広げた等）を、原文と並べて確かめる
- `docs/README.md`: `agent_execution_standards/` は、AI agent と実行環境の性質から起きる、AI agent に特有の詰まり方への対処の群。人も AI も従う開発・文書・思考の規範は、それぞれの群に置く
- 手順ごとの、古い状態を今の状態として扱わない決まり: `skills/task-design/prepare-design-record/SKILL.md` の「基点がremoteと揃っているかを確かめる」、`skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」、`docs/agent_execution_standards/cloud_environment_recovery.md`（古い running や古い失敗を現在の状態とは扱わない）
- `skills/task-design/application-ui-design-screens/SKILL.md`: 「方針」に七つの節（WHYとWHATは利用者の言葉で揃える、候補から選んでもらう、理由と依頼を分けて読む、分け方と比べ方は使うかを問う、強調は見せるものへ辿れるようにする、見本は表示して見る、反応から戻る）。各節は、やってしまいがちな行動・それをやると何が起きるか・正しい判断のための問いを持つ。「段」は段1〜6。段2 は場面ごとに見せる情報と画面からする操作を決め、段3 は画面の構成と画面の間の移り方を言葉で提案して合意する
- `skills/task-design/task-design/templates/tasklist.md` の「完了後のaction」: tasklist の雛形。「current branchをpushしてPRを作成する」の下に、local commit の確認、branch の確認、`git push`、PR を作る script の実行の項目を持つ。この section は `tasklist-executor` を起動する側が行う
- `skills/task-design/task-design/wrap-up.md` の公開の段: plan の無い作業の完了報告の前に、task-design 内で適用した変更を commit・push し、PR を作る。「この段はPRの作成で終わり、PRのmergeは行わない」
- `skills/task-design/task-design/tasklist-design.md` の「利用者にしかできない操作」: PR の merge を利用者にしかできない操作に挙げ、tasklist の中で利用者の操作を待つ task には、行われた後に assistant が確かめて続けることを書く。完了後の PR の merge は tasklist が終わった後に行われ、この決まりの外にある
- `skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md`: 既存 skill の内容の修正と docs の変更は PATCH。宣言 4 箇所と `expectedRelease` を一度に変える
- `skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md`: PR を記録として作り、手元で `git merge --no-ff` で `main` へ取り込んで push し、plugin を update する。GitHub 上の PR の merge は assistant が行わない

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映した内容 | validation | 参照するdesign section |
| --- | --- | --- | --- |
| `skills/plugin-maintenance/escalate-plugin-skill-fix/SKILL.md` の「引き渡す内容」 | 改善の範囲と置き場を `doc-enricher` の 4・6 の測り方で決める段落と失敗例（論点8） | `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出した。`document-review` と編集後の `skill-update-review` は締めくくりの前に、他の変更とまとめて通す | [文書以外に作るfileの中身](#文書以外に作るfileの中身12-の-skill-の文検査版) |
| `scripts/verification/validate-plugin.mjs` | 上の段落の一文目を `requireText` で確かめる検査 | 同上 | 同上 |
| `docs/think_standards/README.md` の「扱うことと扱わないこと」 | 切り出した一文が操作を離れても考え方を変えるかを確かめる一文と、読み違えの形（論点7） | `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出した。`document-review` は締めくくりの前に、他の変更とまとめて通す | 同上 |
| `scripts/verification/validate-plugin.mjs` | 上の確かめ方の一文を `requireText` で確かめる検査 | 同上 | 同上 |
| `docs/think_standards/receiving_feedback.md` | 補助「利用者が挙げたものを、それしか無いと読まない」を、「補助: 利用者の言葉を言い換えて使う時は、原文と並べる」の直後に足した（論点5 の決定の文面） | `node scripts/verification/validate-plugin.mjs` が通る | 完成後の内容と構造の 2 |
| `skills/task-design/application-ui-design-screens/SKILL.md` | 段2「画面からする操作」の項目の末尾と、段3 の本文の末尾に、上の補助を指す一文ずつを足した（論点5 の決定の文面） | 同上 | 同上 |
| `scripts/verification/validate-plugin.mjs` | 上の補助の見出しと、段2 の一文目を `requireText` で確かめる検査 | 同上 | 同上 |
| `skills/task-design/task-design/templates/tasklist.md` | 完了後の操作の「current branchをpushしてPRを作成する」の子の最後に、PR の状態を告げる前に取り直す一文を、checkbox の無い項目として足した（論点2 の決定の文面） | `node scripts/verification/validate-plugin.mjs` と `node scripts/verification/test-task-design-handoff.mjs` が通る | 完成後の内容と構造の 1 |
| `skills/task-design/task-design/wrap-up.md` | 公開の段の「この段はPRの作成で終わり、PRのmergeは行わない。」の直後に、同じ一文を足した | 同上 | 同上 |
| `scripts/verification/validate-plugin.mjs` | 上の二つの file に一文目があるかを `requireText` で確かめる検査 | 同上 | 同上 |
| `skills/task-design/facilitate-discussion/iteration.md` | 示す直前の確かめの段落の直後に、文書・skill に入る文面へ `document-review` の観点を当てる段落と失敗例を足した（論点9 の決定の文面） | `node scripts/verification/validate-plugin.mjs` が通る | 完成後の内容と構造の、締めくくりで拾った不備 |
| `scripts/verification/validate-plugin.mjs` | 上の段落の一文目を `requireText` で確かめる検査 | 同上 | 同上 |
| 版の宣言 4 箇所と `expectedRelease` | `10.4.8` から `10.4.9` に上げた | `node scripts/verification/validate-plugin.mjs` が通る | 版 |

反映した docs と skill の 7 file（`facilitate-discussion/iteration.md`、`docs/think_standards/README.md`、`docs/think_standards/receiving_feedback.md`、`escalate-plugin-skill-fix/SKILL.md`、`application-ui-design-screens/SKILL.md`、`templates/tasklist.md`、`wrap-up.md`）に `document-review` の更新時観点を当て、指摘は無かった。四つの skill（`task-design`、`escalate-plugin-skill-fix`、`application-ui-design-screens`、`facilitate-discussion`）の編集後の `skill-update-review` は候補なしだった（[skill-update-review.md](./skill-update-review.md)）。`node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`（27 通過、1 skip）、`node --test scripts/verification/test-cloud-environment-recovery.mjs`（20 通過）が通る。

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし
