# クラウド環境の待機・復帰確認

クラウド環境へ接続できなくなったら、環境の外側で利用可能性を監視し、待機中であることを利用者へ伝える。
復帰は状態表示だけで決めず、元の作業先で実際に読み書きして確かめ、元作業の実態を照合してから続きを行う。

この方針はClaudeを含む他のエージェントでも適用する。
**現時点のscriptはCodexのクラウド環境に特化している。**
Claudeでも方針は共通だが、scriptやadapterは実行環境やtoolに応じて変わり得る。
以下のJavaScript recipeはCodex Cloudの `functions.exec` 側で動くもので、Node/shellの常駐daemonではない。

準備・待機・復帰確認を実行する入口は[recover-cloud-environment](../../skills/recover-cloud-environment/SKILL.md)が持つ。
個々の業務skillへ同じ起動指示を配らず、業務の保存結果の照合と続きは元の担当へ返す。

## 監視する条件と実行する場所を確かめる

shellの接続切れやexec-serverのtransport障害は、実行許可による拒否と分ける。
許可を拒否された場合は[実行環境に止められたcommand](./blocked_commands.md)に従う。監視を再試行や迂回の口実にしない。
停止の原因、環境の寿命、復旧までの時間は、提供元の観測や仕様がなければ不明として扱う。

まず選択中の環境IDと、現在使える提供元のtool・指示を確かめる。
`starting`と通知され、`wait_for_environment`等の待機toolを使う明示指示がある場合はそれを優先する。
その待機を時間の経過だけで取消したり、この補助recipeの独自timeoutへ置き換えたりしない。

環境全体が止まっている時、その環境内のshell scriptだけでは状態を監視できない。
状態APIを呼べる環境外のtool実行側が、接続中に準備したrecipeを動かす。
別hostで同じtoolがなければ、対応する提供元の手順と実行可能な側を確かめる。Codex向けのtool名をClaudeの環境へそのまま当てない。

## 接続中に処理と再開点を準備する

使う処理は[監視recipe](../../scripts/cloud-environment/watch-cloud-environment.js)と[実probe](../../scripts/cloud-environment/probe-cloud-workspace.sh)。
両方の本文を、作業先の読み書きができる間に実行側へ保持する。
sourceのpathだけを保存すると、そのfileを読めない障害時に監視を始められない。probeも本文を保持し、停止対象にあるprobe fileの読取へ依存しない。

監視recipeへ渡す `config` は次の通り。recover-cloud-environmentが、接続中の実際の作業先から得た値を使う。

| 入力 | 意味 |
| --- | --- |
| `environmentId` | 選択中の環境の識別子。別環境への自動切替を防ぐため必須 |
| `repoRoot` | 実際に作業しているGit repository rootの絶対path |
| `expectedBranch` | 準備時に確認したbranch。detached HEADの場合は明示した空文字 |
| `expectedHead` | 準備時に確認したHEADの完全なhash。commit後等には元作業側が確認して更新する |
| `probeSource` | 上のshell probeの本文。実行先で `bash -c` に位置引数と分けて渡す |
| `checkpoint` | 元作業の保存場所、現在の論点や実行位置、未完又は結果不明の操作。監視が内容を変更せず返す |
| `intervalMs` / `heartbeatMs` | 省略時はpoll間隔15000ms、継続通知45000ms。provider仕様や復旧保証時間ではない |
| `stateKey` | 省略時は `cloud-environment-watch/state`。同時に異なる作業を監視するなら分ける |

`intervalMs`は0以上、`heartbeatMs`は正の有限値。試験用の短い間隔を通常運用へ持ち込まない。
`checkpoint`に秘密の値や不要な生logを含めず、再開に必要な事実と参照を保持する。
recipeの本文を `watchSource`、上の入力を `config` として、同一のtool実行側で次のように保持する。
`preparedKey`は元作業・作業先へ結び、同じ準備の読書きでは同じkeyを使う。異なる作業・実行側のcacheを上書きせず、監視の `config.stateKey` も分ける。
復帰先の環境IDやHEADで旧条件を先に上書きせず、元の操作の結果と照合してから準備を更新する。
これらの変数には、接続中に読んだ本文と実際に確認した値を用意してから渡す。

```javascript
store(preparedKey, { watchSource, config });
```

これは同一実行側のcacheであり、実行hostやsessionの終了を越えるバックアップではない。
元作業のtracked変更・untracked file・議論の実データは、保全可能な間に既存の権限で退避する。
WIP commit・push又は実データを含むexport等を用い、退避先へ実際に入ったことも確かめる。
短いsummaryだけ、又は停止対象と同じfilesystem内に置いただけのarchiveを外部保全と報告しない。

## 待機を通知し、実際の作業先を確認する

提供元の待機指示を確認した上で、準備したrecipeを同じ実行側から呼ぶ。
次はCodexの `functions.exec` 向けの呼出し例であり、shellから実行するcommandではない。

```javascript
const prepared = load(preparedKey);
if (!prepared || typeof prepared.watchSource !== 'string' || !prepared.watchSource.trim()) {
  notify('監視用の準備が失われた。現時点では監視できない。');
  text({ state: 'monitor_unavailable', reason: 'prepared_source_missing' });
} else {
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const run = new AsyncFunction('CLOUD_WATCH_CONFIG', 'tools', 'ALL_TOOLS',
    'notify', 'store', 'text', prepared.watchSource);
  await run(prepared.config, tools, ALL_TOOLS, notify, store, text);
}
```

recipeは開始と状態変化を通知し、長い状態API・exec・pollの応答待ち中にも継続の通知を出す。
応答待ち中の通知のたびに同じtoolを起動し直さず、一回の呼出しの結果を待つ。
外側の `functions.exec` がyieldした場合は、返されたcellを指定して待つ。同じ監視を別cellで重ねて始めない。
tool実行側そのものが停止している間には通知できないため、継続できていることを確認せず常駐中と報告しない。

観測が現在のものであること、選択した環境ID、runningかつ明示障害がないことを確かめてから実probeへ進む。
古いrunningや古い失敗、APIの照会エラーを現在の状態とは扱わない。
実probeはrootとGit repository、branch、準備時HEADを確認し、一時fileへ今回のnonceを書き、読返し、掃除する。
exit0に加えて今回のnonceだけが返ることを確認する。状態APIがrunningでもexecが到達不能なら待機を続ける。

例えばAPIがrunningなのにshellがofflineなら、状態表示だけで「直った」とせず、実probeが通るまで待機を伝える。
一方、APIの応答が止まった時も、監視処理が生きていれば待機通知を続ける。応答後にまとめて「待っていた」と出すだけにはしない。

## 結果を元作業へ返し、照合して再開する

監視処理は、元作業の書込み・commit・pushを再実行しない。
`ready`は接続先を使えるという結果であり、未完の操作を再実行してよいという許可や、元作業の完了を意味しない。

| 結果 | 元作業側がすること |
| --- | --- |
| `ready` | 返った再開点と実ファイル、Gitの変更・HEAD、必要なremoteを照合して続きを行う |
| `needs_review` | 環境・root・branch・HEADの相違、書込み不可、nonce不一致等のreasonを調べる。自力で照合できるものは照合し、一律の利用者承認要求にしない |
| `blocked` | 現在の明示停止・障害又は実行許可の拒否を報告し、元作業を保つ。許可拒否を別commandで迂回しない |
| `monitor_unavailable` | 準備済みsource、必須入力やtoolの不足を伝える。監視している、復帰したと報告しない |

例えばcommit中に応答が失われ、その後HEADが変わっていれば、commitは成功しているかもしれない。
`workspace_head_changed`を元のcommitの失敗と解釈して再実行せず、実際のcommit内容と未commit変更を確かめる。
pushの成否が不明なら必要なremoteを照会し、既に反映されたものを未実行扱いにしない。
照合できた時点のbranch・HEADと再開点へ準備を更新し、本当に未完の部分から再開する。

`checkpoint`は返却用の参照であり、監視のstateを作業の完了flagに置き換えない。
probeの結果が失われた場合は `cleanupUnconfirmed` を結果へ残す。後のprobeが成功しても、前の一時fileまで掃除できたことの証明にはならない。
元作業へ戻る担当が必要に応じて残った一時fileを確認する。
接続中の準備から待機・実確認・返却までの実行手順はrecover-cloud-environmentが持つ。
その後の業務に固有の照合と続きは、元の担当とworkflowの手順が持つ。この規範へskill別の復帰手順表を複製しない。

## 停止・監視不能・実行hostの終了を区別する

現在の明示停止・起動失敗・failureは `blocked` にして返し、環境をこちらで勝手に再起動しない。
状態を取得できないことだけでは停止原因や復旧不能とは断定せず、使える監視を続けている間はその事実を伝える。
環境IDが変わったら別環境でprobeせず `needs_review` に返す。

`exec_command`がyieldしたprobeは同じsessionをpollする。pollするtoolがなければsessionを保持して監視不能を返す。
正常な終了とerror終了では通知用timerを片付け、probeは自分の一時fileを掃除する。
接続切れで結果や掃除を確認できない場合は、その未確認を保持する。元作業のfileを掃除対象にしない。

実行hostの置換や会話の終了でcacheや実行cellが失われた場合、監視の継続は保証できない。
戻った時は準備と実データの保存状態を照合し、監視不能・未保存・未確認を区別して伝える。
元環境からsourceを再取得できなければ「待機している」とは言わず、利用可能な提供元の手段と残っている実データから次の作業を決める。
