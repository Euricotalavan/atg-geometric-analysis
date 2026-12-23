#!/usr/bin/env python3
"""Exact replay: symbolic matrices, finite-field irreducibility, bounded norm table."""
from sympy import Matrix, Poly, QQ, diag, expand, eye, symbols, zeros
from itertools import combinations

a, c, w = symbols("a c w")
Pa = 256*a**8 - 448*a**6 + 256*a**4 - 48*a**2 + 1
mid = 2304*a**6 - 2816*a**4 + 848*a**2 - 26
Q = Poly(w**8 + w**7 + 2*w**6 + 3*w**5 + 3*w**4 + 3*w**3 + 2*w**2 + w + 1,w)
u = symbols("u")
assert expand(u**8*Pa.subs(a, (u+1/u)/2)) == Q.as_expr().subs(w,u**2)
assert Q.eval(1) == 17 and Q.eval(-1) == 1
Q3=Poly(Q.as_expr(),w,modulus=3)
base=Poly(w,w,modulus=3)
P3=base
for j in range(1,9):
    P3 = (P3**3).rem(Q3)
    if j == 4:
        assert (P3-base).gcd(Q3).degree()==0
assert P3==base

def sign_certificate(eps):
    B=Poly(c*c-eps*mid*c/17+1,c,domain=QQ[a])
    P=Poly(Pa/256,a,domain=QQ)
    def rem(f):
        low=Poly(expand(f),c,domain=QQ[a]).rem(B)
        return expand(sum(Poly(val,a,domain=QQ).rem(P).as_expr()*c**j[0]
                          for j,val in low.terms()))
    def red(M):
        return M.applyfunc(rem)
    def mul(U,V):
        return red(U*V)
    def power(U,k):
        if k<0:
            d=rem(U.det())
            assert d in (-1,1)
            return power(red(U.adjugate()/d),-k)
        V=eye(2)
        while k:
            if k&1:
                V=mul(V,U)
            U=mul(U,U)
            k//=2
        return V
    S=diag(1,-1)
    r=Matrix([[a,1],[a*a-1,a]])
    R=red(Matrix([[a,c],[(a*a-1)*(eps*mid/17-c),a]]))
    J=mul(mul(R,r),S)
    H=mul(power(J,2*eps),S)
    A=power(H,2)
    A2=mul(J,power(mul(H,power(r,-2)),2))
    assert rem(r.det())==rem(R.det())==rem(A.det())==1
    assert rem(S.det())==rem(H.det())==rem(J.det())==-1
    assert mul(A,r)==mul(R,A)
    assert all(rem(A[i]*A2[j]-A[j]*A2[i])==0 for i,j in combinations(range(4),2))
    assert red(mul(power(A,-1),mul(S,A))+mul(power(r,16*eps),S))==zeros(2)
for eps in (1,-1):
    sign_certificate(eps)

p=Poly(w,w); acc=Poly(1,w); untested=[]
for n in range(1,1001):
    acc=(acc*p).rem(Q)
    v=abs(int(Q.resultant(acc-1)))
    assert v>0
    for b in (2,17):
        while v%b==0:
            v//=b
    if v==1:
        untested.append(n)
assert untested==[1,2,3,4,5,6,7,9,10,11,13,15,17,18,20,23,30]
print("PASS both monic reductions and mod-3 irreducibility; bounded N misses:",untested)

# The all-prime refinement checks the 17-local identity and the sharper odd roster.
t=symbols("t")
Pt=t**8-7*t**6+16*t**4-12*t**2+1
c0=36*t**6-176*t**4+212*t**2-26
assert Poly((t*t-4)*c0+34*(t*t-2)*(2*t**4-6*t*t+1),t).rem(Poly(Pt,t)).is_zero
acc=Poly(1,w); odd=[]
for n in range(1,1001):
    acc=(p*acc).rem(Q)
    if n%2 and abs(int(Q.resultant(acc-1)))==17:
        odd.append(n)
assert odd==[1,3,5,7,9,11,13,23]
print("PASS local cancellation identity and strengthened bounded odd roster:",odd)
