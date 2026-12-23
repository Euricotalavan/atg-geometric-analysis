from itertools import product
FIELD=7
def mod(a): return tuple(x%FIELD for x in a)
def canonical(a):
    a=mod(a);return min(a,mod((-x for x in a)))
def mprod(v,w):
    a,b,c,d=v;e,f,g,h=w
    return canonical((a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h))
G=sorted({canonical((a,b,c,d)) for a,b,c,d in product(range(FIELD),repeat=4) if (a*d-b*c)%FIELD==1})
assert len(G)==168
idx={v:i for i,v in enumerate(G)}
one=idx[canonical((1,0,0,1))]
n=len(G)
mult=[bytes(idx[mprod(a,b)] for b in G) for a in G]
inv=[idx[canonical((d,-b,-c,a))] for a,b,c,d in G]
m=lambda a,b:mult[a][b]
def powg(a,k):
    if k<0:a,k=inv[a],-k
    w=one
    for i in range(k):w=m(w,a)
    return w
conj=lambda a,b:m(m(a,b),inv[a])
gamma=lambda p,t:m(m(m(t,inv[p]),inv[t]),p)
gam=[i for i in range(n) if i!=one and i==min(conj(j,i) for j in range(n))]
K={g:[] for g in gam}
for p in range(n):
    for t in range(n):
        g=gamma(p,t)
        if g in K:K[g].append((p,t))

def comp(g,k):
    P=K[g]; I={p:i for i,p in enumerate(P)}
    E=[]
    for h in range(n):
        A=m(h,h)
        D=m(A,powg(m(h,inv[g]),-2))
        p=m(powg(D,-k),h)
        for l,(p1,t) in enumerate(P):
            if p1!=p: continue
            u=(conj(inv[A],p),conj(inv[A],m(D,t)))
            if u in I:E.append((l,I[u]))
    L=[I[(p,m(t,p))] for p,t in P]
    R=[I[(m(t,p),t)] for p,t in P]
    h=powg(g,-4*k)
    U=[I[(conj(h,m(inv[t],p)),conj(h,m(m(t,inv[p]),t)))] for p,t in P]
    return P,L,R,U,sorted(set(E))

def order(a): return next(i for i in range(1,n+1) if powg(a,i)==one)

from operator import itemgetter
from collections import defaultdict
from functools import lru_cache
@lru_cache(None)
def generated(p,t):
    seen={one}; queue=[one]
    for i in queue:
        for g in (p,t):
            a=m(i,g)
            if a not in seen: seen.add(a);queue.append(a)
    return frozenset(seen)
def iperm(p):
    q=[None]*len(p)
    for i,j in enumerate(p):q[j]=i
    assert sorted(p)==list(range(len(p)))
    return q
def perm_table(p):
    return bytes(p+list(range(len(p),256)))
def conjp(a,T,G):
    return bytes(G(a)).translate(T)

def data(k):
    D=[]
    for g in gam:
        P,L,R,U,E=comp(g,k)
        assert all(i!=j for i,j in enumerate(U))
        blocks=[generated(*p) for p in P]
        seeds=defaultdict(list)
        for i,j in E:
            if i!=j and blocks[i]==blocks[j]: seeds[blocks[i]].append((i,j))
        # retain a group for every C_G(g)-conjugacy class of H when currently relevant.
        central=[a for a in range(n) if conj(a,g)==g]
        used=set()
        for H,E1 in seeds.items():
            if H in used: continue
            used.update(frozenset(conj(a,x) for x in H) for a in central)
            inds=[i for i,h in enumerate(blocks) if h==H]
            I={i:j for j,i in enumerate(inds)}
            ll=[I[L[i]] for i in inds]; rr=[I[R[i]] for i in inds]; uu=[I[U[i]] for i in inds]
            aa=[(I[i],I[j]) for i,j in E1]
            D.append((g,len(H),bytes(uu),tuple(aa),
                      tuple((perm_table(x),itemgetter(*iperm(x))) for x in [ll,rr,iperm(ll),iperm(rr)])))
    return D


from math import gcd
from collections import Counter
PROPS=[((0,2,1),(-1,0,0)), ((2,1,0),(-1,1,1))]
for perm,add in PROPS[:]:
    ip=iperm(perm)
    PROPS.append((tuple(ip),tuple(-add[ip[i]] for i in range(3))))
UP=(1,2,0); UC=(-1,-1,2)
SIZES=[1,3,5,7,9,11,13,23]
def collect(k,V):
    initial=(tuple(d[2] for d in V),(0,1,2))
    transforms=[tuple(d[4][j] for d in V) for j in range(4)]
    E=[d[3] for d in V]
    seen={initial:0}; states=[initial]; sh=[(0,0,0)]
    d=[0,0,0]
    for ix,(Ps,pi) in enumerate(states):
        delta=sh[ix]
        for j,(p,inc) in enumerate(PROPS):
            v=(tuple(conjp(x,e,g) for x,(e,g) in zip(Ps,transforms[j])),
               tuple(p[x] for x in pi))
            new=tuple(delta[i]+inc[pi[i]] for i in range(3))
            if v not in seen:
                seen[v]=len(states);states.append(v);sh.append(new)
            ix2=seen[v]; chosen=sh[ix2]
            for i in range(3):
                u=UP[i]
                d[i]=gcd(d[i],(new[u]-new[i])-(chosen[u]-chosen[i]))
        if len(states)>6*63504: raise RuntimeError(("capped",len(states)))
    count=Counter()
    offsets=[(48*(k//2)-t,48*(k//2)+t) for t in SIZES]
    for ix,(Ps,pi) in enumerate(states):
        choices=[i for i in range(3) if pi[i] and pi[UP[i]]]
        assert len(choices)==1
        i=choices[0]
        j=UP[i]; shift=sh[ix]
        b0=UC[i]+shift[j]-shift[i]
        hits=any(P[r]==s for P,L in zip(Ps,E) for r,s in L)
        count['hit states' if hits else 'miss states']+=1
        for a,b in offsets:
            for z in (a,b):
                if ((z-b0)%d[i]==0 if d[i] else z==b0):
                    count[(z,hits)]+=1
    pure=len({Ps for Ps,pi in states})
    assert pure==63504 and len(states)==190512 and d==[12,12,12]
    assert (count['hit states'],count['miss states'])==(13608,176904)
    for ab in offsets:
        for z in ab: assert (count[z,True],count[z,False])==(2268,29484)
    print("closed",k,pure,len(states),d,count['hit states'],count['miss states'],flush=True)
    print("offset count", [(a,count[(a,True)],count[(a,False)],b,count[(b,True)],count[(b,False)]) for a,b in offsets],flush=True)

for k in [2,-2]:
    V=[d for d in data(k) if d[1]!=168]
    collect(k,V)

