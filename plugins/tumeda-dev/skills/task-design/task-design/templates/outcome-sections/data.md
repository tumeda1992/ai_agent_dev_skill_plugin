### データモデル

<!--
静的な視点: 「完成後のdataがどう表現されるか」を具体的な行と複数のcaseで示す。

なぜ必要か:
- field名と型だけでは、その表現が正常、未設定、複数要素、取得できない等のcaseを破綻なく保持できるか分からないため。
- schema定義だけで整合性を確認したつもりになり、実装中にplaceholder、区切り、null、既存dataとの互換を決めることを防ぐため。

NG:
保存済み文書:
- Source URL: string
- Author: string
- Content: text

具体的な記述例:
| Source URL | Author | Content |
| --- | --- | --- |
| https://example.com/articles/42 | editor-a | First section... |
| https://example.com/articles/43 | editor-b | Overview...\n---section---\nDetails... |

case:
- 単一のsection: Contentに1 section
- 複数のsection: Contentに「---section---」区切りで連結
- 取得できないsection: 「[unavailable]」というplaceholderで埋める

case選択のMUST:
- 正常な完成状態だけでなく、未設定・空、既存の別の型、境界・失敗を含める。
- 関連または状態を追加する場合、作成後だけでなく、更新・削除・関連のない既存の行も示す。
- 抽象的な「保持できる」ではなく、実際に入る値で示す。

更新・削除caseと不変条件を書く条件:
- 今回、関連または状態を追加・変更し、更新・削除後の行、連動する削除、残る値が一意でなければ専用の表を使う。
- 今回の変更が一意性、順序、関連、既存値との互換へ影響するなら、不変条件を具体値または判定できる決まりで示す。
- 今回変わらない操作と不変条件を機械的に並べない。該当しない専用の欄は差し込まない。

このsectionに書くこと・書かないこと:
- このsectionには、操作の前後の具体値、行・関連の有無、連動する削除、残る値、全てのcaseに共通する整合の条件を書く。
- 操作する人の操作、呼び出しの順序、止まる段階は`interaction-flow.md`に書く。このsectionへ順序を写さない。

判断基準:
- 想定する複数のcaseが、その表現で破綻なく入るか。
- null、空、placeholder、既存値との互換を実装者が決めずに済むか。
  - 状態や段階によって埋まらない列がある時、table を一つにするか分けるかを、[`entity_modeling/table_mapping.md`](../../../../../docs/development_standards/entity_modeling/table_mapping.md) を読んで決めたか。
- 操作フローに出る状態の変化と、この行の例が矛盾していないか。
-->

**{table / collection / state名}:**

| id | {field 1} | {field 2} | {relation / state} |
| --- | --- | --- | --- |
| {具体値} | {具体値} | {具体値} | {具体値} |
| {別caseの具体値} | {具体値} | {null / 空 / placeholder等} | {具体値} |

**代表的なcase:**

- {正常な完成状態}: {どの行・値で表現されるか}
- {未設定・空}: {null、空文字、行なし等のどれで表現するか}
- {既存の別の型}: {今回の変更後もどう保たれるか}
- {取得できない・失敗}: {保存するか、placeholder、変わらない状態}

**更新・削除後のdata:**

| 操作 | 操作前 | 操作後 | 関連するdataへの影響・残る値 |
| --- | --- | --- | --- |
| {更新または削除} | {具体的な行・状態} | {具体的な行・状態} | {関連する行、連動する削除、残す値} |

**不変条件:**

- {どのcaseでも保つ関連}: {具体的な判定の決まり}
- {一意性、順序、既存値との互換}: {破綻を検出できる条件}
