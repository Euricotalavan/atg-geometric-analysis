#!/usr/bin/env python3
"""R660 independent aggregate rank-two E-zero single-long type envelope."""
import itertools as I, json, math
pairs=list(I.combinations_with_replacement(range(4),2))
def orderkey(xs):return ",".join(map(str,xs))
def dump(x):print(json.dumps(x,separators=(",",":")))
T={}
for i in range(4):
    for s,u,v in I.product(range(2),repeat=3):
        a=[(0,1),(0,2),(1,2)] if s==0 else [(0,1),(1,2),(0,2)]
        if u:a[1]=a[1][::-1]
        if v:a[2]=a[2][::-1]
        points=[[] for _ in range(3)];B=[0,0]
        for j,(x,y) in enumerate(a):
            d=int(j>=3-i);B[d]+=1 if (y-x)%3==1 else -1
            points[x].append(2*d);points[y].append(2*d+1)
        n=[0]*10
        for q in points:n[pairs.index(tuple(sorted(q)))]+=1
        if next(x for x in B if x)<0:B=[-x for x in B]
        key=(i,*n)
        if key in T:assert T[key]["B"]==B
        T[key]={"i":i,"n":n,"B":B}
T=[T[k] for k in sorted(T,key=orderkey)]
dump({"pairs":[f"{a}:{b}" for a,b in pairs],"types":T})
R=list(I.combinations_with_replacement(range(len(T)),4))
def mult(q):return "".join(str(sum(T[j]["i"]==i for j in q)) for i in range(4))
for L in (8,10,12,14,16):
    X=[x for x in R if sum(T[j]["i"] for j in x)==L//2]
    rank=contact=primitive=0;split=set();mults=set();local={}
    for a,b in I.product(X,repeat=2):
        q=a+b
        if len(set(T[j]["i"]%2 for j in q))<2:continue
        rank+=1;n=[sum(T[j]["n"][h] for j in q) for h in range(10)]
        if n[0]<1 or n[4]%2 or n[1]<2 or n[1]%2 or n[7]<1 or n[9]<1 or n[8]%2:continue
        if any(n[h]<2 or n[h]%2 for h in (2,3,5,6)):continue
        contact+=1
        dets=[T[x]["B"][0]*T[y]["B"][1]-T[x]["B"][1]*T[y]["B"][0] for x,y in I.combinations(q,2)]
        if math.gcd(*dets)!=1:continue
        primitive+=1;split.add(mult(a)+"|"+mult(b));mults.add(mult(q))
        if L==16:
            key=tuple(sorted(q))
            if key not in local:local[key]={"types":list(key),"cnt":n,"count":0}
            local[key]["count"]+=1
    dump({"L":L,"colorClasses":len(X),"raw":len(X)**2,"rank":rank,"contact":contact,"primitive":primitive,"split":sorted(split),"mult":sorted(mults),"local":[local[k] for k in sorted(local,key=orderkey)]})
