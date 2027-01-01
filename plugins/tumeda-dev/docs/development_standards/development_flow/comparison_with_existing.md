# 既にある物との比べ方

開発の進め方のうち、案が新しい物を作る時と、既にある物の使い方を変える時に、何と比べるかを扱う。

**案が新しい物を作る・既にある物の使い方を変える時は、一番近い前例一つでなく、既にある同じ種類の物の全体と比べ、比べた結果を案に書く。** 新しい物は、既にある同じ種類の物の並びに入り、後の作業者はその並びを一つの決まりとして読む。前例一つだけに倣うと、並びの他の物と、名前、消し方、置いた理由が食い違ったまま入る。データは処理より長く残るため、table や列の食い違いは後で直しにくい。

- やってしまいがちな行動: 新しい物の案を、思いついた前例一つだけを読んで作る。例えば、新しい table の案を、同じ機能の既にある table 一つだけを前例にして作った。schema の全 table、model、行を消す処理を読まず、既にある別の table と同じ物に別の列の名前を付け、同じ列の名前に意味の違う値を入れ、schema のどこにも無い消し方を持ち込んだ。正された後、同じ session の API の endpoint の案でも、routes と API の文書だけを読み、似た controller と endpoint を呼ぶ側の code を読まなかった。呼ぶ側は使える HTTP の method を限っており、合意した endpoint はそのままでは呼べなかった
- それをやると何が起きるか: 利用者が既にある物を読んで食い違いを見つけ、案を作り直す。利用者に「今のタスク単体で整合性合うものを大喜利で考えてない？」「全部読む必要はないけど類似のcontrollerとかは読めよ」と正された
- 正しい判断のための問い: 「この案の新しい物は、どの種類の物か。その種類の既にある物の全体を、この往復で読んだか」

## 物の種類と、比べる既にある物

案に出る物を、次の表（以下、カタログ）の種類に振り分ける。一つの案が複数の種類に触れたら、触れた種類を全部当てる。

| 物の種類 | この種類に当てはまる時 | 比べる既にある物 | 読む plugin の標準 |
| --- | --- | --- | --- |
| table | 案に repository に無い table の名前が出る | 既にある table の定義の全体、model、行を消す処理 | [`entity_modeling/`](../entity_modeling/README.md) |
| 既にある列 | 案に既にある列の名前が出る | その列を足した migration と、その時の設計の記録 | — |
| module | 案に repository に無い module の名前が出る | domain の module の並び | [`module.md`](../module.md)、[`domain_driven_design/`](../domain_driven_design/README.md) |
| API の endpoint | 案に repository に無い endpoint の path が出る | routes、似た controller、endpoint を呼ぶ側の code | — |
| 処理の流れ | 論点の検討記録に書く「その論点の決定で変わる `design.md` の節」が操作フロー | 流れの各段が呼ぶ既にある処理（API の endpoint、command、job）の、受け取る値・返す値・動く所 | — |
| 新しい名前（どの種類の物でも） | 推す案が、repository に無い名前を新しく付ける | 既にある物とは比べない | [`naming/`](../naming/README.md) の README から引く file |
| 既にある置き場（file・module・skill・文書） | 案が、既にある file・module・skill・文書へ中身を足す、または中身の置き場を選ぶ | 置き場の名前と入口の説明が約束する範囲、同じ並びの他の置き場の範囲 | [`content_placement_policy.md`](../../common_standard/content_placement_policy.md)、[`content_density.md`](../../documentation_standards/content_density.md) |

処理の流れは、案に code の形の名前が出ないことがあるため、名前でなく、検討記録に書く「その論点の決定で変わる `design.md` の節」で見分ける。

種類ごとの、その repository での path（table なら schema の file、model の directory、table の作り方の指針）は、repository の文脈（`.agents/skills/tumeda-dev-plugin-context.md`）の `## task-design` の「新しい物と比べる、既にある物の path」に書かれている。この文書は種類と比べる物の型を持ち、repository ごとの事実は文脈が持つ。

この決まりは、論点を示す chat の終わりに hook が照らす（[`hooks/validate-topic-presentation.md`](../../../hooks/validate-topic-presentation.md) の「既にある物との比べ方」）。

## 比べ方

- 既にある物（code、記録）は、案を作る往復ごとに開く。往復ごとに案が変わり、比べる物も変わるためである。
- plugin の標準は、往復ごとに変わる物ではないため、最後の session の要約の後に一度開いていればよい。
- 論点の検討記録に、その論点の決定で変わる `design.md` の節を書く。処理の流れの種類を見分けるためである。

### 案に出る名前を並べる

案を作る回の検討記録に「案に出る名前と、比べた既にある物」の表を置く。推す案（確かめるだけの論点では仮決め）が新しく名付ける物の名前を全部書き、推す案が使い方を変える既にある物の名前も一行ずつ書く。
推す案が新しく名付ける物も、使い方を変える既にある物も無い時は、表の代わりに「推す案が新しく名付ける物と、使い方を変える既にある物は無い」と一行書く。
表が無いだけでは、比べる工程を通って当たる物が無かったのか、工程を通らなかったのかを、記録を読む人が見分けられないためである。

```markdown
##### 案に出る名前と、比べた既にある物

| 名前 | 何の名前か | 比べるために読んだ既にある物 |
| --- | --- | --- |
| `refund_requests` | table | `db/schema.rb`、`app/models/` |
| `POST /api/refund_requests` | API の endpoint | `config/routes.rb`、`app/controllers/api/orders_controller.rb` |
| `RefundRequest` | model の class（カタログに無い種類） | `app/models/order.rb` |
| `status` | 既にある列（使い方を変える） | `db/migrate/20240101000000_add_status_to_orders.rb`、その時の設計の記録 |
```

- 「何の名前か」は、カタログの種類の名前か、「〔種類〕（カタログに無い種類）」で書く。
- 使い方を変える既にある名前は、種類の名前に「（使い方を変える）」を添える。既にある置き場へ中身を足す時は「既にある置き場（使い方を変える）」と書く。
- 名前がどの種類かは、書き手が名前の意味から決める。
- 推さない案にしか出ない名前と、repository の外の物の名前（使う道具の変数、外の service の API 等）は書かない。推さない案は、提案の「比べる基準」の行で推す案と比べる。

### 比べた結果を案に書く

案に出る名前の表にカタログの種類の行があれば、提案に「既にある同じ種類の物と比べた結果」の表を置く。新しい物ごとに、比べた既にある同じ種類の物と、名前・消し方・置いた理由が同じか違うかを並べる。違うなら、違えた理由を書く。

```markdown
##### 既にある同じ種類の物と比べた結果

| 新しい物 | 比べた既にある物 | 名前 | 消し方 | 置いた理由 |
| --- | --- | --- | --- | --- |
| `refund_requests` | `orders`、`payments` | 同じ（複数形の名詞） | 違う（親の行を消す時に一緒に消す。`orders` は論理削除だが、返金の申請は注文を消すと意味を失うため） | 同じ（一つの業務の記録を一行で持つ） |
```

## 種類に無い物

カタログの種類に当たらない物（例: 新しい外部 service、AI に渡す依頼文）は、書き手がその場で、比べる既にある物を挙げ、検討記録に書く。「案に出る名前と、比べた既にある物」の表には「〔種類〕（カタログに無い種類）」と書く。

作業の後、検討記録に書いた種類と比べる物の型を plugin への改善の提案（`escalate-plugin-skill-fix`）に、その repository での path を repository の文脈（`maintenance-plugin-context`）に足し、次の作業からはカタログで引けるようにする。足すのは、設計の終わりは task-design の締めくくり（`wrap-up.md`）、実装の終わりは tasklist の「実装の終わりの見直し」である。
