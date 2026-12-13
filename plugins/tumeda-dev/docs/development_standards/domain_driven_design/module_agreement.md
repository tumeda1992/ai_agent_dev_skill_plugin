# module の構成は table の定義と同じ重さで扱う

ドメイン駆動設計の採用を宣言した repository だけに当てる。当てる条件と、先に読む文書は [README.md](./README.md) が持つ。

module の追加・分割・名前・境界は、table と column と同じく、設計で合意してから作る。実装中に決めない。

一度作った module は呼ぶ側が増え、後から名前や境界を変えると、呼ぶ側をすべて直すことになる。今の形を前提に作られるものが増えるほど、後で変える費用は上がる（[making_and_choosing_options.md](../../think_standards/making_and_choosing_options.md) の「補助: 「後からでもできる」は、延期の間に作られるものを数えてから使う」と同じ構造）。

module を足す・分ける設計では、task-design の完成後の姿の `code-structure.md`（code の責務の配置）を使い、module の名前・責務・公開する入口を合意する。
