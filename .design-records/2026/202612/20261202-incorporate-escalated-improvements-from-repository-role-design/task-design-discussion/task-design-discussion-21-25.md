# task-design-discussion

## 論点21: このrepositoryの `AGENTS.md` の管理する範囲が、見本と同じかをvalidatorで検査するか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: `scripts/verification/validate-plugin.mjs` の、このrepositoryの `.design-records/.gitignore` が配る見本の全patternを持つかの検査）

### イテレーション0（論点21）: 論点8の決定を、配る見本とこのrepositoryのfileを揃える前例に照らす

#### 提案0（論点21）

- a. （仮決め）検査する。validatorで、このrepositoryのrootの `AGENTS.md` の管理する範囲
  （`<!-- tumeda-dev:managed:begin` から `<!-- tumeda-dev:managed:end -->` まで）が、
  見本 `plugins/tumeda-dev/skills/initialize-repository-for-plugin/AGENTS.md.sample` の同じ範囲と一字一句同じかを検査する。
  根拠: validatorは既に、このrepositoryの `.design-records/.gitignore` が、配る見本 `.gitignore.sample` の全patternを持つことを検査している。
  その検査のcommentは「見本へ足した行に遅れないようにする」である。
  論点8で、このrepositoryの `AGENTS.md` も見本と同じ管理する範囲を持つと決まった
- b. 検査しない。このrepositoryでtask-designが新しい作業を始める時に、初期化skillが見本と比べて気づく

#### 検討記録（論点21・イテレーション0）

全論点が決まった後、実装の時に判断が残らないかを確かめていて見つけた論点である。
root `README.md` は、skillまたはdocsを追加・変更したら、対応する検査をvalidatorへ足すとする。
初期化skillと見本への検査を足すことは、この決まりから導ける。
一方、このrepository自身の `AGENTS.md` を見本と照らすかは、この決まりからは決まらない。

aとbの違いは、見本を直した時に、このrepositoryの `AGENTS.md` を直し忘れたことに気づく時点である。
aは、見本を直したPRの中でvalidatorが落ちて気づく。
bは、次にこのrepositoryでtask-designを始めた時に、初期化skillが差分を示して気づく。
その間、このrepositoryの `AGENTS.md` は見本と違うまま `main` に入る。

#### 提案0へのフィードバック（論点21）

**結果:** 合意（a）

> ok

提案0の仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点21）

validator（`scripts/verification/validate-plugin.mjs`）で、このrepositoryのrootの `AGENTS.md` の管理する範囲
（`<!-- tumeda-dev:managed:begin` から `<!-- tumeda-dev:managed:end -->` まで）が、
見本 `plugins/tumeda-dev/skills/initialize-repository-for-plugin/AGENTS.md.sample` の同じ範囲と一字一句同じかを検査する。

選んだ理由: validatorは既に、このrepositoryの `.design-records/.gitignore` が配る見本の全patternを持つことを検査しており、
見本へ足した行に遅れないようにしている。論点8で、このrepositoryの `AGENTS.md` も見本と同じ管理する範囲を持つと決まった。
検査すれば、見本を直したPRの中で、このrepositoryの `AGENTS.md` の直し忘れに気づける。

## 論点22: `AGENTS.md` はあり、`CLAUDE.md` が無いrepositoryで、`CLAUDE.md` を置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: 論点16の決定）

### イテレーション0（論点22）: 論点16の理由を、`AGENTS.md` が既にある場合に当てる

#### 提案0（論点22）

- a. （仮決め）置く。`CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置くことを示し、承認されたら置く。
  断られたら置かずに進み、次の新しい作業でまた問う。
  根拠: 論点16は、両方が無い時に `CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置くと決めた。
  理由は、Claude Codeが `AGENTS.md` を直接読むかが確かめられておらず、linkを置けば `CLAUDE.md` として読まれることだった。
  この理由は、`AGENTS.md` が既にあって `CLAUDE.md` が無い時にも当てはまる。承認を取るのは論点17と同じ形である
- b. 置かない。`AGENTS.md` だけで進める

#### 検討記録（論点22・イテレーション0）

初期化skillの `SKILL.md` を書く前に、rootの `AGENTS.md` と `CLAUDE.md` の組合せを、決まった論点に照らした。

| `AGENTS.md` | `CLAUDE.md` | 決めた論点 |
| --- | --- | --- |
| 無い | 無い | 論点16、論点17 |
| 無い | ある（file） | 論点15 |
| ある | `AGENTS.md` へのsymbolic link | 論点18（範囲を見本と照らすだけ） |
| ある | 無い | 無し（この論点） |
| ある | ある（別のfile） | 無し（論点23） |

`AGENTS.md` が既にあって `CLAUDE.md` が無いrepositoryは、この開発機には無い。
しかし、Codexだけで使ってきたrepositoryに、初めてClaude Codeで作業する時に起きうる。

#### 提案0へのフィードバック（論点22）

**結果:** 合意（a）

> ok

論点22・23・24をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点22）

`AGENTS.md` はあり、`CLAUDE.md` が無いrepositoryでは、初期化skillは `CLAUDE.md` を `AGENTS.md` へのsymbolic linkとして置くことを示し、承認されたら置く。
断られたら置かずに進み、次の新しい作業でまた問う。

選んだ理由: 論点16で両方が無い時にsymbolic linkを置くと決めた理由（Claude Codeが `AGENTS.md` を直接読むかが確かめられておらず、linkを置けば `CLAUDE.md` として読まれる）が、この場合にも当てはまる。承認を取るのは論点17と同じ形である。

## 論点23: `AGENTS.md` と `CLAUDE.md` が別のfileとして両方あるrepositoryで、どうするか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: 論点15の決定）

### イテレーション0（論点23）: 論点15の理由を、両方が別のfileである場合に当てる

#### 提案0（論点23）

- a. （仮決め）`CLAUDE.md` の中身を `AGENTS.md` の管理する範囲の外へ移し、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkに置き換えることを提案する。
  移す前に、移した後の `AGENTS.md` の差分を示す。承認されたら移す。
  断られたら何も変えず、作業の決まりが二つのfileに分かれる理由を伝える。
  根拠: 論点15は、`CLAUDE.md` だけがある時に、同じ形で `AGENTS.md` へ移すと決めた。
  理由は、作業の決まりを一つのfileに保ち、Claude CodeとCodexが同じ決まりを読むことだった。
  両方が別のfileである時は、既に決まりが二つに分かれており、同じ理由が当てはまる
- b. 何も変えず、作業の決まりが二つのfileに分かれていることだけを伝える

#### 検討記録（論点23・イテレーション0）

論点22の検討記録の表で見つけた、決めていない組合せの二つ目である。
両方が別のfileであるrepositoryは、この開発機には無い。

#### 提案0へのフィードバック（論点23）

**結果:** 合意（a）

> ok

論点22・23・24をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点23）

`AGENTS.md` と `CLAUDE.md` が別のfileとして両方あるrepositoryでは、初期化skillは、`CLAUDE.md` の中身を `AGENTS.md` の管理する範囲の外へ移し、`CLAUDE.md` を `AGENTS.md` へのsymbolic linkに置き換えることを提案する。
移す前に、移した後の `AGENTS.md` の差分を示す。承認されたら移す。断られたら何も変えず、作業の決まりが二つのfileに分かれる理由を伝える。

選んだ理由: 論点15と同じく、作業の決まりを一つのfileに保ち、Claude CodeとCodexが同じ決まりを読むためである。両方が別のfileである時は、既に決まりが二つに分かれている。

## 論点24: 印の無い既にある `AGENTS.md` へ、管理する範囲をどこに置くか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全部小。見込みの根拠: 論点7の見本の構成と、論点8のこのrepositoryの `AGENTS.md` の構成）

### イテレーション0（論点24）: 論点18の置き換えで、範囲を置く位置を決める

#### 提案0（論点24）

- a. （仮決め）範囲はfileの末尾に置く。見本の範囲の中と同じ見出しの節は消して範囲に置き換え、他の節はそのままの順で範囲の前に残す。
  同じ見出しの節が一つも無い時も、範囲を末尾に足す。置いた後の差分を示し、承認されたら置く。
  `CLAUDE.md` の中身を `AGENTS.md` へ移す時（論点15、論点23）も、同じ置き方にする。
  根拠: 論点7の見本は、範囲の外の節（`## repository の構成`）を先に置き、範囲を後に置く。
  論点8のこのrepositoryの `AGENTS.md` も、範囲の外の節を先に、範囲を後に置く
- b. 範囲は、同じ見出しの節のうち一番前の節の位置に置く。その後ろにあった他の節は、範囲の後ろへ移す。
  同じ見出しの節が無い時は、末尾に足す

#### 検討記録（論点24・イテレーション0）

論点18は、印の無い既にある `AGENTS.md` で、見本の共通の節と同じ見出しの節を範囲へ置き換えるかを問うと決めた。
範囲は一続きであるため、置き換える節の間に利用先だけの節がある時、範囲を置く位置で、利用先だけの節の位置が変わる。

例: 利用先Cの `AGENTS.md` は、次の順に節を持つ。

```text
## repository の構成       （範囲の外）
## 常用するplugin          （同じ見出し）
## 口調                    （同じ見出し）
## 毎ターン適用する思考の作法 （同じ見出し）
## memory を使わない        （同じ見出し）
## 実行の許可               （範囲の外）
## repository運用          （範囲の外。見本の「文書の言語」と同じ段落を含む）
```

- aでは、`## repository の構成`、`## 実行の許可`、`## repository運用`、範囲、の順になる
- bでは、`## repository の構成`、範囲、`## 実行の許可`、`## repository運用`、の順になる

どちらでも、`## repository運用` の中の文書の言語の段落は、見出しが「文書の言語」と違うため置き換わらず、範囲の中と重なる。
置いた後の差分で利用者に示し、範囲の外の重なった段落を消すかは利用者が決める。

#### 提案0へのフィードバック（論点24）

**結果:** 合意（a）

> ok

論点22・23・24をまとめて示した往復への返事であり、「全部そのままなら「ok」」と添えた答え方に沿う。
仮決めのaへの合意である（2026-12-03、chat）。

### 決定（論点24）

印の無い既にある `AGENTS.md` へ管理する範囲を置く時は、範囲をfileの末尾に置く。

- 見本の範囲の中と同じ見出しの節は消して、範囲に置き換える
- 他の節は、そのままの順で範囲の前に残す
- 同じ見出しの節が一つも無い時も、範囲を末尾に足す
- 置いた後の差分を示し、承認されたら置く
- `CLAUDE.md` の中身を `AGENTS.md` へ移す時（論点15、論点23）も、同じ置き方にする

見出しが違うため置き換わらず、範囲の中と内容が重なる段落（例: 利用先の `## repository運用` の文書の言語の段落）は、差分で示し、範囲の外の段落を消すかは利用者が決める。

選んだ理由: 論点7の見本も、論点8のこのrepositoryの `AGENTS.md` も、範囲の外の節を先に、範囲を後に置く。
