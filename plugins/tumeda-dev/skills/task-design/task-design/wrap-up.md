# 設計を締めくくる

task-designがStep 6で`tasklist_ready | roadmap_ready | planless_complete`を返す前に、先頭から末尾まで読む。Step 6の完了条件を満たした直後に、このfileの節を上から順に行う。

## 締めくくりの確認

`tasklist_ready | roadmap_ready | planless_complete`のどのresultでも、返却直前に必ず実行する。plan resultでは実装開始確認より先、planless resultでは完了報告より先に置く。「早く次へ進みたい」ことを理由に省略しない。

利用者に正されたことを、次の作業で同じ形で正されないよう、[prevent-recurring-corrections.md](prevent-recurring-corrections.md)を先頭から末尾まで読み、`--stage design`で次の順に行う。

1. 「訂正を表にする」で、`wrap-up-review.md`の「設計の終わりの訂正」の表を作る。
2. 下の「doc-enricherを提案modeで起動する」で、表を`doc-enricher`へ渡す。`doc-enricher`の提案を利用者が承認して適用した行は、その文書を「扱った先」に書き、揃え済みとして扱う。
3. 「行ごとに原因と扱う先を決める」「行を並べて、再発防止の案の組を振り返る」「揃えていない行を、子論点にして揃える」を、この順に行う。

あわせて、`task-design-discussion.md`の「案に出る名前と、比べた既にある物」の表に「（カタログに無い種類）」の行があれば、種類と比べる物の型をpluginへの改善の提案（`escalate-plugin-skill-fix`）に、repositoryでのpathをrepository context（`maintenance-plugin-context`）に足す（[`comparison_with_existing.md`](../../../docs/development_standards/development_flow/comparison_with_existing.md)の「種類に無い物」）。次の作業からは、カタログで引けるようにするためである。

### doc-enricherを提案modeで起動する

次を渡してpluginの`doc-enricher` skillを提案modeで実行する。

- 対象directory: 今回readingまたは変更対象になった範囲
- 関連file: 調査で読んだ、または参照したfile
- 設計の記録のpath: `.design-records/.../YYYYMMDD-slug/`
- 関連の訂正: 上で作った`wrap-up-review.md`の表

`doc-enricher`を提案modeで適用し、この作業で払った手間のうち、次の作業者が再び払うものが残っていないかを確認する。提案があれば内容と適用先をユーザーへ示す。明示承認された提案だけを適用し、拒否または保留なら変更しない。

同じoriginating decisionについてtask-design中にreview済みなら重複提案しない。この確認はtheme全体を横断する最終safety netとして、新たな候補だけを扱う。

### ファインプレー即時記録の原則

実行中にskill改善のinsightが生まれた場合は、締めくくりの確認を待たずcontextが熱いうちに提案してよい。

- 締めくくりの確認は全体整合性の最終確認であり、timelyな提案の代替ではない。
- 「提案する」と「変更する」は別である。提案は即時、変更は合意後に行う。
- 型は利益があるため存在する。型の精神を理解し、型を活かしてより良くする場合だけ即時提案する。
- 命令無視または単なる改悪を「型を崩す」と正当化しない。

## `planless_complete`を完了する

`planless_complete`では実行するplanがない。実行開始確認、tasklist-executor、`advance-roadmap`の起動へ進まず、`design_path`、task-design内で適用した変更とvalidationの要約、planを作らなかった理由、締めくくりの確認の結果を示して完了する。

保留したplugin改善のメモは、再開条件が成り立ちうる状態遷移の時だけ確かめ直す（[保留条件の再確認](../../plugin-maintenance/escalate-plugin-skill-fix/pending-escalations.md#元担当の状態遷移から再確認する)）。
task-designが依頼するのは、plan無しで元作業全体を完了する時だけであり、元作業の場所と完了記録・実証拠を`escalate-plugin-skill-fix`へ渡す。
依頼は下の公開の前に行い、閉じたメモを公開するcommitに含める。plugin への引き渡しは、公開のpushの後に行う（[閉じて引き渡す](../../plugin-maintenance/escalate-plugin-skill-fix/pending-escalations.md#閉じて引き渡す)）。公開の後に依頼すると、閉じたメモを公開済みのPRへ後から足すことになる。
ready resultの照合後、作業の再開時には依頼しない。返却resultだけで成立を通知しない。暫定指示の管理への通知や追加承認とは区別する。

完了報告の前に、task-design内で適用した変更を公開する。commit・push・PRを行う条件と方法は、tasklistのcommit section・push・PR sectionと同じく[`tasklist-design.md`の「実装後feedbackと公開action」](tasklist-design.md#実装後feedbackと公開action)に従い、ここへ写さない。この段はPRの作成で終わり、PRのmergeは行わない。このPRのmergeを利用者に任せた時は、PRの状態（mergeされたか、閉じられたか等）を利用者へ告げる前に、毎回そのPRの状態を取り直す。前に見た状態を、今の状態として告げない。mergeの時期は利用者が決めるため、関係の無い返事に、PRの状態やmergeを促す言葉を添えない。escalate経由の作業では、続けて[取り込みと反映](../../plugin-maintenance/escalate-plugin-skill-fix/integrate-plugin-changes.md)に従う。完了報告には、公開した先（PRのURL）か、公開しなかった理由を含める。push・PRの前に、local commitが実際に一件以上存在することを確認する。
pushの承認は、公開の確認に含めて一度だけ問う（[push と PR を作る場面の型](../../../docs/development_standards/development_flow/branch_pr_issue.md#push-と-pr-を作る場面の型)のn）。

### 記録をcommitへ載せる順序

作業の記録を「記録」として一括りにせず、確定した時点で変更の前後へ分ける。分割軸は何がいつ確定したかであり、`.design-records/`配下という置き場所ではない。この規則は、plan無しの公開でも、planを実行する前のcommitでも、tasklistのcommit section（[`tasklist-design.md`の「実装後feedbackと公開action」](tasklist-design.md#実装後feedbackと公開action)）でも使う。

1. `design.md`、`requirements.md`、`task-design-discussion.md`、`discussion.md` — 変更を行う前に確定する。対応する変更commitより前へ置く。
2. tasklistが指示した成果物変更、またはtask-design内で適用した成果物変更 — 変更commit。
3. `tasklist.md`のcheckbox確定と`implementation_review.md`、締めくくりの確認で書き足した記録 — 変更が終わってから確定する。対応する変更commitより後へ置く。

一つの作業が複数の変更commitを生む場合、各変更commitと、その根拠になった合意の記録を近接させる。間に無関係なcommitを挟まない。

一つのdiscussion fileが複数の変更commitへ対応する場合、hunk単位の分割を強制しない。最も早い対応commitへまとめ、後続commitの本文でどの論点に基づくかを示す。

変更が一commitで完結し、三段へ分けても読み手が辿れる情報が増えない場合は、まとめてよい。判断基準は、後から読む人が「どの変更がどの合意に基づくか」をcommit単位で辿れるかである。

- やってしまいがちな行動: 作業の記録を`.design-records/`配下という置き場所で括り、最後の一commitへまとめる
- それをやると何が起きるか: 合意が変更より後に記録された履歴になる。どの変更がどの合意に基づくかを、後から読む人がfile全体を突き合わせないと辿れない
- 正しい判断のための問い: 「この作業の記録は、対応する変更より前に確定したか、後に確定したか？」

## planを実行する前に、設計をcommitする

`tasklist_ready | roadmap_ready`では、締めくくりの確認を終えた後、実行を始めてよいかを確かめる前に、まだcommitしていない設計の変更へ`plan-commits`を当て、commitの計画を示す。利用者のokを受けてからcommitする。対象は、`design.md`、議論記録、`tasklist.md`または`roadmap.md`、task-design内で適用した変更、締めくくりの確認で書き足した記録である。

- commitする条件は、plan無しの公開と同じく[`tasklist-design.md`の「実装後feedbackと公開action」](tasklist-design.md#実装後feedbackと公開action)に従う。
- 記録の分け方は、上の「記録をcommitへ載せる順序」に従う。
- pushとPRは、ここでは行わない。

設計を終えた時に毎回commitするため、設計の途中で区切りよくcommitすること（SKILL.md「discussionを開始する時と返却後」の、論点が30に達した時）は、同じ流れを早めに行うだけになる。plan無しで終える時は、上の「`planless_complete`を完了する」の公開が同じ役を持つ。planの実行の中のcommitは、実装の変更と、実行の後に確定する記録（`tasklist.md`のcheckbox、`implementation_review.md`）を扱う。

commitの計画と、実行を始めてよいかの確認は、同じmessageで示してよい。返事は別々に読み、commitの計画へのokを、実行を始めることの承認と読み替えない。

## 実行を始めてよいかを確かめる

`tasklist_ready | roadmap_ready`では、ready result、主要成果物、締めくくりの確認の結果を示した後でのみ、tasklist実装またはroadmap tree実行を開始するかユーザーの明示確認を自然言語で得る。

- `OK`、`はい`、`進めて`等の明示確認があれば、planの種類に対応するskillを起動する。`tasklist_ready`なら、[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)に従って`tasklist-executor`を起動する。`roadmap_ready`なら`advance-roadmap`を起動する。
- `advance-roadmap`から子phaseとして起動された時は、自分では起動せず、明示確認の原文を結果に添えて`advance-roadmap`へ返す。`advance-roadmap`が起動する。
- 拒否、保留、確認なしならここで終了する。
- plan合意を実行開始の承認と読み替えず、`roadmap_ready`を受けたこと自体を子実行の承認とみなさない。
- 結果を返した直後に「実装へ進みますか」と聞き、締めくくりの確認を飛ばすことを禁止する。

## このfileで絶対にやらないこと

- 許可なくtasklistを実行する。
- 締めくくりの確認またはユーザー確認を飛ばし、自動で次工程へ突入する。
- `planless_complete`を未完了resultとしてtasklist作成へ戻す、または実行開始確認・executor・`advance-roadmap`へ渡す。
- `planless_complete`を理由に締めくくりの確認を省略する。
