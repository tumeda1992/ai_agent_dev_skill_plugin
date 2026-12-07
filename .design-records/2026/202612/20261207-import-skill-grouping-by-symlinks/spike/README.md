# 技術検証: host が群に分けた skill を plugin から読むか

`build_and_check.sh <出力先>` が、使い捨ての plugin を 4 通り作り、`claude --plugin-dir <dir> plugin details <name>` で読まれた skill を出す。出力先は追跡しない場所（scratchpad 等）にする。

## Claude Code（2.1.311、disk から読み込ませて確認。2026-12-07）

| 置き方 | 読まれた skill |
| --- | --- |
| 1. `skills/<群>/<skill>/`、manifest の `skills` に何も書かない | `flat`（直下の skill）だけ。群の中の `alpha`・`beta` は読まれない。既定の `skills/` の走査は 1 階層だけ |
| 2. 1 に加え、manifest の `skills` に群の directory を並べる | `alpha`、`beta`、`flat` |
| 3. `skills/<skill>` を、plugin の中の群の directory（`groups/<群>/<skill>`）への相対 symlink にする | `alpha`、`beta` |
| 4. `skills/` の外（plugin の中の `groups/<群>/`）に群を置き、manifest の `skills` で指す | `alpha`、`beta` |

限界: `--plugin-dir` は disk の上でそのまま読み込む。marketplace から入れた時は plugin の directory を cache へ写す。公式文書は、plugin の中で閉じた相対 symlink は写しでも保たれ、plugin の外を指す symlink は捨てられると書く（`code.claude.com/docs/en/plugins/host-marketplace.md` の「Share files within a marketplace with symlinks」）。写した後の読み込みは、この検証では確かめていない。

## Codex（文書と source を読んだ結果。実機では確かめていない。2026-12-07）

手元に codex CLI が無く、実機では確かめていない。下は公式文書（`learn.chatgpt.com/docs/build-skills`、`developers.openai.com/codex/plugins/build`）と、openai/codex の main（2026-12-06 時点）の source と test を読んだ結果である。

- repository の skill（`.agents/skills`）: cwd から repository の root までの各階層を探す（文書に記載）。各 root の中は再帰的に探し、深さ 6 まで。`.` で始まる directory は除く（source と test）。directory の symlink はたどる（文書に記載）
- plugin（`.codex-plugin/plugin.json`）: manifest の `skills` は文字列でも文字列の配列でもよい。`skills/` の下を再帰的に探し、`skills/<群>/<skill>/` も見つかる（source と test。文書には記載が無い）
- plugin の install: `~/.codex/plugins/cache/<marketplace>/<plugin>/<version>/` へ写し、写しを読む（文書に記載）。写す時、symlink は file も directory も黙って捨てられる（source と test）
- 公開 directory へ提出する plugin は、skill を `skills/` の直下に置き、`skills` を `./skills/` の文字列にする規約がある（文書に記載）。この plugin は公開 directory へ提出しないため当たらない

## Codex（0.174.0、実機。2026-12-07）

利用者が codex を入れた後、`CODEX_HOME` を作業用の場所に向け（利用者の設定に触れないため）、作業用の場所に作った marketplace（`.claude-plugin/marketplace.json`）から plugin を二つ install し、`codex debug prompt-input` の「Available skills」で読まれた skill を見た。

| 置き方 | install 後の cache（`$CODEX_HOME/plugins/cache/<marketplace>/<plugin>/<version>/`） | 読まれた skill |
| --- | --- | --- |
| `skills/alpha` を `../groups/grp-a/alpha` への相対 symlink にし、`skills/flat` は実体 | `skills/flat` だけ写され、symlink の `skills/alpha` は写されなかった | `spike-b:flat` だけ。`alpha` は読まれない |
| `skills/grp-a/beta/` と `skills/flat2/` を実体で置く（manifest は `"skills": "./skills/"`） | 写された | `spike-a:beta`、`spike-a:flat2` |

あわせて、この repository の `.agents/skills` の読まれ方を見た。Codex は `.agents/skills/<skill>`（plugin の skill への symlink）をたどり、名前を `tumeda-dev:<skill>` として読む（symlink の先の祖先に `.codex-plugin/plugin.json` があるため）。21 個のうち `facilitate-discussion` だけが一覧に無いのは、その skill の `agents/openai.yaml` が `allow_implicit_invocation: false` で、暗黙に呼ばない設定のためである。

