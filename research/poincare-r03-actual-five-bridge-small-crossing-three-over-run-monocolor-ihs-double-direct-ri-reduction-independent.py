# R670 independent normal-form component extraction, full integral Fox minors,
# spherical rotation components and actual direct R1/R2 witness generation.
import sys,json,itertools,math
from fractions import Fraction
from collections import defaultdict,Counter
S=defaultdict(list)
for line in sys.stdin:
    if line.strip()=="END":break
    k,x=line.rstrip("\n").split(" ",1)
    S[k].append(x)
data={k:"".join(v) for k,v in S.items()}
I15=json.loads(data["c15"]);I2=json.loads(data["U2"])["diagrams"]
I1=[]
for k in range(0,len(data["U1"]),42):
    v=[int(x,16) for x in data["U1"][k:k+42]];I1.append((v[:10],v[10:]))
assert [len(x) for x in (I15,I1,I2)]==[2360,6326,368]
def root(p,x):
    while p[x]!=x:x=p[x]
    return x
def pairs(w):
    n=len(w)//2
    return [tuple(j for j,v in enumerate(w) if v==i) for i in range(n)]
def norm(w):
    d={}
    return tuple(d.setdefault(v,len(d)) for v in w)
def over(b):
    return sum(x!=b[i-1] for i,x in enumerate(b))//2 if b else 1
def comp(l,w):
    p=list(range(len(w)//2))
    E=pairs(w)
    for i,(a,b) in enumerate(E):
        for j,(c,d) in enumerate(E[:i]):
            if (a<c<b)!=(a<d<b):p[root(p,i)]=root(p,j)
    groups=defaultdict(list)
    for i in range(len(E)):groups[root(p,i)].append(i)
    bit=tuple(i%2 for i,k in enumerate(l) for _ in range(k))
    for indices in groups.values():
        V=tuple((w[i],bit[i]) for i in range(len(w)) if w[i] in indices)
        a=norm(x for x,b in V);b=tuple(b for x,b in V)
        assert all(sorted(b[k] for k in range(len(a)) if a[k]==j)==[0,1] for j in range(len(a)//2))
        yield a,b,over(b)
count=defaultdict(lambda:[0,0,0]);scope=[]
for i,A in enumerate((I15,I1,I2)):
    f=set();mass=skip=0
    for l,w in A:
        P=list(comp(l,w))
        if any(k>3 for a,b,k in P):skip+=1;continue
        for a,b,k in P:
            if k==3:count[a,b][i]+=1;f.add((a,b));mass+=1
    scope.append((len(A),skip,mass,len(f)))
assert len(count)==242
def det(A):
    M=[[Fraction(x) for x in row] for row in A];n=len(M);ret=Fraction(1)
    for k in range(n):
        j=next((j for j in range(k,n) if M[j][k]),None)
        if j is None:return 0
        if j!=k:M[k],M[j]=M[j],M[k];ret=-ret
        v=M[k][k];ret*=v
        for j in range(k+1,n):
            q=M[j][k]/v
            for t in range(k+1,n):M[j][t]-=q*M[k][t]
            M[j][k]=0
    assert ret.denominator==1
    return abs(ret.numerator)
def fox(w,b):
    n=len(w)//2
    under=[j for j,x in enumerate(b) if x];arc=[None]*len(w)
    # Arc i is the oriented open parameter interval from under i to under i+1.
    for i,start in enumerate(under):
        j=(start+1)%len(w)
        while j!=under[(i+1)%n]:arc[j]=i;j=(j+1)%len(w)
    M=[[0]*n for _ in under]
    for k,p in enumerate(under):
        o=next(j for j in range(len(w)) if w[j]==w[p] and j!=p)
        M[k][arc[o]]+=2;M[k][k]-=1;M[k][(k-1)%n]-=1
    minors=[det([row[:-1] for j,row in enumerate(M) if i!=j]) for i in range(n)]
    return minors,math.gcd(*minors)
def state(w,g):
    m=len(w);D=2*m
    flip=[(d+3)%D if d%2==0 else (d-3)%D for d in range(D)]
    rho=[None]*D
    for i,(p,q) in enumerate(pairs(w)):
        R=[2*p,2*q,2*p+1,2*q+1]
        if g>>i&1:R.reverse()
        for a,b in zip(R,R[1:]+R[:1]):rho[a]=b
    F=[rho[flip[d]] for d in range(D)]
    assert sorted(F)==list(range(D))
    P=list(range(D))
    for i,d in enumerate(F):P[root(P,i)]=root(P,d)
    faces=len({root(P,i) for i in range(D)})
    return flip,F,faces
def moves(w,b,flip,F):
    opt=set()
    for d,e in enumerate(F):
        if d==e and w[d//2]==w[flip[d]//2]:opt.add((w[d//2],))
        elif d!=e and F[e]==d and e!=flip[d] and w[d//2]!=w[e//2]:
            if b[d//2]==b[flip[d]//2] and b[e//2]==b[flip[e]//2] and b[d//2]!=b[e//2]:
                opt.add(tuple(sorted((w[d//2],w[e//2]))))
    return sorted(opt)
def delete(w,b,g,R):
    keep=[j for j,x in enumerate(w) if x not in R]
    old=tuple(w[j] for j in keep)
    new=norm(old);B=tuple(b[j] for j in keep);h=0
    for x in set(old):
        if g>>x&1:h|=1<<new[old.index(x)]
    return new,B,h
def reduce(w,b,g):
    if over(b)<=2:return ()
    flip,F,f=state(w,g)
    assert f==len(w)//2+2
    for R in moves(w,b,flip,F):
        out=reduce(*delete(w,b,g,R))
        if out is not None:return (R,)+out
    return None
rows=[];test=[];hist=defaultdict(lambda:[0,0,0]);cand=planar=bad=0
for i,((w,b),mass) in enumerate(sorted(count.items())):
    minors,d=fox(w,b);rows.append((w,b,mass,minors,d))
    if d!=1:continue
    n=len(w)//2;H=hist[n];cand+=1;H[0]+=1;ok=[];fail=[]
    for g in range(1<<n):
        flip,F,f=state(w,g)
        if f!=n+2:continue
        planar+=1;H[1]+=1
        path=reduce(w,b,g)
        if path is None:bad+=1;H[2]+=1;fail.append(g)
        else:ok.append((g,path))
    test.append((i,ok,fail))
D=dict(scope=scope,words=len(rows),monoCandidates=cand,spherical=planar,noReduction=bad,hist=dict(sorted(hist.items())))
for val in (D,rows,test):print(json.dumps(val,separators=(",",":")))
