# 技術検証: 止めない Stop の hook の `systemMessage` が、利用者の画面に出るか

## 確かめたいこと

答え直した後も外れが残った時（論点5）と、照らせない項目があった時（論点6）、hook は止めずに通し、`systemMessage` で利用者へ一行知らせる。Claude Code の hook の文書は `systemMessage` を「利用者に見せる警告」とするが、止めない Stop の hook で画面に出るかは書いていない。

## 方法

- `hook.mjs` を Stop の hook として付けた対話の session（Claude Code 2.1.358、model は Haiku 5.5）を、tmux の中で一回動かした。設定は `--settings` で渡し、`{"hooks":{"Stop":[{"hooks":[{"type":"command","command":"node <この directory>/hook.mjs","timeout":30}]}]}}` とした。
- hook は、一回目の Stop（`stop_hook_active` が false）で `decision: "block"` と `reason` を返し、答え直した後の Stop（true）で、止めずに `systemMessage` だけを返す。論点5 の流れと同じである。
- 依頼: 道具を使わず「完了」とだけ答えて。
- tmux の画面を写して見た。

## 分かったこと

画面には次のとおり出た（写した画面から、該当する行だけを抜いた）。

```text
● 完了
∷ Ran 2 stop hooks
  ⎿  Stop hook reported a problem
     試しの hook: 答えの末尾に「（答え直し）」を付けて、もう一度答えて。
● 完了（答え直し）
  ⎿  Stop says: 試しの hook: 止めずに通した。この一行が利用者に見えるかを確かめる。
```

1. 止めない Stop の hook の `systemMessage` は、答え直した返答の下に「Stop says:」に続けて出た。利用者に見える。
2. 止めた時の `reason` も、利用者の画面に「Stop hook reported a problem」に続けて出た。止められた一回目の返答（「完了」）も画面に残った。
3. 「Ran 2 stop hooks」は、この機械の利用者の設定に入っている別の Stop の hook と合わせた数である。

## 設計への影響

- 論点5・論点6 の知らせ方（`systemMessage`）は、そのまま使える。知らせ方を問い直す要は無い。
- 止めた時の理由の文（論点18）も利用者に見える。理由の文は、答え直す assistant だけでなく利用者も読む文になる。

## 限界

- 一回だけ、短い応答で試した。長い応答や、利用者が別の操作をしている間に出た時の見え方は確かめていない。
- Claude Code 2.1.358 の画面である。版が変わると、出し方が変わることがある。
