# Independent native exact checkerboard system + actual ordinary face traversal.
import sys,json,zlib,base64,hashlib
from collections import defaultdict
def candidates(w):
    n=len(w)//2
    pos=[tuple(j for j,x in enumerate(w) if x==i) for i in range(n)]
    edges=[[0]*n for _ in range(n)]
    for i,(p,q) in enumerate(pos):
        for j,(r,s) in enumerate(pos[:i]):
            if (p<r<q)!=(p<s<q):edges[i][j]=edges[j][i]=1
    # Independent literal affine GF(2) equations with augmented bit-column.
    eq=[]
    for i in range(n):
        if sum(edges[i])%2:return []
        for j in range(i):
            dot=sum(a*b for a,b in zip(edges[i],edges[j]))%2
            if not edges[i][j]:
                if dot:return []
            else:eq.append((1<<i)|(1<<j)|((1^dot)<<n))
    row=0;piv=[]
    for j in range(n):
        q=next((x for x in range(row,len(eq)) if eq[x]>>j&1),None)
        if q is None:continue
        eq[row],eq[q]=eq[q],eq[row]
        for x in range(len(eq)):
            if x!=row and eq[x]>>j&1:eq[x]^=eq[row]
        piv.append(j);row+=1
    if any(x==(1<<n) for x in eq):return []
    F=[i for i in range(n) if i not in piv];out=[]
    for z in range(1<<len(F)):
        d=sum((1<<i) for j,i in enumerate(F) if z>>j&1)
        for j,r in zip(piv,eq):
            if ((r>>n)&1)^((r&d).bit_count()%2):d|=1<<j
        g=d^sum(1<<i for i,(p,q) in enumerate(pos) if p%2)
        out.append(g)
    return sorted(out)
def emit(s):
    b=(s+'\n').encode('ascii');q=zlib.compress(b,9);assert zlib.decompress(q)==b
    print(len(b),hashlib.sha256(b).hexdigest(),base64.b64encode(q).decode('ascii'),flush=True)
line=sys.stdin.read().strip().splitlines()[-1]; WORDS=json.loads(zlib.decompress(base64.b64decode(line.split(' ',2)[2])))
group=defaultdict(list)
for l,w in WORDS:group[tuple(w)].append(l)
cnt=[0]*5;out=[];surv=[]
for w,LL in group.items():
    n=len(w)//2;m=2*n;D=2*m
    pos=[tuple(j for j,x in enumerate(w) if x==i) for i in range(n)]
    flip=[(d+3)%D if d%2==0 else (d-3)%D for d in range(D)]
    ff=[]
    for g in candidates(w):
        rho=[0]*D
        for j,(p,q) in enumerate(pos):
            z=[2*p,2*q,2*p+1,2*q+1]
            if (g>>j)&1:z=z[::-1]
            for a,b in zip(z,z[1:]+z[:1]):rho[a]=b
        F=[rho[d] for d in flip];used=set();faces=0;one=[];two=[]
        for p in range(D):
            if p in used:continue
            a=p;orb=[]
            while a not in used:orb.append(a);used.add(a);a=F[a]
            assert a==p;faces+=1
            if len(orb)==1:one.append(p)
            elif len(orb)==2:two.append(tuple(orb))
        if faces==n+2:ff.append((g,one,two))
    cnt[0]+=1;cnt[1]+=len(ff)
    for l in LL:
        arc=tuple(i for i,k in enumerate(l) for _ in range(k));yes=[];no=[]
        for g,one,two in ff:
            a=[d for d in one if arc[d//2]!=arc[flip[d]//2] and w[d//2]==w[flip[d]//2]]
            b=[(d,e) for d,e in two if e!=flip[d] and w[d//2]!=w[e//2] and arc[d//2]==arc[flip[d]//2] and arc[e//2]==arc[flip[e]//2] and arc[d//2]%2!=arc[e//2]%2]
            if a or b:yes.append((g,a,b))
            else:no.append(g)
        cnt[2]+=len(ff);cnt[3]+=len(yes);cnt[4]+=len(no)
        if no:surv.append((l,w,no))
        out.append((l,w,yes,no))
emit(json.dumps(dict(cnt=cnt,words=len(out),surv=len(surv),distinctSurvOrdinary=len({w for l,w,no in surv})),separators=(",",":")))
emit(json.dumps(sorted(out,key=lambda z:z[:2]),separators=(",",":")))
