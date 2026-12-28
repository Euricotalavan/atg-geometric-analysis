#!/usr/bin/env python3
"""R659 independent arithmetic profile and untouched stdout verifier.
Usage: python3 verify.py A.out B.out
Both inputs are decompressed literal concatenated native stdout, profile order.
This does not perform the physical rotation search."""
import sys, math, itertools, collections, hashlib
F=math.factorial
def weak(n,k):
    for bars in itertools.combinations(range(n+k-1),k-1):
        b=(-1,*bars,n+k-1)
        yield tuple(b[i+1]-b[i]-1 for i in range(k))
def mult(w):
    q=F(sum(w))
    for n in w:q//=F(n)
    # All successive divisions are exact: multinomial factorial product.
    return q
def label_words(occ,cat,col,d,A,B,eta,X):
    if eta>>d&1:
        names=[i for i,v in enumerate(occ) if v[d]]
        return sum(mult([occ[i][d] for i in names if i in U]) *
                   mult([occ[i][d] for i in names if i not in U])
                   for r in range(len(names)+1)
                   for U in itertools.combinations(names,r)
                   if sum(occ[i][d] for i in U)==(sum(v[d] for v in occ)+1)//2)
    out=1
    for parity in (0,1):
        ids=[i for i,v in enumerate(occ) if v[d] and col[i]^((X>>d)&1)==parity]
        z=mult([occ[i][d] for i in ids])
        groups=collections.Counter(cat[i] for i in ids if d==A or (d==B and not occ[i][A]))
        for n in groups.values():
            assert z%F(n)==0
            z//=F(n)
        out*=z
    return out
def profiles():
    for t in (1,2):
        for index in range(3):
            rest=[i for i in range(3) if i!=index]
            if t==1:
                A,B=rest; M=index; N=rest[1]; K=6; eta=1<<M
                types=[{A:3},{A:1,B:2},{A:1,M:2},{B:3},{B:1,A:2},{B:1,M:2}]
            else:
                A=index; M,N=rest; B=M; K=4; eta=(1<<M)|(1<<N)
                types=[{A:3},{A:1,M:2},{A:1,N:2},{A:1,M:1,N:1}]
            for counts in weak(6,2*K):
                totals=[counts[j]+counts[j+K] for j in range(K)]
                if t==1:
                    if not sum(totals[:3]) or not sum(totals[3:]) or not totals[2]+totals[5] or (totals[2]+totals[5])%2:continue
                elif totals[3] in (0,6):continue
                occ=[];cat=[];col=[]
                for z in (0,1):
                    for c in range(K):
                        for _ in range(counts[z*K+c]):
                            occ.append([types[c].get(d,0) for d in range(3)])
                            cat.append(c);col.append(z)
                L=[sum(v[d] for v in occ) for d in range(3)]
                if min(L)==0 or L[2]%2 or (L[0]-L[1])%2:continue
                assert sum(L)==18
                def by(d,z): return sum(v[d] for i,v in enumerate(occ) if col[i]==z)
                if by(A,0)!=(L[A]+1)//2:continue
                for bit in ((0,1) if t==1 else (0,)):
                    if t==1 and by(B,bit)!=(L[B]+1)//2:continue
                    X=(bit<<B) if t==1 else 0
                    W=math.prod(label_words(occ,cat,col,d,A,B,eta,X) for d in range(3))
                    for p in ((2,) if L[0]%2 else (1,3)):
                        yield t,(A,B,M,N),p,tuple(L),X,''.join(map(str,counts+(0,)*(12-len(counts)))),W
a,b=[open(p,'rb').read() for p in sys.argv[1:]]
print("A",len(a),a.count(b'\n'),hashlib.sha256(a).hexdigest())
print("B",len(b),b.count(b'\n'),hashlib.sha256(b).hexdigest())
A=a.decode().splitlines();B=b.decode().splitlines()
P=list(profiles());assert len(A)==len(B)==len(P)==1715
T={1:collections.Counter(),2:collections.Counter()}
for i,(a,b,pf) in enumerate(zip(A,B,P)):
    assert a.split(" local ")[0]==b.split(" local ")[0]
    u=a.split();v=b.split()
    assert u[0]=="TOTAL" and int(u[1])==i
    t,J,p,L,X,c,W=pf
    def val(k,x=u):return x[x.index(k)+1]
    assert int(u[2])==t and tuple(map(int,u[3].split(',')))==J and int(val("p"))==p
    assert tuple(map(int,val("l").split(',')))==L and int(val("X"))==X and val("counts")==c
    assert int(val("words"))==W
    for k in ("full","primitive","sphere","actualconn"):assert int(val(k))==int(val(k,v))==0
    d=T[t];d["profiles"]+=1
    for k in ("words","canon","potential","modes"):d[k]+=int(val(k))
    d["local_A"]+=int(val("local"));d["local_B"]+=int(val("local",v))
for t in (1,2):print("TYPE",t,*[f"{k}={v}" for k,v in T[t].items()])
print("PASS independent weak-composition roster, multinomial words, all prefixes, no complete states")
