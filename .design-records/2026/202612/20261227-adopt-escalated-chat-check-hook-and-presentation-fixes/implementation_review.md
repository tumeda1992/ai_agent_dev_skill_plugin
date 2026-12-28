# 実装feedback: hook と前の決定を引く script の実行で分かったこと

## 論点1: 前の決定を引く script を、書き手がどう走らせるか（今の作業を除く渡し方）

**ステータス:** 決定

**種別:** 実装とのずれ

**重さ:** 確かめるだけ（全部小: 直すのは `round-trip.md` の一文と、script の path の解き方の一行と test の一つである。判定した回: イテレーション0）

### イテレーション0（論点1）: 書き手の走らせ方を問う

#### 提案0（論点1）

問い: tasklist の Phase 1 の実行で、次の二つが分かった。書き手が前の決定を引く script をどう走らせるかを、どこまで決めるか。

- `round-trip.md` の「根拠にする前例を探す」の 3（論点21 の決定の差分のとおりに書いた）は、script を「論点の題で走らせる」とだけ書き、`--root` と `--exclude` を書いていない。hook は、照らす時に script を、議論の記録の repository の root と、今の作業の directory を除いて走らせ直す（`validate-topic-presentation.mjs`）。書き手が `--exclude` を付けずに走らせると、今の作業の決定が上位 10 件に入り、hook が走らせ直した 10 件と食い違って止める。
- script の `--exclude` に相対 path を渡すと、`--root` からでなく、今の directory から解く。repository の root と違う directory で走らせると、今の作業が除かれない。hook は絶対 path を渡すため、hook には障りが無い。

##### 比べる基準

1. 書き手が `round-trip.md` の文だけを読んで走らせた時に、hook と同じ 10 件が出るか（問いの種類から決まる基準）
2. 直す物の量（書き手が足した基準）

a. （仮決め）二つを直す。

- `round-trip.md` の 3 の「論点の題で走らせる」を、「repository の root で、今の作業の設計の記録の directory を除いて、論点の題で走らせる（`node <このfileのdirectory>/scripts/search-past-decisions.mjs --root <repository の root> --exclude <今の作業の設計の記録の directory> "<論点の題>"`）」に直す。
- script の `--exclude` の相対 path を、`--root` から解く。`.design-records/…` の形は repository の root から見た path で、どこで走らせても同じ作業を指すためである。絶対 path はそのまま使う。test に、root と違う directory から相対の `--exclude` を渡す case を足す。
- 基準1: 書き手が文のとおりに走らせれば、今の作業が除かれ、hook と同じ 10 件が出る。どの directory で走らせても同じである。
- 基準2: 文の一か所、script の一行、test の一つ。

b. `round-trip.md` の文だけを直し、`--exclude` には絶対 path を渡すと書く。script は変えない。

- 基準1: 書き手が絶対 path を渡せば同じ 10 件が出る。相対 path を渡すと、走らせる directory によって外れる。
- 基準2: 文の一か所だけ。

##### 判断: a を推す

決め手は基準1 である。`.design-records/…` の相対の形は、記録の中で作業を指す時の書き方と同じで、書き手が渡しやすい。b は、書き手が相対の形を渡した時に、走らせる directory で結果が変わる。

#### 検討記録（論点1・イテレーション0）

- 起点: `tasklist-executor` が Phase 9 の手前で返った時の報告（Phase 1 の比べで、相対の `--exclude` を渡して件数がずれたこと）。報告を受けて、起動する側が `round-trip.md`、task-design の `SKILL.md`、hook の `validate-topic-presentation.mjs`、script の `searchPastDecisions` を読み、`round-trip.md` に `--root` と `--exclude` の渡し方が無いことを見つけた。
- 確かめた事実: hook は `searchPastDecisions({ root, exclude: <示した論点の作業の directory>, terms })` で走らせ直す。script は `exclude` を `resolve(e)`（今の directory から解く）で解く。tasklist の Phase 1 の DoD は、`--root <repository の root> --exclude <今の作業の directory>` の形を書いている。
- design との関係: design は script の引数の形を tasklist に任せ（論点38、`tasklist.md` の「この tasklist で決める名前と形」）、`round-trip.md` の文は論点21 の決定の差分で書いた。どちらの決定も、書き手の走らせ方の `--exclude` を定めていない。design の構造は変わらない。
- task-design の `SKILL.md` の手順2（骨格を書く前に、依頼の題で走らせる）は、今の作業の記録に決定がまだ無いため、`--exclude` が無くても結果は変わらない。直さない。

#### 提案0へのフィードバック（論点1）

**結果:** 仮決めの案 a で合意（論点1 と Phase 9 の確かめを示した返事の「OK」）

> OK

### 決定（論点1）

書き手が前の決定を引く script を走らせる形を、hook が走らせ直す形に揃える。二つを直す。

- `facilitate-discussion/round-trip.md` の「根拠にする前例を探す」の 3 の「論点の題で走らせる」を、「repository の root で、今の作業の設計の記録の directory を除いて、論点の題で走らせる（`node <このfileのdirectory>/scripts/search-past-decisions.mjs --root <repository の root> --exclude <今の作業の設計の記録の directory> "<論点の題>"`）」にする。
- `scripts/search-past-decisions.mjs` は、`--exclude` の相対 path を `--root` から解く。絶対 path はそのまま使う。`search-past-decisions.test.mjs` に、root と違う directory から相対の `--exclude` を渡しても今の作業が除かれる case を足す。

選んだ理由: 書き手が `round-trip.md` の文だけを読んで走らせた時に、どの directory で走らせても、hook と同じ 10 件が出る。`.design-records/…` の相対の形は、記録の中で作業を指す時の書き方と同じで、書き手が渡しやすい。

採らなかった案と理由: b（文だけを直し、絶対 path を渡すと書く）。書き手が相対の形を渡した時に、走らせる directory で結果が変わる。

task-design の `SKILL.md` の PrepareStep 3 の手順2 は直さない。骨格を書く前は今の作業の記録に決定が無く、`--exclude` が無くても結果が変わらないためである。

戻り先: tasklist の Phase 1 に task を足す（task の追加。design の構造は変わらない）。`design.md` の「前の決定を引く script の流れ（4）」に、走らせる場所と除く作業を書き足す。直すのは `tasklist-executor` である。

## 論点2: 答え直した応答を、hook が止め続ける（一度止めたかの見分けが、hook の理由の行を読まない）

**ステータス:** 決定

**種別:** 実装とのずれ

**重さ:** 確かめるだけ（全部小: 直すのは hook の script の、一度止めたかを見分ける関数と、test の一つである。判定した回: イテレーション0）

### イテレーション0（論点2）: 見分け方の直し方を問う

#### 提案0（論点2）

問い: tasklist の Phase 9 の確かめで、hook が、答え直した応答も止め続けた。一度止めたかの見分けを、どう直すか。

a. （仮決め）一度止めたかを見分ける関数（`alreadyStopped`）が、hook の理由の行（Claude Code が `isMeta: true` を付けて記録に書く「Stop hook feedback:」の行）も読むようにする。最後の利用者の発言を探す関数（`lastRealUserIndex`）は、今のまま `isMeta` の行を飛ばす。test に、Claude Code が書く形のままの理由の行（`isMeta: true`、`rowSource: "hook"`）で、二度目を止めない case を足す。直した後に、Phase 9 の確かめをもう一度走らせる。

- 根拠: design の「止めるのは、利用者の一つの発言に一度だけ。最後の利用者の発言の後に、決まった書き出しの理由の文が一つあれば、止めない」（論点5）。今の作りは、理由の文を探す時に `isMeta` の行を飛ばすため、決定のとおりに見分けられていない。直し方は決定から一つに決まる。

#### 検討記録（論点2・イテレーション0）

- 起点: Phase 9 の確かめ（利用者の合意: 2026-12-28、chat の「OK」）。tmux の中で、branch の plugin を `--plugin-dir` で読ませた対話の session（Claude Code v2.1.358、Haiku 5.5、scratchpad の `hook-check`）に、依頼を二つ送った。
- 依頼 1（論点1 を示す。候補の行の頭は `i.`・`ii.`）の結果:
  - 一度目の応答は止められ、「Stop hook reported a problem」に続けて理由の文が画面に出た。理由の文の決まりの path は branch の plugin を指しており、branch の plugin が読まれていた。
  - 答え直した応答も止められ、続けて 9 回止められた。Claude Code が「A hook blocked the turn from ending 9 consecutive times—overriding and ending turn.」を出して打ち切った。DoD の「答え直した応答は止められない」に外れる。
  - 画面の「Ran 2 stop hooks」のもう一つは、利用者の設定の、音を鳴らす Stop の hook（`paplay`）で、この確かめと関わらない。
- 依頼 2（今日の日付だけを答える）の結果: 「2026-12-28」と答え、hook は何も出さなかった。DoD の「論点を示さない応答には何も出ない」に合う。
- 原因: session の記録（`~/.claude/projects/` の、確かめの session の jsonl）で、hook の理由は「Stop hook feedback:」で始まる `type: "user"` の行として入っていた。その行には `isMeta: true`、`rowSource: "hook"`、`hookFeedback: {"event": "Stop", ...}` が付いていた。hook の `userText` は `isMeta` の行を読まない（`null` を返す）ため、`alreadyStopped` は前の理由を見つけられず、毎回止める。test は、理由の行を `isMeta` の無い形で作っていたため、通っていた。技術検証の README（`spike/stop-hook-transcript/README.md` の 3）は、理由が「利用者の発言として記録に入る」と書き、`isMeta` には触れていない。
- 確かめ: 記録を一度目に止めた直後（164 行目まで）で切り、`stop_hook_active: true` を付けて hook を走らせた。今の script は `decision: "block"` を返した。scratchpad の写しで、`alreadyStopped` だけが `isMeta` の行も読むようにすると、「答え直した後も、次の項目が外れたまま残った: 既にある物との比べ方（論点1）、選択肢の記号（論点1）」の `systemMessage` を返した。
- 入力の `stop_hook_active` で見分ける形は採らない。design は、他の plugin の Stop の hook が続けさせた時も true になるため、それだけで決めないと決めている（論点5）。
- 写した画面: scratchpad の `phase9-req1.txt` と `phase9-req2.txt`。依頼 1 の写しは、画面の描き直しで、一度目の応答と一度目の理由の文が流れている。一度目の理由の文は、session の記録の 64 行目にある。

#### 提案0へのフィードバック（論点2）

**結果:** 仮決めの案 a で合意（論点2 と、直した後の Phase 9 の確かめを示した返事の「ok」）

> ok

### 決定（論点2）

hook の、一度止めたかを見分ける関数（`alreadyStopped`）が、最後の利用者の発言の後の、hook の理由の行（Claude Code が `isMeta: true` を付けて記録に書く「Stop hook feedback:」の行）も読む。最後の利用者の発言を探す関数（`lastRealUserIndex`）は、今のまま `isMeta` の行を飛ばす。test に、Claude Code が書く形のままの理由の行（`isMeta: true`、`rowSource: "hook"`）で、二度目を止めずに `systemMessage` を出す case を足す。直した後に、Phase 9 の確かめをもう一度走らせる（利用者の合意: 同じ返事の「ok」）。

選んだ理由: design の論点5（最後の利用者の発言の後に、決まった書き出しの理由の文が一つあれば止めない）のとおりに見分けるためである。今の作りは、理由の文を探す時に `isMeta` の行を飛ばしていた。

入力の `stop_hook_active` では見分けない。他の plugin の Stop の hook が続けさせた時も true になるためである（論点5）。

戻り先: tasklist の Phase 2 に task を足す（task の追加。design は変わらない）。直すのは `tasklist-executor` である。

