# 議論記録

## 論点1: 3件を一つの作業として受けるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。前例から導ける）

### イテレーション0（論点1）: 受け方を決める

#### 提案0（論点1）

- **a. （仮決め）3件を一つの作業（この設計の記録と branch）で受ける**
  - 3件とも、同じ元作業の締めくくりで見つかり、同じ時点で引き渡された
  - 002 と 003 は、どちらも `maintenance-plugin-context` の構成を変え、同じ `SKILL.md` を直す。分けると、同じ file を二つの作業が順に直す
  - 001 は別の skill（`task-design` か `prepare-design-record`）を直す。commit を分ければ、revert の単位は保てる
- **b. 3件を別々の作業で受ける**
  - 作業ごとの review は小さくなる。002 と 003 は同じ `SKILL.md` を直すため、後の作業が前の作業の merge を待つ

仮決めの根拠: 前例は、同じ元作業から引き渡された複数の改善を一つの作業で受けている（`.design-records/2026/202612/20261202-incorporate-escalated-improvements-from-repository-role-design/`、`20261205-incorporate-escalated-improvements-from-infrastructure-capture/` 等）。前の会話で assistant は「1件ずつ task-design で始める」と伝えたが、前例と 002・003 の重なりから a を仮決めにする。

#### 提案0へのフィードバック（論点1）

**結果:** 提案0のaに合意

> ok

骨格（design.md）と論点1・論点2をまとめて示し、答え方を「そのままでよければ『ok』、違うものがあれば『2 は a』のように書いて」と添えた往復への返事で、骨格と二つの論点への合意として読む。

### 決定（論点1）

3件を一つの作業（この設計の記録と branch）で受ける。

選択理由: 同じ元作業から同時に引き渡され、002 と 003 は同じ `maintenance-plugin-context/SKILL.md` を直す。前例も同じ受け方をしている。001 は commit を分けて revert の単位を保つ。
採らなかった案: 別々の作業にする案は、002 と 003 が同じ file を順に直し、後の作業が前の作業の merge を待つ。

## 論点2: 新しい作業の branch を作る前に、誰が基点を確かめるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 小さく選ぶ（受け持つ skill の境目が変わる）

### イテレーション0（論点2）: 確かめる担当を決める

#### 提案0（論点2）

- **a. `task-design` が、`prepare-design-record` を呼ぶ前に確かめる（メモの提案のまま）**
  - PrepareStep 2 の新しい作業の手順に、「`branch_from_basename=true` の時は、基点の既定 branch を remote から取得し、揃っているかを確かめる。取得できなければ利用者に取得を頼み、揃ってから呼ぶ」を足す
  - `prepare-design-record` の「基点となる branch が意図どおりかは caller が保証する」は変えない
  - `task-design` を通さずに `prepare-design-record` を呼ぶ作業（調査の設計等）には効かない
- **b. （推奨）`prepare-design-record` が、branch を作る時に確かめる。どの branch を基点にするかは caller が決めたまま**
  - 手順3（`branch_from_basename=true` の時に branch を作る）の前に、「現在の branch を remote から取得し、remote より古ければ branch を作らずに止まる。取得できなければ利用者に取得を頼んで止まる」を足す
  - 「基点となる branch が意図どおりか（どの branch か）は caller が保証する」は残し、「remote と揃っているかはこの skill が確かめる」を足す
  - branch を作る全ての呼び出し元に効く。`escalate-plugin-skill-fix` の「作業対象の切り替え」にある同じ確かめは、この手順への参照にできる

推奨の理由: 揃っているかは、branch を作る時点で確かめれば足り、どの呼び出し元から来ても同じ確かめになる。確かめを持つ skill を一つにすると、呼び出し元ごとに写さずに済む。どの branch を基点にするかは呼び出し元の作業の事情で決まるため、caller に残す。

#### 提案0へのフィードバック（論点2）

**結果:** 提案0のbに合意

> ok

骨格（design.md）と論点1・論点2をまとめて示し、答え方を「そのままでよければ『ok』、違うものがあれば『2 は a』のように書いて」と添えた往復への返事で、骨格と二つの論点への合意として読む。

### 決定（論点2）

`prepare-design-record` が、`branch_from_basename=true` で branch を作る前に、現在の branch が remote と揃っているかを確かめる。remote より古い時と、remote から取得できない時は、branch を作らずに止まって呼出し元へ返す。どの branch を基点にするかは、今までどおり呼出し元が決める。

選択理由: 揃っているかは branch を作る時点で確かめれば足り、どの呼出し元から来ても同じ確かめになる。確かめを持つ skill を一つにすると、呼出し元ごとに写さずに済む。
採らなかった案: `task-design` が呼ぶ前に確かめる案（メモの提案）は、`task-design` を通さない呼出し元に効かない。

## 論点3: 移植・追随の規約を、どんな skill にするか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 小さく選ぶ（skill の名前は一覧で読まれ、後から変えると参照を全部直す）

### イテレーション0（論点3）: 新しい skill の名前と構成を決める

#### 提案0（論点3）

- **a. （推奨）新しい skill `import-into-plugin` を `skills/plugin-maintenance/` に作り、`migration.md` の中身をその `SKILL.md` へ移す**
  - description: 他の repository（移植元・利用先）の内容をこの plugin へ取り込む時に使う。新規移植、移植元の成長への追随、利用先での改善の逆輸入、引き渡された修正提案からの固有情報の除去が対象。plugin の中だけで閉じる移行、提案の引き渡しの経路（`escalate-plugin-skill-fix`）、repository fact の解決（`maintenance-plugin-context`）には使わない
  - 他の skill と同じく「作業限定の暫定指示を取得する」節を持つ。`migration.md` の「（このskill本体の役割）」は、指す先を `maintenance-plugin-context` と名指しに直す
  - `maintenance-plugin-context` の「Maintenance policies」節は丸ごと消す。`function_migration_policy.md` への指し示しは、他に入口がある（task-design の `catalog.md`・`contract-preservation.md`、docs の README）ため残さない。`escalate-plugin-skill-fix` との境目の一文は、新しい skill の受け持たないことへ移す
  - 空になる `maintenance_policies/` と、それを指す root の `docs/maintenance_policies` の symlink は消す（サンドボックスのため、利用者がターミナルで消す）
  - 参照を直す先: root `AGENTS.md`、`escalate-plugin-skill-fix/SKILL.md` の 3 箇所、`.agents/skills/tumeda-dev-plugin-context.md` の 3 箇所、`skills/README.md`、`.agents/skills/` の symlink、検査 script
  - 新しい skill を呼べるようになるため、配布 version は MINOR を上げて 10.4.0 にする（`maintenance-plugin-context` の「Plugin version」）
- **b. a と同じ構成で、名前を `import-repository-knowledge-into-plugin` にする**
  - 何を取り込むかまで名前で読める。一覧で長い
- **c. a に加えて、固有情報の除去の規約を新しい skill の内部指示（`remove-repository-specific-info.md`）へ分ける**
  - `escalate-plugin-skill-fix` は引き渡しの時に除去の規約だけを読むため、その file を直接指せる
  - 中身は 91 行で、分けると読む file が増える

推奨の理由: 移植・追随の規約は、`maintenance-plugin-context` の三つの工程（context、暫定指示、version）と判断・状態・完了条件を共有せず、今も root `AGENTS.md` と `escalate-plugin-skill-fix` が親を通さずに読んでいる（`skill-update-review` の候補1）。skill の一覧は群を外した並びで読まれるため、名前に plugin を入れる（`skill_placement.md` の「skill の名前」）。`import` は、取り込んだ結果を名指し、記録で使ってきた「逆輸入」とも揃う。c は、91 行の中で除去の規約は見出しで指せるため、今は分けない。

#### 提案0へのフィードバック（論点3）

**結果:** 提案0のaに合意

> ok

論点3〜5をまとめて示し、答え方を「そのままでよければ『ok』、違うものがあれば『3 は a と c』のように書いて」と添えた往復への返事で、三つの論点への合意として読む。

### 決定（論点3）

新しい skill `import-into-plugin` を `skills/plugin-maintenance/` に作り、`migration.md` の中身をその `SKILL.md` へ移す。固有情報の除去の規約は内部指示へ分けない。`maintenance-plugin-context` の「Maintenance policies」節は丸ごと消し、空になる `maintenance_policies/` と root `docs/maintenance_policies` の symlink を消す。配布 version は 10.4.0 にする。

選択理由: 移植・追随の規約は親の三つの工程と判断・状態・完了条件を共有せず、親を通さずに読まれていた。名前は一覧で群を外して読まれるため plugin を入れ、取り込んだ結果を名指す `import` にする。
採らなかった案: `import-repository-knowledge-into-plugin`（一覧で長い）。除去の規約を内部指示へ分ける案（91 行の中で見出しで指せる）。

#### 検討記録（論点3・イテレーション0）

##### `skill-update-review` の結果

- 候補1（`migration.md` を別の skill にする）は妥当。避ける名前: `migrate-*`・`migration-*`（function migration と名前空間が同じで、移行全般を持つと読まれる）、`sync-plugin-*`（plugin の更新や cache の同期と読まれる）、`port-*`（network の port と読まれる）、`*-policy`（判断を下す場所なのに output を名指す）
- 候補3（除去の規約を内部指示へ分ける）は弱い候補。前回の review は読む時点が同じとして外したが、`escalate-plugin-skill-fix` の読み方を見落としていた
- メモ 002 の直す file に、親の「Maintenance policies」節、context の 3 箇所、docs の symlink、`.agents/skills/` の symlink、検査 script の `overrideConsumers` と親に `escalate-plugin-skill-fix` を求める assertion、`skills/README.md` が挙がっていなかった
- `migration.md` の冒頭は、適用範囲を「特定リポジトリ ⇄ このpluginのskill」の更新と書く。中身（固有情報を抜いて汎用知識だけを plugin へ書く）は、どれも plugin へ取り込む向きの規約である

## 論点4: 「Plugin version」節を、どの内部指示へ分けるか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。`skill-update-review` の候補2と、兄弟の `temporary-overrides.md` の形から導ける）

### イテレーション0（論点4）: 内部指示の形を決める

#### 提案0（論点4）

- **a. （仮決め）「Plugin version」節を `maintenance-plugin-context/plugin-version.md` へ移し、`.agents/skills/tumeda-dev-plugin-context.md` の `### version bump` を、その file への指し示しに縮める**
  - 内部指示の冒頭: 「plugin の配布 version を変更する時、配布前に宣言値を検証する時、成果物の破壊的変更を記録するかを決める時だけ、この内部指示を読む。」
  - `SKILL.md` には、振り分けの一文「…時は、[配布versionの規約](plugin-version.md)へ進む。」を残す。description は変えない
  - `prepare-design-record/breaking_changes/README.md`、`task-design/templates/breaking_changes/README.md`、`facilitate-discussion/round-trip.md` の参照を、内部指示へ直す。検査 script の path も移す
  - context の `### version bump` は、task-design が実際に読む写しだが、規約の一部（`breaking_changes/` の記録、cachebuster の禁止、「一度だけ」、`expectedRelease` を動的に読ませないこと）が抜けている。内部指示へ分けても写しからは辿られないため、指し示しに縮める
- **b. a のうち、context の `### version bump` は今のままにする**

仮決めの根拠: version の規約は、context の解決と判断・状態・完了条件を共有しないが、単独の起動条件を求める呼出し元はいないため、別の skill ではなく同じ skill の内部指示にする（`skill-update-review` の候補2）。名前は、兄弟の `temporary-overrides.md` と同じく管理する対象を名指す。写しを縮めるのは、正とする記述を一つにするためである。

#### 提案0へのフィードバック（論点4）

**結果:** 提案0のaに合意

> ok

論点3〜5をまとめて示し、答え方を「そのままでよければ『ok』、違うものがあれば『3 は a と c』のように書いて」と添えた往復への返事で、三つの論点への合意として読む。

### 決定（論点4）

「Plugin version」節を `maintenance-plugin-context/plugin-version.md` へ移し、`SKILL.md` には振り分けの一文を残す。context の `### version bump` は、その file への指し示しに縮める。

選択理由: version の規約は context の解決と判断・状態・完了条件を共有しないが、単独の起動条件を求める呼出し元はいない。写しを縮めて、正とする記述を一つにする。
採らなかった案: context の写しを今のままにする案（規約の一部しか持たない写しが task-design に読まれ続ける）。

#### 検討記録（論点4・イテレーション0）

メモ 003 の「呼ぶ側はどれも親 skill を通して使う」は、今の main では事実と違う。`breaking_changes/` の README 二つと `round-trip.md` が節を直接引き、task-design は context の写しを使う。内部指示にする結論は、上の理由で成り立つ。

## 論点5: 変更をこの設計の中で適用し、tasklist を作らないか

**ステータス:** 決定

**種別:** TBDヒアリング

**重さ:** 確かめるだけ（全観点が小。前例から導ける）

### イテレーション0（論点5）: 実行区分を決める

#### 提案0（論点5）

- **a. （仮決め）全ての変更をこの設計の中で適用し、tasklist を作らない。file の削除と symlink の操作は、利用者がターミナルで行う**
- **b. tasklist を作り、tasklist-executor で実行する**

仮決めの根拠: 変更は skill と文書と検査 script だけで、本番の application の code も、段階を分けて実行するものも無い。前の作業（`.design-records/2026/202612/20261207-import-skill-grouping-by-symlinks/` の論点8）も同じ区分にした。

#### 提案0へのフィードバック（論点5）

**結果:** 提案0のaに合意

> ok

論点3〜5をまとめて示し、答え方を「そのままでよければ『ok』、違うものがあれば『3 は a と c』のように書いて」と添えた往復への返事で、三つの論点への合意として読む。

### 決定（論点5）

全ての変更をこの設計の中で適用し、tasklist を作らない。file の削除は利用者がターミナルで行う。

選択理由: 変更は skill と文書と検査 script だけで、本番の application の code も段階を分けて実行するものも無い。
