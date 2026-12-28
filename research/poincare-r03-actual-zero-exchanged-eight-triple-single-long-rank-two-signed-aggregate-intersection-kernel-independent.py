# R661 independent first-ordered gauge and signed meet-by-color aggregate replay.
from itertools import combinations_with_replacement, product
from math import gcd
import json
pairs = [(a,b) for a in range(4) for b in range(a,4)]
cross = [k for k in pairs if k[0]!=k[1]]
def s(a,b):
    return 1 if (a+1)%3==b else -1
types={}
for i in range(4):
    for swap,e,f in product(range(2),repeat=3):
        p=[(0,1), (1,2) if swap else (0,2), (0,2) if swap else (1,2)]
        if e:p[1]=p[1][::-1]
        if f:p[2]=p[2][::-1]
        B=[0,0];n=[0]*10;z=[0]*6
        for j,(a,b) in enumerate(p):
            c=int(j>=3-i);B[c]+=s(a,b)
        for v in range(3):
            a=[]
            for j,(l,r) in enumerate(p):
                c=int(j>=3-i);ep=(1 if c else -1)*s(l,r)
                if l==v:a.append((2*c,3-l-r,ep))
                if r==v:a.append((2*c+1,3-l-r,ep))
            a,b=sorted(a);k=(a[0],b[0]);n[pairs.index(k)]+=1
            if k[0]!=k[1]:z[cross.index(k)]+=s(a[1],b[1])*a[2]*b[2]
        sign=1 if next(x for x in B if x)>0 else -1
        B=[sign*x for x in B];z=[sign*x for x in z]
        k=(i,*n);v=dict(i=i,n=n,B=B,z=z)
        assert k not in types or types[k]==v
        types[k]=v
T=[types[k] for k in sorted(types)]
def pr(v): print(json.dumps(v,separators=(',',':')))
pr(dict(pairs=['%d:%d'%k for k in pairs],cross=['%d:%d'%k for k in cross],types=T))
R=list(combinations_with_replacement(range(len(T)),4))
def nc(q):return ''.join(str(sum(T[j]['i']==i for j in q)) for i in range(4))
def partial(q):
    # Exact full local sign assignments of one four-target color class.
    ans={}
    for e in product((-1,1),repeat=4):
        v=tuple(sum(x*T[j]['z'][h] for j,x in zip(q,e)) for h in (1,2,5))
        ans[v]=ans.get(v,0)+1
    return ans
for L in (8,10,12,14,16):
    X=[q for q in R if sum(T[j]['i'] for j in q)==L//2]
    D={q:partial(q) for q in X}
    pre=post=signs=0;before=set();after=set();cs={}
    for a,b in product(X,repeat=2):
        q=a+b
        if {T[j]['i']%2 for j in q}!={0,1}:continue
        n=[sum(T[j]['n'][k] for j in q) for k in range(10)]
        if n[0]<1 or n[4]%2 or n[1]<2 or n[1]%2 or n[7]<1 or n[9]<1 or n[8]%2 or any(n[k]<2 or n[k]%2 for k in (2,3,5,6)):continue
        g=0
        for i in range(8):
            for j in range(i+1,8):
                v,w=T[q[i]]['B'],T[q[j]]['B'];g=gcd(g,v[0]*w[1]-v[1]*w[0])
        if g!=1:continue
        pre+=1;k=tuple(sorted(q));before.add(k);s0=nc(a)+'|'+nc(b)
        cs.setdefault(s0,[0,0,0])[0]+=1
        h=sum(c*D[b].get(tuple(-x for x in v),0) for v,c in D[a].items())
        if h:
            post+=1;signs+=h;after.add(k);cs[s0][1]+=1;cs[s0][2]+=h
    pr(dict(L=L,pre=pre,post=post,signs=signs,pretypes=len(before),types=len(after),split=sorted(cs.items())))
