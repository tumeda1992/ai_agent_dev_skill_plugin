# 006の共通処理の適用・確認

論点6・提案0のaと、利用者の「現時点のscriptはCodexのクラウド環境に特化する」という補足への対応を確認する記録。
共通処理の局所検証を扱い、論点7のworkflowへの接続や、実環境の停止・復帰の再現を検証済みとはしない。

## 実装前に固定したbaselineと方向

利用先の旧実装からpluginの共通実行規範・script・testへ取り込む。利用先の旧実装は変更しない。
元の所有者・repository名・絶対path・作業固有のcheckpoint・環境ID・branchは共有物へ持ち込まない。
旧sourceの全連続範囲を読んだ。比較元は以下の内容hashで固定する。hashはfile内容のSHA-256であり、参照元のcommit番号ではない。

| 比較元 | 全範囲 | SHA-256 |
| --- | --- | --- |
| 旧監視recipe | 1–111行 | dffdc2185e021492e6cb78569a9fee8a4fe74955120196504cc72068d6ff396d |
| 旧shell probe | 1–21行 | a008004b6f095442822f259e6925375daa9003b85c27bb269d3ec02398269b09 |
| 旧自己test | 1–138行 | d8129f7a80f104ea31cbc140588c97eaba97efd794e6425bc4e3619c87e61891 |

## 構造の対応

| sourceの全連続範囲 | 役割と前後関係 | destination | 分類・根拠 |
| --- | --- | --- | --- |
| 旧監視recipe 1–15行 | 実行側の説明、設定・能力・引数確認 | 新recipeの冒頭と入力gate、実行規範の準備 | ADAPT。必要な事前準備の明示と能力不足の返却は提案0・aのADD/CHANGE |
| 同16–105行 | 開始→status→identity→現在性→実probe→結果保存→通知→待機 | 新recipeの監視関数と待機通知、実行規範の実確認と再開 | ADAPT。応答待ち中の通知・HEAD確認・明示障害の返却は合意した変更 |
| 同106–111行 | 実行側からの呼出しと結果返却 | 新recipe末尾の実行block | ADAPT。元作業の再実行を含めない |
| 旧probe 1–21行 | 引数→rootとGit→branch→HEAD存在→一時読書き→掃除→nonce応答 | 新probe | ADAPT。期待HEADとの一致とcache本文からの起動を合意に従って追加 |
| 旧test 1–138行 | harness、旧九scenario、実Gitでの副作用確認 | 新回帰test | ADAPT。新しい入力を渡して旧能力を保持し、承認済み変更の境界を追加 |

## 意味単位の対応と事前の検証対象

各行のdestinationは上の新recipe・probe・実行規範・回帰testを指す。
CHANGE/ADDの根拠は[論点6の決定](task-design-discussion/task-design-discussion-6-10.md#決定論点6)と利用者の補足。単なる配置変更として挙動変更を隠さない。

| ID | 旧contract又は追加の要求 | 分類 | destination・確認する挙動 |
| --- | --- | --- | --- |
| C01 | tool実行側のrecipeでありNode/shell daemonではない | ADAPT | 冒頭と文書で実行hostを限定 |
| C02 | workspaceが使えるうちにsourceをcacheする | ADAPT | 文書とcaller入力。probe本文も保持する変更はC29 |
| C03 | configへ元作業の環境を渡し、古い環境IDを固定しない | CHANGE | 環境IDを必須とし、不足は監視不能。誤環境でexecしない |
| C04 | poll既定15秒 | KEEP | intervalMsの既定値と長い起動のtest |
| C05 | heartbeat既定45秒 | CHANGE | 既定値は保持。0は連続timerを作るため受け付けず、正の有限値。応答待ち通知はC28 |
| C06 | now/pauseを差し替えて検証できる | KEEP | apiの同名入力を保持 |
| C07 | status toolのmetadataからの解決 | CHANGE | 対応tool一件の解決。実行関数も確認し、解決不能は監視不能 |
| C08 | stateKeyの既定と保存 | KEEP | stateKeyとstore、結果の最後の保存を確認 |
| C09 | 必須の作業先・probe、負の間隔を検査する | CHANGE | probePathをprobeSourceへ変更。branch・期待HEADも必須。間隔の不正は明示error |
| C10 | 必須tool不足はmonitor_unavailable | CHANGE | notify/storeとpollが欠けた場合も監視不能。動くふりをしない |
| C11 | shell引数を安全にquoteする | ADAPT | bash -cへcache本文と位置引数をそれぞれquoteして渡す。実shellでメタ文字を確認 |
| C12 | 開始を利用者へ通知する | KEEP | 開始通知を確認 |
| C13 | toolのstructuredContent又はtext JSONを読む | KEEP | 両形式のstatusをtest |
| C14 | malformed、tool error、transport errorを正常にしない | KEEP | 状態API失敗の間はprobeせず待つ |
| C15 | 環境IDの変化はneeds_review、probeしない | KEEP | 相違とcheckpoint保持をtest |
| C16 | observed_phase、現在性、status_errorを区別する | KEEP | staleなrunning/failureとstatus_errorではready/blockedにしない |
| C17 | 現在の明示停止・起動失敗はblocked | CHANGE | 旧停止phase/desired停止に加え、現在のfailureも根拠として返す。提案の明示障害の返却に対応 |
| C18 | 現在のrunningかつfailureなしで実probeする | KEEP | 状態だけではreadyにならない |
| C19 | 一回の実probeにfresh nonceを渡す | ADAPT | 時刻・試行・乱数のnonce。旧tokenや別の出力を受け入れない |
| C20 | execはyieldし、同じsessionをpollする | CHANGE | yield_time_ms 1000、出力上限500。同じsessionを最後までpollし、新しいexecと混同しない |
| C21 | 22/23/126/127のprobe失敗は照合へ戻す | KEEP | 旧reasonの意味を保ち、元作業を再実行しない |
| C22 | exit0かつ今回nonceの応答だけでready | KEEP | exit0だけ、古いnonce、余分な出力を通さない |
| C23 | その他の非0は復帰を待つ | ADAPT | 一時的なprobe失敗は待機。追加の明示的HEAD相違・掃除失敗はC30/C32 |
| C24 | transport失敗を原因の推測と混同しない | KEEP | 状態照会とexecの到達段階を分けて待つ |
| C25 | 状態変化とheartbeatで待機を通知する | ADAPT | 元の変化時・継続時の通知を保ち、pending中も継続 |
| C26 | checkpointを全結果へ返す | KEEP | 内容を変更せず返し、作業完了flagにしない |
| C27 | 監視処理は元作業の操作を再実行しない | KEEP | commandと副作用を確認し、文書に固定する |
| C28 | status/probe/pollの応答待ち中も通知する | ADD | 同じpending呼出しを一回だけ起動し、通知を継続。完了後にtimerを掃除 |
| C29 | probe fileを読めなくてもcache本文から動く | CHANGE | probeSourceを実行側へ保持。workspaceにprobe fileを置かない実shell test |
| C30 | HEADの変化を照合へ返す | ADD | HEADは存在だけでなく期待値と比較。成功済みcommitの再実行を防ぐ |
| C31 | 提供元の明示待機を優先し、経過時間だけで起動待ちをやめない | ADD | 規範と長い起動のtest。監視helperがnative待機の規則を上書きしない |
| C32 | root・Git・branch・HEAD・一時読書き・掃除を確かめる | CHANGE | 実probe。書込みと読返しの失敗は22、掃除未確認は26でreadyにしない |
| C33 | probe tokenの文字種を制限する | KEEP | shell testで不正tokenを拒否 |
| C34 | uncommittedの実データを保持する | KEEP | tracked変更とuntracked fileがprobe前後で不変 |
| C35 | host越しの監視やsummaryだけの外部保全を約束しない | ADD | 実行規範と終了・再開の境界に保持 |
| C36 | permission拒否とtransport障害を分ける | ADD | 明示された拒否ではblockedで止め、監視を迂回に使わない |
| C37 | 現在のscriptはCodex Cloud向け。Claudeでも方針は共通だがscriptは変わり得る | ADD | 文書・両script冒頭とvalidatorで併記を確認 |

## 検証の予定と実施範囲

先に実装と旧contractの順方向・逆方向・境界の照合を行い、その後に回帰testを実行する。
新回帰test、既定三検査、変更JavaScriptの構文、shell構文、Markdownの参照と空白を確認する。
実環境を意図的に停止する試験、Claude向けadapterの動作試験、論点7の入口を通るE2Eは実施しない。

## 適用・確認結果

実装前の計画・baselineと、実装後の照合・実行結果を以下に保存する。

### 実装後のwhite-box照合（回帰testの実行前）

新recipeの入力gate・withNotices・statusの現在性・probe起動とpoll・finish、shell probe全文、実行規範全文と入口の差分を、C01〜C37へ順方向に照合した。
withNoticesは一回だけ起動したpending Promiseを保持し、heartbeatでtoolを増やさず、各待機のfinallyでtimerを破棄する。yieldしたprobeのsessionはpollのtransport失敗後にも保持する。
probeは業務fileを触らず、自分の一時fileの書込み・読返し・EXIT時の掃除だけを行う。書込み・読返しの失敗は22、掃除の失敗は26で成功にしない。
新sourceの冒頭から末尾も逆方向に読み、Codex向けのbinding、nonceの引用、結果の保存と通知、能力不足の返却を対応付けた。元の書込み・commit・pushを実行する経路はない。
旧owner側は比較元として不変であり、異なるrepositoryへ同じ共通処理を二重配布したものとは扱わない。新docの「各workflowのどこで準備するか」は論点7へ残し、未接続を実装済みと報告しない。
既存四fileの差分は採用patchと、利用者の対応範囲の指示に沿うvalidatorの補足だけ。blocked_commandsと各SKILL.md、provider設定・consumer本体は変更しない。
この照合後に、旧contract由来の九scenarioと追加のpending・HEAD・cache・能力不足・副作用の回帰testを実行する。

### 意味保存と合意済み変更の最終照合

最終監査ではC07・C10・C20・C32をADAPTからCHANGEへ分類し直した。toolの曖昧さ・能力不足の明示返却、pollのtransport障害後のsession保持、掃除失敗の照合への返却は、単なるpathの読み替えではないためである。
いずれも提案0の「必要な能力がなければ監視不能」「同じprobeをpoll」「実確認と掃除の未確認を残して元作業へ返す」という合意に沿い、未承認の新しい業務操作は追加しない。
構造の全範囲とC01〜C37、実装した入力・順序・出力・停止・fallback・副作用を照合した。
集計は適合22（KEEP16・ADAPT6）/ 合意済み追加6 / 合意済み変更9 / 明示廃止0 / 未監査0 / 未分類削除0 / 未分類追加0。
比較元側の削除は0。新sourceの追加は上のcontractへ逆引きし、既存四fileの削除・置換行は採用patchと対応範囲の指示に対応している。

### 実行した検証と結果

- `node --test scripts/verification/test-cloud-environment-recovery.mjs`: 20成功、0失敗、skipなし。
  起動待ち、古い観測、statusの不正応答、transport、誤環境、probe不一致、yield、status/exec/poll保留中の複数通知、timer掃除、能力不足を確認した。
  一時Git repositoryではcache本文から実行し、特殊文字のpathでもcommand置換が起きず、tracked/untrackedの元データとHEADを保持した。
  branch・HEAD・root・tokenの不一致とdetached HEAD、一時fileの作成・読返し・掃除の失敗も確認した。
- `node scripts/verification/validate-plugin.mjs`: 成功。
- `node scripts/verification/test-task-design-handoff.mjs`: 成功。
- discussion helper自己test: 27成功、0失敗、指定fixtureを要する1skip。
- 新recipe・回帰test・validatorのJavaScript構文、probeのshell構文、sourceの空白検査: 成功。
- 新本文・docs入口・contextの三文書29ローカルlink: 問題0。

現在の正常なCodex Cloudでも、実際の状態APIから同一環境の現在のrunningを得て、cacheした新recipe・probe本文と作業先・branch・HEADを使って実行した。
一回のprobeでreadyを返し、cleanupUnconfirmedはfalseだった。状態APIと実toolのadapter、および実作業先の読み書きがこの実行で通ったことを示す。
意図的な環境停止や本物の長時間障害は再現していない。Claude環境で動かした結果でもなく、常駐監視を残したわけでもない。

### 本文reviewとorigin review

同じ担当がdocument-reviewを適用し、合意した五見出しの実fileを直接読んだ。
初見の実行担当が監視する側、準備する本文と照合条件、Codexでの呼び出し、結果別の戻り先を判断できるかを確認した。
兄弟のblocked_commands.mdと並べ、実行許可の拒否と接続障害の範囲を分けた。APIのrunningだけで復帰、停止対象内だけの監視、結果不明commitの再実行という誤適用を具体で止める。
作成・更新時の濃さ、記法、命名、指示対象、普段の言葉、既存記述、機密性、暫定性へ当てた。
新規本文へ元作業の会話やproviderの原因の推測は持ち込まず、準備済みsourceが無い場合も監視不能として返す例にした。
対応範囲は本文と両scriptの冒頭へ併記した。方針までCodex限定とせず、他hostで同じscriptが動く保証にもしていない。

skill-update-reviewの対象を確認した。今回は共有の実行規範とscriptの追加であり、新しいskillや既存SKILL.md・内部指示への工程の追加はない。skillの内部へ独立工程を抱え込ませる変更はなく、対象となるSKILL.mdはない。
同じoriginに対するdoc-enricherの提案reviewを一度行った。今回払った通知欠けの調査はcodeとtestで解消し、cacheの射程・再開の責務・対応hostは新本文と入口へ収めたため、追加文書の候補なし。
各workflowへの呼出しの接続は論点7の未完であり、追加文書の提案で代替しない。

## 残る範囲

共通処理は作業branchへ適用・局所確認した。各workflowの接続中の準備、障害時の呼出しと照合して再開する位置は論点7で未完。
006全体の完了、全workflowを通るE2E、Claude向けscriptの動作、providerへの反映、配布済みとは報告しない。

## 確認した本体の内容hash

| 対象 | SHA-256 |
| --- | --- |
| `plugins/tumeda-dev/docs/agent_execution_standards/cloud_environment_recovery.md` | 802fd0ed8489d3e6a890ba39b1c75110c37cf76c38624f8bb05453e8fa11fc3d |
| `plugins/tumeda-dev/scripts/cloud-environment/watch-cloud-environment.js` | 84c78d98356cb7a2c041709fa6da5b738dfb1ee4e78a2aad509c67968ffc2178 |
| `plugins/tumeda-dev/scripts/cloud-environment/probe-cloud-workspace.sh` | fc00fcd8a3988163e80a4ae51a060c8624e5b1f7a5f7e6b942d9b754f00560e8 |
| `scripts/verification/test-cloud-environment-recovery.mjs` | 9f98120bc5ed079036d2898ccd64df738cd099867f707add3b81f4269c3a6213 |
| `scripts/verification/validate-plugin.mjs` | 4fb32ce8000b002519ba7379e253420183f855fa4500f3b318d8b4347a2a1f43 |
