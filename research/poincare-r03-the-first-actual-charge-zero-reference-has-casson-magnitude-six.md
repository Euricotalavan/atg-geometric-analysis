# The first actual charge-zero reference has Casson magnitude six

Keep exactly the first actual compatible marked charge-zero row \((0,0,1,0,+)\) of the [real three-meridian reconstruction](poincare-r03-the-first-actual-charge-zero-reference-has-an-explicit-three-meridian-heegaard-amalgamation.md). Its actual reference Casson invariant \(C\) has
\[
                                      |C|=6 .
\]
The computation is at the actual signed **binary substitution** phase \((a,b)=(0,-1)\), which has precisely twelve honest irreducible \(SU(2)\) conjugacy classes. They are all nondegenerate and have the same local Casson sign in the actual oriented Heegaard comparison. The true \(d\)-drift is zero, so this is \(|C|\) for the **same** physical reference \((0,0)\). No absolute orientation sign, comparison with a different cap, or all-row classification is asserted.

In particular every actual point \((a,b)=(-1+840u,120v)\) of the [selected genuine signed residue lattice](poincare-r03-exact-casson-signs-screen-an-entire-actual-charge-zero-residue-lattice.md) admits a dense honest \(SU(2)\) character. There is no residual lattice point: by the [actual affine-line consequence](poincare-r03-the-actual-affine-casson-line-leaves-at-most-one-point-of-the-first-signed-residue-lattice.md), absence of such a representation there would imply \(|C|\ge1678\). In the first marked row as a whole, a finite group could now occur only at one signed line \(m=C/2\), whose binary first coordinate must lie in \(\{-3,3\}\); no conclusion on those two candidate lines is drawn here.

## 1. Exact elimination in the actual marked group

Use the actual oriented phase profile of the [corrected punctured-ribbon calculation](poincare-r03-the-first-actual-charge-zero-amalgamation-has-exact-oriented-dual-and-phase-words.md), not any unmarked algebraic replacement of the Heegaard diagram. In the genuine \(P^0\) free coordinates \((x,y,t)\) the actual three meridian relators at \((a,b)=(0,-1)\) are
\[
\begin{split}
 &txTyXYX,\\
 &XtxTyyxYtYYxytxYYxytxYYXTx,\\
 &XtxyyXTYXTyyxYtxYtxYtxYYXTx,
\end{split}
\]
where capitals denote inverse letters. They follow by substituting the actual surface map \(a=x^{-1},\,b=t,\,c=y^2xy^{-2},\,d=yty^{-2}\) into the true based rims after the punctured-ribbon shear \(b\mapsto b a^{-1}\) (here \(a,b,c,d\) are surface letters). The exact phase leaves the tube rim unchanged.

For **representation enumeration only**, apply the seven explicit free automorphisms listed in the code, in its displayed order. Their inverses are provided and checked as free identities, and each cyclic reduction of a relator only conjugates a relation. The third relator cyclically reduces to the single letter \(t\), so eliminate it and that generator. The resulting two-generator presentation on letters \(x',y'\), written \(x,y\) only within this smaller word system, has relators
\[
       XYYxyyXyXyyxYY,\qquad
       YXyyxYYxyyXYYxYYXyyxYYxyyXYXyyxYYxyyX.
\]
The raw code independently retains the resulting three expressions for the **old** marked \((x,y,t)\). We do not infer a geometric disk cancellation from this free calculation: the Casson sign still uses the original genuine genus-three diagram and its actual oriented meridian words. The presentation elimination gives a bijection on representations and simultaneous conjugacy, by inverse free substitutions and the forced \(t=1\) in the eliminated coordinates.

## 2. All honest representations, not just algebraic sample points

For the new two generators take \(A,B\in SU(2)\) and write \(x=\operatorname{tr} A,\ y=\operatorname{tr} B,\ z=\operatorname{tr}(AB)\). At an irreducible pair \(I,A,B,AB\) are complex linearly independent: the imaginary axes of \(A,B\) are nonparallel, and \(AB\) has a nonzero component along their cross product. The real quaternion basis is likewise a complex basis of \(\mathrm{Mat}_2(\mathbb C)\) after extension. The elementary Cayley–Hamilton identities
\[
 A^2=xA-I,\quad B^2=yB-I,\quad
 BA=-AB+yA+xB+(z-xy)I,\qquad A^{-1}=xI-A,\quad B^{-1}=yI-B
\]
therefore express each required word equality by the vanishing of its four coordinate polynomials after subtracting \(I\). Conversely for a genuine pair with these trace coordinates, vanishing of the four coordinates proves the actual word equality. The pure abelian/trivial representations are not needed for the Casson count and are not forced to satisfy the independent-basis parametrization.

Use an exact rational Gröbner basis of those eight polynomials and exact FGLM conversion to lexicographic order. The resulting three relations have shape \(x=f(z),y=g(z),p(z)=0\) with \(f,g\in\mathbb Q[z]\), and the explicit squarefree \(p\) of degree \(23\) is checked in the code. A rational Sturm count and disjoint rational isolating intervals give exactly \(13\) real roots. For twelve, the intervals certify \(-2<x<2\) and
\[
                              x^2+y^2+z^2-xyz-4<0 .
\]
The remaining root has \(x>2\), so is not a unit quaternion pair. For each of the twelve accepted roots select the actual unit quaternions
\[
 A=(x/2,\sqrt{1-x^2/4},0,0),\qquad
 B=\left(y/2,\,\frac{xy/4-z/2}{\sqrt{1-x^2/4}},\,
         \sqrt{1-y^2/4-\frac{(xy/4-z/2)^2}{1-x^2/4}},\,0\right).
\]
The strict inequality above makes the last square root positive. These trace coordinates determine exactly one \(SU(2)\) conjugacy class: simultaneous rotation puts the first imaginary vector on the first coordinate axis, and the residual circle rotates the nonzero transverse part of the second vector to that strictly positive second coordinate. They satisfy the relators by the exact Gröbner equations and the actual coordinate identities, not by approximate near-zero tests. Distinct roots have distinct \(AB\) traces in the same eliminated marking, and the signed determinant uses their restored old markings.

## 3. Exact sign and rank in the real old marking

Restore the old \((x,y,t)\) from the checked Nielsen substitutions. The actual positive old scar duals at this phase have surface words \(dcA,aDCA\), so their old \(P^0\)-evaluations are precisely \(ytxYYx,XyyTyXYYx\) in the signed old coordinates. Form the actual three-rim Fox derivative \(F\), the actual adjoint orbit \(K\) with blocks \(I-\operatorname{Ad}(g)\), and the physically oriented normal row
\[
 {\cal R}=\bigl[\operatorname{Ad}(x^{-1})-\operatorname{Ad}(y)\mid
       \operatorname{Ad}(q_1^{-1})-I\mid\operatorname{Ad}(q_2^{-1})-I\bigr].
\]
In the code \(F\) differentiates successively by the usual product rule \(D(uv)=Du+\operatorname{Ad}(u)Dv\) in right coordinates. Inverse letters contribute the negative adjoint at the prefix *after* that inverse letter. This is the derivative in the original free frame, not of the eliminated rank-two words. The exact identities \(RF=FK=0\) follow from the genuine cut-sphere calculation and the conjugation orbit, and the old block spans by the [independently checked old-scar theorem](poincare-r03-the-oriented-old-scar-blocks-span-at-every-irreducible-point-of-the-first-actual-charge-zero-row.md). The code also selects its normal lifts only from those old blocks. For every point the interval determinant \(\det[FU,E]\) excludes zero, giving rank six and making the stated \({\cal R}\) the actual oriented normal row by the old-block spanning criterion.

All isolation and sign operations in the replay are rational or integer. Quaternion arithmetic uses closed outward intervals with grid \(10^{-65}\); multiplication rounds the minimum down and the maximum up, reciprocation strictly excludes zero, and square roots use the integer floor square root on scaled endpoints, rounding the upper endpoint up. No floating comparison or ordering of a nearly-zero determinant is used. The three actual sign factors are \(\det[K,U]\), \(\det({\cal R}E)\), \(\det[FU,E]\) in that order. They multiply to \(+1\) at each of the twelve listed points. By the [actual oriented determinant formula](poincare-r03-exact-casson-signs-force-dense-image-at-one-formerly-eligible-actual-charge-zero-phase.md#2-determine-the-relative-signs-from-actual-oriented-nondegenerate-matrices), they therefore give equal local signs up to one common global convention. The normalized integral Casson invariant is half the resulting signed count. Its magnitude is \(6\); the known independence of the \(d\)-coefficient then gives \(|C|=6\) at the actual reference.

## 4. Standalone exact replay

Run with Python and SymPy. Rational intervals and the pure-integer sign evaluator are part of the executable certificate. Accepted root labels are the exact floors of \(1000z\); they are just readable names for the disjoint isolating intervals, not inputs to the sign decision.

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
phase={'a':'a','b':'bA','c':'c','d':'d'}
rowword=['txTyXYX']+[sub(sub(w,phase),bank) for w in ['abABcdAdcAdcBA','abCDBcdcdcdcBA']]
qwords=[sub(sub(w,phase),bank) for w in ['dcA','aDCA']]
assert rowword==['txTyXYX','XtxTyyxYtYYxytxYYxytxYYXTx','XtxyyXTYXTyyxYtxYtxYtxYYXTx']
assert qwords==['ytxYYx','XyyTyXYYx']
changes=[
 (('x','Xyx','Xt'),('x','xyX','xt')),
 (('Yxy','y','ty'),('yxY','y','tY')),
 (('Yx','y','t'),('yx','y','t')),
 (('x','Tyt','t'),('x','tyT','t')),
 (('x','y','Xt'),('x','y','xt')),
 (('x','y','ty'),('x','y','tY')),
 (('x','y','ty'),('x','y','tY'))]
old={u:u for u in 'xyt'}; rows=rowword[:]
for forward,back in changes:
    f=dict(zip('xyt',forward)); b=dict(zip('xyt',back))
    assert all(sub(sub(u,f),b)==sub(sub(u,b),f)==u for u in 'xyt')
    old={k:sub(w,f) for k,w in old.items()}
    rows=[red(sub(w,f),True) for w in rows]
assert red(rows[2],True)=='t'
kill={'x':'x','y':'y','t':''}
aold={k:sub(w,kill) for k,w in old.items()}
rs=[red(sub(w,kill),True) for w in rows[:2]]
assert aold=={'x':'YYxYYXyyxYYxyXyy','y':'YYxYXyyXYYxyXyyxYYxyXyy','t':'YYxYXyyXYYxyyXyyyXyy'}
assert rs==['XYYxyyXyXyyxYY','YXyyxYYxyyXYYxYYXyyxYYxyyXYXyyxYYxyyX']

eqs=sum(map(tr,rs),[])
G=S.groebner(eqs,x,y,z,order='grevlex'); assert G.is_zero_dimensional
L=G.fglm('lex')
p=L.polys[-1].as_expr(); assert S.degree(p,z)==23 and S.gcd(p,S.diff(p,z))==1
assert len(L.polys)==3 and L.polys[0].as_expr().coeff(x)!=0 and L.polys[1].as_expr().coeff(y)!=0
assert not (L.polys[0].as_expr()-L.polys[0].as_expr().coeff(x)*x).has(x,y)
assert not (L.polys[1].as_expr()-L.polys[1].as_expr().coeff(y)*y).has(x,y) and not p.has(x,y)
assert p==z**23+z**22-12*z**21-15*z**20+79*z**19+121*z**18-377*z**17-689*z**16+1394*z**15+2987*z**14-3972*z**13-10665*z**12+7475*z**11+24183*z**10-7868*z**9-28581*z**8+3936*z**7+15510*z**6-527*z**5-3214*z**4-194*z**3+175*z**2+14*z-1


e1,e2=[-f.as_expr().subs({x:0,y:0})/f.as_expr().coeff(u) for (f,u) in zip(L.polys,[x,y])]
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
assert poly.count_roots(-S.oo,S.oo)==len(isols)==13
assert all(a<b and n==1 and poly.count_roots(a,b)==1 for (a,b),n in isols)
assert all(isols[j][0][1]<isols[j+1][0][0] for j in range(12))
for ((a,b),n) in isols:
 c=J(J(a).a,J(b).b); x,y=[horner(e,c) for e in [e1,e2]]
 assert c.a*1000//M==c.b*1000//M
 Delta=x*x+y*y+c*c-x*y*c-4
 if (2-x).sign()==-1 or (2+x).sign()==-1:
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
assert loci==[-1405,-1232,-900,-417,-294,-146,46,263,625,831,1194,1429]
assert rejected==[2157] and Ssum==N==12
print('accepted thousandths',loci,'excluded',rejected,'signed determinant triples',signs,'relative signed sum',Ssum)

~~~
