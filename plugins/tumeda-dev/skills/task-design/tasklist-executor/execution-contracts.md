# Execution contracts

tasklist-executorがvisual-inspector / test-runnerへchild処理を委譲する時の、hostに依存しない共通契約である。tasklist-executorを起動する側が守る約束は[`caller-contract.md`](caller-contract.md)に、その中で起動する側が自ら手を動かしてよい唯一の例外であるBlocker resolutionは[`blocker-resolution.md`](blocker-resolution.md)に置く。commandを実行しうる任意のskillが従う、実行環境に止められた時の規範は[`blocked_commands.md`](../../../docs/agent_execution_standards/blocked_commands.md)が持つ。

## 状態の正本とsingle writer

- taskの完了状態の正本はtasklistの`[ ]` / `[x]`である。
- child処理の状態の正本はrequest / result artifactである。session memoryを正本にしない。
- tasklist-executorが動いている間（起動してから返るまで）、tasklist、DoD判定、checkbox、child結果の転記を更新できるのはtasklist-executorだけである。`user_confirmation_required`または`completed`で返った後は、起動する側だけが、利用者の確認のtask、その後のtask、実装の終わりの見直し、完了後のactionを書く（[`caller-contract.md`](caller-contract.md)の「利用者の発言を受けて進む所」）。
- visual-inspector / test-runnerはtasklistと実装を変更しない。実測結果と証跡だけをresultへ返す。

## 停止理由

executorは停止時に次のいずれかを返す。

- `completed`: tasklist-executorが行うtaskとそのDoDが全て完了した。起動する側が行うtask（利用者の確認の後のtask、実装の終わりの見直し、完了後のaction）は`[ ]`のまま残る。
- `phase_checkpoint`: 合意されたPhase境界まで完了した。
- `delegation_required`: requestを作成し、physical launcherによるchild起動または完了を待つ。
- `user_confirmation_required`: tasklistが要求するユーザー動作確認を頼んだ。確認の後のtaskは起動する側が行う。tasklist-executorは、確認で直す所が出てtaskが足された時だけ起動し直される。
- `blocked`: 必須入力・外部状態・権限が不足している。実行環境にcommandを止められた場合も、権限が不足している状態の一種としてこれに当たる（[`blocked_commands.md`](../../../docs/agent_execution_standards/blocked_commands.md)）。
- `limit_reached`: 利用上限へ達した。完了済みtask、pending request/result、次の未完了taskを返す。

どの停止理由も、元作業全体の完了を意味しない。元作業全体の完了は、起動する側が全taskの`[x]`を読み直して確かめる。停止までに実測完了したtaskだけを`[x]`へ更新する。

## Child request

executorが作成するrequestは次を必須とする。

```json
{
  "request_id": "phase-2-task-3-visual-1",
  "kind": "visual-inspector",
  "tasklist": ".design-records/example/tasklist.md",
  "task": "phase-2-task-3",
  "attempt": 1,
  "artifact_directory": "artifacts/phase-2-task-3/",
  "status": "requested",
  "checks": [
    {
      "operation": "対象操作",
      "expected": "期待する結果"
    }
  ],
  "dod": [
    "tasklistの対応する完了条件"
  ]
}
```

- `request_id`はworkflow内で一意かつ再開後も不変とする。
- `kind`は`visual-inspector`または`test-runner`とする。
- `attempt`は1以上の整数とし、同じ試行を再起動するために増やさない。
- `artifact_directory`にはscript、screenshot、詳細result等の証跡をまとめる。

## Child result

childが作成するresultは次を必須とする。

```json
{
  "request_id": "phase-2-task-3-visual-1",
  "attempt": 1,
  "status": "passed",
  "artifact_directory": "artifacts/phase-2-task-3/",
  "result": "artifacts/phase-2-task-3/result.md",
  "summary": "executorがDoDを判定できる実測結果"
}
```

- `request_id`と`attempt`は対応するrequestと一致させる。
- `status`は`passed`、`failed`、`blocked`のいずれかとする。
- `passed`は全checksを実測できた時だけ返す。
- `failed`は実測結果が期待値またはDoDを満たさない時に返す。
- `blocked`は必須入力・環境・権限が不足し、実測できない時に返す。
- childはtask完了を決定しない。`passed`でもexecutorがDoDを判定し、`failed` / `blocked`では対応taskを`[ ]`のまま維持する。

## 停止・再開と二重起動防止

executorは再開時に最初の`[ ]`を選び、対応するrequest / result artifactを次の順で確認する。

1. resultがある:
   - request ID、attempt、status、必須fieldを検証する。
   - resultを消費してDoDを判定し、childは再起動しない。
   - `failed` / `blocked`ならtaskを未完了のままにし、修正または入力要求へ戻る。
2. requestがありresultがない:
   - 同じrequestをpendingとして返し、新しいrequestやattemptを作らない。
   - physical launcherは同じrequest IDのchildを完了させる。
3. requestがない:
   - 新しいrequest IDを作り、`delegation_required`で停止できる。

Phase checkpoint、user confirmation、blocked、limitで停止しても、tasklistとartifactから同じ判定を再構築する。

明示された不在・応答不能中の自走では`unattended-execution/SKILL.md`を適用できる。保留後に独立作業を進めても、元workflowのowner、停止状態、single writerは変わらず、拒否操作の実行やblocker解消を偽装しない。

## Logical ownerとphysical launcher

- logical ownerはtasklist-executorである。委譲要否、request、result消費、DoD、tasklist更新を所有する。
- physical launcherはhost adapterである。指定されたchildの起動、完了待ち、result到達だけを担い、tasklistやresult内容を解釈しない。
- Codexでは直近parentがchildを起動し、完了まで待つ。parentはrequestをpromptへ渡し、child resultをlogical ownerへ返す。
- agent由来の3skillはfrontmatterに`context: fork`を保持する。これは宣言の静的契約であり、特定hostのruntime動作をこの文書の受け入れ条件にはしない。

## Repository context

repository固有のapp URL、authentication、test / lint command、artifact root、browser helper、setup / run command、result template、permissionは、`maintenance-plugin-context`が`<repository root>/.agents/skills/tumeda-dev-plugin-context.md`から解決して返す。共通skill本文とrequest fixtureへ固定しない。

同fileに該当項目が無い場合は、推測せず利用者へ確認する。確認するまでchild処理を実行しない。test commandやapp URLが分からないまま検証taskを省くと、検証して通ったのか検証できなかったのかが成果物の上で区別できなくなるためである。

利用者の回答は`maintenance-plugin-context`が同fileへ書き戻す。否定の回答もfactとして記載する。書き戻すことで、同じrepositoryで二度目以降の確認が不要になる。
