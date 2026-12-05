# Design: 利用先の作業から引き渡された4件の改善を取り込む（論点を示す往復の組み方と、対象の全体を当てる時期）

## 元の依頼内容

利用先repositoryの作業で `escalate-plugin-skill-fix` の保留メモに控えた4件を、元の作業の完了の後に、このrepositoryへ引き渡した。
引き渡しの入力は [handoff-input.md](handoff-input.md) にある（提案、具体例、根拠、利用者の原文、合意の範囲）。

利用者の原文（2026-12-05、chat）:

```text
ok
```

（assistantの報告「issue の作業は完了した。…続けて、保留していた plugin への改善4件の引渡しに入る」と、このrepositoryを作業directoryに加える依頼への返答）

## 前提と根拠

| 前提 | 根拠（利用者の原文、または文書のpath） |
| --- | --- |
| 4件を一つの設計の記録・一つのPRで扱い、各件の取り込むか・置き場・文面は、件ごとに論点を立てて決める | 利用者の原文「ok」（2026-12-05、chat。骨格と、この二つの前提を問うた論点1への返答） |
| 提案1・2は、再発しうる構造の問題であれば取り込み、再発しないなら変えない | 利用者の原文「再発しそうな構造的な問題もあると思っていて、エスカレ対象として検討して。…再発しなさそうなら変えなくていい」（[handoff-input.md](handoff-input.md) の1） |
| 提案3の中身（推す案を選ぶ時は「ok」で答えられる）は合意済み | 利用者の原文「推奨のものを選ぶときは「ok」をエイリアスにして欲しい」（[handoff-input.md](handoff-input.md) の3） |
| （変更前の事実）task-designは、骨格を示す最初の往復で「この骨格でいいか」のみ問うと定めている。往復の組と順は `facilitate-discussion` が決める | `plugins/tumeda-dev/skills/task-design/SKILL.md` の Step 2 と Step 3 の5 |
| （変更前の事実）往復の組み方は、論点の重さと依存で並べる順を決め、答え方の一文はまとめて示す時だけを定めている | `plugins/tumeda-dev/skills/facilitate-discussion/round-trip.md` の「三つの段と並べる順」「答え方を毎回添える」 |
| （変更前の事実）広くvariationのある対象では、具体caseと方針群を往復して全caseを扱えるまで帰納する作法があるが、設計の手順のどこで行うかは定めていない | `plugins/tumeda-dev/skills/think-through/SKILL.md` の description、`plugins/tumeda-dev/skills/task-design/SKILL.md` の PrepareStep 3 |

---

## TL;DR

利用先repositoryの作業で、論点を利用者へ示す往復の組み方・順・答え方と、書き方の論点を立てる時期が規則どおりにならず、利用者に訂正・指摘された。原因は、骨格の論点の重さの判定の誤り、前にある論点の案が無い時の扱いが無いこと、一つの論点の時の答え方が無いこと、対象の全体を案に当てる時期が設計の手順に無いことにあった。
この作業では、引き渡された4件をすべて取り込み、`facilitate-discussion/round-trip.md` と `task-design/SKILL.md` へ入れる。引き渡しの途中で見つけた `escalate-plugin-skill-fix` の不備（作業directoryの外へ移れない実行環境での移り方）も拾う。
終了時に、5件がpluginに入り、検査scriptが足した文を確かめ、配布versionが10.2.1になって、利用先の環境へ反映できる状態になる。

---

## 完成後の姿

### 作業の流れと担当

論点を利用者へ示すまでの流れと、plugin repositoryへ引き渡す時の移り方のうち、この作業で変わる箇所を示す。

| 担当 | 判断・更新するもの | 行わないこと | 正とする記録 |
| --- | --- | --- | --- |
| `task-design` | 初稿を作り、解消が必要な不確実性を識別して `facilitate-discussion` へ渡す。骨格を示す往復で「この骨格でいいか」のみ問う（Step 2。変えない）。多くの対象に一つの書き方を当てる作業では、設計前調査（PrepareStep 3）で対象の全体を種類ごとに洗い出し、書き方の論点の案を全種類に当ててから示す（提案4） | 一往復に示す論点の組と順を決めない | `design.md` |
| `facilitate-discussion`（`round-trip.md`） | 論点に重さを付け、一往復に示す組と順を決め、答え方の一文を添える。骨格と前提を問う論点は波及を大にし、単独で示す（提案1）。並べる順で前にある論点の案がまだ無い時は、その案を作ってから示す（提案2）。一つの論点を示す時も、推す案を「ok」で選べる答え方を添える（提案3） | 設計の中身を決めない | 議論記録 |
| `escalate-plugin-skill-fix` | 提案をplugin repositoryへ引き渡す。実行環境が作業directoryの外への移動を保たない時は、plugin repositoryをsessionの作業directoryに加えてから移る。加えられない時は、各commandで絶対pathへ移り、設計の記録がplugin repository側にできたことを確かめる（論点6） | settingsを利用者の承認なしに書き換えない | 元作業の保留メモ、plugin repositoryの設計の記録 |

骨格の論点が単独で示されるのは、`task-design` が往復の組を指定するからではなく、`round-trip.md` の重さの判定（波及が大）による。往復の組を決める経路は重さの一つだけに保つ。

### 文書以外に作るfileの中身

| file | 主な読者 | 読後または利用後にできること |
| --- | --- | --- |
| `plugins/tumeda-dev/skills/facilitate-discussion/round-trip.md` | 往復を組むassistant | 骨格の論点を単独で示し、前にある論点の案を作ってから示し、一つの論点でも推す案を「ok」で選べる答え方を添えられる |
| `plugins/tumeda-dev/skills/task-design/SKILL.md` | 設計を始めるassistant | 多くの対象に一つの書き方を当てる作業で、書き方の論点を立てる前に対象の種類を全部洗い出し、案を全種類に当てられる |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` | 引き渡すassistant | 作業directoryの外へ移れない実行環境でも、設計の記録をplugin repository側に作れる |
| `scripts/verification/validate-plugin.mjs` | 変更を検査する人とassistant | 足した文が消えた時に検査が落ちる |
| 配布versionの宣言値4箇所と `expectedRelease` | 利用先へ配る人 | 10.2.1として配れる |

**`round-trip.md`（論点2〜4の決定）:**

- 「四つの観点」: 設計の骨格と、骨格が立つ前提を問う論点（`task-design` のStep 2）は波及を大にする段落。大があるため一つずつ考える段になり、他の論点と同じ往復に入れない。やってしまいがちな行動（骨格の論点を確かめる手間だけで判定し、まとめて考えるにする）、それをやると何が起きるか（利用先の作業の訂正を、固有の名前を除いて書く）、判断の問い（論点2）
- 「三つの段と並べる順」: 並べる順で前にある論点の案がまだ無い（調査中）時は、その案を作ってからその論点から示す段落。利用者しか持たない情報が要る時は認識合わせから示し、外部のevent待ちで保留にした論点は順を止めない。やってしまいがちな行動、起きること、判断の問い（論点3）
- 「答え方を毎回添える」: まとめて示す時と一つの論点を示す時の答え方の一文、一つの論点への「ok」は推す案（仮決め）への合意として読むこと、認識合わせに「ok」を入れないこと、やってしまいがちな行動、起きること、判断の問い（論点4）
- 正とする記述と重複の防止: `docs/think_standards/advancing_discussion.md` は往復の組み方を `round-trip.md` へ委ねており、写さない

**`task-design/SKILL.md` の PrepareStep 3 の手順6（論点5の決定）:**

- 手順6の本文（洗い出す時点、性質の例、案を全種類に当ててから示すこと、洗い出しをtasklistの実行へ回さないこと）、動かして初めて分かる性質の扱い（種類ごとに一件の技術検証実装、実行の中で見つかったものは実装後のfeedback）、やってしまいがちな失敗（利用先の固有の名前を除いた例）、判断の問い
- 正とする記述と重複の防止: 帰納の作法そのものは `think-through` と `docs/think_standards/` が持ち、手順6は設計の手順の中の時点だけを持つ

**`escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」（論点6の決定）:**

- 一段落目（working directoryを移す）の後に、移動が保たれない実行環境での移り方の段落を置く。実行環境ごとの操作は例として名指す（同じskillの `integrate-plugin-changes.md` がClaude Codeの操作を例として名指す形と同じ）

---

## 要件（Requirements）

### MUST（必達）

- 引き渡された4件を取り込み、論点6で拾うと決めた不備を直す
- 足す文に、利用先repository固有の情報（repository名、path、AWSのresourceの名前等）を入れない（`plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md`）
- 足した文を検査scriptのassertionで確かめる（repository contextの「テスト方針」）
- 配布versionを10.2.1（PATCH。既存skillの内容の変更で、利用側が新たに呼べるものは増えない）にし、宣言値4箇所と `expectedRelease` の5箇所を一度に変える（`maintenance-plugin-context` の「Plugin version」）

### SHOULD（できれば）

- なし

### MAY（あれば嬉しい）

- なし

### 非目標

- 論点の重さの四つの観点と三つの段、段ごとに示す数は変えない。骨格の論点は、既にある波及の判定の中で扱う
- `task-design` の Step 2（「この骨格でいいか」のみ問う）は変えない
- 利用先repositoryの作業の記録は変えない

### 受け入れ基準

- `plugins/tumeda-dev/skills/facilitate-discussion/round-trip.md` の「四つの観点」に骨格の論点の段落、「三つの段と並べる順」に前にある論点の案が無い時の段落、「答え方を毎回添える」に一つの論点の答え方がある
- `plugins/tumeda-dev/skills/task-design/SKILL.md` の PrepareStep 3 に手順6がある
- `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md` の「作業対象の切り替え」に、移動が保たれない実行環境の段落がある
- repository rootで、`node scripts/verification/validate-plugin.mjs` が `plugin validation passed` を出す。`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs`、`node --test scripts/verification/test-cloud-environment-recovery.mjs` が失敗なく終わる
- 配布versionの宣言値4箇所と `expectedRelease` が10.2.1である
- 足した文を `grep` で確かめ、利用先repositoryの名前と固有のpathが当たらない

---

## リスクと対策

| リスク | 対策 |
| --- | --- |
| `round-trip.md` に決まりを足すほど、往復を組む時に読む量が増える | 足す文は、該当する節の中に、判断の問いとやってしまいがちな行動の形で短く書いた。新しい節は作っていない |
| 利用先の一つの作業の事情を、全部のrepositoryに効く決まりにしてしまう | 件ごとの論点で、起点の具体例以外のcaseを当て、当てはまらないcaseで決まりが働かないことを確かめた（論点2・5の検討記録） |
| 設計前調査の洗い出しで、設計の初めの時間が延びる | 手順6を、多くの対象に一つの書き方を当てる作業に限った。一つの新しい機能の設計では働かない |

---

## テスト方針

- assistantが、変更の後に repository rootで、repository contextの全体test command（`node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、`node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs`、`node --test scripts/verification/test-cloud-environment-recovery.mjs`）を実行し、成功を確かめる。手段はこの環境で使える
- assistantが、足した文を `grep` で読み、利用先repositoryの固有の名前とpathが無いことを確かめる
- 利用者が、件ごとの論点で、足す文面をchatと議論記録で読み、合意した
- 新しい決まりが実際の往復で働くかは、pluginを更新した後の別の作業で、利用者が往復の組み方を見て確かめる

---

## （付録）前提とする既存仕様

- `plugins/tumeda-dev/skills/facilitate-discussion/round-trip.md`（10.2.0）: 論点に四つの観点で重さを付け、三つの段（一つずつ考える、まとめて考える、確かめるだけ）にする。並べる順は依存の上位から、依存で決まらない時は重い段から。一往復に示す数は段ごとに決まる。確かめるだけの論点は仮決めで示す。まとめて示す時は答え方の一文を添える
- `plugins/tumeda-dev/skills/task-design/SKILL.md`（10.2.0）: Step 1 で識別した不確実性を `facilitate-discussion` へ渡す。Step 2 で骨格への合意を取り、「この骨格でいいか」のみ問う。Step 3 では論点をまとめて渡し、一往復の組と順は `facilitate-discussion` が決める。PrepareStep 3 は設計前調査の手順を持つ
- `plugins/tumeda-dev/skills/think-through/SKILL.md`（10.2.0）: 広くvariationのある対象では、具体caseと方針群を往復し、全caseを扱えるまで帰納する
- `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md`（10.2.0）: 「作業対象の切り替え」は、working directoryをplugin repositoryへ移すこと、`prepare-design-record` は起動時のworking directoryを基準に `.design-records/` を解決することを書く
- 前例: `.design-records/2026/202611/20261122-raise-steering-autonomy/design.md`（`round-trip.md` を作った作業。答え方の一文をまとめて示す時に添えると決めた）、`.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/`（同じ形の引き渡し。骨格の論点を波及が大と判定した）

---

## （付録）変更の実行区分

### 設計中に反映を終えた変更

| 対象 | 反映内容 | validation結果 | 参照するdesign section |
| --- | --- | --- | --- |
| `plugins/tumeda-dev/skills/task-design/SKILL.md`、`scripts/verification/validate-plugin.mjs` | 論点5の決定: PrepareStep 3 に手順6を足した。検査scriptに、手順6の文を確かめるassertionを2件足した。利用者の原文「ok」（2026-12-05、chat） | `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。`document-review`（更新時観点）で、指示対象の欠け（実装後のfeedbackの参照先）を一箇所直した。前の版から削った行は無い。`skill-update-review`（設計時・編集後）は候補なし。skill-creator は使わず直接編集した | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/skills/facilitate-discussion/round-trip.md`、`scripts/verification/validate-plugin.mjs` | 論点2・3・4の決定: 「四つの観点」「三つの段と並べる順」「答え方を毎回添える」に足した。検査scriptに、足した文を確かめるassertionを5件足した。利用者の原文「ok」（2026-12-05、chat） | `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。`document-review`（更新時観点）: 一つの論点への「ok」の読み方の置き場を、見出しの約束する範囲に合わせて「答え方を毎回添える」へ置いた（論点4の決定に記録）。前の版から削った文は無く、「「ok」は「全部ok」の別名であり、どちらで答えてもよい」は残した。skill-creator は使わず直接編集した | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| `plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md`、`scripts/verification/validate-plugin.mjs` | 論点6の決定: 「作業対象の切り替え」に、移動が保たれない実行環境での移り方の段落を足した。検査scriptにassertionを2件足した。利用者の原文「ok」（2026-12-05、chat） | `node scripts/verification/validate-plugin.mjs` が `plugin validation passed`。`document-review`（更新時観点）で指摘なし。前の版から削った行は無い。skill-creator は使わず直接編集した | [文書以外に作るfileの中身](#文書以外に作るfileの中身) |
| 配布versionの宣言値4箇所（`plugins/tumeda-dev/.codex-plugin/plugin.json`、`plugins/tumeda-dev/.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json` の二箇所）と `scripts/verification/validate-plugin.mjs` の `expectedRelease` | 10.2.0 から 10.2.1 へ上げた（PATCH） | 全体test command 4つが成功（validateは `plugin validation passed`、handoffは `task-design handoff tests passed`、node testは27件中27件pass・1件skip、20件中20件pass） | [要件（Requirements）](#要件requirements) |

`skill-update-review`（編集後、2026-12-05）: `task-design`（`SKILL.md` と内部指示5つ）、`facilitate-discussion`（`SKILL.md` と内部指示6つ）、`escalate-plugin-skill-fix`（`SKILL.md` と内部指示2つ）の全文を読み、どれも候補なし。`facilitate-discussion` の `SKILL.md` に残る論点のreparentと取下げは、同じfileの「scopeと親子関係」の親子の決まりと状態（親のstatus）を共有して適用する手順であり、分けると決まりと適用が別fileになる。今回の変更case（論点2〜4）は `round-trip.md` だけを直し、`SKILL.md` を直す必要は無かった。`escalate-plugin-skill-fix` は、保留と再開（`pending-escalations.md`）、取り込みと反映（`integrate-plugin-changes.md`）が既に分かれており、今回の変更case（論点6）は「作業対象の切り替え」だけを直した。

### 設計中に反映する、他の判断を待っている変更

なし

### tasklist・roadmapに載せて実行する変更

なし（skill、docs、検査scriptの変更であり、合意した内容から一意に反映でき、一つの連続した反映と検証で終わる。`task-design/SKILL.md` のStep 5）
