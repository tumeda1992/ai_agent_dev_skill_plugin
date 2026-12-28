# 議論記録（論点36〜論点40）

## 論点36: plugin の文の「手当て」を、「再発防止の案」と書き直すか

**ステータス:** 決定

**種別:** 認識齟齬

**重さ:** 確かめるだけ（全部小: 直す箇所は検索で全部挙がり、書き直す語は `route-to-cause-owner.md` が既に使う「再発防止の案」に決まる。判定した回: イテレーション0）

### イテレーション0（論点36）: 書き直すかを問う

#### 提案0（論点36）

問い: 群 1 の作業で plugin に入った「手当て」（再発防止の案の意味）を、この作業で書き直すか。

a. （仮決め）この作業で拾い、「再発防止の案」と書き直す。

- `skills/task-design/facilitate-discussion/route-to-cause-owner.md` 46 行目: 「直前に決めた手当ての形からでなく」→「直前の論点で決めた再発防止の案の形からでなく」
- `skills/task-design/task-design/prevent-recurring-corrections.md` 79・83・88・90・93・94・99 行目: 「手当て」→「再発防止の案」（例: 「原因と手当てを利用者と揃える」→「原因と再発防止の案を利用者と揃える」、「手当ての形で行を分ける」→「再発防止の案の形で行を分ける」）
- `scripts/verification/validate-plugin.mjs` 2444 行目: 照らす文を同じに直す。
- `skills/exhaustive-review/review-findings.md` 44 行目の「手当てされていない契約」は、「対処されていない」の普段の意味で読めるため変えない。
- 根拠: 利用者が利用先の作業の論点118 で「手当て」を読めないと言った。直す file は、論点35 で直す file と同じで、拾っても作業は増えない（`work_scope.md` の、目的の外の不備を拾うか切り出すかの判定）。

b. この作業では直さず、別の作業へ切り出す。

#### 検討記録（論点36・イテレーション0）

- 起点: 論点35 で「件」を調べた時、同じ二つの file に、利用者が前に読めないと言った「手当て」が残っていた。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「件ごと」「手当て」を探した。群 1 の作業（`route-to-cause-owner.md` の「再発防止の案を、件ごとの表から作る」を置いた作業）は、利用先の作業の保留メモ 016 の語をそのまま節の名前と表の列にし、名前を問う論点を立てていない。名前を決めた前の決定は無い。
- 直す箇所は、plugin の `skills/`・`docs/`・`scripts/` の「手当て」を全部並べて挙げた。
- 提案0 を示した後の追記: 論点33 の決定で、`route-to-cause-owner.md` の 46 行目は節の書き直しに含まれ（「直前の論点で決めた案の形からでなく」）、「手当て」は残らない。a で残る直す箇所は、`prevent-recurring-corrections.md` の 7 行と validator の 2444 行目である。

##### 原因の分類（`route-to-cause-owner.md`。列の名前は論点35 の案 a で書く）

| 起きた所 | 起きたこと | 原因（再発が止まる深さまで） | 要った物 |
| --- | --- | --- | --- |
| 群 1 の作業（`prevent-recurring-corrections.md`、`route-to-cause-owner.md`） | 利用者が読めないと言った「手当て」を、plugin の文に使った | 論点35 の一行目と同じ | 論点35 の一行目と同じ |

- 原因を直す所: 今回の成果物（語を書き直す）。残す所は論点37 で問う。

#### 提案0へのフィードバック（論点36）

**結果:** 仮決めの案 a で合意（論点14・論点13・論点36 を一緒に示した返事の「OK」）

> OK

### 決定（論点36）

この作業で拾い、`skills/task-design/task-design/prevent-recurring-corrections.md` の「手当て」（79・83・88・90・93・94・99 行目）を「再発防止の案」と書き直し（例: 「原因と手当てを利用者と揃える」→「原因と再発防止の案を利用者と揃える」、「手当ての形で行を分ける」→「再発防止の案の形で行を分ける」）、`scripts/verification/validate-plugin.mjs` の 2444 行目の照らす文を合わせる。`route-to-cause-owner.md` の「手当て」は、論点33 の節の書き直しで無くなる。`skills/exhaustive-review/review-findings.md` の「手当てされていない契約」は、普段の意味で読めるため変えない。

選んだ理由: 利用者が利用先の作業の論点118 で「手当て」を読めないと言った。直す file は、論点33 で直す file と同じで、拾っても作業はほとんど増えない（`work_scope.md` の、目的の外の不備を拾うか切り出すかの判定）。

採らなかった案と理由: 別の作業へ切り出す。同じ file を二つの作業で直すことになる。


## 論点37: 利用者が読めないと言った語を、次の作業者が読める所に残すか

**ステータス:** 決定

**種別:** 認識齟齬

**重さ:** まとめて考える（確かめる手間 中: `naming/misreadable_words.md` と `everyday_wording.md` の受け持つ範囲と、足す形を読む必要がある。他は小。判定した回: イテレーション0）

### イテレーション0（論点37）: 残すかと置き場を問う

#### 検討記録（論点37・イテレーション0）

- 起点: 論点35 の原因の分類の一行目。利用者が「件」「手当て」を読めないと言ったことが、その chat の直しで終わり、次の作業（群 1）で同じ語が plugin の名前と文に入った。
- 決める範囲: 読めないと言われた語を残すか。残すなら、`naming/misreadable_words.md`（実際に読み違えが起きた語を、名前での決まりと共に集める）か、`everyday_wording.md` の例か、別の所か。
- 前の決定: 論点31 の決定は、hook が照らす語の一覧を作らないと決めた（語の一覧は、正された語の繰り返しにしか効かない）。この論点は、hook ではなく書き手が読む標準に語を残すかを問う。
- 残る不足: 二つの標準の範囲と足す形を読んでいない。

### 決定（論点37）

取り下げる。論点35 の認識合わせ1 で、「件ごとの」への指摘は語が読めないことでなく、assistant が意味を取り違えていることだと合った（利用者の「OK」）。読めないと言われた語を一覧に残すことは、取り違えを直さない用語集の形の応じ方である。

## 論点38: 前の決定を引く script の名前

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 同じ並びの script の名前の形（動詞と目的語の kebab-case）と、検討記録の節の名前（論点10）から決まる。判定した回: イテレーション0）

### イテレーション0（論点38）: 名前を問う

#### 提案0（論点38）

問い: 論点10 で決めた、前の作業の決定を引く script（置き場は `skills/task-design/facilitate-discussion/scripts/`）の名前を何にするか。

a. （仮決め）`search-past-decisions.mjs`、test は `search-past-decisions.test.mjs`。

- 逆翻訳: 初めて見た人は、過去の作業の決定を探す script だと予想する。実態との差は、論点の題から語を取り、珍しい語ほど重く並べることが名前に無い点で、`round-trip.md` の 3 が書く。
- 根拠: 同じ並びの script は、動詞と目的語の kebab-case（`inspect-discussion.mjs`、`extract-handoff-input.mjs`、`validate-wrap-up-review.mjs`）。検討記録の節の名前「過去の作業の決定（script で探した結果）」（論点10）と、「過去」「探す」で揃う。

b. `find-prior-decisions.mjs`。「prior」は、同じ作業の前の論点の決定とも読め、今の作業を除く（論点10）ことと食い違う。

#### 検討記録（論点38・イテレーション0）

- 起点: `design.md` の「文書以外に作るfileの中身」の TBD（前の決定を引く script の名前）。論点21 の文面が名前を使うため、立てた。
- 確かめた所: `facilitate-discussion/scripts/`（`inspect-discussion.mjs` と test）、`task-design/scripts/`（`extract-handoff-input.mjs`、`validate-wrap-up-review.mjs` と test）、`naming/file.md`（同階層の存在と足並みを揃える）、`naming/reverse_translation.md`。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「script の名前」「search」を探した。前の作業の決定は無い。

##### 案に出る名前と、比べた既にある物（論点26 の形）

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `search-past-decisions.mjs` | 新しい名前（file。script） | `facilitate-discussion/scripts/inspect-discussion.mjs`、`task-design/scripts/extract-handoff-input.mjs`、`task-design/scripts/validate-wrap-up-review.mjs`、`naming/file.md` |
| `find-prior-decisions.mjs` | 採らなかった案の名前 | — |

#### 提案0へのフィードバック（論点38）

**結果:** 仮決めの案 a で合意（論点38・論点21・論点18・論点16 を一緒に示した返事の「OK」）

> OK

### 決定（論点38）

前の作業の決定を引く script の名前を `search-past-decisions.mjs`、test を `search-past-decisions.test.mjs` とし、`plugins/tumeda-dev/skills/task-design/facilitate-discussion/scripts/` に置く。

選んだ理由: 同じ並びの script の名前は、動詞と目的語の kebab-case（`inspect-discussion.mjs`、`extract-handoff-input.mjs`、`validate-wrap-up-review.mjs`）で揃い、検討記録の節の名前「過去の作業の決定（script で探した結果）」（論点10）と「過去」「探す」で揃う。

採らなかった案と理由: `find-prior-decisions.mjs`。「prior」は同じ作業の前の論点の決定とも読め、今の作業を除くこと（論点10）と食い違う。

## 論点39: hook が応答のたびに動く負荷の上限（session の記録の読み方と、設定の timeout）

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 読む範囲は照らす項目が要る範囲（最後の要約の後）から決まり、量と時間は技術検証で測った。判定した回: イテレーション0）

### イテレーション0（論点39）: 読み方と上限を問う

#### 提案0（論点39）

問い: hook は session の記録をどこまで読み、応答のたびにかかる時間の上限をどう置くか（`design.md` の「runtime・設定・環境構築」の TBD）。

##### 比べる基準

1. 照らす項目が要る範囲（最後の要約の後に開いたか、最後の利用者の発言の後）を読めるか（照らす項目の決定から決まる基準）
2. 応答のたびの待ちが、利用者が気にしない程度か（書き手が足した基準）

##### 案

a. （仮決め）記録は末尾から遡って最後の要約まで読み、設定の `timeout` を 30 秒にする。

- 読み方: session の記録の file を、末尾から 1 MB ずつ遡って読み、最後の要約の境目の行（`type` が `system`、`subtype` が `compact_boundary` の行。[spike/stop-hook-transcript/README.md](../spike/stop-hook-transcript/README.md) の 5）に着いたら止める。要約が無ければ file の頭まで読む。遡った量が 50 MB を超えても要約に着かなければ、記録を読む項目を照らせない時として扱う（論点6 の扱い）。
- `hooks/claude-code.json` の Stop の hook に `"timeout": 30` を置く。30 秒を過ぎた時は Claude Code が hook の誤りとして扱い、止めない（論点6）。
- 基準1: 照らす項目が読むのは、最後の要約の後の記録とその一部だけである。基準2: 技術検証（[spike/hook-load/README.md](../spike/hook-load/README.md)）で、225 MB の記録を末尾から最後の要約まで（5.2 MB）読むのに 0.14〜0.24 秒だった。前の決定を引く script の走らせ直しは 1.5 秒だった（論点25。Python の版）。50 MB の上限は、測った要約の後の量の 10 倍ほどである。

b. 記録の全体を読む。

- 基準2: 同じ記録で 10.6 秒かかり、応答のたびに利用者が待つ。

#### 検討記録（論点39・イテレーション0）

- 起点: `design.md` の「runtime・設定・環境構築」の TBD（応答のたびに動く負荷の上限）。
- 技術検証: [spike/hook-load/README.md](../spike/hook-load/README.md)。この作業の session の記録（225 MB、58,268 行）で、末尾から遡る読み方と全体を読む読み方の時間を測った。測った script は要約の後の利用者の発言の行（`isCompactSummary` が true）で止めたが、この記録では、要約ごとに境目の行と要約の行が一つずつ（どちらも 53 行）あり、近くに並ぶため、読む量はほぼ同じである。案は、前の技術検証で確かめた境目の行で止める形にした。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「timeout」「hook」を探した。この作業の論点5・論点6・論点25 の外に、前の作業の決定は無い。

#### 提案0へのフィードバック（論点39）

**結果:** 仮決めの案 a で合意（論点39 と、`systemMessage` の技術検証の承認を一緒に問うた返事の「OK」）

> OK

### 決定（論点39）

hook は、session の記録を末尾から遡って最後の要約の境目まで読み、設定の `timeout` を 30 秒にする。

- 読み方: session の記録の file を、末尾から 1 MB ずつ遡って読み、最後の要約の境目の行（`type` が `system`、`subtype` が `compact_boundary` の行）に着いたら止める。要約が無ければ file の頭まで読む。遡った量が 50 MB を超えても境目に着かなければ、記録を読む項目を照らせない時として扱う（論点6）。
- `hooks/claude-code.json` の Stop の hook に `"timeout": 30` を置く。30 秒を過ぎた時は、Claude Code が hook の誤りとして扱い、止めない（論点6）。

選んだ理由: 照らす項目が読むのは、最後の要約の後の記録とその一部だけである。技術検証（[spike/hook-load/README.md](../spike/hook-load/README.md)）で、225 MB の記録を末尾から最後の要約まで（5.2 MB）読むのに 0.14〜0.24 秒だった。前の決定を引く script の走らせ直し（論点25 で 1.5 秒）を足しても 2 秒に届かない。50 MB の上限は、測った要約の後の量の 10 倍ほどである。

採らなかった案と理由: 記録の全体を読む。同じ記録で 10.6 秒かかり、応答のたびに利用者が待つ。

## 論点40: hook の script の中の組み立てと、test の case

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 照らす流れ・項目・出力の形は論点5・論点6・論点18・論点39 と技術検証で決まり、既にある script の使い方は前例（`validate-wrap-up-review.mjs`）に倣う。判定した回: イテレーション0）

### イテレーション0（論点40）: 組み立てを問う

#### 提案0（論点40）

問い: `hooks/validate-topic-presentation.mjs` の中を、どの順に何を読んで照らし、何を出すか。既にある script をどう使うか。test に何の case を置くか。

##### 比べる基準

1. 議論の記録の形を読む処理が一か所にあるか（論点20 の、決まりと照らし方を一か所で保つ考え方から決まる基準）
2. 決めた流れ（論点5・論点6・論点18・論点39）と技術検証の事実（[spike/system-message-visibility/README.md](../spike/system-message-visibility/README.md)）に合うか（決定から決まる基準）

##### 案

a. （仮決め）次の順で照らし、既にある script は import して使う。

```text
1. 標準入力の JSON を読む（transcript_path、cwd、prompt_id、last_assistant_message）
2. session の記録を、末尾から最後の要約の境目まで読む（論点39）
   記録の最後の返答が last_assistant_message と違えば、記録を読む項目を「照らせない」にする（論点6）
3. 探す repository を決める（cwd の repository と、記録の道具の呼び出しに出た絶対 path の repository）
   どれにも .design-records/ が無ければ、何も出さずに終わる
4. 示した論点を見分ける（その応答の中で、またはこの session で書き換えた議論の記録の、空の応答欄を持つ論点）
   無ければ、何も出さずに終わる
5. 照らす項目を、design.md の「照らす項目と、各項目が読む物」の表の順に当て、外れと照らせない項目を集める
6. 出す
   - 外れがあり、最後の利用者の発言の後にまだ止めていない → {"decision":"block","reason":…}
     reason は論点18 の形。照らせない項目があれば、末尾に「照らせなかった項目: …」の一行を足す
   - 外れがあり、既に一度止めた → {"systemMessage":"tumeda-dev の hook: 答え直した後も、…"}
   - 外れが無く、照らせない項目がある → {"systemMessage":"tumeda-dev の hook: 次の項目を照らせなかった: …"}
   - どれでもない → 何も出さない
   どの場合も終了 code は 0 にする
7. 1〜6 の途中で script の誤りが起きたら捕まえ、{"systemMessage":"tumeda-dev の hook: 次の項目を照らせなかった: 全部（script の誤り: …）"} を出す（論点6）
```

- 議論の記録を読む処理は、`facilitate-discussion/scripts/inspect-discussion.mjs` の `resolveDiscussion` と `listResponses` を import して使い、hook の中に書き直さない。task-design の `validate-wrap-up-review.mjs` が、同じ `listResponses` を import している前例に倣う。
- 前の決定を引く script（`search-past-decisions.mjs`）は、探す処理を関数として export し、hook はそれを import して呼ぶ。別の process として走らせない。
- 照らせない項目を、止める時に `systemMessage` で別に出さず、`reason` の末尾に足すのは、技術検証で `reason` も利用者の画面に出ると分かったためである。`decision` と `systemMessage` を一つの出力に並べた時の見え方は確かめていない。
- script は、照らす項目の名前の一覧を定数として export する（仮の名前 `CHECK_ITEM_NAMES`。項目の名前と同じく tasklist の実行で決める。論点20）。validator は、この一覧と説明の file の行を照らし合わせる（論点20）。
- 入口は `inspect-discussion.mjs` と同じ形にする。照らす処理を、入力の JSON と読む物の場所を受け取る関数として export し（仮の名前 `validateTopicPresentation`）、file の末尾で、直接走らせた時だけ標準入力を読んでその関数を呼ぶ。test は関数を呼んで照らす。

test（`validate-topic-presentation.test.mjs`）に置く case:

| 何を確かめるか | case |
| --- | --- |
| 照らす項目ごと | 項目ごとに、外れて止める case を一つ以上と、外れずに通す case を一つ以上 |
| 論点を示す chat でない | 空の応答欄を持つ論点が無い応答で、何も出さない |
| `.design-records/` が無い | 探す repository のどれにも無い時、何も出さない |
| 一度だけ止める | 最後の利用者の発言の後に、決まった書き出しの理由の文が既にある時、止めずに `systemMessage` を出す |
| 照らせない時 | 記録の最後の返答が `last_assistant_message` と違う時、記録を読む項目を照らせないとして知らせ、他の項目は照らす |
| 記録を遡る上限 | 要約の境目が無いまま 50 MB を超える記録で、記録を読む項目を照らせないとする |
| script の誤り | 照らす途中で誤りが起きた時、終了 code 0 で `systemMessage` を出す |

test は、`inspect-discussion.test.mjs` と同じく `node:test` と、一時の directory に置いた議論の記録と session の記録で組む。

b. 議論の記録を読む処理を、hook の中に書き直す。

- 基準1: 議論の記録の見出しの形が変わった時、`inspect-discussion.mjs` と hook の二か所を直すことになる。

#### 検討記録（論点40・イテレーション0）

- 起点: `design.md` の「文書以外に作るfileの中身」の TBD（hook の script の中の組み立てと、各 script の test の case）。
- この論点の決定で変わる `design.md` の節: 「文書以外に作るfileの中身」。
- 確かめた所: `inspect-discussion.mjs` の export（`resolveDiscussion`、`listResponses`、`inspect`）と、直接走らせた時だけ標準入力を読む末尾の形。`inspect-discussion.test.mjs` の組み方（`node:test`、`mkdtempSync` の一時の directory）。`task-design/scripts/validate-wrap-up-review.mjs` の `import { listResponses } from "../../facilitate-discussion/scripts/inspect-discussion.mjs"`。
- Claude Code の hook の文書（Web で読んだ）: Stop の hook の止める形は `{"decision": "block", "reason": "…"}`。止めない時の `systemMessage` の扱いは文書の読めた範囲に無く、技術検証（[spike/system-message-visibility/README.md](../spike/system-message-visibility/README.md)）で、画面に出ると確かめた。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「hook」「script の組み立て」を探した。この作業の論点5・論点6・論点17・論点18・論点20・論点39 の外に、前の作業の決定は無い。

##### 案に出る名前と、比べた既にある物（論点26 の形）

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `CHECK_ITEM_NAMES` | 新しい名前（hook の script が export する定数。仮の名前） | `inspect-discussion.mjs` の export、`naming/core.md` |
| `validateTopicPresentation` | 新しい名前（hook の script が export する関数。仮の名前） | `inspect-discussion.mjs` の `inspect`、`validate-wrap-up-review.mjs`、`naming/core.md` |

#### 提案0へのフィードバック（論点40）

**結果:** 仮決めの案 a で合意（論点40・論点41・論点42 を一緒に示した返事の「ok」）

> ok

### 決定（論点40）

`hooks/validate-topic-presentation.mjs` は、次の順で照らし、既にある script は import して使う。

1. 標準入力の JSON を読む（`transcript_path`、`cwd`、`prompt_id`、`last_assistant_message`）。
2. session の記録を、末尾から最後の要約の境目まで読む（論点39）。記録の最後の返答が `last_assistant_message` と違えば、記録を読む項目を照らせないとする（論点6）。
3. 探す repository を決める（`cwd` の repository と、記録の道具の呼び出しに出た絶対 path の repository）。どれにも `.design-records/` が無ければ、何も出さずに終わる。
4. 示した論点を見分ける。無ければ、何も出さずに終わる。
5. 照らす項目を、`design.md` の「照らす項目と、各項目が読む物」の表の順に当て、外れと照らせない項目を集める。
6. 出す。どの場合も終了 code は 0 にする。
   - 外れがあり、最後の利用者の発言の後にまだ止めていない: `{"decision":"block","reason":…}`。`reason` は論点18 の形で、照らせない項目があれば末尾に「照らせなかった項目: …」の一行を足す。
   - 外れがあり、既に一度止めた: 論点18 の「答え直した後も、…」の `systemMessage`。
   - 外れが無く、照らせない項目がある: 論点18 の「次の項目を照らせなかった: …」の `systemMessage`。
   - どれでもない: 何も出さない。
7. 1〜6 の途中で script の誤りが起きたら捕まえ、「次の項目を照らせなかった: 全部（script の誤り: …）」の `systemMessage` を出す（論点6）。

- 議論の記録を読む処理は、`facilitate-discussion/scripts/inspect-discussion.mjs` の `resolveDiscussion` と `listResponses` を import して使う。
- 前の決定を引く script（`search-past-decisions.mjs`）は、探す処理を関数として export し、hook はそれを import して呼ぶ。
- script は、照らす項目の名前の一覧を定数として export し（仮の名前 `CHECK_ITEM_NAMES`）、validator がこの一覧と説明の file の行を照らし合わせる（論点20）。
- 入口は `inspect-discussion.mjs` と同じ形にし、照らす処理を、入力の JSON と読む物の場所を受け取る関数として export する（仮の名前 `validateTopicPresentation`）。file の末尾で、直接走らせた時だけ標準入力を読んでその関数を呼ぶ。定数と関数の名前は、項目の名前と同じく tasklist の実行で決める。
- test（`validate-topic-presentation.test.mjs`）は `node:test` と一時の directory に置いた議論の記録と session の記録で組み、次の case を置く: 照らす項目ごとに外れて止める case と外れずに通す case を一つ以上、論点を示す chat でない応答、`.design-records/` が無い時、一度だけ止める、記録の最後の返答が `last_assistant_message` と違う時、要約の境目が無いまま 50 MB を超える記録、script の誤り。

選んだ理由: 議論の記録の形を読む処理を一か所に保てる（task-design の `validate-wrap-up-review.mjs` が同じ `listResponses` を import している前例に倣う）。照らせない項目を止める時に `reason` の末尾へ足すのは、技術検証（[spike/system-message-visibility/README.md](../spike/system-message-visibility/README.md)）で `reason` も利用者の画面に出ると分かり、`decision` と `systemMessage` を一つの出力に並べた時の見え方は確かめていないためである。

採らなかった案と理由: 議論の記録を読む処理を hook の中に書き直す。記録の見出しの形が変わった時、`inspect-discussion.mjs` と hook の二か所を直すことになる。

