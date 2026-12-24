# 議論の記録: 別 agent で動く tasklist の実行役のもとで、利用者の合意・確認が要る所を誰が行うかを決める

## 論点1: 直す目的と、design の骨格

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 大。答えを置き換えると、骨格の上に立つ論点2〜6 の多くが変わる。他は小）

### イテレーション0（論点1）: 直す目的を決め、骨格への合意を取る

#### 提案0（論点1）

##### 何が困るか

`tasklist-executor` は別 agent として動く（`SKILL.md` の frontmatter `context: fork`）。利用者と話しているのは起動する側だけで、利用者の発言は実行役に直接届かない。実行役は、起動する側から中継された利用者の合意・確認を、利用者の発言として扱わない。引き渡された作業では、次の二回、実行役が止まった。

1. 本番の DB に項目を足す command に利用者が「OK」と答えた。起動する側が原文と command を実行役へ渡したが、実行役は走らせずに返った。起動する側が自分で走らせ、出力を実行役へ渡した
2. 利用者が起動する側に「動確した。登録も成功した」と答えた。起動する側が中継したが、実行役は動作確認の task を完了にせずに止まった。起動する側が、commit・push・PR の更新を利用者の ok を受けて自分で行い、`tasklist.md` の残りの checkbox も書いた

どちらも、起動する側がその場で進め方を組み立てた。その進め方は、今の決まり（`caller-contract.md` の「合意の原文を実行役へ渡して走らせる」、`execution-contracts.md` の「tasklist を書くのは実行役だけ」）と食い違う。

##### 今回表に出た経緯

2026-11-22 の作業（`.design-records/2026/202611/20261122-handle-user-reviewed-commands-in-auto-mode/`）では、別 agent の実行役が、渡された利用者の意図をもとに、実行環境の分類器の許可で削除の command を実行できた。今の決まりはその時に書いた。今回止めたのは分類器ではなく、実行役自身の判断であり、別 agent から届いた message を利用者の承認と扱わないよう、実行環境が実行役に指示している。11-22 の時点では、この止まり方は起きていなかった。

直さない場合、利用者の動作確認がある tasklist（画面を変える作業のほとんど）では、毎回 2 が起きる。確認の後に commit・push・PR へ進むのは実行役の task だからである。本番に残る操作に合意を取る tasklist では、そのたびに 1 も起きる。

##### 直す目的の案

- a.（推奨）実行役が合意・確認の所で止まることは受け入れる。止まった後に、誰が操作し、誰が `tasklist.md` を書くかを決まりにし、起動する側がその場で組み立てずに済むようにする
- b. 実行役が止まらずに最後まで進めるようにする。例えば、実行役を別 agent にせず、利用者と話している会話の中で動かし、合意・確認が直接届くようにする。代わりに、実行役の model の指定（`model: sonnet`）と、実装の作業の記録を会話から分けておく働きが無くなる
- c. 直さない。止まるたびに、起動する側がその場で組み立てる（今回のやり方）。決まりと食い違う動きが残る

a を推す理由:

- 止まる原因は実行環境の安全の決まりであり、plugin から外せない。外せない止まり方の上で、止まった後の流れを決めるのが、手の届く直し方である
- b は、別 agent にしている理由（model の指定、会話の context を分けること）を失う。止まるのは合意・確認の所だけで、そこ以外は今の分け方が効いている
- c は、今回の二回の組み立てを毎回くり返す。起動する側が決まりと食い違う動きをするため、次の作業者は決まりを読んでも、実際の流れが分からない

##### a の時の骨格

`design.md` の初稿のとおり。次の論点を、a の上に立てる。

| 論点 | 決めること |
| --- | --- |
| 論点2 | 利用者の合意が要る command を、誰が走らせるか。11-22 に決めた「合意の原文を実行役へ渡す」を残すか |
| 論点3 | 利用者の確認の後の task（確認の task の完了、commit・push・PR）を、誰が行うか |
| 論点4 | `tasklist.md` を書く担当の決まり（実行役だけ）を、どう改めるか |
| 論点5 | tasklist の作り方（合意が要る task と、確認の後の task を、誰が行う task として書くか） |
| 論点6 | 決まりをどの file のどの節に書くか |

#### 検討記録（論点1・イテレーション0）

- 引き渡しの具体例と、`caller-contract.md`、`execution-contracts.md`、`tasklist-executor/SKILL.md`、`tasklist-design.md`、`templates/tasklist.md` の「完了後のaction」を読んだ。止まった後の進め方を定める文は、`caller-contract.md` の「止まって返ってきた時に読み直す」（読み直してから次を決める）だけで、合意・確認を受けた後に誰が何をするかは書かれていない
- 前例を探した。11-22 の作業の決定（論点1・論点2）が、合意の原文を実行する agent へ渡す決まりを作った。そこでは、別 agent の実行役が分類器の許可で実行できたことを根拠にしていた。今回の止まり方（実行役自身が承認と扱わない）は、その根拠の外にある
- b の代価を確かめた。別 agent にしている理由は、2026-07-20 の作業（`.design-records/2026/202607/20260720-feature-16-migrate-project-skills-to-shared-plugin/`）で、三つの agent を skill にした時、Claude Code では frontmatter の `model` と `context: fork` で、別の model で別に動かすと決めたことにある
- 実行役が別 agent でない実行環境（Codex で、直近の parent が child を起動して待つ形）で、中継が受け付けられるかは確かめていない。a はどちらの実行環境でも成り立つ（利用者と話している担当が、利用者の発言を受ける）

#### 提案0へのフィードバック（論点1）

**結果:** 推す案 a と、a の時の骨格に合意

> ok

答え方の一文（「推す案どおりなら「ok」」）を添えて示した一つの論点への返事であり、推す案 a と、提案0 の「a の時の骨格」（`design.md` の初稿と、論点2〜6 の分け方）への合意として読む。

### 決定（論点1）

直す目的は、実行役が合意・確認の所で止まることを受け入れたうえで、止まった後に誰が操作し、誰が `tasklist.md` を書くかを決まりにし、起動する側がその場で進め方を組み立てずに済むようにすることである。

- 止まる原因は、別 agent から届いた message を利用者の承認と扱わないよう実行環境が実行役に指示していることであり、plugin から外せない
- 実行役を別 agent にせず会話の中で動かす案（b）は採らない。別 agent にしている理由（`model` の指定、作業の記録を会話から分けること）を失い、止まるのは合意・確認の所だけだからである
- 直さない案（c）は採らない。起動する側が決まりと食い違う動きを毎回くり返し、次の作業者が決まりを読んでも実際の流れが分からないからである
- 骨格は `design.md` の初稿のとおりとし、論点2〜6 をこの上に立てる

## 論点2: 利用者の合意が要る command を、誰が走らせるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及: 中。論点4〜6 の中身が変わる。他は小。前例: `tasklist-design.md` の「利用者にしかできない操作」、2026-11-22 の作業の決定）

### イテレーション0（論点2）: 合意を受けた command を走らせる担当を決める

#### 提案0（論点2）

##### 何が困るか

本番に残る書き込みや取り返しのつかない操作は、tasklist で止まって利用者の合意を取る。今の決まり（`caller-contract.md` の「起動する」）は、起動する側が利用者の合意の原文と command を実行役へ渡し、実行役に走らせる。実行役は中継された合意を受け付けずに返るため、合意を取るたびに一往復が無駄になり、その後どうするかが決まっていない。

##### 案

- a.（推奨）起動する側が走らせる
  - 実行役は、合意が要る command の手前（書き込まない試し、送る内容の表示等）までを行い、`phase_checkpoint` で返る
  - 起動する側は、送る内容と、走らせる command をそのまま利用者に示し、明示の合意を得る。合意を得たら、示した command を示したとおり一度だけ自分で走らせ、出力を実行役へ渡す
  - 実行役は、走らせた結果を外の状態から自分で読み直して確かめ、`tasklist.md` に記録して続ける。走らせたのが起動する側であることも note に書く
  - 2026-11-22 に決めた「合意の原文と command を、実行する agent へそのまま渡す」は、この決まりに置き換える
- b. 今の決まりを残す。まず原文を渡して実行役に走らせ、実行役が受け付けずに返ったら a で進める。中継を受け付ける実行環境では一往復減るが、そうした実行環境があるかは確かめていない。Claude Code では毎回一往復増える
- c. 利用者が自分で走らせ（Claude Code の `!` 等）、出力を起動する側へ渡す。2026-11-22 の作業で、`!` は効くと確かめていないため固定の手段にしないと決めた。利用者の手間も増える

a を推す理由:

- 利用者と話している担当が、利用者の合意を直接受けて走らせる。実行環境がどちらでも成り立ち、中継が受け付けられるかに頼らない
- 実行役は「行われた後に確かめて続ける」役のまま残る。`tasklist-design.md` の「利用者にしかできない操作」（利用者が操作し、行われた後に assistant が確かめて続ける）と同じ形になる
- 起動する側が手を動かすのは、利用者が合意した command を、示したとおり一度だけ走らせることに限る。実装 code を変えない決まり（`caller-contract.md` の「起動する側が絶対にやらないこと」）は変えない

#### 検討記録（論点2・イテレーション0）

- 引き渡しの具体例 (1) では、起動する側が利用者の合意の範囲で同じ command を一度だけ走らせ、出力を実行役へ渡すと、実行役は記録して次の段へ進んだ。実行役が受け付けなかったのは合意の中継であり、起動する側が走らせた結果の受け取りではなかった
- 2026-11-22 の決まりは、実行環境の分類器が利用者の意図で既定の制止を解くことを根拠にしていた。a では、利用者と話している担当が走らせるため、分類器は利用者の発言を直接読める。11-22 の決まりの目的（合意した command が、意図しない止められ方をせずに進むこと）は a でも満たされる
- それでも実行環境に止められた時は、今のとおり迂回せずに止まり、利用者へ返す（`blocked_commands.md`）。この扱いは a でも変えない

#### 提案0へのフィードバック（論点2）

**結果:** 推す案 a に合意

> ok

まとめて示した往復（論点2・論点3）への返事であり、答え方の一文（「全部そのままなら「ok」」）のとおり、二つ全てへの合意として読む。

### 決定（論点2）

利用者の合意が要る command は、起動する側が走らせる。

- 実行役は、合意が要る command の手前（書き込まない試し、送る内容の表示等）までを行い、`phase_checkpoint` で返る
- 起動する側は、送る内容と走らせる command をそのまま利用者に示し、明示の合意を得る。合意を得たら、示した command を示したとおり一度だけ自分で走らせ、出力を実行役へ渡す
- 実行役は、走らせた結果を外の状態から自分で読み直して確かめ、`tasklist.md` に記録して続ける。走らせたのが起動する側であることも note に書く
- 2026-11-22 に決めた「合意の原文と command を、実行する agent へそのまま渡す」は、この決まりに置き換える。利用者と話している担当が走らせるため、実行環境の分類器も利用者の発言を直接読め、11-22 の決まりの目的（合意した command が、意図しない止められ方をせずに進むこと）は保たれる
- 起動する側が手を動かすのは、利用者が合意した command を示したとおり一度だけ走らせることに限る。実装 code を変えない決まりは変えない。実行環境に止められた時は、今のとおり迂回せずに止まり、利用者へ返す
- 原文を渡してまず実行役に走らせる案（b）は、中継を受け付ける実行環境があるかを確かめておらず、Claude Code では毎回一往復増えるため採らない。利用者が自分で走らせる案（c）は、`!` を固定の手段にしないと決めた 11-22 の決定と、利用者の手間のため採らない

## 論点3: 利用者の確認の後の task を、誰が行うか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及: 中。論点4〜6 と、完了を確かめる手順が変わる。他は小。前例: `caller-contract.md` の「実装後のfeedback」）

### イテレーション0（論点3）: 確認の後の task を行う担当を決める

#### 提案0（論点3）

##### 何が困るか

利用者の動作確認がある tasklist では、実行役は確認を頼む所で `user_confirmation_required` を返して止まる。確認の後には、確認の task の完了、feedback があればその記録、commit の計画と利用者の ok、commit、push、PR が続く。今の決まりでは、どれも実行役の task である。実行役は中継された確認を受け付けないため、確認の task を完了にできず、その先へも進めない。

##### 案

- a.（推奨）確認の task から後は、起動する側が行う
  - 実行役の仕事は、確認を頼んで `user_confirmation_required` を返す所で終わる。確認の後に実行役を再開しない
  - 起動する側は、利用者の返事を受けて、確認の task の記録（利用者の原文を note に書く）、feedback の記録（今の決まりどおり `implementation_review.md`）、commit の計画と利用者の ok、commit、push、PR を行う
  - 確認で直す所が見つかり、tasklist に task を足した時だけ、実行役を起動し直す。直した後は、また確認を頼む所で返る
- b. 起動する側が、利用者の返事を `tasklist.md` の確認の task に原文で書き、実行役を再開して commit・push・PR を行わせる。実行役が、起動する側の書いた記録を利用者の確認として受け付けるかは確かめていない。受け付けても、commit の計画への ok を取る所で、また中継が要る
- c. 確認の後の commit・push・PR を、実行役が利用者の ok なしに進める。commit の計画への ok を取る今の決まり（`templates/tasklist.md` の commit の task）と食い違い、確認そのものも受け取れないため、進める合図が無い

a を推す理由:

- 確認の後に続く task は、どれも利用者の発言（確認の返事、commit の計画への ok）を受けて進む。実行役に戻すと、そのたびに中継が要る
- 確認で出た feedback を記録するのは、今も直接受け取った起動する側である（`caller-contract.md` の「実装後のfeedback」）。確認の後を起動する側に寄せても、担当の切れ目は一つ（確認を頼む所）で済む

#### 検討記録（論点3・イテレーション0）

- 引き渡しの具体例 (2) では、起動する側が中継すると、実行役は読み取りの確かめだけを行って止まった。その後、起動する側が commit の計画を示して利用者の「ok」を受け、commit・push・PR の更新を行った。確認の後の task は、全て利用者の発言を要していた
- a にすると、実行役は利用者の確認がある tasklist で `completed` を返さなくなる。今の「完了を確かめた時」（`caller-contract.md`）は、実行役の `completed` を元作業の完了の合図にしている。完了を確かめる手順の直しは、`tasklist.md` を誰が書くか（論点4）と一緒に扱う
- a が変えるのは、利用者の確認がある tasklist の、確認から後だけである。利用者の確認の task が無い tasklist でも、`templates/tasklist.md` の commit の task は利用者が計画の一部だけを承認する場合を書いており、計画への ok を実行役が取るなら同じ中継が起きる。確認の task が無い tasklist の commit の task をどう書くかは、tasklist の作り方（論点5）で扱う

#### 提案0へのフィードバック（論点3）

**結果:** 推す案 a に合意

> ok

まとめて示した往復（論点2・論点3）への返事であり、答え方の一文（「全部そのままなら「ok」」）のとおり、二つ全てへの合意として読む。

### 決定（論点3）

利用者の動作確認がある tasklist では、確認の task から後を起動する側が行う。

- 実行役の仕事は、確認を頼んで `user_confirmation_required` を返す所で終わる。確認の後に実行役を再開しない
- 起動する側は、利用者の返事を受けて、確認の task の記録（利用者の原文を note に書く）、feedback の記録（`caller-contract.md` の「実装後のfeedback」のとおり `implementation_review.md`）、commit の計画と利用者の ok、commit、push、PR を行う
- 確認で直す所が見つかり、tasklist に task を足した時だけ、実行役を起動し直す。直した後は、また確認を頼む所で返る
- 確認の後に続く task は、どれも利用者の発言（確認の返事、commit の計画への ok）を受けて進むため、実行役に戻すとそのたびに中継が要る。起動する側の書いた記録を実行役が受け付けるかは確かめておらず（b）、実行役が利用者の ok なしに進める案（c）は commit の計画に ok を取る決まりと食い違うため、どちらも採らない
- 実行役が `completed` を返さなくなった後に元作業の完了をどう確かめるかは、論点4 で扱う

## 論点4: `tasklist.md` を書く担当の決まりを、どう改めるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及: 中。`execution-contracts.md`・`caller-contract.md` の決まりと、完了を確かめる手順が変わる。他は小。前例: `execution-contracts.md` の「状態の正本とsingle writer」）

### イテレーション0（論点4）: 書く担当の境目と、完了の確かめ方を決める

#### 提案0（論点4）

##### 何が困るか

今は、`tasklist.md` を書けるのは実行役だけである（`execution-contracts.md` の「状態の正本とsingle writer」、`caller-contract.md` の「起動する」）。論点3 で、確認の task から後を起動する側が行うと決めたため、その task の checkbox と記録を書く担当がいない。また、今の「完了を確かめた時」（`caller-contract.md`）は、実行役が `completed` を返したことを合図にしているが、確認がある tasklist では実行役が `completed` を返さなくなる。

##### 案

- a.（推奨）書く担当を時期で分ける
  - 実行役が動いている間（起動してから返るまで）は、実行役だけが書く。論点2 の、起動する側が走らせた command の結果も、渡された実行役が書く
  - 実行役が `user_confirmation_required` で返った後は、起動する側だけが、確認の task とその後の task を書く
  - 確認で直す所が出て実行役を起動し直す時は、起動する側は書くのをやめ、また実行役だけが書く
  - どの時点でも書く担当は一つで、正とする記録は `tasklist.md` の一つのまま
  - 完了の確かめ方: 起動する側が確認の後の task を全て `[x]` にした時も、実行役が `completed` を返した時と同じく、`tasklist.md` を読み直して全 task の `[x]` を確かめたら、元作業全体の完了として扱う
- b. 起動する側は `tasklist.md` を書かず、確認の後の記録を別の file（`discussion.md` 等）に書く。`tasklist.md` に `[ ]` が残り、`[ ]` / `[x]` を task の完了の正本とする今の決まりが成り立たなくなる
- c. 起動する側が確認の後の task を行った後、実行役を起動して記録の転記だけをさせる。一往復増え、実行役が中継された確認の記録を受け付けるかも確かめていない

a を推す理由:

- 書く担当を一つにする目的（正とする記録が二つにならないこと）は、同時に二者が書かなければ保たれる。時期で分ければ、どの時点でも書き手は一つである
- 確認の後の task を行う担当が、そのまま記録を書く。記録と実際に行った者が一致する

#### 検討記録（論点4・イテレーション0）

- `execution-contracts.md` の single writer は、child（`visual-inspector`、`test-runner`）が tasklist を変えないことと並べて書かれている。child の扱いは変えない。変えるのは、起動する側が確認の後に書くことだけである
- 引き渡しの具体例 (2) で、起動する側は確認の後の checkbox を書いた。その時点で実行役は止まっており、二者が同時に書いてはいなかった

#### 提案0へのフィードバック（論点4）

**結果:** 推す案 a に合意

> OK

まとめて示した往復（論点4・論点5）への返事であり、答え方の一文（「全部そのままなら「ok」」）のとおり、二つ全てへの合意として読む。

### 決定（論点4）

`tasklist.md` を書く担当を時期で分ける。どの時点でも書く担当は一つで、正とする記録は `tasklist.md` の一つのままである。

- 実行役が動いている間（起動してから返るまで）は、実行役だけが書く。起動する側が走らせた command の結果（論点2）も、渡された実行役が書く
- 実行役が `user_confirmation_required` で返った後は、起動する側だけが、確認の task とその後の task を書く。論点7 の決定により、確認の task が無い tasklist で実行役が `completed` を返した後も、起動する側だけが完了後の action の task を書く
- 確認で直す所が出て実行役を起動し直す時は、起動する側は書くのをやめ、また実行役だけが書く
- 完了の確かめ方: 起動する側が確認の後の task を全て `[x]` にした時も、実行役が `completed` を返した時と同じく、`tasklist.md` を読み直して全 task の `[x]` を確かめたら、元作業全体の完了として扱う
- child（`visual-inspector`、`test-runner`）が tasklist を変えない決まりは変えない
- 書く担当を一つにする目的（正とする記録が二つにならないこと）は、同時に二者が書かなければ保たれる。別の file に書く案（b）は `[ ]` / `[x]` を完了の正本とする決まりを崩し、実行役に転記させる案（c）は一往復増えるため、どちらも採らない

## 論点5: 利用者の合意が要る command の task を、tasklist にどう書くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** まとめて考える（波及: 中。`tasklist-design.md` の止まる task の決まりが変わりうる。他は小。前例: `tasklist-design.md` の「止まるtaskの原則」「利用者にしかできない操作」）

### イテレーション0（論点5）: 止まる task の種類としての扱いを決める

#### 提案0（論点5）

##### 何が困るか

`tasklist-design.md` の「止まるtaskの原則」は、止まる task を二つ（利用者にしかできない操作、利用者の確認）に限る。論点2 で決めた「合意が要る command の手前で止まり、起動する側が合意を得て走らせ、実行役が確かめて続ける」task を、tasklist を作る task-design がどちらとして書くかが決まっていない。引き渡された作業の tasklist は、これを「利用者にしかできない操作」として書いていた。

##### 案

- a.（推奨）「利用者にしかできない操作」の一つとして書く
  - 利用者が行う操作は、示された内容と command に合意することである。合意は利用者にしかできない。判断の問い（「この操作を、assistantが行ってよく、行えるか」）も、合意の前には行ってよくないため当たる
  - 「利用者にしかできない操作」の節に、合意が要る command の時に task へ書くことを足す: 示す内容（書き込まない試しの出力等）、走らせる command、走らせるのは起動する側であること、走らせた後に実行役が外の状態から確かめて続けること
  - 止まる task の種類は二つのまま
- b. 三つ目の止まる task「利用者の合意が要る操作」を足す。名前と中身はより近くなるが、「止まるtaskの原則」（二つだけ）を変え、書く中身も「利用者にしかできない操作」とほぼ同じになる

a を推す理由:

- 置き場の形（phase の最後に置き、`phase_checkpoint` で返り、利用者の操作の後に実行役が確かめて続ける）が「利用者にしかできない操作」と同じで、違うのは誰が command を走らせるかだけである
- 止まる task を増やすと、「止まってよい所」が広がって読まれやすい（「止まるtaskの原則」の「やってしまいがちな行動」）

#### 検討記録（論点5・イテレーション0）

- 引き渡された作業の tasklist では、「【止まる: 利用者にしかできない操作】本番の DB を変える command に、利用者の明示の ok を得る」と書かれ、`phase_checkpoint` で止まっていた。止まり方は今の決まりで書けていた。書けていなかったのは、合意の後に誰が走らせるかである

#### 提案0へのフィードバック（論点5）

**結果:** 推す案 a に合意

> OK

まとめて示した往復（論点4・論点5）への返事であり、答え方の一文（「全部そのままなら「ok」」）のとおり、二つ全てへの合意として読む。

### 決定（論点5）

利用者の合意が要る command の task は、`tasklist-design.md` の「利用者にしかできない操作」の一つとして書く。止まる task の種類は二つのままにする。

- 利用者が行う操作は、示された内容と command に合意することであり、合意は利用者にしかできない。判断の問い（「この操作を、assistantが行ってよく、行えるか」）も、合意の前には行ってよくないため当たる
- 「利用者にしかできない操作」の節に、合意が要る command の時に task へ書くことを足す: 示す内容（書き込まない試しの出力等）、走らせる command、走らせるのは起動する側であること、走らせた後に実行役が外の状態から確かめて続けること
- 置き方（phase の最後に置き、`phase_checkpoint` で返り、利用者の操作の後に実行役が確かめて続ける）が同じで、違うのは誰が command を走らせるかだけである。三つ目の止まる task を足す案（b）は、止まってよい所が広がって読まれやすくなるため採らない

## 論点6: 決まりの置き場

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 大。plugin の七つの file の文を変える。利用者の前提への依存: 小）

**依存先:** 論点2〜5・論点7（書く中身が決まれば、置く file と節の案を作る）

### イテレーション0（論点6）: 論点2〜5・論点7 の決定から案を作る

#### 検討記録（論点6・イテレーション0）

- 構造案を採る前に skill-update-review を当てた。切り出しの候補は無かった（`skill-update-review.md`）。起動する側の新しい手順は、読む時点（実行役が止まって返った時）、受け持つ状態（実行役の停止）、直す理由が、`caller-contract.md` の「止まって返ってきた時に読み直す」と同じである。`blocker-resolution.md` が別の file なのは、成り立つ条件と自走の範囲という固有の判断を持つためであり、事情が違う
- 今の決まりが書かれている所を、plugin 全体から探した（「合意の原文」「single writer」「完了result」「completed」「完了後のaction」を `grep` で探し、出力を全て読んだ）。直す所は次のとおり
  - `tasklist-executor/caller-contract.md`: 「起動する」（single writer、中継の決まり、commit・push・PR の決まり）、「完了を確かめた時」、「起動する側が絶対にやらないこと」
  - `tasklist-executor/execution-contracts.md`: 「状態の正本とsingle writer」、「停止理由」
  - `tasklist-executor/SKILL.md`: 「最重要原則」、「停止・再開」、「実行手順」の 10、「返却」、「禁止事項」
  - `task-design/tasklist-design.md`: 「入出力とowner」、「利用者にしかできない操作」、「実装後feedbackと公開action」、「完了・取消条件」、「自己レビューgate」
  - `task-design/templates/tasklist.md`: 「動作確認」、「完了後のaction」
  - `advance-roadmap/SKILL.md`: 「phaseを進める手順」の 6。leaf の phase の完了を「tasklist-executorの完了result」で確かめている。`completed` の意味が変わると、実行役の `completed` だけでは phase の完了にならない
  - `scripts/verification/validate-plugin.mjs`: 今の中継の決まりの文を検査している（1783 行目）
- 直さなくてよい所:
  - `skills/README.md` の tasklist-executor の説明（「single execution writer」「完了resultをcallerへ返す」）。動いている間の書き手と、返す物の説明として正しいまま残る
  - `tasklist-executor/SKILL.md` の「汎用skillの構造review」と「実装feedbackの記録と返却」にある「single writerはこのexecutorのまま」。実行役が動いている間の決まりとして正しい
  - `unattended-execution/SKILL.md` の「未完了をcompletedへ変えない」。停止理由の一般の決まりであり、`completed` の意味を改めても成り立つ
- この変更より前に作った tasklist には、起動する側が行う task の印が無い。実行役は、印の有無によらず、task の種類（完了後の action、確認の後の task、合意が要る command）で止まる所を判断するように書く。印が無い tasklist でも、実行役が完了後の action に進まないためである

#### 提案0（論点6）

##### 問い

論点2〜5・論点7 で決めた決まりを、plugin のどの file のどの節に、どの文で書くか。

##### 案

- a.（推奨）起動する側の手順は、`caller-contract.md` に新しい節「利用者の発言を受けて進む所」を足してまとめる。他の file は、今の決まりを書いている節の文を直し、必要な所からこの節を指す
- b. 起動する側の手順を、新しい内部指示の file（例: `tasklist-executor/user-response.md`）に置き、`caller-contract.md` から指す
- c. 新しい節を作らず、`caller-contract.md` の今ある節（「起動する」「止まって返ってきた時に読み直す」「完了を確かめた時」）に分けて書く

a を推す理由:

- 実行役が止まって返った時に、起動する側が読む所が一つにまとまる。c では、合意が要る command の進め方と確認の後の進め方が三つの節に散り、どの停止理由で何をするかを読み集めることになる
- b は、file を分ける理由が無い。skill-update-review で、読む時点・受け持つ状態・直す理由が「止まって返ってきた時に読み直す」と同じと分かった

##### a で直す所

| file | 節 | 直すこと |
| --- | --- | --- |
| `tasklist-executor/caller-contract.md` | 新しい節「利用者の発言を受けて進む所」（「止まって返ってきた時に読み直す」の後） | 起動する側の手順（合意が要る command、確認と完了後の action、tasklist を書く担当） |
| 同 | 「起動する」 | single writer を「動いている間」に限る。中継の決まりを、実行役に走らせない決まりに置き換える。完了後の action を実行役に行わせない |
| 同 | 「完了を確かめた時」 | 完了を、起動する側が残りの task を終えて全 `[x]` を読み直した時にする |
| 同 | 「起動する側が絶対にやらないこと」 | 合意の無い command・示した形と違う command を走らせない。実行役が動いている間に tasklist を書かない |
| `tasklist-executor/execution-contracts.md` | 「状態の正本とsingle writer」「停止理由」 | 書く担当を時期で分ける。`completed` と `user_confirmation_required` の意味を改める |
| `tasklist-executor/SKILL.md` | 「最重要原則」「停止・再開」「実行手順」「返却」「禁止事項」 | 中継された合意を承認と扱わない。合意が要る command の手前で止まり、結果を確かめて続ける。完了後の action を行わない |
| `task-design/tasklist-design.md` | 「入出力とowner」「利用者にしかできない操作」「実装後feedbackと公開action」「完了・取消条件」「自己レビューgate」 | 合意が要る command の task の書き方。確認の後の task と完了後の action を、起動する側の task として書く |
| `task-design/templates/tasklist.md` | 「動作確認」「完了後のaction」 | 起動する側が行う task であることの注記 |
| `advance-roadmap/SKILL.md` | 「phaseを進める手順」の 6 | leaf の完了を、`caller-contract.md` の「完了を確かめた時」で確かめた完了にする |
| `scripts/verification/validate-plugin.mjs` | caller-contract・execution-contracts・tasklist-design・SKILL.md・template の検査 | 足した文が残り、中継の決まりの文と `completed` の旧い意味が戻らないことを検査する |

##### 文面の案

###### `caller-contract.md` の「起動する」

今の箇条のうち三つを、次に置き換える。他の箇条は変えない。

- 今: 「tasklist-executorだけをtasklistのsingle writerとする。」
  - 案: 「tasklist-executorが動いている間（起動してから返るまで）は、tasklist-executorだけをtasklistのsingle writerとする。返った後に起動する側が書く範囲は、下の「利用者の発言を受けて進む所」に従う。」
- 今: 「tasklist内のユーザー動作確認が完了する前にcommit、push、PRへ進ませない（確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除く）。push・PR前にはlocal commitが実際に一件以上存在することを確認する。」
  - 案: 「完了後のaction（commitの計画と利用者のok、commit、push、PR）と、利用者の確認の後のtaskを、tasklist-executorに行わせない。tasklist-executorが行うcommit・pushは、確認環境へ載せるために`UI確認環境`が定めるものと、作業の外へ残るactionを含むphaseの最後のものだけである。」
- 今: 「利用者が合意したcommand（tasklistで合意した取り返しのつかない操作等）をtasklist-executorに実行させる時は、利用者の合意の原文と、合意したcommandの一覧をそのまま渡す。（以下、実行環境が利用者の意図を判断に使う例と、まだ与えていない承認を書かない決まり、`blocked_commands.md` への参照）」
  - 案: 「利用者の合意が要るcommand（tasklistで合意した取り返しのつかない操作等）を、tasklist-executorに走らせない。走らせ方は下の「利用者の発言を受けて進む所」に従う。」

###### `caller-contract.md` に足す節

```markdown
## 利用者の発言を受けて進む所

利用者の発言（合意、確認の返事、commitの計画へのok）を受けて進む所は、利用者と話している起動する側が行う。tasklist-executorは、その手前で止まって返る。

tasklist-executorは別agentとして動き、起動する側から届いた利用者の合意・確認を、利用者の承認として扱わない。実行環境が、別agentから届いたmessageを利用者の承認と扱わないようtasklist-executorに指示しているためであり、pluginからは変えられない。tasklist-executorが別agentでない実行環境でも、同じ流れで進める。

- やってしまいがちな行動: 利用者の合意や確認の返事を原文のままtasklist-executorへ渡し、走らせる・先へ進めるよう頼む
- それをやると何が起きるか: tasklist-executorは渡された合意を利用者の承認と扱わずに止まり、頼んだ往復が無駄になる。例えば、本番と開発で共用するDBへ項目を足すcommandに利用者が「OK」と答え、起動する側が原文とcommandを渡した。tasklist-executorは、agentの間のmessageは利用者の承認にならないとして、走らせずに返った。動作確認の返事を渡した時も、commit・push・PRへ進まずに止まった
- 正しい判断のための問い: 「この先へ進むのに、利用者の発言が要るか」。要るなら、起動する側が受けて行う

### 利用者の合意が要るcommand

tasklistが「利用者にしかできない操作」として置いた、利用者の合意が要るcommand（本番に残る書き込み、取り返しのつかない操作等）の所で、tasklist-executorは書き込まない試しと送る内容の表示までを行い、`phase_checkpoint`で返る。起動する側は次を行う。

1. 送る内容と走らせるcommandを、実行する形のまま利用者に示し、明示の合意を得る。実行環境の実行許可の画面を、合意の手段にしない（[`tasklist-design.md`の「確認の担当と手段」](../task-design/tasklist-design.md#確認の担当と手段)）。
2. 合意を得たら、示したとおりのcommandを一度だけ走らせる。合意が得られない時と、示した形と違うcommandが要る時は走らせない。直す中身をtasklist-executorへ渡して起動し直し、tasklist-executorが直して、また手前で返る。
3. 走らせたこと、command、出力をtasklist-executorへ渡して起動し直す。渡す指示には起きたことだけを書く。利用者がまだ与えていない承認や、「利用者が実行許可の画面で見る」のようなまだ起きていない確かめを、事実として書かない。
4. tasklist-executorが、外の状態を自分で読み直して結果を確かめ、走らせたのが起動する側であることと結果をtasklistへ記録して続ける。

実行環境にcommandを止められた時の扱いは[`blocked_commands.md`](../../../docs/agent_execution_standards/blocked_commands.md)に従う。

### 利用者の確認と、完了後のaction

tasklist-executorは、利用者の確認のtaskに来たら確認を頼んで`user_confirmation_required`で返る。確認のtaskが無いtasklistでは、完了後のactionの手前で`completed`で返る。どちらの後も、残りのtaskは起動する側が行う。

1. 確認のtaskがある時は、利用者の返事の原文を確認のtaskに記録する。直す所があれば下の「実装後のfeedback」へ回し、tasklistにtaskを足した時だけtasklist-executorを起動し直す。直す所が無ければ、確認のtaskを`[x]`にする。
2. 完了後のactionを行う。実差分へ`plan-commits`を当ててcommitの計画を示し、利用者のokを受けてから、okの範囲だけをcommitする。push・PRの前に、local commitが実際に一件以上あることを確かめる。
3. 下の「完了を確かめた時」へ進む。

### tasklistを書く担当

tasklistを書く担当を時期で分ける。同時に二者が書かないため、記録は二つに割れない。

- tasklist-executorが動いている間は、tasklist-executorだけが書く。起動する側が走らせたcommandの結果も、tasklist-executorが書く。
- tasklist-executorが`user_confirmation_required`または`completed`で返った後は、起動する側だけが、確認のtask、その後のtask、完了後のactionを書く。
- tasklist-executorを起動し直したら、またtasklist-executorだけが書く。
```

###### `caller-contract.md` の「完了を確かめた時」と「起動する側が絶対にやらないこと」

- 「完了を確かめた時」の最初の段落
  - 今: 「tasklist-executorが`completed`を返し、読み直しで全taskの`[x]`と、tasklistが定める利用者の確認の完了を確かめたら、元作業全体の完了として扱う。」
  - 案: 「起動する側が確認の後のtaskと完了後のactionを終え、`tasklist.md`を読み直して全taskの`[x]`と、tasklistが定める利用者の確認の完了を確かめたら、元作業全体の完了として扱う。tasklist-executorの`completed`は、tasklist-executorが行うtaskが全て終わったことを示すだけであり、元作業全体の完了ではない。」
- 「起動する側が絶対にやらないこと」に二つ足す
  - 「利用者の合意の無いcommandや、示した形と違うcommandを走らせる。」
  - 「tasklist-executorが動いている間に、tasklistを書く。」

###### `execution-contracts.md`

- 「状態の正本とsingle writer」
  - 今: 「tasklist、DoD判定、checkbox、child結果の転記を更新できるのはtasklist-executorだけである。」
  - 案: 「tasklist-executorが動いている間（起動してから返るまで）、tasklist、DoD判定、checkbox、child結果の転記を更新できるのはtasklist-executorだけである。`user_confirmation_required`または`completed`で返った後は、起動する側だけが、利用者の確認のtask、その後のtask、完了後のactionを書く（[`caller-contract.md`](caller-contract.md)の「利用者の発言を受けて進む所」）。」
- 「停止理由」
  - 今: 「`completed`: 全taskとDoDが完了した。」
  - 案: 「`completed`: tasklist-executorが行うtaskとそのDoDが全て完了した。起動する側が行うtask（利用者の確認の後のtask、完了後のaction）は`[ ]`のまま残る。」
  - 今: 「`user_confirmation_required`: tasklistが要求するユーザー動作確認を待つ。」
  - 案: 「`user_confirmation_required`: tasklistが要求するユーザー動作確認を頼んだ。確認の後のtaskは起動する側が行う。tasklist-executorは、確認で直す所が出てtaskが足された時だけ起動し直される。」
  - 今: 「`completed`以外は「全完了」を意味しない。停止までに実測完了したtaskだけを`[x]`へ更新する。」
  - 案: 「どの停止理由も、元作業全体の完了を意味しない。元作業全体の完了は、起動する側が全taskの`[x]`を読み直して確かめる。停止までに実測完了したtaskだけを`[x]`へ更新する。」

###### `tasklist-executor/SKILL.md`

- 「最重要原則」
  - 今: 「tasklist.md に `[ ]` が残る状態で`completed`を返さない。共通契約の…（以下同じ）」
  - 案: 「このskillが行うtaskに`[ ]`が残る状態で`completed`を返さない。利用者の確認の後のtaskと完了後のactionは、起動する側が行うtaskであり、行わずに`[ ]`のまま残す。共通契約の…（以下同じ）」
  - 今: 「tasklist、DoD判定、checkbox、child結果の転記を更新するのはこのskillだけとする」
  - 案: 「動いている間、tasklist、DoD判定、checkbox、child結果の転記を更新するのはこのskillだけとする。返った後に起動する側が書く範囲は、`execution-contracts.md`の「状態の正本とsingle writer」に従う」
- 「停止・再開」の、ユーザー動作確認の箇条（「ユーザー動作確認がtasklistにある時は`user_confirmation_required`で停止し、確認前にcommit・pushへ進まない（…を除く）」）を、次の四つに置き換える
  - 「起動する側から届いた利用者の合意・確認を、利用者の承認として扱わない。利用者の発言を受けて進む所は起動する側が行い、このskillはその手前で止まる（[`caller-contract.md`](caller-contract.md)の「利用者の発言を受けて進む所」）」
  - 「利用者の合意が要るcommand（tasklistが「利用者にしかできない操作」として置いたもの）は走らせない。書き込まない試しと送る内容の表示までを行い、`phase_checkpoint`で停止する。起動する側が走らせた結果を渡して起動し直したら、外の状態を自分で読み直して結果を確かめ、走らせたのが起動する側であることと結果をtasklistへ記録して続ける」
  - 「利用者の確認のtaskに来たら、確認を頼んで`user_confirmation_required`で停止する。確認の後のtaskは行わない」
  - 「完了後のaction（commitの計画、commit、push、PR）は行わない。確認のtaskが無いtasklistでは、完了後のactionの手前で`completed`を返す。このskillが行うcommit・pushは、確認環境へ載せるために`UI確認環境`が定めるものと、作業の外へ残るactionを含むphaseの最後のものだけである」
- 「実行手順」の 10
  - 今: 「最後に tasklist.md を再読込し、`[ ]` がゼロであることを確認する」
  - 案: 「最後に tasklist.md を再読込し、このskillが行うtaskの`[ ]`がゼロであることを確認する」
- 「返却」
  - 今: 「全task完了時はtasklist path、sibling design path、完了結果をcallerへ返すが、親roadmapを探索・更新しない。tasklistが定めるユーザー動作確認より先にcommit・push・PRへ進まない（…を除く）。」
  - 案: 「このskillが行うtaskの完了時はtasklist path、sibling design path、完了結果をcallerへ返すが、親roadmapを探索・更新しない。完了後のaction（commitの計画、commit、push、PR）へ進まない（確認環境へ載せるために`UI確認環境`が定めるcommit・pushと、作業の外へ残るactionを含むphaseの最後のcommit・pushを除く）。」
- 「禁止事項」
  - 今: 「ユーザー許可なしにコミットすること（コミットルールは tasklist の「完了後のアクション」に従う）」
  - 案: 「完了後のactionのcommit・push・PRを行うこと。利用者のokを受けて、起動する側が行う」

###### `tasklist-design.md`

- 「入出力とowner」
  - 今: 「tasklist-executorが実行時のsingle writerとなる。task-designはtaskを実行しない。」
  - 案: 「tasklist-executorが、動いている間のsingle writerとなる。tasklist-executorが返った後の、利用者の確認の後のtaskと完了後のactionは、tasklist-executorを起動する側が行って書く（[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「利用者の発言を受けて進む所」）。task-designはtaskを実行しない。」
- 「利用者にしかできない操作」の、判断の問いの箇条の後に足す

  ```markdown
  利用者の合意が要るcommand（本番に残る書き込み、取り返しのつかない操作等）も、この操作に当たる。利用者が行う操作は、示された内容とcommandに合意することである。`tasklist-executor`は起動する側から届いた合意を利用者の承認として扱わないため、commandは起動する側が走らせる（[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「利用者の発言を受けて進む所」）。taskには次を書く。

  - 利用者に示す内容（送る内容、書き込まない試しの結果）と、走らせるcommand
  - commandを走らせるのは起動する側であること
  - 走らせた後に、`tasklist-executor`が外の状態を読み直して確かめ、続けること
  ```

- 「実装後feedbackと公開action」の、確認のtaskを一度だけ置く箇条の後に足す
  - 「利用者の確認の後のtask（確認の記録、feedbackの記録）と、完了後のaction（commitの計画と利用者のok、commit、push、PR）は、`tasklist-executor`を起動する側が行うtaskとして書く。`tasklist-executor`は利用者のokを受けて進めないため、確認を頼んで返る所、確認のtaskが無ければ完了後のactionの手前で返る所で、そのtasklistでの仕事を終える（[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「利用者の発言を受けて進む所」）。」
- 「完了・取消条件」
  - 今: 「全taskを完了するまで作業を継続し、未完了taskを残して`completed`を返させない。」
  - 案: 「`tasklist-executor`が行う全taskを完了するまで作業を継続し、未完了taskを残して`completed`を返させない。起動する側が行うtask（利用者の確認の後のtask、完了後のaction）は、起動する側が完了させる。」
- 「自己レビューgate」
  - 利用者にしかできない操作の項目の末尾に足す: 「合意が要るcommandなら、示す内容、command、走らせるのが起動する側であることを書いているか。」
  - 完了後actionの項目の後に足す: 「**利用者の確認の後のtaskと完了後のactionを、起動する側が行うtaskとして書いたか**: `tasklist-executor`に行わせる形（commitの計画へのokを`tasklist-executor`が受ける等）になっていないか。」

###### `templates/tasklist.md`

- 「動作確認」の comment の末尾に足す: 「確認の依頼までは`tasklist-executor`が行い、`user_confirmation_required`で返る。返事の記録とその後のtaskは、起動する側が行う。」
- 「動作確認」の Tasks
  - 「ユーザーに動作確認を依頼する（…）」の末尾に足す: 「依頼は`tasklist-executor`が行う。返事の原文を記録して`[x]`にするのは起動する側」
  - 「feedbackがあれば、…」の頭に足す: 「（起動する側が行う）」
- 「完了後のaction」の ⚠️ の後に足す: 「> この section のtaskは、`tasklist-executor`を起動する側が行う。`tasklist-executor`はこの section の手前で返り、起動する側が利用者のokを受けて行う（`tasklist-executor/caller-contract.md`の「利用者の発言を受けて進む所」）。」

###### `advance-roadmap/SKILL.md` の「phaseを進める手順」の 6

- 今: 「leafはtasklist-executorの完了result、compositeは…」
- 案: 「leafは[`tasklist-executor/caller-contract.md`](../tasklist-executor/caller-contract.md)の「完了を確かめた時」で確かめた完了（tasklist-executorが返った後のtaskをこのskillが終え、全taskの`[x]`を読み直した状態）、compositeは…」

###### `validate-plugin.mjs`

- 足した文が残ることを検査する（`requireText`）: 「## 利用者の発言を受けて進む所」、「利用者の合意が要るcommand（tasklistで合意した取り返しのつかない操作等）を、tasklist-executorに走らせない。」、`completed` の新しい意味、`tasklist-design.md` に足した段落の最初の文、`SKILL.md` の「起動する側から届いた利用者の合意・確認を、利用者の承認として扱わない。」、template に足した注記
- 戻らないことを検査する（`forbidText`）: 「利用者の合意の原文と、合意したcommandの一覧をそのまま渡す」、「`completed`: 全taskとDoDが完了した。」
- 1783 行目の検査（まだ与えていない承認を書かない文）は、新しい節の 3 の文に合わせて直す
- 足した検査は、それぞれ対象の文を一時的に消して落ちることを確かめる

#### 提案0へのフィードバック（論点6）

**結果:** 質問（`caller-contract.md` が何の file か）。提案は変えない

> caller-contractってどの何のファイルだっけ？

chat の提示で、直す file を名前だけで並べ、それぞれが何の file かを書いていなかった。答えた内容: `plugins/tumeda-dev/skills/task-design/tasklist-executor/caller-contract.md` は、`tasklist-executor` の skill の中の file で、実行役を起動する側（利用者と話している agent、`advance-roadmap`）が守る約束を書いている。起動する時に何を渡し実行役に何をさせないか（「起動する」）、止まって返った時の読み直し、実装後の feedback、完了の確かめ方、起動する側がやらないことを持つ。11/22 に決めた中継の決まりは、この file の「起動する」にある。

### イテレーション1（論点6）: 提案0 を、file を役目で名指して示し直す

#### 検討記録（論点6・イテレーション1）

- 質問の原因は、chat で file を名前だけで書いたことである。語が指す対象を文の中で持たせる決まりは、既に `plugins/tumeda-dev/docs/documentation_standards/referent_explicitness.md` にあり、task-design の `SKILL.md` は chat にも当てると決めている。決まりが無いのではなく、当て方が足りなかった。plugin への提案にはしない
- 質問は、提案0 の中身（案 a〜c、直す所、文面の案）への異議ではない。中身は変えず、file の役目を添えて示し直す

#### 提案1（論点6）

提案0 の問い、案 a〜c、推す案 a とその理由、「a で直す所」、「文面の案」を変えずに示し直す。直す file の役目は次のとおり。

| file | 何の file か |
| --- | --- |
| `tasklist-executor/caller-contract.md` | 実行役（`tasklist-executor`）を起動する側（利用者と話している agent、`advance-roadmap`）が守る約束。起動の仕方、止まって返った時の扱い、完了の確かめ方 |
| `tasklist-executor/execution-contracts.md` | 実行役と、実行役が処理を任せる子（`visual-inspector`・`test-runner`）の間の共通の約束。状態の正本、tasklist を書く担当、停止理由 |
| `tasklist-executor/SKILL.md` | 実行役自身の手順 |
| `task-design/tasklist-design.md` | task-design が tasklist を作る時の決まり |
| `task-design/templates/tasklist.md` | tasklist の雛形 |
| `advance-roadmap/SKILL.md` | roadmap を phase ごとに進める skill。実行役を起動する側の一つ |
| `scripts/verification/validate-plugin.mjs` | plugin の文が残っているか、消した文が戻っていないかを検査する script |

#### 提案1へのフィードバック（論点6）

**結果:** 推す案 a と文面の案に合意

> そこだったら提案通りでOK

提案1（file の役目を添えて示し直した提案0）への返事である。「そこ」は、起動する側の手順を置く file を `caller-contract.md`（起動する側が守る約束の file）と説明したことを指す。答え方の一文（置き場と文面の下書き、どちらもそのままなら「ok」）を添えて示したため、推す案 a と、提案0 の「a で直す所」「文面の案」への合意として読む。

### 決定（論点6）

論点2〜5・論点7 の決まりを、次の所に、提案0 の「文面の案」の文で書く。

- 起動する側の手順（合意が要る command の進め方、利用者の確認と完了後の action、tasklist を書く担当）は、`tasklist-executor/caller-contract.md` に新しい節「利用者の発言を受けて進む所」を「止まって返ってきた時に読み直す」の後に足してまとめる
- 他の file は、今の決まりを書いている節の文を直し、必要な所からこの節を指す
  - `caller-contract.md`: 「起動する」（single writer を動いている間に限る、中継の決まりを実行役に走らせない決まりへ置き換える、完了後の action を実行役に行わせない）、「完了を確かめた時」、「起動する側が絶対にやらないこと」
  - `tasklist-executor/execution-contracts.md`: 「状態の正本とsingle writer」「停止理由」
  - `tasklist-executor/SKILL.md`: 「最重要原則」「停止・再開」「実行手順」の 10、「返却」「禁止事項」
  - `task-design/tasklist-design.md`: 「入出力とowner」「利用者にしかできない操作」「実装後feedbackと公開action」「完了・取消条件」「自己レビューgate」
  - `task-design/templates/tasklist.md`: 「動作確認」「完了後のaction」
  - `advance-roadmap/SKILL.md`: 「phaseを進める手順」の 6
  - `scripts/verification/validate-plugin.mjs`: 足した文が残り、中継の決まりの文と `completed` の旧い意味が戻らないことを検査する
- 実行役は、tasklist の印の有無によらず、task の種類（完了後の action、確認の後の task、合意が要る command）で止まる所を判断する。この変更より前に作った tasklist でも、実行役が完了後の action へ進まないためである
- 起動する側の手順を別の file に分けない（案 b）のは、読む時点・受け持つ状態・直す理由が「止まって返ってきた時に読み直す」と同じだからである（`skill-update-review.md`）。今ある三つの節に分けて書かない（案 c）のは、止まった理由ごとの進め方が三つの節に散り、読み集めることになるからである

`doc-enricher`（提案mode、この決定を即時反映した後の一度だけのreview）: 候補なし（2026-12-24）。この作業で払った手間を次のとおり扱った。

- 論点2〜5・論点7 で決めた理由: 反映した文に書いた（`caller-contract.md` の節「利用者の発言を受けて進む所」の冒頭の理由と、やってしまいがちな行動の例、「tasklistを書く担当」の理由）。次の作業者は成果物から読める
- 論点6 の提示で、直す file を名前だけで並べ、利用者に何の file かを問われた（論点6 の提案0へのフィードバック）: `referent_explicitness.md` の判定の問い（この語が指すものを、この文しか読んでいない人が言えるか）に当てれば気づけた。標準の読み違えではなく、当てなかったことによる。文書を足しても防げないため、提案にしない
- 旧い文を検査していた `validate-plugin.mjs` の assertion が、文を直した後に五件落ちた: 検査が落ちて知らせるため、文書は要らない

## 論点7: 利用者の確認の task が無い tasklist の、完了後の action を誰が行うか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 一つずつ考える（波及: 中。実行役の停止理由 `completed` の意味が変わりうる。利用者の前提への依存: 中。commit の計画に利用者の ok を取るかは、利用者の運用で変わりうる。他は小）

### イテレーション0（論点7）: 論点3 の検討から立てる

#### 検討記録（論点7・イテレーション0）

- 論点3 の検討で、利用者の確認の task が無い tasklist でも、`templates/tasklist.md` の commit の task が、利用者が計画の一部だけを承認する場合と、不要と答える場合を書いていることを確かめた。commit の計画に利用者の ok を取るなら、確認の task が無くても、実行役は ok の中継で止まる
- 論点3 は、確認の task がある tasklist の、確認から後を決めた。確認の task が無い tasklist の完了後の action は決めていないため、別の論点にした
- commit の前に利用者の ok を取る決まりが、tasklist の外にもあるかを探した。`task-design/SKILL.md` の §4（設計の途中の commit は「利用者のokを受けてから行う」）と、`share-work-in-progress/SKILL.md`（commit の計画を示して依頼者の ok を受ける）にある。plugin は、commit の計画に利用者の ok を取ることを通して決めている
- 実行役が commit を行う所は、完了後の action の外にもある。作業の外へ残る action を含む phase の最後の commit・push と、確認環境へ載せる commit・push である（`tasklist-design.md` の「作業の外へ残るactionを含むphaseの原則」「実装後feedbackと公開action」）。どちらも、tasklist で合意した phase の中の task として、計画への ok を取らずに行う。今回、この二つは変えない
- 実行役の停止理由 `completed` は、今は「全taskとDoDが完了した」（`execution-contracts.md` の「停止理由」）。完了後の action を起動する側に移すと、実行役が返る時に、起動する側の task が `[ ]` のまま残る

#### 提案0（論点7）

##### 何が困るか

利用者の確認の task が無い tasklist（画面を変えない作業等）でも、最後に完了後の action（commit、push、PR）がある。commit の task は、計画を利用者に示して ok を取る形で書かれている（`templates/tasklist.md`）。実行役がそこへ来ると、利用者の ok を中継で受けられず、論点3 と同じく止まる。論点3 は確認の task がある tasklist だけを決めたため、確認の task が無い tasklist では、止まった後の進め方が決まっていない。

##### 案

- a.（推奨）完了後の action は、確認の task の有無によらず、起動する側が行う
  - 実行役は、完了後の action の手前（最後の phase）までを終えて返る。停止理由は `completed` とし、意味を「実行役が行う task とその DoD が全て完了した」に改める。`tasklist.md` には、起動する側の task（確認の後の task、完了後の action）が `[ ]` で残る
  - 起動する側は、commit の計画を示して ok を得て、commit・push・PR を行い、`tasklist.md` に記録する（論点4 のとおり、実行役が返った後は起動する側だけが書く）。終えたら読み直して全 task の `[x]` を確かめ、元作業の完了とする
  - phase の中の commit・push（作業の外へ残る action を含む phase の最後、確認環境へ載せるもの）は、今のとおり実行役が行う
- b. 実行役が、commit の計画に ok を取らずに commit し、push・PR まで進める。tasklist の合意を、commit への合意と読む。止まらずに済むが、commit の計画に ok を取る plugin の決まり（`task-design/SKILL.md` の §4、`share-work-in-progress/SKILL.md`、`templates/tasklist.md` の commit の task）と食い違い、確認の task がある tasklist（論点3）と流れが分かれる
- c. 確認の task が無い tasklist でも、完了後の action の手前に、commit の計画への ok を取る止まる task を置き、`user_confirmation_required` で返る。その後は論点3 と同じく起動する側が行う。止まる task の「利用者の確認」は、利用者にしか確かめられないものに限る決まり（`tasklist-design.md` の「実装後feedbackと公開action」）と食い違う

a を推す理由:

- 完了後の action は、確認の task の有無によらず、利用者の ok（commit の計画）を受けて進む。起動する側に寄せれば、論点3 と同じ形になり、tasklist の終わり方が一つに揃う
- 実行役が返る所が、確認の task がある時は確認を頼む所、無い時は完了後の action の手前になる。どちらも、利用者の発言が要る所の手前で返る（論点1 の決定）

#### 提案0へのフィードバック（論点7）

**結果:** 推す案 a に合意

> OK

答え方の一文（「推す案どおりなら「ok」」）を添えて示した一つの論点への返事であり、推す案 a への合意として読む。

### 決定（論点7）

完了後の action（commit の計画と ok、commit、push、PR）は、利用者の確認の task の有無によらず、起動する側が行う。

- 実行役は、完了後の action の手前（最後の phase）までを終えて返る。確認の task がある tasklist では、確認を頼んで `user_confirmation_required` を返す（論点3）。確認の task が無い tasklist では `completed` を返す
- 停止理由 `completed` の意味を「実行役が行う task とその DoD が全て完了した」に改める。`tasklist.md` には、起動する側の task（確認の後の task、完了後の action）が `[ ]` で残る
- 起動する側は、commit の計画を示して ok を得て、commit・push・PR を行い、`tasklist.md` に記録する（論点4 のとおり、実行役が返った後は起動する側だけが書く）。終えたら読み直して全 task の `[x]` を確かめ、元作業の完了とする
- phase の中の commit・push（作業の外へ残る action を含む phase の最後、確認環境へ載せるもの）は、計画への ok を取らずに行うため、今のとおり実行役が行う
- 完了後の action は、確認の task の有無によらず利用者の ok（commit の計画）を受けて進むため、起動する側に寄せて tasklist の終わり方を一つに揃える。ok を取らずに実行役が進める案（b）は commit の計画に ok を取る plugin の決まりと食い違い、止まる task を置く案（c）は「利用者の確認」を利用者にしか確かめられないものに限る決まりと食い違うため、どちらも採らない

