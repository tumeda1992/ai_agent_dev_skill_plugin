---
name: initialize-repository-for-plugin
description: "利用先repositoryが、tumeda-dev pluginを使うために置いておく物を確かめ、足りない物を見本から置く。今はrootの`AGENTS.md`を確かめる。無ければ見本を置き、既にあればpluginが管理する範囲を見本と照らし、違えば差分を示して置き換えるかを問う。`CLAUDE.md`は`AGENTS.md`へのsymbolic linkにそろえる。どれも利用者の承認を得てから行う。task-designが新しい作業を始める時に呼ぶ。利用者が直接呼んでもよい。足りない物が無ければ何もしない"
allowed-tools: Read, Grep, Write, Edit, Bash
---

# pluginを使うためにrepositoryを初期化する

## 作業限定の暫定指示を取得する

起動・別sessionからの再開・resume・把握した指示変更時に、元作業のexactな場所、consumer `initialize-repository-for-plugin`、
対象処理、実際に使うこのSKILL.mdの取得元を`maintenance-plugin-context`へ渡し、暫定指示を取得する。
選択・競合・実行版の判断は管理担当へ委ねる。
activeの実効指示に従い、paused/unavailableでは影響する暫定動作を止めて理由を返す。
none/endedでは既存処理へ進む。
元作業不明を別作業の探索で補わない。
通常の返信・内部file再読・think-throughの毎turn適用を定期取得へ変えない。
同一sessionの登録・改訂結果は返却された更新を使い、通知されていない編集を常時検知できるとは扱わない。


元作業directoryが未確定なら、取得不能をnoneにせず管理担当へ不足を返す。
既存ownerによる命名・directory確定に必要な処理は続け、影響する暫定動作だけを待ちにする。
元作業が確定した直後に取得し、先に対象の暫定動作を実行しない。

## 役割

利用先repositoryが、このpluginを使うために置いておく物を確かめ、足りない物を見本から置く。置いた後も、呼ばれるたびに見本と照らし、見本の更新を届ける。

確かめる物は、repositoryのrootの`AGENTS.md`である。`AGENTS.md`は作業の開始時に必ず読まれるため、どのrepositoryでも同じであるべき作業の決まり（常用するplugin、口調、毎ターン適用する思考の作法、memoryを使わないこと、文書の言語）を置く。利用先ごとに手で写すと、見本を直した後に利用先ごとにずれる。

このskillが受け持たない物:

- repositoryのcontext（`.agents/skills/tumeda-dev-plugin-context.md`）。作成と更新は`maintenance-plugin-context`だけが行い、skillが事実を求めた時に作る
- think-throughを毎ターン差し込むhook。利用先ごとに入れるかが違う
- `.design-records/.gitignore`。`.design-records/`の中のfileであり、`prepare-design-record`の手順6が確かめる

## 呼ばれる時

- task-designが新しい作業を始める時。設計の記録を用意した直後、設計前調査でプロジェクト指示を読む前に呼ぶ
- 利用者が直接呼ぶ時

足りない物が無く、管理する範囲が見本と同じなら、何もせず呼出し元へ返す。

## 記述規則

- ユーザーとの会話と成果物本文は日本語で記述する。code、command、path、identifier、規定された出力形式、固有名詞は原文を維持する。
- 成果物へ書く前に、その記述が機密情報にあたるかを [`confidentiality.md`](../../../docs/documentation_standards/confidentiality.md) の判定で確認する。調査は網羅的に行ってよいが、成果物へ書く時点では別の判断が要る。判定の中身は同 file が正本であり、ここへ写さない。

## 見本と、pluginが管理する範囲

見本は、このskillのdirectoryの[`AGENTS.md.sample`](AGENTS.md.sample)である。見本は二つの部分を持つ。

- 管理する範囲の外: `## repository の構成`。利用先ごとに、そのrepositoryの役割と構成を書いた文書への導線を書く。見本には書き方の説明（HTML comment）だけがある。利用先だけの作業の決まり（実行の許可、hook等）も、範囲の外に節を足して書く
- 管理する範囲: 次の印で囲んだ部分。どの利用先でも同じ文にする。利用先ごとの事実（文書のpath等）は書かない

```markdown
<!-- tumeda-dev:managed:begin
この範囲は、tumeda-dev pluginの初期化skillが見本と同じに保つ。ここを直さず、範囲の外へ書く。
-->
...
<!-- tumeda-dev:managed:end -->
```

範囲の中は、利用先で直さない。直すと、次に呼ばれた時に見本との差分として示される。利用先で変えたい決まりは、範囲の外に書く。

## 手順

1. `git rev-parse --show-toplevel`でrepositoryのrootを取得する。取得できなければ、何も置かず、rootが分からないことを利用者へ伝えて呼出し元へ返す。
2. rootの`AGENTS.md`と`CLAUDE.md`が、それぞれ無いか、fileか、`AGENTS.md`へのsymbolic linkかを確かめる。
3. 次の表の場合に当てはめて進む。

   | `AGENTS.md` | `CLAUDE.md` | 進む先 |
   | --- | --- | --- |
   | 無い | 無い | [見本を置く](#見本を置く) |
   | 無い | file | [`CLAUDE.md`の中身を`AGENTS.md`へ移す](#claudemdの中身をagentsmdへ移す) |
   | ある | 無い | [`CLAUDE.md`のsymbolic linkを置く](#claudemdのsymbolic-linkを置く)の後、[範囲を見本と照らす](#範囲を見本と照らす) |
   | ある | file（`AGENTS.md`へのsymbolic linkでない） | [`CLAUDE.md`の中身を`AGENTS.md`へ移す](#claudemdの中身をagentsmdへ移す) |
   | ある | `AGENTS.md`へのsymbolic link | [範囲を見本と照らす](#範囲を見本と照らす) |

4. 置いた物、置き換えた物、断られて置かなかった物を、呼出し元へ返す。置いた`AGENTS.md`の範囲の外（`## repository の構成`）に、利用先が書き足す箇所があれば、それも伝える。

どの変更も、示して承認を得てから行う。断られたら、その変更をせずに進み、呼出し元の作業を止めない。断られた変更は、次に呼ばれた時にまた問う（このskillは、断られたことを記録しない）。

### 見本を置く

1. 見本の中身を示し、rootへ`AGENTS.md`として置くかを問う。あわせて、`CLAUDE.md`を`AGENTS.md`へのsymbolic linkとして置くことを示す。
2. 承認されたら、見本の写しを`AGENTS.md`として置き、`CLAUDE.md`を`AGENTS.md`へのsymbolic link（`ln -s AGENTS.md CLAUDE.md`）として置く。
3. `## repository の構成`に、このrepositoryの役割と構成を書いた文書への導線を書く必要があることを伝える。何を書くかは、利用者とそのrepositoryの文書から決める。このskillは推測で書かない。

`CLAUDE.md`をsymbolic linkにするのは、Claude Codeが`CLAUDE.md`を作業の決まりとして読み、Codexが`AGENTS.md`を読むためである。同じfileを指せば、二つが同じ決まりを読む。

### `CLAUDE.md`の中身を`AGENTS.md`へ移す

`CLAUDE.md`がfileとしてある時は、作業の決まりを`AGENTS.md`の一つにまとめることを提案する。`AGENTS.md`が無い時も、別のfileとしてある時も同じである。

1. 移した後の`AGENTS.md`を作って示す。
   - `CLAUDE.md`の中身（`AGENTS.md`が既にあれば、その中身も）を、管理する範囲の外へ置く
   - 見本の範囲の中と同じ見出しの節は、[範囲を置く位置](#範囲を置く位置)のとおりに範囲へ置き換える
   - 今の`AGENTS.md`と`CLAUDE.md`から、移した後の`AGENTS.md`への差分を示す。置き換えで消える利用先固有の行も、差分で分かるようにする
2. 承認されたら、`AGENTS.md`を移した後の中身にし、`CLAUDE.md`を`AGENTS.md`へのsymbolic linkに置き換える。
3. 断られたら何も変えない。作業の決まりが二つのfileに分かれ、Claude CodeとCodexが違う決まりを読むことを伝える。

### `CLAUDE.md`のsymbolic linkを置く

`AGENTS.md`があり、`CLAUDE.md`が無い時は、`CLAUDE.md`を`AGENTS.md`へのsymbolic linkとして置くことを示して問う。承認されたら置く。理由は[見本を置く](#見本を置く)と同じである。

### 範囲を見本と照らす

- `AGENTS.md`に印がある時: 範囲の中を、見本の範囲の中と一字一句比べる。同じなら何もしない。違えば差分を示し、見本の範囲の中で置き換えるかを問う。承認されたら置き換える。範囲の外は変えない。
- `AGENTS.md`に印が無い時: 見本の範囲の中と同じ見出しの節を、範囲へ置き換えるかを問う。[範囲を置く位置](#範囲を置く位置)のとおりに置いた後の差分を示し、承認されたら置く。

### 範囲を置く位置

印の無い`AGENTS.md`へ範囲を置く時は、範囲をfileの末尾に置く。

- 見本の範囲の中と同じ見出しの節は消して、範囲に置き換える
- 他の節は、そのままの順で範囲の前に残す
- 同じ見出しの節が一つも無い時も、範囲を末尾に足す

見出しが違うため置き換わらず、範囲の中と内容が重なる段落（例: 文書の言語の決まりを、別の見出しの節の中に書いている）は、差分の中で重なりを示す。範囲の外の段落を消すかは、利用者が決める。

- やってしまいがちな行動: 見出しが違っても中身が同じに見える段落を、範囲へ置き換える節として消す
- それをやると何が起きるか: その段落と同じ節にあった利用先固有の行まで、利用者が気づかないまま消える
- 正しい判断のための問い: 「この節は、見本の範囲の中の見出しと同じ見出しか」。違うなら消さず、重なりとして示す

## このskillが絶対にやらないこと

- 承認なしに、`AGENTS.md`や`CLAUDE.md`を置く・書き換える・symbolic linkに置き換える。
- 範囲の外を、見本に合わせて書き換える。
- `## repository の構成`の中身を、推測で書く。
- 断られた変更を、同じ呼出しの中で繰り返し問う。
- repositoryのcontext、hook、`.design-records/.gitignore`を作る・直す。
