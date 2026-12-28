# Design: 引き渡された改善を取り込む（応答の終わりに chat を照らす hook と、hook で照らす示し方）

## 元の依頼内容

`escalate-plugin-skill-fix` の引き渡しによる。利用先 repository の一つの作業から引き渡された、hook と、hook で照らす示し方の改善 7 件と、群 1 から回された 1 項目（群 2）を plugin に取り込む。提案・具体例・根拠・合意の範囲は、同じ directory の [`handoff-input.md`](handoff-input.md) が持つ（利用先に固有の情報を抜いた物）。

- 1: 論点を示す chat を、返答の終わりに hook で決まりと照らし合わせる（重さを示す回で判定し直したか、議論の記録の file 名と番号を書いたか、推す案を「ok」で選べる答え方の文があるか）
- 2: 案が作る・変える物の種類ごとのカタログで、照らす既にある物を決めておき、開いたかと、既にある同じ種類の物と比べた結果の表を hook で照らす
- 3: 暗黙の婉曲表現（一般に見える語で、設計の中の一つの物を指す語）を、指す物を書かずに使わない
- 4: 論点を立てた時に、前の作業の決定を script が論点の題の語で引き、最初の案を示す前に読んだかを hook で照らす
- 5: 案が二つ以上ある提案では、比べる基準を利用者の言葉から挙げて書き、案ごとの違いをその基準で並べ、数には条件を同じ欄に書く
- 6: 選択肢の記号は打てる一文字に限り、問いが二つ以上ある時は、問いに 1/2/3、各問いの候補に a/b/c を付ける
- 7: データの例は table の行で、全部の列を（未定なら仮の）列の名前で示す
- 8: 種別が認識齟齬の論点の案に、件ごとの表と、手当ての各部分に効く件の欄があるかを、1 の hook が照らす

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 8 項目の中身は、元の作業で利用者と合意済みである。置き場と文面、hook の置き場、論点を示す chat の見分け方、止めた時の文面、Codex での扱いは未合意で、この作業で決める | [`handoff-input.md`](handoff-input.md) の「合意の範囲」と各件の「合意」。`escalate-plugin-skill-fix/SKILL.md` の「中身が元の作業で合意済みでも、plugin のどこに置くか……は未合意として扱う」 |
| hook は plugin に置く。plugin を有効にした利用先 repository のどこでも、Claude Code の応答の終わりのたびに動く | [`handoff-input.md`](handoff-input.md) の 1 の「合意」（plugin に Stop の hook を足し、三つを照らし合わせる形に、利用者が「OK」） |
| 群 3 の保留メモの照らす項目は、群 3 の作業でこの hook に足す。この作業の hook は、照らす項目を後から足せる形にする | [`handoff-input.md`](handoff-input.md) の「合意の範囲」（群の分け方と順に、利用者が「OK」） |
| Stop の hook は、その応答の中の道具の呼び出し（開いた file）と要約の境目を、session の記録（`transcript_path`）から読める。ただし書き込みが遅れることがある | [`spike/stop-hook-transcript/README.md`](spike/stop-hook-transcript/README.md)。Claude Code の hook の文書（記録は非同期に書かれ、最新の発言がまだ入っていないことがある） |
| 変えた skill・docs の契約は `scripts/verification/validate-plugin.mjs` の assertion で、script は node の test で確かめる | `.agents/skills/tumeda-dev-plugin-context.md` の「テスト方針」 |

---

## TL;DR

論点を示す chat は、facilitate-discussion の示し方から外れても、今は誰も照らさない。決まりの文を足しても、書き手が思い出して当てなければ効かなかった。

- plugin に Stop の hook を足す。応答の終わりに、その応答が論点を示す chat なら、chat と議論の記録と session の記録を、決まりに照らす。外れていれば止め、外れた所と決まりの在りかを返して、同じ応答の中で直させる。
- 照らす決まりを文書に置く。
  - 暗黙の婉曲表現: `referent_explicitness.md`
  - 比べる基準と選択肢の記号: `making_and_choosing_options.md`
  - データの例の型と仮の名前: 提案の型と `iteration.md`
  - 重さを判定した回: 議論の記録の雛形
- 論点の題の語で前の作業の決定を引く script を足す。案が作る物の種類ごとに、照らす既にある物のカタログも置く。どちらも、hook が「開いたか」を照らす。

---

## 完成後の姿

### 文書にまとめる知識と、その保ち方

**文書にする知識:**

- 暗黙知・散らばった知識・困りごと: 論点の示し方の決まり（一往復の数、file と番号、答え方の文、記号）は、facilitate-discussion の内部指示と think_standards に分かれてある。書き手が思い出して当てる前提で書かれ、要約を経た後や読み直した直後にも外れた。
  - 決まりに無かったこと:
    - 一般に見える語で設計の中の一つの物を指す語
    - 比べる基準を利用者の言葉から挙げること
    - 問いが三つの時の記号
    - データの例の形
    - 案が作る物の種類ごとに照らす既にある物
- 再び使える原則へ引き上げるもの: 各件の「提案」（[`handoff-input.md`](handoff-input.md) の 3・5・6・7 と 1 の重さの書き方、2 のカタログ、4 の前の決定の探し方）

**決まりの置き場と、照らす hook の項目:**

| 決まり | 置き場 | hook が照らすか |
| --- | --- | --- |
| 暗黙の婉曲表現を範囲に足し、指す物を同じ文に書き、層の名前で書き分ける（3） | `docs/documentation_standards/referent_explicitness.md`。「指示語の範囲」の箇条に「暗黙の婉曲表現」の一行と、利用者が依頼で使った語も設計で層が分かれた後のどの物を指すかまでは決めていないとする段落を足す。型4「一般に見える語で、設計の中の一つの物を指す」（指す物を同じ文に書き、名前が未定なら「名前は後の論点で決める」と添え、何を読んで何を返すか、どこへ入れて誰が取り出すかを書く）と型5「一つの語を、層の違う複数の物に使う」（層の名前で書き分ける）を足し、「該当しない例」に、フレームワークの専門用語をそのまま使う時と、語が一般の意味のままの時を足す。例は引き渡し入力の 3 の二件から利用先の固有の名前を抜いて書く（論点11） | この標準を最後の要約の後に開いたか（「カタログの項目（2 の 3）」の種類によらず開く標準。論点26）。語の意味は照らさない（論点31） |
| 比べる基準を利用者の言葉から挙げ、基準ごとの行で並べ、数に条件を書く（5） | `docs/think_standards/making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」。手順1 を、案が二つ以上ある提案では基準を「比べる基準」として書き、利用者の言葉から引いた基準（原文を添える）、問いの種類から決まる基準、書き手が足した基準の順に挙げる形にする。手順3 の後に、案ごとの違いを基準ごとの行で並べることと、数の条件を同じ欄に書くことの段落を足し、「やってしまいがちな行動」に引き渡し入力の 5 の二件とこの作業の論点3 の件を例として足す。提案の型の `compact-options.md`・`detailed-options.md` の template の頭に「##### 比べる基準」の節を足し、推奨の理由の行を「どの比べる基準で決めたかと共に」に直す（論点12） | 「比べる基準の項目（5 の 4）」（論点34） |
| 再発防止の案を、誤りが起きた場面から作って確かめる（8） | `facilitate-discussion/route-to-cause-owner.md` の「再発防止の案を、件ごとの表から作る」の節全体を、「再発防止の案を、誤りが起きた場面の一つずつから作る」に書き直す。防ぎたい誤りが起きた場面（仕組みの案なら、仕組みが防ぐはずの場面も）を一つずつ挙げ、誤った時の状態と何があれば変わったかを書き、案の各部分をどの場面で何を変えるかから作り、場面ごとに案があったら何が起きたかを書いて確かめる。表は記録の形とし、表を埋めることを考えたことと読む読み違えの形を足す。同じ file の 5 行目、`prevent-recurring-corrections.md` の 80・93 行目、validator を合わせる（論点33） | 「再発防止の案の項目（8）」（論点15） |
| 記号は打てる一文字。問いが二つ以上なら問いに 1/2/3、候補に a/b/c（6） | `docs/think_standards/making_and_choosing_options.md` の「補助: a/b/c または 1/2/3 で答えられる形式」。記号は打てる一文字（a〜z、1〜9）に限りローマ数字・丸数字を使わないこと、問いが二つ以上なら問いに 1/2/3・候補に a/b/c を付けて「1:a 2:c」で答えられるようにし、三つ目の系統を作らないこと、短い語で答えられるなら記号を付けないことの箇条と、三つ目の問いに i・ii・iii を付けた例のやってしまいがちな行動を足す（論点13） | 「記号の項目（6）」（論点13） |
| データの例は table の行で全部の列を、未定なら仮の名前で（7） | 提案の型 `facilitate-discussion/templates/proposal-sections/stored-data-rows.md`（保存されるデータを、行と全部の列で示す）を足し、型の一覧に一行足す。仮の名前の決まりは `iteration.md` の「提案または認識合わせを形にする」に段落で足す。task-design の `data.md` は変えない（論点14） | 「カタログの項目（2 の 3）」の 6 に、`proposal-sections/README.md` を足す（論点14） |
| 重さを、示す回で判定し直し、判定した回を書く（1） | `facilitate-discussion/templates/discussion_entry.md` の論点 metadata の `**重さ:**` の末尾に「判定した回: イテレーションI」、横展開の回の見出しの直後に「**横展開:** 論点M の応答で決まった修正を当てる」（論点9。文面は `round-trip.md` の「論点に重さを付ける」と合わせて書く） | 判定した回が示す回か、一往復の組が段ごとに示す数の内か、回を重ねた論点が他の論点と一緒に示されていないか（「重さの項目（1 の 1）」、論点9） |
| 前の決定を論点の題の語で script が引き、検討記録に入れる（4） | `facilitate-discussion/round-trip.md` の「根拠にする前例を探す」の 3 を、論点を立てた時に `scripts/search-past-decisions.mjs` を論点の題で走らせ、最初の回の検討記録に「過去の作業の決定（script で探した結果）」の節（探した語、件数、上位 10 件の使う・関係しない）を置き、語は足してよいが題の語を外さない形に書き換える。task-design の `SKILL.md` の PrepareStep 3 の手順2 の最後の箇条を、骨格を書く前に依頼の題で同じ script を走らせて上位 10 件を読み、倣う決定を「前提と根拠」の根拠に名指す形に書き換える（論点21・論点38） | 「過去の作業の決定（script で探した結果）」の節があるか、探した語が題の語を全部含むか、script を走らせ直した上位 10 件と節が同じか、10 行に使う・関係しないと理由があるか（「前の決定の項目（4 の 4）」、論点25） |
| 案が作る・変える物の種類ごとのカタログ（2） | plugin の開発の標準として、`docs/development_standards/development_flow/comparison_with_existing.md` に置き、`docs/development_standards/README.md` の `development_flow/` の一覧へ「案が新しい物を作る・既にある物の使い方を変える時、物の種類ごとに、比べる既にある物と読む標準を引き、比べた結果を案に書く。」の一行を足す（論点27）。repository ごとの path は repository の文脈（`.agents/skills/tumeda-dev-plugin-context.md`）に書く。facilitate-discussion は、議論を進めて記録する skill で開発に閉じていないため、カタログを持たない（論点3）。中身は下の「カタログの中身」、repository の path を書く節と各所からの指し方は「作業の流れと担当」の「カタログに沿って比べる流れ」（論点22） | hook が、案に出る名前の表、その往復で開いたか、比べた結果の表があるかを照らす（「カタログの項目（2 の 3）」、論点26） |
| hook が何を照らし、止められた時にどう直すか | `plugins/tumeda-dev/hooks/validate-topic-presentation.md`（hook の設定と script と同じ `hooks/` に置く。論点17）。facilitate-discussion の外の、hook の側の説明の file である。項目ごとに照らす物と決まりの在りかへの link を持ち、決まりの文は写さない。facilitate-discussion には、hook が照らすことと、止められたらこの file を読むことを一行で書く。照らす項目の決まりが四つの持ち主（facilitate-discussion、文書・思考・開発の標準）に分かれ、facilitate-discussion の中に置くと開発の標準の行を抱えるため（論点2）。置き場と名前は「文書以外に作るfileの中身」の「hook の file」（論点17） | — |
| 中身を足す前に、置き場の範囲に入るかを確かめる（`naming/core.md` の節から移す） | `docs/common_standard/content_placement_policy.md`（中身の置き場の規範。論点24）。開発（module、class、method）と文書（文書の群、文書、見出し）に同じ形で効く置き場の判断であるため。`naming/core.md` は節があった場所から link で指すだけにし、置き場を決める 6 か所（`docs/README.md` の「群の置き方」、`module.md`、`docs/development_standards/README.md` の module の行、doc-enricher の手順6、`documentation.md`、`prevent-recurring-corrections.md`）も新しい file を指す。naming の群の入口の説明二つから「名前の付いたものへ中身を足す場面」を外す（論点23） | — |

**カタログの中身（2）:** 冒頭に、案が新しい物を作る・既にある物の使い方を変える時は、一番近い前例一つでなく、既にある同じ種類の物の全体と比べ、比べた結果（「既にある同じ種類の物と比べた結果」の表）を案に書くことを、理由と失敗の例（利用先の固有の名前は抜く）を添えて書く。続けて、種類の表と使い方を置く（論点22）。カタログの文面と task-design 等の文面でも「カタログを当てる」と書かず、「カタログに沿って、既にある同じ種類の物を読んで比べる」のように、することを書く。

| 物の種類 | この種類に当てはまる時 | 比べる既にある物 | 読む plugin の標準 |
| --- | --- | --- | --- |
| table | 案に repository に無い table の名前が出る | 既にある table の定義の全体、model、行を消す処理 | `entity_modeling/` |
| 既にある列 | 案に既にある列の名前が出る | その列を足した migration と、その時の設計の記録 | — |
| module | 案に repository に無い module の名前が出る | domain の module の並び | `module.md`、`domain_driven_design/` |
| API の endpoint | 案に repository に無い endpoint の path が出る | routes、似た controller、endpoint を呼ぶ側の code | — |
| 処理の流れ | 論点の検討記録に書く「その論点の決定で変わる `design.md` の節」が操作フロー | 流れの各段が呼ぶ既にある処理（API の endpoint、command、job）の、受け取る値・返す値・動く所 | — |
| 新しい名前（どの種類の物でも） | 案に repository に無い名前が出る | 既にある物とは比べない | `naming/` の README から引く file |
| 既にある置き場（file・module・skill・文書） | 案が、既にある file・module・skill・文書へ中身を足す、または中身の置き場を選ぶ | 置き場の名前と入口の説明が約束する範囲、同じ並びの他の置き場の範囲 | `docs/common_standard/content_placement_policy.md`、`docs/documentation_standards/content_density.md`（論点46） |

- 一つの案が複数の種類に触れたら、触れた種類を全部当てる。
- 既にある物は、案を作る往復ごとに開く。plugin の標準は、最後の session の要約の後に一度開いていればよい。
- 「既にある同じ種類の物と比べた結果」の表には、新しい物ごとに、比べた既にある同じ種類の物と、名前・消し方・置いた理由が同じか違うかを並べる。
- 論点の検討記録に、その論点の決定で変わる `design.md` の節を書く（処理の流れの種類を見分けるため）。
- カタログに無い種類（例: 新しい外部 service、AI に渡す依頼文）は、書き手がその場で比べる既にある物を挙げ、検討記録に書く。

**内容を最新に保つ方法:** hook の側の説明の file を、照らす項目の一覧の正にする（論点20）。

- 説明の file は、項目ごとに、項目の名前、照らす物、決まりの在りか（決まりの file と見出しへの link）、止められた時の直し方を持ち、決まりの文は写さない。
- hook の script は、説明の file と同じ項目の名前で照らす。
- 各決まりの文のそばに、hook がその決まりを照らすことを一行で書き、説明の file の項目へ link する。決まりを直す人は、この一行で、hook も直す必要があることに気づく。
- `scripts/verification/validate-plugin.mjs` が、script の項目と説明の file の行が一対一か、説明の file の link 先の file と見出しがあるか、link 先の決まりの file に説明の file へ戻る一行があるかを照らす。
- 群 3 で項目を足す時は、決まりのそばの一行、説明の file の一行、script の項目とその test を足す。足す前に、外れたかが文の形で決まるか語の意味で決まるかを分け、意味で決まる項目は、決まりの file を最後の要約の後に開いたかを照らす項目にする（論点31）。説明の file の項目を足す時の手順に、この分け方を書く。
- 決まりの中身（使える記号の範囲等）と script の照らし方の食い違いは validator では止められず、決まりのそばの一行で気づかせる。

### 作業の流れと担当

**hook が応答の終わりに照らす流れ:**

```text
assistant の応答が終わる（Stop）
  → hook が動く（`.claude-plugin/plugin.json` の `hooks` が名指す `hooks/claude-code.json`。論点7・論点17）
  → 論点を示す chat か見分ける                     … 下の「論点を示す chat の見分け方」
      ├─ 違う → 何もせず終わる
      └─ そうだ → 照らす項目を順に当てる           … 項目と読む物は下の表
          │         照らせない項目は止めずに通し、照らせなかった項目と理由を利用者へ一行で知らせる（論点6）
          ├─ 外れが無い → 終わる
          └─ 外れがある
              ├─ この利用者の発言の後に、まだ止めていない → 止める（decision: block）  … 理由の文の形は下の「止めた時の理由の文」
              │    → assistant が決まりを読み直し、議論の記録と chat を直して答え直す
              │    → もう一度 Stop → hook が照らし直す
              └─ 既に一度止めた → 止めずに通し、外れたまま残った項目を利用者へ一行で知らせる（`systemMessage`）
```

- 担当: hook は照らして止めるだけで、議論の記録も chat も直さない。直すのは応答を書いた assistant である。
- 止めるのは、利用者の一つの発言に一度だけである（論点5）。session の記録で、最後の利用者の発言の後に、この hook が止めた理由の文（決まった書き出しで見分ける）が一つあれば、止めない。hook の入力の `stop_hook_active` だけで決めないのは、他の plugin の Stop の hook が続けさせた時も true になるためである。見誤り（応答を待つ論点を名指しただけの報告等）は何度答え直しても通らないため、一度で止めて代償を答え直し一回に抑え、残った外れは利用者に知らせる。止め続けると、Claude Code の上限の 8 回まで答え直しが並ぶ。

**照らす項目と、各項目が読む物:**

| 項目（この節の段落） | 当てる論点 | 読む物 |
| --- | --- | --- |
| 重さ（1 の 1） | 示した論点全部 | 議論の記録（`**重さ:**` の判定した回、示す回、横展開の印）、chat（一往復に示した論点の数） |
| 前の決定（4 の 4） | 示す回が 0 の論点 | 議論の記録（「過去の作業の決定（script で探した結果）」の節）、`search-past-decisions.mjs` の走らせ直し |
| カタログ（2 の 3）。データの例の型の一覧（7）を含む | 提案か認識合わせを示した論点 | 議論の記録（「案に出る名前と、比べた既にある物」の表）、chat と提案の code の形の名前、repository、session の記録（その往復と最後の要約の後に開いた file） |
| 比べる基準（5 の 4） | 案が二つ以上ある論点 | 議論の記録（「##### 比べる基準」の節）、chat、session の記録（最後の要約の後に開いた file） |
| 記号（6） | 示した論点全部 | chat（行の頭の記号） |
| 再発防止の案（8） | 種別が認識齟齬の論点 | session の記録（最後の要約の後に開いた file） |
| 意味で決まる項目（論点31） | 項目ごとの決まりのとおり | session の記録（最後の要約の後に開いた file） |

**止めた時の理由の文（論点18）:** 一行目を決まった書き出し「[tumeda-dev: 論点の示し方の照らし] 論点を示す chat が、次の決まりから外れた。」にし、この書き出しで一度止めたかを見分ける（論点5）。外れた項目ごとに一行で、外れた論点と提示（論点番号と提案番号）、外れた中身、決まりの在りか（file と見出し。説明の file の項目が指す link と同じ）を書き、最後に「直し方: <hooks の絶対 path>/validate-topic-presentation.md の「止められた時の直し方」を読み、外れた項目の決まりを開いて読み直し、議論の記録と chat を直して答え直す。」と書く。path は `${CLAUDE_PLUGIN_ROOT}` を解いた絶対 path にし、答え直す assistant がそのまま開けるようにする。利用者へ知らせる一行（`systemMessage`）は、外れたまま通した時を「tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: …」、照らせなかった時を「tumeda-dev の hook: 次の項目を照らせなかった: …」とし、項目の名前と論点番号を括弧で添える。

**論点を示す chat の見分け方:**

hook は、議論の記録で見分ける（`task-design-discussion` の論点1）。
示した論点は、応答を待つ提示（空の応答欄を持つ提案・認識合わせ）を持つ論点のうち、次のどちらかに当たる物である。
示した論点が一つでもあれば、その応答を論点を示す chat として、照らす項目を当てる。

1. その応答の中で書き換えられた議論の記録にある
2. chat が「論点N」で名指した。この session で書き換えた議論の記録にある物に限る

| 語 | hook が見る物 |
| --- | --- |
| 議論の記録 | `.design-records/` の下の、`## 論点N:` の見出しを持つ Markdown |
| 探す repository | hook の入力の `cwd` の repository と、session の記録の道具の呼び出しに出た絶対 path の repository |
| その応答の中で | file の更新時刻が、hook の入力の `prompt_id` を持つ、session の記録の最初の行の時刻より後 |
| この session で | file の更新時刻が、session の記録の最初の行の時刻より後 |
| 空の応答欄 | `#### 提案Iへのフィードバック（論点N）`・`#### 認識合わせIへの回答（論点N）` の見出しの後、次の見出しまでに本文が無い欄。以前の記録の見出しの形（`inspect-discussion.mjs` の `listResponses` が読む形）も読む |

`.design-records/` が無い repository では、何もせずすぐ終わる。
探す repository を `cwd` に限らないのは、作業 directory が利用先 repository のまま、plugin repository の議論の記録を書く作業があるためである。

chat の文字（「論点N」の語や答え方の文）だけでは見分けない。
照らしたい項目そのものが手掛かりになり、file 名も番号も書かずに示した chat ほど拾えないためである。
その代わり、議論の記録へ保存せずに示した chat は拾わない。
これは facilitate-discussion の不変条件（示す前に案と空の応答欄を保存する）の外であり、この hook が照らす対象ではない。

照らす項目は全部、論点を示す chat だけに当てる（論点4）。論点を示す chat の外の応答（締めくくりで提案を入れるかを問う、commit の計画に ok を問う等）は、文字でしか見分けられず、作業の報告を止める見誤りを足すため照らさない。そこに当たる決まりの文は、書き手が当てる。この範囲は暫定で、論点を示す chat の外の応答で照らす項目に当たる誤りを利用者に正されたら、当てる範囲を広げるかを問い直す。

**重さの項目（1 の 1）:** `facilitate-discussion/templates/discussion_entry.md` の `**重さ:**` の末尾に「判定した回: イテレーションI」を書き、横展開の回には、回の見出しの直後に「**横展開:** 論点M の応答で決まった修正を当てる」を置く（論点9）。hook は、示した論点ごとに次を照らす。

- 判定した回が、示す回（空の応答欄を持つ回）と同じか。
- その往復の組が、`round-trip.md` の「段ごとに示す数」の内か。
- 回を重ねた論点（示す回が 1 以上）が、他の論点と一緒に示されていないか。横展開の印があり、印が名指す元の論点も同じ往復に示されていれば、合わせて一つと数える。

横展開の印を置くのは、今の記録から横展開の回を見分けられず、印が無ければ、`round-trip.md` が認める横展開を止めるか、回を重ねた論点の数を照らさないかになるためである。

**前の決定の項目（4 の 4）:** hook は、初めて案か認識合わせを示す論点（示す回が 0）ごとに、次を照らす（論点25）。

- その回の検討記録に「過去の作業の決定（script で探した結果）」の節があるか（論点10）。
- 節の「探した語」が、論点の題から機械で取れる語を全部含むか。
- hook が「探した語」で前の決定を引く script を走らせ直し、上位 10 件が節の 10 行と同じか。
- 10 行の一つずつに「使う（…）」か「関係しない（…）」があり、括弧の中が空でないか。

節の形だけを照らすと、script を走らせずに、または題の語を外して走らせて節を埋められ、探すか・どの語で探すかを書き手が決める形（[`handoff-input.md`](handoff-input.md) の 4 の原因）が残るためである。書き手が足した語も「探した語」に書けば、同じ語で走らせ直すため止めない。走らせ直しの時間は、初めて案を示す論点がある応答にかかる（技術検証の Python の版で、plugin repository の `.design-records/` の Markdown 843 件で 1.5 秒、利用先 repository の 275 件で 0.5 秒。node の版は測っていない）。

**意味で決まる項目（論点31）:** 外れたかが語の意味で決まる項目（暗黙の婉曲表現、表の数に条件が書かれているか等）は、hook で判断しない。hook は、その項目の決まりの file を、最後の session の要約の後に開いたかを照らし、開いていなければ止める。判断は、開いた決まりで書き手がする。[`handoff-input.md`](handoff-input.md) の 3 の 4（件で正された語の一覧に当てて照らす）は、この形に替えた。

hook が防ぐはずの元の三件（人数の件、「口」の件、表の数の件）は、どれも決まりが無いか、読める状態に無い時に起きたためである。語の一覧は、正された語の繰り返しにしか効かない。hook から別の言語モデルを呼ぶ読み手は、元の件のどの原因にも当たらず、論点を示す応答ごとの呼び出しの代償だけが確かである。この扱いは暫定で、決まりの file を最後の要約の後に開いていた応答で、その決まりの外れを利用者に正された時に、書き手でない読み手（hook の script から `claude -p` で別の言語モデルを呼ぶ、または skill の手順で読み手の subagent を起こす）を足すかを問い直す。

- 照らす項目は、重さ（1）、カタログ（2。データの例の型の一覧（7）を含む）、前の決定（4）、比べる基準（5）、記号（6）、再発防止の案（8）の項目と、意味で決まる項目（3 等）で、この節のとおり

**記号の項目（6）:** 論点を示す chat の行の頭（空白、`- `、`**` の後を含む）に、ローマ数字の記号（`i.`・`ii.`・`iii.`・`iv.`・`v.` 等で後ろに空白が続くもの、または `ⅰ`〜`ⅹ`・`Ⅰ`〜`Ⅹ`）か丸数字（`①`〜`⑳`）があれば止める。`>` で始まる引用の行は照らさない。行の頭に限り後ろに空白を求めるのは「i.e.」で止めないため、引用の行を外すのは利用者の言葉を引いても止めないためである（論点13）。

**比べる基準の項目（5 の 4）:** 示した論点のうち、提案に案が二つ以上ある論点（`a.`・`b.` の形、`- **a.`、`##### a.` のどれかで始まる行が二つ以上）ごとに、提案に「##### 比べる基準」の節があり chat に「比べる基準」の語があるかと、`docs/think_standards/making_and_choosing_options.md` を最後の要約の後に開いたかを照らす。基準が利用者の言葉から引かれているか、数に条件が書かれているかは、意味で決まるため照らさない（論点34・論点31）。

**再発防止の案の項目（8）:** 示した論点のうち、種別が認識齟齬の論点の提案か認識合わせについて、`facilitate-discussion/route-to-cause-owner.md` を最後の session の要約の後に開いたかを照らし、開いていなければ止める（論点15）。表・列・欄の形は照らさない。表は場面を並べて見せる記録の形で、表を埋めても場面に当てて考えたことにならないためである（論点35）。場面を挙げたか、場面に当てて確かめたかは意味で決まり、決まりの file を開いたかで代える（論点31）。

**「開いた」の数え方:** hook が「その往復で開いたか」「最後の要約の後に開いたか」を照らす時は、session の記録の Read（`input.file_path`、一部だけ読んでも数える）と、file の path を含む Bash（`input.command`）を、その file を開いたと数える（論点8）。

- Bash は、同じ command の中で `名前=値` と置いた変数を展開し、先頭の `cd <dir>` の後の相対 path をその dir から解いてから、絶対 path か repository の root からの path で照らす。
- 中身を出さない command だけの Bash（`ls`、`find`、`stat`、`wc`、`test`、`mkdir`、`touch`、`cp`、`mv`、`rm`、`ln`、`chmod`、`du`）と、Grep・Glob は数えない。
- Read だけにしないのは、書き手が file の大半を Bash で読み（この作業の session の記録で Read 236 回、file を読む Bash 7,823 回）、Read だけでは読み方を変えさせるためである。path を script や loop の中で組んだ Bash は数えられず、その時は止められて path を書いて読み直す。

**前の決定を引く script の流れ（4）:** 論点を立てた時に、論点を立てた書き手が、repository の root で、今の作業の設計の記録の directory を除いて、その論点の題で script を走らせる。hook が走らせ直す時と同じ作業を除くためである。`--exclude` の相対 path は `--root` から解く（`implementation_review.md` の論点1）。task-design は、設計前調査で骨格を書く前に、依頼の題で走らせる。script は、題から機械で語を取り（書き手は語を足せるが外せない）、同じ repository の `.design-records/` 配下の議論の記録の「決定（論点N）」の節を、珍しい語ほど重く数えて並べ、上位 10 件は全文、11 件目からは一行ずつ出す。書き手は、その論点の最初の回の検討記録に「過去の作業の決定（script で探した結果）」の節を置き、探した語と当たった件数を書き、上位 10 件の一つずつに「使う（何に）」か「関係しない（理由）」を一行で書く（論点10）。分かち書きの道具を使わない語の取り方で要った決定に当たることは、技術検証で確かめた（[spike/prior-decision-search/README.md](spike/prior-decision-search/README.md)）。hook の照らし方は「前の決定の項目（4 の 4）」（論点25）

**カタログに沿って比べる流れ（2）:** 案を作る書き手が、案を作る往復で、カタログに沿って既にある同じ種類の物を読んで比べる。task-design は、facilitate-discussion へ渡す設計の文脈（`SKILL.md` の「`facilitate-discussion`へ渡す設計context」）に、カタログと repository の文脈の節を入れる。実装の後の feedback の議論（`tasklist-executor/implementation-feedback.md`）も、facilitate-discussion へ渡す物にカタログを入れる。facilitate-discussion は変えない（論点3）。種類ごとの、その repository での path（例: table なら schema の file、model の directory、table の作り方の指針）は、repository の文脈の雛形（`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`）の `## task-design` に足す新しい `###` の節に書く。同じ節の `### 基盤の参考実装` と同じく、読み方は開発の標準、repository ごとの事実は文脈が持つ形である。task-design の締めくくり（`wrap-up.md`）で、カタログに無い種類として検討記録に挙げた一覧があれば、種類と比べる物の型は plugin への改善の提案（`escalate-plugin-skill-fix`）に、repository の path は repository の文脈（`maintenance-plugin-context`）に足す。実装の終わりは、tasklist の雛形（`task-design/templates/tasklist.md`）の「実装の終わりの見直し」に task を足し、`tasklist-executor` を起動する側が、実行の記録の表の「（カタログに無い種類）」の行を同じ二か所へ足す（論点29）。`doc-enricher` に任せないのは、`doc-enricher` が repository の外（plugin）に置くべき知識を呼出し側へ返すだけで、plugin へ渡す手順が別に要るためである（論点22）。

**カタログの項目（2 の 3）:** 案を作る書き手が、案を作る回の検討記録に「案に出る名前と、比べた既にある物」の表（列: 名前、何の名前か、比べるために読んだ既にある物）を置き、新しい名前を全部と、使い方を変える既にある名前を一行ずつ並べる。「何の名前か」は、カタログの種類の名前、「〔種類〕（カタログに無い種類）」、「採らなかった案の名前」、「repository の外の名前」のどれかで書き、後の二つは読んだ物を「—」にできる。使い方を変える既にある名前は「既にある列（使い方を変える）」のように書き、hook はその行が要るかを見分けないが、行があれば開いたかを照らす。名前がどの種類かは書き手が決める（論点31）。hook は、示した論点ごとに次を照らす（論点26）。

- chat と示した提案に出る code の形の名前（`` ` `` で囲み、空白を含まない物）のうち、`.design-records/` の外の repository に無い物が、どれも表の「名前」にあるか。
- 表の行ごとに、比べるために読んだ既にある物をその往復で開いたか。カタログの種類の行は、repository の文脈の「新しい物と比べる、既にある物の path」の、その種類の path も開いたか（path が `/` で終われば、その下の file を一つでも開いたら数える）。
- 表の行ごとに、その種類の読む plugin の標準を最後の要約の後に開いたか。「repository の外の名前」の外の行があれば、`naming/README.md` も開いたか。
- カタログの種類の行があれば、提案に「既にある同じ種類の物と比べた結果」の表があるか。
- 「決定で変わる `design.md` の節」が操作フローなら、表に処理の流れの行があるか。
- 種類によらず、カタログの file、`referent_explicitness.md`、`everyday_wording.md`、提案の型の一覧（`facilitate-discussion/templates/proposal-sections/README.md`。論点14）を最後の要約の後に開いたか。

repository の文脈の雛形の `## task-design` に足す節は「新しい物と比べる、既にある物の path」で、列は「物の種類（カタログの種類の名前）」と「比べる既にある物の path」、節の頭の comment にカタログの file を名指す。repository の文脈にこの節や種類の行が無い時は、その path を照らせない項目として止めずに通し、知らせる（論点6）。

元の作業では、table の件で既にある物を照らしていないと正された後、同じ session の API の endpoint の件で、似た controller と呼ぶ側の code を読まずに案を示した。正されたことが読める状態でも外れたため、意味で決まる項目（論点31）と違い、その往復で開いたかまで照らす。`everyday_wording.md` を種類によらず開く標準に入れるのは、要約の後に開かないまま、ここだけの意味を載せた語（「当てた種類」）を永く使う形の名前にした、この作業の論点26 の提案0 の件による。代償は、新しい名前が出るたびに表へ一行ずつ書くことと、名前の種類の誤り・比べた結果の良し悪しを照らせないことである。

### runtime・設定・環境構築

- hook は Claude Code だけで動かす。設定は `hooks/hooks.json` に置かず、`.claude-plugin/plugin.json` の `hooks` で名指す file に置く（Codex は `hooks/hooks.json` を既定で読むが、この file は読まない）。Codex で設計の議論をするようになったら、`codex exec` の技術検証で Stop の hook への入力と記録の形を確かめてから足す（論点7）。設定の file の名前と script の置き場は「文書以外に作るfileの中身」の「hook の file」（論点17）

- hook が誤って止めると分かった時（論点42）: hook だけを止める手段は作らない。hook を入れた commit を戻すか直し、PATCH の版を出して plugin を更新する（`escalate-plugin-skill-fix` の [取り込みと反映](../../../../plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md)）。誤って止めても利用者の一つの発言に一度だけで、照らせない時と script の誤りでは止めないため、直した版を出すまでの害は、一つの発言ごとに答え直しが一回増えることと、画面に理由の文が出ることに留まる。環境変数で止める形は、settings の `env` の値が hook に届くかの技術検証と、script の分岐・test が増えるため採らない。settings の `disableAllHooks` は利用先 repository の他の hook も止め、plugin を止めると skill も使えなくなる。
- hook が照らせない時（論点6）: 照らせる項目は照らし、照らせない項目は止めずに通して、照らせなかった項目と理由を利用者へ一行で知らせる（論点5 と同じ `systemMessage`）。
  - session の記録の書き込みが遅れた時（記録の最後の返答が `last_assistant_message` と一致しない）は、待って読み直さず、記録を読む項目を照らせない時として扱う。技術検証の一回では遅れは出なかった。この扱いは暫定で、知らせが度々出るようなら、読み直しを足すかを問い直す。
  - 議論の記録が読めない時（見出しの形が崩れている、読む権限が無い）は、議論の記録を読む項目を照らせない時として扱う。
  - script の誤りは script 自身が捕まえて知らせる。捕まえられずに落ちた時は、Claude Code が hook の誤りとして扱い、止めない。
  - 止めないのは、どの時も書き手が議論の記録や chat を直しても照らせるようにならず、止めれば答え直しが一回増えるだけのためである。
- 応答のたびの負荷（論点39）: session の記録は、末尾から 1 MB ずつ遡り、最後の要約の境目の行（`type` が `system`、`subtype` が `compact_boundary`）で読むのを止める。要約が無ければ file の頭まで読み、50 MB 遡っても境目に着かなければ、記録を読む項目を照らせない時として扱う。`hooks/claude-code.json` の Stop の hook に `"timeout": 30` を置き、過ぎた時は Claude Code が hook の誤りとして扱って止めない。225 MB の記録で、境目までの 5.2 MB を読むのに 0.14〜0.24 秒、全体を読むと 10.6 秒だった（[spike/hook-load/README.md](spike/hook-load/README.md)）。

- 利用者への知らせ方（論点5・論点6）: 止めない Stop の hook の `systemMessage` は、答え直した返答の下に「Stop says:」に続けて利用者の画面に出る。止めた時の理由の文（`reason`）も、「Stop hook reported a problem」に続けて利用者の画面に出るため、理由の文（論点18）は答え直す assistant と利用者の両方が読む（[spike/system-message-visibility/README.md](spike/system-message-visibility/README.md)。Claude Code 2.1.358 で一回試した）。

### 文書以外に作るfileの中身

**hook の file（論点17）:** plugin の直下に `hooks/` を作る。`hooks/hooks.json` は置かない（Codex が既定で読むため。論点7）。

```text
plugins/tumeda-dev/
├── .claude-plugin/plugin.json             "hooks": "./hooks/claude-code.json" を足す
├── .codex-plugin/plugin.json              変えない
└── hooks/
    ├── claude-code.json                   Claude Code の hook の設定。Stop で下の script を呼ぶ
    ├── validate-topic-presentation.mjs    hook の script（論点を示す chat を照らす）
    ├── validate-topic-presentation.test.mjs
    └── validate-topic-presentation.md     照らす項目の一覧と、止められた時の直し方
```

- `claude-code.json` は、最上位に `hooks` の key を持ち、Stop の command の hook を一つ持つ。script は `"command": "node"`、`"args": ["${CLAUDE_PLUGIN_ROOT}/hooks/validate-topic-presentation.mjs"]` の形で呼ぶ（path を含む hook は `command` と `args` に分けて書く形を、Claude Code の hook の文書が勧める）。
- `scripts/verification/validate-plugin.mjs` は、`plugin.json` の `hooks` が名指す file があることと、`plugins/tumeda-dev/hooks/hooks.json` が無いことを照らす。後の作業者が Claude Code の慣習に倣って `hooks/hooks.json` を作ると、Codex が読むためである。
- 全体の test の一覧（root の `README.md` の「変更時の検証と前提」と、`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」）に、`node --test plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` を足す。
- `hooks/` に置くのは、plugin の直下の `scripts/` が skill の手順が呼ぶ共用の script の置き場で、Claude Code が呼ぶ hook と役割が違うためである。名前の `validate-topic-presentation` は、照らす範囲（論点を示す chat だけ）を表し、照らす script の `validate-` と揃う。

**前の決定を引く script（論点10・論点38）:** `plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/search-past-decisions.mjs` と `search-past-decisions.test.mjs`。node の標準の module だけで書く。中身は「作業の流れと担当」の「前の決定を引く script の流れ（4）」のとおりである。

**配布 version（論点16）:** MINOR を上げて `10.6.0` にする。`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の `tumeda-dev` の `version`、`scripts/verification/validate-plugin.mjs` の `expectedRelease` を揃える。以前の版の成果物を読めなくする変更は無いため、`breaking_changes/` の記録は作らない。

**hook の script の組み立て（論点40）:** `hooks/validate-topic-presentation.mjs` は、次の順で照らす。

```text
1. 標準入力の JSON を読む（transcript_path、cwd、prompt_id、last_assistant_message）
2. session の記録を、末尾から最後の要約の境目まで読む（論点39）
   記録の最後の返答が last_assistant_message と違えば、記録を読む項目を照らせないとする（論点6）
3. 探す repository を決める（cwd の repository と、記録の道具の呼び出しに出た絶対 path の repository）
   どれにも .design-records/ が無ければ、何も出さずに終わる
4. 示した論点を見分ける（「作業の流れと担当」の「論点を示す chat の見分け方」）。無ければ、何も出さずに終わる
5. 照らす項目を、「照らす項目と、各項目が読む物」の表の順に当て、外れと照らせない項目を集める
6. 出す（終了 code はいつも 0）
   - 外れがあり、最後の利用者の発言の後にまだ止めていない → {"decision":"block","reason":…}
     reason は「止めた時の理由の文」の形。照らせない項目があれば、末尾に「照らせなかった項目: …」の一行を足す
   - 外れがあり、既に一度止めた → 「答え直した後も、…」の systemMessage
   - 外れが無く、照らせない項目がある → 「次の項目を照らせなかった: …」の systemMessage
   - どれでもない → 何も出さない
7. 1〜6 の途中で script の誤りが起きたら捕まえ、「次の項目を照らせなかった: 全部（script の誤り: …）」の systemMessage を出す
```

- 議論の記録を読む処理は、`facilitate-discussion/scripts/inspect-discussion.mjs` の `resolveDiscussion` と `listResponses` を import して使い、hook の中に書き直さない。task-design の `validate-wrap-up-review.mjs` が同じ `listResponses` を import している前例に倣い、記録の見出しの形を読む処理を一か所に保つ。
- 前の決定を引く script は、探す処理を関数として export し、hook はそれを import して呼ぶ。
- script は、照らす項目の名前の一覧を定数として export する。validator は、この一覧と説明の file の行を照らし合わせる（論点20）。
- 入口は `inspect-discussion.mjs` と同じ形にし、照らす処理を、入力の JSON と読む物の場所を受け取る関数として export する。file の末尾で、直接走らせた時だけ標準入力を読んでその関数を呼ぶ。定数と関数の名前と項目の名前は、[`tasklist.md`](tasklist.md) の「この tasklist で決める名前と形」で決めた。
- 照らせない項目を、止める時に `systemMessage` で別に出さず `reason` の末尾へ足すのは、技術検証で `reason` も利用者の画面に出ると分かり、`decision` と `systemMessage` を一つの出力に並べた時の見え方は確かめていないためである。

**test の case（論点40）:** `validate-topic-presentation.test.mjs` は、`inspect-discussion.test.mjs` と同じく `node:test` と、一時の directory に置いた議論の記録と session の記録で組む。

| 何を確かめるか | case |
| --- | --- |
| 照らす項目ごと | 項目ごとに、外れて止める case を一つ以上と、外れずに通す case を一つ以上 |
| 論点を示す chat でない | 空の応答欄を持つ論点が無い応答で、何も出さない |
| `.design-records/` が無い | 探す repository のどれにも無い時、何も出さない |
| 一度だけ止める | 最後の利用者の発言の後に、決まった書き出しの理由の文が既にある時、止めずに `systemMessage` を出す |
| 照らせない時 | 記録の最後の返答が `last_assistant_message` と違う時、記録を読む項目を照らせないとして知らせ、他の項目は照らす |
| 記録を遡る上限 | 要約の境目が無いまま 50 MB を超える記録で、記録を読む項目を照らせないとする |
| script の誤り | 照らす途中で誤りが起きた時、終了 code 0 で `systemMessage` を出す |

---

## 要件（Requirements）

### MUST（必達）

- [`handoff-input.md`](handoff-input.md) の 1〜8 の中身を、元の作業で合意した形で取り込む。この作業の議論で利用者と合意して替えた所は、その決定のとおりにする（hook が語の意味で判断する照らし方は、決まりの file を開いたかを照らす形に替えた（論点31）。8 の再発防止の案の作り方は、誤りが起きた場面の一つずつから作る形に替えた（論点33））
- hook は、論点を示す chat でない応答では何もしない
- hook は照らして止めるだけで、議論の記録も chat も書き換えない
- hook が止めるのは、利用者の一つの発言に一度だけである（論点5）
- 照らせない項目では止めず、照らせなかった項目と理由を利用者へ知らせる。script の誤りでも止めない（論点6）
- hook は Claude Code だけで動き、Codex が読む `hooks/hooks.json` を置かない（論点7・論点17）
- 一回の照らしは 30 秒の内に終わり、session の記録は最後の要約の境目までしか読まない（論点39）
- hook の script と前の決定を引く script は、node の標準の module だけで書き、外の package に頼らない。plugin は `package.json` を持たず、利用先で package を入れる手順が無いためである（論点10・論点41）
- 照らす項目の一覧（説明の file）と、script の項目と、決まりのそばの一行が、一対一で揃う。validator が照らす（論点20）

### 非目標

- chat の中身が読めるか（推す案の判断に要る中身が載っているか、語や問いが読めるか）は照らさない。機械では照らし合わせられないため（[`handoff-input.md`](handoff-input.md) の 1）
- 英語の文は照らさない。指示が効かない構造上の問題として、群 1 で `doc-enricher` の手順5 に入れた分け方で取り合わない（同 1）
- 群 3 の保留メモの照らす項目は、この作業で hook に足さない。群 3 の作業で足す（同「合意の範囲」）

### 受け入れ基準

- 引き渡し入力の 1〜8 が、議論の記録の論点1〜論点44 の決定の置き場と文面で入っている。
- `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。`test-task-design-handoff.mjs`、`inspect-discussion.test.mjs`、`validate-wrap-up-review.test.mjs`、`test-cloud-environment-recovery.mjs`、新しい二つの test（`validate-topic-presentation.test.mjs`、`search-past-decisions.test.mjs`）が通る。
- hook の test が、論点40 の case を全部持つ。前の決定を引く script の test が、技術検証（[spike/prior-decision-search/README.md](spike/prior-decision-search/README.md)）で試した三つの題で、要った決定が上位 10 件に入ることを確かめる。
- この作業の session の記録に、hook の照らす関数を走らせ、30 秒の内に終わる。かかった時間を tasklist の実施の記録に書く。
- branch の plugin を `claude --plugin-dir` で読ませた対話の session（tmux の中、Haiku 5.5、一時の directory に置いた議論の記録）で、行の頭にローマ数字の記号を置いて論点を示した応答が一度だけ止められて理由の文が画面に出ること、答え直した応答は止められないこと、論点を示さない応答には何も出ないことを確かめる。走らせる前に利用者の承認を取る。インストール済みの同じ名前の plugin と並んで読めなければ、plugin を更新した後に同じことを確かめる。
- 起点の具体例以外の具体例二つ（うち一つは当てはまらないはずのもの）に、新しい決まり（比べる基準、記号、データの例、カタログ、再発防止の案を場面から作る、暗黙の婉曲表現）を当てた結果を、検証の記録 `check-new-rules-on-other-cases.md` に書く。
- 変えた md に `document-review` を通し、編集後の `skill-update-review` の結果を `skill-update-review.md` に残す。
- 配布 version の宣言 4 箇所と `expectedRelease` が `10.6.0` で揃う。plugin を更新した後、hook が誤って止めると分かった時は、論点42 の戻し方で直す。

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 論点を示す chat の見分けを誤る（拾い漏れ、関係ない応答を止める） | 議論の記録の空の応答欄で見分け、chat の文字に頼らない（「作業の流れと担当」の「論点を示す chat の見分け方」）。応答を待つ論点を名指しただけの報告は止めることがあり、止め続けない扱いは、利用者の一つの発言に一度だけ止め、答え直した後は止めずに知らせる（論点5） |
| session の記録の書き込みが遅れ、開いた file を見落として誤って止める | 記録の最後の返答が `last_assistant_message` と一致しない時は、記録を読む項目を照らせない項目として止めずに通し、利用者へ一行で知らせる（論点6。暫定で、知らせが度々出るなら読み直しを足すかを問い直す） |
| 止め続けて応答が終わらない | 一つの利用者の発言の後に一回だけ止め、答え直した後も外れていれば通して `systemMessage` で知らせる（論点5） |
| 決まりの文と hook の照らし方が食い違う | hook の説明の file を項目の一覧の正にし、決まりのそばに hook が照らすことを一行書き、`validate-plugin.mjs` が項目・link・戻る一行を照らす。中身の食い違いは決まりのそばの一行で気づかせる（論点20） |
| Codex で議論を続けた時に照らされない | hook は Claude Code だけで動かす。Codex で設計の議論をするようになった時を見直す条件として hook の説明に書き、その時に Codex の技術検証から足す（論点7） |

---

## （付録）前提とする既存仕様

- plugin の hook: 今は持たない。manifest（`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.codex-plugin/plugin.json`）は skills だけを並べる
- think-through を毎ターン差し込む hook: 利用先ごとに `.claude/hooks/` に置き、plugin も `AGENTS.md` の見本も持たない（`initialize-repository-for-plugin/SKILL.md` の「このskillが受け持たない物」。`validate-plugin.mjs` は見本に `.claude/hooks/` が入らないことを照らす）
- `facilitate-discussion/round-trip.md`: 重さの付け方、段ごとに示す数、根拠にする前例を探す（書き手が論点の語で探す）、答え方の文と答え方の行の形
- `facilitate-discussion/templates/discussion_entry.md`: `**重さ:**` は「段（中・大の観点: 理由。他は小）」で、判定した回を持たない
- `facilitate-discussion/scripts/inspect-discussion.mjs`: 議論の記録の解決・読取・検査・`listResponses`（答え方の行の形の見分け）を持つ
- `facilitate-discussion/templates/proposal-sections/README.md`: 提案の表示の型の一覧。データの例の型は無い
- `docs/documentation_standards/referent_explicitness.md`: 「指示語の範囲」はこそあど言葉、抽象名、system 内部語、主語省略
- `docs/think_standards/making_and_choosing_options.md`: 「補助: a/b/c または 1/2/3」は二つの系統だけを定める。「補助: 提案には……」の手順1 は基準を挙げるが、提案に出させない
- task-design の PrepareStep 3 の手順2: 同じ主題の過去の決定を、書き手が主題の語で探す

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

論点43 の合意の後、論点44 の決定のとおり、skill-creator で一続きに適用した（eval と description の最適化は行わない）。どの変更の後も `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を返し、適用を終えた後に、引き継ぎの test、議論の記録の helper と締めくくりの script の test（42 件中 41 件 pass、1 件 skip、fail 0）、cloud の復帰の test（pass 20、fail 0）が通った。変えた md には `document-review` を当てた（指摘一件を直した。下の表）。編集後の `skill-update-review` の結果は [`skill-update-review.md`](skill-update-review.md) の「編集後」にある。

| 対象 | 適用した中身 | validation | 参照するdesign section |
| --- | --- | --- | --- |
| `docs/documentation_standards/referent_explicitness.md`（論点11） | 範囲の一行「暗黙の婉曲表現」と依頼の語の段落、型4・型5、該当しない例二つ。「上記二つ」を「上記の例」に直した | validator、`document-review` | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |
| `docs/think_standards/making_and_choosing_options.md`（論点12・論点13）、提案の型 `compact-options.md`・`detailed-options.md`（論点12） | 「補助: 提案には…」の手順1 の三つの段、手順3 の並べ方と数の条件、読み違えの形。「補助: a/b/c…」の記号の二つの箇条と読み違えの形。型の頭の「比べる基準」の節、推奨の理由の行、決まりの在りかの一文 | validator、`document-review` | 同上 |
| `facilitate-discussion/route-to-cause-owner.md`（論点33）、`task-design/prevent-recurring-corrections.md`（論点33・論点36）、`scripts/verification/validate-plugin.mjs` | 「再発防止の案を、誤りが起きた場面の一つずつから作る」の節と 5 行目。「件」「手当て」の書き直しと節への link。validator の照らす文 | validator、`document-review` | 同上 |
| 提案の型 `stored-data-rows.md`（新規）、型の一覧の一行、`facilitate-discussion/iteration.md`（論点14） | 型の中身、一覧の行、仮の名前の段落 | validator、`document-review` | 同上 |
| `facilitate-discussion/templates/discussion_entry.md`、`round-trip.md`（論点9） | `**重さ:**` の判定した回、回の骨子の横展開の印と置く条件、「判定し直す時点」と「回を重ねた論点と横展開」の文 | validator（保存形の照らしを含む）、`document-review` | 同上 |
| カタログ `docs/development_standards/development_flow/comparison_with_existing.md`（新規）、`docs/development_standards/README.md`、task-design の `SKILL.md`、`tasklist-executor/implementation-feedback.md`、repository の文脈の雛形、`wrap-up.md`、tasklist の雛形（論点22・論点26〜論点29） | カタログの全文、群の一覧の行と file 数、設計の文脈の一行、渡す物の一文、雛形の節、締めくくりと実装の終わりの見直しの段 | validator（維持規律の件数を含む）、`document-review`（「その一覧」が何を指すかを書き直した） | [作業の流れと担当](#作業の流れと担当) |
| `docs/common_standard/content_placement_policy.md`（新規）、`naming/core.md`、置き場を決める 6 か所、naming の群の入口の説明二つ、`docs/README.md`、validator、この repository の文脈の置き場所の一覧と「開発規約」（論点23・論点24） | 節を新しい file へ移し、`naming/core.md` の節を link だけにした。指していた所を新しい file へ向けた。文脈の二つの一覧への一行は `maintenance-plugin-context` で足した | validator、移す前の文が全部移ったことを [`content-placement-move-ledger.md`](content-placement-move-ledger.md) で確かめた、`document-review` | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |
| カタログの「既にある置き場」の行（論点46）、`docs/think_standards/making_and_choosing_options.md`（論点47） | 「読む plugin の標準」の欄に `content_density.md` を足した。「補助: 調べる前に、その調べで案のどこが変わるかを書く」の節を足した。どちらも締めくくりの確認の子論点で決めた | validator、`document-review`（指摘なし） | 前提と根拠、カタログの項目（2 の 3） |

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

| 対象 | 掲載理由 | 参照するdesign section |
| --- | --- | --- |
| `hooks/claude-code.json`、`hooks/validate-topic-presentation.mjs`・`.test.mjs`・`.md`、`.claude-plugin/plugin.json` の `hooks` | plugin に入って利用者の session で走る hook を作り、test で正しさを確かめる | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `facilitate-discussion/scripts/search-past-decisions.mjs` と test、`round-trip.md` の「根拠にする前例を探す」の 3 と task-design の `SKILL.md` の PrepareStep 3 の手順2 の書き換え（4。論点21） | plugin に入って利用者の作業で走る command を作り、test で確かめる。書き換えた文は、この script を名指すため、script と同じ時に入れる | 同上 |
| 各決まりの file のそばの hook への一行、facilitate-discussion の `SKILL.md` の一行（論点2）、`validate-plugin.mjs` の、項目の一対一・link 先・戻る一行・`hooks/hooks.json` が無いこと・`plugin.json` の `hooks` が名指す file があることを照らす処理（論点17・論点20） | 上の hook と同じ変更で揃える。項目の名前は [`tasklist.md`](tasklist.md) の「この tasklist で決める名前と形」で決めた（論点20） | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |
| 全体 test の一覧（root の `README.md` の「変更時の検証と前提」、`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」） | 上の test を足す | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| 配布 version の `10.6.0`（宣言 4 箇所と `expectedRelease`。論点16） | 上の hook と script を入れた後の配布に揃える | 同上 |

