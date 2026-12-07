#!/usr/bin/env bash
# Claude Code が、群に分けた skill を plugin から読むかを確かめる。使い捨ての plugin を引数の directory に作る。
set -eu
OUT="$1"; rm -rf "$OUT"; mkdir -p "$OUT"
skill() { mkdir -p "$1"; printf -- '---\nname: %s\ndescription: spike skill %s\n---\n\nbody\n' "$2" "$2" > "$1/SKILL.md"; }
manifest() { mkdir -p "$1/.claude-plugin"; printf '{"name": "%s", "version": "0.0.1"%s}\n' "$2" "$3" > "$1/.claude-plugin/plugin.json"; }
# 1. skills/<群>/<skill>/、manifest に何も書かない
manifest "$OUT/v1" spike-v1 ""; skill "$OUT/v1/skills/grp-a/alpha" alpha; skill "$OUT/v1/skills/grp-b/beta" beta; skill "$OUT/v1/skills/flat" flat
# 2. 1 に加え manifest の skills に群の directory を並べる
manifest "$OUT/v2" spike-v2 ', "skills": ["./skills/grp-a/", "./skills/grp-b/"]'; skill "$OUT/v2/skills/grp-a/alpha" alpha; skill "$OUT/v2/skills/grp-b/beta" beta; skill "$OUT/v2/skills/flat" flat
# 3. skills/<skill> を plugin の中の群の directory への symlink にする
manifest "$OUT/v3" spike-v3 ""; skill "$OUT/v3/groups/grp-a/alpha" alpha; skill "$OUT/v3/groups/grp-b/beta" beta; mkdir -p "$OUT/v3/skills"; ln -s ../groups/grp-a/alpha "$OUT/v3/skills/alpha"; ln -s ../groups/grp-b/beta "$OUT/v3/skills/beta"
# 4. skills/ の外に群を置き manifest で指す（既定の skills/ は無い）
manifest "$OUT/v4" spike-v4 ', "skills": ["./groups/grp-a/", "./groups/grp-b/"]'; skill "$OUT/v4/groups/grp-a/alpha" alpha; skill "$OUT/v4/groups/grp-b/beta" beta
for v in v1 v2 v3 v4; do
  echo "== $v"; claude --plugin-dir "$OUT/$v" plugin details "spike-$v" 2>&1 | grep -E 'Skills \(|not found|rror|escape' || true
done
