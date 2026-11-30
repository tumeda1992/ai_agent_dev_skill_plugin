#!/usr/bin/env bash
# 現時点ではCodexのクラウド環境向け。元作業の書込み・commit・pushを再実行しない。
# Claudeでも方針は共通だが、scriptやadapterは実行環境やtoolに応じて変わり得る。
set -euo pipefail

task_repo=${1:?repository path required}
probe_token=${2:?probe token required}
expected_branch=${3?branch argument required (use explicit empty value for detached HEAD)}
expected_head=${4:?prepared HEAD required}
[[ "$probe_token" =~ ^[a-zA-Z0-9_-]+$ ]] || exit 2
[[ "$expected_head" =~ ^[a-f0-9]{40}([a-f0-9]{24})?$ ]] || exit 2
[[ -d "$task_repo" ]] || exit 20
task_repo=$(cd "$task_repo" && pwd -P)
actual_root=$(git -C "$task_repo" rev-parse --show-toplevel) || exit 20
[[ "$actual_root" == "$task_repo" ]] || exit 23
[[ "$(git -C "$task_repo" branch --show-current)" == "$expected_branch" ]] || exit 23
actual_head=$(git -C "$task_repo" rev-parse --verify HEAD) || exit 20
[[ "$actual_head" == "$expected_head" ]] || exit 25
probe_file=$(mktemp "$task_repo/.cloud-readiness.XXXXXX") || exit 22
trap 'rm -f -- "$probe_file" || exit 26' EXIT
printf '%s' "$probe_token" >"$probe_file" || exit 22
[[ "$(cat "$probe_file")" == "$probe_token" ]] || exit 22
printf 'CLOUD_WORKSPACE_READY:%s\n' "$probe_token"
