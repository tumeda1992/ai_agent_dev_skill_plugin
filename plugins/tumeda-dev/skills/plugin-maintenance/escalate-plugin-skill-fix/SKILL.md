---
name: escalate-plugin-skill-fix
description: このpluginのskill、docs、template、scriptに対する修正提案が生じた時に使う。既定では提案を元の作業の保留メモに控え、元の作業の後に引き渡す。利用者が即時を指示した時だけ、その場で引き渡す。利用先repositoryで作業中でもplugin repositoryで作業中でも、提案が生じた瞬間、または元担当が同じ作業の保留条件を再確認・再開する時に起動する。plugin repositoryかどうかの判定はこのskillの内部で行うため、起動条件には含めない。通常の設計議論や、利用先repository自身のcodeに対する修正では起動しない。
---

# Escalate plugin skill fix

## 作業限定の暫定指示を取得する

起動・別sessionからの再開・resume・把握した指示変更時に、元作業のexactな場所、consumer `escalate-plugin-skill-fix`、
対象処理、実際に使うこのSKILL.mdの取得元を`maintenance-plugin-context`へ渡し、暫定指示を取得する。
選択・競合・実行版の判断は管理担当へ委ねる。
activeの実効指示に従い、paused/unavailableでは影響する暫定動作を止めて理由を返す。
none/endedでは既存処理へ進む。
元作業不明を別作業の探索で補わない。
通常の返信・内部file再読・think-throughの毎turn適用を定期取得へ変えない。
同一sessionの登録・改訂結果は返却された更新を使い、通知されていない編集を常時検知できるとは扱わない。


元作業directoryが未確定なら、取得不能をnoneにせず管理担当へ不足を返す。
既存ownerによる命名・directory確定に必要な処理は続け、影響する暫定動作だけを待ちにする。
元作業が確定した直後に取得し、先に対象の暫定動作を実行しない。

## 目的と成果

このpluginのskill・docs・template・scriptのいずれかに対して「こう直すべきだ」という提案が生じたとき、その提案を実際に直せる場所――このpluginのskill群を持つplugin repository――へ確実に運ぶ。

このskillが存在しない状態では、提案は生まれた場所（多くは利用先repository）で議論が進み、合意してからplugin repositoryへ手作業で移設することになる。
移設は記録の採番衝突、発言原文の意図しない改変、利用先固有情報の混入という事故を生む。
既定では、提案を元作業へ固定した控え（保留メモ）として保存し、元の作業を中断せずに続け、元の作業の完了から引渡しを再開する。
提案のたびにplugin repositoryへ移ると、元の作業のcontextを離れ、戻ってから再開することになるためである。
利用者が即時を指示した場合だけ、「提案が生じた時点で、記録を始める前にplugin repositoryへ移る」経路を使う。

既定の保留の成果は、元作業の保留メモと追跡を保存し、保留したことを利用者へ知らせて、元の担当へ返した状態である。
即時引渡しの成果は、plugin repositoryで`task-design`が起動した状態である。
以降の設計・議論・実装は`task-design`の通常flowが引き継ぐ。

## 起動gate

起動するのは、このpluginのskill、docs、template、scriptに対する修正提案が生じた時、
または元担当が同じ作業の既存保留条件を再確認・再開する時である。
後者は新しい提案の発生を要求せず、[保留と再開](pending-escalations.md)の「元担当の状態遷移から再確認する」へ渡す。

- 今いるrepositoryがplugin repositoryかどうかは、起動条件に含めない。その判定は起動後にこのskill自身が行う（`## plugin repositoryの判定`）。判定を起動条件に混ぜると、判定を誤った経路がこのskillへ到達しなくなり、結局同じ事故が形を変えて再発する。起動は広く、判定は内側で行う。
- 次の場合は起動しない。
  - 通常の設計議論（新機能の要件整理、実装方針の相談など、修正提案という形を取っていないもの）
  - 利用先repository自身のcode・設定・docsへの修正提案（このpluginの成果物ではないもの）
  - 既に書かれているplugin（`tumeda-dev`）のskill・docsの決まりを、誤りが起きた時にそのskillを読んでいなかったために守れなかった誤り（sessionの要約の後に起動し直していなかった等）。そのskillに文を足しても、読まれなければ効かない。読まれなかった理由の側（skillの起動の条件・description、skillを呼ぶ側の手順、hook）に直す所があれば、その修正を提案として扱う。起動の条件やhookが既にあり、従わなかっただけなら、提案にしない。決まりが読める状態だったのに繰り返し外れた誤りも、そのskillに文を足す提案にしない。機械で止める案（hook、script）があれば、その案を提案として扱う。見分け方は[`doc-enricher`の手順5](../../task-design/doc-enricher/SKILL.md#5-repositoryが今どうなっているかを読んで確かめる)の「指示で直せることと、構造上の問題を分ける」が持つ
    - 判断の問い: 「誤りが起きた時、その決まりを書いたskillを、その場の文脈で読んでいたか」
      - この問いには、覚えや当時のフィードバックに書いた原因でなく、sessionの記録（そのskillを最後に起動した時と、その後のsessionの要約の有無）で答える

## 作業先を切り替える前の保留判定

起動gateを通った後、実際の利用者指示に、個別または同じ作業内の即時の指示があるかを確認する。
即時の指示があれば、下の「plugin repositoryの判定」から即時引渡しへ進む。
慣習や過去の指示から即時を補わない。範囲・期間が分からない時は、その不足だけを確かめる。

- やってしまいがちな行動: 時期を述べる句（「〜の前に」「〜する時に」）を、即時の指示と読む。例えば、利用者の「UIを考える前にUIの設計のskillを作って再発防止をしようと思う」を、今の作業の画面を考える前にpluginへ渡す指示と読み、plugin repositoryに設計の記録とbranchを作った。利用者は即時を求めておらず、引き渡しを取り下げた
- それをやると何が起きるか: 利用者が求めていない作業先の切り替えと、取り下げの往復が生じる。元の作業の文脈も、一度離れる
- 正しい判断のための問い: 「この句は、引き渡す時点を指示しているか。作るものの性質や、作業の順を述べているだけではないか」。どちらか読み分けられなければ、引き渡す時点だけを確かめる


即時の指示がなければ、既定どおり保留する。[保留と再開](pending-escalations.md)を読み、元作業への保存・条件確認と、条件成立後に閉じてから引き渡す順を扱う。
既存保留メモの再確認・再開も同じ文書で行う。保留を保存した時は元作業へ返す。条件成立後の実際の転送は下の既存経路へ戻る。

提案を直すと、同じ元の作業の残りの進め方が変わる時だけ、提案を示す時に即時を勧める次の一問を出す。
自分で即時に切り替えず、利用者の答えに従う。それ以外の提案では勧めない。

> この改善を保留すると、今の作業の残り（{変わる工程}）が今のskillの規則のまま進み、後でやり直しになる。
> a. 今すぐpluginへ引き渡す　b. 保留して、今の作業の後に引き渡す

判断の問い: **「この提案が直す規則に、今の作業の残りの工程が従うか」**

新しいskillを作る提案に即時の指示が出た時は、元の作業が、そのskillの受け持つ場面を一度通し終えたかを確かめる。
通し終えていなければ、保留を勧める次の一問を出す。自分で保留に切り替えず、利用者の答えに従う。

> このskillが満たすべきことは、今の作業でこの場面（{場面と、通し終える所。例: 画面ならWHY → WHAT → HOW → 作って見る}）を一度通すまで分からない。
> a. 今の作業でこの場面を通した後に引き渡す　b. 今すぐpluginへ引き渡す

判断の問い: **「元の作業は、このskillが受け持つ場面を一度通し終えたか」**

- やってしまいがちな行動: 一つの失敗の事例から、新しいskillを作れると考えて即時に引き渡す
- それをやると何が起きるか: 一つの失敗が示すのは、起きた誤りの一つの形だけで、その場面で満たすべきことの全体ではない。例えば、画面の設計の誤りから画面の設計のskillを作ろうとし、利用者に「まだ1周終わってなくて、何が満たせてればいいかわかってないのにスキルができると思ってるのが理解できない」と正された。一周を終えると、満たせていればよかったことが十件以上見つかった

この判定は現在がplugin repositoryでも省略しない。


## plugin repositoryの判定

### 判定方法

`git rev-parse --show-toplevel`で現在のGit rootを取得する。取得できた場合、そのrootにこのplugin自身のskill群（例: `plugins/tumeda-dev/skills/`）が存在するかを確認し、存在すればplugin repositoryとみなす。

Git rootが取得できない、またはこの判定だけではplugin repositoryかどうかを確定できない場合は、そのまま進めず停止する。提案は現在のsessionに残したまま、ユーザーへplugin repositoryのpathを尋ねる。推測で判定しない。

### plugin repositoryだった場合

現在のrepositoryが既にplugin repositoryであれば、移動もrepository固有情報の除去も不要である。そのまま`task-design`を`branch_from_basename=true`で起動し、このskillは終了する。

## plugin repositoryでない場合の引き渡し

### 引き渡す内容

次の四点を、利用先repository固有の情報を除いた形で取り出す。

- 提案の内容
- その提案が必要だと分かった具体例
- 提案の根拠
- 利用者が合意した範囲。引き渡すことへの合意と提案の中身への合意を分け、利用者の原文を添える。中身や根拠をassistantが書いた場合は、その旨を示す。

受け取った側は、利用者の原文で確かめられない中身を未合意として扱い、設計で改めて合意を取る。

中身が元の作業で合意済みでも、plugin のどこに置くか（file、節、索引の並び）と、置き場に合わせた文面は、利用者の原文で置き場まで確かめられない限り未合意として扱う。設計の骨格への合意を、置き場への合意と読まない。例えば、引き渡された中身が元の作業で合意済みだったため、骨格への「OK」を受けて置き場を議論せずに plugin へ反映し、利用者に「骨子を合意しただけで、文面の方針決まっても配置場所などもまだ議論必要」と正された。

提案が当てはまる範囲と置き場の候補は、[`doc-enricher`の「4. 当てはまる範囲を測る」](../../task-design/doc-enricher/SKILL.md#4-当てはまる範囲を測る)と[「6. 置き場所を決める」](../../task-design/doc-enricher/SKILL.md#6-置き場所を決める)の測り方で決める。範囲の段は plugin の中で数える（手順の一か所 → 一つの skill → skill や docs の群 → plugin 全体）。確かめた具体例の段から始め、広げるのは、別の実例を名指しして確かめた時だけにする。置き場は、約束する範囲がその範囲と一致する所にする。保留メモに控える時も、引き渡された提案を受け取って設計する時も、同じ測り方で決める。

- やってしまいがちな行動: 一件の具体例から決まりを見込みで広げ、広げた決まりに合わせて、どの会話でも読まれる所（思考の標準、`AGENTS.md`の見本、think-through の入口）を、読まれるという理由で置き場に推す
- それをやると何が起きるか: 範囲に合わない所に決まりが置かれ、毎ターン・毎 session 読まれる所が、確かめていない決まりで太る。例えば、利用者に merge を任せた PR の状態を取り直さずに古いまま告げた誤りから、「外の状態全般を、告げる前に取り直す」決まりを作り、思考の標準の新しい場面に、次に `AGENTS.md` の見本に置く案を推した。利用者に「拙速にthink側に寄せれば良いと考える悪癖じゃない？」「さらに抽象化して最大公約数すなよ。そんなことしたらAGENTS.mdが太ってしょうがないだろ」と正され、決まりは PR を作る二つの手順に一文ずつ置いた
- 正しい判断のための問い: 「この範囲で成り立つと確かめた、今回とは別の実例を名指せるか。この置き場を選ぶ理由は、範囲が一致することか、よく読まれることか」

除去すべき固有情報（利用先repository名、所有者名、絶対path、固有ドメイン名、固有の設計の記録のslugなど）の規約はこのskillが持たない。正本は`import-into-plugin`（[`../import-into-plugin/SKILL.md`](../import-into-plugin/SKILL.md)の「リポジトリ固有情報の除去」）である。除去すると提案の意味が保てなくなる場合は、無理に一般化せず、`import-into-plugin`が定める規約に従って停止する。

### 作業対象の切り替え

working directoryをplugin repositoryへ移す。作業branchは、`task-design`が呼ぶ`prepare-design-record`が作る。

実行環境が、作業directoryの外への移動を保たない時（Claude Codeでは、sessionの作業directoryに無いdirectoryへ`cd`しても、commandの後に元のdirectoryへ戻る）は、plugin repositoryをsessionの作業directoryに加えてから移る。加え方は実行環境が持つ（Claude Codeでは`/add-dir`。使えない時は、settingsの`permissions.additionalDirectories`。どのsettingsのfileに書くかは、利用先repositoryの実行の許可の決まりに従う）。settingsを書き換える前に、利用者の承認を取る。加えられない時は、各commandでplugin repositoryの絶対pathへ移ってから実行し、`prepare-design-record`が設計の記録をplugin repositoryの`.design-records/`に作ったことを確かめる。

移ったら、作業branchを作る前に、既定branchをremoteの最新へ揃え、plugin repositoryの配布version（`plugins/tumeda-dev/.claude-plugin/plugin.json`の`version`）と、利用者の環境で実行中のpluginの版を比べる。plugin repositoryの方が新しければ、作業を始める前に利用者へpluginの更新と反映（[取り込みと反映](integrate-plugin-changes.md)の8）を案内し、反映の後に続ける。古い版のskillのまま始めると、plugin repositoryで変わった手順や記録の置き場と食い違う記録を作る。

`prepare-design-record`は起動時のworking directoryを基準に`.design-records/`を解決する。working directoryの切り替えだけが、これから行う作業対象を`task-design`へ伝える唯一の手段である。切り替えを省略すると、`prepare-design-record`は利用先repository側の`.design-records/`を解決してしまい、提案は結局利用先repositoryに記録される。

### 起動するもの

working directoryの切り替えが終わったら、plugin repositoryで`task-design`を`branch_from_basename=true`で起動する。以降の設計・議論・実装は`task-design`の通常flowに委ねる。

このrepositoryへの変更は利用先からの提案が起点であり、その都度固有の題材になるためissue番号のような安定した識別子を持たない。branch名を設計の記録のdirectoryのbasenameに揃えると、branch一覧が日付順に並び、branch名から設計の記録を一意に引ける。

### 利用先側に残すもの

利用先repositoryのdiscussion fileには、次の三つだけを残す。

1. この提案はplugin repositoryで扱う旨
2. plugin repository側で作業する設計の記録のdirectoryのbasename
3. 引き渡した提案の要旨（一行）

議論の続きや合意内容そのものを利用先側に書き足さない。続きはplugin repository側の記録が正である。

## 引き渡し後

- 利用先repository側の元taskは中断したまま残る。plugin repository側の作業が終わってから、その続きに戻る。
- 修正したskillは、pluginをupdateしただけでは、今実行中のsessionへ反映されない。skill内容はsession開始時に読み込まれるためである。反映する操作は[取り込みと反映](integrate-plugin-changes.md)の8に従う。
- **escalateのためにsessionを新規作成しない。** 新規作成するとcontextが失われ、元taskと進行中の議論の両方を説明し直すところから始まる。escalateは、提案が生じたsessionの中で行う。
- 元taskを旧版のskillのまま続けるか、反映して修正後のskillで続けるかは、ユーザーが選ぶ。このskillが代わりに決めない。

### plugin repositoryでの作業完了後の取り込み

plugin repositoryでの作業がcommitまで終わったら（plan無しなら`task-design`の`wrap-up.md`の公開、planがあればtasklistのcommit）、[取り込みと反映](integrate-plugin-changes.md)に従い、PRを記録として作り、手元で`main`へ取り込み、pluginをupdateする。

## 責務境界

このskillは引き渡しの経路だけを持つ。次の判断・規約はそれぞれの正本に委ね、複製しない。

- 利用先固有情報の除去規約・意味保存の判断 → `import-into-plugin`
- 議論の進行、提案・feedback・決定の記録 → `facilitate-discussion`
- repository固有文脈、配布version規約 → `maintenance-plugin-context`
- plugin repositoryでの設計・実装 → `task-design`（実行は`tasklist-executor`、`advance-roadmap`）

## このskillが絶対にやらないこと

- 提案についての議論を自分で進行・継続しない。議論は`facilitate-discussion`に委ねる。
- 固有情報の除去ルールを自分で定義・判断しない。`import-into-plugin`を参照するだけで、規約そのものは持たない。
- 専用の設計・実装processを持たない。plugin repositoryへ移った後は`task-design`の通常flowに従う。
- version bumpの要否や区分を自分で決めない。
- plugin repositoryかどうかの判定を保留したまま、あるいは推測だけで、利用先repositoryのまま議論や記録を進めない。
