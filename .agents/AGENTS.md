このディレクトリの`skills/`は普通のディレクトリであり、`../plugins/tumeda-dev/skills`の各skillのディレクトリへのシンボリックリンクと、このrepository自身のcontext（`skills/tumeda-dev-plugin-context.md`）を置く。

`skills/tumeda-dev-plugin-context.md`は、このrepositoryのcontextである。利用先へ配る雛形（`plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/templates/tumeda-dev-plugin-context.md`）とは別のfileであり、`maintenance-plugin-context`の手順は、利用先と同じくこのfileを読み書きする。

skillを足す・消す・名前を変える時は、`skills/`のシンボリックリンクも直す。
