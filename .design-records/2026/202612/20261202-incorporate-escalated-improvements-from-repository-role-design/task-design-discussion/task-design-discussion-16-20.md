# task-design-discussion

## 論点16: 見本を置く時に、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして作るか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: このrepositoryと、`AGENTS.md` があるこの開発機の利用先repositoryは、どれもrootの `CLAUDE.md` を `AGENTS.md` へのsymbolic linkにしている）

### イテレーション0（論点16）: 今の形を先例として、置く時の形を問う

#### 提案0（論点16）

`AGENTS.md` も `CLAUDE.md` も無いrepositoryに見本から `AGENTS.md` を置く時の、`CLAUDE.md` の扱いを問う。

- a. （仮決め）`CLAUDE.md` を、`AGENTS.md` へのsymbolic linkとして置く。
  根拠: このrepositoryと、`AGENTS.md` がある利用先3つは、どれもrootの `CLAUDE.md` を `AGENTS.md` へのsymbolic linkにしている。
  Claude Codeは `CLAUDE.md` を読むため、Claude CodeとCodexが同じ決まりを読む
- b. `CLAUDE.md` を置かない。Claude Codeが `AGENTS.md` を直接読まない場合、Claude Codeでは決まりが効かない

#### 検討記録（論点16・イテレーション0）

論点5で分けた論点である。
Claude Codeは `CLAUDE.md` を読む。今使っている版のClaude Codeが `AGENTS.md` を直接読むかは、確かめていない。
決める範囲: 見本から `AGENTS.md` を置く時に、`CLAUDE.md` も `AGENTS.md` へのsymbolic linkとして置くか。
残る不足: 今のClaude Codeが `AGENTS.md` を直接読むかの確認。

##### 検証: Claude Codeは、`CLAUDE.md` が無くても `AGENTS.md` を読み込むか

###### 確かめること・方法

確かめること: Claude Code 2.1.333が、rootに `AGENTS.md` だけがあるrepositoryで、sessionの始めに `AGENTS.md` を読み込むか。
方法: 一時のGit repositoryのrootに、合言葉を書いた `AGENTS.md` だけを置き、`claude -p` で合言葉を問う。
対照として、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkにした場合と、合言葉を書いた `CLAUDE.md` を普通のfileで置いた場合も問う。

###### 結果

- `AGENTS.md` だけ: 読み込まれていないと答えた
- `CLAUDE.md` をsymbolic linkにした場合: 読み込まれていないと答えた
- `CLAUDE.md` を普通のfileで置いた場合: 自分でfileを開いて答え、sessionの始めには読み込まれていなかったと答えた

対照の `CLAUDE.md` も読み込まれなかったため、この環境（一時directoryでの `claude -p`）では、指示fileの読み込みを判定できない。
`AGENTS.md` を直接読むかは、未確認のままである。

###### 案への影響

未確認のため、案aの根拠は、`AGENTS.md` がある4つのrepositoryの今の形（先例）に置いた。
symbolic linkを置けば、Claude Codeが `AGENTS.md` を直接読むかどうかによらず、`CLAUDE.md` として読まれる。
採らなかった形: `CLAUDE.md` を普通のfileで置き、中に `@AGENTS.md` と書いて読み込ませる。先例が無く、symbolic linkで足りるため、案にしなかった。

#### 提案0へのフィードバック（論点16）

**結果:** 合意（a）

> ok

論点15・16・19をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点16）

`AGENTS.md` も `CLAUDE.md` も無いrepositoryに見本から `AGENTS.md` を置く時は、
`CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置く。

選んだ理由: このrepositoryと、`AGENTS.md` がある利用先3つは、どれもこの形である。
Claude Codeが `AGENTS.md` を直接読むかは未確認である。
symbolic linkを置けば `CLAUDE.md` として読まれ、Claude CodeとCodexが同じ決まりを読む。

## 論点17: 見本を置く前に、利用者の承認を挟むか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `prepare-design-record` の手順6）

### イテレーション0（論点17）: 先例の手順6に照らす

#### 提案0（論点17）

- a. （仮決め）挟む。見本の中身を示し、置くかを問う。承認されたら置く。
  断られたら置かずに進み、次の新しい作業でまた問う。
  根拠: `prepare-design-record` の手順6（足す行を示して提案し、承認されたら足す。承認されなければ足さずに進む）。
  論点15と論点18の決定も、移す・置き換える前に差分を示して問う
- b. 挟まない。無ければ知らせずに置き、置いたことだけを伝える

#### 検討記録（論点17・イテレーション0）

論点5で分けた論点である。
先例: `prepare-design-record` の手順6は、`.design-records/.gitignore` に足りない行があれば、足す行を示して提案し、承認されたら足す。
承認されなければ足さずに進み、起きうる不都合を伝える。
決める範囲: `AGENTS.md` が無いと分かった時に、見本の中身を示して承認を得てから置くか、知らせずに置くか。
論点18の決定（2026-12-03）は、既にある `AGENTS.md` の管理する範囲を置き換える前に、差分を示して問うとした。

##### 判断: 先例と、同じskillの他の決定に揃える

`AGENTS.md` は、作業の開始時に必ず読まれ、agentの動き方を変えるfileである。
同じ初期化skillの中で、既にあるfileを動かす・置き換える時は、差分を示して問うと決まっている（論点15、論点18）。
新しく置く時だけ問わないと、同じskillの中で扱いが分かれる。

#### 提案0へのフィードバック（論点17）

**結果:** 合意（a）

> ok

論点3・4・6・8・17をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点17）

初期化skillは、`AGENTS.md` を見本から置く前に、見本の中身を示して置くかを問う。

- 承認されたら置く
- 断られたら置かずに進み、次の新しい作業でまた問う

選んだ理由: `prepare-design-record` の手順6（足す行を示して提案し、承認されたら足す。承認されなければ足さずに進む）と同じ形にする。
同じ初期化skillの中で、既にあるfileを移す・置き換える時は差分を示して問うと決まっている（論点15、論点18）。
新しく置く時だけ問わないと、同じskillの中で扱いが分かれる。

## 論点18: 既にある `AGENTS.md` へ、見本の更新を届けるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 中。届けるなら、見本を置くskillが「無い時に一度だけ置く」ものから「見本と照らし続ける」ものに変わり、見本の節の作りも照らせる形にする必要がある。利用者の前提への依存: 中。原文は無い時に置くことだけを言い、既にある時のことを言っていない。他は小）

### イテレーション0（論点18）: 見本の更新が、既にある `AGENTS.md` に届かない場合を挙げる

#### 提案0（論点18）

##### 何が困っているか

初期化skillが見本を置くだけだと、置いた後に見本を直しても、既に置いた利用先の `AGENTS.md` には届かない。
今も、この開発機の利用先で、共通の節がずれている。

- 利用先A（2026-10-11に作成）: 「memory を使わない」節が無い。「口調」節は、このrepositoryの今の文より前の文面である
- 利用先B（2026-11-15に作成）: 「memory を使わない」節が、作業の記録の置き場を `.steering/` と書く。
  pluginは、2026-11-23に `.design-records/` へ移した
- 利用先C（2026-11-29に作成）: このrepositoryの `AGENTS.md` を写した。
  「毎ターン適用する思考の作法」節から、このrepository固有の行（hookによる常時注入等）を消して直した

「memory を使わない」節は、利用者が気づいて、利用先ごとに手で書き足している（handoff-input.md の1の原文）。

##### a. 届けない

- 初期化skillは、`AGENTS.md` が無い時に置くだけにする
- 見本を直した時は、利用者が気づいた利用先から手で直す。今の状態が続く
- 初期化skillは、最も単純になる

##### b. （推奨）共通の節を、pluginが管理する範囲として置き、初期化skillが見本と照らす

`AGENTS.md` の中で、共通の節を印で囲む。

```markdown
<!-- tumeda-dev:managed:begin この範囲は直さない。tumeda-dev pluginの見本から更新する -->
## 口調
...
## memory を使わない
...
<!-- tumeda-dev:managed:end -->

## repository の構成
...（利用先ごとに書く）
```

- 範囲の中: 見本と同じ文にする。利用先ごとの事実（文書のpath等）は書かない。利用先で直さない
- 範囲の外: 利用先が自由に書く
- 初期化skillが呼ばれるたびに、範囲の中を見本と比べる。違えば差分を示し、置き換えるかを問う
- 印の無い既にある `AGENTS.md`（今の利用先3つ）: 初めて比べる時に、見本の共通の節と同じ見出しの節を、
  印で囲んだ範囲へ置き換えるかを問う。置き換えで消える利用先固有の行は、差分で示す
- 見本の中身を、範囲の中と外に分けることは、論点7で決める
- 代わりに、初期化skillは「無い時に一度だけ置く」ものから、「見本と照らし続ける」ものになる。
  置き換えを断ると、新しい作業のたびにまた問われる（`prepare-design-record` の手順6と同じ）

##### c. 共通の節を `AGENTS.md` に写さず、pluginの文書を指す

- 共通の節は、pluginが配る文書に置き、`AGENTS.md` からは一行で指す
- 見本を直せば、pluginの更新で全利用先に届く。比べる手順は要らない
- しかし、`AGENTS.md` はsessionの始めに必ず読まれるが、指した先の文書は、agentが開いた時にしか読まれない。
  口調とmemoryの決まりは、毎回効く必要がある
- また、pluginが置かれるpathは、手元の環境とversionで変わる。`AGENTS.md` から固定のpathで指せない

##### 推す理由

bを推す。共通の節のずれは今も起きており、利用者が気づいて手で写すことで埋めている。aは、これを続ける。
cは届くが、決まりが毎回は読まれなくなる。
bは、印と比べる手順の分だけ初期化skillが重くなるが、決まりの効き方を変えずに、見本の更新を届けられる。

#### 検討記録（論点18・イテレーション0）

論点5の提案1で、aの場合のskillの中身を示した時に立てた論点である。
利用者の原文（handoff-input.md の1）は「なかったらそれを配置するっていう」であり、既にある時のことは言っていない。
一方、引渡しの根拠（assistantが書いた部分）は、利用先ごとに手で用意すると、共通の節が利用先ごとにずれる、とする。
見本を置くだけでは、見本を後で直しても、既に置いた利用先の `AGENTS.md` には届かない。
決める範囲: 既にある `AGENTS.md` に、見本の共通の節が足りない・古い時に、それを知らせるか直すことを提案するか。
残る不足: 共通の節が、利用先で書き換えられる節と、どう見分けられるか。

##### 調査: 利用先の `AGENTS.md` の共通の節は、ずれているか

###### 問い・探索先・方法

問い: 見本を置くだけで後の更新が届かないことは、実際に困りごとになっているか。
探索先と方法: この開発機の利用先repository 3つと、このrepositoryの `AGENTS.md` の見出しを並べ、同じ見出しの節を `diff` で比べた。
作られた日と最後に変わった日を、`git log` で見た。

###### 結果

- 見出し: このrepositoryは「常用するplugin」「口調」「毎ターン適用する思考の作法」「repository運用」を持つ。
  利用先BとCは、これらに加えて「repository の構成」「memory を使わない」等を持つ。利用先Aは「常用するplugin」「口調」だけである
- 「口調」節: 利用先Cは、このrepositoryと同じである。利用先AとBは文面が違う（Aは15行、Bは8行の差）
- 「毎ターン適用する思考の作法」節: 3つとも違う。
  利用先Cの差は、このrepository固有の行（skill本体のpath、hookによる常時注入）を消した3行である
- 「memory を使わない」節: 利用先Aに無い。BとCは、書く先の表の2行が違う。
  Bは作業の記録の置き場を `.steering/` と書き、Cは `.design-records/` と書く。
  もう1行の違いは、各repositoryの文書のpathである

###### 解釈と案への影響

- 共通の節は、写した時期と、利用先ごとの手直しでずれている。見本を置くだけ（a）では、この状態が続く
- 共通に見える節にも、利用先ごとの事実（memoryの書く先の文書のpath）が混ざる。
  bでは、範囲の中に利用先ごとの事実を書かない形に、見本を分ける必要がある（論点7）
- bでは、このrepositoryの `AGENTS.md` も初期化skillを通る（運用契約「このrepositoryだけを例外にしない」）。
  このrepository固有の行（hookによる常時注入等）は、範囲の外へ出すことになる。
  論点8（このrepositoryの `AGENTS.md` にmemoryの節を足すか）にも関わる

#### 提案0へのフィードバック（論点18）

**結果:** 合意（推奨のb）

> ok

「a・b・cのどれにするか」への返事であり、推奨として示したbへの合意と読んだ（2026-12-03、chat）。

### 決定（論点18）

既にある `AGENTS.md` へ、見本の更新を届ける。形は提案0のbとする。

- 見本の共通の節を、印で囲んだ「pluginが管理する範囲」として置く。印の文面は、見本の中身と一緒に論点7で決める
- 範囲の中: 見本と同じ文にする。利用先ごとの事実（文書のpath等）は書かない。利用先で直さない
- 範囲の外: 利用先が自由に書く
- 初期化skillは、呼ばれるたびに範囲の中を見本と比べる。違えば差分を示し、置き換えるかを問う
- 印の無い既にある `AGENTS.md`: 初めて比べる時に、見本の共通の節と同じ見出しの節を、印で囲んだ範囲へ置き換えるかを問う。
  置き換えで消える利用先固有の行は、差分で示す
- 置き換えを断ると、新しい作業のたびにまた問われる（`prepare-design-record` の手順6と同じ）
- このrepository自身の `AGENTS.md` も、初期化skillを通る（運用契約「このrepositoryだけを例外にしない」）。
  このrepository固有の行は、範囲の外に置く
- 見本の中身を範囲の中と外に分けることは、論点7で決める

選んだ理由: 利用先ごとの共通の節のずれは今も起きており、利用者が気づいて手で写すことで埋めている。
届けない案（a）は、これを続ける。pluginの文書を指す案（c）は、決まりが毎回は読まれなくなり、pluginのpathも固定できない。
bは、決まりの効き方を変えずに見本の更新を届けられる。

受け入れた代償: 初期化skillが「無い時に一度だけ置く」ものから「見本と照らし続ける」ものになり、印と比べる手順の分だけ重くなる。

## 論点19: `.design-records/.gitignore` の確かめを、`prepare-design-record` から初期化skillへ移すか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及: 中。`prepare-design-record` の手順6、「.gitignoreの見本」、`tasklist-executor/blocker-resolution.md` の参照と、見本の置き場所が答えで変わる。他は小）

**依存先:** 論点5（初期化skillを作ると決まれば、`.design-records/.gitignore` の確かめをそこへ移すかを問える。作らないと決まれば取り下げる）

### イテレーション0（論点19）: 論点5の決定を受けて、移すかを問う

#### 提案0（論点19）

##### 今の形

`prepare-design-record` の手順6は、新しい作業のたびに `.design-records/.gitignore` を見本（`.gitignore.sample`）と照らし、
足りない行を提案して足す。初期化skill（論点5）は、pluginを使うために置く物を確かめる。

##### 案

- a. （推奨）移さない。`prepare-design-record` が持ち続ける
  - `.gitignore` は `.design-records/` の中のfileであり、`prepare-design-record` の名前と説明（設計の記録を用意する）の範囲に入る
  - `.design-records/` を作るのは `prepare-design-record` であり、確かめる時点として最も近い
  - `prepare-design-record` は、task-designを通らずに記録を置く作業からも呼べる（説明に書かれている）。その経路でも確かめが抜けない
- b. 移す。初期化skillが、pluginを使うために置く物を一か所で持つ
  - `prepare-design-record` の手順6、「.gitignoreの見本」の節、見本のfileを初期化skillへ移す。
    `tasklist-executor/blocker-resolution.md` の見本のpathも直す
  - task-designの流れでは、初期化skillは `prepare-design-record` の直後に呼ばれるため、確かめる時点はほぼ同じである
  - task-designを通らずに `prepare-design-record` だけを呼ぶ作業では、確かめが抜ける

##### 推す理由

aを推す。`.gitignore` は設計の記録の中のfileであり、それを作るskillが確かめると、名前の範囲に合い、抜ける経路も無い。
初期化skillで確かめる物は、repositoryのrootの `AGENTS.md` のように、設計の記録の外の物とする。

#### 検討記録（論点19・イテレーション0）

論点5は、初期化skillを作ると決まった（2026-12-03）。
決める範囲: `prepare-design-record` の手順6を、初期化skillへ移すか。
手順6は、`.design-records/.gitignore` を見本と照らし、足りない行を提案して足す。
残る不足: `prepare-design-record` をtask-designを通らずに呼ぶ作業で、確かめが抜けないか。

##### 調査: `prepare-design-record` を呼ぶ経路と、見本のpathを参照する箇所

###### 問い・探索先・方法

問い: `prepare-design-record` は、task-design以外から呼ばれるか。見本のpathは、どこから参照されているか。
探索先と方法: `plugins/tumeda-dev/skills/` を `prepare-design-record` で検索した（`prepare-design-record` 自身を除く）。

###### 結果

- skillの手順から呼んでいるのは、task-design（PrepareStep 2）だけである。
  `advance-roadmap` と `escalate-plugin-skill-fix` は、task-designが呼ぶことを書いている
- `prepare-design-record` の説明は、「変更を伴わない調査の設計のように、task-designを通さずに記録を置く作業からも呼べる」とする。
  利用者や他の作業が直接呼ぶ経路は、説明として開かれている
- 見本 `.gitignore.sample` のpathは、`prepare-design-record/SKILL.md` と、
  `tasklist-executor/blocker-resolution.md` が参照する

###### 解釈と案への影響

skillの手順の上では、task-design以外から呼ばれていない。しかし説明が直接呼ぶ経路を開いているため、
移す案（b）では、その経路で確かめが抜ける。移さない案（a）を推す理由の一つにした。

#### 提案0へのフィードバック（論点19）

**結果:** 合意（a）

> ok

論点15・16・19をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
推奨のaへの合意である（2026-12-03、chat）。

### 決定（論点19）

`.design-records/.gitignore` の確かめは、初期化skillへ移さない。`prepare-design-record` の手順6が持ち続ける。

初期化skillで確かめる物は、repositoryのrootの `AGENTS.md` のように、設計の記録の外の物とする。

選んだ理由: `.gitignore` は `.design-records/` の中のfileである。
`prepare-design-record` の名前と説明（設計の記録を用意する）の範囲に入る。
`.design-records/` を作るのも `prepare-design-record` である。
`prepare-design-record` は、task-designを通らずに直接呼ぶ経路が説明で開かれており、移すとその経路で確かめが抜ける。

## 論点20: 読めない時に止まる規則を、task-designが読むと定めた他のfileにも当てるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `facilitate-discussion/SKILL.md` の「必須fileが読めなければ対象・理由・未同期範囲を示して停止し、記憶や要約で代行しない」と、同SKILL.mdの「認識齟齬を原因ownerへ戻す」の表のskillの行）

### イテレーション0（論点20）: 論点9の範囲を、task-designの他の読む指示に照らす

#### 提案0（論点20）

- a. （仮決め）当てる。task-designが読むと定めたfileのどれかが読めない時は、そのfileを要る工程へ進まずに止まる、と一箇所に書く。
  Step 1には、引渡しの具体例（雛形とcatalogが読めないまま、自分で考えた見出しで初稿を作った）を失敗例として添える。
  対象のfileは、検討記録の調査の表に挙げたfileである。
  根拠: `facilitate-discussion` は、必須file全般に同じ規則を持つ。
  原因は「task-designに、読むと定めたfileが読めない時の扱いが無いこと」であり、Step 1に限らない。
  `facilitate-discussion/SKILL.md` の「認識齟齬を原因ownerへ戻す」は、skillの不足を直す時、
  具体ケースを必要性の実例とし、別の場面でも機能する修正にするとする
- b. 当てない。Step 1の雛形・catalog・選んだsectionのfileにだけ足す。
  引き渡しで合意した範囲（「テンプレートや catalog が読めないときは」）に留める。
  他のfileが読めない時の扱いは、実際に起きた時に改めて引き渡す

#### 検討記録（論点20・イテレーション0）

論点9の検討記録で、残る不足として挙げた問いである。
論点9（文面と位置）は、この論点の答えで、足す位置が変わる。aなら規則は一箇所にまとめ、bならStep 1に置く。
そのため、論点9から分けて先に問う。

利用者の原文（handoff-input.md の3）の提案は、「テンプレートや catalog が読めないときは」と範囲を書いている。
引き渡しで合意したのは、pluginへ渡すことと提案の方向であり、文面と位置は未合意である。

##### 調査: task-designが読むと定めたfile

問い: task-designの `SKILL.md` は、どのfileを読むと定めているか。
方法: `plugins/tumeda-dev/skills/task-design/SKILL.md` を「完全に読む」「先頭から末尾まで」「読む」で検索した。

結果:

| 読むfile | 読む時点 | `SKILL.md` の箇所 |
| --- | --- | --- |
| `templates/design.md` | Step 1 | Step 1 |
| `templates/outcome-sections/catalog.md` と、選んだsectionのfile | Step 1 | Step 1、section 2-3 |
| `codex-design-process.md` | Codexで設計の進め方が自明でない時 | Step 1、Step 3 |
| `work-handoff-contracts.md` | 既存のdesignを別の実行が引き継ぐ時（catch-up） | PrepareStep 2 |
| `tasklist-design.md` または `roadmap-design.md` | execution planを作る時 | section 4、Step 5 |
| `wrap-up.md` | 結果を返す前 | Step 6 |

どれも、読めないまま進むと、そのfileが持つ観点や手順を自分の考えで代わりに埋めることになる。
Step 1の雛形とcatalogで起きたこと（catalogの観点が抜け、後で組み直した）と同じ形である。

#### 提案0へのフィードバック（論点20）

**結果:** 合意（a）

> ok

論点20・10・13・14をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点20）

task-designが読むと定めたfileのどれかが読めない時は、そのfileを使う工程へ進まずに止まる、という規則を、task-designの一箇所に書く。
Step 1には、引き渡しの具体例（雛形とcatalogが読めないまま、自分で考えた見出しで初稿を作った）を失敗例として添える。

対象のfile:

- `templates/design.md`（Step 1）
- `templates/outcome-sections/catalog.md` と、選んだsectionのfile（Step 1、section 2-3）
- `codex-design-process.md`（Step 1、Step 3）
- `work-handoff-contracts.md`（PrepareStep 2のcatch-up）
- `tasklist-design.md` または `roadmap-design.md`（section 4、Step 5）
- `wrap-up.md`（Step 6）

規則を書く位置と文面は、論点9で決める。

選んだ理由: `facilitate-discussion` は、必須file全般に同じ規則を持つ。
原因は「task-designに、読むと定めたfileが読めない時の扱いが無いこと」であり、Step 1に限らない。
どのfileでも、読めないまま進むと、そのfileが持つ観点や手順を自分の考えで代わりに埋めることになる。
