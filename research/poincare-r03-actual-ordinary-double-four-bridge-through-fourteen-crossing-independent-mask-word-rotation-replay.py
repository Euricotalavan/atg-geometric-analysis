# R673 independent ordinary double connected four-bridge shadow necessity, mask stage.
import sys,json,itertools
from collections import defaultdict
import numpy as np
n=8;k=int(sys.argv[1]);FULL=(1<<n)-1
SUP=[(a,b) for a in range(0,n,2) for b in range(1,n,2)]
def rank(A):
    A=list(A);r=0
    for j in range(k):
        p=next((z for z in range(r,len(A)) if (A[z]>>j)&1),None)
        if p is None:continue
        A[r],A[p]=A[p],A[r]
        for z in range(r+1,len(A)):
            if A[z]>>j&1:A[z]^=A[r]
        r+=1
    return r
def comp(D):
    used=set();ret=[]
    for i in range(len(D)):
        if i in used:continue
        Q=[i];used.add(i)
        for v in Q:
            for j in range(len(D)):
                if D[v]>>j&1 and j not in used:used.add(j);Q.append(j)
        ret.append(sum(1<<j for j in Q))
    return ret
def visits(g,j):
    a,b=j,(j+1)%n;order=[b,a] if (g>>j)&1 else [a,b]
    return [((1<<a) if q<=order.index(a) else 0)|((1<<b) if q>order.index(b) else 0) for q in range(3)]
OUT=[sum(1<<(i*(i+1)//2+j) for i in range(n) for j in range(i+1) if m>>i&1 and m>>j&1) for m in range(1<<n)]
COUNT=[0]*6;HG=[];rows=[]
for g in range(1<<n):
    cyc=tuple((g>>i)&1 for i in range(n))
    if any(sum(cyc[(i+t)%n]<<i for i in range(n))<g for t in range(1,n)):continue
    COUNT[0]+=1;local=[0]*5;D=[0]*n
    for j in range(n):
        if g>>j&1:a=(j+1)%n;D[j]|=1<<a;D[a]|=1<<j
    C=comp(D);CF=(1<<len(C))-1;ll=[c.bit_count()-1 for c in C]
    cost=[1 if l==0 else l if l<=4 else l-1 for l in ll]
    imin=[2 if l==0 else 3 if l==1 else l+1 if l<=4 else l for l in ll]
    if ((k<n-3 if g==FULL else k<n-2) if len(C)==1 else sum(cost)>k or sum(imin)>2*k):
        HG.append((g,*local));continue
    COUNT[1]+=1;local[0]+=1
    K=sum(1<<(i*(i+1)//2+j) for i in range(n) for j in range(i+1) if i==j or not (D[i]>>j&1))
    want=sum(1<<(i*(i+1)//2+j) for i in range(n) for j in range(i+1) if (D[i]&D[j]).bit_count()%2 and (i==j or not (D[i]>>j&1)))
    V=[visits(g,j) for j in range(n)]
    OPT=[sorted({a^b for a in V[i] for b in V[j] if not a&b}) for i,j in SUP]
    M=sorted(set(itertools.chain.from_iterable(OPT)));B=len(M)
    sig=np.array([OUT[x]&K for x in M],np.uint64)
    cov={m:(sum(1<<j for j,c in enumerate(C) if m&c),sum(1<<j for j,c in enumerate(C) if (m&c).bit_count()>=2)) for m in M}
    P=np.array(list(itertools.combinations_with_replacement(range(B),k-3)),np.int32)
    T=np.array(list(itertools.combinations_with_replacement(range(B),3)),np.int32)
    ps=np.bitwise_xor.reduce(sig[P],axis=1);ts=np.bitwise_xor.reduce(sig[T],axis=1)
    order=np.argsort(ts,kind='stable');ts=ts[order];T=T[order]
    keys=ps^np.uint64(want);lo=np.searchsorted(ts,keys,'left');hi=np.searchsorted(ts,keys,'right')
    COUNT[2]+=len(P);local[1]+=len(P);ret=[]
    for z in np.flatnonzero(hi>lo).tolist():
        seq=P[z].tolist()
        for a,b,c in T[lo[z]:hi[z]].tolist():
            if seq[-1]>a:continue
            COUNT[3]+=1;local[2]+=1;mm=tuple(M[q] for q in seq+[a,b,c]);one=two=0
            for x in mm:
                y,t=cov[x];two|=t|(one&y);one|=y
            if two&CF!=CF:continue
            COUNT[4]+=1;local[3]+=1
            if len(C)>1:
                bad=False
                for z,c in enumerate(C):
                    touch=sum(bool(x&c) for x in mm)
                    R=[sum(1<<i for i,x in enumerate(mm) if (x>>j)&1) for j in range(n) if c>>j&1]
                    r=rank(R)
                    if r==touch or touch<imin[z] or r<cost[z]:bad=True;break
                if bad:continue
            COUNT[5]+=1;local[4]+=1;ret.append(mm)
    if ret:rows.append((g,sorted(ret)))
    HG.append((g,*local))
print(json.dumps(dict(k=k,count=COUNT,hist=HG,retained=[(g,len(r)) for g,r in rows]),separators=(',',':')),flush=True)
print(json.dumps(rows,separators=(',',':')),flush=True)

# Independent true support/slot placement and even-position constrained permutations
W=set();cnt=[0]*6;gh=[]
for g,R in rows:
    V=[visits(g,j) for j in range(n)];O=defaultdict(list);Z=defaultdict(list)
    for s,(a,b) in enumerate(SUP):
        for u,v in itertools.product(range(3),repeat=2):
            if not V[a][u]&V[b][v]:
                m=V[a][u]^V[b][v];O[m].append((s,u,v));Z[s,m].append((s,u,v))
    phys=set();local=[0]*6
    for mm in R:
        local[0]+=1
        for Q in itertools.product(*(O[x] for x in mm)):
            Q=tuple(sorted(Q))
            if Q in phys:continue
            phys.add(Q);local[1]+=1
            slots=[[[] for _ in range(3)] for _ in range(n)]
            for j,(s0,u,v) in enumerate(Q):
                x,y=SUP[s0];slots[x][u].append(n+j);slots[y][v].append(n+j)
            L=tuple(2+sum(map(len,T)) for T in slots)
            # independent exact absolute positions of each designated visit
            dp=[[] for _ in range(n)];start=[];pos=0
            order=[]
            for j in range(n):
                a0,b0=j,(j+1)%n
                if (g>>j)&1:a0,b0=b0,a0
                order.append((a0,b0))
                T=slots[j];start.append((pos,pos+len(T[0])+1,pos+len(T[0])+len(T[1])+2))
                dp[a0].append(pos+len(T[0]));dp[b0].append(pos+len(T[0])+1+len(T[1]));pos+=L[j]
            if any((a0-b0)%2==0 for a0,b0 in dp):continue
            pp={};words=[]
            def check():
                local[2]+=1;w=[]
                for j in range(n):
                    a0,b0=order[j]
                    w.extend(words[3*j]);w.append(a0);w.extend(words[3*j+1]);w.append(b0);w.extend(words[3*j+2])
                P=[tuple(i for i,v in enumerate(w) if v==j) for j in range(n+k)]
                assert all((a0-b0)%2 for a0,b0 in P)
                local[3]+=1;D=[0]*(n+k)
                for j,(a0,b0) in enumerate(P):
                    for i0,(c0,d0) in enumerate(P[:j]):
                        if (a0<c0<b0)!=(a0<d0<b0):D[i0]|=1<<j;D[j]|=1<<i0
                if len(comp(D))!=1:return
                local[4]+=1
                if any((D[j]&D[i0]).bit_count()%2 for j in range(n+k) for i0 in range(j) if not (D[j]>>i0)&1):return
                local[5]+=1
                lab={};nw=tuple(lab.setdefault(x,len(lab)) for x in w)
                W.add((L,nw))
            def rec(q):
                if q==3*n:check();return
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
n=n+k;m=2*n;D=2*m;M=1<<n;GG=np.arange(M,dtype=np.uint32)
for w,LL in group.items():
    pos=[tuple(j for j,x in enumerate(w) if x==i) for i in range(n)]
    flip=np.array([(d+3)%D if d%2==0 else (d-3)%D for d in range(D)],np.uint8)
    rho=np.empty((M,D),np.uint8)
    for j,(p,q) in enumerate(pos):
        r=[2*p,2*q,2*p+1,2*q+1]
        bit=(GG>>j)&1
        for i,z in enumerate(r):rho[:,z]=np.where(bit,r[i-1],r[(i+1)%4])
    F=rho[:,flip];jump=F.copy();lab=np.broadcast_to(np.arange(D,dtype=np.uint8),(M,D)).copy()
    for _ in range((D-1).bit_length()):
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
