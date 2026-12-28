# Design: 引き渡された改善を取り込む（応答の終わりに chat を照らす hook と、hook で照らす示し方）

## 元の依頼内容

`escalate-plugin-skill-fix` の引き渡しによる。利用先 repository の一つの作業から引き渡された、hook と、hook で照らす示し方の改善 7 件と、群 1 から回された 1 項目（群 2）を plugin に取り込む。提案・具体例・根拠・合意の範囲は、同じ directory の [`handoff-input.md`](handoff-input.md) が持つ（利用先に固有の情報を抜いた物）。

- 1: 論点を示す chat を、返答の終わりに hook で決まりと照らし合わせる（重さを示す回で判定し直したか、議論の記録の file 名と番号を書いたか、推す案を「ok」で選べる答え方の文があるか）
- 2: 案が作る・変える物の種類ごとのカタログで、照らす既にある物を決めておき、開いたかと対応の表を hook で照らす
- 3: 暗黙の婉曲表現（一般に見える語で、設計の中の一つの物を指す語）を、指す物を書かずに使わない
- 4: 論点を立てた時に、前の作業の決定を script が論点の題の語で引き、最初の案を示す前に読んだかを hook で照らす
- 5: 案が二つ以上ある提案では、比べる基準を利用者の言葉から挙げて書き、案ごとの違いをその基準で並べ、数には条件を同じ欄に書く
- 6: 選択肢の記号は打てる一文字に限り、問いが二つ以上ある時は、問いに 1/2/3、各問いの候補に a/b/c を付ける
- 7: データの例は table の行で、全部の列を（未定なら仮の）列の名前で示す
- 8: 種別が認識齟齬の論点の案に、件ごとの表と、手当ての各部分に効く件の欄があるかを、1 の hook が照らす

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 8 項目の手当ての中身は、元の作業で利用者と合意済みである。置き場と文面、hook の置き場、論点を示す chat の見分け方、止めた時の文面、Codex での扱いは未合意で、この作業で決める | [`handoff-input.md`](handoff-input.md) の「合意の範囲」と各件の「合意」。`escalate-plugin-skill-fix/SKILL.md` の「中身が元の作業で合意済みでも、plugin のどこに置くか……は未合意として扱う」 |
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
| 暗黙の婉曲表現を範囲に足し、指す物を同じ文に書き、層の名前で書き分ける（3） | `docs/documentation_standards/referent_explicitness.md`。「指示語の範囲」の箇条に「暗黙の婉曲表現」の一行と、利用者が依頼で使った語も設計で層が分かれた後のどの物を指すかまでは決めていないとする段落を足す。型4「一般に見える語で、設計の中の一つの物を指す」（指す物を同じ文に書き、名前が未定なら「名前は後の論点で決める」と添え、何を読んで何を返すか、どこへ入れて誰が取り出すかを書く）と型5「一つの語を、層の違う複数の物に使う」（層の名前で書き分ける）を足し、「該当しない例」に、フレームワークの専門用語をそのまま使う時と、語が一般の意味のままの時を足す。例は引き渡し入力の 3 の二件から利用先の固有の名前を抜いて書く（論点11） | TBD: 語の一覧と、近くに code の名前か「名前は後の論点で決める」があるか。標準を最後の要約の後に開いたか |
| 比べる基準を利用者の言葉から挙げ、基準ごとの行で並べ、数に条件を書く（5） | TBD: `docs/think_standards/making_and_choosing_options.md` の「補助: 提案には、相手が答えるのに要る情報を全て載せる」の手順1 との関係 | TBD: 案が二つ以上の chat に「比べる基準」があるか、表の数に条件があるか |
| 記号は打てる一文字。問いが二つ以上なら問いに 1/2/3、候補に a/b/c（6） | TBD: 同じ file の「補助: a/b/c または 1/2/3 で答えられる形式」 | TBD: ローマ数字・丸数字の記号 |
| データの例は table の行で全部の列を、未定なら仮の名前で（7） | TBD: `facilitate-discussion/templates/proposal-sections/` の新しい型の file 名、`iteration.md` の「提案または認識合わせを形にする」、`outcome-sections/data.md` との分け方 | TBD: 提案の型の一覧を最後の要約の後に開いたか |
| 重さを、示す回で判定し直し、判定した回を書く（1） | TBD: `facilitate-discussion/templates/discussion_entry.md` の論点 metadata の `**重さ:**` の形 | TBD: 判定した回が示す回か、`round-trip.md` の段ごとの数の内か |
| 前の決定を論点の題の語で script が引き、検討記録に入れる（4） | TBD: `round-trip.md` の「根拠にする前例を探す」の 3 と、task-design の PrepareStep 3 の手順2 の書き換え | TBD: 当たった決定を開いたか、関係しない理由を書いたか |
| 案が作る・変える物の種類ごとのカタログ（2） | plugin の開発の標準として、`docs/development_standards/development_flow/` の新しい file に置き、`docs/development_standards/README.md` の「収録している標準」へ一行足す。repository ごとの path は repository の文脈（`.agents/skills/tumeda-dev-plugin-context.md`）に書く。facilitate-discussion は、議論を進めて記録する skill で開発に閉じていないため、カタログを持たない（論点3）。中身は下の「カタログの中身」、repository の path を書く節と各所からの指し方は「作業の流れと担当」の「カタログを当てる流れ」（論点22）。TBD: file の名前（論点27）、種類「置き場」を足すか（論点28） | TBD: 当たる種類の物をその往復で開いたか、対応の表があるか |
| hook が何を照らし、止められた時にどう直すか | `plugins/tumeda-dev/hooks/validate-topic-presentation.md`（hook の設定と script と同じ `hooks/` に置く。論点17）。facilitate-discussion の外の、hook の側の説明の file である。項目ごとに照らす物と決まりの在りかへの link を持ち、決まりの文は写さない。facilitate-discussion には、hook が照らすことと、止められたらこの file を読むことを一行で書く。照らす項目の決まりが四つの持ち主（facilitate-discussion、文書・思考・開発の標準）に分かれ、facilitate-discussion の中に置くと開発の標準の行を抱えるため（論点2）。TBD: 置き場と名前（論点17） | — |
| 中身を足す前に、置き場の範囲に入るかを確かめる（`naming/core.md` の節から移す） | `docs/common_standard/content_placement_policy.md`（中身の置き場の規範。論点24）。開発（module、class、method）と文書（文書の群、文書、見出し）に同じ形で効く置き場の判断であるため。`naming/core.md` は節があった場所から link で指すだけにし、置き場を決める 6 か所（`docs/README.md` の「群の置き方」、`module.md`、`docs/development_standards/README.md` の module の行、doc-enricher の手順6、`documentation.md`、`prevent-recurring-corrections.md`）も新しい file を指す。naming の群の入口の説明二つから「名前の付いたものへ中身を足す場面」を外す（論点23） | — |

**カタログの中身（2）:** 冒頭に、案が新しい物を作る・既にある物の使い方を変える時は、一番近い前例一つでなく、既にある同じ種類の物の全体と照らし、照らした結果（対応の表）を案に書くことを、理由と失敗の例（利用先の固有の名前は抜く）を添えて書く。続けて、種類の表と当て方を置く（論点22）。

| 種類 | 当てる時 | 照らす既にある物 | 当たる plugin の標準 |
| --- | --- | --- | --- |
| table | 案に repository に無い table の名前が出る | 既にある table の定義の全体、model、行を消す処理 | `entity_modeling/` |
| 既にある列 | 案に既にある列の名前が出る | その列を足した migration と、その時の設計の記録 | — |
| module | 案に repository に無い module の名前が出る | domain の module の並び | `module.md`、`domain_driven_design/` |
| API の口 | 案に repository に無い口の path が出る | routes、似た controller、口を呼ぶ側の code | — |
| 処理の流れ | 論点の検討記録に書く「その論点の決定で変わる design の節」が操作フロー | 流れの各段が呼ぶ既にある処理（API の口、command、job）の、受け取る値・返す値・動く所 | — |
| 名前 | 案に repository に無い名前が出る | 既にある物は照らさない | `naming/` の README から引く file |

- 一つの案が複数の種類に触れたら、触れた種類を全部当てる。
- 既にある物は、案を作る往復ごとに開く。plugin の標準は、最後の session の要約の後に一度開いていればよい。
- 対応の表には、新しい物ごとに、照らした既にある同じ種類の物と、名前・消し方・置いた理由が同じか違うかを並べる。
- 論点の検討記録に、その論点の決定で変わる design の節を書く（処理の流れの種類を見分けるため）。
- カタログに無い種類（例: 新しい外部 service、AI に渡す依頼文）は、書き手がその場で照らす既にある物を挙げ、検討記録に書く。

**内容を最新に保つ方法:** hook の側の説明の file を、照らす項目の一覧の正にする（論点20）。

- 説明の file は、項目ごとに、項目の名前、照らす物、決まりの在りか（決まりの file と見出しへの link）、止められた時の直し方を持ち、決まりの文は写さない。
- hook の script は、説明の file と同じ項目の名前で照らす。
- 各決まりの文のそばに、hook がその決まりを照らすことを一行で書き、説明の file の項目へ link する。決まりを直す人は、この一行で hook も直す要ることに気づく。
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
      └─ そうだ → 照らす項目を順に当てる           … TBD: 項目と、各項目が読む物（chat / 議論の記録 / session の記録）
          │         照らせない項目は止めずに通し、照らせなかった項目と理由を利用者へ一行で知らせる（論点6）
          ├─ 外れが無い → 終わる
          └─ 外れがある
              ├─ この利用者の発言の後に、まだ止めていない → 止める（decision: block）  … TBD: reason の形（外れた所、決まりの file と節）
              │    → assistant が決まりを読み直し、議論の記録と chat を直して答え直す
              │    → もう一度 Stop → hook が照らし直す
              └─ 既に一度止めた → 止めずに通し、外れたまま残った項目を利用者へ一行で知らせる（`systemMessage`）
```

- 担当: hook は照らして止めるだけで、議論の記録も chat も直さない。直すのは応答を書いた assistant である。
- 止めるのは、利用者の一つの発言に一度だけである（論点5）。session の記録で、最後の利用者の発言の後に、この hook が止めた理由の文（決まった書き出しで見分ける）が一つあれば、止めない。hook の入力の `stop_hook_active` だけで決めないのは、他の plugin の Stop の hook が続けさせた時も true になるためである。見誤り（応答を待つ論点を名指しただけの報告等）は何度答え直しても通らないため、一度で止めて代償を答え直し一回に抑え、残った外れは利用者に知らせる。止め続けると、Claude Code の上限の 8 回まで答え直しが並ぶ。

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

- その回の検討記録に「前の決定（script の結果）」の節があるか。
- 節の「走らせた語」が、論点の題から機械で取れる語を全部含むか。
- hook が「走らせた語」で前の決定を引く script を走らせ直し、上位 10 件が節の 10 行と同じか。
- 10 行の一つずつに「使う（…）」か「関係しない（…）」があり、括弧の中が空でないか。

節の形だけを照らすと、script を走らせずに、または題の語を外して走らせて節を埋められ、探すか・どの語で探すかを書き手が決める形（[`handoff-input.md`](handoff-input.md) の 4 の原因）が残るためである。書き手が足した語も「走らせた語」に書けば、同じ語で走らせ直すため止めない。走らせ直しの時間は、初めて案を示す論点がある応答にかかる（技術検証の Python の版で、plugin repository の `.design-records/` の Markdown 843 件で 1.5 秒、利用先 repository の 275 件で 0.5 秒。node の版は測っていない）。

**意味で決まる項目（論点31）:** 外れたかが語の意味で決まる項目（暗黙の婉曲表現、表の数に条件が書かれているか等）は、hook で判断しない。hook は、その項目の決まりの file を、最後の session の要約の後に開いたかを照らし、開いていなければ止める。判断は、開いた決まりで書き手がする。[`handoff-input.md`](handoff-input.md) の 3 の 4（件で正された語の一覧に当てて照らす）は、この形に替えた。

hook が防ぐはずの元の三件（人数の件、「口」の件、表の数の件）は、どれも決まりが無いか、読める状態に無い時に起きたためである。語の一覧は、正された語の繰り返しにしか効かない。hook から別の言語モデルを呼ぶ読み手は、元の件のどの原因にも当たらず、論点を示す応答ごとの呼び出しの代償だけが確かである。この扱いは暫定で、決まりの file を最後の要約の後に開いていた応答で、その決まりの外れを利用者に正された時に、書き手でない読み手（hook の script から `claude -p` で別の言語モデルを呼ぶ、または skill の手順で読み手の subagent を起こす）を足すかを問い直す。

- TBD: 照らす項目の一覧（[`handoff-input.md`](handoff-input.md) の 1〜8 のうち hook に当たる物）と、各項目の見分け方（重さの項目、前の決定の項目、意味で決まる項目は上のとおり）

**「開いた」の数え方:** hook が「その往復で開いたか」「最後の要約の後に開いたか」を照らす時は、session の記録の Read（`input.file_path`、一部だけ読んでも数える）と、file の path を含む Bash（`input.command`）を、その file を開いたと数える（論点8）。

- Bash は、同じ command の中で `名前=値` と置いた変数を展開し、先頭の `cd <dir>` の後の相対 path をその dir から解いてから、絶対 path か repository の root からの path で照らす。
- 中身を出さない command だけの Bash（`ls`、`find`、`stat`、`wc`、`test`、`mkdir`、`touch`、`cp`、`mv`、`rm`、`ln`、`chmod`、`du`）と、Grep・Glob は数えない。
- Read だけにしないのは、書き手が file の大半を Bash で読み（この作業の session の記録で Read 236 回、file を読む Bash 7,823 回）、Read だけでは読み方を変えさせるためである。path を script や loop の中で組んだ Bash は数えられず、その時は止められて path を書いて読み直す。

**前の決定を引く script の流れ（4）:** 論点を立てた時に、論点を立てた書き手がその論点の題で script を走らせる。task-design は、設計前調査で骨格を書く前に、依頼の題で走らせる。script は、題から機械で語を取り（書き手は語を足せるが外せない）、同じ repository の `.design-records/` 配下の議論の記録の「決定（論点N）」の節を、珍しい語ほど重く数えて並べ、上位 10 件は全文、11 件目からは一行ずつ出す。書き手は、その論点の最初の回の検討記録に「前の決定（script の結果）」の節を置き、上位 10 件の一つずつに「使う（何に）」か「関係しない（理由）」を一行で書く（論点10）。分かち書きの道具を使わない語の取り方で要った決定に当たることは、技術検証で確かめた（[spike/prior-decision-search/README.md](spike/prior-decision-search/README.md)）。TBD: hook の照らし方（論点25）

**カタログを当てる流れ（2）:** 案を作る書き手が、案を作る往復でカタログを当てる。task-design は、facilitate-discussion へ渡す設計の文脈（`SKILL.md` の「`facilitate-discussion`へ渡す設計context」）に、カタログと repository の文脈の節を入れる。実装の後の feedback の議論（`tasklist-executor/implementation-feedback.md`）も、facilitate-discussion へ渡す物にカタログを入れる。facilitate-discussion は変えない（論点3）。種類ごとの、その repository での path（例: table なら schema の file、model の directory、table の作り方の指針）は、repository の文脈の雛形（`maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`）の `## task-design` に足す新しい `###` の節に書く。同じ節の `### 基盤の参考実装` と同じく、読み方は開発の標準、repository ごとの事実は文脈が持つ形である。task-design の締めくくり（`wrap-up.md`）で、カタログに無い種類として検討記録に挙げた一覧があれば、種類と照らす物の型は plugin への改善の提案（`escalate-plugin-skill-fix`）に、repository の path は repository の文脈（`maintenance-plugin-context`）に足す。`doc-enricher` に任せないのは、`doc-enricher` が repository の外（plugin）に置くべき知識を呼出し側へ返すだけで、plugin へ渡す手順が別に要るためである（論点22）。

### runtime・設定・環境構築

- hook は Claude Code だけで動かす。設定は `hooks/hooks.json` に置かず、`.claude-plugin/plugin.json` の `hooks` で名指す file に置く（Codex は `hooks/hooks.json` を既定で読むが、この file は読まない）。Codex で設計の議論をするようになったら、`codex exec` の技術検証で Stop の hook への入力と記録の形を確かめてから足す（論点7）。TBD: 設定の file の名前と script の置き場（論点17）

- hook が照らせない時（論点6）: 照らせる項目は照らし、照らせない項目は止めずに通して、照らせなかった項目と理由を利用者へ一行で知らせる（論点5 と同じ `systemMessage`）。
  - session の記録の書き込みが遅れた時（記録の最後の返答が `last_assistant_message` と一致しない）は、待って読み直さず、記録を読む項目を照らせない時として扱う。技術検証の一回では遅れは出なかった。この扱いは暫定で、知らせが度々出るようなら、読み直しを足すかを問い直す。
  - 議論の記録が読めない時（見出しの形が崩れている、読む権限が無い）は、議論の記録を読む項目を照らせない時として扱う。
  - script の誤りは script 自身が捕まえて知らせる。捕まえられずに落ちた時は、Claude Code が hook の誤りとして扱い、止めない。
  - 止めないのは、どの時も書き手が議論の記録や chat を直しても照らせるようにならず、止めれば答え直しが一回増えるだけのためである。

TBD:
- 止めない Stop の hook の `systemMessage` が利用者に見えるか（論点5。tasklist を作る前に技術検証で確かめ、見えなければ知らせ方を問い直す）
- 応答のたびに動く負荷の上限（設定の `timeout`、session の記録の読み方）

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

TBD: hook の script の中の組み立て、前の決定を引く script の名前（置き場は `facilitate-discussion/scripts/`、node の標準の module だけで書く。論点10）、各 script の test、manifest の変更

---

## 要件（Requirements）

### MUST（必達）

- [`handoff-input.md`](handoff-input.md) の 1〜8 の手当ての中身を、元の作業で合意した形のまま取り込む
- hook は、論点を示す chat でない応答では何もしない
- TBD: 他の MUST

### 非目標

- chat の中身が読めるか（推す案の判断に要る中身が載っているか、語や問いが読めるか）は照らさない。機械では照らし合わせられないため（[`handoff-input.md`](handoff-input.md) の 1）
- 英語の文は照らさない。指示が効かない構造上の問題として、群 1 で `doc-enricher` の手順5 に入れた分け方で取り合わない（同 1）
- 群 3 の保留メモの照らす項目は、この作業で hook に足さない。群 3 の作業で足す（同「合意の範囲」）

### 受け入れ基準

- TBD

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| 論点を示す chat の見分けを誤る（拾い漏れ、関係ない応答を止める） | 議論の記録の空の応答欄で見分け、chat の文字に頼らない（「作業の流れと担当」の「論点を示す chat の見分け方」）。応答を待つ論点を名指しただけの報告は止めることがあり、止め続けない扱いは TBD: 答え直した後も外れた時の扱い |
| session の記録の書き込みが遅れ、開いた file を見落として誤って止める | TBD |
| 止め続けて応答が終わらない | TBD |
| 決まりの文と hook の照らし方が食い違う | TBD |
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

なし

### 設計中に反映する、他の判断を待っている変更

| 対象 | 待つ理由 | 依存する判断 | 参照するdesign section |
| --- | --- | --- | --- |
| `docs/documentation_standards/referent_explicitness.md` の範囲の一行と段落、型4・型5、該当しない例（論点11） | hook の側の説明の file が、この標準を開いたかの項目から、足す型を指す。指す先の見出しと、指す側の文を一緒に整える | 種類によらず当たる標準を開いたかの照らし方（論点26） | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |
| 置き場の範囲の照らし方を `docs/common_standard/content_placement_policy.md` へ移し、`naming/core.md`・置き場を決める 6 か所・naming の群の入口の説明二つ・`docs/README.md`・validator を直す（論点23・論点24） | `docs/development_standards/README.md` と `docs/README.md` は、カタログの file を足す時にも直す。同じ file の行を一緒に整える | カタログの file の名前（論点27） | [文書にまとめる知識と、その保ち方](#文書にまとめる知識とその保ち方) |

### tasklist・roadmapに載せて実行する変更

TBD

### 分類保留（設計中のみ）

| 変更候補 | 保留理由 | 分類を決める判断 |
| --- | --- | --- |
| 決まりの文（making_and_choosing_options.md、提案の型、iteration.md、discussion_entry.md、round-trip.md、task-design の SKILL.md） | 置き場と文面が未決 | 各決まりの置き場と文面 |
| hook の設定と script、前の決定を引く script、カタログ、test、validator、version | 形と置き場が未決 | hook の見分け方・照らす項目・置き場、script の形、カタログの file の名前（論点27）と種類「置き場」を足すか（論点28） |
