---
name: maintenance-plugin-context
description: tumeda-dev pluginのrepository context、作業限定の暫定指示、配布version規約を管理する。plugin skillがリポジトリ固有の文書、command、規約を必要とする時、`.agents/skills/tumeda-dev-plugin-context.md`を新規作成・更新する時、またはplugin versionを変更・検証する時に使う。暫定指示の登録・改訂・取得・終了にも使う。文脈・暫定指示・versionが不要な通常作業には使わない。
---

# Plugin context maintenance

## 作業限定の暫定指示を取得する

起動・別sessionからの再開・resume・把握した指示変更時に、元作業のexactな場所、対象処理、実際のこのSKILL.mdの取得元を[内部管理](temporary-overrides.md)へ渡して実効指示を取得する。
自分自身を再帰呼出ししない。
activeの指示を適用し、paused/unavailableでは影響する暫定動作を止めて理由を返す。
none/endedでは有効な暫定指示がないものとして既存処理へ進む。
通常返信や内部file再読のたびに定期取得しない。


repository contextのlifecycleとpluginの配布version規約はこのskillだけが管理する。consumer skillはinstanceを直接作成・更新しない。

元作業directoryが未確定なら、取得不能をnoneにせず管理担当へ不足を返す。
既存ownerによる命名・directory確定に必要な処理は続け、影響する暫定動作だけを待ちにする。
元作業が確定した直後に取得し、先に対象の暫定動作を実行しない。

## 依頼の種類で進む先を分ける

安定したrepository factは既存のinstance解決へ進む。
作業限定の動作指示の登録・改訂・取得・終了は、[暫定指示の管理](temporary-overrides.md)へ進む。
pluginの配布versionを変更する時、配布前に宣言値を検証する時、成果物の破壊的変更を記録するかを決める時は、[配布versionの規約](plugin-version.md)へ進む。

暫定指示の依頼では、元作業のexactな場所、目的、対象skill・処理、実際に使うSKILL.mdの取得元を受け取り、選択・競合・実行版・終了を同じ内部処理で扱う。
factと暫定指示の両方の依頼があれば返却も別節にする。fact依頼がなければ空のinstanceを作らない。
このskill自身が暫定指示を取得する場合も内部処理へ進み、自分自身を再帰呼出ししない。

## 入力

consumerから、自由なMarkdownで次を受け取る。

- consumer skill名
- repository固有文脈が必要な理由
- 必要な事実または対象section
- 確認元候補（文書path、設定、remoteなど）

入力が不足しても、必要なsectionを推測しない。consumerに不足を返す。

## 解決とmaintenance

1. Git rootを取得する。`git rev-parse --show-toplevel`が失敗したら、cwdをrootとみなさない。`unavailable`を返す。
2. `<git-root>/.agents/skills/tumeda-dev-plugin-context.md` を探す。
3. instanceがあれば構造を読む。構造を読めない時は修復・再生成せず`unavailable`を返す。読める時だけ、consumerのsectionと、このskillが定めた対象`共通`項目を解決する。
4. instanceがなく、repository固有文脈が必要なら、現在実行中のこのskillの`SKILL.md`と同じdirectoryにある`templates/tumeda-dev-plugin-context.md`をtemplateとして読む。template sourceを特定または読取できなければ、独自形式のfileを作らず`unavailable`を返す。
5. `.agents/skills/`を必要最小限に作り、templateをinstanceへコピーする。確認元から検証できる安定factだけを、要求されたsectionへ最小限に書く。
6. 既存instanceを更新する時も、要求されたsectionだけを追記または修正する。他skillのsection、未要求の`共通`項目、既存の利用者記載を消去・再生成しない。
7. 保存後に同じinstanceを読み直す。書込み結果と選択的読取範囲を確認してから返す。

書込み権限がない、確認元がない、または事実を検証できない時は、推測・空欄の補完・部分templateの自作をしない。既存instanceから安全に読める範囲だけを返し、必須factがなければ`unavailable`にする。

## 選択的読取

返す実効文脈は次だけにする。

```text
consumer固有情報 ∪ (共通情報 ∩ consumerが直接使う項目)
```

`共通`には、2つ以上のconsumerが同じ意味・粒度で直接使うrepository factだけを置く。1つのconsumerだけが使うfactは、そのconsumerのH2へ置く。session中の議論、TBD、task状態、skill手順はinstanceへ書かない。

instanceは、pluginのskillが求めた情報（雛形の節が求める事実と、consumerが必要理由を添えて求めた事実）を差し込む場所である。repository固有の決まり（利用者が示した進め方、作業の決まり）を置く場所ではない。skillが求めていない決まりは、instanceへ書かず、repositoryの文書に置いて読ませる。pluginの進め方を変えたい指示なら、`escalate-plugin-skill-fix`で渡す。

- やってしまいがちな行動: 利用者が示した進め方の指示を、repositoryに効く決まりとして、instanceの近そうな節（例: commitの決まりの節）へ書き足す
- それをやると何が起きるか: instanceがrepositoryの決まりの置き場になり、pluginとのやり取りの場所という役が崩れる。repositoryの文書を読む人や他の道具には届かない。例えば、設計の議論でcommitしていない論点が一定の数に達したらcommitを促してよい、という利用者の指示を、instanceのcommitの項目の下に書いた。利用者に「contextはプラグインとのコミュニケーション場所。contextが求めた情報の差し込み場所であり、リポジトリ固有のローカルルールを差し込む場所じゃない。それはリポジトリ内で配置して読ませるもの」と正された。指示は、pluginの進め方への改善として渡すものだった
- 正しい判断のための問い: 「これはpluginのskillが求めた情報か。それとも、repositoryの中の文書に置いて読ませる決まりか、pluginへ渡す改善か」

この移行での直接参照項目は次の通り。

| consumer | `共通`から返す項目 |
| --- | --- |
| `think-through` | プロジェクト指示 |
| `doc-enricher` | プロジェクト指示、アーキテクチャ文書 |
| `task-design` | プロジェクト指示、アーキテクチャ文書、開発規約、テスト方針、全体 test command、全体 lint command |
| `advance-roadmap` | プロジェクト指示、アーキテクチャ文書、開発規約、テスト方針 |
| `visual-inspector` | プロジェクト指示 |
| `tasklist-executor` | プロジェクト指示、アーキテクチャ文書、開発規約、テスト方針、全体 test command、全体 lint command |
| `test-runner` | プロジェクト指示、テスト方針、全体 test command |

consumerのH2以外と、表にない`共通`項目は返さない。新しいconsumerまたは新しい共有項目は、consumerが必要理由を添えて明示した時だけ追加する。

task-designがexecution planを設計する時は、全体test/lint commandに加え、`## task-design`内のUI確認環境、Git/GitHub公開条件、作業の外へ残るactionの差し込みを必要factとして要求できる。これらはtasklistへ検証・公開actionを含めるか判断するためのcontextであり、advance-roadmap固有情報として返さない。

## 返却形式

consumerへ次を短く返す。

```markdown
status: available | unavailable
repository root: <path または unavailable>
context instance: <path または unavailable>
allowed context:
- <H2 / H3 と確認済みfact>
changed:
- <作成・更新した対象sectionと確認元。変更なしならその旨>
unresolved:
- <不足fact。なければなし>
fallback:
- <一般手順を続行 / 必要入力を求める>
```

`available`でも、返却した`allowed context`以外をconsumerが読まないことを明示する。

## consumerの境界

repository固有文脈が不要なら、このskillを呼ばず一般手順を続ける。必要ならこのskillへ委譲し、返された範囲だけを読む。

必須文脈が`unavailable`なら、consumerは推測しない。repository固有文脈なしで安全に完結できる一般手順へ縮退するか、repository root・確認元・必要factの提示を求める。
