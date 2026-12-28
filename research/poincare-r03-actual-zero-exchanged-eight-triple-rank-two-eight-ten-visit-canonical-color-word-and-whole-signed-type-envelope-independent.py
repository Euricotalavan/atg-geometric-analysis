# Independent first ordered pair gauge, integer signed-sum DP and orbit Burnside.
from itertools import combinations_with_replacement, product
from collections import defaultdict
from math import factorial,gcd
import json
def emit(x):print(json.dumps(x,separators=(',',':')))
prof={8:["0400|2020","1210|1210","1210|2020","1210|2101"],10:["0310|0310","0310|1120","0310|1201","0310|2011","1120|1120","1120|1201","1120|2011","1201|1201"]}
def sg(a,b):return 1 if (a+1)%3==b else -1
def norm(x):return tuple(-a for a in x) if next((a for a in x if a),0)<0 else tuple(x)
def chart(i,m):
    pairs=[(0,1),((m&1),2),(1-(m&1),2)]
    if m&2:pairs[1]=pairs[1][::-1]
    if m&4:pairs[2]=pairs[2][::-1]
    R=[[] for _ in range(3)];B=[0,0]
    for j,(a,b) in enumerate(pairs):
        c=int(j>=3-i);h=3-a-b;s=sg(a,b)*(1 if c else -1)
        B[c]+=sg(a,b);R[a].append((2*c,h,s));R[b].append((2*c+1,h,s))
    n=[0]*10;v=[0]*4;pp=list(combinations_with_replacement(range(4),2))
    for x in R:
        (u,h,s),(r,k,t)=sorted(x);z=sg(h,k)*s*t;n[pp.index((u,r))]+=1
        if (u,r)==(0,2):v[0]+=z
        if (u,r)==(0,3):v[1]+=z
        if (u,r)==(2,3):v[2]+=z
        if u==1 and r>=2:v[3]+=z*(1 if r==2 else -1)
    v=norm(v);assert v[3]==v[0]-v[1]
    return (i,tuple(n),norm(B)),v
T={}
for i,m in product(range(4),range(8)):
    k,v=chart(i,m)
    if k in T:assert T[k]==v
    T[k]=v
types=[dict(i=k[0],n=k[1],B=k[2],v=v) for k,v in sorted(T.items())]
emit(dict(types=types))
Q=list(combinations_with_replacement(range(12),4))
def contact(n):
    return n[0]>0 and n[1]>0 and n[1]%2==0 and n[4]%2==0 and n[7]>0 and n[9]>0 and n[8]%2==0 and all(n[j]>=2 and n[j]%2==0 for j in [2,3,5,6])
def splitkey(a,b):
    s=lambda q:''.join(str(sum(types[z]['i']==i for z in q)) for i in range(4))
    return '|'.join(sorted([s(a),s(b)]))
def pnum(a):
    Q=sum((3-i)*n for i,n in enumerate(a));den=1
    for i in range(3):den*=factorial(3-i)**a[i]*factorial(a[i])
    return factorial(Q)//den
def ccounts(a,b):
    k=0;C=[[],[]]
    for r,x in enumerate([a,b]):
        for i,n in enumerate(x):
            for j in range(n):
                C[r].append(i);k+=1
    return C
def multin(c):
    den=1
    for n in c:den*=factorial(n)
    return factorial(sum(c))//den
def fixed(L,o,d,C):
    cy=[[],[]];seen=set()
    for j in range(L):
        if j in seen:continue
        k=j;q=0
        while k not in seen:seen.add(k);q+=1;k=(o+d*k)%L
        cy[j%2].append(q)
    ans=1
    for r in range(2):
        cc=C[r];V={tuple(cc):1}
        for z in cy[r]:
            W=defaultdict(int)
            for c,m in V.items():
                for j,x in enumerate(c):
                    if x>=z:
                        a=list(c);a[j]-=z;W[tuple(a)]+=m
            V=W
        ans*=V.get(tuple([0]*len(cc)),0)
    return ans
for L in [8,10,12,14,16]:
    W=[a for a in Q if sum(types[i]['i'] for i in a)*2==L];old=keep=0;S={}
    for a,b in product(W,repeat=2):
        q=a+b;n=[sum(types[i]['n'][j] for i in q) for j in range(10)]
        if not contact(n):continue
        g=0
        for i,j in product(q,repeat=2):
            x,y=types[i]['B'];u,v=types[j]['B'];g=gcd(g,abs(x*v-y*u))
        if g!=1:continue
        old+=1;V={(0,0,0,0)}
        for i in q:
            v=types[i]['v'];V={tuple(x+s*y for x,y in zip(w,v)) for w in V for s in [-1,1]}
        if (0,0,0,0) not in V:continue
        keep+=1;k=splitkey(a,b)
        if k not in S:S[k]=[0,set()]
        S[k][0]+=1;S[k][1].add(','.join(map(str,[n[0],n[4],n[1]])))
    emit(dict(L=L,old=old,keep=keep,split=[dict(key=k,count=x[0],modes=sorted(x[1])) for k,x in sorted(S.items())]))
    for key in prof.get(L,[]):
        a,b=[list(map(int,s)) for s in key.split('|')];pp=[pnum(a),pnum(b)];C=ccounts(a,b);fix=[fixed(L,o,d,C) for o in range(0,L,2) for d in [1,-1]];raw=multin(C[0])*multin(C[1]);assert raw==fix[0] and sum(fix)%L==0
        cc=sum(fix)//L;P=pp[0]*pp[1]
        emit(dict(L=L,key=key,pp=pp,P=P,C=cc,Craw=raw,fix=fix,prod=P*cc))
