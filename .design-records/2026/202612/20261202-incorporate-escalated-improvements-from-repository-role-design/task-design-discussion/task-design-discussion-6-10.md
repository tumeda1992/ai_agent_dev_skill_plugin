# task-design-discussion

## 論点6: `AGENTS.md` の見本の置き場所

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `plugins/tumeda-dev/skills/README.md` の「skills の直下に置くもの」）

**依存先:** 論点5（見本を配置するskillが決まれば、そのskillのdirectoryの中のどこに置くかを問える。新しいskillを作る場合は、その名前も合わせて問う）

### イテレーション0（論点6）: 論点5の決定を受けて、初期化skillの名前と見本の置き場所を問う

#### 提案0（論点6）

- a. （仮決め）skillの名前は `initialize-repository-for-plugin` とする。
  見本は `initialize-repository-for-plugin/AGENTS.md.sample` とする。
  根拠: 名前は、利用者の原文「このプラグイン適用においての初期化スキル」を、
  既存のskill（`name-work-directory`、`prepare-design-record` 等）と同じ動詞と目的語の形にした。
  見本は、`prepare-design-record/.gitignore.sample` と同じく、skillのdirectoryの直下に「写した先のfile名.sample」で置く
- b. skillの名前を `set-up-repository-for-plugin` にする。
  呼ばれるたびに管理する範囲を見本と照らす（論点18）ため、一度きりの印象がある「initialize」を避ける

#### 検討記録（論点6・イテレーション0）

論点5は、新しく作る初期化skillが見本を置くと決まった（2026-12-03）。
決める範囲: 初期化skillの名前と、そのdirectoryの中の見本の置き場所とfile名。
仮の名前は `initialize-repository-for-plugin`、見本は `AGENTS.md.sample` である（論点5の提案2）。
残る不足: 名前を `docs/development_standards/naming/` の規則と、既存のskillの名前の形に照らすこと。

##### 判断: 名前と見本の置き場所

名前は、初期化skillの中身（pluginを使うために置く物を確かめて置き、管理する範囲を見本と照らす）が分かることを条件とした。
`docs/development_standards/naming/core.md` は、隣の名前と形を揃えることを、同じ種類のものかを確かめずに根拠にしないとする。
動詞と目的語の形は、このpluginのskill名の多くが採る形であり、中身を表すための形として使った。
aは利用者の言葉（初期化）に合い、bは呼ばれるたびに照らす中身に合う。仮決めは、利用者の言葉を優先してaとした。

#### 提案0へのフィードバック（論点6）

**結果:** 合意（a）

> ok

論点3・4・6・8・17をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点6）

初期化skillの名前は `initialize-repository-for-plugin` とする。
`AGENTS.md` の見本は `plugins/tumeda-dev/skills/initialize-repository-for-plugin/AGENTS.md.sample` に置く。

選んだ理由: 名前は、利用者の原文「このプラグイン適用においての初期化スキル」を、
このpluginのskill名の多くが採る動詞と目的語の形にした。
呼ばれるたびに管理する範囲を見本と照らす中身に合わせて「set-up」とする案もあったが、利用者の言葉を優先した。
見本の置き方は、`prepare-design-record/.gitignore.sample` と同じく、skillのdirectoryの直下に「写した先のfile名.sample」で置く。

## 論点7: `AGENTS.md` の見本の見出しと内容

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 中。論点18の決定で、見本の管理する範囲の中身は、全利用先とこのrepositoryの `AGENTS.md` へ届き、置き換えの提案の元になる。利用者の前提への依存: 中。どの節が利用先に共通かは、利用者のpluginの使い方で変わる。他は小）

### イテレーション0（論点7）: 見本に入れる節の候補を、二つの `AGENTS.md` から取り出す

#### 提案0（論点7）

##### 見本の見出しの構成

初期化skillのdirectoryに、`AGENTS.md.sample` を次の構成で新しく作る。
skillの名前とfile名は論点6で決める。

```text
AGENTS.md.sample
├── ## repository の構成                      管理する範囲の外。利用先ごとに書く
│   └── このrepositoryの役割と、構成・決まりを書いた文書への導線。見本には書き方の説明（HTML comment）だけを置く
├── <!-- tumeda-dev:managed:begin ... -->     管理する範囲の始まりの印
├── ## 常用するplugin
│   ├── ### genshijin
│   │   └── 会話の口調に使う。詳細は「口調」
│   └── ### tumeda-dev
│       └── 複数repositoryで共有するskill plugin。保守するrepositoryへのlink。
│           更新はmarketplace経由で行い、install cacheを直接編集しない。
│           repository固有の文書・command等は `.agents/skills/tumeda-dev-plugin-context.md` が持ち、
│           skillは `maintenance-plugin-context` を通して読む
├── ## 口調
│   └── 適用範囲（会話だけ。fileへ書く内容には当てない）。genshijinの口調で話す。
│       端的に話すことと、指示を忘れること・場当たりに返すことの区別。think-throughで吟味して返す。
│       口調を、指示を忘れていないかの目印にする。hookで注入せず `AGENTS.md` に置く理由
├── ## 毎ターン適用する思考の作法
│   └── `tumeda-dev:think-through` が担う。適用範囲。利用者が明示しなくても適用する。
│       task-design・advance-roadmapを呼ぶ前段にも適用する
├── ## memory を使わない
│   └── AI agentのmemoryに何も書かない。書く先の表、やってしまいがちな行動、起きること、判断の問い。
│       表には利用先ごとのpathを書かない（repositoryの決まりは「repositoryの文書。置き場は `tumeda-dev:doc-enricher` で決める」）
├── ## 文書の言語
│   └── repositoryの文書の本文は日本語で書く。code、command、path、識別子、固有名詞は原文のまま
└── <!-- tumeda-dev:managed:end -->           管理する範囲の終わりの印
```

印の文面は次のとおりとする。

```markdown
<!-- tumeda-dev:managed:begin
この範囲は、tumeda-dev pluginの初期化skillが見本と同じに保つ。ここを直さず、範囲の外へ書く。
-->
...
<!-- tumeda-dev:managed:end -->
```

##### 範囲の中の文の元

範囲の中の各節は、このrepositoryの `AGENTS.md` と、利用先で手直しした `AGENTS.md` の今の文から、利用先ごとの事実を除いて作る。

- 「口調」: このrepositoryの今の文をそのまま使う
- 「毎ターン適用する思考の作法」: このrepositoryの文から、skill本体のpathと、hookによる常時注入の行を除く
- 「memory を使わない」: 引渡しの1の文（handoff-input.md）から、書く先の表のpathを一般の言い方に直す
- 「文書の言語」: このrepositoryの「repository運用」節の2段落目を、見出しを変えて使う

##### 見本に入れないもの

利用先の `AGENTS.md` にあるが、利用先ごとに違うため、管理する範囲に入れない。利用先が範囲の外に書く。

- 実行の許可（`.claude/settings.json` と `.claude/settings.local.json` の使い分け）:
  利用先で書いた節は、そのrepositoryの性質を理由に、共有の設定へ書くとしている
- hookによる思考の作法の常時注入: hookを置いている利用先と、置いていない利用先がある
- 手元だけの指示file（`AGENTS.local.md` 等）を読む決まり: 利用先の `.gitignore` に依存する
- 「指示の置き場」（`AGENTS.md` を各指示への誘導役にし、詳細なルールを複製しない）: 一つの利用先だけが持つ

##### 問うこと

この構成で、見本の見出しと内容を決めてよいか。範囲に入れる・外す節があれば、その節を挙げてほしい。

#### 検討記録（論点7・イテレーション0）

材料は二つある。

- このrepositoryの `AGENTS.md`: 節は「常用するplugin」「口調」「毎ターン適用する思考の作法」「repository運用」
- 利用先で、このrepositoryの `AGENTS.md` をコピーして手直しした `AGENTS.md`（handoff-input.md の1）
  - 上の節に加え、repositoryの構成への導線、「memory を使わない」、実行の許可の節がある
  - 実行の許可の節は、`.claude/settings.json` と `.claude/settings.local.json` の使い分けを書く

利用者の原文で決まっているのは、見本に「memory を使わない」節を入れることだけである。
決める範囲:

- 見本に入れる節
- 利用先ごとに書き換える箇所の示し方
- このrepository固有の記述（`.claude/hooks/` による思考の作法の常時注入、移植の規約への導線）を除くか

残る不足: 利用先で書いた実行の許可の節が、利用先に共通か。見本と、このrepository自身の `AGENTS.md` の共通の節が、後でずれないようにするか。

##### 調査: 各repositoryの `AGENTS.md` の節を、共通と利用先ごとに分ける

###### 問い・探索先・方法

問い: 論点18の決定（共通の節を管理する範囲に置く）の上で、どの節が全利用先に共通で、どの節が利用先ごとか。
探索先と方法: この開発機の利用先repository 3つと、このrepositoryの `AGENTS.md` を全文読み、節ごとに有無と文の違いを見た。
`.claude/hooks/` と、手元だけの指示fileの有無も見た。

###### 結果

- 4つすべてにある節: 「常用するplugin」（genshijin）、「口調」
- 3つにある節: 「毎ターン適用する思考の作法」。hookによる常時注入の行は、hookを置く2つ（このrepositoryと利用先B）だけにある。
  `.claude/hooks/` の有無と一致する
- 2つにある節: 「memory を使わない」（利用先BとC）。書く先の表の「この repository の決まり」の行は、各repositoryの文書のpathを書く
- 2つにある節: 「repository運用」の、文書の本文を日本語で書く決まり（このrepositoryと利用先C）。
  このrepositoryは、同じ節に移植の規約への導線（このrepository固有）も持つ
- 1つにだけある節: 「repository の構成」（利用先BとCにあるが、中身は各repositoryの構成）、「実行の許可」（利用先C）、
  手元だけの指示file（利用先B）、「指示の置き場」（利用先B）
- 「常用するplugin」のtumeda-devの説明: 利用先BとCは、保守するrepositoryへのlinkと、marketplace経由で更新する決まりを書く。
  利用先Bは、repository固有の事実を `.agents/skills/tumeda-dev-plugin-context.md` が持つことも書く

###### 解釈と案への影響

- 全利用先に共通と言えるのは、「常用するplugin」「口調」「毎ターン適用する思考の作法」「memory を使わない」「文書の言語」である。
  後の三つは、全利用先にはまだ無いが、利用先ごとの事実を除けば、どの利用先にも当てはまる
- 利用者の原文で決まっているのは、見本に「memory を使わない」節を入れることだけである。他の節を入れるかは、提案0で問う
- 「指示の置き場」は、どの利用先にも当てはまりうるが、一つの利用先だけが持ち、利用者が全利用先に求めたかは分からない。
  そのため、提案0では入れない側に置き、利用者が選べるようにした
- 「repository の構成」は、利用先ごとに必ず要るため、範囲の外の節として見本に置く。
  初期化skillが置いた後に書き足す箇所として伝える（論点5の決定）

#### 提案0へのフィードバック（論点7）

**結果:** 合意

> ok

提案0の見本の構成への合意である。範囲に入れる・外す節の指定は無かった（2026-12-03、chat）。

### 決定（論点7）

初期化skillのdirectoryに、`AGENTS.md` の見本を次の構成で新しく作る。skillの名前とfile名は論点6で決める。

- 管理する範囲の外: `## repository の構成`。このrepositoryの役割と、構成・決まりを書いた文書への導線を、利用先ごとに書く。
  見本には書き方の説明（HTML comment）だけを置く
- 管理する範囲の中（この順）:
  - `## 常用するplugin`: `### genshijin`（会話の口調に使う）と `### tumeda-dev`
    （保守するrepositoryへのlink、marketplace経由で更新しinstall cacheを直接編集しない、
    repository固有の事実は `.agents/skills/tumeda-dev-plugin-context.md` が持ち、
    `maintenance-plugin-context` を通して読む）
  - `## 口調`: このrepositoryの今の文をそのまま使う
  - `## 毎ターン適用する思考の作法`: このrepositoryの文から、skill本体のpathと、hookによる常時注入の行を除く
  - `## memory を使わない`: 引渡しの1の文から、書く先の表のpathを一般の言い方に直す
  - `## 文書の言語`: このrepositoryの「repository運用」節の、文書の本文を日本語で書く段落を使う
- 印の文面:

  ```markdown
  <!-- tumeda-dev:managed:begin
  この範囲は、tumeda-dev pluginの初期化skillが見本と同じに保つ。ここを直さず、範囲の外へ書く。
  -->
  ...
  <!-- tumeda-dev:managed:end -->
  ```

- 見本に入れないもの（利用先ごとに違うため。必要な利用先は範囲の外に書く）: 実行の許可、hookによる思考の作法の常時注入、
  手元だけの指示file（`AGENTS.local.md` 等）を読む決まり、「指示の置き場」

選んだ理由: 範囲の中には、利用先ごとの事実を除けばどの利用先にも当てはまる節だけを置く。
「memory を使わない」は利用者の原文が求める。他の節は、4つの `AGENTS.md` を比べて、全部または複数にあり、利用先ごとの事実を除けるものを選んだ。

## 論点8: このrepository自身の `AGENTS.md` にも、memoryを使わない節を足すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: 論点18と論点7の決定）

### イテレーション0（論点8）: 原文の「プラグイン側にも」が指す範囲を確かめる

#### 提案0（論点8）

- a. （仮決め）足す。このrepositoryの `AGENTS.md` も、見本と同じ管理する範囲（「memory を使わない」を含む）を持つ。
  このrepository固有の行は、範囲の外の節へ移す。
  根拠: 論点18の決定（このrepository自身の `AGENTS.md` も初期化skillを通り、固有の行は範囲の外に置く）と、
  論点7の決定（範囲の中に「memory を使わない」を置く）。

  ```text
  AGENTS.md（このrepository）
  ├── ## repository の構成          範囲の外。複数repositoryで共有するskill pluginを保守する。実体は `plugins/tumeda-dev/`。
  │                                 他のrepositoryから移植してpluginを育てる時は、`maintenance_policies/migration.md` を参照する
  ├── ## 思考の作法の常時注入        範囲の外。`.claude/hooks/` の `SessionStart` と `UserPromptSubmit` で think-through を常時注入する。
  │                                 skill本体は `plugins/tumeda-dev/skills/think-through/SKILL.md`
  └── 管理する範囲                   見本と同じ（常用するplugin、口調、毎ターン適用する思考の作法、memory を使わない、文書の言語）
  ```

- b. 足さない。原文の「プラグイン側にも」を見本だけと読む。論点18の決定と食い違う

#### 検討記録（論点8・イテレーション0）

利用者の原文（handoff-input.md の1）:

> プラグイン側にも、メモリに一切記録しないことってのも書いておいて。

この発言は、利用者がこのrepositoryの `AGENTS.md` を利用先へコピーするよう指示したのと同じ発言の中にある。
決める範囲: このrepository自身の `AGENTS.md` に同じ節を足すか。足す場合、見本と同じ文面にするか。
残る不足: このrepositoryでの作業でも、AI agentのmemoryへの記録が起きうるか。

##### 判断: 論点18と論点7の決定から導く

論点18の決定で、このrepository自身の `AGENTS.md` も初期化skillを通る。
論点7の決定で、管理する範囲の中に「memory を使わない」がある。そのため、足すことは二つの決定から導ける。
今のこのrepositoryの `AGENTS.md` のうち、範囲の外へ移す行は次である。

- 「常用するplugin」のtumeda-devの説明（このrepositoryがpluginを保守する、実体の置き場所）
- 「毎ターン適用する思考の作法」のskill本体のpathと、hookによる常時注入の行
- 「repository運用」の、移植の規約への導線

#### 提案0へのフィードバック（論点8）

**結果:** 合意（a）

> ok

論点3・4・6・8・17をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

論点を立てた時の重さは「まとめて考える」だった（原文「プラグイン側にも」の範囲が分からないため）。
論点18と論点7が決まり、足すことが二つの決定から導けるようになったため、示す前に「確かめるだけ」へ判定し直した。
`**重さ:**` の更新は示す時に漏れており、この記録と合わせて更新した。

### 決定（論点8）

このrepository自身の `AGENTS.md` も、見本と同じ管理する範囲（「memory を使わない」を含む）を持つ。
このrepository固有の行は、範囲の外の節へ移す。

```text
AGENTS.md（このrepository）
├── ## repository の構成          範囲の外。複数repositoryで共有するskill pluginを保守する。実体は `plugins/tumeda-dev/`。
│                                 他のrepositoryから移植してpluginを育てる時は、`maintenance_policies/migration.md` を参照する
├── ## 思考の作法の常時注入        範囲の外。`.claude/hooks/` の `SessionStart` と `UserPromptSubmit` で think-through を常時注入する。
│                                 skill本体は `plugins/tumeda-dev/skills/think-through/SKILL.md`
└── 管理する範囲                   見本と同じ（常用するplugin、口調、毎ターン適用する思考の作法、memory を使わない、文書の言語）
```

範囲の外へ移す行は、今の `AGENTS.md` の次の行である。

- 「常用するplugin」のtumeda-devの説明のうち、このrepositoryがpluginを保守すること、実体の置き場所
- 「毎ターン適用する思考の作法」のskill本体のpathと、hookによる常時注入の行
- 「repository運用」の、移植の規約への導線

選んだ理由: 論点18で、このrepository自身の `AGENTS.md` も初期化skillを通り、固有の行は範囲の外に置くと決まった。
論点7で、管理する範囲の中に「memory を使わない」を置くと決まった。足すことは、この二つの決定から導ける。

## 論点9: task-designのStep 1に足す、雛形が読めない時に止まる文面と位置

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: 論点20の決定と、`task-design/SKILL.md` のsection 1とsection 5の冒頭の説明）

**依存先:** 論点20（他の読む指示にも当てるなら、規則を一箇所にまとめる位置と文面を問う。当てないなら、Step 1に足す文面を問う）

### イテレーション0（論点9）: Step 1の読む指示と、既にある止まる規則を照らす

#### 検討記録（論点9・イテレーション0）

利用者の原文（handoff-input.md の3）: 指摘「完成後の姿だけど、これちゃんとスキル使ってる？読んでるだけで起動してなく無い？」と、提案の方向への「それ以外はok」。
決める範囲: `task-design/SKILL.md` のStep 1（と、section 2-3「完成後の姿を捉えるoutcome section」）のどこに、何を足すか。
止まる時に利用者へ伝えること（読めないfile、理由、読むのに要るもの）。
残る不足: `task-design` の他の「完全に読む」指示にも、同じ規則を当てるか。
対象は `tasklist-design.md`、`roadmap-design.md`、`codex-design-process.md` を読む指示である。

この残る不足は、答えによって足す位置が変わるため、論点20として分けた（2026-12-03）。
論点20が決まるまで、この論点の案は作らない。

### イテレーション1（論点9）: 論点20の決定を受けて、規則を書く位置と文面を問う

#### 提案1（論点9）

- a. （仮決め）規則は `task-design/SKILL.md` の section 5「進め方（フロー）」の冒頭に書き、失敗例はStep 1に書く。
  validatorに、規則の一文目の検査を足す。
  根拠: section 5の冒頭は「設計を進める手順。思想（section 3）と分離した「動作」レイヤ。」であり、全工程の動作に当たる規則の置き場所になる。
  section 1が持つ横断の規則（略称、機密、暫定性、言葉）は、成果物へ書く文の規則である。
  validatorは、task-designの手順の規則の文を `requireText` で検査している（例: `wrap-up.md` を読む指示）

  section 5の冒頭の説明の次に足す文:

  ```markdown
  このSKILL.mdが読むと定めたfile（雛形、catalog、選んだsectionのfile、長さのために分けた手順のfile等）のどれかが読めない時は、そのfileを使う工程へ進まずに止まる。
  読めないfile、読めない理由（権限が無い、fileが無い等）、読むのに要るもの（付与する権限等）を利用者へ伝える。
  そのfileの中身を、記憶や自分で考えた構成で代わりに埋めない。読めるようになったら、そのfileを読んでから工程を始める。
  ```

  Step 1の「`templates/design.md`と`templates/outcome-sections/catalog.md`を完全に読む。…」の段落の次に足す文:

  ```markdown
  - やってしまいがちな失敗: pluginのfileを読む権限がまだ無く、雛形とcatalogを読めなかったのに、自分で考えた見出しで`design.md`を組む。読めるようになった後も読み直さない
  - それをやると何が起きるか: catalogの観点（選ぶsectionと、そのsectionが問うこと）が抜ける。例えば、`documentation.md`の「内容を最新に保つ方法」が問う、文書を誰がいつ直すかが論点にならないまま設計が進み、後で雛形とcatalogを読んで組み直す
  - 判断の問い: 「いま書いている見出しと観点は、読んだ雛形とsectionのfileから来たか」
  ```

- b. 規則をsection 1（スキルの目的）の、横断の規則の並びに書く。失敗例とvalidatorはaと同じ

#### 検討記録（論点9・イテレーション1）

論点20は、規則を一箇所に書き、Step 1に失敗例を添えると決まった（2026-12-03）。決める範囲は、その一箇所と文面である。

##### 判断: 規則を書く一箇所

候補は、全工程に当たる規則を置ける二箇所である。

- section 1（スキルの目的）: 日本語で書くこと、略称を使わないこと、機密、暫定性、普段の言葉の確かめを並べる。
  どれも、成果物とchatへ書く文の規則である
- section 5（進め方）の冒頭: 「思想と分離した「動作」レイヤ」と説明する。PrepareStepからStep 6までの工程が続く

読めない時に止まる規則は、工程を進めるかどうかの動作の規則であり、section 5の冒頭に合う。

失敗例の形（やってしまいがちな失敗、それをやると何が起きるか、判断の問い）は、
task-designの他の箇所（上位roadmap制約の失敗例等）と同じ形にした。
失敗例の中身は、引き渡しの具体例（handoff-input.md の3）から、利用先の固有の情報を除いて書いた。

#### 提案1へのフィードバック（論点9）

**結果:** 合意（a）

> ok

論点11・12・9をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点9）

`task-design/SKILL.md` の section 5「進め方（フロー）」の冒頭の説明（「設計を進める手順。…「動作」レイヤ。」）の次に、次の文を足す。

```markdown
このSKILL.mdが読むと定めたfile（雛形、catalog、選んだsectionのfile、長さのために分けた手順のfile等）のどれかが読めない時は、そのfileを使う工程へ進まずに止まる。
読めないfile、読めない理由（権限が無い、fileが無い等）、読むのに要るもの（付与する権限等）を利用者へ伝える。
そのfileの中身を、記憶や自分で考えた構成で代わりに埋めない。読めるようになったら、そのfileを読んでから工程を始める。
```

Step 1の「`templates/design.md`と`templates/outcome-sections/catalog.md`を完全に読む。…」の段落の次に、次の文を足す。

```markdown
- やってしまいがちな失敗: pluginのfileを読む権限がまだ無く、雛形とcatalogを読めなかったのに、自分で考えた見出しで`design.md`を組む。読めるようになった後も読み直さない
- それをやると何が起きるか: catalogの観点（選ぶsectionと、そのsectionが問うこと）が抜ける。例えば、`documentation.md`の「内容を最新に保つ方法」が問う、文書を誰がいつ直すかが論点にならないまま設計が進み、後で雛形とcatalogを読んで組み直す
- 判断の問い: 「いま書いている見出しと観点は、読んだ雛形とsectionのfileから来たか」
```

validator（`scripts/verification/validate-plugin.mjs`）に、section 5へ足す規則の一文目を `requireText` で検査する行を足す。

選んだ理由: section 5の冒頭は、全工程の動作の規則の置き場所になる。
section 1の横断の規則（略称、機密、暫定性、言葉）は、成果物へ書く文の規則であり、工程を進めるかどうかの規則とは性質が違う。
validatorは、task-designの手順の規則の文を `requireText` で検査している。

## 論点10: Terraformの版ごとに推奨される書き方を、どのfileに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `docs/development_standards/naming/core.md` の「中身を足す前に、名前が約束する範囲に入るかを確かめる」と、`docs/development_standards/README.md` の「新しい file と群を作る前に」）

### イテレーション0（論点10）: 既存の `modules.md` の範囲に入るかを確かめる

#### 提案0（論点10）

- a. （仮決め）`docs/development_standards/infrastructure/terraform/` に、新しいfile `syntax_by_version.md` を作る。
  `docs/development_standards/README.md` の「収録している標準」に一行足し、「維持規律」のfile数と分量を直す。
  validator（`scripts/verification/validate-plugin.mjs`）の、READMEの一覧とfile数の文への検査も直す。
  根拠:
  - `modules.md` の冒頭の説明が約束する範囲は「module をどの単位で分けるかと、作る順に制約がある resource を足す時の作法」であり、
    版ごとの書き方は入らない
  - `docs/development_standards/README.md` の「新しい file と群を作る前に」は、範囲の合わない既存の文書へ足さず、
    範囲が合う群の中に新しいfileを作るとする。`infrastructure/terraform/` は、Terraformの標準が増える姿が見えて作った群である（同じ節）
  - file名は、`docs/development_standards/naming/file.md` の「直上ディレクトリのコンテキストを継承する」に従い、
    `terraform` を名前に重ねない。隣の `modules.md` と同じく、扱う話題の粒度で名付けた
- b. `modules.md` に節を足し、file名と冒頭の説明を、Terraformの書き方全般へ広げる。
  名前を変えると、READMEの一覧と、validatorの `modules.md` への検査も直す

#### 検討記録（論点10・イテレーション0）

利用者の原文（handoff-input.md の4）:

> lockfileのことも毎回指摘されるから、terraformのナレッジとして、特定のバージョン以上だとこう書くのがベストみたいなのまとめるのをエスカレしておいて。

決める範囲: 既存の `docs/development_standards/infrastructure/terraform/modules.md` へ足すか、
同じdirectoryに新しいfileを作るか。新しいfileならその名前。
既知の事実: `modules.md` は、moduleを意味のある単位でまとめることと、作る順に制約があるresourceの入れ方を持つ。
Terraformの版ごとの書き方は持たない（`design.md` の「前提とする既存仕様」）。
残る不足: `modules.md` の名前と入口の説明が約束する範囲と、群の入口（README）の有無。

##### 調査: `modules.md` の範囲と、群の入口

問い: 版ごとの書き方は、`modules.md` の範囲に入るか。`infrastructure/` と `terraform/` に入口のREADMEはあるか。
方法: `modules.md` の冒頭と節の見出し、`docs/development_standards/README.md` の「収録している標準」「この群の置き方」「維持規律」を読んだ。

結果:

- `modules.md` の冒頭は「Terraform の module をどの単位で分けるかと、作る順に制約がある resource を足す時の作法」である。
  節は「module は、意味のある単位でまとめる」と「作る順に制約がある resource を足す時は、変更の入れ方で解く」の二つである
- `infrastructure/` と `terraform/` に、READMEは無い。入口は `docs/development_standards/README.md` の「収録している標準」の一覧である
- 「維持規律」は、file数と分量（今は26 file・約126KB）を書いており、fileを足す時に直す
- task-designは、設計前調査で `docs/development_standards/` の配下をすべて読む（同READMEの「この群の引き方」）。
  新しいfileも、設計前調査で読まれる

#### 提案0へのフィードバック（論点10）

**結果:** 合意（a）

> ok

論点20・10・13・14をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点10）

Terraformの版ごとに推奨される書き方は、新しいfile
`plugins/tumeda-dev/docs/development_standards/infrastructure/terraform/syntax_by_version.md` に置く。

あわせて変えるもの:

- `docs/development_standards/README.md` の「収録している標準」の `infrastructure/` の下に、このfileの一行を足す
- 同READMEの「維持規律」のfile数と分量（今は26 file・約126KB）と、file一覧を直す
- validator（`scripts/verification/validate-plugin.mjs`）の、READMEの一覧とfile数の文への検査を直す

選んだ理由: `modules.md` の冒頭が約束する範囲（module の分け方と、作る順に制約がある resource の足し方）に、版ごとの書き方は入らない。
`docs/development_standards/README.md` の「新しい file と群を作る前に」は、範囲の合わない既存の文書へ足さず、
範囲が合う群の中に新しいfileを作るとする。`infrastructure/terraform/` は、Terraformの標準が増える姿が見えて作った群である。
file名は、直上のdirectoryの名前（terraform）を重ねず、隣の `modules.md` と同じく扱う話題の粒度にした。
