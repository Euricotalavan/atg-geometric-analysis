# R670 independent full component over-run selection and spherical rotations of all b=4 U1 words.
import sys,json,itertools
import numpy as np
parts=[]
for x in sys.stdin:
    if x.strip()=='END':break
    parts.append(x.rstrip('\n'))
P=''.join(parts)
assert len(P)==265692
rows=[]
for j in range(0,len(P),42):
    a=[int(x,16) for x in P[j:j+42]];l,w=a[:10],a[10:]
    assert len(l)==10 and sum(l)==32 and len(w)==32 and all(w.count(i)==2 for i in range(16))
    pos=[[j for j,e in enumerate(w) if e==i] for i in range(16)]
    E=[set() for _ in pos]
    for i,j in itertools.combinations(range(16),2):
        aa,bb=pos[i];cc,dd=pos[j]
        if (aa<cc<bb)!=(aa<dd<bb):E[i].add(j);E[j].add(i)
    seen=set();C=[];bit=[j%2 for j,k in enumerate(l) for _ in range(k)]
    for i in range(16):
        if i in seen:continue
        Q=[i];seen.add(i)
        for x in Q:
            for y in E[x]:
                if y not in seen:seen.add(y);Q.append(y)
        B=[b for x,b in zip(w,bit) if x in Q];C.append((len(Q),sum(x!=B[(i+1)%len(B)] for i,x in enumerate(B))//2))
    if max(c[1] for c in C)<4:continue
    assert sorted(C)==[(4,2),(12,4)]
    rows.append((l,w,pos))
assert len(rows)==80
D=64;rot=np.arange(1<<16,dtype=np.uint32);IDs=np.arange(64,dtype=np.uint8)
flip=np.array([2*((d//2+1)%32)+1 if d%2==0 else 2*((d//2-1)%32) for d in range(64)],dtype=np.uint8)
result=[]
for l,w,pos in rows:
    rho=np.empty((len(rot),D),dtype=np.uint8)
    for i,(p,q) in enumerate(pos):
        a,b,c,d=2*p,2*q,2*p+1,2*q+1;J=((rot>>i)&1).astype(bool)
        rho[:,a]=np.where(J,d,b);rho[:,b]=np.where(J,a,c);rho[:,c]=np.where(J,b,d);rho[:,d]=np.where(J,c,a)
    F=rho[:,flip];x=np.broadcast_to(IDs,F.shape).copy();jump=F.copy()
    for i in range(6):
        x=np.minimum(x,np.take_along_axis(x,jump,axis=1));jump=np.take_along_axis(jump,jump,axis=1)
    good=np.flatnonzero((x==IDs).sum(axis=1)==18).tolist()
    arc=[i for i,k in enumerate(l) for _ in range(k)]
    fail=[]
    for r in good:
        f=F[r].tolist();found=False
        for i,j in enumerate(f):
            if j==i or f[j]!=i:continue
            if j==flip[i] or w[i//2]==w[j//2]:continue
            if arc[i//2]!=arc[flip[i]//2] or arc[j//2]!=arc[flip[j]//2]:continue
            if arc[i//2]%2==arc[j//2]%2:continue
            found=True;break
        if not found:fail.append(r)
    result.append([l,w,good,fail])
print(json.dumps(result,separators=(',',':')))
print(json.dumps({'words':len(result),'spherical':sum(len(x[2]) for x in result),'noBigon':sum(len(x[3]) for x in result),'distribution':{str(k):sum(len(x[2])==k for x in result) for k in sorted(set(len(x[2]) for x in result))}},separators=(',',':')))
