# 原因ownerへ戻し、決定の後にreviewする

[SKILL.md](SKILL.md)の担当が、次の時点で読む内部指示である。同じownerが実行し、別agentへ委譲しない。

- SKILL.mdの「認識齟齬を原因ownerへ戻す」で、選んだdecisionが認識齟齬または修正要求を扱うと判定した時: 具体案を作る前に、原因を分類する
- consumerが決定を対象成果物へ即時反映した後: 同じテーマの次の論点を選ぶ前に、決定の後のreview（origin review）を行う

認識齟齬または修正要求に当たるかの判定は、全経路で行うためSKILL.mdが持つ。このfileは、判定が当たった後の原因の分類と、決定の後のreviewを持つ。

## 原因を分類する

原因を次のいずれかへ分類する。

| 原因owner | 判定 | discussionで先に合意するもの |
| --- | --- | --- |
| 成果物固有 | 共有知識とprocessは足りており、今回の成果物だけが合意内容から外れている | 具体ケースの修正 |
| repository知識 | codeだけでは分からない永続的な設計意図、制約、探索導線がREADMEまたは既存docsに不足している | `doc-enricher`を提案modeで起動し、具体ケースが当てはまる範囲を確かめたdocs修正 |
| skill | repositoryを問わず再発する思考、設計、discussion、実行processの問いまたは順序がskillに不足している。skillに書かれていたが、誤りが起きた時にそのskillを読んでいなかった時は、skillの不足にしない（`escalate-plugin-skill-fix`の起動gate） | 具体ケースを必要性の実例とし、別domainでも機能するか検証した対応skillの修正 |

原因ownerがskillで、そのskillがこのplugin（`tumeda-dev`）のskill・docsであり、今のrepositoryがplugin repositoryでない時は、`escalate-plugin-skill-fix`へ渡す（既定は、元作業の保留メモ）。訂正が提案の形をしていなくても、この分類から渡す。

## 一般則と具体ケースの順

repository知識またはskillの不足では、具体ケース固有の修正を先に合意しない。原因ownerの一般則を主decisionとして合意した後、元の具体ケースをその適用例として必ず再評価する。一般則だけで変更が一意に決まらなければ、残る判断を具体ケース側のdecisionとしてdiscussionへ保存する。

ここでいう一般則は、原因ownerのdocsまたはskillへ実際に書き込む修正内容そのものを指す。原因の分類結果、抽象的な規則文、再発防止の方針だけを`提案N`へ置かない。どのfileのどの位置へ何を書き、何を削るかを読者が判断できる修正案として提示する。原因の分類と追跡は、その修正案がなぜ必要かを示す`検討記録`が所有する。

一般則を先に合意することと、対象fileへ即時適用することは分ける。適用先、適用方法、適用時期はconsumerが所有する。consumerは他の未決事項との依存関係を判定し、独立していれば即時反映し、依存があれば自身のworkflowで反映待ちとして扱う。稼働中のskillまたはdocs体系自身の不備は通常、個別論点の結論から独立して存在するため、依存関係gateを通した結果として即時反映になることを基本的な期待とする。

## 決定の後にreviewする

consumerがdecisionを対象成果物へ即時反映した場合、このskillは同じテーマの次の論点を選ぶ前に、そのoriginating decisionについて`doc-enricher`を提案modeで一度だけ起動する。repository知識不足の分類時に同じoriginから起動済みなら、それを一回として数える。`doc-enricher`が提案・適用したdocs変更から同じoriginのreviewを再帰起動しない。候補のうち、originating decisionの中身をそのまま書き留める変更と導線だけのものは、SKILL.mdの「変更の権限から経路を選ぶ」の合意した決定を書き留める後続として適用し、次の提示と同じmessageで報告する。決定に無い判断を含む候補だけを、`doc-enricher`の承認gateに従って同じdiscussionへ提案・合意・結果を保存する。候補がなければreview済みであることだけを適用結果として保存する。

origin-reviewで追加の調査・比較・一般化等を行う場合は、[iteration.md](iteration.md) 全文を読み、その「内部検討を記録する」の手順を使う。
originのdiscussionの該当する回へ接続し、目的別formatの入力保存から結果保存までを通す。
この接続だけで次の外向き回を作ったり、提案準備を始めたりしない。新しい採否が必要になった時だけ論点選択へ戻す。
既に得られたreview結果を保存するだけなら、未実施の調査や形式だけの内部loopを作らない。

task-designの締めくくり（`wrap-up.md`）などconsumerが持つtheme横断の`doc-enricher` reviewは、このdecision単位のreviewとは別の最終safety netである。decision単位でreview済みの候補を重複提案しない。この原因routingとdecision単位の起動条件をconsumer skillまたは`doc-enricher`へ複製しない。
