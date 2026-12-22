# 締めくくりの確認

## 利用者の訂正と扱った先

`task-design-discussion.md` の応答欄（論点1〜6 の全てのフィードバック）から、利用者が assistant の前提・案・進め方を正した訂正を抜き出した。合意だけの応答（論点1、論点2 の提案2、論点3〜6）は除いた。

| # | 訂正（利用者の原文） | 記録の場所 | 原因 | 扱った先 |
| --- | --- | --- | --- | --- |
| 1 | 「3はok。2について、関門を外すが言われすぎてよくわからない。1個前の会話では、修飾語程度で使われていて中身がわかってようとわかってまいと周りの言葉で意味を補えたけど、論点2は何を言ってるかわからない。」 | 論点2・提案0へのフィードバック | chat で、assistant が自分で付けた呼び名「関門」を、何を指すか（Step 4 の一項「確認の担当と手段」と、それが求めること）を書かずに文の主語にした | 論点2 を「関門」を使わずに示し直した（イテレーション1）。plugin へは渡さない。task-design の `SKILL.md` の 1 節が chat の表現に `referent_explicitness.md` を当てると定め、同 file の型2 と検知手段（文を前後から取り出して読む）がこの誤りを扱っている。決まりは書かれていて、当て忘れた |
| 2 | 「雛形のテスト方針って、今までどんな風に機能をしてた？議論されてた？なきゃ困る存在？」「雛形のテスト方針というか、それに則って書かれたものたち。だって、これがあったら、形式上は今回と同じ問題起きるでしょ。今まであっても起きなかったけど。」 | 論点2・提案1へのフィードバック | 引き渡された提案が置き場の候補に雛形のテスト方針を挙げていたため、節を残す前提で記入例と comment を直す案を作った。各作業の `design.md` に書かれたテスト方針を、後の工程の誰が読むかを確かめていなかった | 論点2 を、節そのものを残すかから示し直し（イテレーション2）、節を消した。再発防止は下の「doc-enricher の結果」の提案1 |

## doc-enricher の結果（提案mode）

提案1件。

### 提案1: 追加 — `plugins/tumeda-dev/skills/task-design/task-design/templates/outcome-sections/file-deliverables.md` の「記述のMUST」

| 欄 | 内容 |
| --- | --- |
| 払った手間 | 誤った。表の2。雛形のテスト方針の節を残す前提で、記入例と comment を直す案を作り、利用者に節そのものが要るかを問われた。後の工程の誰が読むかを、plugin 全体の grep と、四つの repository の過去の `design.md` を数えて初めて確かめた（論点2 の提案2 の検討記録） |
| 次の作業者も払う理由 | template の section を変える設計で選ぶ `file-deliverables.md` は、読者を「対象のfile、主な読者」として求めるだけで、template から書かれたものを後の工程で誰が読むかを問わない。template の他の section を変える次の作業でも、書く人だけを読者にして記入の手引きを直す |
| 書いてあれば済んだこと | template の読者には、書く人に加え、template から書かれたものを後の工程で読む人を挙げる。section を変える時は、その section に書かれたものを後の工程の誰が読み、読んで何をするかを確かめ、読む人が無ければ記入の手引きを直す前に section を残すかを判断する。読む人の無い section も、残る限り書く所・決める所と読まれるためである |
| 当てはまる範囲 | template の成果物を設計する全ての作業。成り立つと確かめた別の実例: `plugins/tumeda-dev/skills/task-design/task-design/templates/tasklist.md`（各 section の checkbox と DoD を `tasklist-executor` が読む）、`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`（各 consumer の H2 を、その consumer の skill が選んで読む）。どちらも、section を変える時に読む側の skill を確かめる必要がある |
| repositoryの今の状態 | 書かれていない。読んで確かめたfile: `templates/outcome-sections/file-deliverables.md`（「対象のfile、主な読者」だけ）、`templates/outcome-sections/documentation.md`（documentation の読者）、`plugins/tumeda-dev/docs/documentation_standards/modify_description_policy.md`（別の doc の写しを消す決まりで、読む人の無い section は扱わない）、`plugins/tumeda-dev/docs/documentation_standards/everyday_wording.md`（template の表現が成果物へ持ち込まれることは扱うが、section を残すかは扱わない） |
| 本体の置き場所 | `file-deliverables.md` の「記述のMUST」。この文書が約束する範囲: skill、prompt、template、manifest 等の file の成果物の中身を設計する（catalog で template の成果物はこの section を選ぶ）。選ばなかった置き場所と理由: `modify_description_policy.md` — 既にある doc を直す時の書き方の決まりで、template の section の要不要は範囲に入らない。task-design の `SKILL.md` — template を設計しない作業まで読まされ、範囲より広い |
| 導線 | 不要（template の変更を設計する時に読んでいた文書が、本体の置き場所と同じ） |

足す文面（「- 対象のfile、主な読者、読んだ後にできる判断または作業を示す。」の直後）:

```markdown
- templateでは、templateを使って書く人に加え、templateから書かれたものを後の工程で読む人（後の工程のskill、利用者）を読者に挙げる。templateのsectionを変える時は、そのsectionに書かれたものを、後の工程の誰が読み、読んで何をするかを確かめる。読む人の無いsectionは、記入の手引きを直す前に、sectionを残すかを判断する。読む人が無くても、sectionが残る限り、書く人はそこを埋める所、決める所と読むためである。
  - やってしまいがちな失敗: 書く人だけを読者にして、sectionの記入の手引きだけを直す。例えば、designの雛形で、全ての確認の担当と手段を書かせる記入例を直す案を作った。各作業のdesignでそのsectionに書かれたものは、後の工程のどれも読んでおらず、中身はtasklistを作る時に作り直されていた。sectionが残る限り、空の欄がdesignで決めることと読まれ、利用者は決めなくてよい確かめ方を問われ続けるため、sectionごと消した
```

適用: 利用者の原文「OK」（2026-12-22、chat）。上の文面のとおり足し、`validate-plugin.mjs` に、一つ目の箇条の二文目と三文目を検査する `requireText` を足した。`validate-plugin.mjs` が `plugin validation passed`。検査する文の途中へ一文字足すと落ち、戻すと通ることを確かめた。`document-review`（更新時観点）で直す所は無かった。

### 捨てた候補

- 表の1（「関門」）— 5 で捨てた: `referent_explicitness.md` の判定の問いと検知手段（文を前後から取り出して読む）は、文ごとに当てると読める。会話の前の message で使った語を定義済みとする読み違えの形は、文書の語からは出てこない。書かれたとおりに当てなかっただけである
- 論点1〜6 の決定の理由 — 2 で捨てた: 次に同じ所を変える人が要る理由（design で確かめ方を問う時の失敗、実行許可の画面の失敗）は、雛形の手引きと `tasklist-design.md` の節の失敗例・具体例に書いた

## 議論を元にした再発防止の見直し

- 表の1: 共有されていなかった前提は無い。決まりは書かれており、当てなかった。扱った先は表のとおり
- 表の2: 共有されていなかった前提は、「雛形の section に書かれたものを、後の工程の誰が読むか」。plugin を読めば分かる事実（grep で確かめられた）だが、確かめる問いが設計の手順に無い。設計の手順の不足として、提案1 で `file-deliverables.md` に問いを足す
- 他の論点（1、3〜6）は、利用者が推した案にそのまま合意しており、議論が起きた原因になる前提の食い違いは無い

## task-design skill 自身の確認

この作業の変更（論点1〜6）の他に、task-design の `SKILL.md` と内部指示を変える必要は無い。提案1 は task-design の雛形（完成後の姿の section）への追加で、`SKILL.md` の手順は変えない。
