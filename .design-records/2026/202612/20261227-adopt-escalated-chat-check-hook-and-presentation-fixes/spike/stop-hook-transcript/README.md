# 技術検証: Stop の hook が動いた時点で、session の記録に何が書かれているか

## 確かめたいこと

hook が照らす項目のうち、開いた file を見る項目（当たる標準を最後の要約の後に開いたか、その往復で既にある物を開いたか、前の決定を開いたか）は、hook が受け取る `transcript_path` の記録から読む。Claude Code の hook の文書は、この記録の書き込みが遅れることがあり、その応答の最新の発言がまだ入っていないことがある、としている。hook が動いた時点で、その応答の道具の呼び出しと最後の返答が記録に入っているかを確かめる。あわせて、hook が止めた時に、止めた返答が記録に残るか、続く返答がどう入るかを確かめる。

## 方法

- `snapshot.py` を Stop の hook として付けた headless の session（`claude -p`、`--settings` で hook を渡す、model は Haiku 5.5、Claude Code 2.1.358）を一回動かした。
- 依頼: 読む道具（Read）で file を一つ読み、Bash で `cat` を一回実行し、二つの中身を書いて「完了」と答える。
- hook は、受け取った入力を保存し、その時点の記録を写し、2 秒待ってもう一度写す。一回目の Stop（`stop_hook_active` が false）だけ、`decision: "block"` と `reason`（末尾に「（直した）」を付けて答え直して）を返す。
- 写した記録と、session の後の記録を比べた。写した記録そのものは、手元の path と session の内容を含むため、この directory に置かない。

## 分かったこと

1. 一回目の Stop の時点で、記録には次が入っていた。動いた直後に写した物と、2 秒後に写した物は同じだった。
   - 利用者の依頼
   - Read の `tool_use`（`input.file_path` に読んだ file の絶対 path）
   - Bash の `tool_use`（`input.command` に `cat ./target2.txt`）
   - 最後の返答の文（`last_assistant_message` と同じ）
2. hook の入力の項目: `session_id`、`transcript_path`、`cwd`、`prompt_id`、`permission_mode`、`effort`、`model`、`context_window`、`hook_event_name`、`stop_hook_active`、`last_assistant_message`、`background_tasks`、`session_crons`。
3. 止めると、`reason` は「Stop hook feedback:」で始まる利用者の発言として記録に入り、assistant は同じ session の中で答え直した。止められた一回目の返答は、記録に残った（消えない）。
4. 答え直した後の Stop では、`stop_hook_active` が true だった。hook は止めずに返し、session は終わった。
5. 要約の境目は、別の session（この作業の session）の記録で、`type: "system"`、`subtype: "compact_boundary"` の行として入っている。

## 分からないこと・限界

- 試したのは短い応答の一回だけで、headless の実行である。長い応答、対話の実行、要約の直後の応答で書き込みが遅れるかは確かめていない。設計では、記録の最後の返答が `last_assistant_message` と一致する時だけ記録を使う、等の扱いを決める。
- Codex では確かめていない。初めに「Codex は手元に無く」と書いたのは誤りで、この開発機には codex-cli 0.169.0 が `~/.local/bin/codex` にある（shell の PATH には無い）。Codex の文書は、記録の形を hook に対する安定した約束にしていない。
- 止められた一回目の返答が、対話の画面に残って見えるかは、記録に残ることからの推測である。
