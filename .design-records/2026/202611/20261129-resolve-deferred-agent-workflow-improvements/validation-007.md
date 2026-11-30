# 環境復帰の専用skillと、元作業への返却の確認

## 確認する範囲

論点7・提案2へ合意した後、recover-cloud-environmentを公式skill-creatorで初期化し、合意したdescription・五つの節・UI metadataを作成した。
準備・待機・実確認・結果返却のownerを新skillへ接続し、業務の保存・実行のownerを変えないことを確認する。
監視recipeとprobe自体は論点6の実装を使う。既存18のSKILL.md、thinkの責務境界、hook、manifest、context templateは変更しない。

## 作成と構造の確認

新skillはSKILL.mdとagents/openai.yamlの二fileだけである。本文は94行で、生成時のTODOや不要なresource directoryは残っていない。
frontmatterは合意したname・description、UI metadataの三値も提案2と一致する。creatorのquick_validateは成功した。
元の18のSKILL.mdと監視の二つのsource、thinkのREADMEはHEADとbyte単位で一致した。
既存三fileへの変更は承認済みpatchに一致する。

skill-update-reviewを編集後の実物へ当てた。新skillは復帰操作の準備と実行を所有し、独立した業務の完了判定を抱え込まない。監視の実装と共通の契約は既存の正本を使うため追加の切り出し候補なし。
document-reviewでは、正常時の準備と障害時の起動をdescriptionから選べること、本文で準備・再利用・待機・元担当へ返す順序を追えること、元の権限・読取gateを保つことを照合した。
同じoriginのdoc-enricherでは、今回払った入口の探索と役割の混同の手間は新skill・既存規範への接続・論点8の境界で扱えるため、追加の文書提案なし。

## sourceを読んだ同じ担当による操作の確認

新しいSKILL.mdと実行規範を読み、元作業の暫定指示がないことと、実際のsourceの四つのversion宣言が10.0.3で一致することを確かめた。
実際のplugin配置からrecipe・probe本文を読み、現在のGit root・branch・HEAD、再開点とともにfunctions.exec側へ保持した。
次の呼出しでは同じcacheを使い、sourceを取得し直す準備や別の監視を作らなかった。

現在の正常なCodex Cloudの状態APIと実shellを使い、cacheしたrecipeから実probeを一度行った。試行一回でreadyを返した。
同じyieldしたcellを待ち、元作業のcheckpointはpendingのままだった。Gitの変更一覧・HEADは変わらず、probeの一時fileも残っていなかった。
この確認は作業branchのsourceを直接読んだ同じ担当による操作であり、配布・reload後のfresh sessionによる自動選択の確認ではない。

## 制御した中断fixture

二つの一時Git repositoryで準備を保持してから、業務結果だけが保存された状態を作り、操作結果をunknownとした再開点を監視へ渡した。
状態APIは初回にtransport障害、次に現在のrunningを返すmockとし、shell・Git・nonceの書込み読返しと掃除は実物を使った。通常運用の待機間隔は変更していない。

| fixture | 監視の返却 | 元担当が行ったこと | 観測した結果 |
| --- | --- | --- | --- |
| discussionの保存後、応答だけを失ったとする | 状態照会二回でready。再開点のunknownは保持 | 元writerとして同じ論点・回と実本文を照合し、保存済みの提案を再保存せず同じ提案の提示へ戻す | 提案は一つ。再保存なし。本文・HEAD・変更一覧は監視前後と同一 |
| childの結果保存後、受付側が未確認とする | 状態照会二回でready。再開点のunknownは保持 | 元executor役としてrequest ID・attempt・status・実測根拠を照合し、resultを消費してDoDを判定 | 起動回数は一回のまま。監視は何も更新せず、返却後に元executor役だけがtasklistの一項目を完了へ更新 |

各監視では開始・継続・終了の通知が三回発生した。監視前後の全業務fileのhash、GitのHEADと変更一覧が一致し、一時probe fileも残らなかった。
childは別agentを実際に起動したものではなく、実測値2 + 2 = 4を持つ既存resultの消費を試すfixtureである。
最終照合で一度、検査側が空白除去済みの変更一覧と未除去の文字列を比較して失敗した。表現を揃えて実態を再読し、既に完了したtasklistの書込みを再実行せず結果を確認した。業務の状態の相違ではなかった。

## 既定検査と限界

plugin validator、task-design handoff、validatorの構文とsourceのgit diff --checkは成功した。
discussion helper自己testは27成功・0失敗・指定fixtureを要する1skip。既存のクラウド復帰testは20成功・0失敗。
これらはsourceの契約、補助処理の回帰、上の小さな操作の成立を支える確認であり、全workflowの実障害復帰の証明ではない。

本物のクラウド停止・長い障害、host/session終了後の常駐、Claude用adapterは未検証である。現時点のscriptはCodex Cloud向けという限定を保つ。
新skillは作業branchへ反映した未配布のsourceである。配布時は他の変更とまとめて正式versionを一度上げ、通常のinstall/reload後にmetadataが読めることを確認する。
pluginのinstallだけで監視が機械的に強制起動する、という契約は作っていない。
