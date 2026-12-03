# 2026年11月 設計の記録 サマリー

## [20261101-add-infrastructure-change-verification-standard](./20261101-add-infrastructure-change-verification-standard/)

**概要:** 利用先で、基盤を作った・変えた後の確かめを「画面が開く」といった上澄みの結果で済ませ、本番のログが一度も書かれていないことに約 2 か月気付かなかった。
plugin の開発標準の infrastructure の群に、基盤の構造を変えた後は、変えた component の影響下にある動きをすべて実物で確かめるという標準を、この失敗事例とともに書く。`task-design` は設計前調査で開発標準の配下をすべて読むため、基盤を変える作業の受け入れ基準を設計する時にこの標準に触れる。

**ステータス:** 完了

---

## [20261101-add-infrastructure-log-retention-standard](./20261101-add-infrastructure-log-retention-standard/)

**概要:** 利用先の作業で、assistant は application のログに短い保存期間（7 日、90 日）を推奨し、二つの repository で利用者に却下された。利用者の方針（application のログは無期限に残す、cloud の service が自分で持つログは service と一緒に消えてよい）が、どの docs にも書かれていなかったためである。
plugin の開発標準（`plugins/tumeda-dev/docs/development_standards/`）に infrastructure の群を新設し、この方針を判断基準として書く。`task-design` は設計前調査で開発標準の配下をすべて読むため、次にログの保管先を設計する assistant はこの方針に触れてから案を出す。

**ステータス:** 完了

---

## [20261101-keep-document-content-within-file-scope](./20261101-keep-document-content-within-file-scope/)

**概要:** 文書の置き場所を「どこに書くと読まれるか」だけで選ぶと、既存の file の範囲を越えた内容が入り、file 名が中身を表さなくなる。その規則を探す人にも届かない。plugin の標準と skill には、既存の file に内容を足す前に、その file の範囲と照合する問いが無い。この作業で、範囲との照合を命名の標準 `naming/core.md` の規範として置き、名前の付いたもの全般（file、directory、module、class、method、文書の見出し）へ当てる。置き場所を決める三つの skill の手順（doc-enricher の「置き場所の決め方」、task-design の outcome section `documentation.md` の統合先の欄、steering の Step 4-2 の三問目）から、その規範を参照で引けるようにする。終了時には、置き場所を決める場面で、足す内容が既存の file の範囲に入るかを照合し、入らない時に別の置き場所を選べる。

**ステータス:** 完了

---

## [20261106-limit-user-checks-to-what-only-users-verify](./20261106-limit-user-checks-to-what-only-users-verify/)

**概要:** tasklist の設計の規則は、commit・push・PR の前に利用者の確認を必ず置く。その時点で利用者が確かめるものがあるかは問わない。そのため、利用者が触れるものが無い作業でも、assistant が自分で確かめられる確認が利用者の task になり、executor がそこで止まって利用者を待たせる。この待ちが、二つの作業で続けて起きた。

**ステータス:** 完了

---

## [20261107-resolve-deferred-review-workflow-improvements](./20261107-resolve-deferred-review-workflow-improvements/)

**概要:** 正常操作を保つ内部欠陥修正の規範を保持し、exhaustive-review内でSolの方針・進行・結果監督とTerraへ委譲できる実作業を分ける。既存unattended-executionは必要な指示・合意・許可を維持し、その不足に依存しない既承認作業だけ先に進める。一般workflowのmodel既定値、レビュー採否、権限境界、single writerを保持する。

**ステータス:** 完了

---

## [20261114-count-deferral-rework-in-option-choice](./20261114-count-deferral-rework-in-option-choice/)

**概要:** 案を選ぶ時に「後からでもできる」を、今やらなくても失うものが無い根拠として使い、延期の間に今の形を前提に作られるものの書き換えを見落とす失敗があった。思考標準の「案を作る・提示する・選ぶとき」に補助節を一つ足し、延期の費用を数えてから「後からでもできる」を使う判断を、読み手が具体例と問いから引けるようにする。

**ステータス:** 完了

---

## [20261115-add-failure-examples-to-existing-principles](./20261115-add-failure-examples-to-existing-principles/)

**概要:** plugin に既にある二つの原則（execution plan 対象の基準、案を作る前に前提を確かめる確認）を、利用先の作業で守れなかった。原則は足りているが、その失敗の形を防ぐ具体例が無かった。それぞれの原則の「やってしまいがちな行動」に起きた形を具体例として足し、同じ形の失敗に読み手が自分で気づけるようにする。

**ステータス:** 完了

---

## [20261115-prioritize-functioning-over-flawlessness](./20261115-prioritize-functioning-over-flawlessness/)

**概要:** 直す・作る時に、到達点を「間違いが無いこと」に置いて誤りを含むものを消す方へ倒れる失敗と、理想の完成形から逆算して最低限で止まる・範囲の外まで詰める失敗が、同じ作業の中で続けて起きた。思考標準の「考え始めるとき」に補助節を一つ足し、到達点を「今より機能すること」に置き、今の視座で現実的に届く限界を目指す判断を、読み手が提案を作るたびに引けるようにする。

**ステータス:** 完了

---

## [20261115-replace-english-jargon-in-outcome-sections](./20261115-replace-english-jargon-in-outcome-sections/)

**概要:** `task-design`の`templates/outcome-sections/`は、普段の会話で聞かない表現（precedence、全量保存宣言等）や、聞き慣れた語にここだけの意味を載せた表現（owner、contract、「所有する」等）で書かれており、読者が訳し直さないと読めない。
読者は、テンプレートを読んでdesign.mdを書くagentと、出来上がったdesign.mdを読む利用者である。agentがその表現をdesign.mdへ持ち込むため、design.mdの読み手にも同じ負担が移る。
同じ型の表現は、design.md・roadmap.mdのテンプレートの見出しや表のlabelにもあり、成果物へそのまま写る。
終了時には、task-designのテンプレートのうち利用者の目に出る表現（見出し、本文、記入欄のlabel）と、agentがその語を成果物へ持ち込む入口になる記入guideが、普段の意味のまま読んで正しく受け取れる表現で書かれ、同じ書き方が再び増えないための判断基準が置かれている。agentへの指示の文など、skillの内部だけでやり取りされる語は内輪で通じればよいため、言い換えない。

**ステータス:** 完了

---

## [20261115-review-discussion-recording](./20261115-review-discussion-recording/)

**概要:** 提案に至る比較・訂正が内部logへ分散すると、discussionを読んでも何が次案を変えたかを追えなくなる。
discussionを検討経緯・提案・応答・決定の正本とし、内部logはCodexの検討過程で生じる副産物としてGit管理外に置く。
本文、template、読取・再開・回復、consumer、ignore、validatorを合わせて変更し、内部logがない環境でも同じdiscussionから議論を続けられる。

**ステータス:** 不明

---

## [20261120-incorporate-escalated-improvements-from-runtime-upgrade](./20261120-incorporate-escalated-improvements-from-runtime-upgrade/)

**概要:** 利用先 repository の一つの作業で、plugin の skill・docs に判断の基準や問いが無いために起きた失敗と、利用者が示した進め方が 7 件あった。この作業で、7 件それぞれについて plugin へ取り込むかを決め、取り込むものを、次に同じ場面に来た読者が引ける場所（docs の標準、または該当する skill の手順）へ書く。終了時には、取り込んだ件の判断の基準・問いが plugin にあり、検証 script の assertion がそれを守っている。

**ステータス:** 完了

---

## [20261121-exempt-infrastructure-work-from-external-action-stops](./20261121-exempt-infrastructure-work-from-external-action-stops/)

**概要:** tasklist の「作業の外へ残る action を含む phase の最後に、停止して利用者に結果を確かめてもらう task を置く」という MUST は、本当は、作業環境が失われても外の状態と repository を同期できるよう、その時点で commit・push するために入れたものだった。commit を作業の最後にまとめていた頃に、途中で commit・push する機会として停止を置いた。MUST の理由の段落はこの目的を書いておらず、停止を利用者の確認と読ませ、利用者が確かめるものの無い停止を生んだ。この作業で、その停止を、対象 action の元になった変更を commit・push する task に置き換え、止まらずに進むようにした。あわせて、止まる task に「利用者にしかできない操作」（PR の merge、既定 branch への merge、権限の無い command）を足し、止まる task を「利用者にしかできない操作」と「利用者の確認」の二つにした。配布 version は 9.0.3 から 9.0.4（PATCH）へ上げた。

**ステータス:** 完了

---

## [20261121-ground-review-conclusions-in-user-outcomes](./20261121-ground-review-conclusions-in-user-outcomes/)

**概要:** 既出の指摘と現行の判定が合格しても、利用者の仕事に必要な結果を失うことがある。
依頼・契約・受け手から成功を取り出し、現物の合格判定へ独立に照合して、その差を同じレビュー内で探索する。
監督者も最終的に返す結論を根拠へ照らし、限定された確認からテーマ全体の十分性へ広げない。

**ステータス:** 完了

---

## [20261121-incorporate-escalated-infrastructure-design-improvements](./20261121-incorporate-escalated-infrastructure-design-improvements/)

**概要:** 利用先 repository で、Terraform で基盤と適用経路を建てる作業の design を、置き場・state・role と一から論点にして進めたところ、どれも利用者の別 repository（参考実装）と同じ形に落ちた。利用者は、参考実装の最新を読んで差分だけを合意する進め方と、どの repository でも作る review 環境の要点を、plugin に持たせたいと示した。この作業で、2 件それぞれについて取り込むか、どこに何を書くかを決めて書く。

**ステータス:** 完了

---

## [20261121-review-themes-to-completion](./20261121-review-themes-to-completion/)

**概要:** exhaustive-reviewが、対象の範囲とレビューの目的を区別し、指摘を全て直しても残る重要な反例を繰り返し探す。
指摘の妥当性・原因・改善案・依存・検証例も見直し、テーマに寄与しない些末な候補だけなら水増しせず停止する。重要な未確認が残れば未完を返す。

**ステータス:** 完了

---

## [20261122-add-infrastructure-decommissioning-standard](./20261122-add-infrastructure-decommissioning-standard/)

**概要:** 基盤の仕組みを使わなくなって消す時、消す一覧を最初の調査で見えた resource だけで作ると、その仕組みが作ったもの・付けたもの（相手側の登録、それだけに付いた権限、書き出した成果物）が漏れる。逆に、他と共有しているものまで消す恐れもある。infrastructure の開発標準に `decommissioning.md` を足し、task-design が設計前調査（`development_standards/` の配下をすべて読む）で、基盤を消す設計の前に必ず触れるようにする。終了時には、新しい標準、`development_standards/README.md` の索引の一行と維持規律の更新、validator の assertion、release version 9.1.2 が `main` に入り、plugin を update した状態になる。

**ステータス:** 完了

---

## [20261122-defer-plugin-escalation-by-default](./20261122-defer-plugin-escalation-by-default/)

**概要:** 今の escalate-plugin-skill-fix は、plugin への改善の提案が生じると、利用者が保留を明示しない限り、その場で plugin repository へ移って steering を回す。そのたびに元の作業が中断し、利用者は元の作業の context から離れる。これを逆にし、既定では提案を元の作業の保留メモに控えて元の作業を続け、元の作業の後に引き渡す。利用者が即時を指示した時だけ、今の即時の経路を使う。保留の保存・再確認・引渡しの仕組み（`pending-escalations.md`）は既にあり、それを既定の経路にする。

**ステータス:** 完了

---

## [20261122-define-work-publishing-rules-in-plugin](./20261122-define-work-publishing-rules-in-plugin/)

**概要:** escalate経由でplugin repositoryへ移った作業は、ついでの更新なので、手元でmainへmergeする。これまではPRを作らなかったため、mainの履歴からどの変更がひとまとまりかが分からなかった。通常の作業はPR経由でmerge（squash merge）しており、PRがひとまとまりを示す。

**ステータス:** 完了

---

## [20261122-handle-user-reviewed-commands-in-auto-mode](./20261122-handle-user-reviewed-commands-in-auto-mode/)

**概要:** 利用者が見てから通すべき command（取り返しのつかない操作等）の確かめを、実行環境の実行許可の画面に当てていた。Claude Code の auto mode では、その画面は既定で出ず、ask の rule を足しても出なかった。確かめを chat または tasklist での明示の合意に移し、実行する agent へ利用者の合意をそのまま渡し、それでも止められたら迂回せず利用者へ返す規則を plugin に足す。目的は、合意した command が意図しない止められ方をせずに先へ進むことである。手段は確かめられた範囲だけを書き、ask の rule や `!` を固定の手段にしない。

**ステータス:** 完了

---

## [20261122-raise-steering-autonomy](./20261122-raise-steering-autonomy/)

**概要:** 利用者との往復1回に数分かかる環境で、「一応確認しておく程度のこと」も重い論点と同じく1論点1往復で問われ、利用者は流れ作業でokを押していた。逆に、一つを真剣に考えたい時に、別の論点や保留中のplugin改善の知らせが割り込み、思考が乱れていた。

**ステータス:** 完了

---

## [20261122-redefine-steering-role-and-naming](./20261122-redefine-steering-role-and-naming/)

**概要:** tasklist・roadmapの設計をtask-designへ移した後（`20260802-move-tasklist-ownership-to-task-design`）、steeringは記録の置き場所の管理を除くと、task-designを包む不完全な層になった。steeringを解き、受け持ちをそれぞれあるべき担当へ置く。終了時には、利用者は作業をtask-designから始め、記録の置き場所は新しい`prepare-design-record`が`.design-records/`に用意し、設計の締めくくり・plan無しの公開・実行開始の確認はtask-designが、tasklistの実行は`tasklist-executor`と起動する側の約束が、roadmapの進行は新しい`advance-roadmap`が受け持つ。steeringというskillと`.steering/`は無くなる。

**ステータス:** 完了

---

## [20261122-reorganize-shared-skill-references](./20261122-reorganize-shared-skill-references/)

**概要:** `skills/` の直下に、skill ではない共有リファレンスが置かれている。`runtime-` の接頭辞は性質の違う中身をまとめており、一つの file が二つの対象を持ち、特定の skill だけが使う手順もある。読み手は名前から中身を受け取れず、新しい規則をどこへ足すかの判断も誤りやすい（直前の steering で、規則の置き場をこの file に誤って選びかけた）。文書の置き場を「これを変える担当は、一つの skill か」で決め直す。一つの skill が持つ契約と手順はその skill の中へ（child 委譲の契約は tasklist-executor、実装の feedback の手順は steering、作業の引継ぎの契約は task-design）、skill を横断する規範は docs の群へ置く。docs の群は名前と入口の説明で照合し、AI agent が実行環境に command を止められた時の規範は、どの群にも収まらないため新しい群 `agent_execution_standards/` を作って置く。plugin のどの skill にも効く model の対応表と、PR を作る script は plugin の直下へ置く。`skills/` の直下には skill の directory と README だけを残す（context の雛形は例外）。移すことは function migration に当たるため、文面を変えずに移す範囲はバイト一致で、文面が変わる範囲は意味単位で、移す前の意味を全量保つ。

**ステータス:** 完了

---

## [20261123-verify-comparative-review-claims](./20261123-verify-comparative-review-claims/)

**概要:** 利用者が比較をもとに選ぶとき、選択肢の事実が合っていても、次の担当へ渡る採用理由だけが根拠より広がることがある。大規模ドライラン前の材料から、その崩れを検出できる対照を組めたかを確認する。レビュー手順の既存の指摘集合の再検討に、採用理由だけを変えた対照を受け手の工程まで通す比較例を加える。

**ステータス:** 完了

---

## [20261129-incorporate-escalated-improvements-from-async-job-design](./20261129-incorporate-escalated-improvements-from-async-job-design/)

**概要:** 利用先の一つの設計作業（約 80 の論点）で、assistant は、推す根拠が当たっているかを確かめない、合意していない前提の上に論点を積む、考え尽くす前に別の作業へ切り出す、記録を読み直さずに締めくくる、といった誤りを繰り返し、利用者が何度も正した。正した内容は 22 件の改善提案に控えたが、plugin に入らなければ、次の作業でも同じ誤りを繰り返す。利用者は、その作業の残り（tasklist の実行）を、直った skill で進めたい。

**ステータス:** 完了

---

## [20261129-resolve-deferred-agent-workflow-improvements](./20261129-resolve-deferred-agent-workflow-improvements/)

**概要:** 保留されていた失敗防止の要求を、現在の正本へ意味を保って反映する。元のメモ数だけ規則を新設するのではなく、現行規則で解けるものと実際に足りないものを分ける。
001〜005の思考標準、006の環境復帰、007のCodexの設計の進め方、008の作成済み部分の整合性、010のレビュー想定ケースを個別に合意し、作業branchへ反映・局所確認した。thinkの責務境界も論点8で修正した。[受領一覧](escalation-receipt.md)で番号の対応と未配布の状態を保つ。

**ステータス:** 不明

---

## [20261129-show-infrastructure-and-cost-difference-in-design](./20261129-show-infrastructure-and-cost-difference-in-design/)

**概要:** インフラとアプリケーションの両方を変える設計で、design.md の完成後の姿がインフラを処理ごとに散らして書き、読み手は、どこで何が動くか、どこが同期でどこが非同期か、ローカルと本番で何が違うか、料金が今といくら変わるかを、一度に読めなかった。task-design の完成後の姿に、インフラの構成を一つの姿として書く section を足し、その中で料金と今の請求との差額を書けるようにする。終了時には、インフラを変える設計で task-design がこの section を選び、読み手が一つの section だけで構成と料金の差額を読める。

**ステータス:** 完了

---
