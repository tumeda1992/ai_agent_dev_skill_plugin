# Terraform の module の分け方

Terraform の module をどの単位で分けるかと、作る順に制約がある resource を足す時の作法。

## module は、意味のある単位でまとめる

Terraform の module は、application の module と同じく、意味のある単位でまとめる。一緒に読み、一緒に変える resource を一つの module にする。すべての resource を一つの層に並べるだけでは読めないため、まとめることは要る。

開発に「最初」も「最後」も無い。作り終えたと思っても、次の変更が来る。そのため module を「初回の構成」や「最後の構成」として捉えない。module の分け方と入力（変数）は、その単位の意味で決め、resource を作る順の都合で決めない。

## 作る順に制約がある resource を足す時は、変更の入れ方で解く

作る順に制約がある resource がある。例えば、image で動く Lambda は、ECR に image が入るまで作れない。本番への apply が既定 branch への merge でしか動かない repository では、一度の merge で全てを入れられない。

この順は、変更の入れ方で解く。先に要る resource だけを足す PR を merge して apply し、その後の手順（例: image の push）を行い、次の resource を足す PR を merge して apply する。

- やってしまいがちな行動: 一度の merge で全てが正しく入るように、module に「作るか」の切り替えの入力を足す。または、先に作るものだけを別の module に分ける
- それをやると何が起きるか: 順の都合が module の形に残る。読む人は、その切り替えや分け方に意味があると読む。順の都合が無くなった後も、切り替えと分け方は残り続ける
- 正しい判断のための問い: 「この分け方・入力は、この単位の意味から来ているか。それとも、今回の変更を入れる順から来ているか」。後者なら、変更の入れ方（PR と apply の順）で解く
