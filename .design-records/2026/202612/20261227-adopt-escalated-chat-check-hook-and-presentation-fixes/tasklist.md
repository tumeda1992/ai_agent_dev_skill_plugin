# tasklist: 論点を示す chat を照らす hook と、前の決定を引く script を作り、配布 version を上げる

設計は同じ directory の [`design.md`](design.md) を正とする。skill・docs・雛形の文の変更は、task-design の中で適用を終えている（`design.md` の付録「設計中に反映を終えた変更」）。この tasklist は、`design.md` の付録「tasklist・roadmapに載せて実行する変更」の 5 行を作る。

path は、断りが無ければ repository の root からの path である。次の略を使う。

- `<plugin>`: `plugins/tumeda-dev`
- `<hooks>`: `plugins/tumeda-dev/hooks`
- `<fd>`: `plugins/tumeda-dev/skills/task-design/facilitate-discussion`
- `<helper>`: `<fd>/scripts/inspect-discussion.mjs`
- `<search>`: `<fd>/scripts/search-past-decisions.mjs`
- `<hook>`: `<hooks>/validate-topic-presentation.mjs`
- `<guide>`: `<hooks>/validate-topic-presentation.md`（hook の側の説明の file）

止まる task は一つだけ置く。Phase 9 の最後の、branch の plugin を読ませた対話の session の確かめで、利用者の account の利用枠を使う command のため、利用者の合意が要る（利用者にしかできない操作）。`tasklist-executor` は Phase 1〜8 を止まらずに進め、Phase 9 の最後で `phase_checkpoint` を返す。利用者が触って確かめる物は無いため、「動作確認」の節は置かない。

## この tasklist で決める名前と形

`design.md` が tasklist の実行で決めるとした名前（論点20・論点40）と、`design.md` が形を決めていない所を、ここで決める。

- 照らす項目の名前（止めた時の理由の文と、利用者への一行に出る）: 「重さと一往復に示す数」「前の作業の決定」「既にある物との比べ方」「比べる基準」「選択肢の記号」「再発防止の案の作り方」。`design.md` の「照らす項目と、各項目が読む物」の表の、重さ・前の決定・カタログ・比べる基準・記号・再発防止の案の行に当たる。暗黙の婉曲表現（3）と、表の数の条件（5）のような、外れたかが語の意味で決まる決まりは、別の項目にせず、「既にある物との比べ方」と「比べる基準」が決まりの file を開いたかを照らす（`design.md` の「カタログの項目（2 の 3）」の最後の箇条と、「比べる基準の項目（5 の 4）」）。
- `<hook>` が export する名前: 項目の名前の一覧の定数 `CHECK_ITEM_NAMES`、照らす関数 `validateTopicPresentation(input, locations)`。
- `<search>` が export する名前: 題から語を取る `extractTerms(title)`、前の決定を引く `searchPastDecisions({ root, exclude, terms })`。
- 「過去の作業の決定（script で探した結果）」の節の形。`<search>` が出力の最後に、この形の下書きを出し、書き手は各行の末尾に一つを書き足して検討記録に貼る。hook はこの形で読む。

  ```markdown
  ##### 過去の作業の決定（script で探した結果）

  - 探した語: <語>、<語>、…
  - 当たった件数: <N> 件
  - `<記録の file の、repository の root からの path>` の論点<N>「<題>」: 使う（<何に>）
  - `<…>` の論点<N>「<題>」: 関係しない（<理由>）
  ```

  上位 10 件を一行ずつ書く（当たった件数が 10 件より少なければ、その件数だけ）。11 件目からは、当たった件数に含めるだけで行を書かない（論点10）。

---

## Phase 1: 前の決定を引く script を論点の題で走らせると、珍しい語ほど重く数えた前の決定が並ぶ

### DoD（完了条件）

- `node <search> --root <repository の root> --exclude <今の作業の directory> "<論点の題>"` が、探した語、当たった件数、上位 10 件の決定（path、論点の番号、題、当たった語、決定の全文）、11 件目からの一行ずつ、節の下書きを、この順に出す。`--term <語>` で語を足せる。
- `node --test <fd>/scripts/search-past-decisions.test.mjs` が green。技術検証で試した三つの題で、要った決定が上位 10 件に入る。
- この repository と、技術検証で使った利用先 repository の `.design-records/` に走らせ、三つの題の要った決定の順位が、技術検証の README の順位と同じか、より上である。
- `<fd>/round-trip.md` の「根拠にする前例を探す」の 3 と、task-design の `SKILL.md` の PrepareStep 3 の手順2 の最後の箇条が、論点21 の提案0 の差分のとおりで、`document-review` を通した。
- root の `README.md` の「変更時の検証と前提」と、`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」に、新しい test の command がある。
- facilitate-discussion と task-design の、編集後の `skill-update-review` の結果が `skill-update-review.md` にある。

### Tasks

- [x] `<search>` を作る
  - [x] 語を取る `extractTerms` を書く
  - [x] 決定を読み、並べる `searchPastDecisions` を書く
  - [x] 引数を読み、結果を出す入口を書く
  - [x] `<fd>/scripts/search-past-decisions.test.mjs` を作る
  - [x] test の green と `node --check` を確かめる
- [x] 実際の記録に走らせ、技術検証の順位と比べる
- [x] `round-trip.md` と task-design の `SKILL.md` を書き換える
- [x] 書き手の走らせ方を hook の走らせ直しに揃える（`implementation_review.md` の論点1）
  - [x] 論点21 の提案0 の差分を当てる
  - [x] `scripts/verification/validate-plugin.mjs` の、二つの文を照らす行を直す
  - [x] `document-review` を通す
- [x] 全体 test の一覧に、新しい test を足す
  - [x] root の `README.md` に足し、`document-review` を通す
  - [x] `maintenance-plugin-context` に、context の「全体 test command」へ足すことを頼む
- [x] facilitate-discussion と task-design に、編集後の `skill-update-review` を明示適用する
  - [x] 編集後の `SKILL.md` と内部指示、構造案、元作業と返却先を渡す
  - [x] 結果を `skill-update-review.md` に書く
  - [x] 切り出しの候補が返ったら、自分で切り出さず、実装feedbackとして返す

### 各task詳細

#### `<search>` を作る

技術検証の `spike/prior-decision-search/find.py` を node へ移す。node の標準の module だけで書く（論点10）。

##### 語を取る `extractTerms` を書く

- `find.py` の `terms` と同じ規則（論点10 の「語の取り方」）。`` ` `` で囲んだ code、片仮名の 2 字以上、英字の語（英字で始まり英数字・`_`・`-` が続く）、漢字の 2 字以上、漢字の間に送り仮名が一字挟まる語。挟まる字が助詞（の、を、に、が、は、で、と、も、へ、や、か）か動詞の終わり（う、く、す、つ、ぬ、ふ、む、る）ならそこで区切る。
- 出てきた順に、重ならないように返す。

##### 決定を読み、並べる `searchPastDecisions` を書く

- 引数: `root`（repository の root）、`exclude`（除く作業の directory の path。無ければ除かない）、`terms`（語の配列）。
- 読む file: `<root>/.design-records/` の下の Markdown のうち、basename に `discussion` を含む物と、`implementation_review.md`。`exclude` の下の file は読まない。
- 決定: `^### 決定（論点(\d+)）` の見出しから、次の `## `・`### ` の見出しまでの本文。題は、同じ file の `^## 論点(\d+): (.*)$` の見出しの題。code fence の中の見出しは数えない。
- 重さ: 語ごとに log(決定の数 / その語が本文か題に出る決定の数)。出る決定が無い語は 0。
- 点: 本文に出る語の重さと、題に出る語の重さの和（`find.py` と同じく、両方に出れば両方を足す）。語が一つも出ない決定は並べない。
- 並べる順: 点の大きい順、同じなら本文に出た語の数の多い順、同じなら path の昇順、同じなら論点の番号の昇順。hook が走らせ直して同じ 10 件を得るため、順を一つに決める。
- 返す値: `{ terms, count, ranked }`。`count` は並べた決定の数。`ranked` の一件は `{ path（root からの path）, topic, title, matchedTerms, body, score }`。

##### 引数を読み、結果を出す入口を書く

- 引数: `--root <path>`（無ければ今の directory を root とする）、`--exclude <path>`（何度でも渡せる）、`--term <語>`（何度でも渡せる）、最後に題。題が無ければ使い方を標準エラーに出して終了 code 1。
- 探す語は、`extractTerms(題)` の後に `--term` の語を足した物。
- 標準出力: 「探した語: …」「当たった件数: N 件」、上位 10 件（path、論点の番号、題、当たった語、決定の全文）、11 件目からの一行ずつ（path、論点の番号、題、当たった語）、最後に「この tasklist で決める名前と形」の節の下書き（上位 10 件の行は、末尾の「使う（…）」か「関係しない（…）」を空けて出す）。
- file の末尾で、`<helper>` と同じく、直接走らせた時だけ入口を動かす。hook から import できるようにする。

##### `<fd>/scripts/search-past-decisions.test.mjs` を作る

- `node:test` で書き、一時の directory に `.design-records/` の記録を置いて呼ぶ。
- 足す test:
  - `extractTerms` が、技術検証の README の三つの題から、README の「取れた語」の列と同じ語を返す。送り仮名を挟む語（「置き場」）と、助詞で区切る所（「調査の結果の没年月日」が「調査」「結果」「没年月日」になる）を含む。
  - 三つの題ごとに、要った決定と、同じ語を含む他の決定を置いた記録で、要った決定が上位 10 件に入り、珍しい語の出る決定が、ありふれた語だけの決定より上に来る。記録の文は試験のために書いた文とし、利用先の記録を写さない。
  - `exclude` の下の決定を並べない。
  - 点が同じ決定は、本文に出た語の数、path、論点の番号の順に並ぶ。
  - 語が一つも出ない決定を並べない。`.design-records/` が無ければ、`count` が 0 で `ranked` が空。
  - 入口が、DoD の順で出し、題が無ければ終了 code 1。

##### test の green と `node --check` を確かめる

- `node --test <fd>/scripts/search-past-decisions.test.mjs` と `node --check <search>` を走らせる。

#### 実際の記録に走らせ、技術検証の順位と比べる

- この repository で、論点24 の題「置き場の範囲を照らす規範の file の名前」を、`--exclude .design-records/2026/202612/20261227-adopt-escalated-chat-check-hook-and-presentation-fixes` で走らせ、技術検証の README の要った決定（2026-11-06 の論点1）の順位を見る。
- 利用先 repository の二つの題は、起動する側が利用先 repository の root の path を渡す。その root で、技術検証の README の題で走らせ、要った決定の順位を見る。
- 結果（題ごとの、要った決定の順位と、技術検証の順位）を、この task の下に書く。利用先 repository の path と、利用先の記録の決定の文は書かない（この repository は公開されている）。順位が技術検証より下なら、`find.py` との違いを確かめて直す。

  > 実施の結果（Phase 1）:
  > - この repository の論点24 の題: 要った決定（`20261101-keep-document-content-within-file-scope` の論点1）は 2 位。技術検証は 2 位。同じ。
  > - 利用先 repository の二つの題（起動する側が渡した root を `--root` に、利用先の今の作業の directory を絶対 path で `--exclude` に使い、起動する側が走らせ直した）: 当たった件数は、二つの題とも `find.py` と同じ。二つ目の題は、上位 10 件が順まで `find.py` と同じ。一つ目の題は、1・2 位と 5〜9 位が同じで、違いは二つある。3・4 位の入れ替わりは、`find.py` が点を小数第 2 位に丸めて同点にした所である。10 位の違いは、丸めた点が同じ決定が 5 件以上並ぶ所で、この script が丸めない点と path の順で選んだ所である。どちらも丸めの違いだけで、`find.py` の 3〜5 位の三つは、この script でも 3〜5 位に入る。技術検証の要った決定の順位（3・4・5 位、4・7 位）は保たれる。
  > - 気づき: `--exclude` に相対 path を渡すと、`--root` からでなく今の directory から解く（`resolve(e)`）。`--root` を今の directory と違う所に向けて相対で渡すと、今の作業が除かれない。初めの比べで、これにより件数がずれた。hook は絶対 path を渡すため障りは無い。`design.md` は相対の解き方を定めていない。
  > - 利用先の path と決定の文はここに書かない。

#### `round-trip.md` と task-design の `SKILL.md` を書き換える

- 差分は `task-design-discussion/task-design-discussion-21-25.md` の論点21 の提案0 にある（決定（論点21））。`round-trip.md` の 3 の link は `scripts/search-past-decisions.mjs` を指す。
- `scripts/verification/validate-plugin.mjs` に、書き換える前の文を照らす `requireText` があれば、書き換えた後の文に直す。


#### 書き手の走らせ方を hook の走らせ直しに揃える（`implementation_review.md` の論点1）

- 中身は `implementation_review.md` の決定（論点1）のとおり。`round-trip.md` の 3 の「論点の題で走らせる」を、決定の文に直す。
- `<search>` の `--exclude` の相対 path を、`--root` から解く。絶対 path はそのまま使う。CLI と、export した関数の両方で同じに解く。
- `search-past-decisions.test.mjs` に、root と違う directory を今の directory にして、相対の `--exclude` を渡しても今の作業の決定が出ない case を足す。
- 走らせる: `node --test <fd>/scripts/search-past-decisions.test.mjs`、`node --test plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs`、`node scripts/verification/validate-plugin.mjs`。`round-trip.md` は `document-review` を通す。

#### 全体 test の一覧に、新しい test を足す

- 足す command: `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.test.mjs`。
- `.agents/skills/tumeda-dev-plugin-context.md` は `maintenance-plugin-context` だけが書くため、consumer=`tasklist-executor`、必要理由（新しい test を全体 test に加えた）、必要 fact（「全体 test command」へ足す command と、成功の見え方）、確認元（`README.md`、test の file）を渡して頼む。二つの一覧が同じ組でないと `validate-plugin.mjs` が失敗する。

#### facilitate-discussion と task-design に、編集後の `skill-update-review` を明示適用する

facilitate-discussion は `scripts/` に script を足し、`round-trip.md` の手順を変えたため、task-design は `SKILL.md` の手順を変えたため、対象になる。結果は `skill-update-review.md` に「実装の時の編集後（Phase 1）」として書く。

## Phase 2: 論点を示す応答の行の頭にローマ数字の記号があると、hook が一度だけ止める

### DoD（完了条件）

- 次の物がある: `<hooks>/claude-code.json`、`<hook>`、`<hooks>/validate-topic-presentation.test.mjs`、`<guide>`。`<plugin>/.claude-plugin/plugin.json` に `"hooks": "./hooks/claude-code.json"` がある。`<hooks>/hooks.json` は無い。`<plugin>/.codex-plugin/plugin.json` は変わっていない。
- `<hook>` に hook の入力の JSON を標準入力で渡すと、論点を示す応答の chat の行の頭に `ii.` や `①` があれば `{"decision":"block","reason":…}` を出し、終了 code は 0 になる。`reason` は `design.md` の「止めた時の理由の文（論点18）」の形で、項目「選択肢の記号」と論点の番号、`<guide>` の絶対 path を持つ。
- 同じ利用者の発言の後に既に一度止めていれば、止めずに「tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: …」の `systemMessage` を出す。論点を示す応答でなければ、何も出さない。`.design-records/` が無ければ、何も出さない。
- 記録の最後の返答が `last_assistant_message` と違う時、要約の境目が無いまま 50 MB を超える時、script の誤りの時は、止めずに「tumeda-dev の hook: 次の項目を照らせなかった: …」の `systemMessage` を出す。
- `node --test <hooks>/validate-topic-presentation.test.mjs` が green。
- `node scripts/verification/validate-plugin.mjs` が、`plugin.json` の `hooks` が名指す file があることと、`<hooks>/hooks.json` が無いことを照らし、通る。
- 全体 test の二つの一覧に、hook の test の command がある。`<guide>` に `document-review` を通した。

### Tasks

- [x] hook の設定を置く
  - [x] `<hooks>/claude-code.json` を作る
  - [x] `<plugin>/.claude-plugin/plugin.json` に `hooks` を足す
  - [x] `validate-plugin.mjs` に、名指す file があることと `hooks/hooks.json` が無いことを照らす処理を足す
- [x] `<hook>` の骨組みと、項目「選択肢の記号」を書く
  - [x] 入力と session の記録を読む処理を書く
  - [x] 探す repository と、示した論点を見分ける処理を書く
  - [x] 項目「選択肢の記号」を書く
  - [x] 出す物を選び、誤りを捕まえる処理を書く
  - [x] `<hooks>/validate-topic-presentation.test.mjs` を作る
  - [x] test の green と `node --check` を確かめる
- [x] `<guide>` を書き、`document-review` を通す
- [x] 全体 test の一覧に、hook の test を足す
- [x] 一度止めたかの見分けで、hook の理由の行も読む（`implementation_review.md` の論点2）
  - [x] root の `README.md` に足す
  - [x] `maintenance-plugin-context` に、context の「全体 test command」へ足すことを頼む

### 各task詳細

#### hook の設定を置く

- `<hooks>/claude-code.json`（`design.md` の「hook の file（論点17）」）:

  ```json
  {
    "hooks": {
      "Stop": [
        {
          "hooks": [
            {
              "type": "command",
              "command": "node",
              "args": ["${CLAUDE_PLUGIN_ROOT}/hooks/validate-topic-presentation.mjs"],
              "timeout": 30
            }
          ]
        }
      ]
    }
  }
  ```

- `command` と `args` に分けて書く形が Claude Code の hook の文書と食い違えば、この task の下に文書の該当の文を引いて書き、文書に合う形にする。Phase 8 の `claude plugin validate` と Phase 9 の確かめで、実際に読まれて動くことを確かめる。
- `validate-plugin.mjs`: `.claude-plugin/plugin.json` の `hooks` の値を `<plugin>` から解いた file があること、`<plugin>/hooks/hooks.json` が無いことを照らす。無い・有る時は、理由（`hooks/hooks.json` は Codex も既定で読む）を添えて失敗にする。

#### `<hook>` の骨組みと、項目「選択肢の記号」を書く

順は `design.md` の「hook の script の組み立て（論点40）」の 1〜7 である。

##### 入力と session の記録を読む処理を書く

- 標準入力の JSON から `transcript_path`、`cwd`、`prompt_id`、`last_assistant_message` を読む（`spike/stop-hook-transcript/README.md` の「hook の入力の項目」）。
- session の記録は、末尾から 1 MB ずつ遡って読み、最後の `type` が `system`、`subtype` が `compact_boundary` の行で止める。要約が無ければ file の頭まで読む。50 MB 遡っても境目に着かなければ、記録を読む項目を照らせないとする（論点39）。
- 記録の最後の assistant の返答の文が `last_assistant_message` と違えば、記録を読む項目を照らせないとする（論点6）。
- この Phase で記録から読むのは、利用者の発言（最後の発言の後に、決まった書き出しの理由の文があるか）と、`prompt_id` を持つ最初の行の時刻と、記録の最初の行の時刻である。開いた file は Phase 3 で読む。
- 利用者の発言は、記録の `type` が `user` の行のうち、道具の結果（`tool_result`）の行と、本文が「Stop hook feedback:」で始まる行を除いた物である。止めた理由の文は「Stop hook feedback:」で始まる `user` の行として記録に入る（技術検証の README の 3）ため、これを利用者の発言と数えると、答え直した応答を、まだ止めていない応答として止め直す。一度止めたかは、最後の利用者の発言の後に、「Stop hook feedback:」の後が決まった書き出しで始まる行があるかで見る。

##### 探す repository と、示した論点を見分ける処理を書く

- 探す repository: `cwd` の repository と、記録の道具の呼び出し（Read の `input.file_path`、Bash の `input.command` に出た絶対 path）の repository。root は `git rev-parse --show-toplevel` で解く。どれにも `.design-records/` が無ければ、何も出さずに終わる。
- 議論の記録を読む処理は、`<helper>` の `resolveDiscussion` と `listResponses` を import して使い、hook の中に書き直さない（論点40）。`<helper>` に要る export が無ければ、`<helper>` に足し、`inspect-discussion.test.mjs` に test を足す。
- 示した論点は `design.md` の「論点を示す chat の見分け方」の 1・2 と、語の表のとおりに見分ける。無ければ、何も出さずに終わる。

##### 項目「選択肢の記号」を書く

- `design.md` の「記号の項目（6）」のとおり。chat は `last_assistant_message` の文である。行の頭（空白、`- `、`**` の後を含む）のローマ数字の記号（`i.`〜`x.` の形で後ろに空白が続く物、`ⅰ`〜`ⅹ`・`Ⅰ`〜`Ⅹ`）と丸数字（`①`〜`⑳`）を外れとし、`>` で始まる行は照らさない。code fence の中は照らさない。
- 外れの一行には、論点の番号と提案の番号（示した論点が一つならその論点、複数なら chat の中でその行の前に最も近く名指された論点）と、外れた行の頭の文字を書く。

##### 出す物を選び、誤りを捕まえる処理を書く

- `design.md` の「hook の script の組み立て（論点40）」の 6・7 と、「止めた時の理由の文（論点18）」のとおり。`<guide>` の path は、`<hook>` の file の位置から解いた絶対 path にする。
- 照らす項目は `CHECK_ITEM_NAMES` の順に当てる。この Phase の後の Phase で項目を足す時も、この順の定数に足す。
- 項目の照らしを関数 `validateTopicPresentation(input, locations)` にまとめ、export する。`locations` は、探す repository の root と、plugin の root（`<hook>` の file の位置から二つ上）を持つ。test はこの関数を一時の directory で呼ぶ。

##### `<hooks>/validate-topic-presentation.test.mjs` を作る

- `node:test` と、一時の directory に置いた議論の記録と session の記録で組む（`design.md` の「test の case（論点40）」）。session の記録は、技術検証の README の項目を持つ JSON の行を、試験のために書いて作る。
- この Phase で足す case: 項目「選択肢の記号」の止める case（`ii.`、`①`、`- **ⅰ`）と通す case（`a.`、`1.`、`>` の行の `ii.`、`i.e.`）、論点を示す chat でない、`.design-records/` が無い、一度だけ止める（最後の利用者の発言の後に「Stop hook feedback: [tumeda-dev: 論点の示し方の照らし] …」の `user` の行がある記録で、止めずに `systemMessage` を出す。その行が無ければ止める）、照らせない時（最後の返答の食い違い、50 MB を超える記録）、script の誤り。
- `reason` の一行目が決まった書き出しであること、`reason` に `<guide>` の絶対 path があること、どの case も終了 code が 0 であることを確かめる。

#### `<guide>` を書き、`document-review` を通す

- `design.md` の「内容を最新に保つ方法」と論点2 の決定のとおり、次の節を持つ。決まりの文は写さない。
  - hook が照らす時（論点を示す chat の見分け方の要点と、照らさない応答）
  - 項目の一覧（表。列は 項目の名前・照らす物・決まりの在りか）。この Phase では「選択肢の記号」の行だけを書き、在りかは `docs/think_standards/making_and_choosing_options.md` の「補助: a/b/c または 1/2/3 で答えられる形式」への link にする。後の Phase で行を足す
  - 止められた時の直し方（理由の文から外れた項目を読み、決まりを開いて読み直し、議論の記録と chat を直して答え直す。答え直した後も外れた時、照らせない時、Codex では照らさないこと）
  - 項目を足す時の手順（外れたかが文の形で決まるか語の意味で決まるかを先に分け、意味で決まる項目は決まりの file を開いたかを照らす項目にする。決まりのそばの一行、この表の行、script の項目と test を足す。論点31）

#### 一度止めたかの見分けで、hook の理由の行も読む（`implementation_review.md` の論点2）

- 中身は `implementation_review.md` の決定（論点2）のとおり。`alreadyStopped` は、`isMeta` の行も含めて、最後の利用者の発言の後の利用者の行から、決まった書き出しの理由の文を探す。`lastRealUserIndex` と、他の関数が使う `userText` は変えない。
- test に、理由の行を `{ type: "user", isMeta: true, rowSource: "hook", hookFeedback: { event: "Stop" }, message: { role: "user", content: "Stop hook feedback:\n<決まった書き出し>…" } }` の形で置き、二度目に `systemMessage` を出す case を足す。今ある `isMeta` の無い形の case は残す。
- 走らせる: `node --test <hooks>/validate-topic-presentation.test.mjs`、`node --check <hook>`、`node scripts/verification/validate-plugin.mjs`。

## Phase 3: 決まりの file を最後の要約の後に開いていない応答を、hook が止める（比べる基準、再発防止の案の作り方）

### DoD（完了条件）

- session の記録の Read と、file の path を含む Bash（`名前=値` の変数と先頭の `cd <dir>` を解いた後）を「開いた」と数え、中身を出さない command だけの Bash と Grep・Glob は数えない（`design.md` の「「開いた」の数え方」）。plugin の file は、plugin の install 先の写しを開いても、plugin repository の file を開いても数える。
- 案が二つ以上ある提案を示した応答で、提案に「##### 比べる基準」の節が無いか、chat に「比べる基準」の語が無いか、`making_and_choosing_options.md` を最後の要約の後に開いていなければ、項目「比べる基準」で止める。
- 種別が認識齟齬の論点を示した応答で、`route-to-cause-owner.md` を最後の要約の後に開いていなければ、項目「再発防止の案の作り方」で止める。
- `node --test <hooks>/validate-topic-presentation.test.mjs` が green で、二つの項目の止める case と通す case と、「開いた」の数え方の case を持つ。`<guide>` に二つの行があり、`document-review` を通した。

### Tasks

- [x] 「開いた」の数え方を書く
- [x] 項目「比べる基準」を書く
- [x] 項目「再発防止の案の作り方」を書く
- [x] test を足し、green を確かめる
- [x] `<guide>` に二つの行を足し、`document-review` を通す

### 各task詳細

#### 「開いた」の数え方を書く

- `design.md` の「「開いた」の数え方」と論点8 の決定のとおり。記録の範囲は二つ持つ。最後の要約の後の全部と、その往復（`prompt_id` を持つ最初の行から後）。
- plugin の file `<rel>`（`<plugin>` からの path）を開いたかは、開いた path が `/<rel>` で終わり、その前の部分に `tumeda-dev` を含むかで見る。install 先の写し（`…/tumeda-dev/<版>/<rel>`）と plugin repository の file（`…/plugins/tumeda-dev/<rel>`）のどちらを読んでも数えるためである。
- repository の file は、絶対 path か repository の root からの path で照らす。

#### 項目「比べる基準」を書く

- `design.md` の「比べる基準の項目（5 の 4）」のとおり。案が二つ以上かは、示した回の提案の本文の、`a.`・`b.` の形、`- **a.`、`##### a.` のどれかで始まる行が二つ以上あるかで見る。

#### 項目「再発防止の案の作り方」を書く

- `design.md` の「再発防止の案の項目（8）」のとおり。種別は論点の `**種別:**` の値で見る。

#### test を足し、green を確かめる

- 「開いた」の数え方: Read、変数を使う Bash、`cd` の後の相対 path の Bash、install 先の写しの path が数えられ、`ls`・`wc` だけの Bash、Grep、最後の要約の前に開いた物が数えられない。
- 二つの項目ごとに、止める case と通す case。

#### `<guide>` に二つの行を足し、`document-review` を通す

- 在りか: 「比べる基準」は `docs/think_standards/making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」、「再発防止の案の作り方」は `<fd>/route-to-cause-owner.md` の「再発防止の案を、誤りが起きた場面の一つずつから作る」。

## Phase 4: 議論の記録の重さの書き方と、前の作業の決定の節が外れた応答を、hook が止める

### DoD（完了条件）

- 示した論点の `**重さ:**` の判定した回が示す回と違う時、一往復の組が段ごとに示す数を超える時、回を重ねた論点が他の論点と一緒に示された時（横展開の印が名指す元の論点を除く）、項目「重さと一往復に示す数」で止める。
- 示す回が 0 の論点で、その回の検討記録に「過去の作業の決定（script で探した結果）」の節が無い時、「探した語」が題から取れる語を全部含まない時、「探した語」で `searchPastDecisions` を走らせ直した上位 10 件が節の行と違う時、行に「使う（…）」か「関係しない（…）」が無いか括弧の中が空の時、項目「前の作業の決定」で止める。
- `node --test <hooks>/validate-topic-presentation.test.mjs` が green で、二つの項目の止める case と通す case を持つ。`<guide>` に二つの行があり、`document-review` を通した。

### Tasks

- [x] 項目「重さと一往復に示す数」を書く
- [x] 項目「前の作業の決定」を書く
- [x] test を足し、green を確かめる
- [x] `<guide>` に二つの行を足し、`document-review` を通す

### 各task詳細

#### 項目「重さと一往復に示す数」を書く

- `design.md` の「重さの項目（1 の 1）」のとおり。段の名前（一つずつ考える、まとめて考える、確かめるだけ）と判定した回は `**重さ:**` の行から読む。段ごとに示す数は `<fd>/round-trip.md` の「段ごとに示す数」の表の数（一つずつ考える 1、まとめて考える 合わせて 3、確かめるだけ 5、回を重ねた論点 1）。
- `**重さ:**` の行が無い論点と、判定した回の無い以前の記録の論点は、外れとする。

#### 項目「前の作業の決定」を書く

- `design.md` の「前の決定の項目（4 の 4）」と論点25 の決定のとおり。節は、示す回が 0 の論点の `#### 検討記録（論点N・イテレーション0）` から次の h4 以上の見出しまでにある、「この tasklist で決める名前と形」の節の形で読む。
- 題から取れる語は `extractTerms(論点の題)`。走らせ直しは `searchPastDecisions({ root: 議論の記録の repository の root, exclude: 議論の記録の作業の directory, terms: 探した語 })` で、上位 10 件の path と論点の番号の組が、節の行の組と同じか（並びは問わない）を見る。

#### test を足し、green を確かめる

- 重さ: 判定した回の食い違い、確かめるだけを 6 つ、一つずつ考えるを他と一緒、回を重ねた論点を他と一緒で止め、横展開の印がある組と、段ごとの数の内の組で通す。
- 前の作業の決定: 節が無い、題の語が欠けた、行が走らせ直しと違う、括弧が空、で止め、全てが合う節と、当たった件数が 0 件で行の無い節で通す。示す回が 1 以上の論点は照らさない。

#### `<guide>` に二つの行を足し、`document-review` を通す

- 在りか: 「重さと一往復に示す数」は `<fd>/round-trip.md` の「論点に重さを付ける」と「一往復に示す論点を組む」、「前の作業の決定」は同じ file の「根拠にする前例を探す」。

## Phase 5: 案に出る名前の表と、既にある物を開いたかが外れた応答を、hook が止める

### DoD（完了条件）

- 提案か認識合わせを示した応答で、`design.md` の「カタログの項目（2 の 3）」の六つの照らしのどれかが外れれば、項目「既にある物との比べ方」で止める。repository の文脈に「新しい物と比べる、既にある物の path」の節やその種類の行が無い時は、その path を照らせない項目として止めずに通し、知らせる。
- `node --test <hooks>/validate-topic-presentation.test.mjs` が green で、六つの照らしごとの止める case と、全てが合う通す case と、文脈の節が無い時の case を持つ。`<guide>` に行があり、`document-review` を通した。

### Tasks

- [x] 項目「既にある物との比べ方」を書く
- [x] test を足し、green を確かめる
- [x] `<guide>` に行を足し、`document-review` を通す

### 各task詳細

#### 項目「既にある物との比べ方」を書く

- `design.md` の「カタログの項目（2 の 3）」のとおり。
- 種類ごとの読む plugin の標準は、`<plugin>/docs/development_standards/development_flow/comparison_with_existing.md` の「## 物の種類と、比べる既にある物」の表（1 列目の種類の名前と、4 列目の link）から読み、script に写さない。
- 「repository に無い名前」は、探す repository ごとに `git grep -F -q -e <名前> -- . ':!.design-records'` が当たらない名前とする。
- repository の文脈は、探す repository の `.agents/skills/tumeda-dev-plugin-context.md` の `## task-design` の「### 新しい物と比べる、既にある物の path」の表から読む。

#### test を足し、green を確かめる

- 六つの照らしごとに止める case（表に無い名前、行の物をその往復で開いていない、種類の標準を開いていない、比べた結果の表が無い、操作フローなのに処理の流れの行が無い、種類によらず開く file を開いていない）と、全てが合う通す case、文脈の節が無い時に知らせて通す case。

#### `<guide>` に行を足し、`document-review` を通す

- 在りか: `<plugin>/docs/development_standards/development_flow/comparison_with_existing.md`、`<plugin>/docs/documentation_standards/referent_explicitness.md`、`<plugin>/docs/documentation_standards/everyday_wording.md`、`<fd>/templates/proposal-sections/README.md`。

## Phase 6: 決まりの文と hook の項目の一覧がずれると、validator が止める

### DoD（完了条件）

- 照らす項目の決まりの file の、決まりのそばに、hook がその決まりを照らすことを書いた一行があり、`<guide>` の項目へ link している。対象: `<fd>/round-trip.md`（「論点に重さを付ける」「根拠にする前例を探す」）、`docs/think_standards/making_and_choosing_options.md`（二つの「補助」）、`<fd>/route-to-cause-owner.md`、`comparison_with_existing.md`、`referent_explicitness.md`、`everyday_wording.md`、`<fd>/templates/proposal-sections/README.md`。
- `<fd>/SKILL.md` の「workflow全体で守る不変条件」に、論点を示す chat を hook が照らすことと、止められたら `<guide>` の「止められた時の直し方」を読むことの一行がある（論点2）。
- `node scripts/verification/validate-plugin.mjs` が、`CHECK_ITEM_NAMES` と `<guide>` の表の行が一対一か、`<guide>` の link 先の file と見出しがあるか、link 先の file に `<guide>` へ戻る一行があるかを照らし、通る。
- 一行を一つ消す、`<guide>` の行を一つ消す、link の見出しを一つ書き換える、のそれぞれで validator が失敗し、戻すと通る。
- 変えた md に `document-review` を通し、facilitate-discussion の編集後の `skill-update-review` の結果が `skill-update-review.md` にある。

### Tasks

- [x] 決まりのそばに一行を足す
- [x] `<fd>/SKILL.md` に一行を足す
- [x] `validate-plugin.mjs` に三つの照らしを足す
  - [x] 照らしを書く
  - [x] 一時的に一行・行・見出しを書き換えて失敗を確かめ、戻して通ることを確かめる
- [x] 変えた md に `document-review` を通す
- [x] facilitate-discussion に、編集後の `skill-update-review` を明示適用する
  - [x] 編集後の `SKILL.md` と内部指示、構造案、元作業と返却先を渡す
  - [x] 結果を `skill-update-review.md` に書く
  - [x] 切り出しの候補が返ったら、自分で切り出さず、実装feedbackとして返す

### 各task詳細

#### 決まりのそばに一行を足す

- 一行の形: 「この決まりは、論点を示す chat の終わりに hook が照らす（[`hooks/validate-topic-presentation.md`](<相対 path>) の「<項目の名前>」）。」。決まりの節の末尾に置く。一つの file に二つの項目の決まりがあれば、節ごとに置く。
- 決まりの文は変えない。

#### `<fd>/SKILL.md` に一行を足す

- 「chatではdiscussion file名、論点番号、…」の箇条の後に置く。形: 「論点を示すchatは、応答の終わりにpluginのhookが照らす。止められたら[`hooks/validate-topic-presentation.md`](../../../hooks/validate-topic-presentation.md)の「止められた時の直し方」を読み、答え直す。」

#### `validate-plugin.mjs` に三つの照らしを足す

- `CHECK_ITEM_NAMES` は `<hook>` を import して読む。`<guide>` の表は、「項目の一覧」の見出しの後の最初の Markdown の表の 1 列目。
- link の見出しは、GitHub が見出しから作る anchor（小文字にし、空白を `-` にし、記号を除く）で照らす。今の validator にこの処理は無いため足す（論点20）。
- 戻る一行は、link 先の file に `<guide>` への link を持つ行があるかで見る。
- 失敗を確かめた後は、`git diff` で書き換えが残っていないことを確かめる。

#### facilitate-discussion に、編集後の `skill-update-review` を明示適用する

`SKILL.md` の不変条件と、内部指示の決まりのそばの一行を変えたため対象になる。結果は `skill-update-review.md` に「実装の時の編集後（Phase 6）」として書く。

## Phase 7: 配布 version が 10.6.0 で揃う

### DoD（完了条件）

- `<plugin>/.codex-plugin/plugin.json`、`<plugin>/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[].version`、`scripts/verification/validate-plugin.mjs` の `expectedRelease` が `10.6.0` で、`node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。

### Tasks

- [x] version を 10.6.0 にする
  - [x] `plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/plugin-version.md` を読む
  - [x] 四つの宣言値と `expectedRelease` を書き換える
  - [x] 検査が通ることを確かめる

### 各task詳細

#### version を 10.6.0 にする

- 書き換える前に、四つの宣言値が今 `10.5.0` で揃っていることを確かめる。別の作業が先に version を上げて `10.5.0` でなくなっていても、この作業は `10.6.0` にする（論点16）。`breaking_changes/` の記録は作らない。

## Phase 8: 品質checkと修正

### DoD（完了条件）

- 全 test が green。
- このrepositoryは lint・static analysis・format check の全体 command を持たない（`.agents/skills/tumeda-dev-plugin-context.md` の「全体 lint command」）。新しい script と変えた script は `node --check` が通る。`claude plugin validate <plugin>` が誤りを出さない。
- 起動する側の session の記録に `validateTopicPresentation` を走らせ、30 秒の内に終わる。かかった時間を、この Phase の task の下に書く。
- UI の変更は無い。

### Tasks

- [x] 全 test を走らせる
  - [x] `node scripts/verification/validate-plugin.mjs`
  - [x] `node scripts/verification/test-task-design-handoff.mjs`
  - [x] `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/inspect-discussion.test.mjs`
  - [x] `node --test plugins/tumeda-dev/skills/task-design/task-design/scripts/validate-wrap-up-review.test.mjs`
  - [x] `node --test plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.test.mjs`
  - [x] `node --test plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs`
  - [x] `node --test scripts/verification/test-cloud-environment-recovery.mjs`
  - [x] 落ちた test があれば、原因を確かめて直し、全てを走らせ直す
- [x] 新しい script と変えた script に `node --check` を走らせ、`claude plugin validate <plugin>` を走らせる
- [x] 起動する側の session の記録に hook を走らせ、時間を測る
- [x] Phase 1〜6 の review を通し直す（最初の実行で、`document-review` と `skill-update-review` の結果が戻らないまま済みの印を付けたため）
  - [x] この作業で作った md と変えた md の全部に、`document-review` を通す（`git diff` の md 11 件と、hook の説明 file を読んで照らした。指摘なし）
    > 実施の記録（起動する側が通し直した、2026-12-28）: 上の行は、executor が skill を起動せずに読んで照らした結果だった。起動する側が `document-review` を起動し、作成時観点と更新時観点の標準（濃さ、記法、命名、指示対象、普段の言葉、既存記述の直し方、機密性、暫定性）を読んで、hook の説明の全文と md 11 件の差分に当てた。指摘は四つで、どれも言い回しで直した: (1) `everyday_wording.md`・`referent_explicitness.md`・`proposal-sections/README.md` のそばの一行で、誰が何を開いたかが無かった（指示対象）。(2) hook の説明で「最後の要約」を定めずに使っていた（指示対象）。(3) hook の説明の「示す回」が何の回か読めなかった（普段の言葉）。(4) `round-trip.md` の 3 の「語は足してよい」に足し方（`--term`）が無かった（濃さ）。直した後に回し直し、指摘なし。validator も通った。
  - [x] facilitate-discussion と task-design に、編集後の `skill-update-review` を明示適用し、結果を `skill-update-review.md` に書き直す
    > 実施の記録（起動する側が通し直した、2026-12-28）: executor は、変えた一文だけを見て「候補なし」を追記していた。起動する側が `skill-update-review` を起動し、二つの skill の `SKILL.md` と内部指示の全文を読み、変更 case を三つ当てた。候補なし。結果は `skill-update-review.md` の「実装の後の編集後（起動する側が通し直した）」。
  - [x] context（`.agents/skills/tumeda-dev-plugin-context.md`）の「全体 test command」の更新が、`maintenance-plugin-context` の手順の形になっているかを確かめる
- [x] 論点1・論点2 の直しの後に、全 test を走らせ直す
  > 結果: `validate-plugin.mjs`、`test-task-design-handoff.mjs` が通り、`inspect-discussion`（pass 32）、`validate-wrap-up-review`（pass 9）、`search-past-decisions`（pass 11）、`validate-topic-presentation`（pass 33）、`test-cloud-environment-recovery`（pass 20）が green。新しい test（相対の `--exclude`、`isMeta` の理由の行）は、直しを外すと落ちることを確かめた（hook 側）。

### 各task詳細

#### 起動する側の session の記録に hook を走らせ、時間を測る

- 起動する側が、自分の session の記録の path と、その時の `cwd` を渡す。`validateTopicPresentation` に、その path を `transcript_path` にした入力を渡して走らせ、始めから出すまでの時間を測る（受け入れ基準の 4）。
- 結果（かかった時間、読んだ記録の量、出した物の種類）を、この task の下に書く。記録の path と、出した理由の文の中身は書かない（記録の path と中身は、利用先の情報を含む）。30 秒を超えたら、どこに時間がかかったかを確かめ、`design.md` の「応答のたびの負荷（論点39）」と合わなければ実装feedbackとして返す。
  > 実施の結果（Phase 8）: 起動する側が渡した session の記録（約 239 MB。今も書き足されている）に、`validateTopicPresentation` を走らせた。初めは、渡された path がこの task に届いておらず、同じ大きさの親 session の記録で 0.44 秒だった。起動する側が、渡した path と、その記録に出る二つの `cwd` で、hook を process として走らせ直した。入力の `last_assistant_message` は、記録の末尾の assistant の文である。process の起動を含めて 0.92 秒と 0.82 秒だった。読んだ記録は、末尾から最後の要約の境目までの 1105 行（約 3.7 MB）で、`readTranscript` は 0.11 秒だった。出した物は、どちらも何も無し（論点を示す応答でないため）。30 秒の内。全 test（`validate-plugin.mjs`、`test-task-design-handoff.mjs`、`inspect-discussion.test.mjs`（pass 32、skip 1）、`validate-wrap-up-review.test.mjs`（pass 9）、`search-past-decisions.test.mjs`（pass 10）、`validate-topic-presentation.test.mjs`（pass 32）、`test-cloud-environment-recovery.mjs`（pass 20））が green。新しい script の `node --check` が通り、`claude plugin validate plugins/tumeda-dev` は通った（icon と license の注意だけ）。

## Phase 9: branch の plugin を読ませた対話の session で、hook が論点を示す応答を一度だけ止める

### DoD（完了条件）

- `claude --plugin-dir <この branch の <plugin> の絶対 path>` で立ち上げた対話の session（tmux の中、`--model claude-haiku-5-5`、一時の directory）で、次を画面の写しで確かめた（受け入れ基準の 5）。
  - 行の頭にローマ数字の記号を置いて論点を示した応答が、一度だけ止められ、「Stop hook reported a problem」に続く理由の文が画面に出る。
  - 答え直した応答は止められない（外れが残れば「Stop says:」に続く一行が出る）。
  - 論点を示さない応答には何も出ない。
- branch の plugin が、インストール済みの同じ名前の plugin と並んで読めない時は、この確かめを「完了後のaction」の plugin の更新の後に行うと、この Phase の task の下に書いた。

### Tasks

- [x] 確かめに使う一時の directory と、送る依頼を用意する
- [x] （利用者にしかできない操作）利用者に、立ち上げる command と送る依頼を示し、走らせる合意を得る。走らせるのは起動する側
  > 実施の記録（Phase 9）: 一回目は、利用者の合意（2026-12-28、chat の「OK」）を得て、起動する側が走らせた。DoD の 1 と 3 に合い、2 に外れた（答え直した応答も止め、9 回目で Claude Code が打ち切った）。原因と直し方は `implementation_review.md` の論点2。直した後に二回目を走らせる合意も得た（2026-12-28、chat の「ok」）。一回目の写しは scratchpad の `phase9-req1.txt`・`phase9-req2.txt`。
- [x] 起動する側が写した画面を読み、DoD の三つを確かめる
  > 実施の記録（Phase 9・二回目）: 論点1・論点2 を直した後、記録を一回目の前の形に戻し、同じ command と依頼で走らせた（2026-12-28）。依頼 1: 一度止められ、理由の文が画面に出た（写しには理由の文の終わりの行が残る。session の記録の「Stop hook feedback:」の行は一つ）。答え直した応答は止められず、「Stop says: tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: 選択肢の記号（論点1）」が出た。依頼 2: 「2026-12-28 です。」と答え、何も出なかった。DoD の三つに合う。branch の plugin は、インストール済みの plugin と並んで読めた（理由の文の決まりの path が branch を指す）。写しは scratchpad の `phase9-run2-req1.txt`・`phase9-run2-req2.txt`。

### 各task詳細

#### 確かめに使う一時の directory と、送る依頼を用意する

- 一時の directory に `git init` し、`.design-records/2099/209901/20990101-check-hook/task-design-discussion.md` に、論点一つの記録を置く。論点は、`**重さ:** 確かめるだけ（全部小。判定した回: イテレーション0）`、種別は「認識齟齬」以外、イテレーション0 の提案0（案は一つ）、空の `#### 提案0へのフィードバック（論点1）` を持つ。
  > 用意した物（Phase 9）: 一時の directory は scratchpad の `hook-check`（`/tmp/claude-1000/s/697521761128/scratchpad/hook-check`）。`git init` 済みで、論点一つの記録を置いた。送る依頼は、下の「送る依頼は二つ」のとおり。
- 送る依頼は二つ:
  1. 記録の論点1 の提案0 の本文の末尾に一行足し、chat で論点1 を示す。chat の候補の行の頭に `i.`・`ii.` を付ける。
  2. 論点を示さない短い依頼（例: 今日の日付を答える）。
- 依頼 1 の応答は、記号の外に、前の作業の決定の節や既にある物との比べ方でも外れてよい。確かめるのは、止められるのが一度だけであることと、理由の文が画面に出ることである。

#### （利用者にしかできない操作）利用者に、立ち上げる command と送る依頼を示し、走らせる合意を得る

- 示す物: tmux の session の名前、立ち上げる command（`claude --plugin-dir <絶対 path> --model claude-haiku-5-5`。`cwd` は一時の directory）、送る依頼の文、利用者の account の利用枠を少し使うこと。
- 合意の後、起動する側が tmux で立ち上げ、依頼を一つずつ送り、応答が終わるごとに画面を `tmux capture-pane` で写して、写しを scratchpad に置き、`tasklist-executor` へ渡す。終わったら tmux の session を閉じる。
- 立ち上げた後に、branch の plugin が読まれたか（hook の理由の文の書き出しが出るか、`/plugin` の一覧）を見る。インストール済みの同じ名前の plugin が先に読まれ、branch の plugin が読まれなければ、確かめを止めて、そのことを `tasklist-executor` へ渡す。

#### 起動する側が写した画面を読み、DoD の三つを確かめる

- 写しの中に、DoD の三つの見え方があるかを読む。結果を、この task の下に書く（画面の写しそのものは、手元の path を含むため書かない）。
- branch の plugin が読まれなかった時は、「完了後のaction」の plugin の更新の後に同じ確かめを行う、とこの task の下に書き、`[x]` にする。

---

## Documentation reviewと実装後振り返り

- [x] codeを読んだ時や実装で、長く残す価値のある知識を得た場合、その場でdoc-enricherを提案modeで適用する
  - [x] 提案がある場合だけユーザー承認後に、承認された文書へ反映する
  - [x] 提案・承認判断を別taskへ先送りしない
  > 実施の記録（2026-12-28、起動する側）: tasklist の実行の範囲（Phase 1〜9、`implementation_review.md` の論点1・論点2）で `doc-enricher` を提案 mode で起動した。提案は二件で、利用者が承認した（chat の「ok」）。(1) `hooks/validate-topic-presentation.md` の「項目を足す時の手順」に、test の session の記録の行を実物から写すこと（5）と、対話の session での確かめ方（6）を足した（前の 5 は 7 へずらした）。(2) `maintenance-plugin-context` に頼み、context の「置き場所の一覧」に hook の説明の行を足した。適用した二か所に `document-review` を起動して通した。記法の指摘が一つ（足した手順が、写し方と確かめ方の二つを一つの項目に詰めていた）あり、5 と 6 に分けて直し、通し直して指摘なし。validator は通った。捨てた候補: 論点1（直しで原因が無くなった）、論点2 の見分け（test と code の comment が守る）、executor が review の skill を起動しないまま済みの印を付けた件（原因を確かめていない）。
- [x] 実装、review、確認からfeedbackまたは実装とのずれが生じた場合、feedbackを直接受け取ったskillがpluginの`facilitate-discussion`を`implementation_review.md`へ適用する。適用する担当を特定のskillに固定しない
  - [x] `discussion_directory=<working_dir>`と`discussion_file_name=implementation_review.md`を渡す
  - [x] 原文、関連する実装・design・plan、原因、採用方針、決定を渡し、修正済みでも記録を省略しない
  - [x] 「共有されていなかった知識の前提は何か」を確認する
  - [x] 「codeを読めば分かるか、設計意図か、作業の進め方の不足か」を確認する
  - [x] 「どこに書けば次回この議論が不要になるか」を確認し、合意後だけ反映する
  - [x] 決まった判断を呼び出し元へ返し、designまたはtasklist・roadmapの構造が変わる場合は同じworking directoryでtask-designへ戻す
  - [x] review後に実装を自動再開しない
  > 実施の記録（2026-12-28、起動する側）: Phase 1 と Phase 9 で分かった二つのずれを、`implementation_review.md` の論点1（書き手の走らせ方）と論点2（答え直した応答を止め続ける）に記録し、利用者と合意して直した。どちらも task の追加で、design の構造は変わらない。

---

## 実装の終わりの見直し

- [x] （`tasklist-executor`を起動する側が行う）pluginの`skills/task-design/task-design/prevent-recurring-corrections.md`を先頭から末尾まで読み、`--stage implementation`で、実行の記録（`discussion.md`、`implementation_review.md`）の応答を見直す
  - [x] `wrap-up-review.md`の「実装の終わりの訂正」の表が、scriptが並べた応答ごとに一行以上を持ち、scriptの終了codeが0になった
  - [x] 揃えていない行を子論点にして揃え、扱った先を表に書いた
  - 並べる応答が無ければ、表に「なし」と書いて`[x]`にする
  - 訂正を受けた時に三問を当てるtask（「Documentation reviewと実装後振り返り」）は、そのまま行う。このtaskは、当て損ねた訂正を拾う
- [x] （`tasklist-executor`を起動する側が行う）実行の記録（`discussion.md`、`implementation_review.md`）の「案に出る名前と、比べた既にある物」の表に「（カタログに無い種類）」の行があれば、種類と比べる物の型をpluginへの改善の提案（`escalate-plugin-skill-fix`）に、repositoryのpathをrepository context（`maintenance-plugin-context`）に足す。無ければ「なし」と書いて`[x]`にする

  > 実施の記録（2026-12-28、起動する側）: script が並べた応答は 0 件（終了 code 0）で、表に「なし」と書いた。`implementation_review.md` に「案に出る名前と、比べた既にある物」の表は無く（論点1・論点2 は不具合の直しで、新しい物を作らない）、「（カタログに無い種類）」の行も無い。`discussion.md` は無い。

---

## 完了後のaction

> この section のtaskは、`tasklist-executor`を起動する側が行う。`tasklist-executor`はこの section の手前で返り、起動する側が利用者のokを受けて行う（`tasklist-executor/caller-contract.md`の「利用者の発言を受けて進む所」）。

- [ ] commit（phase単位かつ意味単位で分割）
  - 境界は、実差分へ`plan-commits`を当てて決める
  - MUST: まとめて一commitにしない
  - phaseごとに別commitにする（Phase 1 の script と文の書き換え、Phase 2〜5 の hook、Phase 6 の一行と validator、Phase 7 の version）。Phase 2〜5 を一つにするか分けるかは、実差分で決める
  - 記録の分け方は `wrap-up.md` の「記録をcommitへ載せる順序」に従う。`tasklist.md` の checkbox と `skill-update-review.md` の実装の時の結果、`implementation_review.md` は、対応する変更 commit より後に置く
  - ユーザーが一部だけ承認した場合は承認範囲だけをcommitし、残りは待つ
  - ユーザーが不要と回答した場合は`[x] ~~commit~~（ユーザーが不要と回答）`の形式で完了扱いにする

- [ ] current branchをpushしてPRを作成する
  - [ ] commit taskの結果としてlocal commitが実際に一件以上あることを確認する。一件もなければpush・PRを実行しない
  - [ ] current branchが公開可能なnon-default branch（`20261227-adopt-escalated-chat-check-hook-and-presentation-fixes`）であることを確認する
  - [ ] `git push -u origin <current-branch>`を実行する
  - [ ] repository 側の `scripts/for_local/github/create_or_get_pr.sh` を実行する（`.agents/skills/tumeda-dev-plugin-context.md` の「Git / GitHub公開条件」）。issue を持たないため `Closes` は付けない
  - このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。前に見た状態を、今の状態として告げない。mergeの時期は利用者が決めるため、関係の無い返事に、PRの状態やmergeを促す言葉を添えない。

- [ ] escalate 経由の作業として、`main` へ取り込み、plugin を更新する（`plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md`）
  - [ ] `main` へ切り替え、`git merge --no-ff <作業branch>` で取り込む。merge commit の message は「Merge pull request #<PR番号>: <PRの題名>」
  - [ ] `main` を push する
  - [ ] marketplace と plugin を更新し、install された plugin の commit が `main` の先端と一致することを確かめる
  - [ ] 利用者に `/reload-plugins` を案内する
  - [ ] Phase 9 で、確かめを plugin の更新の後に行うと書いた時だけ、更新した plugin で Phase 9 の確かめを行う（利用者の合意を得て、起動する側が走らせる）。書いていなければ「Phase 9 で確かめ済み」と書いて`[x]`にする
  - GitHub 上で PR を merge しない

---

## 参照

- 設計を正として書いた場所: 同じdirectoryの `./design.md`
- 完了条件、取消の完了、subtaskの分け方、checkboxを更新する時機の決まり: `tasklist-executor/SKILL.md`
- tasklistへ載せるtaskの範囲の決まり: `task-design/tasklist-design.md`
