# 議論記録

skill を symlink で群に分けて置く方法を取り込む作業の設計の議論。設計の正本は同じ directory の [design.md](./design.md)。

## 論点1: 「階層化」で、この作業の終わりに何を成り立たせるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 大。答えで、作るもの（標準の文書か、この repository の skill の置き場の組み替えか）と、選ぶ完成後の姿の section、検証の手段が全部変わる。利用者の前提への依存: 大。「学びたい」「階層化もする」がどちらを指すかは利用者にしか決められない。他は小）

### イテレーション0（論点1）: 作るものを決める

#### 提案0（論点1）

- **a. （推奨）移植元の知識を、plugin の標準として取り込む。この repository の skill の置き方は変えない**
  - 作るもの: 利用先 repository が skill を群に分けて置く時、または skill を移す・改名する時に読む文書。置き場所（既存の文書へ足すか、新しい file か）は次の論点で決める
  - 取り込む中身（移植元固有の情報を抜く）: agent は skill の置き場の直下しか読まないので、隠し directory で群を作り、直下へ symlink を張る／SKILL.md の中の path は git root から書く／directory を同じ名前の symlink へ置き換える時は、移動と symlink の追加で commit を分ける／skill の名前は置き場所でなく中身で付ける／サービス配下の skill は root に入口の symlink を置き、配下へ重ねない／skill を消す・改名した時は他の skill からの参照を追う／組み替えた後は agent から見えるかを確かめる／個人用・保管用の群
  - この repository は既に `.agents/skills` に symlink を並べて skill を見せており（root `README.md` の運用契約）、その決まりは変えない
- **b. 上に加えて、この repository の skill（`plugins/tumeda-dev/skills/` の 21 個）を群に分けて置き直す**
  - plugin の skill の置き場は、host（Claude Code・Codex）が plugin をどう読み込み、どう配るかに従う必要がある。群に分けた置き方（入れ子、または plugin の中の symlink）を host が読めるか、marketplace から入れた時に symlink が保たれるかは確かめていない。b を選ぶなら、まず技術検証で確かめる
  - `.agents/skills` の symlink、`validate-plugin.mjs` の検査、skill どうしの相互参照（`../<skill>/` の相対 path）の書き換えが要る

推奨の理由: 元の依頼は「シンボリックリンクでの階層化も学びたいことかも」で、知識を取り込むことを指している。この repository の skill は配布する plugin の skill であり、置き場を組み替えると、host の読み込みと配布の両方に影響する。組み替えたい理由（例: skill が増えて一覧で探しにくい）があるなら、a の後に別の作業として、技術検証から始める方が安全である。

#### 検討記録（論点1・イテレーション0）

##### 調査: 移植元の知識と、この repository の今の置き方

- 移植元の skill の置き場には、隠し directory の README があり、上の a の中身を持つ。例は移植元のサービス名・skill 名・pre-commit の道具名・個人名で書かれており、取り込むなら汎用化する（`migration.md`）。
- この repository: `.agents/skills` は普通の directory で、`plugins/tumeda-dev/skills` の各 skill への symlink と context の file を置く。`.claude/skills` は `../.agents/skills` への symlink。`validate-plugin.mjs` が、各 skill の directory に対応する symlink があり、先が正しいことを検査する（root `README.md` の運用契約）。
- plugin の docs の群: `agent_execution_standards/`（AI agent に特有の詰まり方への対処）、`development_standards/`（開発の進め方等）。skill の置き方を扱う文書は今は無い。新しい群は、作る理由を今の中身から示せる時だけ作る（`development_standards/README.md` の「新しい file と群を作る前に」）。
- 未確認: host が plugin の中の入れ子の skill や symlink を読むか、配布で symlink が保たれるか。

#### 提案0へのフィードバック（論点1）

**結果:** 提案0のbを選んだ（推奨はa）

> b

論点1だけを示し、答え方を「推奨どおりなら『ok』。違うなら記号か、直したい所を書いて」と添えた往復への返事である。

### 決定（論点1）

移植元の知識を plugin の標準として取り込み、あわせて、この repository の skill（`plugins/tumeda-dev/skills/` の 21 個）を群に分けて置き直す。

置き直す形は、host（Claude Code・Codex）が群に分けた skill を読めるか、配布（marketplace から入れた時）で symlink が保たれるかで変わる。これを技術検証で確かめてから、置き方を決める。

選択理由: 利用者が b を選んだ。「つまりは階層化もするから」と述べており、知識の取り込みだけでなく、この repository の skill を実際に群に分けることを求めている。
受け入れた代償: plugin の配布と host の読み込みに影響するため、技術検証と、`.agents/skills`・`validate-plugin.mjs`・skill どうしの相互参照の書き換えが要る。

## 論点2: plugin の skill を、どの形で群に分けて置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 大。答えで、skill の directory の移し方、manifest、`.agents/skills` の symlink、相対 link の書き換え、検査 script の全部が決まる。戻しにくさ: 中。配った後に置き方を変えると利用者の install にも及ぶ。他は小）

### イテレーション0（論点2）: host の読み方から置き方を決める

#### 提案0（論点2）

- **a. （推奨）skill の実体を `skills/<群>/<skill>/` へ移す。Claude Code の manifest（`.claude-plugin/plugin.json`）の `skills` に群の directory を並べる。Codex の manifest は `"skills": "./skills/"` のまま**
  - Claude Code は既定の `skills/` を 1 階層しか見ないため、群を manifest に並べて読ませる（技術検証の 2）。群を足す時は manifest にも足す。検査 script で、manifest に並ぶ群と実際の群が一致することを確かめる
  - Codex は `skills/` の下を再帰的に探すため、manifest はそのままで読める（source と test。実機では未確認）
  - symlink を使わないため、install の写しで消えるものが無い
  - 代償: 相対 link の深さが変わる。skill から docs への `../../docs/` は `../../../docs/` に、他の群の skill への `../<skill>/` は `../../<群>/<skill>/` になる（同じ群の中は変わらない）。`.agents/skills/<skill>` の symlink の先、検査 script の `skillPath`、docs と記録の中の `plugins/tumeda-dev/skills/<skill>` も書き換える
- **b. 実体を `groups/<群>/<skill>/` に移し、`skills/<skill>` を実体への相対 symlink にする（移植元と同じ考え方）**
  - Claude Code は読み、install の写しでも plugin の中の symlink は保たれる（技術検証の 3、公式文書）
  - Codex は install の写しで symlink を捨てるため、Codex で入れた plugin から skill が消える（source と test）
  - 相対 link は、symlink の path から読めば解けるが、実体の path（GitHub の表示、物理 path で解く検査）からは解けない
- **c. 実体を `groups/<群>/<skill>/` に移し、`skills/` を無くして、両方の manifest の `skills` に群を並べる**
  - Claude Code は読む（技術検証の 4）。Codex も配列を受け付ける（source。実機では未確認）
  - a と比べ、Codex の既定（`./skills` を再帰的に探す）に頼らず、両方の manifest を同じ形で保てる。一方、Codex の配列の扱いは test で確かめられていない

推奨の理由: a だけが、Claude Code では実機で、Codex では source と test で、どちらも読めることを確かめられている。b は Codex で skill が消え、c は Codex の配列の扱いに test の裏付けが無い。a の代償（相対 link と参照の書き換え）は機械的に行え、検査 script で漏れを捕まえられる。

#### 検討記録（論点2・イテレーション0）

##### 技術検証と調査の結果

[spike/README.md](./spike/README.md) に記録した。要点は次のとおり。

- Claude Code（実機）: 既定の `skills/` の走査は 1 階層だけ。manifest の `skills` に群を並べる形、`skills/<skill>` を plugin の中の群への symlink にする形、`skills/` の外の群を manifest で指す形は、どれも読まれた
- Codex（source と test。実機では未確認）: `skills/` の下を再帰的に探し、manifest の `skills` は配列も受け付ける。install の写しで symlink を捨てる
- この repository の `.agents/skills` は Codex が再帰的に探す。`.agents/skills/<skill>` の symlink の先を `plugins/tumeda-dev/skills/<群>/<skill>` へ変えれば、repository から見る経路も保てる

##### 決まらないもの

- どの群に分けるか（群の切り方と名前）は、この論点の後に問う
- Codex の実機での確かめは、手元に codex CLI が無いためできない。a を選んでも、利用者が Codex で skill の一覧を確かめる必要がある

#### 提案0へのフィードバック（論点2）

**結果:** 認識の確認の問い。提案0のaの意味を、利用者が別の形として読んだ

> aの意味としては、今までとplugins/tumeda-dev/skillsディレクトリ内の既存のスキル群の作りは変わらず、.agents配下のシンボリックリンク構成も変わらず、階層構造ディレクトリ下にシンボリックリンク群が並ぶってこと？

利用者が書いた形（plugin の skill の実体と `.agents/skills` の symlink は今のまま、群に分けた symlink の並びを別に足す）は、提案0のどの案とも違う。提案0の a は skill の実体を群の下へ移す。この形を d として、次の回で a と並べて示す。

### イテレーション1（論点2）: a と、利用者が書いた形（d）を並べる

#### 提案1（論点2）

- **a. skill の実体を `skills/<群>/<skill>/` へ移す（提案0の a）**
  - 編集する場所（`plugins/tumeda-dev/skills`）そのものが群に分かれる
  - `.agents/skills/<skill>` の symlink は平らなまま、指す先だけが `../../plugins/tumeda-dev/skills/<群>/<skill>` に変わる。Claude Code の manifest の `skills` に群を並べる
  - 相対 link、検査 script、docs の path の書き換えが多い。Codex での読まれ方は手元で確かめられない
- **d. plugin の skill の実体と `.agents/skills` の symlink は今のまま。群に分けた symlink の並びを、別の directory に足す**
  - plugin は何も変わらず、配り方にも影響しない
  - 群に分かれるのは見るための symlink の並びだけで、編集する場所は平らなまま 21 個
  - 置き場所は、agent が二重に読まないよう、`.` で始まる directory（例: `.agents/skills/.groups/<群>/<skill>`）にする。Codex は `.` で始まる directory を探さず（source と test）、Claude Code は 1 階層しか見ない（plugin での技術検証。project の `.claude/skills` では未確認）
  - 書き換えは symlink を足すことと、検査 script が `.agents/skills` の中の `.` で始まる entry を数えないこと（前の作業で直し済み）の確認だけ

どちらを推すかは、群に分けたい目的で決まる。編集・保守する時に `plugins/tumeda-dev/skills` の中が群に分かれていてほしいなら a、一覧として群で見渡せれば足りるなら d。目的は利用者にしか決められないため、推す案を置かずに問う。

#### 検討記録（論点2・イテレーション1）

- 利用者の問いから、提案0の a の書き方（「skill の実体を `skills/<群>/<skill>/` へ移す」）が、symlink を足す形と読める余地を持っていたと分かった。今回は、今の形・a・d を図で並べて示した（chat）。
- d は、移植元の考え方（実体を隠し directory の群に置き、agent が読む直下に symlink を並べる）の向きを逆にした形である。この repository では実体が plugin の `skills/` にあり、agent は既に平らな symlink から読むため、群は見るための並びになる。

#### 提案1へのフィードバック（論点2）

**結果:** 認識の確認の問いと、前提の提示

> aは{移植元}のように、シンボリックリンクでskills直下に階層構造のスキルディレクトリを置く？ 良し悪しは正直動くかによるな。codexは入れた

> そりゃskills直下にないと動かないのは知ってるよだから{移植元}では直下に階層配下からのシンボリックリンクを張っている

（移植元を特定する語は `{移植元}` へ伏せた。それ以外は原文のまま）

利用者が求める形は、plugin の `skills/` でも移植元と同じく、実体を群の下に置き、直下に symlink を並べる形（提案0の b）である。良し悪しは動くかで決めると述べ、codex を入れた。これを受けて、Codex で b と a を実機で確かめた。

### イテレーション2（論点2）: Codex の実機の結果から置き方を決める

#### 提案2（論点2）

- **a. （推奨）実体を `skills/<群>/<skill>/` に置き、plugin の中には symlink を作らない。`.agents/skills/<skill>` は平らな symlink のまま、群の下の実体を指す。Claude Code の manifest の `skills` に群を並べる**
  - Claude Code: manifest に並べた群の下を読む（技術検証の 2）
  - Codex: install の写しに実体が入り、群の下まで探して読む（実機）
  - repository から見る経路（`.agents/skills`）は、直下の symlink が群の下の実体を指す形になり、移植元と同じ形になる
- **b. 実体を群の下に置き、plugin の `skills/` の直下に symlink を並べる（移植元と同じ形を plugin の中にも作る）**
  - Claude Code は読む（技術検証の 3）
  - Codex は install の時に symlink を写さず、symlink で並べた skill が消える（実機）

推奨の理由: plugin は利用者の環境へ写して配られ、Codex はその写しで symlink を捨てる。移植元の形が動くのは、写さずにその場で読む repository の `.agents/skills` だからである。a は、配る plugin では実体を群に置き、repository の `.agents/skills` では移植元と同じ形を取るため、両方の host で動く。

#### 検討記録（論点2・イテレーション2）

##### 技術検証: Codex で b と a を install して読ませる

[spike/README.md](./spike/README.md) の「Codex（0.174.0、実機）」に記録した。

- b の形（`skills/alpha` を群への symlink にする）は、install の cache に `alpha` が写されず、`codex debug prompt-input` の一覧にも出なかった。source の読み（写す時に symlink を捨てる）と一致した
- a の形（`skills/grp-a/beta/`）は写され、一覧に出た
- 利用者の前提「skills 直下にないと動かない」は、Claude Code の既定の走査（1 階層）と、repository の `.agents/skills` を直接読む経路に当たる。plugin の manifest に群を並べた時の Claude Code と、plugin の Codex は、群の下の実体を読む

#### 提案2へのフィードバック（論点2）

**結果:** 提案2のaに合意

> じゃあaで。動けばいいので

### 決定（論点2）

配る plugin の中は、skill の実体を `plugins/tumeda-dev/skills/<群>/<skill>/` に置き、plugin の中には symlink を作らない。Claude Code の manifest（`plugins/tumeda-dev/.claude-plugin/plugin.json`）の `skills` に群の directory を並べる。Codex の manifest（`plugins/tumeda-dev/.codex-plugin/plugin.json`）は `"skills": "./skills/"` のままにする。repository の `.agents/skills/<skill>` は平らな symlink のまま、群の下の実体を指す。

選択理由: Claude Code（manifest に並べた群を読む）と Codex（install の写しに実体が入り、群の下まで探す）の両方で、実機で読まれることを確かめた。plugin の `skills/` の直下に symlink を並べる形は、Codex が install の時に symlink を写さず、skill が消える（実機）。利用者は「動けばいいので」と、動くことを決め手にした。
受け入れた代償: 相対 link（skill から docs、群をまたぐ skill どうし）、`.agents/skills` の symlink の先、検査 script、docs と記録の中の path を書き換える。群を足す時は Claude Code の manifest にも足す。

## 論点3: どの skill をどの群に入れ、群をどう名付けるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 中。群の名前が path になり、相対 link と参照の全部に入る。利用者の前提への依存: 中。どの分け方が探しやすいかは利用者の使い方で変わる。他は小）

### イテレーション0（論点3）: 群の切り方を決める

#### 提案0（論点3）

- **a. （推奨）作業の流れの中の役目で、次の 7 群に分ける**

| 群（directory） | 入る skill | 役目 |
| --- | --- | --- |
| `task-design-flow/` | task-design、prepare-design-record、name-work-directory、facilitate-discussion、application-ui-design-screens | 作業の入口から、設計の記録・議論・画面の設計まで |
| `plan-execution/` | advance-roadmap、tasklist-executor、unattended-execution、test-runner、visual-inspector | 合意した plan の実行と、その中の確かめ |
| `publishing/` | plan-commits、share-work-in-progress | commit の計画と、作業中の中身の公開 |
| `review/` | exhaustive-review、document-review、skill-update-review、doc-enricher | できたものの見直しと、文書の改善の提案 |
| `plugin-maintenance/` | maintenance-plugin-context、escalate-plugin-skill-fix、initialize-repository-for-plugin | plugin と利用先 repository の関係（context、改善の引き渡し、導入） |
| `thinking/` | think-through | 毎ターン当てる思考の作法 |
| `agent-environment/` | recover-cloud-environment | AI agent の実行環境の障害からの復帰 |

  - 互いに参照し合う skill（task-design、prepare-design-record、facilitate-discussion と、advance-roadmap、tasklist-executor）は、流れの段で 2 群に分かれる。群をまたぐ相対 link は `../../<群>/<skill>/` になる
  - 群の名前は kebab-case にし、`design` を単独で使わない（`naming/misreadable_words.md`）
- **b. 呼ぶ側の skill ごとに群を作る（人間向けの README の今の並びに合わせ、task-design の下、tasklist-executor の下、それ以外）**
  - README の並びと一致する。一方、「それ以外」の群に役目の違う skill が 10 個以上集まる

推奨の理由: 群の名前から、その中で何をする skill かを読める。移植元の説明も、組み方は始めは緩くてよく、使いながら変えてよいとしている。a は、互いに参照し合う skill を流れの段で分けるため、群をまたぐ link が残る代わりに、段ごとに探せる。

#### 検討記録（論点3・イテレーション0）

- skill どうしの参照: task-design は escalate-plugin-skill-fix、facilitate-discussion、maintenance-plugin-context、prepare-design-record、tasklist-executor を、tasklist-executor は advance-roadmap、escalate-plugin-skill-fix、task-design を、advance-roadmap は escalate-plugin-skill-fix、task-design、tasklist-executor を、prepare-design-record は maintenance-plugin-context、task-design を、test-runner と visual-inspector は tasklist-executor を参照する。他の skill は docs だけを参照する（`../<skill>/` の相対 link を数えた）
- 人間向けの `plugins/tumeda-dev/skills/README.md` は、呼ぶ側の skill の下に呼ばれる側を並べている（task-design の下に prepare-design-record、initialize-repository-for-plugin、application-ui-design-screens、tasklist-executor の下に test-runner、visual-inspector）。name-work-directory と document-review は載っていない
- 群の名前の確かめ: `design` は単独で使わず（`naming/misreadable_words.md`）、skill の directory と同じ kebab-case にした

#### 提案0へのフィードバック（論点3）

**結果:** 修正要求。群に分ける目的が、似たカテゴリを集めることではなく、依存し合う skill を一組にして module のように扱うことだと示された

> 自分で厳しくゼロベースでレビューして。階層構造にしたいのは、ただ似てるカテゴリを集めたいんじゃなくて、依存関係があるやつをセットにしてモジュールみたいにしたいのよね。参考元も見てみて

この返事は、提案0の a が依って立つ前提（群は役目の似たものを集める）を正した。原因は、群に分ける目的（WHY）を確かめないまま、分け方（HOW）を出したことにある（`task-design` の 3-1）。

### イテレーション1（論点3）: 依存の組で群を組み直す

#### 提案1（論点3）

- **a. （推奨）群を、入口の skill と、その流れの中で呼ばれる skill の組にする。どこからも呼ばれず単独で使う skill と、どの群にも属さない土台は、群に入れず `skills/` の直下に置く**

| 置き場所 | 入る skill | 組にする理由（依存） |
| --- | --- | --- |
| `task-design/` | task-design、prepare-design-record、name-work-directory、facilitate-discussion、advance-roadmap、tasklist-executor、test-runner、visual-inspector、unattended-execution、application-ui-design-screens、doc-enricher、skill-update-review、document-review | 入口の task-design が、prepare-design-record（さらに name-work-directory）、facilitate-discussion、advance-roadmap、tasklist-executor、application-ui-design-screens、doc-enricher、skill-update-review、visual-inspector を呼ぶ。tasklist-executor が test-runner、visual-inspector、document-review、skill-update-review、unattended-execution を、advance-roadmap が task-design と tasklist-executor を呼ぶ。document-review は、この流れの中の md の emit 前の関門 |
| `plugin-maintenance/` | maintenance-plugin-context、escalate-plugin-skill-fix、initialize-repository-for-plugin | plugin 自身の保守と、利用先 repository との関係を受け持つ。escalate-plugin-skill-fix と initialize-repository-for-plugin は maintenance-plugin-context の規約に依る。maintenance-plugin-context は全 skill が依存する土台 |
| `skills/` の直下 | think-through、plan-commits、share-work-in-progress、exhaustive-review、recover-cloud-environment | think-through は毎ターン hook で当てる土台。plan-commits は share-work-in-progress と task-design が基準を使う。share-work-in-progress、exhaustive-review、recover-cloud-environment は、どこからも呼ばれず単独で使う |

  - 群の名前は、移植元と同じく入口の skill か受け持ちで付ける（`task-design/`）
  - 弱いところ: `task-design/` が 13 個と大きい。互いに呼び合う組を切ると群をまたぐ参照が増えるため、切らない。移植元の `task-design/` も 9 個を持つ。maintenance-plugin-context は全 skill が依存する土台で、群の外から呼ばれる
- **b. 原則を機械的に当てる。呼ぶ側が task-design の流れだけの escalate-plugin-skill-fix と initialize-repository-for-plugin も `task-design/` に入れ（15 個）、maintenance-plugin-context は土台として直下に置く**
  - 原則と一致する。一方、plugin 自身の保守を受け持つ 3 個が、群と直下に分かれる

推奨の理由: 群の中では互いに呼び合い、群の外とは土台か単独の skill としてだけ繋がる。plugin の保守の 3 個は、plugin の運用の契約を変える時に一緒に変わる。

#### 検討記録（論点3・イテレーション1）

##### 前の回の誤りの訂正

- 前の回の検討記録は、「他の skill は docs だけを参照する」と書いた。これは誤りだった。`../<skill>/` の相対 link だけを数え、本文で skill を名前で呼ぶ参照（「`doc-enricher` を提案 mode で起動する」等）を数えていなかった。確認した範囲（link）が、主張した範囲（依存全体）を覆っていなかった
- 前の回の a は、役目の似た skill を集め、互いに呼び合う task-design・tasklist-executor・advance-roadmap を設計と実行の二つの群へ切っていた。skill が一つだけの群（thinking、agent-environment）も、依存の組になっていなかった

##### 調査: 移植元の群の組み方

移植元の skill の置き場の群は、入口の skill と、それが呼ぶ skill の組である。`task-design/` 群は、task-design、tasklist-executor、advance-roadmap、facilitate-discussion、prepare-design-record、name-work-directory、doc-enricher、skill-update-review を持つ。ほかに、一つの手順の入口とそれが使う skill の群（e2e の test）、同じ道具を使う skill の群（git、文書）、個人用の群がある。

##### 調査: skill どうしの依存（名前での参照）

各 skill の directory の全 md から、他の skill の名前の出現を数えた（全 skill が持つ「作業限定の暫定指示を取得する」「元作業の完了を暫定指示の管理へ通知する」の節は、maintenance-plugin-context への定型の参照なので除いた）。主な依存は次のとおり。

- task-design → facilitate-discussion、advance-roadmap、maintenance-plugin-context、tasklist-executor、doc-enricher、prepare-design-record、skill-update-review、escalate-plugin-skill-fix、visual-inspector、document-review、plan-commits、application-ui-design-screens、think-through、initialize-repository-for-plugin、name-work-directory
- tasklist-executor → advance-roadmap、visual-inspector、task-design、test-runner、document-review、facilitate-discussion、escalate-plugin-skill-fix、maintenance-plugin-context、skill-update-review、doc-enricher、prepare-design-record、unattended-execution
- advance-roadmap → task-design、tasklist-executor、escalate-plugin-skill-fix、facilitate-discussion、prepare-design-record
- prepare-design-record → task-design、facilitate-discussion、maintenance-plugin-context、name-work-directory
- facilitate-discussion → doc-enricher、task-design、escalate-plugin-skill-fix、document-review
- application-ui-design-screens → task-design、visual-inspector、facilitate-discussion
- escalate-plugin-skill-fix → task-design、prepare-design-record、maintenance-plugin-context、facilitate-discussion
- doc-enricher → maintenance-plugin-context、document-review、escalate-plugin-skill-fix
- share-work-in-progress → plan-commits、tasklist-executor
- 呼ばれる数: maintenance-plugin-context は 13 の skill から（定型の節を除いても）、task-design は 11、tasklist-executor は 9 から参照される。exhaustive-review、recover-cloud-environment、share-work-in-progress を参照する skill は無い

#### 提案1へのフィードバック（論点3）

**結果:** 提案1のaに合意。直下の skill は、組めるなら組んでよいと委ねられた

> 基本a。直下のものもいい感じにカテゴリ組めるなら組んでいいけど、組めないなら無理しなくて良い

### 決定（論点3）

群は、入口の skill と、その流れの中で呼ばれる skill の組にする。

- `task-design/`: task-design、prepare-design-record、name-work-directory、facilitate-discussion、advance-roadmap、tasklist-executor、test-runner、visual-inspector、unattended-execution、application-ui-design-screens、doc-enricher、skill-update-review、document-review
- `plugin-maintenance/`: maintenance-plugin-context、escalate-plugin-skill-fix、initialize-repository-for-plugin
- 直下に残る 5 個（think-through、plan-commits、share-work-in-progress、exhaustive-review、recover-cloud-environment）の組み方は、論点4で決める

選択理由: 群の中では互いに呼び合い、群の外とは土台か単独の skill としてだけ繋がる。移植元の `task-design/` 群と同じ組み方である。plugin の保守の 3 個は、plugin の運用の契約を変える時に一緒に変わる。
受け入れた弱さ: `task-design/` が 13 個と大きい。maintenance-plugin-context は全 skill が依存する土台で、群の外から呼ばれる。
採らなかった案: 役目の似た skill を集める案（提案0）は、互いに呼び合う組を切り、群をまたぐ参照を増やす。escalate-plugin-skill-fix と initialize-repository-for-plugin も `task-design/` に入れる案は、plugin の保守の 3 個を分ける。

以下の論点4〜論点8は、利用者の「必要なフローはちゃんと回してもらうけど、ちんたらやるのは不要」に合わせ、一往復にまとめて示す（`round-trip.md` の「利用者の指示を優先する」）。

## 論点4: 直下に残る 5 個を群に組むか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。論点3の原則と、利用者の委任「組めるなら組んでいい」から導ける）

### イテレーション0（論点4）: 依存の組があるかを確かめる

#### 提案0（論点4）

- **a. （仮決め）plan-commits と share-work-in-progress を `git/` 群にする。think-through、exhaustive-review、recover-cloud-environment は直下に置く**
- **b. 5 個とも直下に置く**

仮決めの根拠: share-work-in-progress は plan-commits の判断を使って commit する（plan-commits を 5 回参照する）。依存の組であり、論点3の原則に当たる。移植元も plan-commits を `git/` 群に置く。think-through（毎ターン hook で当てる土台）、exhaustive-review、recover-cloud-environment（単独で使う）は、互いにもどの群とも依存が無く、組まない（利用者の「組めないなら無理しなくて良い」）。

#### 検討記録（論点4・イテレーション0）

論点3の依存の表から、直下の 5 個どうしの参照を見た。share-work-in-progress → plan-commits（5）、tasklist-executor（3。tasklist-executor の commit・push・PR の契約と前提が逆であることの説明）。plan-commits は task-design からも判断の基準として参照される（群の外からの参照）。他の 3 個は互いに参照しない。

#### 提案0へのフィードバック（論点4）

**結果:** 提案0のaに合意

> ok

論点4〜論点8をまとめて示し、答え方を「全部そのままなら『ok』、違うものがあれば『5はb、他はok』のように書いて」と添えた往復への返事で、五つ全部への合意として読む。

### 決定（論点4）

plan-commits と share-work-in-progress を `git/` 群にする。think-through、exhaustive-review、recover-cloud-environment は `skills/` の直下に置く。

選択理由: share-work-in-progress は plan-commits の判断を使う依存の組で、論点3の原則に当たる。他の 3 個は依存が無く、利用者の「組めないなら無理しなくて良い」に従い組まない。

## 論点5: 移植元の知識を、どこにどう書くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（確かめる手間: 中。文書の見出しの構成を読む必要がある。他は小）

### イテレーション0（論点5）: 置き場所と見出しを決める

#### 提案0（論点5）

- **a. （推奨）`plugins/tumeda-dev/docs/agent_execution_standards/skill_placement.md` を新しく作る。この repository の置き方は root `README.md` の運用契約に書く**
  - 置き場所の理由: `agent_execution_standards/` は「AI agent と、それを動かす実行環境の性質から起きる、AI agent に特有の詰まり方への対処」の群であり、host が skill をどう見つけるか（直下しか読まない、写す時に symlink を捨てる）は実行環境の性質である。skill が見つからないことは、そこから起きる詰まり方である
  - 見出しの構成:

```text
# skill の置き方 — agent が見つけられる形で、依存の組ごとに置く
## host は skill をどう見つけるか          host ごとの読み方の表（確かめた版と出典つき）と、保ち方
## 群は依存の組にする                       入口の skill と流れの中で呼ばれる skill。単独の skill は直下。似たカテゴリで集めない（今回の失敗例）
## 群に分けた skill を agent に見せる        repository: 群の directory と直下の symlink。plugin: 実体を群に置き manifest で指す。symlink を作らない
## skill の中の path                       skill の外を指す path は、読む session の起動場所に依らない形（git root 起点）で書く
## directory を同じ名前の symlink に置き換える時  移動と symlink の追加で commit を分ける（hook が消えた file を symlink 越しに辿れず止まる）
## skill の名前                            置き場所でなく中身で付ける
## 下の directory に置いた skill の入口       root の置き場に symlink の入口を置く。root にある skill の symlink を下に重ねない
## 消す・改名したら参照を追う
## 置き直した後に、agent から見えるかを確かめる  確かめる command（Claude Code、Codex）
## 個人用・保管用の群                       任意の置き方として
```

  - 移植元固有の情報（サービス名、skill 名、hook の道具名、個人名）は抜き、例は汎用の題材へ置き換える（`migration.md`）
  - root `README.md` の運用契約: `.agents/skills/<skill>` の symlink が群の下の実体を指すこと、Claude Code の manifest の `skills` に群を並べること、群を足す時は manifest にも足すことを書く
  - `plugins/tumeda-dev/skills/README.md`（人間向けの目次）: 群ごとに並べ直し、`skills/` の直下に置くもの（群、単独の skill、この README）を直す
- **b. `development_standards/` に置く**
  - 開発の進め方の群だが、host の読み方という AI agent に特有の性質を扱うため、範囲が合わない

推奨の理由: host の性質から起きる詰まり方の群が、範囲に合う（`docs/README.md` の群の置き方、`naming/core.md` の範囲の照合）。

#### 検討記録（論点5・イテレーション0）

- `docs/README.md` の群の置き方と、`development_standards/README.md` の「新しい file と群を作る前に」を当てた。新しい群は作らず、範囲が合う既存の群の中に新しい file を作る
- host の読み方の事実は版で変わる。`development_standards/infrastructure/terraform/syntax_by_version.md` と同じく、確かめた版と出典を書き、古くなったと気づく兆候を「保ち方」に書く

#### 提案0へのフィードバック（論点5）

**結果:** 提案0のaに合意

> ok

論点4〜論点8をまとめて示し、答え方を「全部そのままなら『ok』、違うものがあれば『5はb、他はok』のように書いて」と添えた往復への返事で、五つ全部への合意として読む。

### 決定（論点5）

`plugins/tumeda-dev/docs/agent_execution_standards/skill_placement.md` を新しく作り、提案0の見出しの構成で書く。移植元固有の情報は抜く。この repository の置き方は root `README.md` の運用契約と `plugins/tumeda-dev/skills/README.md` に書く。

選択理由: host が skill をどう見つけるかは実行環境の性質で、そこから起きる詰まり方の群（`agent_execution_standards/`）の範囲に入る。

## 論点6: skill を移す時の書き換えと確かめ方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。論点2・論点3の決定から一意に導ける機械的な書き換えと、技術検証で使えると分かった確かめ方）

### イテレーション0（論点6）: 書き換える対象と確かめ方を決める

#### 提案0（論点6）

- **a. （仮決め）次のとおり書き換え、確かめる**
  - skill の directory を `git mv` で群の下へ移す
  - 相対 link と path の書き換え: 群に入った skill から docs への `../../docs/` を `../../../docs/` に、群をまたぐ skill への `../<skill>/` を新しい相対 path に、docs から skill への `../../skills/<skill>/` 等を新しい path にする。link でない path の記述（`` `../facilitate-discussion/round-trip.md` `` 等）も同じ規則で直す。`.design-records/` の過去の記録は直さない
  - `.agents/skills/<skill>` の symlink の先を、群の下の実体へ張り替える
  - Claude Code の manifest の `skills` に `./skills/task-design/`、`./skills/plugin-maintenance/`、`./skills/git/` を並べる
  - `scripts/verification/validate-plugin.mjs`: skill の名前から群の下の path を引くようにし（`skillPath`）、skill の一覧を群の下まで数え、manifest に並ぶ群と実際の群が一致すること、`.agents/skills` の symlink の先が群の下の実体であることを検査する
  - 確かめ方（assistant）: `validate-plugin.mjs` と root `README.md` の 4 つの command、plugin と root の全 md の相対 link の解決、`claude --plugin-dir plugins/tumeda-dev plugin details tumeda-dev` で 21 個が読まれること、作業用の `CODEX_HOME` へこの repository の marketplace から install して `codex debug prompt-input` で読まれること（facilitate-discussion は暗黙に呼ばない設定のため一覧に出ない）。repository の `.agents/skills` から Codex が 21 個を読むことも同じ command で確かめる
- **b. 書き換えを手で行い、確かめは validator だけにする**

仮決めの根拠: 論点2・論点3の決定から書き換えは一意に決まる。確かめ方は、この作業の技術検証で手元で動くと分かった（[spike/README.md](./spike/README.md)）。

#### 検討記録（論点6・イテレーション0）

書き換えの規模は、skill どうしの相対 link（`../<skill>/`）28 箇所、skill から docs への link（`../../docs/`）33 箇所、検査 script の `skillPath(...)` 229 箇所、`plugins/tumeda-dev/skills/<name>` を名指す記述 17 箇所（記録を除く）。`skillPath` は名前から path を引く関数の中身を直せば、呼び出し側は変えずに済む。

#### 提案0へのフィードバック（論点6）

**結果:** 提案0のaに合意

> ok

論点4〜論点8をまとめて示し、答え方を「全部そのままなら『ok』、違うものがあれば『5はb、他はok』のように書いて」と添えた往復への返事で、五つ全部への合意として読む。

### 決定（論点6）

提案0の a のとおり書き換え、確かめる。サンドボックスが `plugins/tumeda-dev/skills/` への書き込みを禁じるため、移動と書き換えは script にし、repository の複製で assistant が走らせて検証してから、本物の repository では利用者のターミナルで走らせる。

選択理由: 書き換えは論点2・論点3の決定から一意に決まり、確かめ方は技術検証で手元で動くと分かった。

## 論点7: 配布 version の上げ方

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。規範: `maintenance-plugin-context` の「Plugin version」）

### イテレーション0（論点7）: 規範の当てはめを確かめる

#### 提案0（論点7）

- **a. （仮決め）PATCH を上げて 10.3.3 にする**
- **b. MINOR を上げる**

仮決めの根拠: 「Plugin version」は MINOR と PATCH の境界を「consumer が新たに呼べるものが増えたか」とする。skill の名前と呼び方は変わらず、置き場所だけが変わるため、新たに呼べるものは増えない。以前の版の skill が作った成果物を、置き場所の path で読めなくなる変更でもない（`breaking_changes/` の記録の対象に当たらない）。

#### 検討記録（論点7・イテレーション0）

今の version は 10.3.2。skill の directory の path は変わるが、利用者と他の skill は skill を名前で呼ぶ。

#### 提案0へのフィードバック（論点7）

**結果:** 提案0のaに合意

> ok

論点4〜論点8をまとめて示し、答え方を「全部そのままなら『ok』、違うものがあれば『5はb、他はok』のように書いて」と添えた往復への返事で、五つ全部への合意として読む。

### 決定（論点7）

配布 version は PATCH を上げて 10.3.3 にする。

選択理由: skill の名前と呼び方は変わらず、新たに呼べるものは増えない（「Plugin version」）。

## 論点8: 変更をこの設計の中で適用し、tasklist を作らないか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。規範: `task-design` の Step 5）

### イテレーション0（論点8）: 実行区分の当てはめを確かめる

#### 提案0（論点8）

- **a. （仮決め）この設計の中で適用し、tasklist と roadmap を作らない。締めくくりで commit・push・PR を作る**
- **b. tasklist を作る**

仮決めの根拠: 変更は skill の directory の移動、path の書き換え、manifest、検査 script、docs であり、本番の application の coding、段階を踏む実行、利用者の指定のどれにも当たらない。一つの連続した適用と検証で終えられる。

#### 検討記録（論点8・イテレーション0）

前の作業（documentation_standards の追随）と同じ区分である。移動と書き換えは機械的で、検証の command で漏れを捕まえられる。

#### 提案0へのフィードバック（論点8）

**結果:** 提案0のaに合意

> ok

論点4〜論点8をまとめて示し、答え方を「全部そのままなら『ok』、違うものがあれば『5はb、他はok』のように書いて」と添えた往復への返事で、五つ全部への合意として読む。

### 決定（論点8）

この設計の中で適用し、tasklist と roadmap を作らない。締めくくりで commit・push・PR を作る。

選択理由: 本番の application の coding、段階を踏む実行、利用者の指定のどれにも当たらない（`task-design` の Step 5）。
