# R672 independent exact c17 one-mandatory-support connected necessary mask/word/rotation replay
import json,itertools
from collections import defaultdict
import numpy as np
N=10
SUP=[(a,b) for a in range(10) if a%2==0 for b in range(10) if b%2==1]
OFF=[s for s,(a,b) in enumerate(SUP) if (a-b)%10 not in (1,9)]
def rank(R,k):
    A=list(R);r=0
    for j in range(k):
        p=next((t for t in range(r,len(A)) if (A[t]>>j)&1),None)
        if p is None:continue
        A[r],A[p]=A[p],A[r]
        for t in range(r+1,len(A)):
            if (A[t]>>j)&1:A[t]^=A[r]
        r+=1
    return r
def comp(D,n):
    seen=set();C=[]
    for i in range(n):
        if i in seen:continue
        Q=[i];seen.add(i)
        for v in Q:
            for j in range(n):
                if (D[v]>>j)&1 and j not in seen:Q.append(j);seen.add(j)
        C.append(sum(1<<j for j in Q))
    return C
def visits(g,j):
    a,b=j,(j+1)%10
    order=[b,a] if (g>>j)&1 else [a,b]
    out=[]
    for k in range(3):
        out.append(((1<<a) if k<=order.index(a) else 0)|((1<<b) if k>order.index(b) else 0))
    return out
def outer(x):
    return sum(1<<(10*i+j) for i in range(10) if (x>>i)&1 for j in range(10) if (x>>j)&1)
# Independent lower-triangle row-major projection, direct 55-bit exact signatures.
OUT=[sum(1<<(i*(i+1)//2+j) for i in range(10) for j in range(i+1) if (x>>i)&1 and (x>>j)&1) for x in range(1024)]
COUNT=[0]*8;HG=[];rows=[]
for g in range(1024):
    cyc=tuple((g>>i)&1 for i in range(10))
    if any(sum(cyc[(i+t)%10]<<i for i in range(10))<g for t in range(1,10)):continue
    COUNT[0]+=1;local=[0]*7
    D=[0]*10
    for j in range(10):
        if (g>>j)&1:k=(j+1)%10;D[j]|=1<<k;D[k]|=1<<j
    C=comp(D,10);CF=(1<<len(C))-1
    ll=[c.bit_count()-1 for c in C]
    cost=[1 if l==0 else l if l<=4 else l-1 for l in ll]
    imin=[2 if l==0 else 3 if l==1 else l+1 if l<=4 else l for l in ll]
    if (len(C)==1 and g!=1023) or (len(C)>1 and (sum(cost)>7 or sum(imin)>14)):
        HG.append((g,*local));continue
    COUNT[1]+=1;local[0]+=1
    K=sum(1<<(i*(i+1)//2+j) for i in range(10) for j in range(i+1) if i==j or not ((D[i]>>j)&1))
    want=sum(1<<(i*(i+1)//2+j) for i in range(10) for j in range(i+1) if ((D[i]&D[j]).bit_count()%2) and (i==j or not ((D[i]>>j)&1)))
    V=[visits(g,j) for j in range(10)]
    OPT=[sorted({u^v for u in V[a] for v in V[b] if not u&v}) for a,b in SUP]
    M=sorted(set(itertools.chain.from_iterable(OPT)));B=len(M)
    sig=np.array([OUT[m]&K for m in M],np.uint64)
    cov={m:(sum(1<<j for j,c in enumerate(C) if m&c),sum(1<<j for j,c in enumerate(C) if (m&c).bit_count()>=2)) for m in M}
    # Independent sorted exact signature array and vectorized binary search.
    P=np.array(list(itertools.combinations_with_replacement(range(B),2)),np.int32)
    T=np.array(list(itertools.combinations_with_replacement(range(B),3)),np.int32)
    ps=sig[P[:,0]]^sig[P[:,1]]
    ts=sig[T[:,0]]^sig[T[:,1]]^sig[T[:,2]]
    order=np.argsort(ts,kind='stable');ts=ts[order];T=T[order]
    rr=[]
    for s in OFF:
        for a,b in itertools.combinations_with_replacement(OPT[s],2):
            COUNT[2]+=len(P);local[1]+=len(P)
            keys=ps^np.uint64(want^(OUT[a]&K)^(OUT[b]&K))
            lo=np.searchsorted(ts,keys,'left');hi=np.searchsorted(ts,keys,'right')
            for z in np.flatnonzero(hi>lo).tolist():
                i,j=P[z].tolist()
                for i1,j1,k in T[lo[z]:hi[z]].tolist():
                    if j>i1:continue
                    COUNT[3]+=1;local[2]+=1
                    mm=(a,b,M[i],M[j],M[i1],M[j1],M[k])
                    one=two=0
                    for v in mm:
                        x,y=cov[v];two|=y|(one&x);one|=x
                    if two&CF!=CF:continue
                    COUNT[4]+=1;local[3]+=1
                    if len(C)>1:
                        bad=False
                        for q,c in enumerate(C):
                            touch=sum(bool(m&c) for m in mm)
                            R=[sum(1<<j for j,m in enumerate(mm) if (m>>l)&1) for l in range(10) if (c>>l)&1]
                            r=rank(R,7)
                            if r==touch or touch<imin[q] or r<cost[q]:bad=True;break
                        if bad:continue
                    COUNT[5]+=1;local[4]+=1;rr.append((s,*mm))
    if rr:rows.append((g,sorted(rr)))
    HG.append((g,*local))
print(json.dumps(dict(count=COUNT,hist=HG,retained=[(g,len(r)) for g,r in rows]),separators=(",",":")),flush=True)
print(json.dumps(rows,separators=(",",":")),flush=True)
# Independent true support/slot placement and even-position constrained permutations
W=set();cnt=[0]*6;gh=[]
for g,R in rows:
    V=[visits(g,j) for j in range(10)];O=defaultdict(list);Z=defaultdict(list)
    for s,(a,b) in enumerate(SUP):
        for u,v in itertools.product(range(3),repeat=2):
            if not V[a][u]&V[b][v]:
                m=V[a][u]^V[b][v];O[m].append((s,u,v));Z[s,m].append((s,u,v))
    phys=set();local=[0]*6
    for s,a,b,d,e,f,h,i in R:
        local[0]+=1
        for Q in itertools.product(Z[s,a],Z[s,b],O[d],O[e],O[f],O[h],O[i]):
            Q=tuple(sorted(Q))
            if Q in phys:continue
            phys.add(Q);local[1]+=1
            slots=[[[] for _ in range(3)] for _ in range(10)]
            for j,(s0,u,v) in enumerate(Q):
                x,y=SUP[s0];slots[x][u].append(10+j);slots[y][v].append(10+j)
            L=tuple(2+sum(map(len,T)) for T in slots)
            # independent exact absolute positions of each designated visit
            dp=[[] for _ in range(10)];start=[];pos=0
            order=[]
            for j in range(10):
                a0,b0=j,(j+1)%10
                if (g>>j)&1:a0,b0=b0,a0
                order.append((a0,b0))
                T=slots[j];start.append((pos,pos+len(T[0])+1,pos+len(T[0])+len(T[1])+2))
                dp[a0].append(pos+len(T[0]));dp[b0].append(pos+len(T[0])+1+len(T[1]));pos+=L[j]
            if any((a0-b0)%2==0 for a0,b0 in dp):continue
            pp={};words=[]
            def check():
                local[2]+=1;w=[]
                for j in range(10):
                    a0,b0=order[j]
                    w.extend(words[3*j]);w.append(a0);w.extend(words[3*j+1]);w.append(b0);w.extend(words[3*j+2])
                P=[tuple(i for i,v in enumerate(w) if v==j) for j in range(17)]
                assert all((a0-b0)%2 for a0,b0 in P)
                local[3]+=1;D=[0]*17
                for j,(a0,b0) in enumerate(P):
                    for i0,(c0,d0) in enumerate(P[:j]):
                        if (a0<c0<b0)!=(a0<d0<b0):D[i0]|=1<<j;D[j]|=1<<i0
                if len(comp(D,17))!=1:return
                local[4]+=1
                if any((D[j]&D[i0]).bit_count()%2 for j in range(17) for i0 in range(j) if not (D[j]>>i0)&1):return
                local[5]+=1
                lab={};nw=tuple(lab.setdefault(x,len(lab)) for x in w)
                W.add((L,nw))
            def rec(q):
                if q==30:check();return
                j,v=divmod(q,3)
                for T in itertools.permutations(slots[j][v]):
                    added=[];ok=True
                    for pos0,x in enumerate(T):
                        parity=(start[j][v]+pos0)%2
                        if x in pp:
                            if pp[x]==parity:ok=False;break
                        else:pp[x]=parity;added.append(x)
                    if ok:words.append(T);rec(q+1);words.pop()
                    for x in added:del pp[x]
            rec(0)
    for j in range(6):cnt[j]+=local[j]
    gh.append((g,*local))
WORDS=sorted(W)
print(json.dumps(dict(cnt=cnt,unique=len(WORDS),gh=gh),separators=(",",":")))
print(json.dumps(WORDS,separators=(",",":")))
# Independent vectorized orbit-min labels for all rotations; all true marked face witnesses.
group=defaultdict(list)
for l,w in WORDS:group[w].append(l)
cnt=[0]*5;out=[];surv=[]
n=17;m=34;D=68;M=1<<17;GG=np.arange(M,dtype=np.uint32)
for w,LL in group.items():
    pos=[tuple(j for j,x in enumerate(w) if x==i) for i in range(n)]
    flip=np.array([(d+3)%D if d%2==0 else (d-3)%D for d in range(D)],np.uint8)
    rho=np.empty((M,D),np.uint8)
    for j,(p,q) in enumerate(pos):
        r=[2*p,2*q,2*p+1,2*q+1]
        bit=(GG>>j)&1
        for i,z in enumerate(r):rho[:,z]=np.where(bit,r[i-1],r[(i+1)%4])
    F=rho[:,flip];jump=F.copy();lab=np.broadcast_to(np.arange(D,dtype=np.uint8),(M,D)).copy()
    for _ in range(7):
        lab=np.minimum(lab,np.take_along_axis(lab,jump,axis=1))
        jump=np.take_along_axis(jump,jump,axis=1)
    f=(lab==np.arange(D,dtype=np.uint8)).sum(axis=1)
    valid=np.flatnonzero(f==n+2).tolist();cnt[0]+=1;cnt[1]+=len(valid)
    ff=[]
    for g in valid:
        fx=F[g].tolist();one=[];two=[]
        for d,e in enumerate(fx):
            if e==d:one.append(d)
            elif d<e and fx[e]==d:two.append((d,e))
        ff.append((g,one,two))
    for l in LL:
        arc=tuple(i for i,k in enumerate(l) for _ in range(k));yes=[];no=[]
        for g,one,two in ff:
            a=[d for d in one if arc[d//2]!=arc[int(flip[d])//2] and w[d//2]==w[int(flip[d])//2]]
            b=[(d,e) for d,e in two if e!=int(flip[d]) and w[d//2]!=w[e//2] and arc[d//2]==arc[int(flip[d])//2] and arc[e//2]==arc[int(flip[e])//2] and arc[d//2]%2!=arc[e//2]%2]
            if a or b:yes.append((g,a,b))
            else:no.append(g)
        cnt[2]+=len(ff);cnt[3]+=len(yes);cnt[4]+=len(no)
        if no:surv.append((l,w,no))
        out.append((l,w,yes,no))
print(json.dumps(dict(cnt=cnt,words=len(out),surv=len(surv),distinctSurvOrdinary=len({w for l,w,no in surv})),separators=(",",":")))
print(json.dumps(sorted(out,key=lambda z:z[:2]),separators=(",",":")))
