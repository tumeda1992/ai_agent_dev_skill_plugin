# 起動する側が行うこと

`tasklist-executor`を起動する側（利用者の会話のagent、`advance-roadmap`）が守る約束である。どの担当が起動しても同じ約束で扱う。起動するのは、task-designの[`wrap-up.md`](../task-design/wrap-up.md)の「実行を始めてよいかを確かめる」で利用者の明示確認を得た後だけである。`tasklist-executor`がchild処理を委譲する時の契約（状態の正本、停止理由、child request・result、停止・再開）は[`execution-contracts.md`](execution-contracts.md)が持つ。

## 起動する

tasklist-executorへ`tasklist.md`と同階層の`design.md`の絶対pathを渡す。

- tasklist-executorが動いている間（起動してから返るまで）は、tasklist-executorだけをtasklistのsingle writerとする。返った後に起動する側が書く範囲は、下の「利用者の発言を受けて進む所」に従う。
- task、subtask、phaseを実測完了した直後に`[x]`へ更新させ、最後にまとめて更新させない。
- tasklist-executorは親roadmapを探索・更新せず、完了resultだけをcallerへ返す。
- 完了後のaction（commitの計画と利用者のok、commit、push、PR）、実装の終わりの見直し、利用者の確認の後のtaskを、tasklist-executorに行わせない。tasklist-executorが行うcommit・pushは、確認環境へ載せるために`UI確認環境`が定めるものと、作業の外へ残るactionを含むphaseの最後のものだけである。
- 利用者の合意が要るcommand（tasklistで合意した取り返しのつかない操作等）を、tasklist-executorに走らせない。走らせ方は下の「利用者の発言を受けて進む所」に従う。

## 止まって返ってきた時に読み直す

executorがどの停止理由で返しても、返却resultだけで次の判断をしない。この手順は[Blocker resolution](blocker-resolution.md)の一部ではない。起動先の停止はそれ自体では`blocker`ではなく、[`execution-contracts.md`](execution-contracts.md)の「停止理由」のうち`delegation_required`、`user_confirmation_required`、`phase_checkpoint`は起動する側の手順が想定する正常停止であるため、停止理由で分岐させず全停止理由で常に行う。

- `tasklist.md`のcheckboxと、task配下にexecutorが書き残したnoteを読む。
- `artifact_directory`にrequest / result artifactがあれば読む。
- 読んだ内容が`design.md`と食い違う場合、実装を進める前に下の「実装後のfeedback」へ回す。

根拠は[`execution-contracts.md`](execution-contracts.md)の「状態の正本とsingle writer」にある。taskの完了状態の正本はtasklistの`[ ]` / `[x]`、child処理の状態の正本はrequest / result artifactと定められ、返却resultはこの列挙に含まれない。

## 利用者の発言を受けて進む所

利用者の発言（合意、確認の返事、commitの計画へのok）を受けて進む所は、利用者と話している起動する側が行う。tasklist-executorは、その手前で止まって返る。

tasklist-executorは別agentとして動き、起動する側から届いた利用者の合意・確認を、利用者の承認として扱わない。
実行環境が、別agentから届いたmessageを利用者の承認と扱わないようtasklist-executorに指示しているためであり、pluginからは変えられない。
tasklist-executorが別agentでない実行環境でも、同じ流れで進める。

- やってしまいがちな行動: 利用者の合意や確認の返事を原文のままtasklist-executorへ渡し、走らせる・先へ進めるよう頼む
- それをやると何が起きるか: tasklist-executorは渡された合意を利用者の承認と扱わずに止まり、頼んだ往復が無駄になる。例えば、本番と開発で共用するDBへ項目を足すcommandに利用者が「OK」と答え、起動する側が原文とcommandを渡した。tasklist-executorは、agentの間のmessageは利用者の承認にならないとして、走らせずに返った。動作確認の返事を渡した時も、commit・push・PRへ進まずに止まった
- 正しい判断のための問い: 「この先へ進むのに、利用者の発言が要るか」。要るなら、起動する側が受けて行う

### 利用者の合意が要るcommand

tasklistが「利用者にしかできない操作」として置いた、利用者の合意が要るcommand（本番に残る書き込み、取り返しのつかない操作等）の所で、tasklist-executorは書き込まない試しと送る内容の表示までを行い、`phase_checkpoint`で返る。
起動する側は次を行う。

1. 送る内容と走らせるcommandを、実行する形のまま利用者に示し、明示の合意を得る。実行環境の実行許可の画面を、合意の手段にしない（[`tasklist-design.md`の「確認の担当と手段」](../task-design/tasklist-design.md#確認の担当と手段)）。
2. 合意を得たら、示したとおりのcommandを一度だけ走らせる。合意が得られない時と、示した形と違うcommandが要る時は走らせない。直す中身をtasklist-executorへ渡して起動し直し、tasklist-executorが直して、また手前で返る。
3. 走らせたこと、command、出力をtasklist-executorへ渡して起動し直す。渡す指示には起きたことだけを書く。利用者がまだ与えていない承認や、「利用者が実行許可の画面で見る」のようなまだ起きていない確かめを、事実として書かない。
4. tasklist-executorが、外の状態を自分で読み直して結果を確かめ、走らせたのが起動する側であることと結果をtasklistへ記録して続ける。

実行環境にcommandを止められた時の扱いは[`blocked_commands.md`](../../../docs/agent_execution_standards/blocked_commands.md)に従う。

### 利用者の確認、実装の終わりの見直し、完了後のaction

tasklist-executorは、利用者の確認のtaskに来たら確認を頼んで`user_confirmation_required`で返る。
確認のtaskが無いtasklistでは、実装の終わりの見直しの手前で`completed`で返る。
どちらの後も、残りのtaskは起動する側が行う。

1. 確認のtaskがある時は、利用者の返事の原文を確認のtaskに記録する。直す所があれば下の「実装後のfeedback」へ回し、tasklistにtaskを足した時だけtasklist-executorを起動し直す。直す所が無ければ、確認のtaskを`[x]`にする。
2. 実装の終わりの見直しを、tasklistの節のとおりに行う。
3. 完了後のactionを行う。実差分へ`plan-commits`を当ててcommitの計画を示し、利用者のokを受けてから、okの範囲だけをcommitする。push・PRの前に、local commitが実際に一件以上あることを確かめる。
4. 下の「完了を確かめた時」へ進む。

### tasklistを書く担当

tasklistを書く担当を時期で分ける。同時に二者が書かないため、記録は二つに割れない。

- tasklist-executorが動いている間は、tasklist-executorだけが書く。起動する側が走らせたcommandの結果も、tasklist-executorが書く。
- tasklist-executorが`user_confirmation_required`または`completed`で返った後は、起動する側だけが、確認のtask、その後のtask、実装の終わりの見直し、完了後のactionを書く。
- tasklist-executorを起動し直したら、またtasklist-executorだけが書く。

## 実装後のfeedback

実装、review、validation、ユーザー動作確認でfeedback・漏れ・追加要件・不具合が判明したら、
直接受領した担当が[共通の実装feedback処理](implementation-feedback.md)を読み、pluginの`facilitate-discussion`を明示適用する。
起動する側が直接受領した場合は起動する側自身が行い、次の入力を渡す。

```text
discussion_directory=<tasklist.mdがある設計の記録のdirectory>
discussion_file_name=implementation_review.md
```

共通指示が所有する原文保存・原因確認・合意・decision後のroutingを終えてから、返された先のphaseへ戻る。
feedbackを記録せず直接designへ戻したり、実装を自動再開したりしない。

## 段取りの議論

tasklistを実行する段取り（起動、再開位置、止まった後の進め方）について記録価値のある思考が生じた時、ユーザーが段取り上の論点・質問・要議論を出した時、またはユーザーへ段取り上の問いを出そうとしている時は、起動する側が`discussion_directory=<tasklist.mdがある設計の記録のdirectory>`を渡してpluginの`facilitate-discussion`を明示適用し、`discussion.md`へ記録する。議論だけを別child agentへ再委譲しない。設計上の曖昧さや方向性はtask-designへ渡す。`discussion.md`の使い方の詳細は[`advance-roadmap/staging-discussion.md`](../advance-roadmap/staging-discussion.md)と同じである。

## 完了を確かめた時

起動する側が確認の後のtask、実装の終わりの見直し、完了後のactionを終え、`tasklist.md`を読み直して全taskの`[x]`と、tasklistが定める利用者の確認の完了を確かめたら、元作業全体の完了として扱う。
tasklist-executorの`completed`は、tasklist-executorが行うtaskが全て終わったことを示すだけであり、元作業全体の完了ではない。

保留したplugin改善のメモは、再開条件が成り立ちうる状態遷移の時だけ確かめ直す（[保留条件の再確認](../../plugin-maintenance/escalate-plugin-skill-fix/pending-escalations.md#元担当の状態遷移から再確認する)）。
起動する側が依頼するのは、元作業全体を完了する時だけであり、元作業の場所と完了記録・実証拠を`escalate-plugin-skill-fix`へ渡す。
依頼は元作業の記録の最後のcommit・pushの前に行い、閉じたメモをその記録に含める。plugin への引き渡しは、そのpushの後に行う（[閉じて引き渡す](../../plugin-maintenance/escalate-plugin-skill-fix/pending-escalations.md#閉じて引き渡す)）。
executorの停止時、作業の再開時には依頼しない。返却resultだけで成立を通知しない。暫定指示の管理への通知や追加承認とは区別する。
`advance-roadmap`が起動した時は、完了を`advance-roadmap`へ返し、phaseの完了として扱わせる。

## 起動する側が絶対にやらないこと

- 許可なくtasklistを実行する。task-designの`wrap-up.md`で利用者の明示確認を得る前に`tasklist-executor`を起動しない。
- tasklist合意前に実装し、ユーザー動作確認前にcommit、push、PRを行う（確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除く）。push・PR前にはlocal commitが実際に一件以上存在することを確認する。
- 返却resultだけで次の判断をする。
- 利用者の合意の無いcommandや、示した形と違うcommandを走らせる。
- tasklist-executorが動いている間に、tasklistを書く。
- 起動する側自身が実装codeを変更する。唯一の例外は[Blocker resolution](blocker-resolution.md)であり、その成立条件と手順は同fileが持つ。

## Blocker resolution

`tasklist-executor`が`blocked`で返り、起動する側の手順の内側では復旧できない時と、起動する側が自分の手順（`advance-roadmap`の「phaseを進める手順」を含む）で実行の前提が崩れて進めなくなった時は、[`blocker-resolution.md`](blocker-resolution.md)を読んで従う。手順を離れて自ら手を動かしてよい唯一の例外であり、成立する条件と手順は同fileが持つ。
