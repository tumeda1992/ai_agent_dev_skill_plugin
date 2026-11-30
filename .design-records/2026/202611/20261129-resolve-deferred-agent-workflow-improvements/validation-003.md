# 003: 構成要素を選別し、具体で磨く標準の確認

## 合意と実施前の確認計画

論点3・提案0のaへ2026-11-30の利用者の「ok」で合意した。新規文書の構造・内容と入口の保存済みpatchを採用し、本文を作成して実fileをreviewする。
本文の五つの見出しが、それぞれ候補の析出・働きの選別・重要な要素の実質・再選別・実質的な前進を判断できる内容を持ち、固定の要素数や全件の記入表になっていないかを確かめる。
元の一覧の書換え・試しの件だけの精密化・一要素変更後の残りの固定と、研修で演習とテストが代替できる／できない対照、骨子と実行詳細の段階差を机上で照合する。
本文を作成した後、document-reviewとskill-update-reviewの編集後確認、origin単位のdoc-enricherの提案reviewを行う。
保存済みpatchの適用前・逆向き確認、新本文と入口のlink、既定の三検査・validator構文・source差分の空白を確認し、結果と限界を以下へ残す。

ここまでの記述は実施前に保存した計画である。実際の結果は以下に残す。

## 作成した本文と実物のreview

合意した五つの見出しと主軸で `selecting_and_refining_components.md` を作成した。入口・validatorの三fileは保存済みpatchを変更せず適用した。
本文は、必要な働きから候補を出すことと、既存のskill名・問い・例の答えを材料にすることを分けた。候補を無くした場合の実際の判断を比べ、他が全て／一部を担える場合と、欠けが生まれる場合で、統合・削減・置換・追加・分割を選べる。
磨く対象の重要性は仕組み全体への影響から比べ、試しの件の目立つ箇所を選んだ後に理由を付ける形を見分ける。
一要素の方法が変わった後は残りの分担と必要性へ戻し、影響のない要素は残す。全体を毎回作り直す規則にはしていない。

| 対照 | 本文から判断できること |
| --- | --- |
| 観点の一覧だけを増やす | 必要な働きと、無くした時に誰が何をできなくなるかが無ければ選別した根拠にならない |
| 試しの件の答えだけを詳しくする | 具体的な改善の価値は認めても、仕組みのどの方法を変えたかが別に必要 |
| 演習で独力の判断の証拠まで取るように変える | 同じ働きを持つテストを代替できるか、残りの構成へ戻って選別する |
| 講師の誘導付きの演習と独力を測るテスト | 同じ題材でも役割が異なり、統合する根拠にはならない |
| 全てを全体管理の一語へ入れる | 名前だけを減らしても、働きの重複と欠けを解いていなければ最小の構成とはしない |
| 骨子を合意し、実行方法の詳細はTBD | 骨子への合意はできるが、実行できる本文や全体の動作を確認した完了へ広げない |

document-reviewは実fileを読んで適用した。本文の各節で候補の根拠・選別・中身の方法・再選別・前進を読者が具体の仕事へ当てられるかを判定した。
構成を選別する場面に限定し、個別の問いごとの全件記入表、固定の要素数、点数表、専門の管理役を加えていない。
命名の判断、文書の濃さ、具体と抽象の往復、既存の必要性の基準は正本への参照を使い、語の定義や本文をコピーしていない。
全追加文は合意したoutlineと原の要求へ対応し、新しい意味の採否を必要とする変更はない。元作業の固有名・domain・絶対path・作業slugは移植していない。

skill-update-reviewを編集後に同じ担当が適用し、think-through/SKILL.md全体と参照構造を確認した。独立の状態・完了・返却を持つ工程を抱え込ませておらず、追加の切り出し候補なし。
今回も共有の思考標準と入口の変更であり、SKILL.md・内部workflowは編集していない。skill-creatorを実行したとは扱わない。

## 実行した検査

| 検査 | 結果 |
| --- | --- |
| 入口とvalidatorのpatch適用前・適用後の逆向き確認 | 成功 |
| `node scripts/verification/validate-plugin.mjs` | plugin validation passed |
| `node scripts/verification/test-task-design-handoff.mjs` | task-design handoff tests passed |
| `node --check scripts/verification/validate-plugin.mjs` | 成功 |
| discussion helperの既存テスト | 28件中27成功・0失敗・実在fixtureを指定する1件skip |
| 新本文と入口の三文書 | 26ローカルlink・問題0 |
| sourceの差分の空白検査 | 成功 |

## origin単位のdoc-enricherの結果

追加提案なし。この作業で考え分けた「要素を減らすことと働きの選別」「例の答えの精密化と方法の磨き込み」「一要素の変化と全体の再選別」は、新しい本文と読む場面の入口へ反映した。
現在のrepositoryから同じ内容を使うために別の恒久文書を増やす必要はない。今回の合意と原記録の調査の経緯はdiscussionの仕事として残す。
一回のorigin reviewで終え、このreviewの記録を起点に再帰的なreviewを作っていない。

## 結果の射程

実fileの内容・境界・入口と参照、既存の構造検査を確認した。説明用の研修を実施した結果や、別agentがこの標準を使って常に正しく行動することの実証ではない。
作業branchへの反映であり、main統合・version更新・release・sessionのplugin全体のreloadは未実施。

## 確認したsource

```json
{
  "plugins/tumeda-dev/docs/think_standards/README.md": "555335773d9a81897bcbdd62410da8fa243a5a6b3b9c4266f90349283177c8fe",
  "plugins/tumeda-dev/docs/think_standards/advancing_discussion.md": "dde1351bd17eeda25286656694b8e6f0cfac0248870b7a7a0315feb7365ea0d0",
  "plugins/tumeda-dev/docs/think_standards/selecting_and_refining_components.md": "6ed8cb1dc30787d5e096d19ec45ae73ed5c6f0ba7296cf139b78886fec61272b",
  "scripts/verification/validate-plugin.mjs": "408f84885db3a0161d041261073aded7e8a37fd756348985128ab82d64719129"
}
```
