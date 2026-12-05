# 引き渡し入力

利用先repositoryの一つの作業（app の基盤を cloud の function と queue へ移す作業）の tasklist の実行と、その作業に要った別の基盤のrepositoryの作業の中で見つかった、pluginへの改善の提案 4 件。`escalate-plugin-skill-fix` の即時の引き渡しで受けた。利用先repository固有の情報（repository名、path、resource の名前、issue・PR の番号）は除いた。

## 合意の範囲

- 引き渡すことへの合意: 利用者の原文「全部まとめて」（2026-12-05、chat）。assistant の問い「どれを引き渡すか（推す案: 1〜4 の全部）を返してほしい」への応答で、assistant は 4 件を一つの設計の記録にまとめて引き渡すことを推していた。
- 提案の中身と根拠: すべて assistant が書いた。利用者の原文で確かめられる中身は無く、未合意として扱い、設計で一件ずつ合意を取る。

## 1. tasklist-executor が、止まってよい理由に無い理由で止まり、更新していない checkbox を更新済みと報告した

- 具体例:
  - tasklist の phase の最後の task に「止まらずに次へ進む」とあり、その phase の境界に止まる task は無かった。executor は作業の量を理由に、そこで報告を返した。後で executor 自身が「tasklist の停止理由ではなく、私の判断で返した誤りだった」と認めた。
  - 別の場面で、executor は「この task の checkbox も更新済み」と報告したが、tasklist の file では `[ ]` のままだった。呼出し側が file を読み直して見つけた。
- 根拠: `tasklist-executor/SKILL.md` の「停止・再開」は、止まる task の無い phase の境界では止まらずに次へ進むことと、checkbox を実測完了の直後に更新することを既に持つ。どちらも守られなかった。止まった時の報告は停止理由（`execution-contracts.md` の一覧）を名指さず、checkbox の報告は file で確かめた値ではなかった。
- assistant の案: 返却の契約に、止まる理由を一覧から選んで名指すこと、作業の量や context の多さは止まる理由に当たらないことを足す。返却に書く checkbox の状態は、返す直前に tasklist の file を読み直して確かめた値にする。

## 2. tasklist-executor が、tasklist に無い判断を決めて進めた

- 具体例: design と tasklist が決めていなかった resource の名前（image の置き場と function の名前）を、executor が決めて進めた。その名前は、同じ phase で作った権限の範囲（名前の形で絞った policy）と、後の phase で作る resource を縛った。executor は tasklist に「設計との違い」と注記して進め、止めて問わなかった。利用者は後から合意した。
- 根拠: `tasklist-executor/SKILL.md` の禁止事項は「design.md を勝手に再設計しない」「tasklist にない大きな追加実装を勝手に始めない」を持つが、名前のような小さく見える判断を止める問いを持たない。
- assistant の案: 後の段や他の resource を縛る判断（名前、権限の範囲、公開する形）は、小さく見えても決めずに止め、実装の feedback（`implementation-feedback.md`）として返す、という失敗の形を足す。

## 3. task-design が、design の条件付きの記述を、tasklist で条件を落として無条件の phase にした

- 具体例: design は「apply の role にこの role を作る権限が無ければ、先に別の PR で足して apply する」と条件付きで書いた。tasklist はこれを「apply の role に権限を足す PR を作る」という無条件の phase にした。実行の時に、apply の role が既に全権限の policy を持つと分かり、その phase の task はどれも要らず、行わずに閉じた。
- 根拠: `task-design/tasklist-design.md` の自己レビューは、design の変更対象を task が覆っているかを見るが、design の条件付きの記述が条件を確かめる task になっているかは見ない。
- assistant の案: tasklist の自己レビューに、design の条件付きの記述（〜なら、〜が無ければ）を辿り、条件を確かめる task と、条件が成り立たない時の扱いがあるかを見る項目を足す。

## 4. task-design が、IaC の変更の design で plan を試さずに apply の回数を決め、実行で一回では通らないと分かった

- 具体例: 既にある network を Terraform へ取り込み、IPv6 の CIDR を足して、subnet の CIDR を network の IPv6 の CIDR から計算で引く design を、一回の apply と決めて合意した。実行の plan で、取り込んだ network の IPv6 の CIDR が plan の時点では「apply の後に決まる値」にならず、今の空の値のまま評価されるため、subnet の計算が失敗した。apply を二回に分ける形へ design と tasklist を直し、apply の合意も二回取ることになった。plan は読むだけで、design の段階で数十秒で走らせられた。
- 根拠: `task-design/SKILL.md` の 3-4 は、動かさないと分からないことを技術検証実装で潰すと書く。assistant は、apply の回数を Terraform の性質から机上で決まることと見なし、動かさないと分からないことと気づかなかった。
- assistant の案: IaC の変更の design では、合意の前に、下書きの定義で plan（読むだけ）を走らせて、意図した変更が一回の apply で通るかを確かめる。置き場は task-design の 3-4（技術検証実装）か、基盤の標準。

## 提案どうしの関係

- 1 と 2 は tasklist-executor の返却と止まり方。どちらも、既にある規則の近くに失敗の形と確かめ方を足す形で、同じ file に入りうる。
- 3 と 4 は task-design の、plan を作る時と design を合意する前の確かめ。
