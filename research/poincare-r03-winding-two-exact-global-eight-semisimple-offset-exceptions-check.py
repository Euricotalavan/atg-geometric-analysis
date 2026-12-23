from fractions import Fraction as F
from math import gcd

Q = [1,1,2,3,3,3,2,1,1]  # coefficients in increasing degree
B = 10**18
pairs = [(1132329664303425703, 2511865526308371312),
         (1585302749813467237, 5206995870933030514)]
bands = [(F(-191,100), F(-190,100)), (F(-68,100), F(-67,100))]
def f(x): return x**4+x**3-2*x*x+1

# Q is irreducible mod 3: Rabin criterion for degree 8.
def trim(a):
    a = list(a)
    while a and not a[-1]: a.pop()
    return a
def mod(a,b):
    a=trim([x%3 for x in a]); b=trim([x%3 for x in b]); inv=pow(b[-1],-1,3)
    while len(a)>=len(b):
        k=len(a)-len(b); v=a[-1]*inv
        for i,u in enumerate(b): a[k+i]=(a[k+i]-v*u)%3
        a=trim(a)
    return a
def multiply(a,b):
    out=[0]*(len(a)+len(b)-1)
    for i,u in enumerate(a):
        for j,v in enumerate(b): out[i+j]+=u*v
    return mod(out,Q)
def minus_x(a):
    b=list(a)+[0]*max(0,2-len(a)); b[1]=(b[1]-1)%3; return trim(b)
x=[0,1]; y=x
for k in range(1,9):
    y=multiply(multiply(y,y),y)
    if k==4:
        a,b=trim([v%3 for v in Q]),minus_x(y)
        while b: a,b=b,mod(a,b)
        assert len(a)==1
assert y==x

# The remaining two y-roots are nonreal (by Vieta in these bands).
for l,u in bands: assert f(l)*f(u)<0
a,b=bands[0][0],bands[1][0]
re_high=(-1-a-b)/2
assert re_high>0 and (-1-bands[0][1]-bands[1][1])/2>0
assert 1/(a*b)-re_high**2 > F(11,30)**2
assert F(6,5)-F(5,6)==F(11,30)

# Certified rational enclosure of the two inverse cosine angles.
def arctan_interval(x):
    s=sum(((-1)**i*x**(2*i+1)/ (2*i+1) for i in range(40)),F(0))
    return s,s+x**81/81
u,v=arctan_interval(F(1,5)); a,b=arctan_interval(F(1,239))
rawlo,rawhi=16*u-4*b,16*v-4*a   # Machin's identity
S=10**50
floor=lambda t: t.numerator//t.denominator
pi_lo,pi_hi=F(floor(S*rawlo),S),F(floor(S*rawhi)+1,S)
assert 3<pi_lo<pi_hi<F(22,7)
def cos_interval(x):
    z=F(1); s=z
    assert 0<x<3
    for k in range(1,61):
        z *= -x*x/((2*k-1)*(2*k)); s += z
    return s-z*x*x/(121*122),s
for (l,u),(p,q) in zip(bands,pairs):
    assert 2*B<q<10**19 and gcd(p,q)==1
    fl=f(l)
    for k in range(170):
        m=(l+u)/2; fm=f(m); assert fm!=0
        if fl*fm>0: l=m
        else: u=m
    e=F(1,4*q*B)
    a,b=F(p,q)-e,F(p,q)+e
    assert F(1,4)<a<b<F(1,2)
    assert cos_interval(2*pi_hi*a)[0]>u/2
    assert cos_interval(2*pi_lo*b)[1]<l/2
    print("angle certified",p,q)

# Coarse initial analytic bound and final exact exponential comparison.
assert 2**11 < 46**2
assert 3*30**5*46*8**2*4*12 < 10**14
assert F(B,3)-4*10**14*(1+18*3)>272
assert 6**1000>272*10**76*5**1000

# Independently compute all remaining odd exact norms with an integral companion matrix.
n=8
I=[[int(i==j) for j in range(n)] for i in range(n)]
def C_left(A):
    return [[(A[i-1][j] if i else 0)-Q[i]*A[-1][j] for j in range(n)]
            for i in range(n)]
def det(A):
    B=[r[:] for r in A]; old=sgn=1
    for k in range(n-1):
        if B[k][k]==0:
            j=next((j for j in range(k+1,n) if B[j][k]),None)
            if j is None: return 0
            B[k],B[j]=B[j],B[k]; sgn=-sgn
        piv=B[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                num=piv*B[i][j]-B[i][k]*B[k][j]
                assert num%old==0
                B[i][j]=num//old
            B[i][k]=0
        old=piv
    return sgn*B[-1][-1]

P=I; survivors=[]
for N in range(1,500):
    P=C_left(P)
    if N%2==0: continue
    D=abs(det([[P[i][j]-I[i][j] for j in range(n)] for i in range(n)]))
    assert D>=17 and D%17==0
    if D==17: survivors.append(N)
assert survivors==[1,3,5,7,9,11,13,23]
print("all positive odd survivors",survivors)
