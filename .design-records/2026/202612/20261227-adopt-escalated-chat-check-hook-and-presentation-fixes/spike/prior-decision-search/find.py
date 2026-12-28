import os,re,sys,glob
root=sys.argv[1]; exclude=sys.argv[2]; title=sys.argv[3]; need=sys.argv[4:]  # need: "dirpart:N"
K=r"[一-龥々〆ヶ]"
def terms(t):
    out=[]
    H="[ぁ-んゎ]"
    stop=set("のをにがはでともへやかうくすつぬふむる")
    okuri="".join(c for c in "ぁあぃいぅぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろゎわをん" if c not in stop)
    pat=rf"`([^`]+)`|({K}+(?:[{okuri}]{K}+)+)|({K}{{2,}})|([ァ-ヶー]{{2,}})|([A-Za-z][A-Za-z0-9_\-]+)"
    for m in re.finditer(pat,t):
        w=next(g for g in m.groups() if g)
        if w not in out: out.append(w)
    return out
T=terms(title)
decs=[]
for p in glob.glob(os.path.join(root,".design-records/**/*.md"),recursive=True):
    if exclude in p: continue
    if "discussion" not in os.path.basename(p) and "implementation_review" not in p: continue
    s=open(p,encoding="utf-8",errors="ignore").read()
    titles={m.group(1):m.group(2) for m in re.finditer(r"^## 論点(\d+): (.*)$",s,re.M)}
    for m in re.finditer(r"^### 決定（論点(\d+)）\n(.*?)(?=^## |^### |\Z)",s,re.M|re.S):
        decs.append((p,m.group(1),titles.get(m.group(1),""),m.group(2)))
import math
D=len(decs)
df={w:sum(1 for d in decs if w in d[3] or w in d[2]) for w in T}
idf={w:(math.log(D/df[w]) if df[w] else 0) for w in T}
print("  df:",df)
rows=[]
for p,n,tt,body in decs:
    kt=[w for w in T if w in tt]; kb=[w for w in T if w in body]
    if kt or kb: rows.append((round(sum(idf[w] for w in kb)+sum(idf[w] for w in kt),2),len(kb),p,n,tt))
rows.sort(key=lambda x:(-x[0],-x[1]))
sel=rows[:10]

print("terms:",T,"| decisions:",len(decs),"| body-hit:",sum(1 for r in rows if r[1]),"| title-hit:",sum(1 for r in rows if r[0]))
for nd in need:
    d,n=nd.split(":")
    rk=[i for i,r in enumerate(rows) if d in r[2] and r[3]==n]
    sk=[i for i,r in enumerate(sel) if d in r[2] and r[3]==n]
    print("  need",nd,"rank",rk[0]+1 if rk else "MISS", rows[rk[0]][:2] if rk else "", "in-selected" if sk else "NOT-selected")
