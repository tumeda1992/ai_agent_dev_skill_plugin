# 001: 作成とレビューの原則をthinkへ反映した確認

## 合意と適用範囲

論点1・提案0のaを、2026-11-30の利用者の選択で採用した。汎用の思考に具体的なレビュー手順を混ぜないという選択理由もdiscussionへ保存した。
保存済みの `proposals/001-quality-before-review.patch` をそのまま適用した。既存の本文を削除・移動せず、READMEの入口と新しい標準38行を追加した。
正本の2fileに加え、root READMEの「skillまたはdocsを追加・変更したら、対応するassertionを同じ変更で足す」という規約に従い、既存validatorへ入口・主軸・独立レビューとラフ案の境界を守るassertionを追加した。別のスキルの動作は変えていない。

## 文書の判断と、その境界

原例の「判断の根拠を作る仕事を確認担当へ渡す」構成では、その仕事を作成へ戻す。数値報告の例でも、作成時の出典確認と、後の独立した取り違えの検出を両立する。
反対に、方向性のラフ案には最終製品の全証明を求めず、その段階の目的で判断する。作成側が基準を使うことを理由に、独立したテストやレビューを撤去しない。
これらは本文の静的な当てはめであり、別agentを起動して発見率を測定した結果ではない。

document-reviewは、原則と具体例・戻し先・限界を合わせて読めるか、対象・言い回し・名前・機密性・暫定性を確認した。既存READMEの削除はなく、追加の入口は既存の場面選択に従う。
skill-update-reviewを編集後にも適用し、think-through/SKILL.mdの全体と参照構造を確認した。独立した状態・返却を持つ工程を抱え込む変更ではなく、追加の切り出し候補はない。
今回は共有の思考標準と索引の追加であり、SKILL.mdやその内部workflowを編集していない。skill-creatorを実行したとは記録しない。
doc-enricherのorigin reviewは一回実施した。coreとevolution_policyに場面別の配置規則があり、新しい本文とREADMEに原則・例・入口があるため、同じ理由を別の文書へ重ねる追加提案はない。

## 実行した検査

| 検査 | 結果 |
| --- | --- |
| 保存済みpatchの `git apply --check` と適用 | 成功 |
| `node --check scripts/verification/validate-plugin.mjs` | 成功 |
| `node scripts/verification/validate-plugin.mjs` | plugin validation passed |
| `node scripts/verification/test-task-design-handoff.mjs` | task-design handoff tests passed |
| `node --test plugins/tumeda-dev/skills/facilitate-discussion/scripts/inspect-discussion.test.mjs` | 27件成功・失敗0・指定fixtureを要する1件skip |
| 変更した本文・READMEの相対参照 | 2file・15参照・問題0 |
| 対象sourceの `git diff --check` | 成功 |

構造検査が通ることを、思考の実運用の成功や欠陥不在の証明にはしない。
配布versionは未更新。現在の変更は作業branch上の反映であり、main統合・release・実行中のpluginのreloadはまだ行っていない。

## 確認したsource

```json
{
  "plugins/tumeda-dev/docs/think_standards/README.md": "3af9665ab5b8694bbffddc8696c4f813be6f22f56aceeb2841c99951a4047591",
  "plugins/tumeda-dev/docs/think_standards/creating_and_reviewing.md": "7922ecd18b2e11908af62a3d65fd0080c9f1fbe53e8fbb3f5e3912a84a12f99d",
  "scripts/verification/validate-plugin.mjs": "23949e2a62374bf28215c784927e1b27d01f0f550900cb779d9e21a006c749ac"
}
```
