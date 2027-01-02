---
name: task-design
description: |
  変更タスクが与えられたとき、変更前の不確実性をゼロにするための設計プロセス。
  「設計書を書く」のではなく、後続作業では合意済みの内容を手を動かして反映するだけの状態を作ることが目的。

  以下のいずれかに該当する場面で積極的に使う:
  - 機能追加・変更の要件が渡されたとき
  - 「どう実装すればいいか」を問われたとき
  - 複数ファイル・レイヤーにまたがる変更が含まれるとき
  - ドメイン命名・DB設計・API 設計が絡むとき
  - 実装方針が決まっていない状態で「作って」と言われたとき
  - docs、skill、prompt、規範、調査結果等の完成後の姿を設計するとき

  デフォルトモデル: Opus（設計判断の質が要求されるため）。
  Sonnet で起動された場合でも、このスキル実行中は Opus に切替が望ましい。

  design中に対象成果物へ適用する変更の分類・反映・validationと、tasklist・roadmapに載せて実行する変更がある場合の
  排他的なtasklistまたはroadmapの設計・review・合意までを所有する。
---

# task-design スキル

## 作業限定の暫定指示を取得する

起動・別sessionからの再開・resume・把握した指示変更時に、元作業のexactな場所、consumer `task-design`、
対象処理、実際に使うこのSKILL.mdの取得元を`maintenance-plugin-context`へ渡し、暫定指示を取得する。
選択・競合・実行版の判断は管理担当へ委ねる。
activeの実効指示に従い、paused/unavailableでは影響する暫定動作を止めて理由を返す。
none/endedでは既存処理へ進む。
元作業不明を別作業の探索で補わない。
通常の返信・内部file再読・think-throughの毎turn適用を定期取得へ変えない。
同一sessionの登録・改訂結果は返却された更新を使い、通知されていない編集を常時検知できるとは扱わない。


---

元作業directoryが未確定なら、取得不能をnoneにせず管理担当へ不足を返す。
既存ownerによる命名・directory確定に必要な処理は続け、影響する暫定動作だけを待ちにする。
元作業が確定した直後に取得し、先に対象の暫定動作を実行しない。

## 1. スキルの目的

実装タスクが来たとき、コードを書く前に設計を完了させるためのスキル。
設計完了の定義は「実装中に新たな設計決定が生まれない状態」— 全 deliverable に対して「これを実装するとき、設計外の判断をしなければならない箇所はないか」と問えて「ない」と答えられる状態。
Sonnet は「実装に入りたい衝動」を持っているため、このスキルはその衝動を止め、対話と合意で設計を積み上げる役割を担う。「設計書を書く」ことが目的ではなく、「実装は手を動かすだけ」の状態を作ることが目的。

**起動形式**: 作業の入口である。利用者が直接起動するほか、`advance-roadmap`が子phaseとして、`escalate-plugin-skill-fix`がplugin repositoryでの作業として起動する。新しい作業では置き場所を渡さず、task-designが`prepare-design-record`を呼んで設計の記録（`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/`）を用意させ、そこを設計成果物の配置先（`working_dir`）にする。既にある作業を再開する時は、呼び出し側が`working_dir`を渡す（詳細: section 5 PrepareStep 2）。結果を返す前に`wrap-up.md`で締めくくる（詳細: section 5 Step 6）。

ユーザーとの会話と成果物本文は日本語で記述する。code、command、path、identifier、規定された出力形式、固有名詞は原文を維持する。

**全成果物（`design.md`、`requirements.md`、`investigation.md`、`task-design-discussion.md`、`tasklist.md | roadmap.md`等）でdomain固有名詞を略称で書かない。** 公開class名、model名、operation名は完全な名前で書き、内部だけで通じる頭字語を使わない。略称は未来の実装者に意味の再調査を強制し、reading costを上げる。

- 悪い例: 「UPの権限を確認する」「PMを作成する」
- 良い例: 「`UserProfile`の権限を確認する」「`PaymentMethod`を作成する」

成果物へ書く前に、その記述が機密情報にあたるかを [`confidentiality.md`](../../../docs/documentation_standards/confidentiality.md) の判定で確認する。調査は網羅的に行ってよいが、成果物へ書く時点では別の判断が要る。判定の中身は同 file が正本であり、ここへ写さない。

成果物へ暫定の判断（今回の範囲に限った判断、条件付きの保留、別の作業への切り出し）を書くときは、暫定であること・理由・見直す条件または切り出した先が落ちていないかを [`provisionality_explicitness.md`](../../../docs/documentation_standards/provisionality_explicitness.md) で確認する。後続の作業は先行の作業記録を前提として読むため、`design.md` の非目標や、先行の作業の記録から写した記述でも確認する。判定の中身は同 file が正本であり、ここへ写さない。

成果物とchatで利用者へ向けて書く表現は、利用者が普段使っている意味のまま読んで受け取れるかを [`everyday_wording.md`](../../../docs/documentation_standards/everyday_wording.md) で、語が指す対象（誰が作る何か、どの文書の何か）を文の中で持っているかを [`referent_explicitness.md`](../../../docs/documentation_standards/referent_explicitness.md) で確認する。design.mdとchatは`document-review`の対象外だが、利用者が読んで合意する文である。判定の中身は各 file が正本であり、ここへ写さない。

repository固有の設計文書、規約、技術検証環境・commandが必要な時は、`maintenance-plugin-context`へconsumer=`task-design`、必要理由、必要fact、確認元候補を渡す。返された範囲だけを使い、固定pathや固定commandを推測しない。

---

## 2. 設計とは何か

### 2-1. 定義（設計と実装の境界）

設計とは、タスク着手前に「実現された後の世界」を描き、実装で必要になる判断をすべて事前に終わらせる行為。ドキュメントを書く行為ではなく、「実装中に新しい判断が生まれない状態」を作る行為。

**設計と実装の境界:**
- **設計** = 「完成後の世界がどうなっているか」を合意する段階
- **実装** = 設計で決まったことをコードに落とす段階

実装中に「これどうしよう」が出るなら、設計が完了していない。書きながら考えるのは設計ではない。

**設計対象はcodeに閉じない。** 操作、screen、data、public contract、file、documentation、runtime、workflow、research finding等のうち、今回の終了時に変わる対象を`templates/outcome-sections/catalog.md`から選ぶ。固定された全観点を機械的に埋めるのでも、code以外は完成後の姿が不要とみなすのでもない。

`assignMember` と `setMemberId` のどちらを選ぶかも設計。`architecture.md` に何を書くかも設計。これらを「実装中に決めればいい」と思った時点で、設計の輪郭がずれている。

**「変更点の列挙」は設計ではない:**
「どのファイルに何を加えるか」は実装計画。変更点を網羅しても、完成後の世界の合意がなければ設計は未完。

### 2-2. ゴール（ネガティブ定義 + 自己診断）

設計の完了は「ドキュメントが埋まった状態」ではない。
以下の3つに該当する間は、書類が完成していても設計は未完。

**ネガティブ定義1: 実装中に新しい判断が生まれる**

「メソッド名は実装しながら決めよう」「データ構造は書きながら詰めよう」と思っている。
実装中に出る判断は、本来設計で確定させておくべきだったもの。

→ **問い:** 「今コードを書き始めたとき、判断する場面はゼロか？1つでもあれば設計は未完」

**ネガティブ定義2: 完成後の姿が描けず、変更点だけ列挙している**

「どのファイルに何を加えるか」は答えられるが、「ユーザーが操作したとき何が起きるか」「完成後のデータはどんな値が入るか」が答えられない。
変更点の網羅は実装計画であって、完成後の世界の描写ではない。

→ **問い:** 「完成後のデータを具体値で示せるか？操作の step by step を示せるか？」

**ネガティブ定義3: 「全セクションを埋めた = 設計完了」と判定している**

書類の充足を完了基準にしている。設計の完了基準は「書類が埋まったか」ではなく「設計外の判断が残っていないか」。
全項目を埋めても TBD のように「決めきれていない判断」が残っていれば設計は未完。

→ **問い:** 「ok の根拠は『書類が埋まった』か『設計外の判断が残っていない』か？」

### 2-3. 完成後の姿を捉えるoutcome section

`templates/outcome-sections/catalog.md`を先頭から末尾まで完全に読み、今回変わる対象に必要なsectionを一つ以上選ぶ。選んだ各fileも完全に読み、`design.md`の「完成後の姿」へ差し込む。

- 各sectionは単なる記入formatではない。「なぜ必要か」「NG」「具体的な記述例」「MUST」「判断基準」に反しない具体性で書く。
- 該当しないsectionを「なし」で機械的に埋めない。選ばなかった観点の判断が実装者へ残る場合は、そのsectionを追加する。
- 複数sectionを使っても完成後の姿はtask-design全体で一つであり、tasklist・roadmapに載せて実行する変更ごとの小さな設計書に分けない。
- 調査、比較、技術検証が主成果の場合だけ`research-findings.md`を選ぶ。別outcomeを設計する途中で得た事実は、該当outcome sectionへ根拠として書き戻す。
- docsを本質的に新設・更新する場合は`documentation.md`を使い、物理fileの仕様だけなら`file-deliverables.md`、skill等のprocess contractなら`workflow.md`も組み合わせる。
- `documentation.md`を選んだ場合、emit前ゲートとして`document-review`skillが当てる観点（内容の濃さ・記法・命名）を設計時から見込む。当て方の中身は`document-review`側の標準fileが正本であり、ここへ写さない。対象はdocsとskill本体に限り、`.design-records/`の作業記録には当てない。

### 2-4. 自己チェック

「この deliverable を実装するとき、設計外の判断をしなければならない箇所はないか」→ YES が残るなら設計は未完。

---

## 3. 設計を進めるうえでの思想

### 3-1. WHY→WHAT→HOW の順序

**思想:**

WHY（なぜ作るか）→ WHAT（何を作るか）→ HOW（どう作るか）は、**合意の順序**である。記述の順序ではない。WHAT を間に挟むのは「目的に対するスコープ」を独立した合意点にするためである。

ただし、すべての変更で WHY の合意が要るわけではない。要るのは、**上位が下位を規定する場合**である。

「`path/to/dir/hoge.ts` のこの文言をこう変えて」という依頼に WHY は書かれていない。類推もできない。古いのか、typo なのか、表現を統一したいのか、依頼文からは判別できない。それでも問題が起きないのは、類推する必要がないからである。書き換える内容は WHY が何であれ変わらない。上位は下位を規定していない。

規定する場合は違う。WHY が変われば何を作るかが変わり、何を作るかが変われば構成が変わる。裏を返せば、WHY が合意されていれば HOW はそこから導かれる。だからこそ、WHY の合意なしに下位を書くと、WHY が動いた時点で下位が崩れる。崩れるのは記述だけでなく、下位を導いた基準そのものである。

判定は二段で行う。

1. いま書こうとしている部分は、上位が変わったら変わるか。**上位を別の答えに置き換えてみて、下位が変わるかを見る。** 変わらないなら上位は要らない。そのまま書いてよい
2. 変わるなら、その上位が共有されているかを確認する。相手の言葉を引用できないなら、書かずに `TBD:` として残す

どのレイヤが依頼に書かれているかで判定しない。HOW が指示されている依頼も、WHAT だけの依頼もある。書かれているかではなく、いま書こうとしているものが上位によって変わるかを見る。

**違反シグナル:**
- 上位を別の答えに置き換えると下位が変わるにもかかわらず、その上位について相手の言葉を引用できない。根拠が自分の書いた文しかない
- 上位の根拠に挙げた相手の言葉が、上位そのものではなく、自分が言い直した依頼の語や、上位を前提に立てた問いへの答えである
- 上位が下位を規定するかを問わないまま、記述の順序だけで進めている
- TL;DR が「何を作るか」だけで「なぜ作るか」が書かれていない
- 「とりあえず動くもの」を出すために、規定する側の WHY を後回しにしている
- 機能要件の議論をスキップして実装方針の提案を出している

**帰結:**

WHY が書かれないまま実装が進むと、レビューで「そもそもこれ必要?」となって全やり直しになる。スコープの議論が後出しになり「これも必要だった」が積み増される。

WHY が書かれているが合意されていない場合は、別の形で現れる。書いてあるためレビューは通り、下位セクションがその上に積まれる。後で WHY が棄却されると、下位の設計基準が反転する。たとえば推論した WHY の上では網羅的な一覧を作る設計になるはずだったものが、確定した WHY の上では網羅を目的から外す必要が出る。書き直すのは下位の記述だけでなく、下位を導いた基準そのものになる。手戻りコストは初期に WHY を詰めるコストの数倍である。

**問い:**
- 「上位を別の答えに置き換えたら、いま書こうとしているものは変わるか?」
- 「変わるなら、その上位について相手の言葉を引用できるか?」
- 「TL;DR を読んで、なぜこれを作るのかが分かるか?」

---

### 3-2. イテレーティブに進める / TBDで全体を先に見せる

**思想:**

設計は1回で書き上がらない。初稿は TBD（未決事項）を含んでよい。
全セクションを一気に埋めると、各論を詰めずに総論で穴埋めし「設計した」と錯覚する。
正しい進め方は「TBD 込みで全体を見せる → 上位の論点を1つ問う → 合意したら埋める → 埋めた結果から次の論点が生まれる → 繰り返し」。

TBD を能動的に使うと:
- 個別の問いをすべて解決する前に「構造への合意」が取れる
- 全体を見てから「この TBD は答えなくていい」と気づける（問い自体が消える）
- 上位の合意なしに並列で問うと、上位が変わったとき下位の答えがやり直しになるのを防げる

**違反シグナル:**
- 全セクションを TBD なしで一気に埋めて「レビューお願いします」と出している
- TBD を「決まっていないことの表明」として受動的に使っている（埋めるための問いを立てない）
- 上位の論点が未決のまま下位の問いを並列に投げている
- 「全部決まってから出そう」と思って書き溜めている

**帰結:**

総論だけ並べた「設計した感」のドキュメントが完成する。各論が詰まっていないため、実装中に判断が出る。
あるいは上位の合意が後から覆って、書いた下位の答えが全部やり直しになる。

**問い:**
- 「いま埋めようとしている TBD は、上位の合意の上に乗っているか?」
- 「全体構造を先に見せて『この TBD は不要』と気づけたか?」
- 「TBD をなくすために、いま自分が問うべき1つの論点はどれか?」

---

### 3-3. 合意を土台に積み上げる

**思想:**

設計は合意の上に合意を積み上げる行為。下位の合意は上位の合意を前提とするため、上位が動けば下位は崩れる。だから「合意したことは確定として固める」「合意していないことは未決として扱う」を厳密に区別する。

合意には粒度がある:
- 総論（方向性）の合意 ≠ 設計合意。「方向性は合っている」では実装中に判断が残る
- 各論（具体的な詳細）まで揃って初めて合意とみなす
- 「ok」は確定版への合意。途中のフィードバック応答とは区別する

合意の積み上げ順序はロジックツリーの上位から再帰的に。最も多くの下位問いを規定する問いを先に解決する。回答を得るたびに「依存関係の構造が変わった」と認識し、次の最上位を選び直す。

**違反シグナル:**
- 「方向性に ok」を「設計合意」と読み替えてテンプレート・実装まで進めている
- 上位未合意のまま下位の選択肢を一度に並べている
- 途中フィードバック中の発言を「合意」と扱って次に進んでいる
- 各論を詰めずに「だいたい合意取れた」で実装を始めている

**帰結:**

合意の前提が崩れて、書いた内容が無駄になる。
あるいは「合意したつもり」のまま実装し、レビューで「これは合意していない」と差し戻される。
何度かやり直しが起きると、設計プロセス自体が信頼を失う。

**問い:**
- 「この『ok』は何に対する ok か? 方向性か、各論まで含む確定か?」
- 「いま並列に問おうとしている下位は、共通の上位が合意済みか?」
- 「実装の前提にしている合意のうち、各論が未決のものはないか?」

---

### 3-4. 不確実性のためならコードを書く

**思想:**

設計は「考える」フェーズだが、考えるだけで潰せない不確実性は実在する。
外部 API の挙動、認証の実際のレスポンス、環境依存の動作 — これらは議論や既存コードを読んでも確定しない。
そういう TBD は技術検証実装（最小限の動作確認用コード）を書いて潰す。

TBD 解消の3手段:
1. **議論** — ユーザーの判断・方針で決まるもの（ドメイン設計・規約選択）
2. **調査** — 既存コードや外部ドキュメントを読めば分かるもの
3. **技術検証実装** — 動かさないと分からないもの（API 疎通・外部サービス設定・環境依存挙動）

技術検証実装の目的は本実装ではない。動作確認だけして、得られた事実を design に書き戻して TBD を潰す。
書いたコードは捨ててよい。残るのは事実だけ。

技術検証実装と、段階を分けて設計する場合の基盤（3-5）の境界はここにある。捨てられる成果物は土台にならず、土台になる成果物は捨てられない。次の段階が乗る土台として残すべき実行は、技術検証実装ではなく3-5の基盤phaseで扱う。

**違反シグナル:**
- 「設計フェーズだから実装しない」と思い、実行しないと分からない TBD を未解消のまま実装フェーズに送っている
- 外部 API の仕様を「ドキュメントに書いてあるはず」と推測で埋めている
- 技術検証実装を書く前に「これは設計？実装？」で迷って動けなくなっている
- 技術検証のはずが本実装になり、設計に戻らずそのまま走り続けている
- 読むだけで安く走らせられる確かめ（IaCのplan、APIの読み取り、DBのqueryの実行計画（EXPLAIN）等）があるのに、その結果を机上で決める。例えば、既にあるnetworkを取り込んでIPv6のCIDRを足し、subnetのCIDRをそこから計算で引く変更を、applyは一回で通ると決めて合意した。実行のplanで、取り込んだnetworkのCIDRがplanの時点では決まらず、一回では通らないと分かり、designとtasklistを直した。planは読むだけで、designの段階で走らせられた。別の例として、閲覧のqueryのindexを「既にあるindexで足りる見込み」と書き、EXPLAINを実装の段へ回した。利用者に「今投げられてるクエリでexplainかけて」と正され、設計のうちに今のqueryと新しいqueryの下書きへEXPLAINを当て、indexを足さない結論と見直す条件を書いた

**帰結:**

実装中に「思っていたのと違った」が起きる。外部 API のレスポンスが想定と違う、認証フローが追加で必要、環境変数が足りない — どれも設計時に技術検証で1度動かしておけば 5分で潰せたもの。
未解消の TBD を実装フェーズに送ると、実装が止まり、ユーザーが介入する羽目になる。

**問い:**
- 「この TBD は議論・調査で解消できるか? できなければ技術検証実装で動かす」
- 「外部依存（API・認証・環境）の挙動を、推測で埋めていないか?」
- 「いま書こうとしているコードは技術検証実装（事実取得用）か、本実装か?」
- 「この判断の結果を、読むだけで安く走らせられる確かめで、合意の前に見られないか?」

---

### 3-5. 実行して初めて確定することは、段階を分けて設計する

**思想:**

設計を尽くしたと言える単位は作業全体ではなく、実行可能な一段階である。技術検証実装は既に「書いたコードは捨ててよい。残るのは事実だけ」と定義している（3-4）が、捨てられない実行によってしか得られない事実はこの定義から外れる。基盤は作れば残り、次の段階が乗る土台になる。

段階を分けるのは、次の三条件をすべて満たすときである。

1. 実行して初めて確定する不確実性がある
2. その答えが、後続の設計判断の入力になる
3. 確定させるために作るものを捨てず、次の段階の土台として残す

三つ目が No なら技術検証実装で潰す（3-4）。捨てられる成果物は土台にならず、土台になる成果物は捨てられない。この区別が二つの手段を分ける。一つ目が No なら段階を分けない。既存の型が確立している作業ではこの条件がほとんど満たされず、現行どおり一度の design で完結する。

段階を分けた場合も、各段階の内側では既存の完了条件（未解消の設計判断がゼロ、分類保留がゼロ）を緩めない。「実装中に新しい判断が生まれない」という保証は各段階の内側で維持する。

不確実性をその段階の scope へ含めるかは、次の二問で判定する。

1. その論点の答えは、実行して初めて確定するか。外部 service の挙動や runtime の制約だけでなく、書いてみて初めて分かる構造の摩擦も含む
2. その論点の答えは、作るものそのものを変えるか

一つ目が Yes で二つ目が No なら、その段階の scope へ含めない。基盤を立て、実測を得てから次の段階で設計する。両方が Yes なら前に決める。作るものが変わる論点を後回しにすると、その基盤そのものが不要になりうるためである。ただし実行しなければ確定しないため、技術検証実装で潰す。

この単位を採る代償として、途中の `design.md` は最終形を示さない。代償を受け入れる条件として、`design.md` にその design がどこまでを対象としているかを明示する。明示が無ければ読み手は完成形と誤読する。

**違反シグナル:**
- 実行しなければ確定しない論点を、机上の議論だけで決めさせようとしている
- 段階を分ける三条件を満たさないのに、段階を分けている
- 段階を分けたのに、各段階の TBD や分類保留の完了条件を緩めている
- 確かめるために作るものを本番でもそのまま使えることを理由に、作るものを変えうる不確実性の確かめを、同じdesignのtasklist（実行の最初の段等）へ回す。段階を分けるのは段階ごとにdesignを分けることで、同じdesignのtasklistへ不確実性を持ち込むことではない。例えば、hostingのSSRから署名つきでAPIを呼べるかの確かめを、「確かめに作る物は本番でもそのまま使い、使い捨てで作ると二度作る」という効率を理由に、実装の最初の段へ回す案を推した。利用者に「tasklistは不確実性がなくただ作るだけで良いところまで練ってから遂行するもの」と正され、設計のうちに使い捨てで確かめた
- 二問目の「作るもの」を仕組み（table、API の口、workflow 等）に狭め、作業の核の成果物（外の AI へ渡す依頼文等）を外す。外した成果物は「作るものを変えない」と判定され、その作り込みが段階の scope から外れる。さらに、それを別の作業へ回す根拠に使う。3-5 は同じ作業の中で段階を分ける決まりであり、別の作業へ回す根拠にならない。作業の範囲は [`work_scope.md`](../../../docs/development_standards/development_flow/work_scope.md) の「目的は、本番で運用できる形までを含む」が決める
- `design.md` の対象範囲を明示せず、途中の design を最終形のように見せている

**帰結:**

実行して初めて確定する論点を机上の議論で決めさせ続けると、重箱の隅の議論に時間を消費し、基盤が立って初めて重要になる論点への着手が遅れる。逆に段階を無意味に増やすと、設計が細切れになり段階ごとの合意コストが積み上がる。

**問い:**
- 「この論点の答えは、実行して初めて確定するか?」
- 「その答えは、作るものそのものを変えるか?」
- 「いまの `design.md` は、どこまでを対象にしていると明示されているか?」

---

### 3-6. 設計は対話であり転記ではない

**思想:**

設計は AI が単独で書ける成果物ではない。ユーザーが持つドメイン知識・プロジェクト規約・プロダクト哲学が前提として必要で、それは対話でしか引き出せない。

転記には3種類ある:
- 既存ドキュメント（過去の設計の記録の内容や類似例）をそのまま貼る
- ユーザーの発言を脊髄反射で文書に落とす
- 推測で埋めてユーザーの承認を待つ

どれも「考える」工程を省略しているため、AI 側に積み上げが起きない。
設計は「AI が咀嚼してから提案する」「ユーザーが咀嚼してから返す」を交互に積み上げる行為。

**違反シグナル:**
- 「ユーザーが言ったから変更する」で動いている（自分の考えなしに変更）
- 「どうお考えですか?」と先に問い、自分の見解を後出しにしている
- 既存の設計の記録の文章をそのまま貼って提案にしている
- 推測で埋めた成果物を「レビューお願いします」と承認待ちにしている
- ユーザーが指摘した瞬間にスキル・テンプレートを修正し始めている（合意なしに型を変える）

**帰結:**

ユーザー側に思考負担が乗り、AI が「壁打ち相手」ではなく「承認依頼マシン」になる。
転記された成果物は文脈が浅く、実装中に「これ、なぜこう書いたんだっけ?」が起きる。
合意なしに型を変えると、ズレたまま固まり、後の作業全部に効く。

**問い:**
- 「いまユーザーに問おうとしていることを、自分で先に考えたか?」
- 「この提案は転記か? 自分で咀嚼した結果か?」
- 「ユーザーの発言を、合意プロセスを経ずに即反映していないか?」

---

## 4. 成果物テンプレート

配置先は section 5 PrepareStep 2 で確定する `working_dir` 配下。

task-designの成果物は、一つのdesign、必要時のdiscussion記録、条件に合致する場合だけの排他的なexecution planから成る:

- **design.md** — 合意済みの設計内容を集約する場所。テンプレート: このskill directoryの`templates/design.md`
- **task-design-discussion.md** — 議論の変遷を記録する場所。discussion processとentry形式の正本はpluginの`facilitate-discussion` skill
  - 同じ設計の記録の中で、実行の段取りの議論が `discussion.md` を使うため、task-design 起源の議論記録は `task-design-discussion.md` にして区別する
- **tasklist.md | roadmap.md** — tasklist・roadmapに載せて実行する変更が一件以上ある場合だけ、合意済みdesignを実行可能にする排他的なplan。leafは`tasklist.md`、compositeは`roadmap.md`を作り、同じ`working_dir`に両方を正本として置かない

execution planを作る場合、その設計はtask-designの一部である。詳細規則は長さのために本体から分割した`tasklist-design.md`または`roadmap-design.md`を、対応するplan phaseへ入る直前に先頭から末尾まで完全に読む。

### design.md の使い方

「議論の入力」ではなく「議論の結果」を記録する場所（3-6 思想に対応）。

更新タイミング:
- 一つの論点でdecisionが確定するたびに、その場で書き戻す。複数論点の完了まで保留しない
- 未決事項は TBD として残し、何が未決かを明記する
- 未決の提案を`design.md`へ書かない。`facilitate-discussion`が完全な現在案をdiscussion fileへ保存し、chatで合意した後、task-designが確定したdecisionだけを書き戻す

構造の詳細はテンプレートファイル参照。

### task-design-discussion.md の使い方

task-designは、working directory、議論を開始する判断、設計固有contextの受渡し、決定後の`design.md`反映、設計完了判定を所有する。discussion fileの解決、対象論点の選択、提案、iteration、feedback routing、合意、採番、親子関係、履歴保持は`facilitate-discussion`へ委ねる。discussion内部processをtask-design側で再定義しない。

議論開始後はtask-design agent自身が次を渡して`facilitate-discussion`を明示適用する。議論だけを別child agentへ再委譲しない。

```text
discussion_directory=<working_dir>
discussion_file_name=task-design-discussion.md
```

#### `facilitate-discussion`へ渡す設計context

directoryとfile名に加え、そのdiscussionで判断に必要な次の情報を自然言語contextとして渡す。

- 設計目的と完了条件
- 現在の`design.md`と関連する合意済み設計
- 解消したい設計上の不確実性と、その結論によって変わる設計範囲
- 該当するWHY・WHAT・HOWと、完成後の姿を捉える観点
- 調査・技術検証実装で確定した事実
- 現在の対象成果物変更のrouting stateと、未決decisionへの依存関係
- 「提案を書く前に読む物」として、[`comparison_with_existing.md`](../../../docs/development_standards/development_flow/comparison_with_existing.md)（pluginのrootからのpath `docs/development_standards/development_flow/comparison_with_existing.md`）。案が新しい物を作る・既にある物の使い方を変える時に、カタログに沿って既にある同じ種類の物を読んで比べるためである。種類ごとのpathは、repository contextの`## task-design`の「新しい物と比べる、既にある物の path」にある
- 「提案を示す前に当てる物」として、[`proposal_self_review.md`](../../../docs/development_standards/development_flow/proposal_self_review.md)（pluginのrootからのpath `docs/development_standards/development_flow/proposal_self_review.md`）。答えを待つ提案を示す前に、案がすることの種類ごとの問いを、書き手が自分の提案に当てるためである。議論の記録の`check`が、状態が応答待ちの論点がある時に、このfileの全文を出す
- 子roadmap phaseの場合は、`design.md`の「上位roadmap制約」（親designのMUST、親phaseの目的・scope・scope外・DoD、親へ戻る条件）。提案がこれと食い違う時は、提案の中で食い違いを示し、親の文書を直すか提案を変えるかを利用者に問う

- やってしまいがちな失敗: 上位roadmap制約を`design.md`の冒頭に記録しただけで、論点を渡す時の材料に入れない。例えば、子phaseで計算の基盤を変える提案に利用者が合意した後で、親designに、その基盤を計算に使わないというMUSTがあったと気づき、親の文書を直す論点を立て直した
- 判断の問い: 「この提案は、上位roadmap制約のどの文とも食い違わないか」

task-designは`topic_id`、提案番号、iteration番号、`親論点`、entry formatを指定しない。これらはdiscussion fileの状態から`facilitate-discussion`が管理する。設計固有の判断材料を渡すことと、discussion内部の提案・論点構造をcallerが組み立てることを混同しない。

#### discussionを開始する時と返却後

discussionは既定で開始する。適用中の提案作成、論点選択、iteration、feedback routing、合意は`facilitate-discussion`へ委ねる。

開始しないのは次のどちらかに当たる場合だけである。それ以外は判断せず開始する。

- `design.md`に未解消のTBDが一つも残らず、新たな論点も生じていない。
- 残る不確実性が、ユーザーへ問わずに確定する。Step 3の`調査`または`技術検証実装`だけで事実が決まる。

往復回数の予測、assistantが既に結論を持っているか、論点が選択肢へ畳めるかは、開始しない理由にならない。「これは議論ではなく確認だ」「もう答えが決まっているので1往復で済む」という分類も理由にならない。調査で得た事実だけでは設計が決まらないと分かった時点で開始する。

assistantが結論を持っている論点ほどdiscussionを外しやすい。しかしそこでは、採らなかった案と採らなかった理由がassistantの中にしか存在しない。記録を省くと、次に同じ判断へ来た者がゼロから同じ検討をやり直す。結論を持っているほど記録価値は高い。

`facilitate-discussion`は一つの論点でdecisionを確定するたびにtask-designへ返す。task-designはそのdecisionと具体的なhandoffが返った直後に`design.md`へ反映し、次の論点を扱う前に設計全体の不確実性と完了条件を再評価する。複数論点のdecisionを溜めて最後に一括反映しない。まとめて示した論点の返事で複数の論点が合意された時も、`facilitate-discussion`は一論点ずつ返し、task-designは一つずつ反映して再評価する。

前のcommitの後に記録を変えた論点が30に達したら、決定の反映と再評価を終えた切れ目で、`plan-commits`でcommitの計画を立てて示し、commitを促す。commitは、利用者のokを受けてから行う。commitする条件と記録の分け方は、設計を終えた時のcommit（[`wrap-up.md`の「planを実行する前に、設計をcommitする」](wrap-up.md#planを実行する前に設計をcommitする)）と同じである。commitされない記録が溜まると、commitを意味の単位に分けにくくなり、記録が手元にしか無い時間も長くなる。例えば、論点が120まで増え、前のcommitの後に60を超える論点の記録が溜まった作業では、利用者がcommitの計画を頼み、六つのcommitに分けた。

---

## 5. 進め方（フロー）

設計を進める手順。思想（section 3）と分離した「動作」レイヤ。

このSKILL.mdが読むと定めたfile（雛形、catalog、選んだsectionのfile、長さのために分けた手順のfile等）のどれかが読めない時は、そのfileを使う工程へ進まずに止まる。
読めないfile、読めない理由（権限が無い、fileが無い等）、読むのに要るもの（付与する権限等）を利用者へ伝える。
そのfileの中身を、記憶や自分で考えた構成で代わりに埋めない。読めるようになったら、そのfileを読んでから工程を始める。

### PrepareStep 1. トリガー判定

変更または設計タスクが来たら、このスキルの起動条件に該当するか確認する（section 7 参照）。
- 該当 → PrepareStep 2 へ
- 軽度の修正で起動条件外 → スキルなしで進める

### PrepareStep 2. 配置先確定

設計成果物（design.md / spike/ / task-design-discussion.md / 条件付きのtasklist.md | roadmap.md）を置くディレクトリを確定する。

入力契約:

- `working_dir`: 省略可能。既にある作業を再開する時だけ、その設計の記録のdirectoryの絶対pathを渡す
- `branch_from_basename`: 省略可能なboolean。defaultは`false`。新しい作業で`true`なら、`prepare-design-record`へそのまま渡し、basenameと同名のbranchを作らせる
- 子roadmap phaseからの任意入力: `parent_roadmap_path`、`parent_phase_id`、`parent_design_path`、`dependency_results`。一つでも渡された場合は4項目を一組として必須にする。子phaseは新しい作業として扱う

| 入力 | 解決する`working_dir` |
| --- | --- |
| `working_dir`なし（新しい作業） | `prepare-design-record`が用意した`.design-records/YYYY/YYYYMM/YYYYMMDD-slug/` |
| `working_dir`あり（再開） | 渡された`working_dir`自体を直接利用 |

新しい作業の手順:

1. pluginの`prepare-design-record` skillを明示適用し、作業内容、実行時のローカル日付、渡された`branch_from_basename`を渡す。
2. 返った絶対パスを`working_dir`とする。`prepare-design-record`が停止した場合（同名pathがある、branchを作れない、基点がremoteより古い、remoteから取得できない、`.steering/`を移すことが承認されない、または移す手順が止まった等）は、その理由を利用者へ返し、推測で別の置き場所を作らない。返った結果に、基点がremoteと揃っているかを確かめられなかった旨が添えられていれば、利用者へ伝える。
3. task-design自身は`name-work-directory`を適用せず、`.design-records/`の外にディレクトリを作らない。

再開の手順:

1. `working_dir`を絶対パスへ解決し、そのpath自体を`working_dir`とする。
2. `prepare-design-record`を呼ばず、ディレクトリも作成しない。pathが存在しなければ、既存ディレクトリの指定をユーザーへ求める。

#### 既存designのhandoff gate

`working_dir`を確定した直後、task-designは`design.md`または`task-design-discussion.md`の存在だけを確認する。
議論の存在判定は`facilitate-discussion/resolve-discussion.md`のbasename解決を使い、
同名directoryの索引も既存記録に含める。
共存・索引欠落・取得不能は停止し、本文・hash・snapshotは独立再構成前に取得しない。
この時点ではcanonical成果物の本文を読まない。

- `design.md`と、解決済みの単一または分割`task-design-discussion.md`がどちらも存在しない: 新規designとして通常flowへ進む。
- canonical成果物が存在し、callerまたはhostが同じtask-design実行の継続だと確認できる: ownershipは連続しているため、catch-upを再起動せず既存workflowを続ける。
- canonical成果物が存在し、別のtask-design実行が引き継ぐ、またはownershipの連続性を確認できない: catch-upを必須にする。

catch-up branchでは、[`work-handoff-contracts.md`](work-handoff-contracts.md)をworkflowの正本として読む。
共有referenceが指定するbounded extractionには`task-design/scripts/extract-handoff-input.mjs`を使い、canonical file全体を入力にしない。

独立再構成へ渡す入力は次に限定する。

- 現在適用中の`task-design`
- 常時適用する`think-through`
- このtaskへ適用される標準
- `maintenance-plugin-context`が返したrepository固有指示
- bounded extractionが返した元の依頼内容と任意の上位roadmap制約
- 対象working directoryを除外した通常の設計前調査で得た外部事実

task-designが判定するのは、現在の実行が既存ownerと同一かどうかだけである。
attemptの採番、読取境界、停止・再開、completion validationは共有referenceへ委ね、task-design内へ別基準を作らない。

- 同じtask-design実行の未完了catch-upは、共有referenceが選んだ同じattemptを続ける。
- 別のtask-design実行は、既存attempt本文を独立再構成前に読まず、共有referenceが選んだ次の連番を使う。

共有referenceの正本読取条件を満たした後だけ、task-designはcanonical designとdiscussionを読む。
`正本へ疑義あり`または現在のdesignへ影響する新規TBDが見つかった場合は、task-designが`facilitate-discussion`へroutingする。
疑義または新規TBDが解消されるまで、既存topicへ復帰しない。

current-state coverage、差分分類、canonical file digestの再確認、safe cleanupの判定は共有referenceだけが所有する。
canonical file digestが変化した場合の戻り先も共有referenceに従う。
safe cleanupが停止した場合、task-designはcanonical成果物を変更せずcatch-upを未完了のまま返す。
task-designはこれらの完了基準をconsumer側へ複製しない。

共有referenceのcompletion gateとsafe cleanupが完了した場合だけ、catch-upを完了とする。
task-designは確認済みのexactなactive topicと次の一問から既存workflowを再開する。

確定後、task-designは`working_dir`の絶対パスを呼び出し側へ返す。新規designの`<working_dir>/design.md`はStep 1で作成し、`<working_dir>/spike/`はStep 3で技術検証実装が必要になった時だけ作成する。discussion fileの作成・継続利用は、§4の設定を受けた`facilitate-discussion`が行う。execution planはdesign合意後、かつ対象が一件以上ある場合だけ作成する。

子roadmap phaseの入力を受けた場合、task-designは`parent_roadmap_path`の対応phaseを読み、`parent_phase_id`が一意に存在し、渡された親designとdependency resultsが対応することを確認する。Step 1の時点で、親roadmap path、親phase identity、親phaseの目的・scope・scope外・DoD・依存確定結果を`design.md`の「上位roadmap制約」へ記録する。これは参考情報ではなく子designの上位制約であり、子scopeは親phase scopeよりstrictly narrowerでなければならない。成果物種別にかかわらず省略しない。

### PrepareStep 3. 設計前調査

新しい作業では、設計前調査を始める前に、pluginの`initialize-repository-for-plugin` skillを明示適用し、利用先repositoryがpluginを使うために置いておく物（rootの`AGENTS.md`）を確かめさせる。置く・置き換えるかは同skillが利用者へ問う。断られても設計前調査へ進む。既にある作業を再開する時は呼ばない。

`plugins/tumeda-dev/docs/development_standards/`配下をすべて読む。「今回は命名判断を含むか」「entity設計に該当するか」を自分で判定しない。判定を挟むと、判定を誤った経路だけが標準に触れないまま進み、その経路では判定を誤った自覚が残らない。参照を無条件にすれば、判定の誤りが参照の欠落へ伝播しない。

`working_dir`を確定した後、初稿を書く前に、`maintenance-plugin-context`へconsumer=`task-design`、必要理由、必要fact、確認元候補を渡す。返された文書・command・環境だけを使い、固定pathやrepository構造を推測しない。

1. 許可されたプロジェクト指示、architecture・開発規約、test方針を読む。
2. 類似実装を検索し、少なくとも次を確認する。
   - 類似機能
   - 命名
   - 例外処理
   - test pattern
   - layer・責務境界
   - 同じ主題を過去に決めた作業の決定と理由。骨格を書く前に、前の決定を引くscript（`facilitate-discussion/scripts/search-past-decisions.mjs`）を依頼の題で走らせ、上位10件の決定を読む（scriptの形は`facilitate-discussion/round-trip.md`の「根拠にする前例を探す」の3と同じ）。骨格が前の決定に倣う時は、その決定を`design.md`の「前提と根拠」の根拠に名指す。過去の決定を知らないまま骨格を書くと、利用者は同じ議論をもう一度することになる
3. 変更対象fileを説明している既存docsを、file種別を問わず先に探す。見つかった場合は、変更後に不正確になる記述がないかを確認し、不正確になる記述を`design.md`の変更対象へ含める。docsに答えがない場合だけ既存の関連実装へ進む。たとえばGraphQL mutationまたはCommandの変更・追加では、関連moduleのREADMEを先に読み、orchestration patternを把握する。確認する観点は「どのdomain aggregateが、どのlayerで、どのように組み合わされているか」である。
4. codeを読んで初めて分かった永続性とレバレッジの高い知識は、次回codeを読まずに済むよう、contextが熱いうちに`doc-enricher`へ即座に渡す。codeを読むたびにcontextを消費するため、既存READMEまたは既存docsへessenceがあれば次回の調査を省ける。`doc-enricher`の提案とユーザーの承認・拒否判断までをその場で完了し、別taskへ先送りしない。書込みは承認された場合だけ行う。
5. UI挙動・表示を変える場合は、pluginの`visual-inspector`をchildとして使い、現状の画面を実測する。codeからの推測を画面事実としてdesignへ書かない。確認例は、headerが固定されているか、scroll時の挙動、layout崩れである。Playwright toolを直接呼ばず、必ずpluginの`visual-inspector` skillを使う。
6. 多くの対象に一つの書き方・手順を当てる作業（既にあるものの書き起こし、一括の移行、全件の置き換え等）では、書き方を論点にする前に、対象の全体を種類ごとに洗い出し、種類ごとの性質を確かめる。性質は、書き方の案に当てた時に結果を変えるもの（読み取りの手段、生成される形、既定のものの扱い、秘密を含む値、外部の仕様の制約等）である。書き方の論点の案は、洗い出した全種類に当て、決まらない種類が残らないことを確かめてから示す。決まらない種類が出たら、その時点で論点を立てる。洗い出しを、tasklistの実行へ回さない。
   - 動かして初めて分かる性質（例: 既にあるものから設定を生成した時に、値を読めるか）は、種類ごとに一件の技術検証実装（3-4）で確かめる。それでも実行の中で見つかったものは、実装後のfeedback（[`implementation-feedback.md`](../tasklist-executor/implementation-feedback.md)）として扱う
   - やってしまいがちな失敗: 数件の見本の技術検証で書き方を合意し、全件の洗い出しを実行の段に置く。例えば、cloudのaccountにある数百件の既にあるresourceを一つの書き方で書き起こす設計で、書き方を数件の見本で合意した後に全件を洗い出し、別のregionのresourceをどう書くか、親のresourceに付く設定をどう書くか等、書き方と同じ時期に問えた論点が六つ出た。利用者は、もう決まったと思った後に同じ領域の問いを受け続け、「そこそこ初めの方の質問事項だろ」と指摘した
   - 判断の問い: 「この書き方を当てる対象の種類を、全部名指せるか。名指した全種類に案を当てたか」

調査で得た事実と、そこから導く設計判断を分離する。事実だけでdesignが決まらない場合はStep 3のdiscussionへ進み、調査結果を未合意案として`design.md`へ固定しない。

### Step 1. 初稿（TBD 込み）を作る

Codexで設計の進め方が自明でない場合は、初稿や骨格を具体化する前に[codex-design-process.md](codex-design-process.md)を読む。
全体と現在の層・まとまりの進め方を合意し、その手順で局所確認しながらこの設計loopへ戻る。進め方が明確なら追加の議論を作らない。

`templates/design.md`と`templates/outcome-sections/catalog.md`を完全に読む。catalogから今回変わる対象に必要なoutcome sectionを一つ以上選び、選んだfileも完全に読んで、task-design全体で一つの完成後の姿としてdesign.mdを初稿する。

- 合意済みの上位から一意に導ける部分だけ書く。思いついているだけの下位は、案ではなく `TBD:` として残す
- 未合意の部分は `TBD: （何が未合意か）` の形で残す
- 解消が必要な設計上の不確実性をTBDとして識別する。ユーザーへ問わなければ確定しないTBDは、識別した時点で`facilitate-discussion`へ渡し、論点として立ててもらう。設計の途中で新しく識別した時も同じである。論点の採番・親子関係・依存先・重さ・提案は、task-designで組み立てず`facilitate-discussion`に委ねる

- やってしまいがちな失敗: pluginのfileを読む権限がまだ無く、雛形とcatalogを読めなかったのに、自分で考えた見出しで`design.md`を組む。読めるようになった後も読み直さない
- それをやると何が起きるか: catalogの観点（選ぶsectionと、そのsectionが問うこと）が抜ける。例えば、`documentation.md`の「内容を最新に保つ方法」が問う、文書を誰がいつ直すかが論点にならないまま設計が進み、後で雛形とcatalogを読んで組み直す
- 判断の問い: 「いま書いている見出しと観点は、読んだ雛形とsectionのfileから来たか」

この時点ではまだユーザーに「レビューお願いします」を出さない。

成果物本文ではdomain固有名詞を曖昧な略称にせず、公開class・model・operationは完全な名前で記録する。`requirements.md`や`investigation.md`を使う場合も同じ`working_dir`へ置き、別の正本を作らない。

#### investigation.mdのlifecycle

調査結果によってdesign方針が変わり得る場合だけ`investigation.md`を作る。単なるreading logや既に方針が決まった調査には作らない。

1. 調査目的、未確定の判断、確認方法、終了条件をユーザーと合意する。
2. 確認した事実、実測結果、設計への影響を区別して記録する。
3. 結果から方針を確定し、合意したdecisionを`design.md`へ反映する。
4. `investigation.md`をexecution planやdesignの代替正本にしない。

#### requirements.mdの切り出し

Requirementsが長く、独立fileにするとreview可能性が上がる場合だけ`requirements.md`へ切り出す。短いRequirementsは`design.md`に残す。切り出す場合は同じ`working_dir`へ保存し、`design.md`側を明示linkへ置き換え、同じRequirementsを二重管理しない。

### Step 2. 全体構造を見せて合意を取る

`skill-update-review`の対象判定に該当する汎用skillの新設・更新を含む時は、構造案を採用する前に`skill-update-review`を明示適用する。
対象入口、目的、構造案、既存更新なら現行の`SKILL.md`と内部指示、元作業と返却先を渡す。
結果は既存の設計議論または検証記録へ保存する。
切り出しの候補が返ったら、候補ごとに今の作業で切り出すかを[`work_scope.md`](../../../docs/development_standards/development_flow/work_scope.md)で判定し、その判定を推奨としてdiscussionで合意する。

構造を一度の構造案ではなく、論点ごとの決定で固める時は、汎用skillの内部指示を増やす・移す・分ける決定を合意する前に`skill-update-review`を適用する。共有の文書を持ち主のskillの中へ移すだけの変更も、そのskillの内部指示と参照・読取条件を変えるため対象に入る。

- やってしまいがちな失敗: 置き場と名前を論点ごとに決め終えてから、構造案の採用前の適用を思い出す。どの論点も「構造案の提示」に見えないため、適用する時点を通り過ぎる。決めた後のreviewは、候補が出ても合意済みの決定を戻す形になる
- 判断の問い: 「この論点の決定は、汎用skillの内部指示を増やす・移す・分けるか」

TBD 込みの初稿をユーザーに提示し、**構造への合意**を取る。
- 「全 TBD を埋めてください」は出さない
- 「この骨格でいいか」のみ問う
- 骨格と一緒に、この骨格が立つ前提（別の答えに置き換えると、骨格の多くが変わるもの）を一覧にし、前提ごとに根拠を並べる。根拠は、前提そのものを述べた利用者の原文か、規範・既存の文書のpathである。一覧は`design.md`の「前提と根拠」に書く
- 根拠が、利用者の依頼の語を自分で言い直したもの（例: 「大量投入できる形」を「一覧をまとめて渡す」と読む）や、前提の上に立てた問いへの答えだけなら、その前提は合意されていない。骨格への合意とは別に、前提そのものを問う
  - やってしまいがちな失敗: 依頼の語を自分の言葉で具体的な仕組みに言い直し、言い直した前提の上に骨格を組む。例えば、「大量投入できる形を作る」という依頼を「人物の一覧をまとめて渡す」と読み、roadmapのphaseと受け入れ基準に書いた。子のphaseでは、その上で「一覧に何を含めるか」を問い、答えを前提への合意と読んで約40の論点を積んだ。実際の処理は一人ずつ登録する形で、論点を組み直した
  - 判断の問い: 「この前提の根拠に挙げた原文は、前提そのものを述べているか。自分の言い直しや、前提の上の問いへの答えではないか」
- 構造合意後、Step 3で残る設計上の不確実性を解消する

### Step 3. 未解消の設計判断を解消する

これはtask-designが所有する外側の設計loopである。discussionを選んだ後の提案、論点、iteration、feedback routing、合意は`facilitate-discussion`の内側loopであり、ここへ複製しない。
Codexで途中の進め方が未決又は変更を要する時は、[codex-design-process.md](codex-design-process.md)へ戻り、進め方の合意と影響するまとまりの確認を終えてから続ける。

1. `design.md`と合意済み設計を読み、残る設計上の不確実性を取り出し、それぞれに次の2〜4を当てる。解消すると下位判断を最も多く確定できるものから扱う。
2. 選んだ不確実性（未決の判断、または作業中に気付いた不備）が今の作業の目的の内にあるかを、[`work_scope.md`](../../../docs/development_standards/development_flow/work_scope.md) で判定する。判定の中身は同 file が正本であり、ここへ写さない。
   - 目的の内: 次の手順へ進む。
   - 目的の外の判断: designの論点にしない。`design.md`にTBDとして書いていた場合は外し、この判断は今回のStep 3の対象から外す。
   - 目的の外の不備: 拾うか切り出すかを同 file で判定し、その判定を推奨として、どちらの結果もdiscussionで合意する。拾うと合意したものは今の作業のscopeに加え、目的の内として次の手順へ進む。切り出すと合意したものは、切り出し先を作ってから、`design.md`の非目標へ [`provisionality_explicitness.md`](../../../docs/documentation_standards/provisionality_explicitness.md) に従って書く。
   目的の内外の判定は、`facilitate-discussion`へ渡す前にtask-designが行う。同skillのscope判定は議論記録に論点を作るかの判定であり、作業の範囲の判断を兼ねない。
3. 目的の内にある不確実性を、今回の段階のscopeへ含めるか判定する（3-5）。次の二問で判定する。
   - その論点の答えは、実行して初めて確定するか
   - その論点の答えは、作るものそのものを変えるか
   一つ目がYesで二つ目がNoなら、その段階のscopeへ含めない。`design.md`の非目標へ「実測後に設計する」と記し、この不確実性は今回のStep 3の対象から外す。両方Yesなら前に決める。実行しなければ確定しないため、下記の技術検証実装で潰す。一つ目がNoなら通常どおり解消手段を選ぶ。
   scopeへ含める場合は、解消手段を選ぶ前に、判断材料が枯れているかを [`making_and_choosing_options.md`](../../../docs/think_standards/making_and_choosing_options.md) で確かめる。下の三手段は互いに排他的に書かれているため、`discussion`を選んだ時点で調査は終わったものとして扱われる。判定の中身は同 file が正本であり、ここへ写さない。
4. 不確実性の解消手段を選ぶ。

| 判定 | 解消手段 |
| --- | --- |
| ユーザーへ問わなければ確定しない | discussion |
| 既存code・documentを読めば事実を確定できる | 調査 |
| 実行しなければ挙動を確定できない | 技術検証実装 |

解消手段はこの三つだけである。`確認`、`念のため聞く`、`選択肢を出して選んでもらう`は第四の手段ではなく、すべてdiscussionである。

5. 選んだ手段を実行する。
   - discussion: §4のtask-design固有contextを渡して`facilitate-discussion`を明示適用し、内部processを委ねる。discussionで解く不確実性は、一つずつ渡さず、まとめて渡す。一往復で示す論点の組と順は`facilitate-discussion`が決める（`facilitate-discussion/round-trip.md`）。task-design側で先に提案0をchatへ出したり、論点・iteration・質問形式を組み立てたりしない。
   - 調査: repository contextが許可したsourceを読み、設計判断の入力になる事実を特定する。
   - 技術検証実装: 下記の配置・運用契約に従い、実行しなければ分からない事実だけを確認する。
6. discussionでは、一つの論点でdecisionが返るたびに、そのdecisionだけを`design.md`の該当箇所へ直ちに反映する。調査・技術検証実装では、確定した事実だけを反映する。未決の提案や途中経過は書かず、複数decisionを最後まで溜めない。
   - decisionが、この作業の外でも前提として読まれる事柄（構成、原則、環境）を変える時は、変わる前の前提を書いている文書をrepository全体から探す。設計前調査で読んだdocsや、論点の中で直す上位のdesign・roadmapだけで終えない。見つかった記述は、変更後に不正確になる記述として変更対象へ含め、下の手順7で分類する。
     - 探す手がかりは、変更対象fileではなく、変わる前の前提を表す語である。PrepareStep 3の手順3は変更対象fileを説明するdocsを探すため、構成の原則のように特定のfileを説明しない文書には掛からない。
     - 作業の外で前提として読まれる事柄を変えないdecision（例: methodの名前を決める）では探さない。
     - やってしまいがちな失敗: 「開発でも本番のDBを共用する」と決め、論点の中で上位のdesignとroadmapを直して終える。repositoryの構成の原則を書く文書に「開発ではDBのcontainerを持つ」が残り、次の作業がそれを正として読む。
7. decisionまたは事実から対象成果物の変更が生じるたびに、tasklist作成直前まで待たず、`design.md`付録のrouting stateへ分類する。
   - 未決decisionによって内容またはownerが変わる: `分類保留`
   - task-designが適用するが、他の未決事項との整合性を待つ: `設計中に反映する、他の判断を待っている変更`
   - 未決事項へ依存せず、合意済み内容から一意に反映・validationできる: task-design内で任意に適用し、`設計中に反映を終えた変更`へ結果を記録する
   - 本番application coding、実行時に段階を踏む作業、ユーザー指定の作業: `tasklist・roadmapに載せて実行する変更`
   - design.mdとdiscussion file自身のlifecycle更新、調査、技術検証実装は対象成果物変更として分類せず、execution planへ載せない
8. 一つのdecisionまたは事実を反映・分類するたびに、`design.md`全体から残る不確実性と完了条件を再評価する。残る場合はStep 3を繰り返し、なければStep 4へ進む。

#### 技術検証実装の配置・運用

- 配置: design.md と同階層に `spike/` ディレクトリを作る
  - **命名意図（spike）**: Agile 用語で「実装前に不確実性を解消するための時間制限付きの調査・試行錯誤」を指す。`dry-run/` は「副作用なく実行する」という How（手段）の名前で、技術検証という What（概念）を表していない（dry-run は技術検証の手段の 1 つにすぎず、本番 DB に読み取りでアクセスする検証など、副作用なしを目的としない検証も技術検証の範疇に入るため）。`verify/` は「正しさを確認する」ニュアンスが強く、不確実性を試行錯誤で潰すという技術検証の本質と一致しない。`spike/` はこの「試行錯誤して不確実性を潰す」という性格を表す
- 独立できる場合（プロダクトの API レスポンスを使うだけなど疎結合）: そのディレクトリに package.json / node_modules を持ち、独立した形で実行する
- プロダクトのモジュールを使い回す場合: 動かせる形に必要な調整をする
- **実行環境:** `maintenance-plugin-context`が返した技術検証用command・環境だけを使う。返されない時はhost実行・container実行のどちらも推測しない
- **container imageのbuild:** 手元で重いbuildになる時は、repositoryのCIのbuildの仕組みへ任せる（[`image_build.md`](../../../docs/development_standards/infrastructure/image_build.md)）
- **成果物管理:** repository contextが出力先・ignore方針を返した時だけ従う。返されない時は、検証成果物の保存・commit可否を明示してから進める

#### discussionを選んだ場合の境界

議論開始後の状態、提案、却下理由、決定をtask-design独自の形式やsession memoryだけで管理しない。task-design agent自身が`facilitate-discussion`を適用し、そのfile更新契約に従う。

- task-designが行う: §4の設計contextを渡す。一つの論点ごとに返されたdecisionを直ちに`design.md`へ反映し、次の論点より先に残る不確実性を再評価する。
- task-designが行わない: 論点採番、親子関係、提案番号、iteration、feedback routing、合意確認を独自に組み立てる。
- `facilitate-discussion`が行う: discussion scopeと対象論点を判定し、単独で判断できる現在案・背景、feedback、routing、決定をdiscussion fileへ保存して合意を進める。調査・比較・検証・訂正等の経緯は、discussionの検討記録へ残す。内部logはCodexの副産物として扱い、共通の作成工程にしない。副産物や既存logの読取・回復の条件は同skillへ委ねる。

#### commitの境界が設計判断になる時

要件にrevertの単位がある時や、変更の分け方でreview・revert・本番適用の単位が変わる時は、commitの境界が設計判断になる。この時は`plan-commits`の判断基準（「分割の優先順位」と「境界を実物へ当てる」）を、designの変更の単位へ当てて境界を決める。designの段階には実差分が無いため`plan-commits`は起動せず、基準だけを当てる。実差分ができた後のcommit計画は`plan-commits`が持つ。

- やってしまいがちな行動: revertしてもcodeと文書が食い違わない、同じ行を二度直さずに済む、といった必要条件や手間を、境界を決める基準にする
- それをやると何が起きるか: 取り消す効果が独立した変更まで一つのcommitへまとまり、片方だけを戻せなくなる
- 正しい判断のための問い: 「この変更を取り消した時に消したい効果と、残したい効果は何か。それは他の変更と同じか」

### skill / docs 改善が必要になったとき

discussion中に「この気づきはskillへ書くべき」「このruleはdocsへ置くべき」と判明することがある。contextが熱いうちに永続化できるよう候補と関連contextを`facilitate-discussion`へ渡し、返されたdecisionだけを扱う。認識齟齬では、具体ケースの修正案より先に原因ownerを分類し、docsまたはskillの不備なら一般則を主decisionとして扱う内部processも`facilitate-discussion`を正本とする。

decisionの`design.md`への記録は直ちに行うが、対象skill／docsへの適用時期はStep 3のroutingで別に判定する。

- 他の未決事項へ依存しなければ、次の論点へ進む前に適用・validationしてよい。
- 他の未決事項によって内容が変わる、または複数file contractを一括で整合させる必要があれば、`設計中に反映する、他の判断を待っている変更`へ置く。小手先のpatchを重ねない。
- 実際に即時適用した場合は、`facilitate-discussion`が返すcontractに従い、同じoriginating decisionについて`doc-enricher`を提案modeで一度だけreviewする。原因分類時に起動済みなら重複しない。

**禁止（3-6 違反）:**
- 合意なしの本体編集（「指摘されたから直す」を即実行）
- 「簡易合意」の名目で議論を省略
- `即時反映`自体を目的にし、未決decisionへ依存する変更を先にpatchする

#### task-design内で汎用skillを編集する時のreview

対象判定に該当する汎用skillへ合意済み内容を適用する場合はskill-creatorで編集し、その後・完了宣言前に`skill-update-review`を明示適用する。
編集後の`SKILL.md`と内部指示、構造案、元作業を渡す。
結果は既存の設計議論または対象taskの検証記録へ保存する。切り出しの候補が返ったら、設計時と同じく`work_scope.md`で判定し、その判定を推奨としてdiscussionで合意する。
document-review、機能・安全・独立した動作検証、利用者合意と既存の完了条件は維持する。

### Step 4. design合意判定

以下が揃ったらdesign phaseを完了し、Step 5へ進む。task-design全体はまだ完了しない:
- 保存・提示前に「要議論」項目をchatで解消し、各要件を`MUST | SHOULD | MAY | 非目標`のいずれかへ確定している。未確定の提案を分類済み要件として保存していない
- 全 TBD が解消されている
    - やってしまいがちな失敗: 進行中の試行・調査のうち、結果次第でdesignの範囲が変わるものをTBDに登録しないまま、designの合意を求める。具体例: designの範囲を左右する別の試行が進行中なのに、designの合意を催促した
- 新たな論点が生まれない（収束している）
- `design.md`付録の`分類保留`がzeroで、sectionごと削除されている
- `設計中に反映する、他の判断を待っている変更`がzeroで、`なし`と記録されている
- 2-4 自己チェック「設計外の判断が残っていないか」が No
- 2-2 ネガティブ定義3つ全てに該当しない
- **読み手セルフレビュー**: 「後続のplan taskまたはtask-design内で適用した変更を見たとき、その根拠（なぜそのパターン・なぜその変更か）を design.md 内で完結して辿れるか」を確認する
    - やってしまいがちな失敗: 「論点が全て解消 = 設計完了」と判定。tasklist 化フェーズで初めて「なぜこの変更か」が design.md から辿れないことが露呈する
    - 判断基準: design.md の修正パターン（一般則）と変更点一覧（結論）の間に、「個別の変更箇所が分類のどこに該当し、なぜそのパターンを選んだか」のレイヤがあるか
- **新しい判断基準の検証**: 今回の設計で新しい判断基準または規則を設計した場合、起点となった具体caseだけで確認していないかを問う。起点以外の具体caseを二つ以上その基準へ当て、意図した場所へ落ちることを確認する
    - やってしまいがちな失敗: 起点caseで基準を作った直後、同じcaseで基準が満たされることを確認して終える。基準が起点case向けの特化ルールになっていることに気づけない
    - 当てるcaseには、基準が当てはまらないはずのcaseを一つ以上含め、そこで基準が働かないことを確認する。当てはまるcaseだけを当てると、基準に要る条件が抜けていても気づけない
    - 具体例: 一つの作業で、言語のruntimeを出て間もないmajorへ上げる時だけ、手前の版を経由した。これを「最終の版の手前の版を経由する」という条件の無い規則にし、当てはまるcase（出て間もないmajorへ上げる）だけで確かめた。最終の版で動くと見込める時に当てていれば、規則がそこでも経由を求め、元の作業で手前の版を経由せずに上げた対象と食い違うことに気づけた
    - 判断基準: 起点以外の具体case二つ以上（基準が当てはまらないはずのcaseを一つ以上含む）について、その基準を当てはめた結果を具体的に書けるか
- **確認範囲が主張範囲を覆っているか**: 検証可能な事実を`design.md`または会話で断定する前に、確認した範囲が主張する範囲を覆っているかを問う。「Xは3箇所にある」「この入力でYが出る」のような断定は、確認範囲が主張範囲より狭いと誤りになる
    - やってしまいがちな失敗: 一部だけ確認して全体を断定する。`grep`の探索先を一部のdirectoryへ絞る、出力を`head`で打ち切る、fileを読んだが該当分岐までは照合しない、といった形を取る。いずれも「確認した」感覚が残るぶん、未確認であることに気づけない
    - 判断基準: 主張が持つ量化子（すべて、N箇所、この入力で）に対し、確認の範囲が同じ量化子を満たしているか
    - 具体例（対象語の置換）: 用語変更・自称の言い換え等で`design.md`付録へ対象を列挙する場合、その列挙がrepository全体の網羅であることを`grep`の全出力で確認する。出力を`head`等で打ち切ったまま全体として扱わない。件数を確認するcommandが行数を数えるのか出現数を数えるのかを確認したうえで使う（`grep -c`は行数を数えるため、一行に複数出現するfileを過小に見積もる）。出力が多いfileほど見落としが起きやすい
    - 具体例（実行結果の断定）: 「この入力でこの出力が出る」をDoDまたは手順へ書く場合、対象の分岐を読み、その入力が実際にその分岐へ到達することを照合する。対象を読んだことと、該当分岐まで照合したことは別である
- **作業の外へ残る変化の引き継ぎ**: この作業で起きる変化のうち、この作業を破棄しても残るものを特定する。残る変化があるなら、それを後から更新・確認・復旧できることが`design.md`の受け入れ基準に入っているかを確認する。入っていなければdesign合意へ進まない
    - 判定の問い: 「この作業で起きる変化は、この作業を破棄しても残るか」。残るならplan phaseで対象actionとして扱い、残らないなら対象外とする

        | 変化 | 作業破棄後に残るか |
        | --- | --- |
        | DB migrationの適用 | 残る |
        | deploy / release | 残る |
        | 外部serviceの設定変更 | 残る |
        | 本番データの移行・削除 | 残る |
        | 公開APIのcode変更（未release） | 残らない |
        | 通常のcode変更・test追加 | 残らない |

    - 判定に使わない観点: `破壊的` `後方互換性がない` を判定に使わない。判定を分けているのは変化の性質ではなく、変化が及ぶ範囲である。カラム追加のmigrationは破壊的でも後方非互換でもないが、共有DBを持つrepositoryでは残る。逆にbranch内で完結する大規模な削除は破壊的だが残らない
    - 判定は利用先の運用に依存する。開発DBが開発者ごとに分離されていれば、migrationの適用も残らない変化になりうる。pluginは問いだけを持ち、答えは利用先が出す
    - やってしまいがちな失敗: 引き継ぎの観点をtasklist設計で初めて問われ、合意済みのdesignへ戻って合意をやり直す。具体例: 定期実行のscheduleを有効にする作業で、止め方と結果の確かめ方を運用のdocumentに書くことが、design合意の後に受け入れ基準へ加わった
    - 判断基準: 残る変化のそれぞれについて、確かめる手段と、更新・復旧する手段を受け入れ基準から言えるか

designの要点をchatで短く示し、自然言語でreviewを依頼する。`OK`、`はい`、`進めて`等の自然な合意を受け取ればStep 5へ進み、修正ならdesignを更新して再reviewする。特定の承認keywordを強制しない。

design phaseの既存完了条件と実際の合意が揃った時は、元作業の`pending-escalations/`に、利用者が設計完了を再開条件に指定したメモがある時だけ、Step 5へ進む前に、元作業の場所・設計完了の記録を添えて
`escalate-plugin-skill-fix`へ[同じ作業の保留条件の再確認](../../plugin-maintenance/escalate-plugin-skill-fix/pending-escalations.md#元担当の状態遷移から再確認する)を依頼する。
既定の保留（元の作業の完了）のメモは、design phaseの完了では確かめ直さない。
design phaseだけの完了を、元作業全体の完了や暫定指示終了として通知しない。

D11により、生の議論log、iterationごとの旧案、未決提案を`design.md`へ複製する旧`事前設計議論メモ`章は作らない。議論の変遷は`task-design-discussion.md`を正本とする。ただし、未来の実装者がdesignだけから「なぜこの設計を選んだか」を遡れるよう、最終設計の理解に必要な代替案と棄却理由は`design.md`へ残す。discussionへのlinkだけで決定理由を省略しない。

**設計記述の主語の選び方:**
- 修正の入口（ユーザー操作の起点・変更の起点）を主語にする
    - 例: 修正対象が API エンドポイントなら、design.md の節立てもエンドポイントを主語にする
    - 例: 修正対象が CLI コマンドなら、コマンドを主語にする
- やってしまいがちな失敗: コードベース都合の分類（モデル分類・レイヤ分類など）を主語にする → 修正の入口から外れた説明になり、読み手が「なぜこのモデルがいきなり出てくるのか」を追えなくなる
- 個別モデル・個別レイヤの事情は、それを扱う「入口」の節内で語る形にする

**design.md 完成設計書チェック（2 段階）:**

design.md は「議論の入力ではなく議論の結果を記録する場所」である。設計完了時に 2 段階で議論色ゼロを確認する。

- **Stage 1（grep）**: `grep -n "TBD\|論点\|案 [a-c]\|採用理由\|（決定）"` を実行し、マッチゼロを確認する。ただし、議論の記録の論点を指す参照（例: 「（論点54）」「`task-design-discussion.md` の論点N」）は、決定の出どころを指すもので議論の名残りではないため、当たりから除く
  - grep は単語レベルのチェックなので必要条件。十分条件ではない
- **Stage 2（目視通読）**: design.md を「初めて読む設計者」として最初から最後まで通読し、以下を確認する
  - 議論色（「採用しない」「案 b 却下」「理由は」「（決定: なし）」等）が残っていないか
  - 議論の記録への参照を置いた文が、参照だけで決定の理由を省いていないか
  - 例示・シナリオの前提が他セクションの設計と矛盾していないか
  - 必要な最終理由が、関係するWHATと区別されたうえで、そのWHATの後の最小scopeへ一度だけ置かれているか。固定理由章への集約や、実在しない代替案の穴埋めへ戻っていないか

Stage 2 を省略すると「grep で 0 件だから完了」となり、grep パターンで拾えない議論残骸（見出し内の括弧書き・「〇〇しない」という文体・前提矛盾の例示など）が残る。

### Step 5. tasklist・roadmapに載せて実行する変更を検証し、必要な場合だけplanを設計する

ここはtasklist掲載可否を初めて判断するgateではない。Step 3でdecisionごとに分類した`design.md`付録を集計し、分類漏れ、即時適用済み変更との重複、掲載条件違反がないことを最終検証する。

tasklist・roadmapに載せて実行する変更へ載せるのは次のいずれかに該当する作業だけである。

1. 対象repositoryで本番成果物として利用者へ届けるapplication、service、library、CLI、batch、infrastructure component等のruntime behaviorを変更し、testで正しさを確認する通常のapplication coding。本番成果物の変更に伴うtest code、schema、dependency、build設定、runtime設定は同じ実装scopeに含む
2. 本番application coding以外でも、順序依存する複数段階、中間checkpoint、外部調整、rollback境界、独立した検証単位が必要で、一つの連続した反映・validationでは安全に完了できない作業
3. ユーザーがtasklistまたはroadmapへの掲載を明示した作業

file数、調査量、discussion回数、実行可能な言語で書かれていることだけを掲載理由にしない。skill、prompt、documentation、template、規範等のcontentと、それらを検査・生成・整形するrepository validator、generator、formatter等の補助tool codeは、今回の本番成果物でない限り第一条件に含めない。合意済み内容から一意に変更でき、他の未決事項へ依存せず、一つの連続した反映・validationで完了できるならtask-design内で扱う。補助tool自体が今回利用者へ届ける本番productなら、名前やpathでは除外せず第一条件へ戻す。

- やってしまいがちな行動: 利用者に確かめる点があることを、条件2の中間checkpointと読み替える。例: domainのmoduleごとに資料とcodeから案を作り、利用者に確かめてからREADMEを書く作業を、moduleごとのtaskに分けてtasklistへ載せた
- それをやると何が起きるか: task-design内の議論と適用で済む文書の作業に、tasklistの合意と実行のgateが重なる。案への確認は合意すればその場で書けるため、tasklistに載せても確認の回数は減らず、往復だけが増える
- 正しい判断のための問い: 「この中間の確認は、実行して初めて得られる状態を見るものか。それとも案への合意を取るものか」。後者はtask-designのdiscussionで扱う

test codeは単独の自動掲載条件ではなく、本番application codingの正しさを確認するacceptanceとして扱う。testだけの変更や補助toolのself-testは、段階実行またはユーザー指定に該当するかで判定する。調査と技術検証実装はdesign phaseの不確実性解消手段であり、tasklist・roadmapに載せて実行する変更へ載せない。対象一覧は`対象`、`掲載理由`、`参照するdesign section`だけを持つ索引であり、対象ごとの完成後の姿や実行手順を複製しない。

対象がzeroなら`tasklist.md`と`roadmap.md`を作らずStep 6へ進む。対象が一件以上ある場合だけ、以下のleaf / composite判定を行う。

合意済みdesignを、一つの実装loopで完了できるleafか、複数の独立した子design loopへ分けるcompositeか、意味で判定する。

- **leaf**: 一つのtasklistで、scope全体を着手可能なtask、検証、ユーザー確認まで落とせる。task数やfile数が多いだけではcompositeにしない
- **composite**: 二つ以上の相互に区別できる子scopeが必要で、各子が親より厳密に狭く、子全体で親DoDを満たす。依存はDAGにできる
- 一つだけの子scope、親と同一scopeの子、工程数が多いだけの分割はroadmapにしない

判定後は対応する一方だけを扱う。

1. leafなら`tasklist-design.md`、compositeなら`roadmap-design.md`を先頭から末尾まで完全に読む。
2. 同じ`working_dir`に反対側のplanがないことを確認する。既にあれば上書き・併存せず、designまたはplan種別の再合意へ戻る。
3. 対応templateからplanを作り、分割fileのgateに従って自己レビューする。
4. planの要点をユーザーへ示し、自然言語で合意を得る。
5. feedbackを、planだけの変更かdesignへ戻る変更か分類する。完成後の姿、設計根拠、公開API、module境界、要件が変わるならStep 3へ戻る。task順、task粒度、検証手順はtasklist planを更新する。roadmapのphase identity、目的、scope、scope外、DoD、依存、「親の完了条件と、それを満たすphase」が変わる場合はroadmap planの構造設計へ戻り、その変更が親designへ影響するか判定する。親designへ影響する場合だけStep 3へ戻る。roadmap進み具合だけなら`advance-roadmap`の更新へ返す。
6. designへ戻った場合は、再合意後に同じplan種別を再生成するかleaf / compositeを再判定する。

### Step 6. task-design完了判定と返却

三resultに共通して、次をすべて満たすまでtask-designは完了しない。

- designが合意済み
- designとdiscussionに未解消TBDまたは未確定decisionがない
- `design.md`付録に`分類保留`sectionがなく、`設計中に反映する、他の判断を待っている変更`が`なし`である
- task-design内で対象成果物へ適用した変更にはvalidation結果と参照するdesign sectionがある

対象判定に該当する汎用skillを扱った場合、設計時・編集後の`skill-update-review`の結果が保存され、切り出しの候補ごとに、今切り出したか別の作業にしたかが記録されていることも共通の完了条件とする。

result固有の完了条件:

- `tasklist_ready`: tasklist・roadmapに載せて実行する変更が一件以上あり、`tasklist.md`だけが存在して合意済みである。plan reviewからdesignへ戻る未解消feedbackと、plan内のTBD、未解消feedback、実装者へ残した設計判断がない
- `roadmap_ready`: tasklist・roadmapに載せて実行する変更が一件以上あり、`roadmap.md`だけが存在して合意済みである。同じ未解消feedbackとTBDがなく、roadmapの各phaseの計画が確定している
- `planless_complete`: tasklist・roadmapに載せて実行する変更が`なし`で、`tasklist.md`と`roadmap.md`がどちらも存在しない。対象成果物への必要な適用とvalidationはtask-design内で完了している

返却形式:

```text
result=tasklist_ready
working_dir=<absolute>
design_path=<absolute>
tasklist_path=<absolute>
```

```text
result=roadmap_ready
working_dir=<absolute>
design_path=<absolute>
roadmap_path=<absolute>
```

```text
result=planless_complete
working_dir=<absolute>
design_path=<absolute>
```

上の完了条件を満たしたら、結果を返す前に[`wrap-up.md`](wrap-up.md)を先頭から末尾まで読み、締めくくりの確認、plan無しの完了と公開、実行を始めてよいかの確認を行う。締めくくりの確認を飛ばして結果を返さない。

task-designはplanを実行せず、roadmapの子path・status・完了日も更新しない。planの実行は、`wrap-up.md`の「実行を始めてよいかを確かめる」で明示確認を得た後に、planの種類に対応するskillを起動することで始まる。planless routeでtask-design内に適用するのは、合意済みdesignから一意に実行でき、本番application codingまたは段階実行を必要としない対象成果物変更だけである。補助tool codeはcodeであることだけではこのrouteから除外しない。

---

## 6. 絶対にやらないこと（NG集）

Sonnet がよく陥る穴埋めパターン。設計レビュー時に自分で走らせる。1つでも該当したら、対応する思想セクションに戻って合意し直す。

### A. 順序・スコープを誤る

- [ ] WHY を飛ばして HOW から書き始めた → 3-1
- [ ] 機能要件の議論をスキップして実装方針の提案を出した → 3-1
- [ ] deliverable の listing をタスクにした（「〇〇.md を整備する」「環境を構築する」）→ 2-3 / `outcome-sections/catalog.md`

### B. 完成後の姿が描けていない

- [ ] 完成後の姿が描けず、変更点だけ列挙した → 2-2 ネガ2 / 2-3
- [ ] データモデルをスキーマ定義だけで済ませた → 2-3 / `outcome-sections/data.md`
- [ ] callerが依存する命名を実装後回しにした → 2-3 / `outcome-sections/caller-contracts.md` / 2-2 ネガ1
- [ ] モジュール境界・ディレクトリ構成を実装中に決めた → 2-3 / `outcome-sections/code-structure.md`
- [ ] 総論だけ書いて「設計した」と思った → 3-2 / 3-3
- [ ] UI componentのinputを列挙したが、各inputの供給元が明示されていない → 2-3 / `outcome-sections/screen.md`
  - やってしまいがちな失敗: propsや引数の型だけを確定し、「どこで取得し、どの親から渡すか」を実装者へ残す
  - 正しい問い: 「このinputを実装者が見たとき、供給元と受け渡し経路を設計書だけから追えるか？」

### C. プロセスを誤る

- [ ] 「全セクション記入完了 = 設計完了」と判定した → 2-2 ネガ3
- [ ] TBD なしで一気に全埋めしてレビューに出した → 3-2
- [ ] 上位未合意のまま下位の問いを並列に投げた → 3-2 / 3-3
- [ ] 上位が下位を規定するのに、上位について相手の言葉を引用できないまま下位セクションを書いた → 3-1
- [ ] 「方向性 ok」を「設計合意」と扱って実装に進んだ → 3-3
- [ ] 各論を詰めずに「だいたい合意取れた」で実装を始めた → 3-3

### D. 対話を省略した

- [ ] ユーザー発言を脊髄反射で文書に反映した → 3-6
- [ ] 「どうお考えですか?」と先に問い、自分の見解を後出しにした → 3-6
- [ ] 既存の設計の記録やドキュメントの文章をそのまま貼って提案にした → 3-6
- [ ] 推測で埋めた成果物を「レビューお願いします」と承認待ちにした → 3-6
- [ ] 指摘を受けた瞬間に合意なしでスキル・テンプレートを修正した → 3-6

### E. 不確実性を埋めなかった

- [ ] 外部 API の挙動を推測で埋め、技術検証実装をスキップした → 3-4
- [ ] 技術検証実装のはずが本実装になり、設計に戻らなかった → 3-4

### F. 状態を頭で抱えた

- [ ] `design.md`の内容が変わる問いをユーザーへ出したが、その時点でdiscussion fileに対応するproposalが保存されておらず、論点・提案・却下理由がsessionだけに残った → 4 / 5 Step 3
- [ ] discussion内部processをtask-design側で組み立て直した → 4 / 5 Step 3
- [ ] task-design固有の設計contextを渡さず、discussionの判断材料まで新skillへ丸投げした → 4 / 5 Step 3

### G. 対象成果物変更のroutingを誤る

- [ ] decision確定ごとに分類せず、tasklist作成直前に初めて掲載可否を判断した → 5 Step 3 / Step 5
- [ ] 本番application coding、段階実行、ユーザー指定のいずれにも該当しない変更をtasklist・roadmapに載せて実行する変更へ載せた → 5 Step 5
- [ ] 他の未決decisionへ依存する対象成果物を、即時反映自体を目的に先行patchした → 5 Step 3
- [ ] `分類保留`または`設計中に反映する、他の判断を待っている変更`を残してdesignを完了した → 5 Step 4
- [ ] tasklist・roadmapに載せて実行する変更がzeroなのに空のtasklistまたはroadmapを作った → 5 Step 5 / Step 6

---

## 7. 起動・終了条件

### 起動条件

以下のいずれかに該当 → このスキルを起動:
- 機能追加・変更の要件が渡された
- 「どう実装すればいいか」を問われた
- 複数ファイル・レイヤーにまたがる変更が含まれる
- ドメイン命名・DB設計・API 設計が絡む
- 実装方針が決まっていない状態で「作って」と言われた
- docs、skill、prompt、規範、調査結果等について、完成後の姿または複数の設計判断を合意する必要がある

以下に該当 → スキル起動不要（軽度の修正）:
- typo 修正・コメント修正
- 既存ロジック変更を伴わないリファクタで影響範囲が小さいもの
- 1ファイル内で完結する小さな変更

判断に迷ったら起動側に倒す。設計完了まで進める方が、後の手戻りより安い。

### 終了条件

design phaseの判定基準はsection 5 Step 4、task-design全体の完了判定はStep 6を参照する。
designが合意され、`tasklist_ready | roadmap_ready | planless_complete`のいずれか一つの完了条件を満たした時点で終了する。

### このスキルの境界

このスキルは、plan routeではexecution plan合意、planless routeでは合意済み対象成果物の適用・validation完了で終わる。以下はplan routeでの対象外:

| 対象外 | 引き継ぎ先 |
|--------|------------|
| 実装 | 後続の実装ステップ |
| 実装後のレビュー | 別途 |
| roadmapの子phaseの進行・status更新 | `advance-roadmap` スキル |

対応resultの完了条件を満たした時点でready resultを返す。不確実性、分類保留、反映待ちが残ったまま実装、orchestration、planless完了へ渡してはいけない。

---

## 8. このスキル自体の更新について

### 修正の種類と使うモデル

このスキルは Sonnet が日常運用する前提で書かれているが、スキル自体の更新は内容次第でモデルを使い分ける。

| 修正の種類 | 使うモデル | 例 |
|------------|-----------|-----|
| 細かな修正 | Sonnet | typo・表現微調整・既存節への事例追加 |
| 構造的修正 | **Opus 必須** | セクション追加・並び替え・新概念導入・節の分割統合 |
| 内容の抜本的修正 | **Opus 必須** | 思想項目の追加・既存節の書き直し・観点の増減・テンプレート構造変更 |

判断に迷ったら、task-design 自身で検討し、ユーザーとの対話で合意する。スキルは長く残るため、構造を歪めるリスクの方が往復コストより重い。

### Sonnet が更新するときに守ること

このスキル自体の更新は、このスキルの中身（特に section 3 思想）を自己適用して進める:

- **TBD 込みで全体を先に見せる（3-2）** — 全セクション一気書きはしない。骨格の合意を先に取る
- **上位の設計判断を優先する（3-3 / 5 Step 3）** — `design.md`全体で下位判断を最も多く規定する不確実性から解消する
- **転記禁止（3-6）** — 過去の設計の記録や類似スキルの文章をそのまま貼らない。自分で咀嚼して提案する
- **抽象と具体の往復** — 思想・違反シグナル・帰結・問いの4点セットを崩さない。具体例で地を作る
- **discussionを直接管理しない（4 / 5 Step 3）** — task-design固有contextを渡した後の論点・iteration・合意は`facilitate-discussion`へ委ねる
- **合意なしに型を変えない（3-6）** — 「指摘されたから直す」を即実行しない。今のファイルで合意 → 型に反映

これらは全部このスキル本体に書かれている思想。スキル自体の更新でも例外なく適用される。

### 過去に観測された失敗パターン

このスキルを作る過程で観測された Sonnet の失敗:
- 既存の設計の記録の文章を転記して「魂が抜けた薄い内容」になる
- 抽象だけ書いて「自分のケースに当たる」と気付けない総論レベルで止まる
- 具体例だけ追加して原則との接続が消える
- 1セクションを単独で詰めて、他セクションとの整合が崩れる

根本原因は **「穴埋めだけがミッションになり、考える地盤ができていない」状態**で動くこと。
342×638 の `?` に何でもいいから数字を入れるような状態で更新を始めると、上記が起きる。

更新の前に section 6 NG集 を自分に走らせる。1つでも該当したら、Opus に相談するか、対話を1段階戻す。

---


## 元作業の完了を暫定指示の管理へ通知する

このskillが単独で元作業の完了ownerを担い、既存workflowの完了条件を実際に満たした場合だけ、既存完了記録のpath・根拠と元作業のexactな場所を`maintenance-plugin-context`へ渡す。
`advance-roadmap`配下など別ownerが元作業を継続する場合はその担当へ結果を返し、元作業完了とは通知しない。
一skill呼出しの終了、session終了、中断、承認待ち、引渡しは元作業完了ではない。終了判断と履歴保存は管理担当が持ち、この通知のための追加承認gateを設けない。
