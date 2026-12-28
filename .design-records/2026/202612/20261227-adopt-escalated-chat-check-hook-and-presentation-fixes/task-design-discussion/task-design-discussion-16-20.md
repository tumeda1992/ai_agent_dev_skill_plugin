# 議論記録（論点16〜論点20）

## 論点16: 配布 version の上げ方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 決め方は `maintenance-plugin-context/plugin-version.md` が定める。判定した回: イテレーション0）

### イテレーション0（論点16）: 上げ方を問う

#### 提案0（論点16）

問い: この作業で、配布 version をどう上げるか。

a. （仮決め）MINOR を上げ、`10.5.0` から `10.6.0` にする。

- 上げる所: `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の `tumeda-dev` の `version`、`scripts/verification/validate-plugin.mjs` の `expectedRelease`。
- `breaking_changes/` の記録は作らない。この作業は、以前の版の skill が作った成果物を今の版で読めなくする変更（見出し・label の名前、置き場の path）を含まない。`route-to-cause-owner.md` の節の名前の変更（論点33）は skill の内部指示の見出しで、成果物の見出しではない。
- 根拠: `plugin-version.md` の「MINORとPATCHの境界は「consumerが新たに呼べるものが増えたか」で判定する」。この作業で、利用側が新しく使える物（Stop の hook、前の決定を引く script、提案の型 `stored-data-rows.md`）が増える。

b. PATCH を上げ、`10.5.1` にする。hook と script を、既にある skill の中身の修正と見る。

#### 検討記録（論点16・イテレーション0）

- 決める範囲: この作業で配布 version をどう上げるか。
- 既決: `plugin-version.md` は、利用側が新しく呼べる物（command、export）が増えたら MINOR を上げるとする。今の version は `10.5.0` である。
- 残る不足: 新しく呼べる物の一覧（hook、script）が、論点17 等で決まる。
- 新しく使える物は、論点17（hook）、論点10・論点38（前の決定を引く script）、論点14（提案の型）で決まった。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「version」「MINOR」を探した。群 1 の作業は、締めくくりの新しい内部指示と script を足して `10.4.9` から `10.5.0` へ MINOR を上げた。

#### 提案0へのフィードバック（論点16）

**結果:** 仮決めの案 a で合意（論点38・論点21・論点18・論点16 を一緒に示した返事の「OK」）

> OK

### 決定（論点16）

配布 version の MINOR を上げ、`10.5.0` から `10.6.0` にする。

- 上げる所: `plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、root の `.claude-plugin/marketplace.json` の `version` と `plugins[]` の `tumeda-dev` の `version`、`scripts/verification/validate-plugin.mjs` の `expectedRelease`。
- `breaking_changes/` の記録は作らない。この作業は、以前の版の skill が作った成果物を、見出し・label の名前や置き場の path で読めなくする変更を含まない。`route-to-cause-owner.md` の節の名前の変更（論点33）は skill の内部指示の見出しで、成果物の見出しではない。

選んだ理由: `maintenance-plugin-context/plugin-version.md` の「MINORとPATCHの境界は「consumerが新たに呼べるものが増えたか」で判定する」。この作業で、利用側が新しく使える物（Stop の hook、前の決定を引く script、提案の型 `stored-data-rows.md`）が増える。

採らなかった案と理由: PATCH（`10.5.1`）。新しく使える物が増えるため、規約の PATCH（既存 skill の内容修正、docs の追加・変更）に当たらない。


## 論点17: hook の設定と script の置き場と名前

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 名前は、置く物の中身と読む人から作るが、語の選び方は利用者の受け取り方で変わりうる。他は小。示す回で判定し直した: 変わらない）

**依存先:** 論点2（照らす項目の一覧を facilitate-discussion の内部指示に分けると決まれば、script を同じ skill の `scripts/` に置くかを決められる）、論点7（Codex でも動かすかで、hook の設定の置き場と、script が呼び出し元を見分けるかが決まる）

### イテレーション0（論点17）: 置き場と名前を問う

#### 提案0（論点17）

問い: hook の設定の file、hook の script とその test、hook の側の説明の file（照らす項目の一覧と止められた時の直し方。論点2・論点20）を、plugin のどこに、何という名前で置くか。

置き場と名前は一つの問いとして問う。file の名前は直上の directory の文脈を引き継ぐ（`naming/file.md` の「直上ディレクトリのコンテキストを継承する」）ため、置き場を変えると名前も変わる。

##### 置く物

- hook の設定: Claude Code が読む JSON。`.claude-plugin/plugin.json` の `hooks` で名指す（論点7）。`hooks/hooks.json` には置かない（Codex が既定で読むため）。中身の例:

  ```json
  {
    "hooks": {
      "Stop": [
        {
          "hooks": [
            {
              "type": "command",
              "command": "node",
              "args": ["${CLAUDE_PLUGIN_ROOT}/hooks/validate-topic-presentation.mjs"]
            }
          ]
        }
      ]
    }
  }
  ```

  `${CLAUDE_PLUGIN_ROOT}` は plugin の入った版の絶対 path に置き換わる。path を含む hook は、`command` と `args` に分けて書く形が勧められている（Claude Code の hook の文書）。
- hook の script: 応答の終わりに、論点を示す chat を照らし、外れていれば止める（論点1・論点4・論点5）。読む人は、群 3 で項目を足す作業者と、止められた理由を辿る書き手である。
- script の test: node の test。repository の全体の test の一覧（root の `README.md` と `.agents/skills/tumeda-dev-plugin-context.md`）に足す。
- 説明の file: 照らす項目の一覧の正（論点20）。止めた理由の文が、この file を指す。

##### 比べる基準

1. 探す人が見つけられるか。Claude Code の plugin は、hook を `hooks/` に置く形を既定とする。
2. plugin の中の、既にある置き方と役割が揃うか。plugin の直下の `scripts/` は、skill が呼ぶ共用の script（`scripts/github/create_or_get_pr.sh`、`scripts/cloud-environment/`）の置き場である。
3. 名前が初見で中身を表し、照らす範囲（論点4: 論点を示す chat だけ）と合うか。
4. plugin の script の名前と揃うか。照らす script は `validate-` で始まる（`validate-wrap-up-review.mjs`、`validate-plugin.mjs`）。

##### 案

a. （推奨）plugin の直下に `hooks/` を作り、次のように置く。

```text
plugins/tumeda-dev/
├── .claude-plugin/plugin.json             "hooks": "./hooks/claude-code.json" を足す
├── .codex-plugin/plugin.json              変えない（論点7）
└── hooks/                                 新しい directory。hooks.json は置かない
    ├── claude-code.json                   Claude Code の hook の設定。Stop で下の script を呼ぶ
    ├── validate-topic-presentation.mjs    hook の script（論点を示す chat を照らす）
    ├── validate-topic-presentation.test.mjs
    └── validate-topic-presentation.md     照らす項目の一覧と、止められた時の直し方
```

- 基準1: hook を探す人は `hooks/` を見る。
- 基準2: skill が呼ぶ `scripts/` と、Claude Code が呼ぶ `hooks/` を分ける。
- 基準3: `validate-topic-presentation`（論点の示し方を照らす）は、照らす範囲と合う。説明の file は script と同じ名前にし、組であることを示す。
- 基準4: `validate-` で揃う。設定の file は、直上の `hooks/` を重ねず `claude-code.json` にする。
- あわせて行う変更:
  - `scripts/verification/validate-plugin.mjs` に、`plugin.json` の `hooks` が名指す file があることと、`hooks/hooks.json` が無いことを照らす処理を足す。後の作業者が、Claude Code の慣習に倣って `hooks/hooks.json` を作ると、Codex が読むためである。
  - 全体の test の一覧（root の `README.md` の「変更時の検証と前提」と `.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」）に、`node --test plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` を足す。

b. 置き場を、plugin の直下の `scripts/topic-presentation/` にする（名前は a と同じ。設定の file は `claude-code-hooks.json`）。

- 基準1: hook を `hooks/` で探す人は見つけにくい。
- 基準2: `scripts/` に、skill が呼ばない、Claude Code が呼ぶ script が混ざる。

c. 置き場は a と同じにし、名前を保留メモ 013 の題の語から `check-presented-chat` にする。

- 基準3: 「presented chat（示した chat）」は応答の全部に当たり、論点を示す chat に限ることが名前から読めない。
- 基準4: 照らす script の `validate-` と揃わない。

a を推す。決め手は、Claude Code が呼ぶ物を `hooks/` に集め、名前が照らす範囲を表すことである。

##### この提案に含めないもの

- 設定の `timeout` 等、応答のたびに動く負荷の上限（`design.md` の runtime の TBD）。
- 説明の file の見出しの組み立てと、項目の名前（論点18）。

#### 検討記録（論点17・イテレーション0）

##### 調査: plugin の中の置き方と、Claude Code の plugin の hook の決まり

問い: plugin の中で、script と説明の file はどこに置かれているか。Claude Code は、plugin の hook の設定と script をどう名指すか。
方法: `plugins/tumeda-dev/` の直下と、`skills/` の下の `scripts/` を一覧し、plugin の直下の `scripts/` を呼ぶ文書を検索した。`.claude-plugin/plugin.json` を読んだ。Claude Code の plugin の文書（plugins reference の頁）と hook の文書（hooks reference の頁）を、web の頁を読む agent に読ませた（論点5 と同じ回）。
見つかった事実:

- `plugins/tumeda-dev/` の直下は、`.claude-plugin/`、`.codex-plugin/`、`docs/`、`model-profiles.md`、`scripts/`、`skills/` である。`hooks/` は無い。
- plugin の直下の `scripts/` は、`cloud-environment/`（`docs/agent_execution_standards/cloud_environment_recovery.md` から link される）と `github/create_or_get_pr.sh`（`share-work-in-progress`、`tasklist-executor`、tasklist の雛形が呼ぶ）を持つ。どれも skill の手順が呼ぶ script である。
- skill の中の script は、`facilitate-discussion/scripts/inspect-discussion.mjs` と `.test.mjs`、`task-design/scripts/extract-handoff-input.mjs`、`validate-wrap-up-review.mjs` と `.test.mjs` である。名前は動詞と目的語の kebab で、照らす script は `validate-` で始まる。test は同じ名前に `.test.mjs` を付ける。
- `.claude-plugin/plugin.json` は `name`、`description`、`version`、`author`、`skills` を持ち、`hooks` を持たない。
- plugins reference: `hooks` は、`.json` の file の path、`settings.json` と同じ形の hook の object、その両方の配列を受ける。file は最上位に `hooks` の key を持つ必要がある。manifest の path は plugin の root からで、`./` で始める。Claude Code は、名指した物を `hooks/hooks.json`（あれば）と合わせて読む。
- hooks reference: `${CLAUDE_PLUGIN_ROOT}` は plugin の入った版の絶対 path に置き換わる。path を含む hook は `command` と `args` に分けて書く形を勧める。
- 前の決定: 論点7 は、設定を `hooks/hooks.json` に置かず `plugin.json` の `hooks` で名指す file に置くと決めた（Codex は `hooks/hooks.json` を既定で読む）。`.design-records/` に、plugin の hook の置き場を決めた前の作業は無い（論点5 の検討記録で探した）。

##### 判断: a を推す

`scripts/` は skill が呼ぶ共用の script の置き場で、Claude Code が呼ぶ hook は役割が違う。`hooks/` は Claude Code の慣習の置き場で、探す人が最初に見る。名前は、論点4 で照らす範囲を論点を示す chat に限ったため、それを表す語にした。`validate-discussion-chat`（議論の chat を照らす）も考えたが、議論の中の応答の全部（報告を含む）に読め、照らす範囲より広い。

#### 提案0へのフィードバック（論点17）

**結果:** 推す案 a で合意（論点17・論点6・論点9 を一緒に示した返事）

> OK

まとめて示した時の「OK」として、示した三つの論点の推す案への合意と読む。

### 決定（論点17）

plugin の直下に `hooks/` を作り、hook の設定、script、その test、説明の file を置く。`hooks/hooks.json` は置かない。

```text
plugins/tumeda-dev/
├── .claude-plugin/plugin.json             "hooks": "./hooks/claude-code.json" を足す
├── .codex-plugin/plugin.json              変えない（論点7）
└── hooks/
    ├── claude-code.json                   Claude Code の hook の設定。Stop で下の script を呼ぶ
    ├── validate-topic-presentation.mjs    hook の script（論点を示す chat を照らす）
    ├── validate-topic-presentation.test.mjs
    └── validate-topic-presentation.md     照らす項目の一覧と、止められた時の直し方（論点2・論点20）
```

- 設定は、最上位に `hooks` の key を持ち、Stop の command の hook を一つ持つ。script は `"command": "node"`、`"args": ["${CLAUDE_PLUGIN_ROOT}/hooks/validate-topic-presentation.mjs"]` の形で呼ぶ。
- `scripts/verification/validate-plugin.mjs` に、`plugin.json` の `hooks` が名指す file があることと、`plugins/tumeda-dev/hooks/hooks.json` が無いことを照らす処理を足す。後の作業者が Claude Code の慣習に倣って `hooks/hooks.json` を作ると、Codex が読むためである。
- 全体の test の一覧（root の `README.md` の「変更時の検証と前提」と、`.agents/skills/tumeda-dev-plugin-context.md` の「全体 test command」）に、`node --test plugins/tumeda-dev/hooks/validate-topic-presentation.test.mjs` を足す。

選んだ理由: plugin の直下の `scripts/` は skill の手順が呼ぶ共用の script の置き場で、Claude Code が呼ぶ hook と役割が違う。`hooks/` は Claude Code の plugin の hook の既定の置き場で、探す人が最初に見る。`validate-topic-presentation`（論点の示し方を照らす）は、照らす範囲（論点4: 論点を示す chat だけ）を表し、照らす script の `validate-` と揃う。説明の file は script と同じ名前にし、組であることを示す。設定の file は、直上の `hooks/` を重ねず `claude-code.json` にする。

採らなかった案と理由:

- plugin の直下の `scripts/topic-presentation/` に置く: hook を `hooks/` で探す人が見つけにくく、skill が呼ばない script が `scripts/` に混ざる。
- 名前を保留メモ 013 の題の語から `check-presented-chat` にする: 「示した chat」は応答の全部に当たり、照らす範囲が名前から読めない。照らす script の `validate-` とも揃わない。
- 名前を `validate-discussion-chat` にする: 議論の中の応答の全部（報告を含む）に読め、照らす範囲より広い。

含めないもの: 設定の `timeout` 等、応答のたびに動く負荷の上限（`design.md` の runtime の TBD）。説明の file の見出しの組み立てと項目の名前（論点18）。

## 論点18: 止めた理由の文の形

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小: 理由の文に載せる物は、照らす項目（論点9・論点13・論点14・論点15・論点25・論点26・論点34）と、決まりの在りかと直し方の置き場（論点2・論点17・論点20）から決まる。判定した回: イテレーション0）

### イテレーション0（論点18）: 理由の文の形を問う

#### 提案0（論点18）

問い: hook が止めた時の理由の文（Stop の hook の `reason`。答え直す assistant が読む）と、利用者へ知らせる一行（`systemMessage`）を、どの形にするか。

a. （仮決め）次の形にする。

止めた時の理由の文:

```text
[tumeda-dev: 論点の示し方の照らし] 論点を示す chat が、次の決まりから外れた。
- 論点26 の提案1: 比べる基準の節が無い（決まり: <docs の絶対 path>/think_standards/making_and_choosing_options.md の「補助: 提案には、相手が答えるのに要る情報を全て載せる」）
- 最後の要約の後に開いていない: <docs の絶対 path>/documentation_standards/everyday_wording.md（項目: カタログ）
直し方: <hooks の絶対 path>/validate-topic-presentation.md の「止められた時の直し方」を読み、外れた項目の決まりを開いて読み直し、議論の記録と chat を直して答え直す。
```

- 一行目は決まった書き出しにする。この書き出しで、最後の利用者の発言の後に一度止めたかを見分ける（論点5）。
- 外れた項目ごとに一行で、外れた論点と提示（論点番号と提案番号）、外れた中身、決まりの在りか（file と見出し）を書く。在りかは、説明の file の項目が指す link と同じにする（論点20）。
- path は、`${CLAUDE_PLUGIN_ROOT}` を解いた絶対 path で書く。答え直す assistant が、そのまま開けるようにするためである。

利用者へ知らせる一行（`systemMessage`）:

```text
tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: 論点26 の提案1（比べる基準の節が無い）
tumeda-dev の hook: 次の項目を照らせなかった: その往復で開いたか（session の記録の最後の返答が、応答と一致しない）
```

- 外れたまま通した時（論点5）と、照らせなかった時（論点6）で、書き出しを分ける。外れた項目と照らせなかった項目は、項目の名前と論点番号を括弧で添える。

b. 理由の文に、決まりの文そのものを写す。説明の file に決まりの文を写さない（論点2）のと食い違い、決まりを直すと理由の文も直す所が増える。

#### 検討記録（論点18・イテレーション0）

- 確かめた所: 論点2 の決定（直し方は説明の file に置き、決まりの文は写さない）、論点5 の決定（決まった書き出しで、一度止めたかを見分ける）、論点6 の決定（照らせない時の知らせ方）、論点17 の決定（説明の file は `hooks/validate-topic-presentation.md`）、論点20 の決定（説明の file を項目の一覧の正にし、項目ごとに決まりの在りかへ link する）。
- 書き出しの「論点の示し方の照らし」は、hook の名前 `validate-topic-presentation`（論点の示し方を照らす）を日本語にした。
- 過去の作業の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` で「reason」「理由の文」「systemMessage」を探した。この作業の論点2・論点5・論点6・論点17・論点20 の外に、前の作業の決定は無い。

#### 提案0へのフィードバック（論点18）

**結果:** 仮決めの案 a で合意（論点38・論点21・論点18・論点16 を一緒に示した返事の「OK」）

> OK

### 決定（論点18）

hook が止めた時の理由の文（Stop の hook の `reason`）と、利用者へ知らせる一行（`systemMessage`）を、次の形にする。

止めた時の理由の文:

```text
[tumeda-dev: 論点の示し方の照らし] 論点を示す chat が、次の決まりから外れた。
- 論点26 の提案1: 比べる基準の節が無い（決まり: <docs の絶対 path>/think_standards/making_and_choosing_options.md の「補助: 提案には、相手が答えるのに要る情報を全て載せる」）
- 最後の要約の後に開いていない: <docs の絶対 path>/documentation_standards/everyday_wording.md（項目: カタログ）
直し方: <hooks の絶対 path>/validate-topic-presentation.md の「止められた時の直し方」を読み、外れた項目の決まりを開いて読み直し、議論の記録と chat を直して答え直す。
```

- 一行目は決まった書き出しにし、この書き出しで、最後の利用者の発言の後に一度止めたかを見分ける（論点5）。
- 外れた項目ごとに一行で、外れた論点と提示（論点番号と提案番号）、外れた中身、決まりの在りか（file と見出し）を書く。在りかは、説明の file の項目が指す link と同じにする（論点20）。
- path は、`${CLAUDE_PLUGIN_ROOT}` を解いた絶対 path で書く。

利用者へ知らせる一行:

```text
tumeda-dev の hook: 答え直した後も、次の項目が外れたまま残った: 論点26 の提案1（比べる基準の節が無い）
tumeda-dev の hook: 次の項目を照らせなかった: その往復で開いたか（session の記録の最後の返答が、応答と一致しない）
```

- 外れたまま通した時（論点5）と、照らせなかった時（論点6）で書き出しを分け、項目の名前と論点番号を括弧で添える。

選んだ理由: 論点2（直し方は説明の file に置き、決まりの文は写さない）、論点5（決まった書き出しで一度止めたかを見分ける）、論点6（照らせない時の知らせ方）、論点17（説明の file の置き場と名前）、論点20（項目ごとに決まりの在りかへ link する）から決まる。絶対 path にするのは、答え直す assistant がそのまま開けるようにするためである。

採らなかった案と理由: 理由の文に決まりの文そのものを写す。決まりの文を写さない（論点2）のと食い違い、決まりを直すと理由の文も直す所が増える。


## 論点19: hook が、暗黙の婉曲表現の語をどう見分け、同じ文に何があれば通すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（利用者の前提への依存 中: 一覧の語の近くに何があれば通すかで、止めすぎと見逃しの釣り合いが変わる。他は小。示す回で判定し直した: 変わらない）

**依存先:** 論点31（意味で決まる項目を何にどう判断させるかが決まれば、この論点の照らし方が決まる）、論点32（判断させる言語モデルと、渡す物と返させる形が決まれば、暗黙の婉曲表現の項目で何を渡すかを決められる）。論点2（一覧を照らす項目の内部指示に置くかが決まる）、論点11（暗黙の婉曲表現の決まりの文面が決まれば、一覧に載せる語と、通す書き方（code の名前、「名前は後の論点で決める」）を合わせられる）

### イテレーション0（論点19）: 見分け方と通す条件を問う

#### 提案0（論点19）

問い: hook は、論点を示す chat の中の一覧の語（今は「口」「持つ」「答える」）を、どう見分け、同じ文に何があれば止めずに通すか。

元の題は「語の一覧の置き場と照らし方」を並べていた。置き場を外しても照らし方への答えは成り立つため、置き場は論点30 に分けた。

##### 困ること

- 「口」は熟語の中の字として出る（入口、口座、口調）。熟語まで止めると、論点を示す chat の多くが止まる。
- 「持つ」「答える」は形を変えて出る（持ち、持っ、答え、答えて）。元の作業の件も「持ち」「答える」だった。
- 利用者の発言を引いた所（`>` の行）や code block の中に一覧の語があっても、書き手の文ではない。
- 決まりの文（論点11 の型4）は、指す物を同じ文に書く。名前が未定なら「名前は後の論点で決める」と添える。

##### 比べる基準

1. 引き渡された二件（人数を誰が「持ち」、誰が「答える」か。依頼の「口」を層の違う物に使った）を止めるか。
2. 指す物を書いた文を止めないか。
3. 熟語の中の字と、利用者の発言を引いた所を止めないか。

##### 案

a. （推奨）語ごとに「当てる形」と「外す形」を一覧に持ち、次のように照らす。

- 見る所: chat の本文（`last_assistant_message`）。`>` で始まる行と、code block の中は見ない。
- 見分け: 当てる形が出て、外す形に当たらない所を、一覧の語の出た所とする。
  - 「口」: 前後のどちらの字も漢字でない「口」。入口、口座、口調等の熟語は外す形にする。
  - 「持つ」: 持つ、持ち、持っ、持た、持て。後ろに漢字が続く熟語（持続、持参）は外す。
  - 「答える」: 答える、答え、答えて。決まった言い回しの「答え方」は外す。
- 通す条件: その語が出た文（句点か改行で区切る）に、`` ` `` で囲んだ code の名前か、「名前は後の論点で決める」がある。
- 基準1: 二件の文には code の名前が無く、止める。基準2: 通す。基準3: 熟語と引用を外す。
- 受け入れる代償（[引き渡し入力](../handoff-input.md) の 3 の「受け入れた代償」）: 指す物が自明な文（例「table が列を持つ」）でも、同じ文に code の名前が無ければ止める。

b. 通す条件を、同じ段落（空行で区切る）に code の名前があることに緩める。

- 基準1: 段落の他の文に code の名前があれば通し、二件のうち、段落に path や file 名を並べた文では止めない。基準2・3: a と同じか、止める数が減る。

c. 通す条件を、語の直後の括弧の中に指す物を書くことに狭める（「口（`GET /api/...` の endpoint）」）。

- 基準2: 同じ文の別の所に指す物を書いた文も止める。決まりの文（同じ文に書く）より狭い。

a を推す。決め手は、論点11 で決めた決まり（指す物を同じ文に書く）と同じ単位で照らすことである。

##### この提案に含めないもの

- 語の一覧の置き場（論点30）。
- 一覧の語を足す時の手順（論点20 の決定の、群 3 で項目を足す時と同じ形で足す）。

#### 検討記録（論点19・イテレーション0）

##### 調査: 引き渡された件の文と、一覧の語の出方

問い: 引き渡された件の文は、どの形の語を含み、同じ文に何があったか。一覧の語は、指す物を書いた文にも出るか。
方法: [引き渡し入力](../handoff-input.md) の 3 の具体例・確かめ・受け入れた代償を読み返した。論点11 の決定（型4 の決まり）を読んだ。この作業の chat と議論の記録で、「口」「持つ」「答え」の出方を思い返した。
見つかった事実:

- 人数の件の文は「人数を誰が『持ち』、誰が『答える』か」で、同じ文に code の名前は無い。
- 「口」の件では、依頼の「口」を API の endpoint、repository の method、command の入口のどれにも使った。path を添えた文もあった（3 の「採らなかった案」: 「path を添えても何か分からなかった」）。
- 3 の 4 は、語の近くに指す物の code の名前か「名前は後の論点で決める」があるかを照らすとし、3 の「受け入れた代償」は、指す物が自明な文でも止めることを受け入れている。
- 論点11 の決定の型4: 指す物を同じ文に書き、名前が未定なら「名前は後の論点で決める」と添える。
- この作業の chat にも「持つ」は度々出る（「説明の file は、項目ごとに……を持つ」）。多くは同じ文に code の名前がある。
- 前の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` に、Stop の hook と、hook が照らす項目を決めた前の作業は無い（論点5 の検討記録で探した）。

範囲内で見つからなかったこと: 一覧の語の出方を数えた結果（この作業の chat で、一覧の語が出た文のうち、code の名前の無い文の割合）。数えていない。

##### 判断: a を推す

照らす単位を決まりの文と同じ「同じ文」にすれば、hook に止められた書き手は、決まりの型4 のとおりに直せば通る。段落に緩めると、「口」の件のように path を並べた段落で通り、件を止められない。熟語と引用は、外す形と見る所で外す。

#### 提案0へのフィードバック（論点19）

**結果:** 修正要求（決まった語の一覧に当てる照らし方を退けた）

> 19,30について、各語についてルールベースでやろうとしている？ 事もあろうに大言語モデルが？
> これが解決したとして「口」しかカバーできないじゃん
>
> 25ok

照らし方を、決まった語の一覧に当てる形で示したことへの訂正である。件の原因は、一般に見える語で設計の中の物を指し、指す物を書かないことで、語は件ごとに違う。一覧に当てる形は、正された語の繰り返しにしか効かない。言語モデルが書き手であり、hook でも語の意味から判断させられるのに、その形を案に入れていなかった。

意味で決まる項目を何にどう判断させるかは、この論点だけでなく照らす項目の全体に関わるため、論点31 として立てる。この論点は、論点31 と、判断させる言語モデルと渡す物の論点32 を依存先にして待つ。

### イテレーション1（論点19）: 論点31 の決定で取り下げる

#### 提案1（論点19）

論点31 の決定（外れたかが語の意味で決まる項目は hook で判断せず、決まりの file を開いたかを照らす）により、hook が暗黙の婉曲表現の語を見分ける形と、通す条件は要らない。この論点を取り下げる。

#### 検討記録（論点19・イテレーション1）

- 典拠: [論点31 の決定](task-design-discussion-31-35.md)。
- 暗黙の婉曲表現の決まり（型4・型5）は論点11 で決め、`referent_explicitness.md` を最後の要約の後に開いたかの照らし方は論点26 で決める。

#### 提案1へのフィードバック（論点19）

**結果:** 論点31 の決定の反映（利用者の応答は論点31 への「OK」）

> OK

### 決定（論点19）

取り下げた。論点31 の決定で、暗黙の婉曲表現は hook で判断せず、`referent_explicitness.md` を最後の要約の後に開いたかを照らす（論点26）ことにしたため、語の見分け方と通す条件は要らない。

## 論点20: 決まりの文と hook の照らし方を一か所で保つ方法

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及 中: 群 3 で照らす項目を足す時の手順が、この答えで変わる。他は小。示す回で判定し直した: 変わらない）

**依存先:** 論点2（照らす項目の一覧の置き場が決まれば、決まりの文、一覧、script のどれを正とし、食い違いをどう止めるかを決められる）

### イテレーション0（論点20）: 正にする物と、食い違いを止める物を問う

#### 提案0（論点20）

問い: 決まりの文と、hook の照らし方（hook の script の照らす処理と、hook の側の説明の file の項目）が食い違わないよう、どれを正にし、何が食い違いを止めるか。

##### 困ること

決まりの文を直す人（群 3 の作業や、別の作業で標準を直す人）は、その決まりを hook が照らしていることを知らない。

- 例えば、選択肢の記号の決まり（`making_and_choosing_options.md`）で使える記号を変えても、script が照らす記号は古いまま残る。hook は、新しい決まりに合う chat を止める。
- 決まりの見出しを変えると、説明の file の link と止めた理由の文が指す在りかが無くなる。

`design.md` の「内容を最新に保つ方法」の TBD（決まりの文を変えた時に hook を直し忘れない仕組み）である。

##### 関わる物

| 物 | 置き場 | 持つ物 |
| --- | --- | --- |
| 決まりの文 | 各標準と内部指示（`referent_explicitness.md`、`round-trip.md` 等） | 決まりそのもの |
| hook の側の説明の file | hook の側（名前と置き場は論点17） | 項目ごとの、照らす物、決まりの在りかへの link、止められた時の直し方（論点2） |
| hook の script | hook の側（論点17） | 照らす処理 |
| validator | `scripts/verification/validate-plugin.mjs` | plugin の契約の文が在るかの照らし合わせ |

説明の file の行の例（項目の名前は仮）:

| 項目 | 照らす物 | 決まりの在りか | 止められた時の直し方 |
| --- | --- | --- | --- |
| `option-symbols`（仮） | chat の行頭の選択肢の記号 | `making_and_choosing_options.md` の「補助: a/b/c または 1/2/3 で答えられる形式」 | 記号を a/b/c か 1/2/3 に直して答え直す |
| `answer-line`（仮） | 推す案を「ok」で選べる答え方の文 | `round-trip.md` の「答え方を毎回添える」 | 答え方の文を足して答え直す |

##### 比べる基準

1. 決まりの文を直す人が、hook も直す要ることに、その場で気づけるか。
2. 群 3 で照らす項目を足す時、直す所が決まっているか。
3. 決まりの文を写さないか（論点2 の決定）。
4. 食い違いを、利用者が見つけるのでなく、検査が止めるか（利用者の「ユーザをハーネスにするのは最下策」）。

##### 案

a. （推奨）説明の file を、照らす項目の一覧の正にする。script は同じ項目の名前で照らす。各決まりの文のそばに、hook が照らすことを一行で書き、説明の file の項目へ link する。validator が次の三つを照らす。

- script の項目と、説明の file の行が一対一か。
- 説明の file の link 先（決まりの file と見出し）が在るか。
- link 先の決まりの file に、説明の file へ戻る一行が在るか。

基準ごとに見ると次のとおりである。

- 基準1: 決まりのそばの一行で気づく。
- 基準2: 決まりのそばの一行、説明の file の一行、script の項目と test を足す。揃っているかは validator が照らす。
- 基準3: 写さない（link と一行だけ）。
- 基準4: 一覧と見出しの食い違いは validator が止める。決まりの中身（使える記号の範囲等）の食い違いは止められず、一行で気づかせるだけになる。

b. a から、決まりのそばの一行を外し、validator だけにする。

- 基準1: 気づけない。決まりの見出しを変えた時だけ validator が止める。中身を変えた時は、hook が新しい決まりに合う chat を止めて初めて分かる。
- 基準2・3: a と同じ。基準4: a より狭い（戻る一行を照らせない）。

c. 照らす値（記号の一覧、語の一覧）を、決まりの文書の中に機械で読める形で置き、script がそれを読む。

- 基準1・4: 値を持つ項目は、決まりを直せば hook も変わる。値を持たない項目（答え方の文の有無、重さを判定した回、件ごとの表）には効かない。
- 基準3: 写さない。ただし、散文の標準に機械で読む形が混ざる。

a を推す。決め手は、値を持たない項目も含めて、決まりを直す人がその場で気づき、一覧と在りかの食い違いを validator が止めることである。

##### この提案に含めないもの

- 照らす語の一覧の置き場（論点19）。値を持つ項目の値を、説明の file、script、決まりの文書のどこに置くかは、そこで決める。
- 説明の file と script の名前と置き場（論点17）、項目の名前。

#### 検討記録（論点20・イテレーション0）

##### 調査: 今の validator が照らす物と、決まりの文と hook の対応

問い: 今の validator は、link 先や見出しが在るかを照らすか。決まりの文と hook の項目は、何対何で対応するか。
方法: `scripts/verification/validate-plugin.mjs`（2580 行）の、file から file への link を扱う所と、文の有無を照らす関数の使い方を読んだ。[引き渡し入力](../handoff-input.md) の 1〜8 と、論点2 の決定を読み返した。
見つかった事実:

- validator は、file ごとに決まった文が在るか（`requireText`）と、無いか（`forbidText`）を照らす。file から file への相対 link を作る関数（`relativeLink`）は、照らす文字列を組み立てるために使い、link 先の見出しが在るかを一般に照らす処理は無い。
- 決まりの文と hook の項目は、一つの決まりの file に複数の項目が当たることがある（`round-trip.md` は答え方の文と重さ、`making_and_choosing_options.md` は比べる基準と記号）。
- 論点2 の決定は、説明の file が項目ごとに照らす物と決まりの在りかへの link を持ち、決まりの文は写さない、とする。
- 前の決定（手で探した。前の決定を引く script はまだ無い）: `.design-records/` を「Stop の hook」「Stop hook」「stop_hook_active」で探し、Stop の hook を決めた前の作業は無かった。

範囲内で見つからなかったこと: 決まりの文と、それを照らす仕組みの対応を、plugin の中で一か所に保っている前例。

##### 判断: a を推す

a の三つの照らし合わせは、今の validator に無く、足す処理になる。決まりの中身の食い違いは、どの案でも validator だけでは止められない。止められない分を、決まりを直す人が気づく一行で補うのが a である。c は値を持つ項目にだけ効き、値を持たない項目が多い。

#### 提案0へのフィードバック（論点20）

**結果:** 推す案 a で合意（論点4・論点5・論点20 を一緒に示した返事）

> OK

まとめて示した時の「OK」として、示した三つの論点の推す案への合意と読む。

### 決定（論点20）

hook の側の説明の file を、照らす項目の一覧の正にする。

- 説明の file は、項目ごとに、項目の名前、照らす物、決まりの在りか（決まりの file と見出しへの link）、止められた時の直し方を持つ（論点2）。決まりの文は写さない。
- hook の script は、説明の file と同じ項目の名前で照らす。
- 各決まりの文のそばに、hook がその決まりを照らすことを一行で書き、説明の file の項目へ link する。
- `scripts/verification/validate-plugin.mjs` に、次の三つを照らす処理を足す。
  - script の項目と、説明の file の行が一対一か。
  - 説明の file の link 先（決まりの file と見出し）があるか。
  - link 先の決まりの file に、説明の file へ戻る一行があるか。
- 群 3 で項目を足す時は、決まりのそばの一行、説明の file の一行、script の項目とその test を足す。揃っているかは validator が照らす。

この形の制約: 決まりの中身（使える記号の範囲等）と script の照らし方の食い違いは、validator では止められない。決まりを直す人が、そばの一行で気づいて script も直す。

選んだ理由: 決まりを直す人が、その場で hook も直す要ることに気づけ、一覧と在りかの食い違いを利用者でなく validator が止める。値を持たない項目（答え方の文の有無、重さを判定した回、件ごとの表）にも同じ形で効く。今の validator は file ごとに決まった文の有無を照らし、link 先の見出しを照らす処理は無いため、三つは足す処理になる。

採らなかった案と理由:

- 決まりのそばの一行を置かず、validator だけにする: 決まりの中身を直す人は気づけず、hook が新しい決まりに合う chat を止めて初めて分かる。
- 照らす値（記号の一覧、語の一覧）を決まりの文書に機械で読める形で置き、script がそれを読む: 値を持たない項目には効かず、散文の標準に機械で読む形が混ざる。

含めないもの: 値を持つ項目の値（語の一覧等）を、説明の file、script、決まりの文書のどこに置くか（論点19）。説明の file と script の名前と置き場（論点17）。項目の名前（止めた理由の文に出るため、論点18 で理由の文の形と一緒に決める）。

