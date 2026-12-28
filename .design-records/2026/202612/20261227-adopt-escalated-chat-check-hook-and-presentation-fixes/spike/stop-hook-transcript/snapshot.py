#!/usr/bin/env python3
# 技術検証: Stop の hook が動いた時点で、transcript_path の記録に、その応答の道具の呼び出しと最後の返答が書かれているかを確かめる。
# 一回目の Stop（stop_hook_active が false）だけ、BLOCK_ONCE=1 なら止めて、続けさせる。
import json, os, shutil, sys, time

out = os.environ["SPIKE_OUT"]
os.makedirs(out, exist_ok=True)
data = json.load(sys.stdin)
n = len([f for f in os.listdir(out) if f.startswith("input-")]) + 1
with open(os.path.join(out, f"input-{n}.json"), "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
path = data.get("transcript_path")
if path and os.path.exists(path):
    shutil.copyfile(path, os.path.join(out, f"transcript-at-stop-{n}.jsonl"))
    # 書き込みが遅れるかを見るため、少し待ってからもう一度写す
    time.sleep(2)
    shutil.copyfile(path, os.path.join(out, f"transcript-at-stop-{n}-after2s.jsonl"))
with open(os.path.join(out, "transcript-path.txt"), "w", encoding="utf-8") as f:
    f.write(str(path))
if os.environ.get("BLOCK_ONCE") == "1" and not data.get("stop_hook_active"):
    print(json.dumps({"decision": "block", "reason": "検証: 最後の返答の末尾に「（直した）」を付けて、もう一度だけ答え直して"}, ensure_ascii=False))
sys.exit(0)
