# Independent exact Fox presentation and maximal-minor/Smith check
import sys,json,math,sympy as S
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
out=[]
for l,w,yes,no in json.load(sys.stdin):
    if not no:continue
    n=len(w)//2
    bank=[i for i,m in enumerate(l) for _ in range(m)]
    U=[j for j,b in enumerate(bank) if b%2]
    assert len(U)==n
    # Arc with index of its starting under-visit; every other position belongs
    # to the arc begun at the immediately preceding cyclic under-visit.
    start={u:i for i,u in enumerate(U)}
    A=[[0]*n for _ in range(n)]
    for j,x in enumerate(w):
        if j in start:
            u=start[j];A[x][u]-=1;A[x][(u-1)%n]-=1
        else:
            v=max((u for u in U if u<j),default=U[-1]);A[x][start[v]]+=2
    B=S.Matrix([r[:-1] for r in A])
    minors=[int(B.extract([j for j in range(n) if j!=i],list(range(n-1))).det(method='domain-ge')) for i in range(n)]
    d=math.gcd(*minors)
    C=smith_normal_form(B,domain=ZZ);z=1
    for i in range(n-1):z*=abs(int(C[i,i]))
    assert z==d
    out.append(dict(l=l,w=w,no=no,gcd=str(d),minors=list(map(str,minors))))
print(json.dumps(out,separators=(',',':')))
