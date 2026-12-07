# skill の置き方 — agent が見つけられる形で、依存の組ごとに置く

repository や plugin に skill を置く・移す・名前を変える時に、AI agent が skill を見つけられる置き方と、skill を群に分ける時の決め方を扱う。

skill が増えると、一覧から依存し合う組が読めなくなる。群に分けると読めるようになるが、agent（Claude Code、Codex 等の host）は skill を決まった場所からしか見つけない。置き方を誤ると、skill は黙って見えなくなり、呼ぶ側の手順が存在しない skill を前提に動く。

この文書では、agent が skill を探す directory（repository の `.agents/skills/`・`.claude/skills/`、plugin の `skills/`）を「置き場」と呼ぶ。

## host は skill をどう見つけるか

host ごとに、skill を探す場所と深さ、symlink の扱いが違う。下に、確かめた版と出典を付けて持つ。出典の「実機」は、その版の command で確かめたこと、「source と test」は、その時点の source と test を読んで分かったことを指す。

### Claude Code の repository・個人の skill（`.claude/skills/<skill>/SKILL.md`）

- 探す場所: 起動した directory から repository の root までの各階層の `.claude/skills` を読む。起動した directory より下の `.claude/skills` は、その下の file を読む・直すまで読まない
- symlink: `<skill>` が symlink なら、先の `SKILL.md` を読む
- 出典: 公式文書 `code.claude.com/docs/en/skills.md`（2026-12 に参照）

### Claude Code の plugin（`skills/`）

- 探す深さ: 既定では `skills/<skill>/SKILL.md` の 1 階層だけで、`skills/<群>/<skill>/` は読まない。manifest（`.claude-plugin/plugin.json`）の `skills` に群の directory を並べると、その下の `<skill>/SKILL.md` も読む。並べても既定の走査は残り、直下の skill は manifest に書かなくても読まれる
- symlink: plugin の中で閉じた相対 symlink は読まれる。公式文書によれば、install の写しでも保たれ、plugin の外を指す symlink は捨てられる。写しから読まれるかは確かめていない
- 出典: 2.1.311 の実機（`claude --plugin-dir <plugin> plugin details <name>`）。公式文書 `code.claude.com/docs/en/plugins/manifest-reference.md`、`plugins/host-marketplace.md`

### Codex の repository・個人の skill（`.agents/skills`）

- 探す場所: 起動した directory から repository の root までの各階層の `.agents/skills` を、深さ 6 まで再帰的に探す。`.` で始まる directory は探さない
- symlink: directory の symlink はたどる
- 出典: 0.174.0 の実機（`codex debug prompt-input`）。深さと、`.` で始まる directory を探さないことは、source と test（openai/codex の main、2026-12-06 時点）。公式文書 `learn.chatgpt.com/docs/build-skills`

### Codex の plugin（`.codex-plugin/plugin.json` の `skills`、既定は `./skills/`）

- 探す深さ: `skills/` の下を再帰的に探し、`skills/<群>/<skill>/` も読む
- symlink: install の時、symlink は写されない。写しから消えるため、読まれない
- 出典: 0.174.0 の実機（作業用の `CODEX_HOME` へ install）で、群の下の skill が読まれ、directory の symlink が写されないことを確かめた。file の symlink も写されないことは、source と test（openai/codex の main、2026-12-06 時点）

plugin は、利用者の環境へ写して配られ、写しが読まれる。repository の skill は、写さずにその場で読まれる。この違いが、群に分けた skill の見せ方を分ける（下の「群に分けた skill を agent に見せる」）。

### 保ち方

上の内容は host の更新で古くなる。

- 置き直した skill が見えなくなった時、または host を更新した時に、下の「置き直した後に、agent から見えるかを確かめる」の command で確かめ直し、食い違えば直す。直すのは、利用者の合意を得たその作業の assistant である。利用先の作業で気づいたら、`escalate-plugin-skill-fix` でこの plugin へ渡す
- 古くなったと気づく兆候: 確かめた版より新しい host で、確かめ方の command の結果が上の内容と食い違う

## 群は依存の組にする

群は、入口の skill と、その入口の流れの中で呼ばれる skill の組にする。どこからも呼ばれず単独で使う skill と、多くの群から呼ばれる土台の skill は、群に入れず、置き場の直下に置く（下の、一緒に直す組を持つ土台を除く）。

群の中の skill は互いに呼び合い、群の外とは土台か単独の skill としてだけ繋がる。こうすると、群が一つの module として読め、入口を変える時に一緒に見る skill が群の中に揃う。

呼ぶ関係で決まる群と、契約を変える時に一緒に直す組が食い違う時は、後者を優先する。土台でも、一緒に直す skill を持つなら、その組の群に入れる。例えば、plugin 自身の保守を受け持つ skill（保守の規約を持つ土台と、その規約に依って利用先との関係を扱う skill）は、別の群の流れから呼ばれても、保守の土台と同じ群に置く。保守の規約を変える時に、一緒に直す skill が一つの群に揃うためである。群の外から呼ばれることは、組み方を決めた記録に、受け入れた弱さとして残す。

依存は、skill の本文が他の skill を名前で呼ぶ所（「`X` を起動する」「`X` の判断を当てる」）と、相対 link（`../X/...`）の両方から数える。

- やってしまいがちな失敗: 役目の似た skill（見直し系、実行系等）を集めて群にする。互いに呼び合う skill（設計の入口と、その計画を実行する skill）が別の群へ分かれ、群をまたぐ参照が増える。一つの skill しか持たない群もでき、組にならない
- やってしまいがちな失敗: 依存を相対 link だけで数える。本文で名前を呼ぶ依存を取りこぼし、「この skill は他を参照しない」と誤って判断する
- 判断の問い: 「この群の中の skill は、互いに呼び合うか、契約を変える時に一緒に直すか。群の外の skill とは、土台か単独の skill として、または受け入れた弱さとして記録した呼び出しでだけ繋がっているか」

群の組み方は、始めから細かく決めなくてよい。使う中で群が合わなくなったら組み直す。組み直した時は、agent から見えるかを確かめる（下の「置き直した後に、agent から見えるかを確かめる」）。

## 群に分けた skill を agent に見せる

### repository の skill

repository の skill は、その場で読まれる。群の directory に skill の実体を置き、置き場の直下に、同じ名前の symlink を張る。

```text
.agents/skills/
├── .groups/                       群の置き場（`.` で始まる名前で、agent に二重に探させない）
│   └── order-flow/
│       ├── take-order/SKILL.md
│       └── confirm-shipment/SKILL.md
├── take-order -> .groups/order-flow/take-order
└── confirm-shipment -> .groups/order-flow/confirm-shipment
```

群の置き場を `.` で始まる名前にするのは、Codex が `.` で始まる directory を探さず、直下の symlink だけから一度ずつ読むためである。

Claude Code にも同じ並びを読ませる時は、`.claude/skills` を `.agents/skills` への symlink にする。Claude Code は直下の `<skill>` の symlink から読む。`.groups/` の下を Claude Code が二重に読まないかは、確かめていない（暫定）。session の外から Claude Code の repository の skill の一覧を出す command が無く、この標準を書いた時に確かめ方を見つけなかったためである。確かめ方が分かった時、または同じ skill が二度読まれていると気づいた時に、この段落と下の確かめ方の表を直す。

### plugin の skill

plugin は写して配られるため、plugin の中に symlink を作らない。Codex は install の時に symlink を写さず、symlink で並べた skill が利用者の環境から消える。

skill の実体を `skills/<群>/<skill>/` に置き、Claude Code の manifest（`.claude-plugin/plugin.json`）の `skills` に群の directory を並べる。Codex の manifest は `skills` を `./skills/` のままにする（Codex は `skills/` の下を再帰的に探す）。群を足す・消す時は、Claude Code の manifest も直す。

```json
{
  "name": "example-plugin",
  "skills": ["./skills/order-flow/", "./skills/return-flow/"]
}
```

同じ repository で plugin の skill を repository からも見せる時は、`.agents/skills/<skill>` の symlink から、群の下の実体を指す。

## skill の中の path

skill の本文に書く、skill の外を指す path は、読む session の起動場所に依らない形（repository の root からの path、または plugin の中の相対 path）で書く。skill 自身の中の file（`references/`、`scripts/` 等）は、skill の directory からの path のままでよい。

skill を置く階層を変えると、起動場所を前提にした path は解けなくなる。例えば、repository の下の directory（`services/api/` 等）から root の置き場へ skill を移すと、root で起動した session からも読まれる。`db/seeds/` のような path は `services/api/db/seeds/` と書き直し、起動場所に依る command は `cd services/api && ...` のように、実行する directory を command に含める。

群を作る・組み直す時も、群をまたぐ相対 link（`../<skill>/...`）と、置き場からの path（`skills/<skill>/...`）は解けなくなる。

- 移す前の置き場で各 path を実在の file に解き、移した後の置き場から同じ file を指す形へ書き直す。数が多い時は、この書き直しを script にし、repository の複製で走らせて確かめてから、本物で走らせる
- 書き直した後に、全 md の相対 link が解けるかを確かめる
- 検査の script が本文の link を文字列で求めている時は、その文字列も外れる。検査の側で、本文を持つ file と link の先の file の置き場から link を計算すると、組み直すたびに検査を直さずに済む

## directory を同じ名前の symlink に置き換える時

置き場の直下にある skill の directory を群へ移し、同じ名前の symlink を張る時は、先に directory を群へ移す commit を作り、次の commit で直下に symlink を足す。

同じ path で directory を消して symlink を置く変更を一つの commit にすると、commit の前に動く hook（pre-commit 等）が、消えた file を symlink の先へ辿れずに止まることがある。

## skill の名前

skill の名前は、置き場の直下の一覧で、名前だけで中身が分かるように付ける。置き場所（どの directory の下か）では決めない。

- 接頭辞（`api-` 等）は、本文が扱う対象がその範囲に限られる時だけ付ける
- やってしまいがちな失敗: 一覧で汎用に見えるのを避けようと、本文を読まずに接頭辞を機械的に付ける。例えば、動作の確かめに使う skill に一律にサービス名の接頭辞を付けたが、実態は repository 全体で使えた。中身に合わせ、画面を撮って見比べる skill なら `compare-screenshots` のように付ける

名前の付け方の原則は [`naming/core.md`](../development_standards/naming/core.md) が持つ。

## 下の directory に置いた skill の入口

repository の下の directory（サービスごとの directory 等）だけで使う skill は、その directory の置き場（`services/api/.agents/skills/` 等）に置く。repository の root で起動した session からも使う時は、root の置き場に symlink の入口を置く。

Claude Code も Codex も、起動した directory から root までの祖先の置き場を読む。起動した directory より下の置き場は、Claude Code はその下の file に触れるまで読まず、Codex は読まない。どちらでも、root で起動した session から使うには、root に入口が要る。

逆に、root の置き場にある skill の symlink を、下の directory の置き場に重ねて置かない。下で起動しても祖先として root の置き場が読まれるため、重複するだけになる。

## 消す・改名したら参照を追う

skill を消す・改名する・統合した時は、他の skill の本文からの参照も直す（`grep -rn '<旧 skill 名>' <置き場>` で探す）。

参照が残ると、呼ぶ側の skill が、存在しない skill や手順を前提に動き、実行した時に初めて詰まる。例えば、確かめの手順の skill を入れ替えた後も、設計の雛形が旧い skill の名前と手順を指したままになっていた。

## 置き直した後に、agent から見えるかを確かめる

群を作る・組み直す・skill を移した後は、使う host のそれぞれで、skill が見えるかを確かめる。

| host と場所 | 確かめる command | 見るもの |
| --- | --- | --- |
| Claude Code の repository の skill | 確かめていない（暫定。上の「repository の skill」の段落を参照） | — |
| Claude Code の plugin | `claude --plugin-dir <plugin の directory> plugin details <plugin 名>` | 「Skills (N)」に全 skill が出る |
| Codex の repository の skill | repository の root で `codex debug prompt-input` | 「Skill roots」に置き場が出て、「Available skills」に skill が出る |
| Codex の plugin | `CODEX_HOME` を作業用の directory に向け、`codex plugin marketplace add <marketplace>` と `codex plugin add <plugin>@<marketplace>` で install し、`codex debug prompt-input` | install の写し（`$CODEX_HOME/plugins/cache/...`）に skill の実体があり、「Available skills」に出る |

`CODEX_HOME` を作業用の directory に向けるのは、利用者の Codex の設定と install を変えないためである。Codex の skill の設定で暗黙に呼ばない（`agents/openai.yaml` の `policy.allow_implicit_invocation: false`）skill は、「Available skills」に出ない。見えないことを確かめる前に、その設定を見る。

## 個人用・保管用の群

任意で、次の群を置いてよい。

- 個人用の群（`personal/<名前>/`）: 個人がよく使う skill を置く。使う時だけ直下に symlink を張る運用もできる
- 保管用の群（`archive/`）: 今は使わないが、後で再び使う、または写して参考にする価値がある skill を置く。使わず参考にもしない skill は消す（版管理の履歴から追える）。保管する理由は、その群の README に書く

どちらも、repository では `.` で始まる群の置き場（`.groups/` 等）の下に置く。`.agents/skills/archive/` のように直下に置くと、Codex が再帰的に探して読む。plugin の `skills/` の下には置かない。置くと、配られて Codex に読まれる。
