# The first actual charge-zero row has one signed Casson-zero coordinate

Keep exactly the first genuine marked charge-zero convention row \((0,0,1,0,+)\). Let \((a,b)\) be its original signed **binary substitution** exponents, and \(m=\varepsilon_c a\) the actual singleton reciprocal denominator, with \(\varepsilon_c\in\{\pm1\}\) fixed by the real orientation. In this actual whole row,
\[
                         \lambda(M_{a,b})=\varepsilon_c (6-2a).
\]
Thus its **only Casson-zero first coordinate is \(a=3\)**, independently of the global orientation used to name \(\varepsilon_c\). Any finite group in this row must be on that coordinate, by the actual Mazur parity and the finite-group Casson bound. No finite phase is asserted, no actual old contact chart is positioned in this row, and no other marked row is tested.

The calibration uses two separate absolute values rather than assigning an absolute sign to a derivative convention. The [first marked computation](poincare-r03-the-first-actual-charge-zero-reference-has-casson-magnitude-six.md) gave \(\lvert\lambda(M_{0,-1})\rvert=6\), with precisely twelve honest nondegenerate irreducibles. Here the actual second calibration at \((a,b)=(1,-2)\) gives \(\lvert\lambda(M_{1,-2})\rvert=4\), with precisely twelve honest nondegenerate irreducibles, ten and two of the two signs up to one common factor. These are different actual filled phases.

## 1. A second exact group reduction from the same oriented diagram

Use the real oriented meridian words of the [corrected actual first-row reconstruction](poincare-r03-the-first-actual-charge-zero-amalgamation-has-exact-oriented-dual-and-phase-words.md). Before evaluation in the actual old \(P^0\) bank, this phase acts on the free ribbon by \(T=W_*^{-1}\Psi W_*\), with \(W_*=ac,\ C_*=ca,\ \Psi(a,b,c,d)=(a,C_* b a^{-2},c,W_*d)\); here \(a,b,c,d\) are surface letters. The resulting three old meridian words are
\[
 \begin{split}
 txTyXYX,\qquad &XtxTyyxYtxYtxxYtxYYXXTx,\\
 &XtxxyyXTyXYYXTyyxYtxYYXyyxYtxYYXyyxYtxYYXXTx .
 \end{split}
\]
The old tube word is untouched. To enumerate representations, cyclically reduce each relator. Keep the first and third; replace the second by the product of the first rotated through six letters and the second rotated through two letters, freely and cyclically reduced. The replacement preserves the genuine normal kernel, because both rotations are conjugations of relators and the first relator is retained. The reduced product is cyclically an inverse or rotation of the exact word \(\texttt{TxYtxyyXTyXXTyXX}\) (the replay checks this equivalence directly). Use that relator and apply the seven exact invertible substitutions in the code. It reduces to the one letter \(T\), so eliminate its generator. In the remaining two-letter basis the relators are
\[
                    \texttt{YxyyXXyyxYYXyXY},\qquad
                    \texttt{YxyyXYYXyyxYYYxyyXXXyyxYY}.
\]
The replay verifies inverse substitutions and retains the explicit expressions for the three **old** free generators for sign evaluation. This is only an algebraic reduction of the actual group, not a genus claim or a substitution of the eliminated coordinates into the sign convention.

## 2. The complete second trace list and its old-frame signs

For a noncommuting pair \(A,B\) the four matrices \(I,A,B,AB\) are independent as in the [first exact trace reduction](poincare-r03-the-first-actual-charge-zero-reference-has-casson-magnitude-six.md#2-all-honest-representations-not-just-algebraic-sample-points). In their three traces \(x,y,z\) use the same eight exact Cayley–Hamilton relator coordinates. This time the rational lex basis has four polynomials, with terminal squarefree relation
\[
                      (z^2+z-1)\,H_{17}(z)=0
\]
for the degree-seventeen polynomial frozen in the replay. The \(x\)-linear relation has the factor \(f=z^2+z-1\) and, after its removal, gives \(x=e_1(z)\) on the \(H_{17}\) branch. The \(y\)-linear relation gives \(y=e_2(z)\) throughout; substituting \(e_1\) into the remaining quadratic relation has zero remainder modulo \(H_{17}\). On the \(f\)-branch the quadratic and linear relations reduce, up to their nonzero integer factor, to \((x-1)(x+z+1)\) and \(y+1\). Thus each of the two real \(f\)-roots has two trace points: \(x=1\) or \(x=-z-1\), and \(y=-1\). The two \(x\)-values are distinct because \(z\ne-2\). No branches at a vanishing leading coefficient are dropped.

Disjoint exact rational isolating intervals and a real Sturm count give eleven real \(z\)-roots of the product. One on the \(H_{17}\) branch does not give an honest unit pair; every other one gives a valid pair, with the two stated double trace fibres counted twice. All twelve accepted pairs satisfy \(-2<x<2\) and \(x^2+y^2+z^2-xyz-4<0\) by exact outward interval arithmetic, so each yields exactly one honest irreducible class by the same quaternion realization and residual circle argument. None has been selected by testing numerical near-solutions to its defining relations.

The sign evaluation restores the three old generators before differentiating any meridian. The two real old \(Q\)-scar accesses \(dcA,aDCA\) are first carried by the actual \(T\) and evaluated in the old \(P^0\) frame; evaluating the old accesses without this true conjugated ribbon action would be incorrect. The real normal row and its fixed orientation are exactly those of the original cut-sphere formula. At each of the twelve roots the exact interval products exclude zero for all three determinant factors \(\det[K,U],\ \det({\cal R}E),\ \det[FU,E]\); the selected \(E\) columns are from the old spanning blocks. Together with the genuine \(RF=FK=0\) this gives nondegeneracy and the actual normal-row orientation. The relative combined signs are ten positive and two negative, in the ordered list checked by the replay. The half-signed Casson count therefore has magnitude four, without comparing any absolute determinant orientation between the two calibrated manifolds.

The genuine signed affine law is \(\lambda(M_{a,b})=C-2\varepsilon_c a\), with zero \(d\)-drift. Thus \(|C|=6\) and \(|C-2\varepsilon_c|=4\). Multiplication by \(\varepsilon_c\) leaves both absolute values unchanged, and the two equations uniquely give \(\varepsilon_c C=6\), proving the stated signed first-coordinate law. The actual Mazur parity leaves only \(\lambda=0\) when the actual group is finite, independently of the group recognition theorem (the nontrivial finite case has absolute Casson at most one and the trivial case has no irreducibles). This forces \(a=3\), but does not make that condition sufficient.

## 3. Standalone exact replay

Run with Python and SymPy. The integer interval arithmetic and old-frame sign calculation use the same conventions as in the first independent calibration. Repeated thousandths labels are the two distinct \(x\)-values on their one exact quadratic root.

~~~python
import sympy as S
x,y,z,t=S.symbols('x y z t')
vs=(x,y,z)
P=lambda a:S.Poly(a,vs,domain=S.QQ)
X,Y,Z=map(P,vs)
def tr(w):
    a,b,c,d=map(P,(1,0,0,0))
    for k in w:
        if k.lower()=='x':
            q=(-b+(Z-X*Y)*c-Y*d,a+X*b+Y*c+Z*d,X*c+d,-c)
            trc=X
        else:
            q=(-c,-d,a+Y*c,b+Y*d)
            trc=Y
        if k.isupper(): q=tuple(trc*p-u for p,u in zip((a,b,c,d),q))
        a,b,c,d=q
    return [v.as_expr() for v in (a-1,b,c,d)]

# The true P^0 lift before any Nielsen change; the lowercase a,b,c,d here
# are surface letters and not the phase integers (a,b)=(0,-1).
def inv(w):return w[::-1].swapcase()
def red(w,cyclic=False):
    r=[]
    for u in w:
        if r and r[-1]==u.swapcase():r.pop()
        else:r.append(u)
    if cyclic:
        while r and r[0]==r[-1].swapcase():r=r[1:-1]
    return ''.join(r)
def sub(w,d):
    return red(''.join(d[u] if u.islower() else inv(d[u.lower()]) for u in w))
bank={'a':'X','b':'t','c':'yyxYY','d':'ytYY'}
W='ac'; C='ca'
psi={'a':'a','b':C+'bAA','c':'c','d':W+'d'}
phase={k:red(inv(W)+u+W) for k,u in psi.items()}
rowword=['txTyXYX']+[sub(sub(w,phase),bank) for w in ['abABcdAdcAdcBA','abCDBcdcdcdcBA']]
qwords=[sub(sub(w,phase),bank) for w in ['dcA','aDCA']]
assert rowword==['txTyXYX','XtxTyyxYtxYtxxYtxYYXXTx','XtxxyyXTyXYYXTyyxYtxYYXyyxYtxYYXyyxYtxYYXXTx']
changes=[
 (('x','Xyx','Xt'),('x','xyX','xt')),
 (('xy','y','t'),('xY','y','t')),
 (('Tx','Tyt','t'),('tx','tyT','t')),
 (('x','Xyx','t'),('x','xyX','t')),
 (('x','Xyx','Xt'),('x','xyX','xt')),
 (('x','y','ty'),('x','y','tY')),
 (('x','y','ty'),('x','y','tY'))]
old={u:u for u in 'xyt'}; rows=[red(w,True) for w in rowword]
cyc=lambda w,s:w[s:]+w[:s]
prod=red(cyc(rows[0],6)+cyc(rows[1],2),True)
target='TxYtxyyXTyXXTyXX'
assert any(cyc(w,k)==target for w in [prod,inv(prod)] for k in range(len(w)))
rows[1]=target
for forward,back in changes:
    f=dict(zip('xyt',forward)); b=dict(zip('xyt',back))
    assert all(sub(sub(u,f),b)==sub(sub(u,b),f)==u for u in 'xyt')
    old={k:sub(w,f) for k,w in old.items()}
    rows=[red(sub(w,f),True) for w in rows]
assert rows[1]=='T'
kill={'x':'x','y':'y','t':''}
aold={k:sub(w,kill) for k,w in old.items()}
rs=[red(sub(w,kill),True) for w in [rows[0],rows[2]]]
assert aold=={'x':'YYxxYYXyxyy','y':'YYXYxyyXXXyxxxYYXyxyy','t':'YYXYxyyXXyyXyy'}
assert rs==['YxyyXXyyxYYXyXY','YxyyXYYXyyxYYYxyyXXXyyxYY']

eqs=sum(map(tr,rs),[])
G=S.groebner(eqs,x,y,z,order='grevlex'); assert G.is_zero_dimensional
L=G.fglm('lex')
p=L.polys[-1].as_expr()
f=z*z+z-1
H=z**17+6*z**16-6*z**15-100*z**14-93*z**13+591*z**12+1074*z**11-1319*z**10-3901*z**9+302*z**8+5449*z**7+1374*z**6-3157*z**5-851*z**4+720*z**3+106*z**2-52*z-1
assert len(L.polys)==4 and p==S.expand(f*H) and S.gcd(p,S.diff(p,z))==1
gq,gx,gy=[g.as_expr() for g in L.polys[:3]]
gh=S.cancel(gx/f)
assert not gh.has(y) and S.degree(gh,x)==1 and gh.coeff(x).is_Rational and gh.coeff(x)!=0
assert not gy.has(x) and S.degree(gy,y)==1 and gy.coeff(y).is_Rational and gy.coeff(y)!=0
e1=-gh.subs(x,0)/gh.coeff(x)
e2=-gy.subs(y,0)/gy.coeff(y)
assert not gq.has(y) and S.degree(gq,x)==2 and S.rem(gq.subs(x,e1),H,z)==0
assert S.expand(S.rem(gq,f,z)-20972797877*(x**2+x*z-z-1))==0
assert S.expand(S.rem(gy,f,z)-20972797877*(y+1))==0
from math import isqrt
from itertools import combinations
M=10**65
def cel(a,b):return -(-a//b)
class J:
 def __init__(self,x=0,y=None):
    if y is not None:self.a,self.b=x,y
    elif isinstance(x,J):self.a,self.b=x.a,x.b
    else:
      n,d=map(int,S.Rational(x).as_numer_denom()); self.a=n*M//d; self.b=cel(n*M,d)
 def __add__(a,b):
    b=J(b); return J(a.a+b.a,a.b+b.b)
 __radd__=__add__
 def __neg__(a):return J(-a.b,-a.a)
 def __sub__(a,b):return a+-J(b)
 def __rsub__(a,b):return J(b)+-a
 def __mul__(a,b):
    b=J(b); z=[x*y for x in (a.a,a.b) for y in (b.a,b.b)];return J(min(z)//M,cel(max(z),M))
 __rmul__=__mul__
 def inv(b):
    assert b.a*b.b>0
    return J(M*M//b.b,cel(M*M,b.a))
 def __truediv__(a,b):return a*J(b).inv()
 def sqrt(a):
    assert a.a>0
    return J(isqrt(a.a*M),isqrt(a.b*M)+1)
 def sign(a):
    return 1 if a.a>0 else -1 if a.b<0 else 0
 def __str__(s):return f"[{s.a/M:.9f},{s.b/M:.9f}]"
def horner(expr,I):
    v=J(0)
    for c in S.Poly(expr,z).all_coeffs():v=v*I+c
    return v
Id=[J(1),J(0),J(0),J(0)]
def negq(q):return [q[0],-q[1],-q[2],-q[3]]
def mul(q,r):
 a,b,c,d=q;e,f,g,h=r
 return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]
def trav(w,g):
 q=Id
 for c in w:q=mul(q,g[c.lower()] if c.islower() else negq(g[c.lower()]))
 return q
def Ad(g):
 cols=[mul(mul(g,[J(int(i==j)) for i in range(4)]),negq(g))[1:] for j in [1,2,3]]
 return [list(row) for row in zip(*cols)]
def det(m):
 n=len(m); D=[J(0) for k in range(2**n)]; D[0]=J(1)
 for p in range(2**n-1):
     i=p.bit_count()
     for j in range(n):
        if p>>j&1:continue
        d=D[p]*m[i][j]
        if (p>>(j+1)).bit_count()%2:d=-d
        D[p|(1<<j)]=D[p|(1<<j)]+d
 return D[-1]
order=range(9); trip=list(combinations(order,3))
diag=[list(r) for r in [[J(i==j) for j in range(3)] for i in range(3)]]
diff=lambda a:[[diag[i][j]-u for j,u in enumerate(r)] for i,r in enumerate(Ad(a))]
def osign(x,y):
 orig={k:trav(w,{'x':x,'y':y}) for k,w in aold.items()}
 q1,q2=[trav(w,orig) for w in qwords]
 X,Y=Ad(negq(orig['x'])),Ad(orig['y'])
 Q1,Q2=diff(negq(q1)),diff(negq(q2))
 R=[[X[i][j]-Y[i][j] for j in range(3)]+[-v for v in Q1[i]]+[-v for v in Q2[i]] for i in range(3)]
 K=sum((diff(orig[c]) for c in 'xyt'),[])
 F=[]
 for w in rowword:
   U=[[J(0) for j in range(9)] for i in range(3)];g=Id
   for c in w:
       q=orig[c.lower()]; pos=c.islower(); j='xyt'.index(c.lower())
       if not pos:q=negq(q)
       after=mul(g,q); A=Ad(g if pos else after)
       for i in range(3):
          for k in range(3):U[i][3*j+k]=U[i][3*j+k]+(A[i][k] if pos else -A[i][k])
       g=after
   assert all(d.a<=0<=d.b for d in [g[0]-1]+g[1:])
   F+=U
 u=next((u for u in trip if det([K[i] for i in u]).sign()),None)
 e=next((e for e in trip if e[0]>=3 and det([[r[j] for j in e] for r in R]).sign()),None)
 assert u is not None and e is not None
 w=[j for j in order if j not in u]
 dk=det([r+[J(i==j) for j in w] for i,r in enumerate(K)]).sign()
 dr=det([[r[j] for j in e] for r in R]).sign()
 df=det([[r[j] for j in w]+[J(i==j) for j in e] for i,r in enumerate(F)]).sign()
 assert dk*dr*df
 return [dk,dr,df,dk*dr*df]
N=0
Ssum=0
signs=[]
rejected=[]
loci=[]
isols=S.Poly(p,z).intervals(eps=S.Rational(1,10**55))
poly=S.Poly(p,z)
assert poly.count_roots(-S.oo,S.oo)==len(isols)==11
assert all(a<b and n==1 and poly.count_roots(a,b)==1 for (a,b),n in isols)
assert all(isols[j][0][1]<isols[j+1][0][0] for j in range(len(isols)-1))
for ((a,b),n) in isols:
 c=J(J(a).a,J(b).b)
 assert c.a*1000//M==c.b*1000//M
 if S.Poly(f,z).count_roots(a,b)==1:
    pairs=[(J(1),J(-1)),(-c-1,J(-1))]
 else:
    assert S.Poly(H,z).count_roots(a,b)==1
    pairs=[(horner(e1,c),horner(e2,c))]
 for x,y in pairs:
    Delta=x*x+y*y+c*c-x*y*c-4
    if (2-x).sign()==-1 or (2+x).sign()==-1 or Delta.sign()==1:
        rejected.append(c.a*1000//M);continue
    assert (2-x).sign()==1 and (2+x).sign()==1 and Delta.sign()==-1
    A0=x/2; B0=y/2
    A1=(1-A0*A0).sqrt()
    B1=(A0*B0-c/2)/A1
    B2=(1-B0*B0-B1*B1).sqrt()
    sg=osign([A0,A1,J(0),J(0)],[B0,B1,B2,J(0)])
    N+=1; Ssum+=sg[-1]
    signs.append(sg)
    loci.append(c.a*1000//M)
assert loci==[-1641,-1619,-1619,-671,-386,-19,301,423,618,618,750,1101]
assert rejected==[2343] and N==12 and Ssum==8
assert [v[-1] for v in signs]==[-1,1,1,1,1,1,1,1,1,1,-1,1]
print('accepted thousandths',loci,'excluded',rejected,'signed determinant triples',signs,'relative signed sum',Ssum)

~~~
