# Plugin version

pluginの配布versionを変更する時、配布前に宣言値を検証する時、成果物の破壊的変更を記録するかを決める時だけ、この内部指示を読む。

`tumeda-dev`の配布versionはSemVerに従い、**release versionとして`MAJOR.MINOR.PATCH`だけ**を使う。`1.0.0`のように3つの非負整数を`.`で結ぶ。SemVerで許されるpre-release/build metadataも、このpluginでは使わない。

- 禁止: `1.0.0+codex.20260720074613`、`1.0.0-dev`、日時・host名・cachebusterを足した形式
- 破壊的変更はMAJOR、後方互換な機能追加はMINOR、後方互換な修正・文書変更はPATCHを上げる
  - MAJORを上げる理由が、以前の版のskillが作った成果物を、今の版のskillやscriptが見出し・labelの名前や、置き場所のpathで読めなくなることなら、その成果物のテンプレートと同じdirectoryの`breaking_changes/`に記録を残す。無ければ作る。
    - 記録しない変更: 成果物を読む側に影響しない変更（読まれない見出しの言い換え、テンプレートへのsectionの追加、記入guideの書き直し等）。git logと各作業の記録で辿る。
    - 1件のfile: 名前は`YYYYMMDD-slug.md`。変わった版、旧名と新名の対応、変えた理由、古い成果物の読み方を書く。
    - `breaking_changes/`のREADMEには、記録の対象がこの変更だけであることと、そのskillの成果物での具体例を書き、線と1件の書き方はこの規則を参照する。
- MINORとPATCHの境界は「consumerが新たに呼べるものが増えたか」で判定する。新しいskill、新しいparameter等、利用側の呼び出し方が増えるならMINOR。既存skillの内容修正、docsの追加・変更はPATCH。新規fileの追加それ自体はMINORの根拠にならない。区別しているのは機能追加か文書変更かであり、file数の増減ではない
- 配布する変更には、変更内容に見合うversion bumpを一度だけ行う。cacheを更新したいだけのsuffix追加や同一releaseの再versioningはしない
- Codexのcache更新に`update_plugin_cachebuster.py`を使わない。必要なら正式にPATCH以上を上げてから、通常の再install / reload手順を使う

versionを変更または配布前に検証する時は、`tumeda-dev`の次の宣言値が同じ`MAJOR.MINOR.PATCH`であることを確認する。

- `plugins/tumeda-dev/.codex-plugin/plugin.json` の `version`
- `plugins/tumeda-dev/.claude-plugin/plugin.json` の `version`
- rootの`.claude-plugin/marketplace.json` の `version`
- rootの`.claude-plugin/marketplace.json` の `plugins[]` 内、`name: tumeda-dev` の `version`

いずれかにsuffixがある、または値がずれる時は、そのままinstall / releaseしない。変更の互換性を判定して正しいrelease versionへ揃える。

宣言値に加えて、`scripts/verification/validate-plugin.mjs` の `expectedRelease` を同じ値へ更新する。これは配布manifestの宣言値ではなく検査側の期待値であり、四つの宣言値が揃っていることに加えて、意図したrelease versionであることを確かめる。更新しないと`plugin validation failed`になる。version bumpは宣言値四箇所と期待値一箇所の計五箇所を一度に変える作業である。

`expectedRelease`を宣言値から動的に読ませない。四つが揃ってさえいれば通る状態になり、意図しないversion変更を検知できなくなる。
