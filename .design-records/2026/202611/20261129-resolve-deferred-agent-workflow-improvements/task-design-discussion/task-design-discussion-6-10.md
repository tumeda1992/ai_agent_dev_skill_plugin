# 保留したagent作業改善の設計の議論

## 論点6: クラウド環境の待機・復帰確認をどこで実行し、元作業への再開とどう分担するか

**ステータス:** 決定

**種別:** レビュー指摘

**重さ:** 一つずつ考える（波及: 中。実行環境を使う入口と再開に関わる。確かめる手間: 中。既存のrecipeと提供元の手段・所有範囲を照合する。他は小）

### イテレーション0（論点6）: 既存の監視機構を起点に、外側での待機と実作業の復帰をつなぐ

#### 提案0（論点6）

環境へ接続できなくなった時、「書けない」で終了せず、環境の外側で待機を伝え、実際に使えることを確かめて元作業へ返す共通処理を作るか。
既存の監視recipeは通常の復帰を確認できるが、状態APIの応答待ち中には継続の通知が止まる。停止した環境からprobeを読めない時の準備も共有する必要がある。

##### a. （推奨）エージェント実行規範と共通helperに、待機・通知・復帰確認を持たせる

環境外のtool実行側が使う処理をpluginへ収める。元のworkflowが再開点を渡し、処理は状態と実作業先を確かめて返す。
元作業の照合と続きを実行する責任はcallerに置く。待機処理から元の書込みやcommit・pushを再実行しない。
環境内のshellだけでなく、実行できる側に処理を準備することがこの案の要点になる。

###### 今回変更する全対象

rootはplugin repository。今回の採否で一体として変える範囲だけを示す。

```text
plugins/tumeda-dev/
├── docs/
│   ├── README.md                                  更新: 実行規範の群への入口
│   └── agent_execution_standards/
│       ├── blocked_commands.md                     維持: 実行許可による拒否
│       └── cloud_environment_recovery.md            新規: 待機・復帰確認の契約
├── scripts/cloud-environment/
│   ├── watch-cloud-environment.js                   新規: 環境外の監視recipe
│   └── probe-cloud-workspace.sh                     新規: 作業先・branch等と実読書きの確認
└── skills/tumeda-dev-plugin-context.md              更新: 配置の案内と検証command
scripts/verification/
├── test-cloud-environment-recovery.mjs              新規: 待機とprobeの回帰test
└── validate-plugin.mjs                              更新: 新規契約と入口のassertion
README.md                                           更新: 新testの実行command
```

新たなskill・agent・常駐daemonは作らない。contextの更新は配置とcommandの案内であり、動的な再開点をcontextへ保存する変更ではない。
元作業の旧recipe・probe・testは比較元として保ち、利用先repositoryにplugin本文を複製しない。
既存の各SKILL.mdからの準備・障害時の呼出し・再開への具体的な接続は、依存する論点7で扱う。原の006はその接続まで終わって初めて完了とする。

###### 新規の実行規範の構造と内容

`plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md`を、環境外の復帰確認と元作業への返却の契約として作成する。

```text
# クラウド環境の待機・復帰確認
├── ## 監視する条件と実行する場所を確かめる
│   └── transport障害と許可拒否を分け、選択した環境と使えるtoolを確かめる。
│       starting等で提供されるnative待機と明示指示を優先する。
├── ## 接続中に処理と再開点を準備する
│   └── recipe・probe本文・環境ID・作業先・branch・HEAD等の照合条件を実行側へ保持する。
│       未完の操作と正本の参照を渡す。session cacheと実データの外部保全を区別する。
├── ## 待機を通知し、実際の作業先を確認する
│   └── 現在の状態観測と実probeを組み合わせ、toolの応答待ち中にも待機を通知する。
│       nonceと一時fileの読書きで確認し、古い応答やrunning表示だけでは復帰にしない。
├── ## 結果を元作業へ返し、照合して再開する
│   └── readyは接続先が使えるという結果。元作業側が部分書込み・Git・必要なremoteを照合する。
│       曖昧な操作結果を失敗と決めつけず、完了済みの処理を重複させない。
└── ## 停止・監視不能・実行hostの終了を区別する
    └── 明示された停止・障害、監視の能力不足、接続先変更をそれぞれ返す。
        hostや会話の終了を越える監視は保証せず、続けられることと失ったことを伝える。
```

本文の固定する契約文は「監視処理は、元作業の書込み・commit・pushを再実行しない。」。
復旧時間や停止原因の推測、providerの設定変更・再起動方法、許可拒否の迂回は含めない。
保全できる場合は、既存の権限で実ファイルの退避やWIP commit・push等を行う。短いsummaryや同じ停止対象内のarchiveだけを外部保全と呼ばない。
合意した構造で実fileを作成後、その本文へdocument-reviewを通す。

###### helperへ渡すものと、返すもの

既存recipeの `watchCloudEnvironment(config, api)` を起点に、Codex Cloudのtool実行側で動くJavaScript recipeとして共有化する。
別hostでtoolが違えば、そのhostの提供手順へ戻す。未知のadapterを推測して動かさない。

| 境界 | 内容 |
| --- | --- |
| callerが接続中に保持する入力 | 選択中の環境ID、repository root、期待するbranchと準備時HEAD、probe本文、再開点と未完の操作。recipe本体も環境から再読込できなくなる前に実行側へ保持する |
| 実行能力 | status・exec・yieldしたexecのpoll、利用者へのnotify、実行側のcache。既存のtool discoveryを使い、欠けた能力で動くふりをしない |
| 待機 | 既存の既定値はpoll間隔15秒・継続通知45秒として残すが、実装の既定値でありprovider仕様とは呼ばない。通知はstatus/probeのawaitから独立して出す |
| probe | rootとGit repository、branch、HEAD、fresh nonce、一時fileの書込みと読返しを確認して掃除する。業務fileを書き換えない。cacheしたprobe本文から動き、停止先のprobe fileを読むことへ依存しない |
| `ready` | 現在の観測と同一接続先の実probeが成功。元作業の完了状態を意味しない。準備した再開点をcallerへそのまま返す |
| `needs_review` | 環境・branch・HEADの相違、nonce不一致、実書込み不可などを根拠付きで返す。元作業側が自力で照合できれば照合し、一律のユーザー承認要求にしない |
| `blocked` / `monitor_unavailable` | 現在の明示停止・障害と、必要toolや準備済みsourceの不足を区別して返す。未確認を正常へ丸めない |

HEADが変わった場合、直前のcommitが実は成功した可能性もあるため、失敗扱いでcommitを再実行しない。callerが実態を確認して照合条件を更新する。
長いtool応答を待っている時も通知するが、時間の経過だけで起動待ち全体を打ち切らない。提供されたnative待機の終了条件を優先する。
終了時は通知timerとprobeの一時fileを片付ける。切断で掃除自体ができなければ、その未確認を残す。

###### 既存の入口と検査の全差分

以下の差分は `proposals/006-recovery-entry.patch` に保存する。新規本文とhelper・testの作成は、上の構造・契約への合意後に行う。
この差分を本体へ適用したという意味ではない。

```diff
--- a/plugins/tumeda-dev/docs/README.md
+++ b/plugins/tumeda-dev/docs/README.md
@@ -2,7 +2,7 @@
 
 ## 6群への入口
 
-- **[agent_execution_standards/blocked_commands.md](./agent_execution_standards/blocked_commands.md)** — AI agent に作業を実行させる時に、AI agent と、それを動かす実行環境（host の実行許可の仕組み、sandbox、分類器等）の性質から起きる、AI agent に特有の詰まり方への対処の群。人も AI も従う開発・文書・思考の規範は、それぞれの群に置く。実行環境に command を止められた時の規範を持つ
+- **[agent_execution_standards/](./agent_execution_standards/)** — AI agent に作業を実行させる時に、AI agent と、それを動かす実行環境（host の実行許可の仕組み、sandbox、分類器等）の性質から起きる、AI agent に特有の詰まり方への対処の群。人も AI も従う開発・文書・思考の規範は、それぞれの群に置く。実行許可による command の拒否と、クラウド環境の接続障害時の待機・復帰確認を扱う
 - **[common_standard/function_migration_policy.md](./common_standard/function_migration_policy.md)** — 機能・仕様の移行（file分割、owner変更、skill間・plugin間移植等）で意味を全量保存するための共通規範
   - 群の範囲: 他の群（`development_standards/`、`documentation_standards/`、`think_standards/`）のどれか一つに収まらず、それら複数の群の作業（開発、文書、思考）に同じ形で効く規範だけを置く。
   - 置かないもの: どれか一つの群に収まる規範はその群へ、特定の skill や工程にだけ効く手順・契約はその skill の中へ置く。「複数の skill が使う」ことだけを理由にここへ置かない。使う場面が一つの群に収まるならその群へ、どの群にも収まらないなら、その主題の群を作るかを決める。
--- a/plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md
+++ b/plugins/tumeda-dev/skills/tumeda-dev-plugin-context.md
@@ -25,7 +25,7 @@
 | `plugins/tumeda-dev/docs/documentation_standards/` | docsの書き方・構造化 | skill本体やdocsを書く時、`document-review` の観点として読む |
 | `plugins/tumeda-dev/docs/development_standards/` | 開発にまつわる標準（命名、エンティティ設計、開発の進め方、基盤） | 名前を付ける・設計する・開発の進め方を決める時に、群のREADMEから辿る |
 | `plugins/tumeda-dev/docs/common_standard/function_migration_policy.md` | 機能・仕様の移行で意味を全量保存する、複数の群に効く規範 | file分割、owner変更、skill間・plugin間移植の時 |
-| `plugins/tumeda-dev/docs/agent_execution_standards/blocked_commands.md` | AI agentに特有の詰まり方への対処 | 実行環境にcommandを止められた時 |
+| `plugins/tumeda-dev/docs/agent_execution_standards/` | AI agentに特有の詰まり方への対処 | 実行許可でcommandを止められた時、クラウド環境への接続が失われた時 |
 | `plugins/tumeda-dev/skills/maintenance-plugin-context/maintenance_policies/migration.md` | 他repositoryとの移植・追随・逆輸入の規約 | 他repositoryから移植してpluginを育てる時に、`AGENTS.md` の指示で読む |
 | 各skill directoryの `SKILL.md` | そのskillの実行手順とownership | そのskillを起動した時 |
 | 各skill directoryの内部指示（`SKILL.md` から辿る `*.md`） | `SKILL.md` がそのfileへ割り当てた工程 | `SKILL.md` の実行経路がそのfileを読むよう指示した時 |
@@ -162,6 +162,8 @@
   - repository rootで実行する。成功時は `task-design handoff tests passed` を出力する。
 - `node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs`
   - repository rootで実行する。Node標準のtest runnerで、`facilitate-discussion` の読取helperを自己testする。
+- `node --test scripts/verification/test-cloud-environment-recovery.mjs`
+  - 環境外の監視・待機通知・復帰probeを、状態APIのmockと一時Git repositoryで検証する。実環境の停止は行わない。
 
 ### 全体 lint command
 
--- a/README.md
+++ b/README.md
@@ -14,7 +14,8 @@
 ## 変更時の検証と前提
 
 - このrepositoryは `node scripts/verification/validate-plugin.mjs`、`node scripts/verification/test-task-design-handoff.mjs`、
-  `node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` で検証する。
+  `node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs`、
+  `node --test scripts/verification/test-cloud-environment-recovery.mjs` で検証する。
   新scriptは `node --check` も実行する。
   assertion（`requireText` / `requireExists` / `requireFrontmatter` / `requireAbsent` / `forbidText` / `requireOrderedText` 等）でskillとdocsの内容を検査する。
   helper自己testはNode標準のtest runnerを使う。
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -986,9 +986,32 @@
 requireText(runtimeContract, "commandを実行しうる任意のskillが従う、実行環境に止められた時の規範は[`blocked_commands.md`](../../docs/agent_execution_standards/blocked_commands.md)が持つ。");
 requireText(callerContract, "それでも実行環境に止められた時の扱いは[`blocked_commands.md`](../../docs/agent_execution_standards/blocked_commands.md)に従う。");
 requireText(docPath("README.md"), "## 6群への入口");
-requireText(docPath("README.md"), "[agent_execution_standards/blocked_commands.md](./agent_execution_standards/blocked_commands.md)** — AI agent に作業を実行させる時に、AI agent と、それを動かす実行環境（host の実行許可の仕組み、sandbox、分類器等）の性質から起きる、AI agent に特有の詰まり方への対処の群。");
+requireText(docPath("README.md"), "[agent_execution_standards/](./agent_execution_standards/)** — AI agent に作業を実行させる時に、AI agent と、それを動かす実行環境（host の実行許可の仕組み、sandbox、分類器等）の性質から起きる、AI agent に特有の詰まり方への対処の群。");
 requireText(docPath("README.md"), "  - 判断の問い: 「この規範は、既存の群のどれか一つに収まるか。収まらないなら、開発・文書・思考のどの作業にも同じ形で効くか」");
 requireText(docPath("README.md"), "**[development_standards/](./development_standards/)** — 開発にまつわる標準（命名、エンティティ設計、開発の進め方、基盤）");
+
+// 復帰確認を元作業の再実行と分け、実行規範・処理・検証を対応させる。
+const cloudRecoveryStandard = docPath("agent_execution_standards/cloud_environment_recovery.md");
+for (const expected of [
+  "# クラウド環境の待機・復帰確認",
+  "## 監視する条件と実行する場所を確かめる",
+  "## 接続中に処理と再開点を準備する",
+  "## 待機を通知し、実際の作業先を確認する",
+  "## 結果を元作業へ返し、照合して再開する",
+  "## 停止・監視不能・実行hostの終了を区別する",
+  "監視処理は、元作業の書込み・commit・pushを再実行しない。",
+]) {
+  requireText(cloudRecoveryStandard, expected);
+}
+for (const path of [
+  `${pluginRoot}/scripts/cloud-environment/watch-cloud-environment.js`,
+  `${pluginRoot}/scripts/cloud-environment/probe-cloud-workspace.sh`,
+  "scripts/verification/test-cloud-environment-recovery.mjs",
+]) {
+  requireExists(path);
+}
+requireText("README.md", "node --test scripts/verification/test-cloud-environment-recovery.mjs");
+requireText(`${pluginRoot}/skills/tumeda-dev-plugin-context.md`, "`plugins/tumeda-dev/docs/agent_execution_standards/`");
 
 const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
 requireText(runtimeProfiles, "## 推論強度の基準");
```

###### 適用後に何を確認して、このブロックを確定するか

既存の九テストが確認していた状態遷移・現在性・環境の取り違え・branch・nonce・yieldしたprobe・実repositoryの読書きと未commit変更の保持を、共有処理でも確認する。
今回再現したstatus応答待ちとprobe応答待ちの継続通知、終了後のtimer停止、workspace上のprobe fileを読めないcacheだけの実行、HEAD変更、能力不足を追加する。
監視処理が元作業の書込みやcommit・pushを呼ばないことも、呼び出したcommandと副作用から確認する。
一時Git repositoryで実probeを動かし、既定検査・参照・script構文・本文reviewを行う。本物の環境を意図的に止める試験はしない。
合意後の実装でこの契約を満たせないことが分かれば、結果を隠さずこの論点へ戻す。
局所確認後、論点7で呼出しを接続する。共有helperだけの確認をもって、全workflowからの復帰が検証済みとはしない。

##### b. 待機・復帰確認を独立の環境回復skillとして提供する

同じ環境外の監視とprobeを、専用skillの責務としてまとめる。callerが再開点を渡し、skillは利用可能性だけを返すため、元作業の専門判断と再実行の責任はcallerへ残せる。
専用の起動名と入口を持てる利点がある。一方で、元workflowからの準備と障害時の呼出しは依然必要で、環境側のskill本文を切断後に読めない問題も別途準備が要る。
新しいskillを起動・引き渡す境界が増えるのに対し、今回は既に実行中のworkflowの接続障害を回復する処理であるため、aの共通の実行規範とhelperを推す。

thinkのエラー標準だけへ書く案とexhaustive-reviewだけへ足す案も検討した。前者は実行能力・状態・再開契約の置き場にならず、後者は他workflowを救わないため、今回の出口には選ばない。
提供元のruntime skillへ返す価値はあるが、こちらから変更・配布したことにはできず、それだけで今回のplugin側の不足を解消済みにはしない。

#### 検討記録（論点6・イテレーション0）

##### 原の要求と、今回確認する前提

利用者は、環境へ書けないことを報告するだけで終わらず、簡易な監視を用意し、待機中であることを伝え、復帰したら作業と議論を再開するよう指示した。
原の006には、切断と再接続timeout、状態APIのrunningと実shellのofflineが一致しない再発、実データの保全とcommit・push、既存の監視recipeと復帰probeが記録されている。
停止の原因・寿命・復旧時間・端末や回線の効果は未確認であり、具体的なprovider仕様へ推測で埋めない。
特に、停止した環境の内側だけのdaemonでは環境全体の停止を監視できず、会話や実行hostの終了を越える常駐も約束できない。
現在の同一環境は、このturnのstartingの通知の後、提供された待機toolがreadyを返し、repository・branchの読取と承認済みの005の変更・検査に成功している。
この成功を長い停止の再現試験や、全ての復帰条件の証明にはしない。

##### 調査: 監視recipeと今使える提供元のtoolを、実行hostと復帰確認から比べる

###### 問い・探索範囲・方法

原の006の監視用JavaScript・probe・テスト・使い方と、現在のCloud Environmentのruntime skillと変更・診断のreferenceを照合する。
提供元のstatus toolで現在の観測を確認するが、読み書きの実確認と分け、診断logや秘密の値は取得・保存しない。
pluginのruntime関連の入口・共通の障害対処・context準備の責務も調べ、今回のrepositoryで修正できるものと提供元が持つものを区別する。
既存recipeのadapterと状態名が今のtoolでも使えるか、sourceを環境から読めない間に実行できるか、環境の取り違えと未完の書込みの重複を防げるかを確認する。
比較に必要な事実とroot causeの推測を分け、本物の環境を意図的に止める変更、設定変更による再起動、外部providerへの送信は行わない。

###### 提供元と既存recipeで確認した現状

提供元の現行runtime skillを読み、現在の環境のstatus toolを確認した。選択中の同一環境で、desired_phaseとobserved_phaseはrunning、observations_currentはtrue、connectivityはconnected、failureはnullだった。
この観測は現在の正常な状態の証拠であり、切断の原因や長いofflineからの復旧保証ではない。診断log・秘密の値は取得していない。
現行の変更手順は、設定の変更と配布・他taskへの反映を区別し、draftの保存を実行・再起動と同一視していない。提供元の実装や配布を、このrepositoryの変更として扱わない。
startingの通知がある対象には、現在の実行指示が提供する待機toolを使い、時間だけで取消さない。この規則は補助recipeの独自timeoutへ置き換えない。

既存recipeとprobeの全体を読んだ。現在のstatus toolの命名と、environment_id、observed_phase、observations_current等の読取は、recipeのadapterと対応している。
recipeは状態の現在性、環境ID、branch、nonce付きprobeの実際の読み書きを確認し、書込みやcommitを再実行しない構成になっている。
一方、状態APIとprobeの呼出しをawaitしている間は、待機通知の判定へ到達しない。長い呼出し待ちでも通知を続けられるかは、今の正常応答と既存mockの試験だけでは確認できていない。
sourceとconfigだけのcache、環境側に残るprobeへの依存、同一sessionのcacheと実行hostを越える保全の違いも、共有化の際の条件として残る。

既存のagent_execution_standardsは、hostやsandboxに起因するagent固有の詰まり方を対象にしており、環境障害の実行・復帰は思考標準よりこちらの範囲に合う。
既存のblocked_commandsは実行許可による拒否の規範である。transport障害を許可拒否として扱うことも、許可拒否を一時障害として再試行することも避ける。
exhaustive-reviewには環境障害の切分けと再開、長い呼出しのdeadlineの指示があるが、全workflowの共通の監視機構にはなっていない。

##### 検証: 旧recipeの現行toolへの適合と、応答待ち中の通知を分けて確かめる

###### 主張・合格条件・方法

元作業の既存九テストを実行し、状態遷移と実probeの既存の保証が今も確認できるかを見る。
状態APIが短時間応答を保留するmockを別に作り、heartbeatの時間が過ぎた間に待機通知が実際に出るかを確かめる。再現成功は修正成功とは区別する。
現在の正常な環境では、既存recipeをエージェント側で実行し、今回のplugin作業先とbranchに対する一時fileの読み書きを確認する。
本物の環境は停止せず、アプリケーションの書込み・commit・pushはprobeから再実行しない。
これらの結果から、既存の持ち越せる能力と、共有化に必要な修正・入口の責務を分け、具体案にする。

###### 実行した結果と、共有化の修正点

元作業の既存九テストは全て成功した。起動中・transport失敗・古い観測・環境IDやbranchの変更・nonce不一致・yieldしたprobe・実際の一時repositoryでの読書きと未commit変更の保持を、既存の範囲で確認できた。
現在の正常な環境では、既存recipeを環境外のtool実行側で起動し、今回の作業先とbranchに対するprobeが一回で成功してreadyを返した。通常応答でのAPI adapterと実probeの適合は確認できた。
これは切断からの実際の復帰を再現した試験ではない。

別の[応答待ち中の通知の再現](../evidence/006-pending-status-notice.mjs)では、heartbeatを5msとして状態APIの応答を30ms保留した。
その間の通知は開始時の一件だけで、継続待機の通知は0件だった。状態APIを応答させるとreadyまで進んだ。
この再現の成功は、通知の欠けが確認できたという意味であり、修正後に待機通知が機能したという結果ではない。
既存の九テストの成功だけではこのケースは確認できていなかった。

共有化では、既存の状態判定と実probeの能力を保ち、呼出し待ち中にも独立して待機通知を出すことを修正点にする。
環境からsourceを読めない時も動かせるよう、recipeだけでなく必要なprobe本文と作業先の確認条件も、接続中に実行側へ準備する。
環境ID・作業先・branchに加え、準備時のHEAD等の照合に使う根拠を保持し、変わっていれば元作業側が照合してから再開する。
監視処理はアプリケーションの未完の書込み・commit・pushを実行せず、使えることと、再実行してよいことを分ける。

###### 回復の処理と、workflowへの入口を二つの判断に分ける

006は共有処理があるだけでも、入口に「待つ」と書くだけでも完了しない。
共通の待機・通知・実probeを一つの責務として成立させ、その契約を使って各workflowが接続中の準備と障害時の呼出し・元作業の再開を行う必要がある。
一方、回復の機械的な処理の採否と、既存のworkflowのどの位置へ接続するかは独立の判断である。006の根拠のない全skill一律の手順を先に決めない。
論点6は前者、論点7は論点6へ依存する入口と再開の接続として分け、原の006の受領は両方が済むまで完了にしない。
現在の論点6のtitleを、その一つの採否に合わせて具体化する。原の006の範囲は縮めない。

##### 判断: 環境外の待機と復帰確認を、エージェント実行規範と共通処理にするか

###### 必要条件と、今回の変更の境界

採用する処理は、状態を現在の観測として扱うこと、実際の作業先と読み書きを確かめること、長い呼出し待ちでも通知すること、元の未完処理を勝手に再実行しないことを満たす必要がある。
接続中にsourceとprobeと照合条件を準備し、同一sessionのcacheと実データの保全を別に扱う。
提供元の待機toolと明示指示を優先し、環境内だけのdaemonで環境全体の停止を監視したことや、実行hostを越える常駐を約束しない。
配置はthinkのエラーの標準、特定のレビューskillだけへの追加、agent_execution_standardsの共通の処理を比較する。
今回は共通の回復の処理と実行契約を決め、既存の各SKILL.mdへの入口・再開の接続は論点7で具体化する。外部の提供元の実装や配布を変更したとは扱わない。

###### 原の要求と、今回の実行hostの変化

元の006に対応する利用者の原文:

> じゃああなたの方で状態を監視する仕組みを簡易的に作って、それで待機してるから待ってくれとか言ってくれよ。書き込めない（以上）じゃねぇよ。これもescalate案件。AIエージェントが提供しているクラウド環境では、xxの条件かタイミング（わからないからあなた埋めて）で環境がunavailbleになるから、その場合path/to/dir/hoge.shで状態監視し、ユーザにはその旨を伝え、アクティブになったら、作業や議論を再開する、って。

今回の提案準備中にも、tool実行側から「exec runtime was replaced」「Stored values and running cells were lost」の通知があった。
対象の一時fileが未作成であることとdiscussionの保存状態を新しい呼出しで確認し、その未実施部分から続けた。環境のshellと作業fileはその後も使えた。
この事象は元の長い環境停止と同じ原因とは判断できないが、実行側のcacheもhostの置換を越える保全ではないことを具体的に示す。
監視の常駐を約束せず、cacheが失われて再取得もできない時は監視不能として伝える境界を、提案の停止条件に含めた。

###### 比較した結果と引き受ける代償

実行中のworkflowが外部環境の利用可能性を取り戻す共通処理として、agent_execution_standardsとpackaged helperを推す。
専用skillでも同じ境界は守れるが、呼出しの準備は消えず、切断中に読めないsourceを先に保持する必要も同じである。新しいskillの起動境界を増やす利益より、既存workflow内で実行するhelperの方が今回の責務に合うと判断した。
代償は、Codex Cloud向けadapterとpackaged scriptの保守が増えること。実行hostとtoolを明示し、他hostの未対応を隠さず、providerの明示待機を優先して変更を追随させる。
監視だけを切り出して完了とせず、接続中の準備・障害時呼出し・復帰後照合を論点7へ渡し、原の006の未完に数える。
helperの契約と新規文書のoutlineは提示できるが、まだ新規本体を作成しておらず、修正後の回帰test・本文reviewは未実施である。

###### 提示前の記録と差分の確認

入口・context・root README・validatorの四fileのpatchは、現在の正本に対する適用確認と、一時コピーへの実適用に成功した。変更後validatorの構文検査も成功した。
discussionへ埋めた差分と保存patchは一致し、論点1〜5の確定履歴は変更していない。discussion helperは七論点・問題0であり、二文書14ローカルlinkの問題も0。外部二linkは取得していない。
fence外の空白と再現scriptの構文を確認した。006による本体・script・root READMEの変更はなく、新規実行規範と共有helper・回帰testも未作成である。
この確認は提案を判断できる記録の確認であり、未作成の006の修正版が動いたという試験結果ではない。

#### 提案0へのフィードバック（論点6）

**結果:** aを採用する。現時点のscriptはCodexのクラウド環境向けであり、Claudeでも方針は共通だがscriptは変わり得るという対応範囲を併記する。

> ok。一旦今の所codexのクラウド環境に特化したスクリプトであることは併記しておいて。claudeでも方針は変わらないけどスクリプトは変わるかもだから

既存提案にあったCodex Cloud向けadapterの境界を、利用者が明示的に補足した。方針をCodex限定にはせず、現在の実装をClaudeでもそのまま実行できると保証しない。
文書冒頭・script冒頭・対応するvalidatorへこの区別を反映する。新しいClaude向けadapterの作成や、論点7の未提示の接続への承認には広げない。

### 決定（論点6）

提案0・aの共通の実行規範とhelperを採用する。新規文書は合意した五つの見出しで作成・reviewし、環境外の監視recipe・実probe・回帰testをpluginへ収める。
接続中にrecipeとprobe本文、環境ID・作業先・branch・HEAD等の照合条件と再開点を準備する。現在の状態観測とnonce付き実読書きを組み合わせ、tool応答待ち中も待機を通知する。
監視は利用可能性の確認までを担い、元作業の書込み・commit・pushを再実行しない。元作業側が実ファイルとGit等を照合して再開する。
現時点のscriptはCodexのクラウド環境に特化する。Claudeでも待機・通知・実確認・照合して再開する方針は共通だが、scriptとadapterは実行環境やtoolに応じて変わり得る。
提供元のnative待機と明示指示を優先し、停止原因や復帰時間、hostを越える常駐は推測・保証しない。
入口・context・root README・validatorは保存したpatchを適用し、利用者が指示した対応範囲のassertionを補う。新規skill・agent・provider設定変更は作らない。
局所の動作検証と本文review後、論点7で既存workflowへの準備・呼出し・再開の接続を具体化する。006全体はその接続の確認まで未完とする。

### 適用結果（論点6）

2026-11-30、採用した五つの見出しで実行規範を作成・reviewし、新しい監視recipe・probe・回帰testと入口・検査を作業branchへ反映した。
現時点のscriptがCodexのクラウド環境向けであり、Claudeでも方針は共通だがscriptやadapterは変わり得ることを、本文と両script冒頭へ明記した。対応するvalidatorも追加した。
status・exec・pollの応答保留中にも継続の通知を出し、同じtoolを重ねて起動しないこと、終了後のtimer掃除、cacheしたprobe本文からの実行、branch・HEAD等の相違を照合へ戻すことを確認した。
新回帰testは20成功・0失敗。既定三検査、JavaScriptとshellの構文、参照・空白の検査も成功した。discussion helper自己testは27成功・0失敗・指定fixtureを要する1skip。
現在の正常なCodex Cloudでも新recipeと実probeが一回でreadyを返した。本物の環境停止や長い障害、Claudeの実行環境での動作を再現した結果ではない。
意味の対応と境界を照合し、同じoriginのdoc-enricherは新本文・code・testで今回の手間を解消できるため追加提案なし。詳細は[006の共通処理の確認](../validation-006.md)。
001〜005を保ち、各SKILL.mdや外部provider設定、利用先の旧実装には未合意の変更を混ぜていない。作業branchへの適用・局所確認までで、未配布。
006全体の完了には、次の論点7で各workflowの準備・呼出し・照合して再開する位置を接続・確認する必要がある。

## 論点7: 接続中の準備・障害時の呼出し・元作業の再開を、既存workflowのどこへ接続するか

**ステータス:** 決定

**種別:** レビュー指摘

**重さ:** 一つずつ考える（波及: 中。実行環境を利用する既存workflowの入口と再開が変わる。確かめる手間: 中。各ownerの実際の呼出しと戻り先を確かめる。他は小）

**依存先:** 論点6（決定・共通処理の適用と局所確認が完了。採用した入力・結果を使って、既存workflowの入口と再開の位置を具体化する）。論点8（決定・適用・確認済み。汎用思考標準から具体のオペレーションを起動しない責務境界を使う）

原の006の要求は、監視処理の存在だけでなく、使えなくなったら実際に待機・通知し、復帰したら元作業へ戻ることまでを含む。
論点6の契約に従い、接続中のcache準備、エラーの切分け、提供元の待機の優先、監視の呼出し、保存済み・未実行・結果不明を照合して戻る既存のownerを対象にする。
立上げ時は論点6が未決だったため、各SKILL.mdの修正文面を作らず依存先を待った。共通処理の確認が終わり、ここから既存の入口と再開を調査する。006の受領は本論点の適用・確認まで未完とする。

### イテレーション0（論点7）: 既存workflowの準備と保存境界へ共通の復帰確認を接続する

#### 提案0（論点7）

元の006「環境障害時に待機し、復帰したら元作業を再開する」の残りを、各skillの入口と既存の保存・再開の手順へ接続するか。
監視scriptがあっても、障害前にsourceや照合条件を準備していなければ使えず、復帰後に元の処理をやり直せば二重保存・二重commitが起きる。

##### a. （推奨）各skillには薄い条件付きの入口を置き、準備・待機・照合は共通規範で扱う

現在配布する18のSKILL.mdへ、同じ二文の入口を加える。
同じ担当・元作業で準備済みなら使い回し、呼出しごとに監視や作業IDを増やさない。環境外のtoolを持たない子処理は呼出し元へ返す。
実行するのは論点6で作った共通scriptであり、現在のCodex Cloud向けという範囲は保つ。

入口の文面は次の通り。各skillの監視実装や、別の全体管理agentを作る変更ではない。

```markdown
## クラウド環境を使う場合

クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
```

###### いつ何をするようになるか

```text
クラウドで作業file・commandを扱う担当
  接続中、元作業の変更前
    → 現在の環境・実作業先・branch・HEADと、recipe・probe本文を保持
    → 操作前に再開点を合わせる。同じ作業の準備済みのものは再利用
  接続障害
    → 未完か結果不明かを保持し、待機する旨を伝える
    → 提供元の待機を優先し、準備した監視で実確認まで待つ
  利用可能性を確認
    → 同じ担当が、元workflowの保存・実行の境界へ戻る
    → 実ファイル・Git・既存resultを照合し、未完部分だけを続ける
```

例えばdiscussionの追記が実際には保存され、応答だけを失った場合、同じfile・論点・iterationへ戻る。
保存前のsnapshotと保存候補、実本文とtool結果を照合し、保存済みなら同じ提案を追記しない。照合が合わなければ元の不整合・停止手順へ戻す。
名前だけを返す処理には、このためのGit取得を追加しない。対応するscriptが無いhostでも正常な作業を一律に停止させない。

###### 共通側で保持する境界

共通の実行規範へ、次を具体的に書く。

- 準備をする担当と時点、同じ準備の使い回し、別agentへcacheが自動継承されるとは扱わないこと。
- `preparedKey`と`config.stateKey`を元作業・担当へ結び、他作業のcheckpointを上書きしないこと。
- 復帰時は現在のHEADや環境IDで先に準備を上書きせず、障害前の条件と元の操作結果を照合すること。
- 復帰結果の受け手を、議論・設計・tasklist/child・roadmap・review・準備・計画/公開の既存の担当と手順へ結ぶこと。

読取専用のskillに新しい実行権限を足さず、DoD・checkbox・議論のwriterも変えない。
task-designのownerが別又は不明なら既存handoff gateを保ち、canonical本文や判断内容をcheckpoint経由で先読みさせない。
元workflowの「読めない・書けない場合」の停止を、接続の確認より先に確定しない一方、実際の入力不足・不整合・許可拒否はそのまま残す。

exhaustive-reviewの受付deadlineはレビュー対象への取得・書込み・test等に維持し、環境全体の起動・復帰待ちと分ける。
提供元の明示待機を60秒で取り消したり、yieldした待機のたびに元の書込みやtestを起動し直したりしない。

###### 変更する全対象と、変えない範囲

新しいfileを本体へ作らず、次の20既存fileを一つの接続の変更として扱う。

```text
plugins/tumeda-dev/
├── docs/agent_execution_standards/cloud_environment_recovery.md
│   └── 準備する担当・再利用・key・障害時の入口・既存手順への返却を追加
└── skills/*/SKILL.md（以下の18入口）
    ├── advance-roadmap
    ├── doc-enricher
    ├── document-review
    ├── escalate-plugin-skill-fix
    ├── exhaustive-review       共通入口に加え、受付deadlineと環境待機の区別
    ├── facilitate-discussion
    ├── maintenance-plugin-context
    ├── name-work-directory
    ├── plan-commits
    ├── prepare-design-record
    ├── share-work-in-progress
    ├── skill-update-review
    ├── task-design
    ├── tasklist-executor
    ├── test-runner
    ├── think-through
    ├── unattended-execution
    └── visual-inspector
scripts/verification/validate-plugin.mjs
    └── 全ての配布入口からの参照と、共通契約の欠落を検出
```

frontmatter・モデル宣言・主目的と、既存の保存・合意・公開の権限は保持する。
各skillの内部指示、論点6の監視scriptとprobe、hook、repository固有contextのschema、provider設定は変更しない。
think-throughやmaintenance-plugin-contextへ監視の判断や動的なstate管理を持たせる変更でもない。
元の007・008・010は今回の接続の変更とは別に残す。

###### 全差分

[保存patch](../proposals/007-connect-recovery-to-skill-entries.patch)と同じ全差分を示す。
外側の四backtickは、本文のcode fenceを含むdiffを壊さずに保存するために使う。

````diff
--- a/plugins/tumeda-dev/skills/advance-roadmap/SKILL.md
+++ b/plugins/tumeda-dev/skills/advance-roadmap/SKILL.md
@@ -5,6 +5,11 @@
 ---
 
 # Roadmapを進める
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/doc-enricher/SKILL.md
+++ b/plugins/tumeda-dev/skills/doc-enricher/SKILL.md
@@ -5,6 +5,11 @@
 ---
 
 # skill: doc-enricher（次の作業者が同じ手間を払わずに済むようにする）
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/document-review/SKILL.md
+++ b/plugins/tumeda-dev/skills/document-review/SKILL.md
@@ -9,6 +9,11 @@
 ---
 
 # ドキュメントレビュー（md 作成・更新のゲート）
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md
+++ b/plugins/tumeda-dev/skills/escalate-plugin-skill-fix/SKILL.md
@@ -4,6 +4,11 @@
 ---
 
 # Escalate plugin skill fix
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/exhaustive-review/SKILL.md
+++ b/plugins/tumeda-dev/skills/exhaustive-review/SKILL.md
@@ -7,6 +7,11 @@
 ---
 
 # 高知能モデルによる徹底レビュー
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 目的とモデル
 
@@ -150,14 +155,16 @@
 
 ## 実行中の障害と返却
 
-外部取得・権限要求・書込み・テストの受付は、呼出し全体に60秒以下のdeadlineを設ける。
+レビューの外部取得・権限要求・書込み・テストの受付は、呼出し全体に60秒以下のdeadlineを設ける。
 commandのtimeoutだけでは実行前の承認待ちを制限できないため、呼出し側にもdeadlineを置く。
 テスト等の長時間処理はsession IDを受け取って非同期監視し、1回の待ちを60秒以内にする。
 タイムアウトは取消成功を意味しない。書込み・branch作成等は完了した可能性を照合してから再試行する。
-一時障害なら回数を限って再試行し、同一の権限拒否・設定不足なら原因を直すか正規の別手段へ切り替える。
+レビュー対象への一時的な呼出し障害は回数を限って再試行し、同一の権限拒否・設定不足なら原因を直すか正規の別手段へ切り替える。
 待ちの原因、期限到達、次の対処を利用者へ報告し、5分間無言で待ち続けない。
+クラウド環境自体の起動・復帰待ちは、冒頭の実行規範へ接続し、レビューの受付deadlineと分ける。
+提供元の明示された待機を60秒で打ち切らず、実行側の応答や継続通知を確認しながら待つ。yieldしたcellは同じcellを待ち、書込み・テストを重ねて起動しない。
 環境障害では原因を切り分け、利用可能な正規の別手段を確認する。権限拒否を迂回しない。
-同じ失敗する呼出しを無制限に繰り返さず、権限が必要な部分と独立に完了できる部分を区別する。
+レビュー対象への同じ失敗する呼出しを無制限に繰り返さず、権限が必要な部分と独立に完了できる部分を区別する。
 未完了を完了と称さず、必要な環境・入力が復旧したら既存成果物から続ける。
 状況質問は継続中の作業を中止する指示と解釈しない。
 
--- a/plugins/tumeda-dev/skills/facilitate-discussion/SKILL.md
+++ b/plugins/tumeda-dev/skills/facilitate-discussion/SKILL.md
@@ -4,6 +4,11 @@
 ---
 
 # Facilitate Discussion
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md
+++ b/plugins/tumeda-dev/skills/maintenance-plugin-context/SKILL.md
@@ -4,6 +4,11 @@
 ---
 
 # Plugin context maintenance
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/name-work-directory/SKILL.md
+++ b/plugins/tumeda-dev/skills/name-work-directory/SKILL.md
@@ -4,6 +4,11 @@
 ---
 
 # 作業ディレクトリの命名
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/plan-commits/SKILL.md
+++ b/plugins/tumeda-dev/skills/plan-commits/SKILL.md
@@ -7,6 +7,11 @@
 ---
 
 # コミット計画
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 目的
 
--- a/plugins/tumeda-dev/skills/prepare-design-record/SKILL.md
+++ b/plugins/tumeda-dev/skills/prepare-design-record/SKILL.md
@@ -5,6 +5,11 @@
 ---
 
 # 設計の記録を用意する
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/share-work-in-progress/SKILL.md
+++ b/plugins/tumeda-dev/skills/share-work-in-progress/SKILL.md
@@ -4,6 +4,11 @@
 ---
 
 # 作業中branchの共有
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/skill-update-review/SKILL.md
+++ b/plugins/tumeda-dev/skills/skill-update-review/SKILL.md
@@ -6,6 +6,11 @@
 ---
 
 # Skillの切り出し候補review
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/task-design/SKILL.md
+++ b/plugins/tumeda-dev/skills/task-design/SKILL.md
@@ -20,6 +20,11 @@
 ---
 
 # task-design スキル
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/tasklist-executor/SKILL.md
+++ b/plugins/tumeda-dev/skills/tasklist-executor/SKILL.md
@@ -15,6 +15,11 @@
 ---
 
 # 役割
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/test-runner/SKILL.md
+++ b/plugins/tumeda-dev/skills/test-runner/SKILL.md
@@ -9,6 +9,11 @@
 
 あなたはテスト実行とエラー分析の専門家です。
 
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/think-through/SKILL.md
+++ b/plugins/tumeda-dev/skills/think-through/SKILL.md
@@ -13,6 +13,11 @@
 ---
 
 # think-through スキル
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/unattended-execution/SKILL.md
+++ b/plugins/tumeda-dev/skills/unattended-execution/SKILL.md
@@ -4,6 +4,11 @@
 ---
 
 # unattended-execution
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/skills/visual-inspector/SKILL.md
+++ b/plugins/tumeda-dev/skills/visual-inspector/SKILL.md
@@ -11,6 +11,11 @@
 ---
 
 # 役割
+
+## クラウド環境を使う場合
+
+クラウド環境の作業file・commandを扱う時は、[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)の「準備をする担当とタイミング」に従う。
+接続障害では同規範の確認を挟んでから、元の保存・停止・再開手順へ戻る。元の担当とtoolの権限は変えない。
 
 ## 作業限定の暫定指示を取得する
 
--- a/plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md
+++ b/plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md
@@ -24,8 +24,34 @@
 
 ## 接続中に処理と再開点を準備する
 
+### 準備をする担当とタイミング
+
+クラウド環境の作業file・commandを使い始める担当が、接続中にこの規範を読み、使える提供元の待機・監視手段と作業先を確認する。
+規範やskill本文自体をまだ読めない最初の接続は、提供元の手順で待つ。作業先の確定に必要な最初の読取を妨げず、未確定の作業先を推測して監視を準備しない。
+使える手段があれば、元作業への最初の変更より前に、下記のsource・probe・照合条件と再開点を実行側へ保持する。
+
+同じ担当・元作業・作業先で準備済みなら、その準備を再利用する。skillを呼ぶたび・毎返信・fileを読むたびに、状態APIやGitを再照会する工程にはしない。
+ただし操作前に、再開点を今回の操作へ合わせる。正常にcommit等が終わり、その結果を確認できた時はbranch・HEADも更新する。
+接続障害からの復帰時は、新しいHEADや環境IDで準備を上書きする前に、障害前の照合条件と元操作の結果を確認する。先に現在値へ更新すると、成功済みcommitや別環境への移動を見分けられない。
+実行hostや実際に使うpluginの取得元が変わった場合も、cacheを継承したと思い込まず、残っている準備と元作業の正本を照合する。
+
+呼出し元と同じ実行側で動く補助skillは、呼出し元の準備を使い、新たな監視や作業IDを作らない。
+別agentや別実行側へはcacheが自動継承されると見なさない。環境外のtoolを使える担当が準備・監視を行い、使えない担当は接続障害と未完の位置を呼出し元へ返す。
+読取専用のskillにprobeの実行や業務fileの変更を許したり、呼出し元へtasklistや議論のwriterを移したりしない。
+
+作業fileやcommandを使わず、受け取った内容だけから名前・判断を返す処理は、この準備のためだけにGit情報を取得しない。
+例えばname-work-directoryのbasenameの入力へbranchを足さず、Git repositoryを前提にしない責務を保つ。
+対応する監視tool・scriptが無いhostでも、正常な作業を一律に停止しない。提供元の手順を使い、障害が起きて監視できない時に、その能力不足を伝える。
+現時点の実装のCodex Cloud向けという範囲は、方針までCodex限定にするものではない。
+
+### 接続中に確かめて保持する内容
+
 使う処理は[監視recipe](../../scripts/cloud-environment/watch-cloud-environment.js)と[実probe](../../scripts/cloud-environment/probe-cloud-workspace.sh)。
 両方の本文を、作業先の読み書きができる間に実行側へ保持する。
+読み込むpathの起点は実際に使うpluginの直下であり、利用先repositoryのrootではない。
+環境IDは提供元の現在の選択から、root・branch・HEADは元作業の実体から得る。
+Gitを使う担当は `git -C <作業先> rev-parse --show-toplevel`、`branch --show-current`、`rev-parse --verify HEAD` で照合し、規定された入力を埋める。
+`<作業先>`はshell引数として安全に引用し、名前や過去のsessionから推測した値を渡さない。
 sourceのpathだけを保存すると、そのfileを読めない障害時に監視を始められない。probeも本文を保持し、停止対象にあるprobe fileの読取へ依存しない。
 
 監視recipeへ渡す `config` は次の通り。各workflowが、接続中の実際の作業先から得た値を使う。
@@ -43,11 +69,14 @@
 
 `intervalMs`は0以上、`heartbeatMs`は正の有限値。試験用の短い間隔を通常運用へ持ち込まない。
 `checkpoint`に秘密の値や不要な生logを含めず、再開に必要な事実と参照を保持する。
-recipeの本文を `watchSource`、上の入力を `config` として、例えば同一のtool実行側で次のように保持する。
+recipeの本文を `watchSource`、上の入力を `config` として、同一のtool実行側へ保持する。
+`preparedKey`は呼出し元が持つ元作業のexactなpathやrequest IDと作業先から選び、別の作業・担当と区別する。
+同じ作業では同じkeyを使い、現在の環境IDが変わったことを隠す新しいkeyを復帰時に作らない。
+`config.stateKey`もその準備の監視用に分ける。checkpointは元の担当が保持し、他の作業のもので上書きしない。
 これらの変数には、接続中に読んだ本文と実際に確認した値を用意してから渡す。
 
 ```javascript
-store('cloud-environment-watch/prepared', { watchSource, config });
+store(preparedKey, { watchSource, config });
 ```
 
 これは同一実行側のcacheであり、実行hostやsessionの終了を越えるバックアップではない。
@@ -57,11 +86,16 @@
 
 ## 待機を通知し、実際の作業先を確認する
 
+クラウド接続障害が疑われた時は、個別skillの「読めない・書けない場合」の停止を確定する前に、この復帰確認を挟む。
+論点の不整合、入力不足、実行許可の拒否まで環境障害として待ち直さない。
+待機を始める担当は、戻る元作業、現在の操作と結果不明の有無、使う待機手段を利用者へ伝える。
 提供元の待機指示を確認した上で、準備したrecipeを同じ実行側から呼ぶ。
+準備を失った場合は、読める正本と提供元の手順から再開点を照合する。元の操作が未実行だったと推測してやり直さない。
+下の呼出しでは、準備時と同じ `preparedKey` を呼出し元から与える。
 次はCodexの `functions.exec` 向けの呼出し例であり、shellから実行するcommandではない。
 
 ```javascript
-const prepared = load('cloud-environment-watch/prepared');
+const prepared = load(preparedKey);
 if (!prepared || typeof prepared.watchSource !== 'string' || !prepared.watchSource.trim()) {
   notify('監視用の準備が失われた。現時点では監視できない。');
   text({ state: 'monitor_unavailable', reason: 'prepared_source_missing' });
@@ -106,7 +140,23 @@
 `checkpoint`は返却用の参照であり、監視のstateを作業の完了flagに置き換えない。
 probeの結果が失われた場合は `cleanupUnconfirmed` を結果へ残す。後のprobeが成功しても、前の一時fileまで掃除できたことの証明にはならない。
 元作業へ戻る担当が必要に応じて残った一時fileを確認する。
-各workflowの準備位置と、結果を照合して実行へ戻る場所は、そのworkflowの手順が定める。
+復帰後は、元の担当が中断した保存・実行の境界へ戻り、そのworkflowの照合をやり直す。
+監視結果の保存場所を、task・議論・reviewの状態の正本へ昇格させない。
+元workflowの読取gateも保つ。task-designのownershipの連続性が不明なら、既存のhandoff gateに従い、独立再構成前にcanonical本文を先読みしない。
+読取gateを通る前は、再開点も実行位置・未完操作の参照だけを渡す。design・discussionの本文や判断内容を含むcacheを別の担当へ渡して、読取制限を迂回しない。
+
+| 元の担当と中断した場面 | 照合してから戻る手順 |
+| --- | --- |
+| facilitate-discussionの読取・保存・提示 | 同じfile・論点・iterationを保ち、保存前のsnapshotと実本文・tool結果を照合する。保存済みなら追記を重ねず、read-discussion.mdとiteration.mdの中断復帰へ戻る |
+| task-designの設計・検証・反映 | 同じ実行を続ける場合は同じworking directoryと現在の判断へ戻り、designとdiscussionの保存済み範囲を確かめる。別実行又は連続性不明なら既存handoff gateへ返す |
+| tasklist-executorとtest-runner・visual-inspector | 同じtaskとrequest ID・attemptのartifactを読む。既存resultを消費し、結果不明のchildを二重起動しない。tasklist・DoDはexecutorだけが確定する |
+| advance-roadmapのphase更新・子処理 | 元のphaseと子のfile identity・既存resultを、元の参照範囲で確認する。readyだけでphaseを完了にせず、既存の子結果の照合とcaller-contractの停止後の読み直しへ戻る |
+| exhaustive-reviewの走査・指摘保存・修正 | 同じscope・snapshot・指摘IDとapplicationを照合し、保存済み指摘やcommitを重ねない。受付のdeadlineと環境の復帰待ちを分ける |
+| prepare-design-recordのbranch・directory作成 | 元のbasenameと実在するbranch・directoryを照合する。結果不明を新規作業とせず、suffix追加・強制切替・新しい記録で回避しない |
+| plan-commits・share-work-in-progress等の確認・公開 | 読取や計画だけの権限を保つ。commit・push・PRが結果不明ならlocal/remoteの実態を照合し、再作成・force pushへ倒さない |
+
+表は元workflowを置き換える新しい手順やstateではなく、復帰結果の受け手を特定する案内である。
+他のskillも、そのskillが元から持つ保存先と権限、停止・再開の手順へ返す。新しい不足や不整合が残れば、元の担当がその範囲を未完として扱う。
 
 ## 停止・監視不能・実行hostの終了を区別する
 
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -1,4 +1,4 @@
-import { existsSync, readFileSync } from "node:fs";
+import { existsSync, readFileSync, readdirSync } from "node:fs";
 import { resolve } from "node:path";
 
 const root = resolve(import.meta.dirname, "../..");
@@ -1022,6 +1022,27 @@
   requireText(path, "変わり得る");
 }
 requireText(`${pluginRoot}/skills/tumeda-dev-plugin-context.md`, "`plugins/tumeda-dev/docs/agent_execution_standards/`");
+
+// 各skillの単独起動でも共通の復帰確認へ届く。新しい入口の追加漏れも検出する。
+for (const entry of readdirSync(resolve(root, `${pluginRoot}/skills`), { withFileTypes: true })) {
+  if (!entry.isDirectory()) continue;
+  const path = skillPath(`${entry.name}/SKILL.md`);
+  if (!existsSync(resolve(root, path))) continue;
+  requireText(path, "## クラウド環境を使う場合");
+  requireText(path, "[待機・復帰確認](../../docs/agent_execution_standards/cloud_environment_recovery.md)");
+  requireText(path, "元の担当とtoolの権限は変えない。");
+}
+for (const expected of [
+  "### 準備をする担当とタイミング",
+  "### 接続中に確かめて保持する内容",
+  "同じ担当・元作業・作業先で準備済みなら、その準備を再利用する。",
+  "接続障害からの復帰時は、新しいHEADや環境IDで準備を上書きする前に、障害前の照合条件と元操作の結果を確認する。",
+  "読取専用のskillにprobeの実行や業務fileの変更を許したり、呼出し元へtasklistや議論のwriterを移したりしない。",
+  "const prepared = load(preparedKey);",
+]) {
+  requireText(cloudRecoveryStandard, expected);
+}
+requireText(skillPath("exhaustive-review/SKILL.md"), "レビューの受付deadlineと分ける。");
 
 const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
 requireText(runtimeProfiles, "## 推論強度の基準");
````

###### このブロックを完了にする確認

合意後、skill-creatorの方針で採用した差分だけを正本へ適用し、編集後のskill-update-reviewとdocument-reviewを通す。
全入口から同じ規範へ辿れ、frontmatter・既存役割・writerを保持することを確認する。
保存の応答喪失を模擬した小さい議論保存と、childのresultが既にあるcase等で、準備→待機通知→復帰確認→正本照合→同じ手順への再開を実行し、重複追記・二重起動・偽の完了が起きないことを確かめる。
書類の存在や参照の文字列だけで、この実行確認の代わりにはしない。再現・机上照合・実測、確認した入口の範囲を分けて記録する。
その後、既定検査・参照と構文を確認し、006全体の受領を完了へ更新する。実環境を意図的に停止する試験やClaude向けscriptの保証は含めない。

##### b. 接続を主要workflowだけに限定する

task-design・facilitate-discussion・tasklist-executor・exhaustive-reviewの入口だけへ結ぶ。
変更する入口を減らせる一方、単独で呼ばれる準備・共有・文書review等では準備の入口が届かず、006を全体として完了にはできない。
これらの未対応を残す範囲縮小としてなら選べるが、元の要求を満たす案としてはaを推す。

#### 検討記録（論点7・イテレーション0）

##### 次に確かめる対象と方法

共通の処理だけで自動的に読まれるとは扱わず、実際に環境のfileを使うworkflowの起動・tool実行・保存失敗・中断復帰の入口と、その担当を調べる。
既存の再開点とsingle writerを保ち、各workflowへ監視の内部処理を複製せず、接続中の準備と失敗時の呼出し、返った後の照合を必要な位置へ結ぶ。
現行SKILL.md・内部指示の該当経路を読んで、修正する全対象と残す境界、判断が変わるcaseを特定してから提案する。今は本体への接続の変更・検証は未実施である。

##### 調査: 単独起動と子処理の両方で、障害前の準備へ到達できる入口を探す

###### 調べた範囲とfinding

task-design・facilitate-discussion・tasklist-executor・exhaustive-reviewの入口、保存・停止・再開の手順と、executorのcaller/child共通契約、test-runner・visual-inspector・advance-roadmapの参照を照合した。
facilitate-discussionはsnapshot・compareを使う単一writerで、保存後の応答喪失を新しい未実施として追記しない。tasklist-executorはtasklistとchild request/resultを正本とし、parentは物理起動、executorがDoDとcheckboxを持つ。
exhaustive-reviewは受付のdeadlineと結果不明の照合を持つが、60秒の呼出しdeadlineと起動待ち全体を区別する接続が必要になる。
共通のchild契約を読むのはexecutor・test-runner・visual-inspectorであり、そこだけへの追記では単独の議論・reviewや準備・共有のfile操作には届かない。

pluginのskills直下からSKILL.mdを列挙し、18入口を確認した。これは規則の数の仮定ではなく、現在配布する実入口の集合である。
Claude用のSessionStart/UserPromptSubmit hookはthink-throughの要約で、skillを起動したものではないと明記されている。Codex manifestはskillsのpathを宣言し、両host共通の障害前準備を自動実行する入口はこの調査範囲で確認できなかった。
thinkのhookへ監視の実行を押し込む案と、maintenance-plugin-contextを動的な監視の管理役へ変える案は、既存の責務に合わないため選ばない。
maintenance-plugin-contextのinstanceは安定したrepository factを選択して返し、動的なcheckpointやskill手順を持たない。今回の元作業directoryのtemporary-overridesは列挙先自体が無く、有効な暫定指示なしを確認した。

入口を18箇所へ同じ形で結ぶ場合でも、監視の内部処理を複写するのではない。共通の実行規範に準備・使い回し・戻り方を置き、各入口には読む条件と参照だけを置く案を検討する。
子処理は実際に環境外のtoolを使える担当へ返せる必要がある。読取専用のskillへ新しい書込み権限を足すことや、parentへcheckboxのwriterを移すことは行わない。
各SKILLの全文と内部指示への構造review、全入口を使った実行試験は、この時点では未完である。文字列の入口を足しただけで全workflowが回復したとは扱わない。

##### 判断: 共通の準備と復帰確認を、独立した入口から読む構成で届かせるか

###### 判断対象・必要条件・比べる方法

監視を準備する担当、元作業ごとのcheckpoint、同じ環境での準備の再利用、失敗時の呼出しと復帰後の正本照合を、既存の権限とwriterを保ってつなぐ必要がある。
共通の子契約だけへの接続、hostのhookへの依存、全ての配布入口から同じ条件付き参照を持つ方法を比べる。
facilitate-discussionの保存結果不明、レビューのcall deadline、executorとchildのpending result、単独の準備・共有、Claude等で対応scriptが無い正常な作業を当て、欠ける経路又は余分な停止・監視を洗い出す。
追加調査の対象は、18入口の担当・tool・直接起動の可否と、残る未読の保存・再開の経路。共通処理のschemaを全workflowのstateにしてしまわないことを優先する。

###### 入口の差と、具体の境界へ当てた結果

name-work-directoryはbasenameを返すだけで、branchの取得・directoryの確認をせず、Git repositoryも前提にしないことを全文から確認した。
全入口で同じGit準備を実行させる案はこの責務を壊すため除外した。入口は条件付き参照とし、作業file・commandを使わない処理は準備のためだけにGitへ触れない形にした。
document-reviewのRead/Grep、test-runnerの許可済みcommand、advance-roadmapのcode変更・test実行の禁止も保持する。環境外のtoolを使える呼出し元と、使えない子処理を同じ実行権限とは扱わない。

prepare-design-recordは未確定の元作業の場所を作る担当である。作業先が未確定なのに、監視準備を理由に新しい作業directoryやbasenameを先に決めさせない。最初の読取や接続は提供元の手順に従い、実体が確定した時点で変更前の準備へ進める。
share-work-in-progressとplan-commitsの公開・計画の権限は別で、環境復帰からstage・commit・pushの許可を作らない。結果不明のcommit・pushは実態を照合する。

task-designの既存handoff gateとwork-handoff-contractsでは、別実行又はownership不明の場合、独立再構成前にcanonical本文を読まない。
一律の「復帰したらdesignを読む」ではそのgateを越えるため、同じ実行の継続と引継ぎを分けた。再開点のcacheに本文・判断を混ぜて別ownerへ渡すことも迂回になり得るため、gate前に渡すのは実行位置と未完操作の参照までにする。
advance-roadmapが子結果を確かめる時も、元のfile identityと許されたresult参照を保ち、子designの再設計・重複reviewを復帰手順へ足さない。

exhaustive-reviewの既存の60秒の受付deadlineと回数を限る再試行は、レビュー対象への取得・書込み・test等に残す。
クラウド環境自体の起動・復帰待ちはnative待機等の既存の共通規範へ接続する。一般の呼出しの再試行と混ぜたままだと、提供元の起動待ちを60秒で取り消す誤適用が残るため、既存blockの主語も対応させる。
blocker-resolutionはFlow内で復旧できない場合の離脱経路であり、今回の一時的な接続の復帰確認で新しい実装権限を作る根拠にはしない。設定変更・resourceの再作成等が要る場合のgateは元の規範に残す。

###### 比較の結論と代償

全18入口へ同じ条件付き参照を置き、準備の担当と再利用、障害時に確認を挟む順序、結果を戻す先を共通の実行規範へまとめる案を推す。
共通child契約だけ、又は主要四workflowだけへ接続する案では、単独で呼ばれる準備・共有・review等の入口へ届かない。hookだけの案はCodex共通の入口にならず、思考の要約に実行の役割を混ぜる。
採る案の代償は18のSKILL.mdへ短い参照が増えること。同じ参照の追随は一括の差分とvalidatorで扱い、18個の監視処理や新しい中央agent・state正本は作らない。
現時点のscriptのCodex Cloud向けという限定は保持し、対応scriptが無いhostの正常な作業を止める条件にしない。
SKILL.md本体のfrontmatter・主目的・既存の保存先・実行権限は保持し、reviewの既存の障害blockだけを呼出しの種類へ合わせる。元の007・008・010の意味変更は今回へ混ぜない。

##### 検証: 提案差分が全入口へ届き、旧役割と未合意の本体を保つか

###### 主張・合格条件・方法

作成した20既存fileのpatchを現在の正本へ適用確認し、隔離したcheckoutへ適用する。全18入口に同じ参照が一箇所ずつ入り、frontmatterとそれ以外の元の本文が保持されるかを照合する。
exhaustive-reviewでは合意の対象となる受付deadlineと環境待機の区別だけを変更し、review・適用の権限を広げていないかを別に見る。
隔離した候補でvalidatorと既定のhandoff・discussion helper検査、参照と構文を確認する。文字列検査の成功をagentが実際に全経路で復帰したという証拠にはしない。
元の保存結果不明・子のresult・新しいownerの読取gate・名前だけの純粋処理・未対応hostというcaseへ、準備と返却の担当が一意で、重複操作や余分な権限・停止が増えないかを机上で照合する。
本体の適用と、その入口からの保存・復帰の実行確認は合意後の検証として残し、現在の検査と区別する。

###### 検査した結果と、その限界

20既存fileのpatchは現行の正本に対する適用確認が成功した。別の隔離checkoutへ実適用し、validator構文と空白の検査も成功した。
同じ候補でplugin validator、task-designのhandoff検査が成功した。discussion helper自己testは27成功・0失敗・指定fixtureを要する1skipだった。
全18入口に同じ参照が一回ずつあり、frontmatterは全件不変、review以外の17のSKILL.mdは入口を除いた本文も完全一致した。
候補の19文書103ローカルlinkは問題0。本体のsource、script、root READMEは今回の調査・提案では変更していない。

skill-creatorは利用できるcloud/executorのcatalogとローカル配置で見つからなかったため、OpenAIの[公式公開版](https://github.com/openai/skills/tree/main/skills/.system/skill-creator)を一時checkoutで取得し、SKILL.md全文を読んで適用した。
新しいskillの初期化はせず、具体caseから共通の参照と担当の境界を選び、同じ手順を18の本文へ複写しない方針を使った。
同梱のquick_validateを元の18skillと候補の18skillへ当て、15成功、3件の既存のfrontmatter互換エラーが新旧で同じだった。新しい失敗は0。
三件は既存のagent由来skillがcontext/effort/model/toolsを使うことに対するもの。plugin自身が契約として使うfieldを、この外部validatorを通すために削除していない。repositoryのvalidatorは成功している。

設計時のskill-update-reviewでは、既存の入口・内部指示と提案した共通の外出しを確認した。
新しい独立した監視の判断・状態・完了を18のSKILL.mdへ抱え込まず、実行規範と既存scriptへ委ねる構造で、追加の切り出し候補なし。
文書reviewは提案の共通規範と入口へ、準備・再開の担当、元の読取と実行の権限、snapshot/HEADの上書き順、方針と対応hostの射程を当てた。

今回の検査は候補の静的な接続と、既存の補助toolの検査である。新しい入口を通ったagentが、本当の障害から全workflowを回復させた実績ではない。
論点6で確認した実scriptの能力は保持するが、それを入口接続後の実行確認へ読み替えない。採用後の保存・復帰の実行確認と、配布は未実施として残す。

###### 提示する版の照合

利用者の「じゃあ続けて」で、論点6の後の接続を調べる同じ論点7を再開した。未提示の提案の採用応答には扱っていない。
全六つのagents/openai.yamlも読んだ。主目的・起動条件とUI metadataを変える更新ではなく、今回の差分にmetadataの変更は含めない。
論点1〜6の確定履歴を保持し、論点7の提案と検討記録、空の応答欄だけを準備した。本体への適用・配布・006全体の完了は未実施である。

#### 提案0へのフィードバック（論点7）


**結果:** 各SKILL.mdへの追記を前提にした提案は不採用。共通の入口と責務から再検討する。

> いや、どれにも書くなよ。メンテ辛くなるだろ。
> ゼロベースで考え直しても全部に、さらに絞って4つにも書かなきゃいけないって本当か？

18か4かの選好の変更ではなく、環境障害への対処を個々のskillへ接続しなければならない、という前提への訂正として受け取る。
元の006の目的と論点6の共通処理は維持する。提案0の本体は未適用であり、その差分を減らして適用する合意にも扱わない。
共通の待機・復帰確認と、元作業が持つ保存・再開の責務を分け直す。同じ論点7のイテレーション1で、各SKILL.mdを変えない接続を検討する。

### イテレーション1（論点7）: 共通の入口から環境対処へつなぎ、個々のskillへの依存をなくす

#### 提案1（論点7）

クラウド環境の準備・待機・復帰確認をsessionの共通の実行条件として扱い、個別のSKILL.mdへの追記をなくすか。
各SKILL.mdへ薄い参照だけを書く案も、新しいskillや参照先変更のたびに追随が必要になる。提案0の18個・4個の両案は採らない。

##### a. （推奨）既存think-throughの共通入口へ一つ接続し、環境対処を共通規範へ閉じる

現在の運用で既に読むthink_standards/README.mdに、クラウドの作業file・commandを使う時だけ共通の復帰規範を読む入口を一つ加える。
具体の処理はagent_execution_standards/cloud_environment_recovery.mdが所有する。
環境外のtoolを使える既存の主担当が準備と待機を担い、個別のskillは自分の保存先と照合・再開の責務を保つ。新しい管理agentは置かない。

```text
既存の常時適用: think-through → 共通README
                                  │ クラウドを使う時
                                  ▼
                       共通の実行規範を一度読む
                         接続中: 準備を保持・再利用
                         障害時: 待機・通知・実接続の確認
                                  │ 復帰結果と元の実行位置
                                  ▼
                       元の担当が既存の照合・再開へ戻る
```

同じ実行側で別のskillへ進んでも、環境対処の準備を新しく作らない。
例えばdiscussion保存の応答だけが失われたら、復帰後に元のwriterが実本文を照合し、既存の中断復帰へ戻る。共通処理は提案を再保存せず、writerも移さない。
保存結果を確認する前に現在のHEADへ更新したり、結果不明のchildを起動し直したりしない。
読み取り専用の担当や、受け取った文から名前だけを返す処理へ、新しい実行権限やGit取得を加えない。

###### 変更する三fileと、変更しない範囲

| 対象 | 変更 |
| --- | --- |
| plugins/tumeda-dev/docs/think_standards/README.md | 既存の引き方へ、クラウド利用時だけ復帰規範を読む一つの入口を追加 |
| plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md | 準備・待機の共通責務、再利用、元の担当へ戻す境界を具体化。各workflowが準備位置を定める旧記述を置換 |
| scripts/verification/validate-plugin.mjs | 共通入口と責務境界のassertionを追加。skill列挙・各入口の強制は追加しない |

全18のSKILL.md、script、manifest、hook、context templateは変更しない。
共通の実行規範にもskill別の復帰手順一覧を持たせず、各workflowの内部変更に追随する別の正本を作らない。
現時点のscriptはCodex Cloud向け、他hostでも方針は共通という既決事項を保持する。

###### 共通入口を採用する前提

このpluginのinstallだけで全hostに自動実行される、とする案ではない。
think-throughを常時適用し、その本体から共通READMEを読む既存の運用に接続する。
その運用がないhostには主担当の共通指示から一度つなぐ必要があり、未設定のhostへ自動適用済みとは言わない。
最初の読取より前に環境が止まっていれば、提供元の待機指示を使う。読めないsourceを読めたことにせず、準備のcacheはhost/session終了を越えるとは保証しない。

###### aの完全な差分

[候補patch](../proposals/007-connect-recovery-through-common-entry.patch)も同じ内容で保持する。本体へは未適用。

````diff
--- a/plugins/tumeda-dev/docs/think_standards/README.md
+++ b/plugins/tumeda-dev/docs/think_standards/README.md
@@ -9,6 +9,7 @@
 ## この標準群の引き方
 
 - コアは場面を問わず先に適用する。
+- クラウド環境の作業file・commandを使う時は、個別作業へ入る前に[共通の待機・復帰確認](../agent_execution_standards/cloud_environment_recovery.md)を読む。接続中の準備・障害時の待機・復帰後の照合は、環境を利用する主担当が引き受ける。同じ実行側では準備を再利用し、skillの起動ごとに増やさない。具体の実行手順は同規範が持つ。
 - 該当する場面を判定し、その場面のfileを読む。
 - 複数の場面が同時に該当するなら、該当分をすべて読む。
 - 形式はconsumer側の指定が優先される（[core.mdの形式の優先順位](./core.md#形式の優先順位)を参照）。
--- a/plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md
+++ b/plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md
@@ -24,11 +24,36 @@
 
 ## 接続中に処理と再開点を準備する
 
+### 環境を利用する主担当が一度準備する
+
+この規範は、個々のskillの業務手順ではなく、環境を利用するsessionの共通の実行条件を扱う。
+think-throughの共通入口から接続中に読み、環境外のtoolを使える主担当が、元作業への最初の変更より前に準備する。
+この入口をまだ読めない最初の接続は、提供元の待機指示に従う。作業先の同定に必要な最初の読取を妨げず、未確定の作業先や環境IDを推測しない。
+
+同じ実行側・作業先の準備は再利用する。毎返信・skillの起動・fileの読取ごとに準備や監視を増やさない。
+元作業の操作前に、既存の実行位置と未完又は結果不明の操作を再開点へ合わせる。
+正常な操作の結果を確認した時にbranch・HEADを更新し、復帰時は古い条件との照合より先に現在値で上書きしない。
+異なる元作業・作業先を同じcacheで上書きせず、呼出し元が持つ識別子から準備のkeyと監視用のstateKeyを分ける。
+
+同じ実行側で補助skillを呼ぶ時は主担当の準備を使う。別agentへcacheが自動継承されるとは扱わない。
+環境外のtoolを使えない担当は、接続障害・実行位置・結果不明を既存の返却経路で主担当へ返す。
+監視のために読み取り専用の担当へ実行権限を加えず、議論やtaskのwriter・完了判定も移さない。
+受け取った内容だけで名前や判断を返す処理には、この準備のためのGit取得を加えない。
+対応するscriptやtoolがないhostでも正常な作業は続け、障害時に使える提供元の手段と監視不能を区別する。
+
+pluginのinstallだけでこの共通入口が自動実行されるわけではない。
+think-throughを常時適用する既存の運用が前提であり、hookの要約を本体の読取と見なさない。
+その運用を持たないhostでは、環境を使う主担当の共通指示からこの規範を一度読む。個々のskillへ同じ指示を複写しない。
+
+### 接続中に保持する内容
+
 使う処理は[監視recipe](../../scripts/cloud-environment/watch-cloud-environment.js)と[実probe](../../scripts/cloud-environment/probe-cloud-workspace.sh)。
 両方の本文を、作業先の読み書きができる間に実行側へ保持する。
+sourceは実際に使うpluginの配置から読み、利用先repositoryに同じpathがあると仮定しない。
+環境IDは現在の提供元の選択から、Git情報は実際の作業先から得る。
 sourceのpathだけを保存すると、そのfileを読めない障害時に監視を始められない。probeも本文を保持し、停止対象にあるprobe fileの読取へ依存しない。
 
-監視recipeへ渡す `config` は次の通り。各workflowが、接続中の実際の作業先から得た値を使う。
+監視recipeへ渡す `config` は次の通り。環境を利用する主担当が、接続中の実際の作業先から得た値を使う。
 
 | 入力 | 意味 |
 | --- | --- |
@@ -43,11 +68,13 @@
 
 `intervalMs`は0以上、`heartbeatMs`は正の有限値。試験用の短い間隔を通常運用へ持ち込まない。
 `checkpoint`に秘密の値や不要な生logを含めず、再開に必要な事実と参照を保持する。
-recipeの本文を `watchSource`、上の入力を `config` として、例えば同一のtool実行側で次のように保持する。
+recipeの本文を `watchSource`、上の入力を `config` として、同一のtool実行側で次のように保持する。
+`preparedKey`は元作業・作業先に結び付けて主担当が選び、同じ準備の読書きには同じkeyを使う。
+復帰時に環境IDが変わったことを隠す新しいkeyを作らない。
 これらの変数には、接続中に読んだ本文と実際に確認した値を用意してから渡す。
 
 ```javascript
-store('cloud-environment-watch/prepared', { watchSource, config });
+store(preparedKey, { watchSource, config });
 ```
 
 これは同一実行側のcacheであり、実行hostやsessionの終了を越えるバックアップではない。
@@ -57,11 +84,18 @@
 
 ## 待機を通知し、実際の作業先を確認する
 
+クラウド接続障害では、元の操作を重ねず、元作業・実行位置・結果不明の有無を保持して、この共通の待機へ入る。
+業務上の入力不足・状態不整合・実行許可の拒否まで接続障害に置き換えない。
+利用者へ、何の作業をどの手段で待ち、復帰後に何を確かめるかを伝える。
 提供元の待機指示を確認した上で、準備したrecipeを同じ実行側から呼ぶ。
+下の例では準備時と同じ `preparedKey` を使う。準備が失われたことを、元の操作が未実行だった証拠にしない。
+
+提供元の明示された環境待機は、個別業務の受付deadlineや一時障害の再試行回数とは別に扱う。
+個別toolの受付や処理の監視には元の制限を保ち、環境待機を口実に取消不明の書込み・テスト等を起動し直さない。
 次はCodexの `functions.exec` 向けの呼出し例であり、shellから実行するcommandではない。
 
 ```javascript
-const prepared = load('cloud-environment-watch/prepared');
+const prepared = load(preparedKey);
 if (!prepared || typeof prepared.watchSource !== 'string' || !prepared.watchSource.trim()) {
   notify('監視用の準備が失われた。現時点では監視できない。');
   text({ state: 'monitor_unavailable', reason: 'prepared_source_missing' });
@@ -106,7 +140,15 @@
 `checkpoint`は返却用の参照であり、監視のstateを作業の完了flagに置き換えない。
 probeの結果が失われた場合は `cleanupUnconfirmed` を結果へ残す。後のprobeが成功しても、前の一時fileまで掃除できたことの証明にはならない。
 元作業へ戻る担当が必要に応じて残った一時fileを確認する。
-各workflowの準備位置と、結果を照合して実行へ戻る場所は、そのworkflowの手順が定める。
+準備と待機はこの共通の実行規範が所有し、接続を確かめた後は、中断した業務の担当と既存の照合・再開手順へ戻す。
+環境の回復のためにskillを起動し直したり、別の作業・論点・requestへ置き換えたりしない。
+保存先の実本文、元の操作の結果、既存のrequest・result等を、元の担当が読める範囲で確かめ、保存済み・未完・結果不明を分ける。
+例えば保存の応答だけを失った場合は実本文を確かめ、既に保存された内容を追記し直さない。
+
+共通処理は業務の正本を解釈して完成させず、各workflowの内部手順や分岐表をここへ複製しない。
+同じ担当が続きを扱えるか不明なら、元の引継ぎ・読取gateへ戻す。
+checkpoint経由でも、そのgateの前に許されない本文や判断内容を新しい担当へ渡さない。
+同じ処理・保存先・結果を解決できなければ、その不明を残して元の停止手順へ返し、盲目的に再実行しない。
 
 ## 停止・監視不能・実行hostの終了を区別する
 
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -1022,6 +1022,21 @@
   requireText(path, "変わり得る");
 }
 requireText(`${pluginRoot}/skills/tumeda-dev-plugin-context.md`, "`plugins/tumeda-dev/docs/agent_execution_standards/`");
+
+// クラウド利用の共通入口と、業務へ戻す境界を対応させる。
+requireText(thinkStandardsPath("README.md"), "[共通の待機・復帰確認](../agent_execution_standards/cloud_environment_recovery.md)");
+for (const expected of [
+  "### 環境を利用する主担当が一度準備する",
+  "同じ実行側・作業先の準備は再利用する。",
+  "元作業への最初の変更より前に準備する。",
+  "復帰時は古い条件との照合より先に現在値で上書きしない。",
+  "個々のskillへ同じ指示を複写しない。",
+  "提供元の明示された環境待機は、個別業務の受付deadlineや一時障害の再試行回数とは別に扱う。",
+  "各workflowの内部手順や分岐表をここへ複製しない。",
+  "const prepared = load(preparedKey);",
+]) {
+  requireText(cloudRecoveryStandard, expected);
+}
 
 const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
 requireText(runtimeProfiles, "## 推論強度の基準");
````

###### 合意後に確認すること

共通入口から準備し、元の保存結果が不明になった場合に、復帰確認後に同じ担当が実結果を照合して未完部分へ戻れることを、小さな実行で確かめる。
既存resultがある子処理、主担当の準備を使う補助処理でも、二重起動や権限拡大がないかを確認する。
候補への静的な検査の成功だけを、実際のsessionが復帰した証拠へ広げない。006全体は適用とその確認まで未完とする。

##### b. hostの共通指示から直接つなぎ、think-throughの入口は使わない

環境を利用する主担当が読むAGENTS.md等の共通指示から、復帰規範へ一度接続する方式にする。これでも個別のSKILL.mdへ追記する必要はない。
think-throughを採用しないsessionでも使える一方、利用先とhostのどの共通指示へ読み込ませるかを、その導入先ごとに確かめる必要がある。
このplugin内のmanifestや既存のClaude要約hookだけで、それが全hostへ配布されるとは確認できていない。
現在の常時適用経路を使える今回にはaを推す。bを選ぶ場合はhost側の実際の接続先と読取を具体化してから適用し、root AGENTS.md一か所を変えて全利用先へ対応したとは扱わない。

#### 検討記録（論点7・イテレーション1）

##### 診断: 入口の網羅を、同じ依存を各skillへ配ることと取り違えた

元の要求はクラウド接続の喪失時にも待機・通知・保全・再開を行うことであり、各skillの起動ごとに環境管理を引き受けさせることではない。
提案0は、sourceの読取を実行の前提とする必要性から、各SKILL.mdでその読取を指示する必要性までを導いてしまった。
skillが単独起動できることと、sessionが共通の思考・実行規範を持てないことは同じではない。共通child契約だけでは届かないことも、全SKILL.mdへの追記の証拠にはならない。

このturnの先行調査としてAGENTS.md、think-through/SKILL.md、think_standards/README.mdとhandling_errors.md、Claudeの二つのhookとsettings、Codex manifest、context template、共通の復帰規範を読んだ。
think-throughはすでに全思考場面から共通READMEを読む既存の経路を持つ。Claudeのhookは要約であって起動ではなく、Codex manifestも自動実行の証拠ではない。
従って、共通入口を使う案と、hostへ新しい仕組みを作る案と、単に文書を置く案を区別して比べる。プラグインのinstallだけで全hostへ自動適用される、と補完しない。

##### 調査: 既存の共通入口で、障害前の準備から元作業への復帰までを扱えるか

###### 問い・探索範囲・方法

各SKILL.mdを変えず、既存のthink-throughから読む共通入口へ一つの条件付き参照を置けるかを確かめる。
既読の共通入口・実行規範に加え、思考標準の維持規律、共有規範とconsumerの責務境界、元のdiscussion・実行・reviewが持つ中断時の手順を照合する。
接続障害より前に必要なsourceの準備と、障害後に既存手順へ戻すための情報・権限を分ける。
障害が最初の読取より前に起きた場合、共通入口を採用していないsession、別agent、結果不明の書込み、reviewのdeadline、名前だけを返す処理を反例として使う。
全skillの列挙を新しい必須台帳へ移さず、同じ共通規範で扱える境界かを確かめる。


###### 共通入口は既にあり、個別skillと独立して使える

think-through/SKILL.mdの「思考標準の参照」は、README.mdの引き方に従う既存の経路である。READMEはすでに複数の場面の参照先を選ぶ。
この入口へクラウド利用時だけ読む短い参照を一つ置けば、共通の実行規範を読ませるために18のSKILL.mdへ同じ文を配る必要はない。
個別skillが知らなくてよいのは監視script・cache・providerの待機の方法であり、個別skillが保つのは自分の正本・保存結果・再開手順である。

思考標準のcoreは場面を問わない原則だけを持つため、クラウド固有の処理をcoreへ入れる案は採らない。
入口READMEは参照先の選択だけを増やし、待機の中身はagent_execution_standardsの既存fileへ保つ。
maintenance-plugin-contextの安定factへsessionの接続状態を混ぜたり、呼出しごとに一律の環境管理を加えたりもしない。

###### 元の保存・再開手順は作り直す必要がない

facilitate-discussion/iteration.mdの「保存境界から中断処理へ戻る」は、実本文・tool結果から同じ処理へ戻し、保存済みを重ねず、不明なら停止する。
executorのexecution-contracts.mdは、同じrequest ID・attemptのresultがあれば消費し、pendingなら新しいchildを作らない。
環境側がするのは実接続の確認と元の実行位置の返却までであり、それらの業務判断を代行する必要はない。
新しい共通規範へskillごとの分岐表を集約すると、skillの変更に毎回追随する別の正本になるため、その表も採らない。

exhaustive-reviewの60秒以下の受付deadlineは業務toolの呼出しを扱う。提供元から明示された環境の起動・復帰待ちを、そのdeadlineで取り消してよい根拠にはならない。
この区別は共通の実行規範へ置き、個別skillの業務受付の制限を緩めず、書込み・テストの再起動も許さない。reviewのSKILL.mdにも今回の追記はしない。

###### pluginの自動実行と、既存の常時適用を区別する

このpluginには、すべてのhostのtool呼出しを横取りする共通middlewareがあるとは確認できなかった。
Claudeの二つのhookは要約であり、Codex manifestはskillの配置を宣言する。pluginのinstallだけで準備が自動実行されるとは言えない。
一方、現在の運用はthink-throughを全思考場面で使う。その本体が持つ共通入口から準備へ進む経路はある。
前案で「hookだけでは届かない」ことから「各skillへの追記が必要」とした結論は撤回する。

共通入口を適用しないhostでは、そのhostの主担当の共通指示へ一度つなぐ必要が残る。未設定のhostまで自動対応済みと報告しない。
この前提が変わる時はhost共通の接続だけを扱い、skillの数だけの接続点を新設しない。今回、新しいhook・daemon・中央agent・自動installは作らない。

##### 判断: 接続点の数ではなく、共通の実行責務の所在で選ぶ

必須なのは、障害前に準備する入口、環境外で待つ担当、実接続の確認、元の操作と結果を照合する戻り先である。
共通の実行規範に準備と待機を集め、既存think-throughの共通入口から一度読む案は、その四つを保ちながら個別skillの追記をなくせる。

各SKILL.mdへ同じ参照を置く案は、本文が短くても新skill・参照先・適用条件の変更を多数のconsumerへ追随させる。
主要四つだけに減らす案も同じ配置のまま適用漏れを作るため、提案0のa・bの両方をやめる。
エラーが起きてからhandling_errors.mdだけを読む案は、止まった環境内のsourceを取得できず、事前準備の要求を満たさない。
提供元の自動middleware・配布hookを新設する案は、現状のCodex側に共通の起動能力を確認できておらず、このために未確認のhost実装を増やすので採らない。
共通入口なしで復帰規範を置くだけの案も、いつ読むかが決まらないため採らない。

##### 検証: 各SKILL.mdを変えない候補が、必要な実行条件と既存の境界を保つか

###### 主張・方法・合格条件

候補はthink_standards/README.md、既存の復帰規範、validatorの三fileだけとする。SKILL.md・script・manifest・hook・context templateは変更しない。
完全な差分を提案用patchとして保存し、現行HEADへの適用確認と、隔離したcheckoutでvalidator・構文・参照を検査する。
共通入口から障害前の準備へ到達すること、同じ準備の再利用、実復帰確認、元の担当の照合へ戻ることを、前の調査で挙げた反例へ当てる。
候補の検査は動作証明ではない。合意後の適用・実際の保存結果不明からの復帰確認と区別する。


###### 候補の検査結果と、言える範囲

三fileのpatchは現行HEADへ適用確認が成功した。隔離したcheckoutへ適用し、validator・JavaScript構文・git diff --checkが成功した。
全18のSKILL.mdは元とbyte単位で同一で、sourceの差分は上記三fileだけだった。
これは候補の適用可能性と規約の静的な照合であり、新しい共通入口を通ったagentの実復帰確認ではない。

###### 反例へ当てた境界

机上の照合では、最初の読取より前の接続喪失は提供元の待機、通常の接続中は主担当の一度の準備へ分けられる。
同じ実行側でのskillの切替は準備の再利用、別agentがtoolを持たない場合は既存の返却経路へ接続する。
保存結果不明は元writerの実本文照合、child resultありは元executorの既存result消費へ戻り、共通処理はそれらを再実行しない。
名前だけの処理にはGit取得が増えず、権限拒否は監視による迂回にならない。
reviewの受付deadlineは保持し、提供元の明示された環境待機を打ち切る理由にはしない。
新しいownerへの引継ぎは元の読取gateを通し、checkpointで制限対象の本文を渡さない。
常時適用の共通入口を持たないhostは自動対応の対象とはしない。この制約はa・bの選択と規範本文へ残した。

###### 構造と文書のreview

skill-update-reviewの設計時の観点では、既読のthink-through本体と共通READMEは参照先の選択を保ち、独立した監視stateや完了を抱え込まない。復帰の状態と手順は既存の実行規範・scriptへ保持するため、新たな切り出し候補なし。
document-reviewの観点では、主担当がいつ読むか・何を保持するか・障害時に何を待つか・誰の既存手順へ戻るかを候補本文から追えることを照合した。
提案0にあった「全入口へ同じ参照を置く」条件とworkflow別の表は、必要な働きを失わず除外した。障害前の準備を省く案へはしていない。
このreviewは同じ担当による候補の確認であり、初見の独立agentやAstraによる動作評価とは報告しない。



候補の二文書と更新した作業記録三fileのローカルlinkを実解決し、50件に問題はなかった。提案1に埋め込んだ差分は保存したpatchと一致する。
論点1〜6と提案0の本文・検討記録は保持し、実際のfeedbackと提案1だけを追加した。
記録のdiffに現れる一文字の空白行は、完全なunified diffの文脈行である。候補の実sourceはgit diff --checkが成功し、作業記録のfence外にも行末空白はない。

#### 提案1へのフィードバック（論点7）


**結果:** think-throughを環境復帰の起動入口にする案は不採用。汎用思考と具体のオペレーションの境界から訂正する。

> thinkじゃないだろ。具体例オペレーションの話だぞ。スキル作るとかあるだろ。
>
> なんか今回やたらthinkに入れようとする悪癖があるな。汎用思考標準だぞ。think側のこれは入れないっていうのをREADMEにちゃんと書いた方がいいな

常時参照されることは、その標準が実行オペレーションを所有してよい理由ではない。提案1は監視の本文を外に出しても、thinkの入口に具体の環境準備を起動させる役割を加えるため、責務の逸脱が残る。
提案1のpatchは本体へ未適用であり、適用しない。提案0の全SKILL.mdへの追記も復活させない。
環境復帰の具体の所有者は、専用skillを含めて論点7で考え直す。新skillの発見・起動と、障害前の準備・環境外での監視・元作業へ戻す条件を、名前だけで解けたことにしない。

READMEへ対象外を明記することは、環境復帰の具体の実装先とは別に合意できるdecisionであるため、論点8へ分ける。
論点7の次の具体案はその責務境界を適用してから作る。今回の指摘は、既存001〜005を無断で撤去する合意には扱わない。

### イテレーション2（論点7）: 環境復帰を独立した操作skillとして起動し、元の仕事へ返す

#### 提案2（論点7）

環境復帰の操作を、新しい専用skill `recover-cloud-environment`へ持たせる。
接続中の準備、障害時の待機・通知と実接続の確認、元の担当への返却までを一つのskillの仕事とする。
元の業務の正本・writer・完了判定は変えない。thinkから起動せず、他の18skillへ呼出し文を配らない。

##### 起動の入口を、このskill自身に持つ

既存のskillの発見経路を使い、新しいSKILL.mdのfrontmatterを次の内容にする。
障害が起きてから本文を取りに行くだけのskillにしないため、正常時の準備もdescriptionへ明記する。

```yaml
---
name: recover-cloud-environment
description: >-
  管理されたクラウド実行環境でGit作業先を使い始める時の復帰準備と、
  起動中・接続喪失・exec transport障害・復帰確認を扱う。
  作業開始時は障害がなくても元作業への最初の変更より前に使い、同じ実行側の準備は再利用する。
  待機・通知・実probeの結果を元の担当へ返す。
  通常の業務APIの失敗、入力不足、許可拒否の迂回には使わない。
  方針はhost共通だが同梱recipeは現時点でCodex Cloud向け。
---
```

pluginが読み込まれdescriptionが見える状態で、agentがこのskillを選ぶ既存の仕組みへ接続する。
専用のhookやdaemonを入れて強制起動するものではない。配布・reload前に現在のsessionへ自動で有効になったとは扱わない。
最初からworkspaceやskill本文が読めない場合は、提供元の待機指示を優先する。接続中のsource保持がない状態で、監視scriptを読めたことにはしない。

##### 完成後の配置

対象だけを抜き出したtreeである。監視scriptや共通規範を新skillの下へコピー・移動せず、既存の正本を使う。

```text
plugins/tumeda-dev/
├── skills/
│   ├── recover-cloud-environment/                 新設
│   │   ├── SKILL.md                              操作の入口と実行手順
│   │   └── agents/openai.yaml                    UIでの名前と起動例
│   └── README.md                                人間向けの目次へ一行追加
├── docs/agent_execution_standards/
│   └── cloud_environment_recovery.md             操作のownerを新skillへ接続
└── scripts/cloud-environment/                    変更なし
    ├── watch-cloud-environment.js
    └── probe-cloud-workspace.sh
scripts/verification/validate-plugin.mjs          入口と責務の検査を追加
```

既存18のSKILL.md、think_standards、hook、manifest、context templateは変更しない。
新skillの内部に独自README・新しいtask台帳・全workflowの復帰手順表は置かない。

##### 新しいSKILL.mdの節と、それぞれが扱う操作

新規documentのため、本文全文を先に作るのではなく、この構造と各節の内容に合意してから作成する。

```text
# クラウド環境の復帰を準備し、待機と実確認を行う
├── ## 提供元の待機と、継続中の実行を確かめる
│   └── 現在の環境ID、実行側、既存の準備・監視cell・pending probeを確認する。
│       starting時の提供元の待機を優先し、同じ監視の二重起動を防ぐ。
├── ## 作業限定の暫定指示を取得する
│   └── 元作業と実際のplugin取得元で既存の管理担当へ取得を依頼する。
│       取得不能を指示なしとせず、元作業不明を別作業で補わない。
├── ## 接続中に復帰の準備を保持する
│   └── 既存の実行規範を読み、実際のplugin配置からrecipe・probe本文を読む。
│       元作業への最初の変更より前に、環境ID・実root・branch・HEADと再開点を
│       環境外の実行側へ保持する。同じ実行側・元作業では再利用し、準備だけで返せる。
├── ## 接続障害を切り分け、待機して実確認する
│   └── 業務の入力不足・状態不整合・許可拒否を環境障害に置き換えない。
│       元の操作と結果不明を保ち、利用者へ実際の待機手段を伝えて既存recipeを呼ぶ。
│       providerの待機、同じcell/sessionの待機、実probeまでを実行する。
└── ## 結果を元の担当へ返す
    └── 準備だけなら準備完了と返し、監視中・復帰済みとは言わない。
        監視した場合はready/needs_review/blocked/monitor_unavailable、照合条件、
        再開点、結果不明・cleanup未確認を返す。元の業務の完了は決めない。
```

ここで保持する再開点は、元の担当が既に持つ実行位置と未完・結果不明の操作の参照である。
別の担当へ渡す時も元の読取gateを保ち、制限対象の本文や判断をcheckpoint経由で先読みさせない。
業務操作の直前の位置や正常なcommit後の結果が更新されたら準備を合わせるが、skillを呼ぶたびに別の監視を増やさない。
復帰時は旧HEAD・旧環境IDとの照合より先に現在値へ上書きしない。
環境外のtoolを持たない子は、既存の返却経路から呼出し元へ障害と未完位置を返す。新しい実行権限を足さない。

##### UI metadata

`agents/openai.yaml`は次の三値をskill-creatorの生成scriptで作る。新しいtoolや依存宣言は追加しない。

```yaml
interface:
  display_name: "クラウド環境の復帰"
  short_description: "クラウド作業の事前準備から接続障害時の待機・実確認・結果返却まで行う"
  default_prompt: "$recover-cloud-environment でクラウド作業の復帰準備をし、接続障害時は待機して実確認の結果を返して。"
```

##### 既存三fileの完全な変更

新skillを既存の実行規範・人間向け目次・validatorへ接続する。[候補patch](../proposals/007-dedicated-cloud-recovery-existing-files.patch)は次と同一で、本体へは未適用。

````diff
--- a/plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md
+++ b/plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md
@@ -7,6 +7,9 @@
 **現時点のscriptはCodexのクラウド環境に特化している。**
 Claudeでも方針は共通だが、scriptやadapterは実行環境やtoolに応じて変わり得る。
 以下のJavaScript recipeはCodex Cloudの `functions.exec` 側で動くもので、Node/shellの常駐daemonではない。
+
+準備・待機・復帰確認を実行する入口は[recover-cloud-environment](../../skills/recover-cloud-environment/SKILL.md)が持つ。
+個々の業務skillへ同じ起動指示を配らず、業務の保存結果の照合と続きは元の担当へ返す。
 
 ## 監視する条件と実行する場所を確かめる
 
@@ -28,7 +31,7 @@
 両方の本文を、作業先の読み書きができる間に実行側へ保持する。
 sourceのpathだけを保存すると、そのfileを読めない障害時に監視を始められない。probeも本文を保持し、停止対象にあるprobe fileの読取へ依存しない。
 
-監視recipeへ渡す `config` は次の通り。各workflowが、接続中の実際の作業先から得た値を使う。
+監視recipeへ渡す `config` は次の通り。recover-cloud-environmentが、接続中の実際の作業先から得た値を使う。
 
 | 入力 | 意味 |
 | --- | --- |
@@ -43,11 +46,13 @@
 
 `intervalMs`は0以上、`heartbeatMs`は正の有限値。試験用の短い間隔を通常運用へ持ち込まない。
 `checkpoint`に秘密の値や不要な生logを含めず、再開に必要な事実と参照を保持する。
-recipeの本文を `watchSource`、上の入力を `config` として、例えば同一のtool実行側で次のように保持する。
+recipeの本文を `watchSource`、上の入力を `config` として、同一のtool実行側で次のように保持する。
+`preparedKey`は元作業・作業先へ結び、同じ準備の読書きでは同じkeyを使う。異なる作業・実行側のcacheを上書きせず、監視の `config.stateKey` も分ける。
+復帰先の環境IDやHEADで旧条件を先に上書きせず、元の操作の結果と照合してから準備を更新する。
 これらの変数には、接続中に読んだ本文と実際に確認した値を用意してから渡す。
 
 ```javascript
-store('cloud-environment-watch/prepared', { watchSource, config });
+store(preparedKey, { watchSource, config });
 ```
 
 これは同一実行側のcacheであり、実行hostやsessionの終了を越えるバックアップではない。
@@ -61,7 +66,7 @@
 次はCodexの `functions.exec` 向けの呼出し例であり、shellから実行するcommandではない。
 
 ```javascript
-const prepared = load('cloud-environment-watch/prepared');
+const prepared = load(preparedKey);
 if (!prepared || typeof prepared.watchSource !== 'string' || !prepared.watchSource.trim()) {
   notify('監視用の準備が失われた。現時点では監視できない。');
   text({ state: 'monitor_unavailable', reason: 'prepared_source_missing' });
@@ -106,7 +111,8 @@
 `checkpoint`は返却用の参照であり、監視のstateを作業の完了flagに置き換えない。
 probeの結果が失われた場合は `cleanupUnconfirmed` を結果へ残す。後のprobeが成功しても、前の一時fileまで掃除できたことの証明にはならない。
 元作業へ戻る担当が必要に応じて残った一時fileを確認する。
-各workflowの準備位置と、結果を照合して実行へ戻る場所は、そのworkflowの手順が定める。
+接続中の準備から待機・実確認・返却までの実行手順はrecover-cloud-environmentが持つ。
+その後の業務に固有の照合と続きは、元の担当とworkflowの手順が持つ。この規範へskill別の復帰手順表を複製しない。
 
 ## 停止・監視不能・実行hostの終了を区別する
 
--- a/plugins/tumeda-dev/skills/README.md
+++ b/plugins/tumeda-dev/skills/README.md
@@ -32,6 +32,7 @@
 - **task-design** — 作業の入口。task全体で一つの完成後の姿を設計・合意し、対象成果物変更を分類・適用する。tasklist・roadmapに載せて実行する変更がある場合だけ排他的な`tasklist.md | roadmap.md`を設計・review・合意し、対象zeroならplanなしで公開まで完了するowner。結果を返す前に`wrap-up.md`で締めくくりの確認と実行開始の確認を行う。
   - **prepare-design-record** — 新しい作業の設計の記録（`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/`）を用意する。命名、directory、前月summary、任意のbranch。task-designを通さない調査の設計からも呼べる。
 - **advance-roadmap** — 合意済みのroadmapを依存順に一phaseずつ進める。phaseごとにtask-designで設計させ、返ったplanを実行させ、status・完了日を書く。
+- **recover-cloud-environment** — クラウド作業の接続中の準備、障害時の待機・通知・実確認を行い、元の担当へ結果を返す。
 - **unattended-execution** — 利用者が応答できない間、既承認scopeで独立作業を進め、新たな承認が必要な操作を保留する。
 - **tasklist-executor** — task-designが生成した`tasklist.md`を上から順に実装・テスト・更新するsingle execution writer。roadmapは更新せず、完了resultをcallerへ返す。
   - **test-runner** — テスト実行と失敗分析。executor が共通契約で child 委譲する。
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -1031,6 +1031,22 @@
   requireText(path, "変わり得る");
 }
 requireText(`${pluginRoot}/skills/tumeda-dev-plugin-context.md`, "`plugins/tumeda-dev/docs/agent_execution_standards/`");
+
+// 環境復帰は専用skillが所有し、thinkや他skillへ起動指示を配らない。
+const cloudRecoverySkill = skillPath("recover-cloud-environment/SKILL.md");
+requireExists(cloudRecoverySkill);
+requireFrontmatter(cloudRecoverySkill, "name: recover-cloud-environment");
+requireText(cloudRecoverySkill, "cloud_environment_recovery.md");
+requireText(cloudRecoverySkill, "元作業への最初の変更より前");
+requireText(cloudRecoverySkill, "元の担当");
+requireText(cloudRecoverySkill, "権限");
+requireExists(skillPath("recover-cloud-environment/agents/openai.yaml"));
+requireText(skillPath("recover-cloud-environment/agents/openai.yaml"), "$recover-cloud-environment");
+requireText(cloudRecoveryStandard, "準備・待機・復帰確認を実行する入口は[recover-cloud-environment]");
+requireText(cloudRecoveryStandard, "const prepared = load(preparedKey);");
+requireText(skillPath("README.md"), "**recover-cloud-environment**");
+forbidText(thinkThroughSkill, "recover-cloud-environment", "環境復帰をthinkの起動入口にしない");
+forbidText(thinkStandardsPath("README.md"), "[共通の待機・復帰確認]", "却下された環境復帰の共通入口");
 
 const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
 requireText(runtimeProfiles, "## 推論強度の基準");
````

##### 作成と確認を終えたとする条件

合意後にskill-creatorで新skillを初期化し、この構造で本文を書き、実物へdocument-reviewとskill-update-reviewを当てる。
creatorの形式検査、pluginの既定検査、参照の実解決に加え、実際に読み込んだ新skillで正常時の準備と同じ準備の再利用を確認する。
停止を起こさず実環境でのprobeを一度通し、それとは別に一時Git repositoryの制御した中断fixtureで、保存結果不明・child resultありから元担当へ返すところを確かめる。
二重保存・二重起動・権限拡大がなく、元の担当が既存の正本を照合して未完部分だけへ戻れることを確認する。
本物の長い障害やhost/session終了後の常駐、別hostのscriptまで確認できたとは報告しない。

このskillの新設・起動条件・配置・節の役割と、既存三fileの変更を採用してよいか。本文は合意後に作成し、書かれた実物を確認する。

#### 検討記録（論点7・イテレーション2）

##### 使う前提と、前案から変えるところ

論点8のREADME境界を合意・適用・確認した。thinkを環境復帰の起動入口へしない。全SKILL.md又は主要四つへの共通の追記もしない。
論点6の監視recipe・実probe・回帰testと、現在のscriptのCodex Cloud向けという範囲は維持する。
新しい専用skillが、正常時の準備から障害時の待機・通知・実確認・元担当への返却までを所有する構成を検討する。

##### 調査: 新しい操作skill自身のdescriptionから、障害前と障害時の両方で起動できるか

###### 問い・探索先・方法

既存のskills/README.mdの起動契約、CodexとClaudeのmanifest、公式skill-creatorのdescription・配置・生成手順、既存の監視recipeと実行規範を照合する。
新しいskillのdescriptionに「接続中にクラウド作業を始める時」と「起動中・接続喪失・transport障害・復帰確認」の両方を載せる場合に、既存skillの本文を更新する必要があるかを確かめる。
pluginの読込・reloadが必要なことと、単なるファイル追加で実行hostに自動常駐することは分ける。
別agentへのcache継承、最初からsourceが読めない時、pendingの監視tool、旧HEADとの差、結果不明の業務操作を反例として、正常時の準備・監視の実行場所・返却する範囲を検討する。
新規SKILL.mdは構造と各節の役割へ先に合意し、合意後にskill-creatorで初期化・作成・確認する。名前だけ又は空のファイルだけを先に本体へ追加しない。

###### 専用skill自身のmetadataが既存の発見経路になる

skills/README.mdは、AIが各SKILL.mdのdescriptionから起動時と役割を判断する契約を明記している。
公式skill-creatorもname・descriptionを起動の判定に使い、本文は起動後に読むと説明する。新しいskillは既存のskills/配下へ置けばよく、Codex manifestはそのdirectoryをすでに宣言している。
このため、操作skill自身のdescriptionへ正常時の準備と障害時の対処を含める構成を選べる。他の18skillやthinkから呼ぶ文を追加する必要はない。
この発見経路はagentによるskill選択であり、hostのtool呼出しを機械的に横取りするmiddlewareとは異なる。install・reload後にdescriptionが実際に見えることと、準備時の選択を確認する必要がある。

###### 同じ接続の準備を、skillの個数だけ作らない

新しいskillは同じsessionの実行担当が使う操作であり、別の中央agentや別の業務stateを置かない。
正常時にsource・probe本文・環境とGitの照合条件を環境外へcacheし、同じ元作業・実行側では使い回す。
障害時には旧条件を保持したまま同じ監視を待ち、元操作の結果不明を元の担当へ返す。
既存のrecipeは監視の観測をstoreするが、失われた実行cellを任意に復元するloaderではない。cellやprobeの生存が不明なら、新しい監視を無条件に重ねて起動したり、古いstateを現在の監視中という証拠にしたりしない。
cacheの自動的な別agentへの継承、会話終了後の常駐、元業務の実行権限の拡大は含めない。

##### 判断: 環境復帰を一つの操作skillとして持つ

skillの追加を避けるために汎用思考へ載せる案は、論点8の決定と合わない。
一方、今回の操作には現在の単独利用の要求、環境の状態と監視結果、固有の返却条件、host側の変更による改訂理由がある。独立skillとする実質がある。
skill-update-reviewの設計時の観点では、このまとまりを他の既存skillへ抱え込ませない構成を選ぶ。
正常時の準備と障害時の監視を別skillへ分けると、同じsource・照合条件の受渡しと起動条件が増える。両方が一つの復帰操作の準備と実行であるため、一つに保つ。
監視scriptとprobeの詳細は既存の実行規範と実装へ保ち、新skillの本文へ複写しない。

##### 検証: 新設前の構造と既存fileの差分を確認する

###### 方法と合格条件

新しいskillはまだ作らず、SKILL.mdのfrontmatterと節ごとの責務、UI metadata、完成後のtreeを提案で示す。
既存三fileの変更は完全なpatchとして保存し、現行HEADに適用可能かとvalidatorの構文を確かめる。
新skillの本文が未作成なので、その契約のassertionを含む全体validatorが通ったとは報告しない。
合意後の作成・確認では、descriptionから正常時に選ぶ経路、準備の再利用、保存結果不明とpending childの返却を小さな実行へ通し、元のwriter・権限・業務の完了を変えないかを確かめる。

###### 設計段階の確認結果と限界

既存三fileの候補patchは、現行HEADへの適用確認が成功した。新しいskillはまだ初期化・作成していない。
skill自身のname・descriptionを入口とすることは、既存のskills/README.mdと公式skill-creatorの契約に基づく。新しいdescriptionが配布後のhostで実際に選ばれた動作確認は未実施である。
新SKILL.mdの構造をskill-update-reviewの設計時の観点へ当て、正常時の準備と障害時の監視は同じ復帰操作のstate・返却を扱うこと、監視の詳細は既存scriptと規範へ保つことを確認した。追加の切り出し候補なし。
文書の観点では、起動前に見えるdescriptionと起動後の本文を分け、障害前の準備を読めない本文の中だけへ隠していないことを確認した。
専用skillという名前だけでは常駐や自動起動を保証できないため、agentのskill選択という既存の実行方式と、未配布・未検証の範囲を提案へ残した。
この段階で全体validatorや実動作を通したとは扱わない。新skill作成後の検査と実行確認は上の完了条件へ残す。


既存三fileの候補は隔離checkoutへの適用も成功し、候補の空白・validatorの構文検査も成功した。
提案中のfrontmatterとUI metadataをYAMLとしてparseし、name・descriptionの二field、正常時の起動条件、UIの起動例を照合した。short_descriptionは34文字で、creatorの25〜64文字の範囲にある。
作業記録三fileのローカルlink31件に問題はなかった。論点1〜6と論点8の確定履歴を保ち、提案2の既存file差分は保存patchと一致する。

#### 提案2へのフィードバック（論点7）

**結果:** 提案2の専用skillの新設・構造・起動条件と、既存三fileへの接続へ合意。

> ok

直前に提示した論点7・提案2への明示合意として保存する。新SKILL.mdは合意したoutlineから作成し、実物をreviewして動作確認する。
提案0の各SKILL.mdへの追記、提案1のthink経由の起動は不採用のまま保つ。

### 決定（論点7）

環境復帰を専用skill recover-cloud-environmentが所有する。descriptionへ正常時の事前準備と障害時の起動条件を明記し、元作業への最初の変更より前に準備できる入口にする。
接続中のsource・probe・実際の照合条件と再開点の保持、障害時の待機・通知・実probe、元の担当への返却を、提案2の五つの節で扱う。
同じ実行側の準備と同じ監視の待機を再利用する。監視の結果を業務の完了とせず、元のwriter・権限・既存の保存結果の照合と再開手順を保つ。
新SKILL.mdとUI metadataを作成し、提案2の完全diffで既存の実行規範・人間向け目次・validatorへ接続する。
他の18skillやthinkへ起動文を配らず、既存の監視script・probeは複写・変更しない。現時点のscriptのCodex Cloud向けという範囲を保持する。
新規作成した実物のreview、既定検査、実接続と制御した中断fixtureの確認まで行い、未配布・実障害や他hostの未検証を区別する。

### 適用中の確認（論点7）

提案2への合意を保存した後、既存三fileの承認patchを適用し、公式skill-creatorのinit_skill.pyで新skillとUI metadataを初期化した。
合意したfrontmatter・五つの節でSKILL.md本文を書き、creatorの形式検査とplugin validatorが成功した。

この後の確認では、新しく書いたSKILL.mdを実際に読み、同じ担当が正常時の準備と再利用、現在の正常なクラウドへの実probeを行う。
別の一時Git repositoryでは、保存応答だけを失ったとする制御したfixtureと、既存child resultを持つfixtureで、結果を元担当へ返して保存・実行を重ねないことを確かめる。
状態APIの一時障害はmockで与え、shellとGit・probe・保存の実体は実際に使う。実環境の停止や、配布・reload後の別sessionによる自動選択の確認とは区別する。

### 適用結果（論点7）

2026-11-30、合意した構造からrecover-cloud-environmentのSKILL.mdとagents/openai.yamlを作成し、提案2のpatchどおりに既存三fileへ接続した。
編集後のskill-update-reviewとdocument-reviewを当て、追加の切り出し・未合意の修正候補なし。同じoriginのdoc-enricherも、今回の入口と役割の手間は新skillと既存規範への接続で扱えるため追加提案なし。
creatorの形式検査、plugin validator、handoff、構文・source空白検査が成功した。discussion helperは27成功・0失敗・指定fixtureを要する1skip、既存のクラウド復帰testは20成功・0失敗。
新しい本文を読んだ同じ担当で、準備の再利用と正常な実環境のprobeを行い、一回でreadyを確認した。
状態APIだけをmockした二つの一時Git fixtureでは、実probeが業務fileとGitを変えず、unknownの再開点を元担当へ返した。保存済みの提案を重ねず、既存child resultは元executor役が消費して、二重起動なしに未完部分へ戻れた。
詳細と検査側の文字列比較の訂正は[専用skillと返却の確認](../validation-007.md)へ保存した。実障害・別host・配布後のfresh sessionの選択・会話終了後の常駐まで確認したとは扱わない。
既存18のSKILL.md、think、hook、manifest、context template、監視の二つのsourceは保持した。元006はこの作業branchで適用・局所確認まで完了し、配布は全対象をまとめる後段に残す。

## 論点8: 汎用思考標準へ具体のオペレーションを持ち込まない境界をREADMEにどう明記するか

**ステータス:** 決定

**種別:** 認識齟齬

**重さ:** 一つずつ考える（波及: 中。今後think_standardsへ何を置くかと論点7の配置を規定する。確かめる手間: 中。一般の思考作法と具体の実行手順の境界を反例へ当てる。他は小）

論点7・提案1への応答で、thinkの入口を具体の環境対処の起動経路にしたことが否定され、READMEで扱わないものを明記する指示を受けた。原文と提案への評価は同論点の応答欄を正とする。
この論点ではthink_standards/README.mdに書く責務境界だけを決める。環境復帰のskillの名前・構造・起動条件は論点7に残す。

### イテレーション0（論点8）: 汎用の思考作法と、仕事を実行する手順を区別する

#### 提案0（論点8）

think_standards/README.mdへ、汎用の思考作法と仕事を実行する手順の責務境界を明記する。
「思考する対象が広い」「毎turn読む」ことを、具体のオペレーションやその起動をこの標準群へ持ち込む根拠にしない。

READMEの導入で、このREADMEが選ぶのは「この標準群のfileと、それを読む思考場面」であることへ表現を絞る。
続けて「扱うことと扱わないこと」を追加し、汎用であっても実行workflowや監視・保存・再開の操作手順は専用側が所有することを示す。
エラー対処、レビュー、専門の連携の三つで、思考の作法と実行手順・契約の違いを示す。
本文を別へ置き、thinkからその運用を起動させるだけの形も対象外とする。
具体例による思考の説明・検証は維持し、具体的か抽象的かを配置基準にしない。

変更は下の二fileに限る。READMEは内容、validatorはその契約が残ることを扱う。
既存の収録一覧・読む場面・本文001〜005は変更せず、環境復帰の入口も追加しない。
この提案への合意を、専用skillの名前や起動条件への合意には扱わない。それらは論点7の残る設計である。

| 変更先 | 変更するもの |
| --- | --- |
| plugins/tumeda-dev/docs/think_standards/README.md | 導入の参照先選択の範囲と、思考作法・実行手順の責務境界 |
| scripts/verification/validate-plugin.mjs | READMEの境界と、具体例を排除しない条件のassertion |

完全な差分は次の通り。[候補patch](../proposals/008-define-thinking-standard-boundary.patch)と同一で、本体へは未適用。

````diff
--- a/plugins/tumeda-dev/docs/think_standards/README.md
+++ b/plugins/tumeda-dev/docs/think_standards/README.md
@@ -2,9 +2,28 @@
 
 ## 導入
 
-この標準群は、議論・思考プロセスの作法を扱う。`think-through` skillからの入口であり、このrepositoryにおける思考標準の内容の正本である。何をどの場面で参照するかのハンドリング方針は、この`README.md`が持つ。
+この標準群は、議論・思考プロセスの作法を扱う。`think-through` skillからの入口であり、このrepositoryにおける思考標準の内容の正本である。この標準群のどのfileを、どの思考場面で参照するかは、この`README.md`が定める。
 
 対象は、思考・議論プロセスが絡む全場面である。ドメイン固有の判断基準（命名、architecture等）は対象外であり、対応する専用documentが持つ。
+
+## 扱うことと扱わないこと
+
+ここへ置くのは、対象や実行環境が変わっても使える、問いの立て方、根拠や案の吟味、抽象と具体の往復などの思考・判断の作法である。
+汎用であっても、仕事を実行するworkflow、tool・commandの操作、実行状態の監視・保存・再開の手順は対象外とする。
+それらは専用skill、その内部指示、又は対応する実行規範が所有する。
+
+| この標準群が扱う思考の作法 | 専用側が持つ実行手順・契約 |
+| --- | --- |
+| エラーの事象から原因を切り分け、修正案の根拠と影響を確かめる方法 | 状態APIや監視scriptを呼び、復帰を確認して中断した操作へ戻る手順 |
+| レビューの目的から観点を導き、指摘を解消すれば目的を満たせるか吟味する方法 | model・toolを選び、レビューを実行して指摘を保存・適用するworkflow |
+| 専門の役割と出力が全体へ貢献するか、受け手が仕事をできるかを考える方法 | 個別workflowの担当、request・result、保存先、状態遷移、再開の契約 |
+
+常時読まれることや、多くのskillに関係することを、実行手順やその起動の入口をここへ置く理由にしない。
+本文を外へ置き、この標準群から参照して運用処理を起動させるだけの形にも、同じ境界を適用する。
+具体例を使って思考の作法を説明・検証することは含める。具体例の有無や、抽象的な表現かどうかで配置を決めない。
+
+追加時は、その記述が改善するのは考え方・判断の仕方か、仕事を実行する操作・入出力・状態・担当の契約かを確かめる。
+両方が混ざる場合は汎用の思考作法をここへ残し、実行手順・契約はその担当へ分ける。
 
 ## この標準群の引き方
 
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -794,6 +794,15 @@
 ];
 for (const relativePath of thinkStandardsFiles) {
   requireExists(relativePath);
+}
+// 汎用の思考作法を、具体のオペレーションの共通起動口へ変えない。
+for (const expected of [
+  "## 扱うことと扱わないこと",
+  "汎用であっても、仕事を実行するworkflow、tool・commandの操作、実行状態の監視・保存・再開の手順は対象外とする。",
+  "本文を外へ置き、この標準群から参照して運用処理を起動させるだけの形にも、同じ境界を適用する。",
+  "具体例の有無や、抽象的な表現かどうかで配置を決めない。",
+]) {
+  requireText(thinkStandardsPath("README.md"), expected);
 }
 requireText(thinkThroughSkill, "docs/think_standards/");
 forbidText(
````

この文面でREADMEと対応する検査を更新してよいか。修正があれば、境界または文面の該当箇所を指摘する。

#### 検討記録（論点8・イテレーション0）

##### 診断: 読まれやすい入口を、処理を起動する入口へ転用した

READMEは現在、思考・議論の作法を対象とし、命名やarchitecture等のdomain固有基準を対象外としている。
前案はこの対象を読みながら、既存の常時適用を具体の環境準備の起動に流用した。
本文を別群へ置けばよいと考え、思考標準にその実行を始めさせる責務を増やした点を見落とした。
「何を置くか」だけでなく、「外部の処理をここから起動させていないか」も境界へ含める必要がある。

##### 判断: 境界が既存の汎用作法を壊さず、環境復帰の混入を止めるか

###### 必要条件と確かめる対応

汎用の思考・判断の順序と方法を扱い、具体の仕事を実行する手順や実行契約は扱わないことを明確にする。
具体例を使った思考の説明・検証は維持し、抽象語だけに薄めたり、専門の連携を考える汎用原則まで排除したりしない。
「多くのskillで使う」「常時読まれる」を配置理由にする抜け道を塞ぎ、参照だけで運用処理を起動させる形も同じ基準で扱う。
環境障害の原因をどう切り分けるかと、実際の監視toolをどう呼んで元の操作へ戻すか、汎用的にレビューの目的と根拠を吟味することと、特定model・toolを呼ぶreviewのworkflow、専門の受渡しを考える原則と個別request/resultの契約へ当てて候補文を選ぶ。


###### 選んだ文面と、採らない限定の仕方

既存の「domain固有の判断基準は対象外」だけでは、環境監視のように複数repositoryで共通に使う実行手順が対象外と読み取れなかった。
今回の文面は、汎用性に加えて「思考・判断の作法か、仕事を実行する操作や契約か」を判定する。
環境障害の原因をどう切り分けるかは思考標準、実際の状態API・監視scriptの呼出しと復帰操作は専用側へ分けられる。
レビューの目的や指摘集合の十分性の吟味も思考標準に置けるが、特定modelを使って実行・記録・適用する工程はreview側が持つ。
専門の協調を考える原則も残せるが、個々のrequest/result・writer・再開位置の契約は該当workflowが持つ。

「具体例を含むものを排除する」は、既存の抽象と具体の往復を壊すため採らない。
「実行手順の本文さえ別fileなら、thinkが入口を持ってよい」も、直前の提案1と同じ逸脱を許すので採らない。
READMEの一般則と三つの対照例で示し、同じ禁止を全SKILL.mdや各思考標準へ配らない。

###### 候補の確認と、残ること

二fileのpatchは現行HEADへの適用確認に成功した。隔離したcheckoutで候補を適用し、plugin validator、validatorのJavaScript構文、候補のgit diff --checkが成功した。
差分はREADMEとvalidatorの二fileだけで、正本のplugin・script・README本体はこのturnでは未変更である。
document-reviewの観点を当て、配置を判断する読者が、扱うもの・専用側へ戻すもの・具体例の扱いを対照で読み分けられることを照合した。
思考の中身を薄めず、環境復帰の実装先を決めたことにもしていない。今回の確認は同じ担当による候補の文書確認であり、独立agentや実障害からの復帰の検証ではない。

合意後はこの二fileへ適用し、実物を確認する。論点7の次案では、この境界を前提に専用skillを含む実行側の所有者を比較する。
専用skillに名前を付けただけでは事前準備や障害時の起動は解けないため、正常時の準備、障害時の発見・起動、環境外のtoolの所在、元作業の照合へ戻すところまでをその案で具体化する。

#### 提案0へのフィードバック（論点8）


**結果:** 提案0のREADMEと対応する検査の変更へ合意。

> ok

直前に示した論点8・提案0への明示合意として保存する。環境復帰の専用skillの新設や論点7の未提示案への合意には広げない。

### 決定（論点8）

think_standards/README.mdへ、汎用の思考・判断の作法と、仕事を実行するworkflow・tool操作・実行状態の監視・保存・再開の手順の責務境界を、提案0の完全diffで明記する。
常時読まれることを運用処理の起動の入口を持つ理由とせず、本文を外へ置き参照から運用処理を起動させるだけの形にも同じ境界を適用する。
具体例を使った思考の説明・検証は維持する。READMEと対応するvalidatorだけを変え、既存の001〜005や個々のSKILL.md、環境復帰の入口は変えない。
環境復帰の具体の実行側は論点7で再検討する。


### 適用結果（論点8）

2026-11-30、提案0のpatchどおりにREADMEとvalidatorの二fileへ反映した。thinkの新しい境界を実物で読み、原因究明・レビュー・専門の連携の対照と、具体例を維持する条件を確認した。
plugin validator、task-design handoffの検査、validatorの構文、sourceのgit diff --checkが成功した。
discussion helper自己testは27成功・0失敗・指定fixtureを要する1skip。クラウド復帰の既存回帰testは20成功・0失敗。
同じoriginのdoc-enricherを提案modeで当てた。thinkを具体の運用入口にした手間はREADMEの境界と対照で対処でき、同じ禁止の他fileへの複製は不要のため追加提案なし。
個々のSKILL.md・hook・manifest・監視scriptは変えていない。作業branchへの適用・局所確認までで、未配布。


## 論点9: Codexで設計の進め方自体が未決な時、どう合意と局所検証を挟むか

**ステータス:** 決定

**種別:** レビュー指摘

**重さ:** 一つずつ考える（波及: 中。Codexのtask-designが各層へ進む条件と進め方の変更を規定する。確かめる手間: 中。既存の設計loop・discussion・execution roadmapとの境界へ当てる。他は小）

元の保留007を扱う。論点7は元006の環境復帰であり、この論点とは別である。
元の依頼で、利用者は次のように指示した。

> codexでtask-designする時に限り、雲を掴むような茫洋な抽象的なことを決めるときには、進め方を決める論点を作ってほしいということ。1つの論点ではなく、今回だったら、abcで進めるという全体の進め方、aについての進め方、bについて、aと混ぜてbの表層の進め方、bの実質の進め方について分けること。最後に検証1本通すのではなく、小さなブロックで完結したら検証通して、安定性のある確定したブロックを増やして最後に検証でちゃぶ台返ししないようにすること。つまりは、進め方が自明じゃない時に進め方自体を論点とするって言うこと。進め方自体に軌道修正があったら、新しいイテレーション立てて。そうすれば同じ論点で話が進まず堂々巡りになったり、一気に話を詰め切ってないのに進めようとするとかもなかったはずだから。こう思うと、今回ってロードマップにすればよかったかもって思った。

このturnの「ok」は元007の検討を進める指示として扱い、未提示の修正文面への合意にしない。
Codex限定、進め方の判断を必要な層・まとまりで分けること、各小ブロックの局所確認、進め方の修正を新しいiterationへする要求を保持する。
元008の「小さくても整合したブロック」の一般原則や、元010のレビューケースの設計まで今回へ混ぜない。

### イテレーション0（論点9）: 既存の外側設計loopへ、進め方の判断を明示して接続する

#### 提案0（論点9）

元007の要求を、Codex限定のtask-designの内部手順として接続する。
進め方が未決なまま初稿・骨格・次の詳細へ進まず、全体と今の層・まとまりの進め方を合意し、まとまりごとに確かめてから続ける。
thinkやfacilitate-discussionの共通仕様へ今回の操作手順は追加しない。

##### 進め方の未決を、設計内容の未決と分けて扱う

対象は、次の判断の順序・詰める深さ・検証するまとまりを、依頼・既存の合意・規範から定められず、その選び方によって設計内容や先へ進む条件が変わる時である。
Codex以外と、進め方が既に明確な変更には追加の進め方の論点を作らない。通常の設計内容のTBDは、これまでどおり既存loopで扱う。

task-designが、次の判断に必要な材料と仮の段取りを作り、facilitate-discussionへ進め方の判断として渡す。
全体の進め方と、今の層・まとまりをどこまでどう詰めるかは、独立に変わる判断として分けて依頼する。
複数の判断はまとめて渡し、論点・親子・重さ・一往復の組・iterationの管理はfacilitate-discussionに委ねる。
元のABCという層名、三層という数、全作業共通の固定順序は導入しない。

進め方案では、そのまとまりで出す候補と比較の仕方、到達する深さ、渡す成果と使う側、確かめる具体の仕事、次へ進む条件が読めるようにする。
欄を並べただけの共通checklistにせず、例えばスキル群の分担を決める段階なら、一件の具体の入力から出力を作り、その出力を次の工程の入力として使って、受け手が不足を補作せず自分の仕事をできるかまで確かめる。
個々の本文を完成させる深さと、分担の全体図を選ぶ深さは同じにしない。次の層で決める内容は未決として残し、その層の合意を設計全体の完成へ読み替えない。

##### 小さなまとまりで確認し、変更があれば影響範囲へ戻す

検証単位は進め方の提案で具体化し、合意したまとまりが成立した時点で確認する。一つの論点ごとに重い検証を固定するものではない。
設計段階なら実際に作った入出力例や成果物を次の仕事へ通す。動かす必要がある事実は既存の技術検証実装や段階設計の契約へ渡し、本番操作の権限を増やさない。
結果から、その段階で成立したこと、残る不足、次に使える根拠を保存し、確認できないものを安定した確定部分に数えない。
局所確認は、後段の全体確認の代わりではない。全体確認が最初の実質的な検証になる進め方を避ける。

進め方に修正が入れば、同じ判断の変更は同じ論点の新しいiterationへ、別の判断は同skillのscope判定へ渡す。
何を変え、どの下位判断・確認が影響を受けるかを特定し、そこへ戻る。無関係な確認済み部分は維持する。
確認済みを永久に変更禁止にせず、新しい事実で前提が変わった部分は再評価する。

##### 配置と、新しい内部指示の構造

task-designの同じownerが読む内部指示を一つ作る。別のskill・別agent・進捗台帳は作らない。

```text
plugins/tumeda-dev/skills/task-design/
├── SKILL.md                     初稿前と途中の進め方変更から条件付きで読む
└── codex-design-process.md       新設。進め方の合意と局所確認の実行手順
scripts/verification/
└── validate-plugin.mjs           入口と新しい内部指示の契約を検査
```

新しいcodex-design-process.mdは次の構造へ合意してから本文を作る。

```text
# Codexで設計作業の進め方を合意する
├── ## 適用する場面と、元の手順へ返す条件
│   └── Codex限定と上記の未決条件を判定する。明確な段取りは再利用する。
│       初稿前は受領した依頼・目的・制約を使い、design未作成と示す。
│       元作業の同定と既存のhandoff gateを先に保ち、下位を先書きして材料を作らない。
├── ## 進め方の判断を分けて議論へ渡す
│   └── 全体と現在の層の判断を分け、仮の段取りと根拠を作る。
│       発散・比較・収束の方法、到達する深さ、局所確認と次の入口を具体に提案する。
│       論点とiterationの管理を複製せず、facilitate-discussionへまとめて渡す。
├── ## 小さなまとまりで確かめ、次へ進む
│   └── 合意した単位の成果を具体の仕事へ通し、次の仕事で使えるかを見る。
│       結果と不足を保存し、当該段階の確認を終えた部分から次へ進む。
│       最終の全体確認と、技術検証・本番実行の権限を保つ。
├── ## 進め方が変わった時に合意を更新する
│   └── 同じ判断の変更を同じ論点の新しいiterationへ渡す。
│       影響する範囲を確認し直し、無関係な確認済み部分は維持する。
└── ## 確定した結果を元の設計loopへ返す
    └── 段取りの提案・応答・履歴は同じdiscussionを正本にする。
        設計へ影響する確定事項と確認結果だけをdesignへ反映して元loopを続ける。
        この段取り図をexecution roadmapへ自動変換せず、必要時は3-5とStep 5へ返す。
```

設計の段取りを、作るものの完成後の業務workflowへ混ぜない。design templateに新しい必須章は足さず、別の段取りfileも作らない。
実行して初めて確定する土台が必要な場合は既存3-5、子design loopが必要なcompositeの場合は既存のroadmap設計へ接続する。

##### 既存二fileの完全な変更

初稿前と、途中の進め方の変更から同じ内部指示へ接続する。[候補patch](../proposals/009-codex-design-process-existing-files.patch)と次は同一で、本体へは未適用。

````diff
--- a/plugins/tumeda-dev/skills/task-design/SKILL.md
+++ b/plugins/tumeda-dev/skills/task-design/SKILL.md
@@ -516,6 +516,9 @@
 
 ### Step 1. 初稿（TBD 込み）を作る
 
+Codexで設計の進め方が自明でない場合は、初稿や骨格を具体化する前に[codex-design-process.md](codex-design-process.md)を読む。
+全体と現在の層・まとまりの進め方を合意し、その手順で局所確認しながらこの設計loopへ戻る。進め方が明確なら追加の議論を作らない。
+
 `templates/design.md`と`templates/outcome-sections/catalog.md`を完全に読む。catalogから今回変わる対象に必要なoutcome sectionを一つ以上選び、選んだfileも完全に読んで、task-design全体で一つの完成後の姿としてdesign.mdを初稿する。
 - 合意済みの上位から一意に導ける部分だけ書く。思いついているだけの下位は、案ではなく `TBD:` として残す
 - 未合意の部分は `TBD: （何が未合意か）` の形で残す
@@ -562,6 +565,7 @@
 ### Step 3. 未解消の設計判断を解消する
 
 これはtask-designが所有する外側の設計loopである。discussionを選んだ後の提案、論点、iteration、feedback routing、合意は`facilitate-discussion`の内側loopであり、ここへ複製しない。
+Codexで途中の進め方が未決又は変更を要する時は、[codex-design-process.md](codex-design-process.md)へ戻り、進め方の合意と影響するまとまりの確認を終えてから続ける。
 
 1. `design.md`と合意済み設計を読み、残る設計上の不確実性を取り出し、それぞれに次の2〜4を当てる。解消すると下位判断を最も多く確定できるものから扱う。
 2. 選んだ不確実性（未決の判断、または作業中に気付いた不備）が今の作業の目的の内にあるかを、[`work_scope.md`](../../docs/development_standards/development_flow/work_scope.md) で判定する。判定の中身は同 file が正本であり、ここへ写さない。
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -1047,6 +1047,24 @@
 requireText(skillPath("README.md"), "**recover-cloud-environment**");
 forbidText(thinkThroughSkill, "recover-cloud-environment", "環境復帰をthinkの起動入口にしない");
 forbidText(thinkStandardsPath("README.md"), "[共通の待機・復帰確認]", "却下された環境復帰の共通入口");
+
+// Codexで進め方自体が未決な時だけ、task-design内で合意と局所確認を行う。
+const codexDesignProcess = skillPath("task-design/codex-design-process.md");
+requireExists(codexDesignProcess);
+requireText(taskDesignSkill, "初稿や骨格を具体化する前に[codex-design-process.md](codex-design-process.md)を読む。");
+requireText(taskDesignSkill, "Codexで途中の進め方が未決又は変更を要する時は、[codex-design-process.md](codex-design-process.md)へ戻り");
+for (const expected of [
+  "# Codexで設計作業の進め方を合意する",
+  "## 適用する場面と、元の手順へ返す条件",
+  "## 進め方の判断を分けて議論へ渡す",
+  "## 小さなまとまりで確かめ、次へ進む",
+  "## 進め方が変わった時に合意を更新する",
+  "## 確定した結果を元の設計loopへ返す",
+]) {
+  requireText(codexDesignProcess, expected);
+}
+forbidText(thinkThroughSkill, "codex-design-process.md", "設計の具体の段取りをthinkへ起動させない");
+forbidText(thinkStandardsPath("README.md"), "codex-design-process.md", "設計の具体の段取りをthinkへ起動させない");
 
 const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
 requireText(runtimeProfiles, "## 推論強度の基準");
````

##### 合意後の作成と確認

合意した構造で内部指示を作成し、skill-creatorの更新作法、skill-update-reviewとdocument-reviewを当てる。
既定検査に加え、多層の抽象的な設計・進め方が明確な変更・途中の段取り訂正を小さく通し、同じ表層の議論を重ねたり、確認前に次の層へ進んだりしない戻り先を確認する。
実行用roadmapとhandoffの既存gateを壊していないことも確かめる。

このCodex限定の内部手順と入口を採用してよいか。本文は合意後に作成し、実物を確認する。

#### 検討記録（論点9・イテレーション0）

##### 調査: 既存の不確実性解消とroadmapで、原の失敗を既に防げるか

###### 問い・探索先・方法

先行してtask-design/SKILL.mdのdiscussionの起動と返却、Step 1のTBD、Step 3の外側loop、roadmap-design.mdの選択条件を読んだ。
これらには進め方も不確実性として扱える受け口と、decisionごとの再評価がある。その存在だけで、設計作業の進め方を明示合意し小ブロックで検証できるかを続けて確かめる。
対象はtask-designの本体と内部指示、既存のdesign template、facilitate-discussionのdecision境界・iterationと中断復帰、関連する検証と作業範囲の標準に絞る。
実際の起動位置、何を渡して何が戻るか、局所確認の証拠と次の層へ進む条件、進め方の変更を記録する場所を照合する。
多層で抽象的な設計、既に進め方が明確な局所変更、途中の進め方の訂正、実行結果を得なければ次を決められない段階設計を対照にする。
型としての追加か、既存の経路への接続で足りるかを判定し、実行用roadmapを設計中に無条件で作る変更にはしない。


###### 既にあるものと、今回の不足

§4とStep 1は設計上のTBDをfacilitate-discussionへ渡せる。Step 3は、decisionの即時反映・変更の分類・全体再評価を持つ。
従って論点管理の新機構を作る必要はなく、task-designが自分で論点番号やiterationを管理する変更も不要である。
しかし現行は、何を作るかの設計判断をそのloopへ流すことが中心で、どの層をどの深さまで詰めて何で確かめるかという設計作業の進め方を、未決の判断として取り出す入口が明記されていない。
また、設計中に反映した変更のvalidationはあっても、まだ本体へ適用しない設計のまとまり自体を具体に通して、次の層へ進めるかを見る手順とは分かれている。

3-5は、実行によってしか得られず、後続の土台として残るものが必要な時の段階設計を扱う。
roadmap-design.mdは、二つ以上の子design loopを必要とするcompositeのexecution planであり、単に議論が抽象的・長いという理由で選ぶものではない。
今回の進め方の合意を、design合意後のexecution planを先に作る理由や、同じscopeの子task-designを増やす理由にはできない。

既存のdesign templateは完成後の姿と合意済みの変更を正本にし、discussion履歴を複写しない。
従って設計の段取りの合意は同じtask-design-discussion.mdへ保存し、設計判断へ影響する確定事項・確認結果だけをdesignへ反映する。別の進捗台帳や新しい必須章をtemplateへ足さない。

##### 判断: 既存のownerとloopを保ち、Codex条件付きの内部手順へ切り出す

###### 必要条件と配置を確かめる対応

進め方が明確な局所変更へ余分な合意を増やさず、進め方が未決な作業では、初稿・骨格・次の詳細へ進む前に判断を止めて合意へ戻せる必要がある。
全体の進め方と、今扱う層・まとまりの進め方は、独立に変更しうる判断としてfacilitate-discussionへまとめて渡す。元のABCという呼称や層数は型へ固定しない。
同じ進め方を変えた時は過去案を上書きせず同じ論点の新しいiteration、別の判断なら同skillのscope判定へ委ねる。
まとまりができた段階で、選んだ役割・入出力や成果物を具体の仕事へ通し、必要な確認を終えてから次へ進む。欄が埋まったことだけを確認にしない。

skill-update-reviewの設計時の判断として、この工程は、設計の段取りを判断する入力、未合意・合意済み・局所確認後の戻り先、進め方の訂正という改訂理由を持つ。
本体の長い外側loopへ手順を抱え込ませず、同じtask-designのcodex-design-process.mdへ置く案を選ぶ。
ownerはtask-designのままで、discussionへ渡す内容と返ったdecisionの使い方を所有する。現在の独立したcaller要求がないため、新しい汎用skillにはしない。
thinkはこの作業を考えるための一般作法として使うが、今回の起動・記録・局所検証の操作手順はthinkへ追加しない。

##### 検証: 必要な時にだけ進め方の合意と局所確認へ入るか

###### 方法と合格条件

候補は新しい内部指示の構造と、SKILL.mdの二つの入口・validatorの完全な差分として示す。
新規fileはoutlineへ合意してから作る。既存fileのpatchは現行HEADへの適用可能性と、隔離した候補の構文・空白を確かめる。
多層の設計、進め方が既に明確な変更、途中の段取り訂正、実行後でなければ次を確定できない作業を机上で通し、未合意の下位へ先行しないことと、独立した既確定部分までやり直さないことを確認する。
新内部指示を実行したagentの検証は合意後に残し、入口とoutlineの確認をその動作証明とは呼ばない。


###### 候補の当てはめと、採らなかった方法

多層のスキル群を設計する例では、全体の分担を選ぶ深さと各工程の内実を詰める深さを別に判断し、前者の合意だけで後者を終えたことにしない。具体の出力を次工程に使う確認が、最終一周まで遅れることも避けられる。
進め方が明確な局所変更では追加の段取り論点を作らず、通常の設計TBDだけを扱う。
途中で分担案の作り方を変える例では、旧案への応答を残して同じ方法判断の新iterationへ戻り、影響しない確定部分まで白紙にしない。
基盤を実行しなければ詳細を決められない例では、設計中の段取り図だけで実行を始めず、既存3-5とexecution planのgateへ返す。
これらは提案への机上の照合であり、新しい内部指示を実行した独立agentによる動作検証ではない。

既存TBDの一般則だけで追加なしにする案は、進め方をTBDとして発見する入口と、設計のまとまり自体の局所確認が明示されないままになるため採らない。
本体へすべての新手順を書く案も同じ動作は表せるが、進め方の判断・合意・確認・訂正を長い本体へ抱え込む。読む条件と返却を持つ内部指示へ分ける案を選んだ。
独立skillの新設は現在の独立callerの要求がなく、親であるtask-designの設計loopから切り離す理由がないため採らない。
抽象的な設計すべてに一律のroadmapを要求する案も、既存のcomposite判定と異なるため採らない。

###### 保存した版の確認結果

既存二fileのpatchは現行HEADへの適用確認と隔離checkoutへの適用が成功し、候補の空白とvalidatorの構文検査も成功した。
SKILL.mdのfrontmatterは不変で、初稿前・途中の変更の二つの条件付き参照だけを追加する候補である。
新内部指示はまだ作成せず、plugin本体へも適用していない。新fileを要求する全体validatorや、agentの実行を通したとは報告しない。
文書の観点では、原のCodex限定、分ける方法判断、局所確認、訂正時のiterationを、構造と既存fileの変更へ対応させた。
内部指示へ新しい独立state正本を置かず、facilitate-discussionへ論点管理を返す構造を確認した。新fileの実物のreviewと動作確認は合意後に残す。


作業記録三fileのローカルlink34件を実解決し、問題はなかった。提案の埋込み差分は候補patchと一致し、論点1〜8の本文はbyte単位で保持した。
新論点との間の空行だけを追加し、正本sourceの差分はない。記録のfence外の空白と、差分文脈の空行を除くgit diffの検査も成功した。

#### 提案0へのフィードバック（論点9）


**結果:** 提案0のCodex限定の内部手順・構造と、既存二fileの入口・検査の変更へ合意。

> ok

直前に示した論点9・提案0への明示合意として保存する。本文は合意した五節で作成し、実物をreviewして確認する。

### 決定（論点9）

Codexで次の判断の順序・詰める深さ・検証するまとまりが未決で、その選び方が設計内容や先へ進む条件を変える時、task-designのcodex-design-process.mdを読む。
全体と現在の層・まとまりの進め方を分けてfacilitate-discussionへ渡し、合意した小さなまとまりの成果を具体の仕事へ通してから次へ進む。
進め方の変更は同じ判断なら同じ論点の新iteration、別判断なら同skillのscope判定へ渡す。影響する部分を確認し直し、無関係な確定部分は維持する。
段取りの履歴は同じdiscussionを正本にし、designへは設計に影響する確定事項と確認結果だけを返す。進め方が明確な変更・Codex以外への追加の方法論点は求めない。
新内部指示を合意した五節で作成し、提案0のpatchどおりSKILL.mdの二つの入口とvalidatorへ接続する。think・共通discussion仕様・design template・execution roadmapの選択条件は変えない。
本文のreviewと、合意したケースの小さな確認まで行う。配布は他の保留対応とまとめる後段に残す。


### 適用中の確認（論点9）

提案0への合意を保存して既存二fileのpatchを適用し、合意した五節でcodex-design-process.mdを作成した。
編集後のskill-update-reviewのため、task-design/SKILL.md全体と、既存四つの内部指示・新内部指示を通読した。
新しい手順は同じtask-designの段取り判断を所有し、discussionと実行用planの状態を複製しない構造で、追加の切り出し候補なし。
文書reviewでは、初稿前に進め方へ合意した後、まず元の初稿・骨格を作り、そのまとまりができた時点で局所確認する順序を、返却節でさらに明示する。成果がない初稿前に局所確認完了を要求するように読める循環を避けるためで、合意した起動・確認条件は変えない。

確認は、sourceを読んだ同じ担当による小さな机上実行として行う。fresh agentや利用者の実応答による検証とは扱わない。
多層の抽象的な設計では、全体の進め方と今の層の進め方を分け、仮の応答を検証fixtureと明示して、具体の受渡しを作り、次の仕事ができるかを確かめる。
明確な変更では追加の方法論点なしに戻れるかを、途中の方法変更では同じ論点の新iterationと影響範囲への戻り先を確かめる。
元のユーザー合意・本体のtask-design-discussion.mdへ架空の応答を混ぜず、fixtureの判断を検証記録の中へ明確に分ける。


机上演習の入力は「申請の受付・不足確認・担当への引渡しを支援する仕組み」で、層の順序・詰める深さ・確認単位をまだ合意していないものとする。
初稿前に全体の進め方と現在の受渡し一件の進め方を分け、検証用の想定応答を明示して先の本文設計を止める。方法合意後だけ一件の出力を作り、次の担当が不足を補作せず利用者へ補完依頼できるかを確認する。
最初の出力に宛先がなければ局所確認で止め、元の入力から宛先を出力へ渡して受渡しを成立させる。後から入力の作り方を変える想定訂正を入れ、同じ方法論点の新iterationへ戻り、影響しない全体の合意を維持する。
別の対照として、進め方は確定しているが値の必須性だけが未決なAPI変更、同じ抽象作業をClaudeが扱う場合、実行後にしか詳細が決まらない基盤の作業を当てる。
これは架空テーマの機能追加ではなく、新しい内部手順で戻り先・保存・次へ進む境界を扱えるかの確認である。


### 適用結果（論点9）

2026-11-30、合意した五節でcodex-design-process.mdを作成し、承認patchどおりSKILL.mdの二つの入口とvalidatorへ接続した。
編集後の本体全体と内部指示を読み、skill-update-reviewとdocument-reviewを当てた。追加の切り出し候補なし。初稿前の合意から成果作成・局所確認へ進む返却順序を、合意した意味の範囲で明記した。
creatorのquick_validate、plugin validator、task-design handoff、構文・source空白の検査が成功した。discussion helperは27成功・0失敗・指定fixtureを要する1skip、既存のクラウド復帰testは20成功・0失敗。
新しい本文を読んだ同じ担当の机上演習では、全体と現在の層の方法判断を分け、次担当が仕事をできない出力を局所確認で止め、同じ受渡しへ戻せた。方法の訂正は同じ論点の新iterationへ戻し、未合意の変更を進めず、全体の合意は維持した。
進め方が明確なAPI変更、Codex以外、実行後にしか次を決められない基盤の対照も当てた。これはfresh agentの自然な起動や長い実議論の実証ではない。
詳細と具体の入出力は[009の確認結果](../validation-009.md)へ保存した。同じoriginのdoc-enricherは、新内部指示と入口で今回の手間を扱えるため追加提案なし。
元007は作業branchで適用・局所確認まで完了。think、共通discussion仕様、design template、実行planとhandoffの既存契約は保持した。配布は他の対象とまとめる後段に残す。


## 論点10: 将来の不足を許しながら、作成済みのまとまりの整合性をどう保つか

**ステータス:** 決定

**種別:** レビュー指摘

**重さ:** 一つずつ考える（波及: 中。段階的に設計・作成した部分を完了とする基準と、変更時の切分けに関わる。確かめる手間: 中。未提供の機能と現に約束した役割の不成立を、具体例と対照へ当てる。他は小）

元の保留008を扱う。元007のCodex限定の進め方とは分け、今回はCodexだけへ限定しない。
元の依頼で利用者は、次のように指摘した。

> 最初に作るものは最後から見たら足りてなくても全然良いけど、作ったブロックについては整合性保っておいてってこと。

> a,b,cってモジュール作って、分担して、将来から見て足りなくても、それぞれの中で自分の役割持って整合性持ってれば安定したモジュールとして以降の変更を重ねられるから、安定したモジュールであることは大事。

> これの何がいけないって、問題特定ができない。想定外の動きをした時に内訳を見てみたら、ここの部品のアウトプットが意図しなかったり、上手く動いてないと、「今回起きた想定外」以外を立て直さなければいけなくなる。小さくても安定してれば、気になったところだけ変えて、それでまた全体の整合性をつければ良い。

現在の「上限回復した」は作業を再開する指示であり、この論点の未提示案への合意ではない。
小さく始めること、作成済みの役割と接続の整合性、想定外を切り分けて影響する所へ変更を戻せることを扱う。
全機能を初回に揃える要求、変更禁止の固定、架空例だけの修正、独立した進捗台帳の追加へは広げない。

### イテレーション0（論点10）: 完了した部分の約束と実態を一致させる基準を置く

#### 提案0（論点10）

元008への対応として、段階的に作る成果物について「将来の能力は足りなくてもよいが、完了したとする部分は現在の約束と実態が一致している」という開発上の基準を置く。
部品の内側だけでなく、隣へ渡した結果で次の仕事が成立する所までを確認し、その確認済みの約束を次の変更と問題の切分けの土台にする。
今回はCodex限定にしない。

##### 小さく作ることと、不整合を残すことを分ける

作るまとまりが今何を引き受け、何はまだ提供しないかを、その段階に合う具体性で定める。
まとまりは仕事の意味と受け手から選び、全関数・全fileへ個別の仕様書や検証票を要求する基準にはしない。
制約や損失を理解して合意した小さいscopeは許す。一方、いま引き受けた役割を果たせないのに、将来の部品や上位担当が後で補うことを前提に完成とはしない。
役割・入力・結果・失敗時の扱いを現在の作成物で確かめる。構想・設計段階で確かめた範囲と、実装が動く保証も区別する。

例えばemailだけで通知する版は、SMSが未提供でもその範囲を明示して作れる。
しかしemailの送信失敗を成功と返し、次の担当が毎回元データや外部の実態を調べ直さなければ結果を使えないなら、現在の通知部品の約束が成り立っていない。
同じく受付と審査を分担したworkflowで、どちらも相手が判断すると思って未処理の案件を放置する状態は、両担当の文書が存在しても完成としない。

確認では、部品単体が約束した結果を出すことと、その結果を受け手が自分の仕事に使えることの両方を見る。
正常な一例やfieldの存在だけでなく、その役割の保証を崩しうる不足・失敗・境界の具体例へ通す。
その場で受け手が不足を補作して動いたものを、提供側の安定性へ数えない。全体の仕事を欠かさず、必要なら分担・scopeを設計へ戻して変える。

##### 想定外の時に、今回の変更と土台の不成立を混ぜない

想定外が起きたら、実際の入力と各境界の結果を現在の約束へ照らし、どこから食い違うかを特定する。
内部の修正で約束が保たれるなら、その境界と影響する動きを確認する。
約束自体を変えるなら、利用側・設計・文書・確認へ追随させ、周囲の古い前提を残さない。
既存の不整合を見つけた時に拾うか切り出すかは、work_scope.mdの既存判断へ返す。今回の話を理由に全てを別件へ回したり、全土台を一律に作り直したりしない。

安定は変更禁止という意味ではない。確認した条件と結果を既存のdesign・公開契約・test・成果物・検証記録へ残し、変えた部分とその影響を確かめて次を積む。
このための新しい全件共通の台帳、固定schema、中央管理agentは作らない。

##### 新しい標準の配置と構造

開発の成果物を完了とする基準なので、development_standards/development_flowへincremental_consistency.mdを新設する。
新しい群は作らない。thinkや個々のSKILL.mdへ同じ基準を配らない。

```text
plugins/tumeda-dev/
├── docs/development_standards/
│   ├── README.md
│   │   └── 一覧へ一行追加。新file作成後の件数・総量・内訳を実測で追随
│   └── development_flow/
│       └── incremental_consistency.md          新設。整合性の基準の正本
└── skills/task-design/
    └── tasklist-design.md                     既存phase分割から正本を参照
scripts/verification/
└── validate-plugin.mjs                        正本と読む入口を検査
```

新しい標準は次の構造へ合意してから本文を作る。

```text
# 段階的に作る時の整合性
├── ## 完了させるまとまりと、現在の約束を定める
│   └── その段階の役割、引き受ける入力・結果・失敗、隣との境界を具体にする。
│       設計・実装の成熟度を分け、現在の未提供範囲を示す。
├── ## 将来の不足と、現在の不整合を分ける
│   └── 合意した能力限定と、今引き受けた仕事の不成立を対比する。
│       未来の部品や上位の補作を完成理由にせず、必要な分担・scopeの変更へ戻す。
├── ## 内側と受渡しの両方を確かめる
│   └── 単体の約束と、実際の結果で次の担当が仕事をできることを確かめる。
│       不足・失敗・境界から、その役割を壊しうる具体例を選ぶ。
├── ## 想定外を切り分け、変更した約束の影響を確認する
│   └── 実際の入力・境界の結果から不一致を追い、今回の回帰と先行不整合を分ける。
│       内部の修正と契約変更で再確認の範囲を変え、scope判断は既存標準へ返す。
└── ## 確認した小さな完了を、次の変更の土台にする
    └── 条件・約束・確認結果を既存の成果物と記録へ残す。
        影響しない部分を活かしつつ、前提が変わった所を再評価する。
        局所の確認を全体成立の証明や永久固定へ広げない。
```

既存のworkflow・caller contract等の完成後の姿のsectionは、具体の担当・状態・呼出し方・保証の正本として保つ。
新標準へその内容を複写せず、現在の約束を作り確かめる時の共通基準を置く。

##### 読む入口と、既存三fileの差分

task-designは設計前に開発標準を読む既存の契約を使う。各phaseを作る時にはtasklist-designの既存の分割基準からこの正本を参照し、DoDと確認方法へ反映する。
executor等の全SKILL.mdへ新しい起動文や基準を追加する変更ではない。

[候補patch](../proposals/010-incremental-consistency-existing-files.patch)と次は同一で、本体へは未適用。

````diff
--- a/plugins/tumeda-dev/docs/development_standards/README.md
+++ b/plugins/tumeda-dev/docs/development_standards/README.md
@@ -11,6 +11,7 @@
 - **development_flow/** — 開発の進め方の判断基準。
   - [branch_pr_issue.md](./development_flow/branch_pr_issue.md) — branch・PR・issue の対応と、merge が何を終わらせるか。
   - [work_scope.md](./development_flow/work_scope.md) — 作業中に出た判断や気付いた不備を、今の作業で扱うか。作業の目的の内外の判定と、目的の外の不備を拾うか切り出すか。
+  - [incremental_consistency.md](./development_flow/incremental_consistency.md) — 段階的に作る時、将来の不足と作成済み部分の不整合を分け、現在の役割・受渡し・変更の影響を確かめる。
   - [version_upgrade.md](./development_flow/version_upgrade.md) — runtime・framework・library の version を、複数の版をまたいで上げる進め方。上げる前に基準を作り、一つの段には一種類の変更だけを入れ、大きく上げて動かない時だけ SemVer の上の桁から刻む。
 - **infrastructure/** — 基盤（cloud の resource とその構成、環境の分け方）の作り方の判断基準。
   - [log_retention.md](./infrastructure/log_retention.md) — ログをどれだけ残すか。application のログは無期限に残し、cloud の service が自分で持つログは service と一緒に消えてよい。
--- a/plugins/tumeda-dev/skills/task-design/tasklist-design.md
+++ b/plugins/tumeda-dev/skills/task-design/tasklist-design.md
@@ -68,6 +68,7 @@
 ### phase分割の方針
 
 - **MUST**: incremental developmentを基本とし、各phaseを独立して完結・検証できる変更単位にする。phase完了時に、そのphaseの変更だけをDoDで検証できなければならない。
+  - 完了とするまとまりの内外の整合性は[段階的に作る時の整合性](../../docs/development_standards/development_flow/incremental_consistency.md)で判定し、各phaseのDoDと確認方法へ反映する。
 - 良い分割: `準備 → 一覧機能（完結） → 新規作成機能（完結） → 編集機能（完結） → 品質check → documentation review`。
 - 悪い分割: `backend実装 → frontend実装 → test`。layerを横切る分割は一つの利用者操作を分断し、独立した検証単位にならないため原則禁止する。
 - **MUST**: 各phaseのDoDを「ユーザーが一つの操作をした時、何を確認できるか」の形で書く。
--- a/scripts/verification/validate-plugin.mjs
+++ b/scripts/verification/validate-plugin.mjs
@@ -1065,6 +1065,22 @@
 }
 forbidText(thinkThroughSkill, "codex-design-process.md", "設計の具体の段取りをthinkへ起動させない");
 forbidText(thinkStandardsPath("README.md"), "codex-design-process.md", "設計の具体の段取りをthinkへ起動させない");
+
+// 将来の不足を許しても、完了した部分の現在の約束と実態は一致させる。
+const incrementalConsistency = docPath("development_standards/development_flow/incremental_consistency.md");
+requireExists(incrementalConsistency);
+for (const expected of [
+  "# 段階的に作る時の整合性",
+  "## 完了させるまとまりと、現在の約束を定める",
+  "## 将来の不足と、現在の不整合を分ける",
+  "## 内側と受渡しの両方を確かめる",
+  "## 想定外を切り分け、変更した約束の影響を確認する",
+  "## 確認した小さな完了を、次の変更の土台にする",
+]) {
+  requireText(incrementalConsistency, expected);
+}
+requireText(docPath("development_standards/README.md"), "[incremental_consistency.md](./development_flow/incremental_consistency.md)");
+requireText(skillPath("task-design/tasklist-design.md"), "[段階的に作る時の整合性](../../docs/development_standards/development_flow/incremental_consistency.md)");
 
 const runtimeProfiles = `${pluginRoot}/model-profiles.md`;
 requireText(runtimeProfiles, "## 推論強度の基準");
````

READMEの維持規律にある現行「25 file・約118KB」と内訳は、新本文作成後の実測値へ機械的に追随させる。
Markdownの件数を26へ、READMEを含む総byte数を約KBへ、development_flowの内訳へ新file名を追加する変更だけを含める。
通読する既存契約や上限の設け方は変えず、追加後の分量で読み切れることも確認する。本文未作成の段階で総量の数値を補完しない。

##### 合意後に確認すること

合意した構造で新本文を書き、文書reviewと、task-design内部指示を変える部分の構造reviewを当てる。
能力を限定した小さい版と、不整合を上位が補作している版を区別し、意図的な契約変更では利用側と確認も追随させる小さな例へ通す。
既定検査、既存fileの差分との一致、新規参照、標準群の件数と総量を確認する。

この基準・新標準の構造・読む入口を採用してよいか。本文は合意後に作成して確認する。

#### 検討記録（論点10・イテレーション0）

##### 調査: 既存の段階分割と協調の基準で、作成済みの不整合を止められるか

###### 問い・探索先・方法

先行して開発標準の一覧と置き方、development_flowの既存三file、tasklist-designのphase分割、thinkの構成要素・協調の標準を検索した。
段階分割の局所DoDや受け手が仕事をできる出力の原則はある。将来の不足と現在の不整合を区別し、既存部分を変更する時の切分けと再確認までを同じ基準で扱えるかを続けて確かめる。
完成後の姿のworkflow・code structure・caller contractの既存section、task-designとtasklistの完了基準、開発標準の既存文書のscopeへ当てる。
既存の判断を複写せず、開発成果物の基準として範囲が合う場所へ置けるか、読む入口と実行時のDoDへどう結ぶかを照合する。
小さな機能限定版、広告した能力が未実装の部品、境界の役割を互いへ押し付けるworkflow、意図的な契約変更を対照にする。


###### 既存文書が持つことと、新しく判定すること

workflow・caller-contracts・code-structureの完成後の姿のsectionは、担当・状態・呼出し方・保証・依存の記述を要求する。これらはそのまま正本に保つ。
tasklist-designはphaseの独立した完了とDoDを、roadmap-designは各phaseで成果物を使える状態を要求している。
一方、全体の一例が動いても、前の部品が引き受けた役割の不足を後ろが補作していれば、各部品が安定した土台になったとは言えない。
未来に足す能力と、現在の約束が成り立っていないことを区別し、現在の契約と実態を根拠に不具合・変更を切り分ける基準を明記する余地がある。

thinkの構成要素・協調の標準は、必要な分担や受け渡しをどう考えるかを扱う。今回は作成済みの成果物を完了とする基準と変更時の確認なので、開発標準側へ置く。
既存のdevelopment_flow三fileは作業scope、Gitの運用、version更新という限定した判断を持ち、この基準のためにscopeを書き換えて収めない。
完成後の姿の既存sectionへ全量を書くと、workflowとcodeのどちらかに片寄り、作成・確認・変更の共通基準をそれぞれへ複写することになる。
従ってdevelopment_flowへ一つの新しい標準を置き、同群のREADMEと、既存tasklistのincrementalなphase分割から読む案を検討する。

##### 判断: 今の役割を完了できる小ささと、将来の拡張を両立する

###### 必要条件と案の対応

未提供の能力を明記した小さい版を許しつつ、いま約束した範囲で入力・結果・失敗時の扱いが使えること、内側と隣の受渡しの両方を確かめられる必要がある。
例えば通知をemailだけに絞る版は作れるが、送信失敗を成功扱いし、上位が毎回元データを調べないと結果を使えない状態を完成としない。
境界が適切かも見直せるようにし、一つの部品だけが正しければ全体は他任せ、とする基準にも、最初から全機能を揃える基準にもしない。

不具合時は、実際の入力と各境界の出力を現在の約束へ照らし、どこから食い違うかを調べる。
内部の修正なら境界と影響する動きを確認し、約束自体を変えるなら利用側・設計・文書・確認を追随させる。無関係な土台まで毎回作り直さず、新しい不備が見つかった時のscope判断は既存work_scope.mdへ返す。
新しい台帳や全機能共通の固定schemaを義務にせず、既存のdesign・公開契約・成果物・test・確認結果で根拠を保つ。

開発標準は現在25file・119777byteであり、task-designは事前に同群を読む既存の契約を持つ。
新しい群は作らず、同じdevelopment_flowへ一file追加する。作成後に件数と総量を測ってREADMEの一覧と維持規律の記載を追随させ、読取契約は変更しない。
実装側へはtasklistの既存phase分割から正本を参照し、その基準をDoDと確認方法へ反映する。他のSKILL.mdへ同じ基準を配らない。

##### 検証: 将来の不足と現に不整合な部分を、同じ基準で分けられるか

###### 方法と合格条件

新しい標準はoutlineに合意してから作る。既存の入口と検査は完全なpatchを提案として保存し、適用可能性と構文・空白を確認する。
能力を限定した通知版、結果を使えない通知部品、役割を押し付け合うworkflow、意図的な契約変更へ机上で当て、制約の明示だけで不成立を通せないかを見る。
既存の設計完了条件・段階実行のDoD・不備のscope判断を緩めずに接続できるかを確かめる。
新本文の実物のreviewと、設計した小さな部品の受渡し・変更の確認は合意後に残す。


###### 案を具体例へ当てた結果

能力をemailへ限定した版では、現在の範囲と失敗の扱いを示して確かめられれば、小さいまま完了できる。
送信失敗を成功と返す部品は、現在の結果の保証に反するので、未来のSMS等の追加を待つ不足とは分けられる。
受付と審査の双方が判断を相手へ押し付けるworkflowは、各部品の名称や個別文書が揃っても、引き受けた結果と受渡しを確かめるところで止まる。
業務要件の変更で同期から非同期へ変える例では、旧契約を永久固定にせず、呼出し元が使う完了の意味・通知・確認を追随させる変更として扱える。
これらは案への机上の照合であり、新しい標準の本文や独立agentを使った実行確認ではない。

##### 検討した配置と、採らなかった方法

既存phaseの「独立して完了・検証できる」だけで足りるとする案では、個々の部品の不足を他が補って一例だけ動く状態と、現在の役割を各々が果たす状態を明示的に分けないままになる。
workflow・code structure・caller contractのsectionへそれぞれ基準を書く案は、共通の基準を複写し、成果物種別ごとの追随を増やすため採らない。
thinkへ置く案は、思考の仕方ではなく開発成果物の完了と変更の基準を扱うため採らない。
development_flowの既存三fileのscopeを拡張して押し込む案も、現在の限定された主題を崩すので採らない。既存群内の一fileと必要な入口に絞る。

###### 候補の確認結果と限界

既存三fileのpatchは現行HEADへの適用確認と隔離checkoutへの適用が成功し、候補の空白とvalidatorの構文検査も成功した。
本体sourceは変えておらず、新標準はまだ作成していない。新fileを要求する全体validatorと、新本文の実行確認は合意後に残す。
文書の観点では、現在の役割と未来の不足の区別、内側と受渡しの確認、切分けと契約変更の影響、変更可能な土台という条件を、構造と読む入口へ対応させた。
新しい判断やstateの独立した実行工程をtasklist-designへ抱え込ませず、同じ意味の基準は新標準へ置くため、現時点の構造で追加の切り出し候補なし。新本文作成後は実物を確認する。


作業記録三fileのローカルlink38件を実解決し、問題はなかった。新標準は未作成で、提案の埋込み差分は保存patchと一致する。
論点1〜9は本文を保持し、新しい論点10と現在の受領状態だけを追加・更新した。正本sourceの差分はない。

#### 提案0へのフィードバック（論点10）


**結果:** 提案0の開発基準・新標準の構造と、既存phaseのDoDへの接続へ合意。

> ok

直前に提示した論点10・提案0への明示合意として保存する。新本文を五節で作成し、実物をreview・確認する。

### 決定（論点10）

開発標準のdevelopment_flowへincremental_consistency.mdを新設し、将来の不足と現在の約束の不成立を分ける基準を置く。
能力を限定した小さいscopeを許しつつ、完了したとする役割の内側と、出力を次の仕事で使えることを確認する。
想定外は実際の入力と境界の結果から現在の約束との不一致を切り分け、内部修正と契約変更に応じて影響を確かめる。新しい全件台帳や固定schemaは要求しない。
新標準を合意した五節で作成し、承認patchで開発標準のREADME・tasklist-designの既存phase分割・validatorへ接続する。READMEの件数・総量・内訳は作成後の実測値へ追随させる。
Codex限定にはせず、thinkと全SKILL.mdへの基準の複写は行わない。実物のreview、具体例の小さな確認、既定検査まで行い、配布は他の保留対応とまとめる後段に残す。

### 適用結果（論点10）

合意した五節の開発標準を作成し、開発標準のREADMEとtasklistの既存phase分割から接続した。基準の正本は一箇所に保った。
現在の役割の内側と受渡し、現在の不整合と将来の不足、内部修正と契約変更を分ける。新しい台帳や固定schemaは要求しない。
READMEの内訳・件数・総量を26file・126077byteへ実測追随した。既存validatorの旧25file・118KBの期待値による失敗を確認し、同じ実測値へ直した後は成功した。
文書reviewとtask-designの切り出し候補review、同じ担当による具体例の机上確認、既定検査を終えた。詳細と限界は[確認結果](../validation-010.md)と[机上確認](../evidence/010-incremental-consistency-exercise.md)に残す。
既存三fileは承認patchと一致し、合意した実測値と内訳、その既存assertionの追随だけを加えた。論点1〜9、think、SKILL.mdは保持した。
同じoriginへのdoc-enricher追加提案なし。適用と局所確認までで、配布は後段に残す。次は元の保留010のレビュー想定ケースを検討する。

