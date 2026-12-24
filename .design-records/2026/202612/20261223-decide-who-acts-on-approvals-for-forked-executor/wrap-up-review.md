# 締めくくりの確認

## 利用者の訂正と扱った先

`task-design-discussion.md` の応答欄（論点1〜7 の全てのフィードバック）から、利用者が assistant の前提・案・進め方を正した訂正を抜き出した。合意だけの応答（論点1〜5、論点6 の提案1、論点7）は除いた。この作業には `discussion.md` が無い。

| # | 訂正（利用者の原文） | 記録の場所 | 原因 | 扱った先 |
| --- | --- | --- | --- | --- |
| 1 | 「caller-contractってどの何のファイルだっけ？」 | 論点6・提案0へのフィードバック | chat で、直す file を `caller-contract.md`、`execution-contracts.md` のように名前だけで並べ、それぞれが何の file かを書かなかった。task-design の `SKILL.md` の 1 節が chat の表現に `referent_explicitness.md` を当てると定めているが、chat へ示す直前に当てなかった | 論点6 を、file の役目を添えて示し直した（イテレーション1）。直前の作業（`20261222-decide-verification-means-at-tasklist` の `wrap-up-review.md` の表の1、assistant が付けた呼び名「関門」）に続き、二つの作業で続けて同じ当て忘れが起きた。再発防止は下の「議論を元にした再発防止の見直し」の提案1 |

## doc-enricher の結果（提案mode）

提案なし。論点6 の決定の後の review（`task-design-discussion.md` の「決定（論点6）」の末尾）で、この作業で払った手間を扱い終えており、新しい候補は無い。

### 捨てた候補

- 表の1 — 5 で捨てた: `referent_explicitness.md` の判定の問い（この語が指すものを、この文しか読んでいない人が言えるか）を当てれば、利用者が `caller-contract.md` を何の file と言えないことに気づけた。標準の読み違えではなく、文書の語を直しても防げない。当てる時点の不足は、下の見直しで扱う

## 議論を元にした再発防止の見直し

- 表の1: 共有されていなかった前提は無い。決まりは書かれている。ただし、二つの作業で続けて当て忘れたため、当てる時点を確かめた
  - chat の表現に `referent_explicitness.md` と `everyday_wording.md` を当てる決まりは、task-design の `SKILL.md` の 1 節（skill の目的と、全成果物に共通する書き方）だけにある。議論の提案を chat へ示す手順は `facilitate-discussion/iteration.md` の「保存した回を提示可能にする」にあり、そこではこの二つを指していない
  - `facilitate-discussion` は `task-design` の外（`advance-roadmap`、`tasklist-executor` を起動する側の段取りの議論、利用者の明示の起動）でも使われ、そこでは task-design の 1 節は読まれない
  - 設計の手順の不足として、提案1 で、chat へ示す直前の手順に確かめを足す
- 他の論点（1〜5、7）は、利用者が推した案にそのまま合意しており、議論が起きた原因になる前提の食い違いは無い

### 提案1: 追加 — `plugins/tumeda-dev/skills/task-design/facilitate-discussion/iteration.md` の「保存した回を提示可能にする」

| 欄 | 内容 |
| --- | --- |
| 起きたこと | 二つの作業で続けて、議論の提案を chat へ示す時に、利用者が語の指すものを言えない文を出し、問い返された。この作業の論点6（file を名前だけで並べた）と、直前の作業の論点2（assistant が付けた呼び名「関門」を定義せずに主語にした） |
| 原因 | 確かめる決まりが、chat を書く手順の所に無い。task-design の `SKILL.md` の 1 節は skill を起動した時に読む全体の書き方で、提案を chat へ示す時に読む `iteration.md` の手順からは指されていない。`facilitate-discussion` を task-design の外で使う時は、決まり自体が読まれない |
| 書いてあれば済んだこと | 提案を chat へ示す直前に、chat の各文を前後から取り出して読み、語が指すもの（何の file か、何の決まりか）と、普段の意味で読めるかを確かめる。chat は `document-review` を通らないため、示す直前の確かめだけが、利用者の読めない語を止める |
| 当てはまる範囲 | `facilitate-discussion` が chat で利用者へ提案・認識合わせを示す全ての場合。成り立つと確かめた別の実例: 直前の作業の論点2（「関門」。`.design-records/2026/202612/20261222-decide-verification-means-at-tasklist/wrap-up-review.md` の表の1） |
| 本体の置き場所 | `iteration.md` の「保存した回を提示可能にする」の最後の段落（提示して応答待ちにする文）の直後。この文書が約束する範囲: 提案・認識合わせを準備して提示する共通の手順。選ばなかった置き場所と理由: `facilitate-discussion/SKILL.md` の「返却の完了gate」— 提示だけでなく決定の返却等の全ての返却で通る gate で、chat の文を書く時点より後になる。task-design の `SKILL.md` — 既に書いてあり、`facilitate-discussion` を task-design の外で使う時に読まれない |
| 導線 | 不要（提案を示す時に読む `iteration.md` が本体の置き場所） |

足す文面（「本文・再構成した背景・空応答を保存し、…通常の応答待ちには再開条件を作らない。」の段落の直後）:

```markdown
chatへ出す文は、示す前に、語が指す対象を文の中で持っているかを[`referent_explicitness.md`](../../../docs/documentation_standards/referent_explicitness.md)で、利用者が普段使っている意味のまま読めるかを[`everyday_wording.md`](../../../docs/documentation_standards/everyday_wording.md)で確かめる。
chatは`document-review`を通らないため、示す直前のこの確かめだけが、利用者の読めない語を止める。

- やってしまいがちな行動: discussion fileに書いた提案を短くしてchatへ写し、写した文を読み直さずに示す。fileや節を名前だけで並べる。自分で付けた呼び名を、何を指すか書かずに主語にする
- それをやると何が起きるか: 利用者が語の指すものを問い返し、往復が一つ増える。例えば、直すfileを`caller-contract.md`のように名前だけで並べ、利用者に「どの何のファイルだっけ」と問われた。別の作業では、assistantが付けた呼び名「関門」を何を指すか書かずに使い、利用者に「何を言ってるかわからない」と返された
- 正しい判断のための問い: 「chatの各文を前後から取り出して読んだ時、利用者は語が指すもの（何のfileか、何の決まりか）を言えるか」
```

あわせて、`scripts/verification/validate-plugin.mjs` に、足す段落の二文目を検査する `requireText` を一つ足す。

適用: 利用者の原文「OK。a」（2026-12-24、chat）。上の文面のとおり足した（一文目は 100 字を超えるため読点で改行した）。`validate-plugin.mjs` に、二文目を検査する `requireText` を足した。`validate-plugin.mjs` が `plugin validation passed`。検査する文を一時的に縮めると落ち、戻すと通ることを確かめた。`document-review`（更新時観点）で直す所は無かった。

## task-design skill 自身の確認

この作業の変更（論点1〜7）の他に、task-design の `SKILL.md` と内部指示を変える必要は無い。提案1 は `facilitate-discussion` の内部指示への追加で、task-design の 1 節（chat の表現に二つの標準を当てる決まり）は、議論の外の chat（design の要点の提示等）のために残す。
