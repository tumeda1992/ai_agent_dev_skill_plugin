# 論点を示す chat を照らす hook

応答の終わり（Stop）に、論点を示す chat を決まりに照らし、外れていれば一度だけ止める hook の説明である。hook の設定は [`claude-code.json`](claude-code.json)、script は [`validate-topic-presentation.mjs`](validate-topic-presentation.mjs)、test は [`validate-topic-presentation.test.mjs`](validate-topic-presentation.test.mjs) にある。決まりの文はここに写さず、項目ごとに決まりの在りかへ link する。

hook は照らして止めるだけで、議論の記録も chat も書き換えない。直すのは応答を書いた assistant である。Claude Code だけで動き、Codex では照らさない（設定を `hooks/hooks.json` に置くと Codex が読むため置かない。Codex で設計の議論をするようになったら、Stop の hook への入力と記録の形を技術検証してから足す）。

## hook が照らす時

次のどちらかに当たる論点を、議論の記録から見つけた時だけ照らす。

- その応答の中で書き換えられた議論の記録に、応答を待つ提示（空の応答欄を持つ提案・認識合わせ）がある。
- chat が「論点N」で名指した論点で、この session で書き換えた議論の記録に、応答を待つ提示がある。

照らさない応答: 論点を示す chat でない応答、`.design-records/` が無い repository、議論の記録へ保存せずに示した chat。chat の文字（「論点N」の語や答え方の文）だけでは見分けない。

## 項目の一覧

項目の名前は、script の `CHECK_ITEM_NAMES` と同じである（[validate-plugin.mjs](../../../scripts/verification/validate-plugin.mjs) が一対一を照らす）。

| 項目 | 照らす物 | 決まりの在りか |
| --- | --- | --- |
| 重さと一往復に示す数 | 論点の `**重さ:**` の判定した回が示す回と同じか。一往復の組が段ごとに示す数の内か。回を重ねた論点が他の論点と一緒に示されていないか（横展開の印が名指す元の論点を除く） | [論点に重さを付ける](../skills/task-design/facilitate-discussion/round-trip.md#論点に重さを付ける)、[一往復に示す論点を組む](../skills/task-design/facilitate-discussion/round-trip.md#一往復に示す論点を組む) |
| 前の作業の決定 | 示す回（イテレーション）が 0 の論点の検討記録に「過去の作業の決定（script で探した結果）」の節があるか。探した語が題から取れる語を含むか。探した語で script を走らせ直した上位 10 件と節の行が同じか。各行に「使う（…）」か「関係しない（…）」と理由があるか | [根拠にする前例を探す](../skills/task-design/facilitate-discussion/round-trip.md#根拠にする前例を探す) |
| 既にある物との比べ方 | 案に出る新しい名前が「案に出る名前と、比べた既にある物」の表にあるか。表の行の既にある物と repository の文脈の path を、その往復で開いたか。種類の標準と、種類によらず開く標準（カタログ、指示対象、普段の言葉、提案の型の一覧）を、最後の要約の後に開いたか。「既にある同じ種類の物と比べた結果」の表があるか。操作フローなら処理の流れの行があるか | [物の種類と、比べる既にある物](../docs/development_standards/development_flow/comparison_with_existing.md#物の種類と比べる既にある物)、[指示対象](../docs/documentation_standards/referent_explicitness.md)、[普段の言葉](../docs/documentation_standards/everyday_wording.md)、[提案の型の一覧](../skills/task-design/facilitate-discussion/templates/proposal-sections/README.md) |
| 比べる基準 | 案が二つ以上ある提案に「##### 比べる基準」の節があるか。chat に「比べる基準」の語があるか。決まりの file を最後の要約の後に開いたか | [補助: 提案には、相手が答えるのに要る情報を全て載せる](../docs/think_standards/making_and_choosing_options.md#補助-提案には相手が答えるのに要る情報を全て載せる) |
| 選択肢の記号 | chat の行の頭（空白、`- `、`**` の後を含む）に、ローマ数字（`ii.` や `ⅰ`）か丸数字（`①`）の記号が無いか。`>` で始まる引用の行と code fence の中は照らさない | [補助: a/b/c または 1/2/3 で答えられる形式](../docs/think_standards/making_and_choosing_options.md#補助-abc-または-123-で答えられる形式) |
| 再発防止の案の作り方 | 種別が認識齟齬の論点で、決まりの file を最後の要約の後に開いたか。表・列・欄の形は照らさない | [再発防止の案を、誤りが起きた場面の一つずつから作る](../skills/task-design/facilitate-discussion/route-to-cause-owner.md#再発防止の案を誤りが起きた場面の一つずつから作る) |

語の意味で決まる決まり（暗黙の婉曲表現、表の数の条件、基準が利用者の言葉から引かれているか）は、hook で判断しない。「既にある物との比べ方」が決まりの file（指示対象と普段の言葉）を開いたかを照らし、判断は開いた決まりで書き手がする。

「最後の要約の後」は、session の記録で、会話が最後に要約された境目（要約が無ければ session の始め）より後を指す。要約の前に開いた file の中身は、要約で文脈から落ちるためである。

「開いた」は、session の記録の Read（一部だけ読んでも数える）と、file の path を含む Bash を数える。Bash は、同じ command の中の `名前=値` の変数と、先頭の `cd` の後の相対 path を解いてから照らす。中身を出さない command（`ls`・`find`・`stat`・`wc` 等）と Grep・Glob は数えない。plugin の file は、plugin の install 先の写しを開いても、plugin repository の file を開いても数える。

## 止められた時の直し方

止められると、理由の文が「Stop hook reported a problem」に続けて利用者の画面にも出る。理由の文は、外れた項目ごとに一行で、外れた論点と提示、外れた中身、決まりの在りかを書く。

1. 理由の文の、外れた項目の「決まり」を開いて読み直す。読み直さずに文面だけを直さない。
2. 外れた中身に応じて、議論の記録（重さの判定した回、前の作業の決定の節、案に出る名前の表、比べる基準の節）か、chat（記号、「比べる基準」の語）を直す。決まりの file を開いたかを照らされた時は、その file を開いて読み、当たる所を直す。
3. 答え直す。hook は照らし直す。

止めるのは、利用者の一つの発言に一度だけである。答え直した後も外れたまま残った時は、止めずに「tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: …」を画面に出す。論点を示す応答の見誤り（応答を待つ論点を名指しただけの報告等）は、何度答え直しても通らないため、一度で止める。

照らせない項目がある時（記録の最後の返答が `last_assistant_message` と違う、要約の境目が無いまま 50 MB を超える、repository の文脈に path の節が無い、議論の記録を読めない、script の誤り）は、止めずに「tumeda-dev の hook: 次の項目を照らせなかった: …」を画面に出す。照らせる項目は照らす。

hook が誤って止めると分かった時は、hook だけを止める手段を持たない。hook を入れた commit を戻すか直し、PATCH の版を出して plugin を更新する。

## 項目を足す時の手順

1. 外れたかが、文の形で決まるか、語の意味で決まるかを分ける。
   - 文の形で決まる（行の頭の記号、節の有無、表の有無）: script の項目にする。
   - 語の意味で決まる: hook で判断せず、決まりの file を最後の要約の後に開いたかを照らす項目にする。
2. 決まりの file の、決まりのそばに、hook がその決まりを照らすことを一行で書き、この file の項目の行へ link する。
3. この file の「項目の一覧」に行を足す。
4. script に項目を足し、`CHECK_ITEM_NAMES` に名前を足し、止める case と通す case の test を足す。
5. test で使う session の記録の行は、Claude Code が実際に書いた記録から形を写し、想像で作らない。
   - Claude Code は行に欄を足すことがあり、hook が止めた理由の行は `isMeta: true`・`rowSource: "hook"` を付けて書く。test の行の形が実物と違うと、test が通っても実際の session では外れる。
6. 新しい形の行を読む項目を足した時と、hook の設定（`claude-code.json`）を変えた時は、branch の plugin を `claude --plugin-dir <plugin の path>` で読ませた対話の session で一度動かす。その session の記録（`~/.claude/projects/` の下の、作業 directory ごとの jsonl）で、行の形と止めた回数を確かめる。
7. root の `README.md` と `.agents/skills/tumeda-dev-plugin-context.md` の全体 test の一覧は、test の file を足した時だけ足す。
