# 議論記録（論点41〜論点45）

## 論点41: 他の MUST

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 各 MUST は、この作業で決めた論点の決定から一つに決まる。判定した回: イテレーション0）

### イテレーション0（論点41）: MUST を問う

#### 提案0（論点41）

問い: `design.md` の「要件」の MUST に、今ある二つ（引き渡し入力の 1〜8 を合意した形で取り込む、論点を示す chat でない応答では何もしない）の他に何を置くか。

a. （仮決め）次の七つを足す。

| MUST | 決めた論点 |
| --- | --- |
| hook は照らして止めるだけで、議論の記録も chat も書き換えない | 「作業の流れと担当」の担当 |
| hook が止めるのは、利用者の一つの発言に一度だけ | 論点5 |
| 照らせない項目では止めず、照らせなかった項目と理由を利用者へ知らせる。script の誤りでも止めない | 論点6 |
| hook は Claude Code だけで動き、Codex が読む `hooks/hooks.json` を置かない | 論点7・論点17 |
| 一回の照らしは 30 秒の内に終わり、session の記録は最後の要約の境目までしか読まない | 論点39 |
| hook の script と前の決定を引く script は、node の標準の module だけで書き、外の package に頼らない | 論点10。hook も、利用先で package を入れずに動く必要がある |
| 照らす項目の一覧（説明の file）と、script の項目と、決まりのそばの一行が、一対一で揃う。validator が照らす | 論点20 |

#### 検討記録（論点41・イテレーション0）

- 起点: `design.md` の「要件」の TBD（他の MUST）。
- この論点の決定で変わる `design.md` の節: 「要件」の MUST。
- 確かめた所: 論点5・論点6・論点7・論点10・論点17・論点20・論点39 の決定と、`design.md` の「作業の流れと担当」の担当の行。
- node の標準の module に限る理由: plugin は `package.json` を持たず、利用先で package を入れる手順が無い。既にある script（`inspect-discussion.mjs`、`validate-wrap-up-review.mjs`）も node の標準の module だけで書かれている。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「MUST」を探した。前の作業の決定で、この作業の MUST に足す物は無い。

#### 提案0へのフィードバック（論点41）

**結果:** 仮決めの案 a で合意（論点40・論点41・論点42 を一緒に示した返事の「ok」）

> ok

### 決定（論点41）

`design.md` の「要件」の MUST に、次の七つを足す。

- hook は照らして止めるだけで、議論の記録も chat も書き換えない（「作業の流れと担当」の担当）。
- hook が止めるのは、利用者の一つの発言に一度だけである（論点5）。
- 照らせない項目では止めず、照らせなかった項目と理由を利用者へ知らせる。script の誤りでも止めない（論点6）。
- hook は Claude Code だけで動き、Codex が読む `hooks/hooks.json` を置かない（論点7・論点17）。
- 一回の照らしは 30 秒の内に終わり、session の記録は最後の要約の境目までしか読まない（論点39）。
- hook の script と前の決定を引く script は、node の標準の module だけで書き、外の package に頼らない（論点10。plugin は `package.json` を持たず、利用先で package を入れる手順が無い）。
- 照らす項目の一覧（説明の file）と、script の項目と、決まりのそばの一行が、一対一で揃う。validator が照らす（論点20）。

選んだ理由: 各 MUST は、決めた論点の決定から一つに決まる。


## 論点42: hook が誤って止める時に、利用者が hook だけを止める手段を作るか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて（中: 作るかは決定から一つに決まらず、誤って止めた時の害の見込みで決まる。判定した回: イテレーション0）

### イテレーション0（論点42）: 止める手段を作るかを問う

#### 提案0（論点42）

問い: plugin を更新した後、hook が誤って止める（論点を示す chat の見分けを誤る、照らす項目が誤る）と分かった時、直した版を出すまでの間、利用者が hook だけを止める手段を作るか。

##### 比べる基準

1. 誤って止めた時の害が、直した版を出すまでの間、小さいまま保てるか（書き手が足した基準）
2. 作る物と確かめる物が増えないか（書き手が足した基準）

##### 案

a. （仮決め）作らない。誤りは、hook を入れた commit を戻すか直し、PATCH の版を出して plugin を更新して直す。

- 基準1: 誤って止めても、利用者の一つの発言に一度だけで（論点5）、照らせない時と script の誤りでは止めない（論点6）。害は、一つの発言ごとに答え直しが一回増えることと、画面に理由の文が出ることに留まる。
- 基準2: 増える物は無い。戻し方と版の出し方は、既にある手順（`escalate-plugin-skill-fix` の [取り込みと反映](../../../../../plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md)）に従う。

b. 環境変数（仮の名前 `TUMEDA_DEV_TOPIC_PRESENTATION_CHECK`。値が `off` なら何もせず終わる）で止められるようにする。利用者は settings の `env` か shell で置く。

- 基準1: 直した版を出すまでの間も、置いたその場から止まる。
- 基準2: script の分岐と test が一つずつ増える。settings の `env` に置いた値が hook に届くかは Claude Code の文書に書かれておらず（文書は hook が「Claude Code の環境で走る」とだけ書く）、もう一度技術検証が要る。

（使わない手段: settings の `disableAllHooks` は、利用先 repository の他の hook（思考の作法を毎ターン差し込む hook 等）も止める。plugin を止めると、skill も使えなくなる。）

#### 検討記録（論点42・イテレーション0）

- 起点: Step 4 の「作業の外へ残る変化の引き継ぎ」。plugin の版を出して更新すると、hook は作業を破棄しても利用先の session で動き続けるため、更新・確かめ・戻す手段を受け入れ基準に入れる（論点43）。そのうち、戻すまでの間の止め方が決定から一つに決まらないため、立てた。
- この論点の決定で変わる `design.md` の節: 「runtime・設定・環境構築」、「文書以外に作るfileの中身」（b なら）、受け入れ基準（論点43）。
- Claude Code の hook の文書（Web で読んだ）: plugin の hook は plugin が有効な間だけ動く。`disableAllHooks` は hook を全部止める。一つの hook だけを止める設定は、文書の読めた範囲に無かった。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「止める手段」「hook」を探した。前の作業の決定で、hook の止め方を決めた物は無い。

#### 提案0へのフィードバック（論点42）

**結果:** 仮決めの案 a で合意（論点40・論点41・論点42 を一緒に示した返事の「ok」）

> ok

### 決定（論点42）

hook だけを止める手段は作らない。誤って止めると分かった時は、hook を入れた commit を戻すか直し、PATCH の版を出して plugin を更新して直す。版の出し方と更新は、`escalate-plugin-skill-fix` の [取り込みと反映](../../../../../plugins/tumeda-dev/skills/plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md) に従う。

選んだ理由: 誤って止めても、利用者の一つの発言に一度だけで（論点5）、照らせない時と script の誤りでは止めない（論点6）。害は、直した版を出すまでの間、一つの発言ごとに答え直しが一回増えることと、画面に理由の文が出ることに留まる。作る物と確かめる物が増えない。

採らなかった案と理由:

- 環境変数で止められるようにする: script の分岐と test が増え、settings の `env` に置いた値が hook に届くかを確かめる技術検証がもう一度要る。
- settings の `disableAllHooks`: 利用先 repository の他の hook も止める。
- plugin を止める: skill も使えなくなる。


## 論点43: 受け入れ基準

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 受け入れ基準は、MUST と、作る物の確かめ方と、作業の外へ残る変化の戻し方から決まる。判定した回: イテレーション0）

### イテレーション0（論点43）: 受け入れ基準を問う

#### 提案0（論点43）

問い: `design.md` の「受け入れ基準」に、何を確かめれば、この作業を受け入れたとするか。

a. （仮決め）次の八つにする。

1. 引き渡し入力の 1〜8 が、議論の記録の論点1〜論点43 の決定の置き場と文面で入っている。
2. `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。`test-task-design-handoff.mjs`、`inspect-discussion.test.mjs`、`validate-wrap-up-review.test.mjs`、`test-cloud-environment-recovery.mjs`、新しい二つの test（`validate-topic-presentation.test.mjs`、`search-past-decisions.test.mjs`）が通る。
3. hook の test が、論点40 の case を全部持つ。前の決定を引く script の test が、技術検証（[spike/prior-decision-search/README.md](../spike/prior-decision-search/README.md)）で試した三つの題で、要った決定が上位 10 件に入ることを確かめる。
4. この作業の session の記録に、hook の照らす関数を走らせ、30 秒の内に終わる。かかった時間を tasklist の実施の記録に書く。
5. branch の plugin を `claude --plugin-dir` で読ませた対話の session（tmux の中、Haiku 5.5、一時の directory に置いた議論の記録）で、次を確かめる。
   - 行の頭にローマ数字の記号を置いて論点を示した応答が、一度だけ止められ、理由の文が画面に出る。
   - 答え直した応答は止められない。
   - 論点を示さない応答には、何も出ない。
   - 走らせる前に利用者の承認を取る。インストール済みの同じ名前の plugin と並んで読めなければ、plugin を更新した後に同じことを確かめる。
6. 起点の具体例以外の具体例二つ（うち一つは当てはまらないはずのもの）に、新しい決まり（比べる基準、記号、データの例、カタログ、再発防止の案を場面から作る、暗黙の婉曲表現）を当てた結果を、検証の記録 `check-new-rules-on-other-cases.md` に書く（task-design の Step 4 の「新しい判断基準の検証」）。
7. 変えた md に `document-review` を通し、編集後の `skill-update-review` の結果を `skill-update-review.md` に残す。
8. 配布 version の宣言 4 箇所と `expectedRelease` が `10.6.0` で揃う。plugin を更新した後、hook が誤って止めると分かった時の戻し方は、`design.md` の「runtime・設定・環境構築」の論点42 の段落のとおりとする。

#### 検討記録（論点43・イテレーション0）

- 起点: `design.md` の「要件」の受け入れ基準の TBD。
- この論点の決定で変わる `design.md` の節: 「要件」の受け入れ基準。
- 確かめた所:
  - 群 1 の作業の受け入れ基準（同じ並びの作業の前例）。決定の置き場と文面、test、起点以外の具体例二つ、`document-review` と `skill-update-review`、version の形に倣った。
  - 論点40（test の case）、論点41（MUST）、論点42（hook だけを止める手段は作らず、戻すか直して PATCH の版を出す）の決定。
  - task-design の Step 4 の「作業の外へ残る変化の引き継ぎ」。plugin の版を出して更新すると、作業を破棄しても hook は利用先の session で動き続けるため、確かめる手段（5）と戻す手段（8）を入れた。
  - `claude --help` に、`--plugin-dir <path>`（その session だけ、directory から plugin を読む）がある。test は関数を照らすだけで、Claude Code が `plugin.json` の `hooks` から設定を読み、`${CLAUDE_PLUGIN_ROOT}` を解いて `node` で script を走らせるかは、動かさないと分からない（5）。インストール済みの同じ名前の plugin と並べて読めるかは確かめていない。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「受け入れ基準」を探した。群 1 の作業の受け入れ基準を、上のとおり使った。

#### 提案0へのフィードバック（論点43）

**結果:** 仮決めの案 a で合意（論点43 を示した返事の「ok」）

> ok

### 決定（論点43）

`design.md` の「受け入れ基準」を、次の八つにする。

1. 引き渡し入力の 1〜8 が、議論の記録の論点1〜論点43 の決定の置き場と文面で入っている。
2. `node scripts/verification/validate-plugin.mjs` が「plugin validation passed」を出す。`test-task-design-handoff.mjs`、`inspect-discussion.test.mjs`、`validate-wrap-up-review.test.mjs`、`test-cloud-environment-recovery.mjs`、新しい二つの test（`validate-topic-presentation.test.mjs`、`search-past-decisions.test.mjs`）が通る。
3. hook の test が、論点40 の case を全部持つ。前の決定を引く script の test が、技術検証（spike/prior-decision-search）で試した三つの題で、要った決定が上位 10 件に入ることを確かめる。
4. この作業の session の記録に、hook の照らす関数を走らせ、30 秒の内に終わる。かかった時間を tasklist の実施の記録に書く。
5. branch の plugin を `claude --plugin-dir` で読ませた対話の session（tmux の中、Haiku 5.5、一時の directory に置いた議論の記録）で、行の頭にローマ数字の記号を置いて論点を示した応答が一度だけ止められて理由の文が画面に出ること、答え直した応答は止められないこと、論点を示さない応答には何も出ないことを確かめる。走らせる前に利用者の承認を取る。インストール済みの同じ名前の plugin と並んで読めなければ、plugin を更新した後に同じことを確かめる。
6. 起点の具体例以外の具体例二つ（うち一つは当てはまらないはずのもの）に、新しい決まり（比べる基準、記号、データの例、カタログ、再発防止の案を場面から作る、暗黙の婉曲表現）を当てた結果を、検証の記録 `check-new-rules-on-other-cases.md` に書く。
7. 変えた md に `document-review` を通し、編集後の `skill-update-review` の結果を `skill-update-review.md` に残す。
8. 配布 version の宣言 4 箇所と `expectedRelease` が `10.6.0` で揃う。plugin を更新した後、hook が誤って止めると分かった時は、論点42 の戻し方で直す。

選んだ理由: 群 1 の作業の受け入れ基準の形（決定の置き場と文面、test、起点以外の具体例二つ、`document-review` と `skill-update-review`、version）に倣い、論点40・論点41・論点42 の決定を確かめる物を足した。5 は、test が関数を照らすだけで、Claude Code が `plugin.json` の `hooks` から設定を読み、`${CLAUDE_PLUGIN_ROOT}` を解いて `node` で script を走らせるかは動かさないと分からないためである。plugin の版を出して更新すると、作業を破棄しても hook は利用先の session で動き続けるため、確かめる手段（5）と戻す手段（8）を入れた（task-design の Step 4 の「作業の外へ残る変化の引き継ぎ」）。

## 論点44: 論点12 と論点14 の文を、設計の中で適用するか、tasklist の実行で書くか

**ステータス:** 決定

**種別:** 認識齟齬

**重さ:** 確かめるだけ（全部小: 書く工程は、task-design の Step 5 の掲載の条件と、論点9 の決定の「書く工程は `design.md` の付録の「変更の実行区分」で決める」から一つに決まる。判定した回: イテレーション0）

### イテレーション0（論点44）: 書く工程を問う

#### 提案0（論点44）

問い: 論点12（比べる基準）と論点14（データの例の型と仮の名前）の決定は、末尾に「文面は…tasklist の実行で書く」と書いている。`design.md` の付録の「変更の実行区分」は、二つを「設計中に反映する」側に置いている。どちらに揃えるか。

a. （仮決め）設計の中で、他の文書・skill の文と一続きに適用する。論点12 と論点14 の決定の末尾の一行を「文面は提案0 の差分と段落を元に、設計の中で適用する（論点44）」に直す。

- 根拠: task-design の Step 5 は、tasklist に載せるのを、本番成果物の runtime の変更（test で確かめる code）、段階を踏む作業、利用者が掲載を明示した作業に限る。skill・docs の文は、合意済みの中身から一意に変えられ、一つの連続した反映と validation で終わるため、task-design の中で扱う。論点9 の決定も、書く工程を付録の区分で決めるとしている。群 1 の作業も、文書・skill の文を設計の中で適用し、script と version を tasklist に載せた。
- 決定の「tasklist の実行で書く」は、書く工程を決める前に書いた言い回しで、利用者が tasklist への掲載を求めた言葉ではない（論点12・論点14 の検討記録とフィードバックに、掲載を求める利用者の言葉は無い）。

b. 決定のとおり、tasklist の実行で書く。付録の区分の二つの行を tasklist の側へ移す。

#### 検討記録（論点44・イテレーション0）

- 起点: 論点43 の後、付録の区分のとおり文書・skill の文を設計の中で適用し始めた時に、論点12 と論点14 の決定の末尾の一行が付録の区分と食い違うと気づいた。論点11・論点13・論点9・論点22〜論点24・論点27〜論点29・論点33・論点36 の文は、付録の区分のとおり設計の中で適用した（validator と既にある test は通った）。論点12 と論点14 の文は、まだ適用していない。
- 原因: 論点12 と論点14 の提案を書いた時、書く工程を確かめずに「tasklist の実行で書く」と書いた。論点9 では、同じ所を「書く工程は付録の区分で決める」と書いていた。
- この論点の決定で変わる `design.md` の節: 付録の「変更の実行区分」（b なら）。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「設計の中で適用」「tasklist に載せる」を探した。群 1 の作業の付録の区分（文書・skill の文は設計の中、script と version は tasklist）を、上のとおり使った。

#### 提案0へのフィードバック（論点44）

**結果:** 仮決めの案 a で合意（論点44 を示した返事の「ok」）

> ok

### 決定（論点44）

論点12 と論点14 の文は、設計の中で、他の文書・skill の文と一続きに適用する。論点12 と論点14 の決定の末尾の一行を「文面は提案0 の差分と段落を元に、設計の中で適用する（論点44）」に直す。

選んだ理由: task-design の Step 5 は、tasklist に載せるのを、本番成果物の runtime の変更、段階を踏む作業、利用者が掲載を明示した作業に限り、skill・docs の文はこのどれにも当たらない。論点9 の決定も、書く工程を `design.md` の付録の「変更の実行区分」で決めるとしている。決定の「tasklist の実行で書く」は、書く工程を確かめずに書いた言い回しで、利用者が掲載を求めた言葉ではない。

採らなかった案と理由: 決定のとおり tasklist の実行で書く。文書・skill の文が tasklist の掲載の条件に当たらず、他の文と書く工程が分かれる。
