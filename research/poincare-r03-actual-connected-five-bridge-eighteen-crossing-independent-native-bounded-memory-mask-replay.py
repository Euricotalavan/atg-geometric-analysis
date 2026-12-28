# R674 actual connected c18 ordinary shadow necessity: bounded-memory native sorted four + four pilot.
import sys,json,itertools,time,math,zlib,base64,hashlib
import numpy as np
n=10;k=8;FULL=(1<<n)-1;SUP=[(a,b) for a in range(0,n,2) for b in range(1,n,2)]
NON=[(a,b) for a,b in SUP if (a-b)%n not in (1,n-1)]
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
    for i in range(n):
        if i in used:continue
        Q=[i];used.add(i)
        for v in Q:
            for j in range(n):
                if D[v]>>j&1 and j not in used:used.add(j);Q.append(j)
        ret.append(sum(1<<j for j in Q))
    return ret
def visits(g,j):
    a,b=j,(j+1)%n;order=[b,a] if (g>>j)&1 else [a,b]
    return [((1<<a) if q<=order.index(a) else 0)|((1<<b) if q>order.index(b) else 0) for q in range(3)]
OUT=[sum(1<<(i*(i+1)//2+j) for i in range(n) for j in range(i+1) if m>>i&1 and m>>j&1) for m in range(1<<n)]
def packed_quads(B):
    P=np.empty(math.comb(B+3,4),np.uint32);x=0
    for a in range(B):
        for b in range(a,B):
            for c in range(b,B):
                P[x:x+B-c]=(a<<24)|(b<<16)|(c<<8)|np.arange(c,B,dtype=np.uint32)
                x+=B-c
    assert x==len(P)
    return P
def signature(P,S):
    return S[P>>24]^S[(P>>16)&255]^S[(P>>8)&255]^S[P&255]
def unpack(x):
    return [x>>24,(x>>16)&255,(x>>8)&255,x&255]
selected={int(v) for v in sys.argv[1:]}
def emit(row):
    b=(json.dumps(row,separators=(',',':'))+'\n').encode('ascii')
    q=zlib.compress(b,9);assert zlib.decompress(q)==b
    print(len(b),hashlib.sha256(b).hexdigest(),base64.b64encode(q).decode(),flush=True)
for g in range(1<<n):
    cyc=tuple((g>>i)&1 for i in range(n))
    if any(sum(cyc[(i+t)%n]<<i for i in range(n))<g for t in range(1,n)):continue
    if selected and g not in selected:continue
    D=[0]*n
    for j in range(n):
        if g>>j&1:a=(j+1)%n;D[j]|=1<<a;D[a]|=1<<j
    C=comp(D);CF=(1<<len(C))-1;ll=[c.bit_count()-1 for c in C]
    cost=[1 if l==0 else l if l<=4 else l-1 for l in ll]
    imin=[2 if l==0 else 3 if l==1 else l+1 if l<=4 else l for l in ll]
    if ((k<n-3 if g==FULL else k<n-2) if len(C)==1 else sum(cost)>k or sum(imin)>2*k):
        emit(dict(g=g,skip=True));continue
    tm=time.time()
    K=sum(1<<(i*(i+1)//2+j) for i in range(n) for j in range(i+1) if i==j or not (D[i]>>j&1))
    want=sum(1<<(i*(i+1)//2+j) for i in range(n) for j in range(i+1) if (D[i]&D[j]).bit_count()%2 and (i==j or not (D[i]>>j&1)))
    V=[visits(g,j) for j in range(n)]
    OPT={ (i,j): sorted({a^b for a in V[i] for b in V[j] if not a&b}) for i,j in SUP}
    M=sorted(set(itertools.chain.from_iterable(OPT.values())));B=len(M)
    sig=np.array([OUT[x]&K for x in M],np.uint64)
    cov={m:(sum(1<<j for j,c in enumerate(C) if m&c),sum(1<<j for j,c in enumerate(C) if (m&c).bit_count()>=2)) for m in M}
    ns={m:sum(1<<j for j,s in enumerate(NON) if m in OPT[s]) for m in M}
    P=packed_quads(B)
    T=np.empty(len(P),np.uint64)
    chunk=300000
    for lo in range(0,len(P),chunk):T[lo:lo+chunk]=signature(P[lo:lo+chunk],sig)
    order=np.argsort(T,kind='stable');T=T[order];Q=P[order];del order
    count=[len(P),0,0,0,0];ret=[]
    for u in range(0,len(P),chunk):
        sub=P[u:u+chunk];keys=signature(sub,sig)^np.uint64(want)
        lo=np.searchsorted(T,keys,'left');hi=np.searchsorted(T,keys,'right')
        for z in np.flatnonzero(hi>lo).tolist():
            left=int(sub[z]);l=unpack(left)
            for right in Q[lo[z]:hi[z]].tolist():
                if (left&255)>(right>>24):continue
                count[1]+=1
                mm=tuple(M[j] for j in l+unpack(right));one=two=0
                for x in mm:
                    y,t=cov[x];two|=t|(one&y);one|=y
                if two&CF!=CF:continue
                count[2]+=1
                if len(C)>1:
                    bad=False
                    for z,c in enumerate(C):
                        touch=sum(bool(x&c) for x in mm)
                        R=[sum(1<<i for i,x in enumerate(mm) if (x>>j)&1) for j in range(n) if c>>j&1]
                        r=rank(R)
                        if r==touch or touch<imin[z] or r<cost[z]:bad=True;break
                    if bad:continue
                count[3]+=1
                s=t=0
                for x in mm:t|=s&ns[x];s|=ns[x]
                if not t:continue
                count[4]+=1;ret.append(mm)
    ret.sort()
    emit(dict(g=g,B=B,count=count,rows=ret))
