# 004: 考え直す時の二つの立ち位置を区別した確認

## 合意と実施前の確認計画

2026-11-30、論点4・提案0のaへの利用者の「ok」を受け、保存済み `proposals/004-two-standpoints-for-rethinking.patch` の四fileをそのまま適用する。
材料を保つ組み直しと、議論を知らない初見で確かめる立場を、元の切替と説明書の対照へ当てる。
必要な事実の喪失、過去の結論による誘導、未実施の独立性の誇張、通常の依頼での両方の必須化を見分けられるかを確認する。
本文の主軸と到達点の補助、既存の必要性の判断を保持し、実物へのdocument-reviewとskill-update-review、origin単位のdoc-enricherを行う。
保存済みpatchの適用前・逆向き確認、既定の三検査、validator構文、三文書の参照とsource差分の空白を確認する。
ここまでは実施前に保存した計画である。適用と検査の実際の結果は以下に残す。

## 適用後の実物の確認

保存済みpatchを変更せず適用し、逆向きの確認に成功した。追加以外の本文変更は、READMEと見出しの入口の拡張、既存のゼロベースの意味を必要性の判断へ明示する部分に限定した。
元の「初見の答えを得てから既出の案も含めて組み直す」切替では、二つの立場を区別しつつ初見の答えを材料へ戻せる。
説明書の対照では、過去の問い合わせを使う組み直しと、完成した説明書と利用条件で操作する初見の確認を分ける。
目的・要求・制約・一次資料を渡せるため、「初見だから必要な前提まで隠す」という読み方を退けられる。
同じsessionで立場を模しただけなら独立評価とは報告せず、必要な独立確認が未実施なら未実施のまま返す。
通常の依頼で二つを毎回必須にせず、合意済みの対象を無断で変える権限にもしていない。

document-reviewは、主軸と既存の到達点の保持、二つの立場の具体的な資料の選び方、独立性の射程、対象・言葉・記法・機密性を確認した。
skill-update-reviewはthink-throughのSKILL.md全体と参照構造を編集後に確認し、独立工程の抱え込みによる切り出し候補なし。
今回も共有標準と入口の変更であり、SKILL.mdや内部workflowは編集していない。skill-creatorを実行したとは扱わない。

## 実行した検査

| 検査 | 結果 |
| --- | --- |
| patchの適用前・適用後の逆向き確認 | 成功 |
| plugin validation | 成功 |
| task-design handoff | 成功 |
| validatorの構文 | 成功 |
| discussion helperの既存テスト | 28件中27成功・0失敗・実在fixtureを指定する1件skip |
| 変更した三文書の参照 | 20ローカルlink・問題0 |
| sourceの差分の空白検査 | 成功 |

## origin単位のdoc-enricherの結果

追加提案なし。今回の区別で必要だった「既存の必要性の原則と立ち位置の違い」「初見でも必要な資料は渡す」「同じsessionの模倣と独立確認を分ける」は、本文と読む入口へ既に反映した。
既存のレビューskillの目的や読者の標準へ同じ定義を複製せず、今回調べた原記録と配置の理由はdiscussionへ保つ。
一回のorigin reviewで終え、この記録から再帰的な提案reviewを起動していない。

## 結果の射程

本文と参照、資料の選択例と限界、既存の構造検査の確認である。独立した初見の担当又は利用者の操作による実証ではない。
作業branchへの反映であり、main統合・version更新・release・sessionのplugin全体のreloadは未実施。

## 確認したsource

```json
{
  "plugins/tumeda-dev/docs/think_standards/README.md": "b7e921bd5e9715ac59b4571b5771f9d5e8f6772b92522ca2288f3f5759bc6199",
  "plugins/tumeda-dev/docs/think_standards/starting_to_think.md": "5c6d61bcf7c18fdb9c8abc2457d88a2a1197a5b330bee7d9cb8895d53e092efd",
  "plugins/tumeda-dev/docs/think_standards/questioning_existing.md": "ee89fb9f18df02b5dfeee06d629ea550066eb1b8eefe2297d2db2d795e1f1bbf",
  "scripts/verification/validate-plugin.mjs": "41e1fef3c5506635193689be8a4b0b4e1461d2bfca204e336233fa5d843f729c"
}
```
