# The actual shared odd fork common trace has one exact projective characteristic and rejoin locus

Supply the genuine shared odd three-return planar fork and the actual marked quotient
\[
 Q=(C_5*C_d)/\langle\!\langle s(s^2v^2s^2)v^D(s^2v^2s^2)^{-1}v\rangle\!\rangle
\]
of the [actual physical word theorem](poincare-r03-the-actual-odd-three-return-planar-forks-and-same-corners-have-exact-three-factor-common-trace-words.md). For any field \(F\),
\[
 \operatorname{Hom}(Q,\operatorname{PGL}_2(F))
 \text{ has a nontrivial element}
 \quad\Longleftrightarrow\quad
 \operatorname{char}F=1657231,\quad 37\mid d,\quad D\equiv5\pmod {37}.
\]
Whenever this holds, every nontrivial projective image has order \(37\) for the image of the genuine \(v\)-generator. In that case the exact witness already excludes simple connectivity for all genuine marked fillings of this same cuff exterior. Outside it the absence of two-dimensional projective images of the particular quotient is **not** a recognition theorem for the unquotiented filled recipients or for the quotient itself.

## 1. Remove all characteristics except the one exact prime

For any nontrivial projective representation pass to the algebraic closure. The [exact fork coefficient calculation](poincare-r03-the-actual-shared-odd-fork-common-trace-has-a-rigid-projective-order-test-and-no-complex-two-dimensional-image.md#1-exact-coefficient-calculation-in-every-characteristic) forces \(n=\operatorname{ord}(\bar v)\in\{7,37\}\), \(n\mid d,D-5\), and \(H(c)=0\), where \(c=\operatorname{tr}(y)^2\) for the determinant-one lift of the actual \(v\), and
\[
 H(c)=c^8-14c^7+78c^6-218c^5+311c^4-189c^3-c^2+30c+1.
\]
The prior theorem deals with all characteristics in its coefficient calculation; its final degree argument was intentionally confined to characteristic zero.

For odd prime \(n\), set \(C_0(z)=2,C_1(z)=z,C_{k+1}(z)=zC_k(z)-C_{k-1}(z)\). Define the monic integral polynomial
\[
                         F_n(c)=1+\sum_{k=1}^{(n-1)/2}C_k(c-2).
\]
In **any** characteristic \(F_n(c)=0\) for the stated projective order. Indeed if the lift \(y\) is diagonalizable with distinct eigenvalues \(\alpha,\alpha^{-1}\), then \(\zeta=\alpha^2\) has order \(n\), \(c-2=\zeta+\zeta^{-1}\), and the identity \(C_k(c-2)=\zeta^k+\zeta^{-k}\) converts the sum to \(\zeta^{-(n-1)/2}(1+\zeta+\cdots+\zeta^{n-1})=0\). If it has a repeated eigenvalue, then \(y\) is nonscalar, with nonzero rank-one nilpotent Jordan part, since the projective order is nontrivial. Its projective order equals the characteristic, so that characteristic must be \(n\); in this case \(c=4\) and \(F_n(4)=n=0\) by the same polynomial recurrence. A diagonalizable repeated eigenvalue would be scalar. This checks the unipotent case rather than using a cyclotomic-degree statement in positive characteristic.

For \(n=7\),
\[
 F_7=c^3-5c^2+6c-1,\qquad H\bmod F_7=c^2-6c+7.
\]
If both vanish then subtracting \(c(c^2-6c+7)\) and then \(c^2-6c+7\) from \(F_7\) gives \(5c-8=0\). Multiplying \(c^2-6c+7=0\) by \(25\) and substituting \(5c=8\) gives \(64-240+175=-1=0\), impossible over every field. Thus \(n=7\) is absent even in characteristic seven.

For \(n=37\) use the free rank-eight ring \(\mathbb Z[c]/(H)\) in the ordered powers \(1,c,\ldots,c^7\). Reducing the exact recurrence for \(F_{37}\) gives
\[
 F_{37}\bmod H=
 -543-14861c+50377c^2-63714c^3+40356c^4-13705c^5+2385c^6-167c^7.
\]
The determinant of multiplication by this element in the indicated basis is exactly \(1657231\). Section 2 gives the entire integral matrix and an integer-only replay. After reducing over a field, a common root of \(F_{37},H\) would make this multiplication non-surjective: evaluation at that common root, in the algebraic closure, is a nonzero map on the rank-eight quotient ring and kills the image of multiplication by \(F_{37}\). Thus \(1657231=0\) in the field. The [verified finite-field witness theorem](poincare-r03-the-actual-shared-odd-fork-common-trace-has-a-verified-order-thirty-seven-finite-field-witness.md#1-exact-modulus-and-the-specific-two-actual-cyclic-generators) proves this integer is prime, so the field has exactly that characteristic. Necessarily \(n=37\), hence the stated two rejoin congruences. This proves the forward implication with every characteristic checked.

Conversely in any field of that characteristic the prime field \(\mathbb F_{1657231}\) embeds. The exact matrices and relator replay in the witness theorem define a nontrivial \(SL_2\) representation of this actual quotient, provided \(37\mid d,D-5\). Its actual \(v\)-image is noncentral of exact prime order \(37\), so its projective image remains nontrivial in the larger field. This proves the reverse implication.

## 2. Exact determinant register

The multiplication matrix (columns are \(c^iF_{37}\bmod H,\ i=0,\ldots,7\)) is
\[
\begin{pmatrix}
-543&167&-47&21&10&33&63&102\\
-14861&4467&-1243&583&321&1000&1923&3123\\
50377&-15028&4514&-1264&573&288&937&1821\\
-63714&18814&-6145&545&-3154&-5664&-11619&-18341\\
40356&-11777&4197&386&3655&7109&13929&20103\\
-13705&3950&-1531&-381&-1794&-3539&-6625&-8307\\
2385&-679&284&107&399&780&1375&1331\\
-167&47&-21&-10&-33&-63&-102&-53
\end{pmatrix}.
\]
Its fraction-free elimination uses successive nonzero pivots
\[
 -543,\ 56206,\ 19578116,\ 15636706,\ 3582343009,\
 10027707588,\ -588696006
\]
with no row interchanges and final entry \(1657231\). To reproduce both the polynomial reduction and integer determinant directly:

```python
H=[1,30,-1,-189,311,-218,78,-14,1] # low first
def add(a,b):
    return [(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0)
            for i in range(max(len(a),len(b)))]
def mul(a,b):
    out=[0]*(len(a)+len(b)-1)
    for i,s in enumerate(a):
        for j,t in enumerate(b):
            out[i+j]+=s*t
    return out
def rem(a):
    a=list(a)
    while len(a)>8:
        v=a[-1]; k=len(a)-9
        for i,h in enumerate(H):
            a[k+i]-=v*h
        assert a.pop()==0
    return a+[0]*(8-len(a))
z=[-2,1]
a,b=[2],z
F=add([1],b)
for k in range(2,19):
    a,b=b,add(mul(z,b),[-v for v in a])
    F=add(F,b)
R=rem(F)
assert R==[-543,-14861,50377,-63714,40356,-13705,2385,-167]
cols=[rem([0]*i+R) for i in range(8)]
M=[[col[i] for col in cols] for i in range(8)]
pivots=[]; old=1
for k in range(7):
    p=M[k][k]
    assert p
    pivots.append(p)
    for i in range(k+1,8):
        for j in range(k+1,8):
            u=p*M[i][j]-M[i][k]*M[k][j]
            assert u%old==0
            M[i][j]=u//old
    for i in range(k+1,8):
        M[i][k]=0
    old=p
assert pivots==[-543,56206,19578116,15636706,3582343009,10027707588,-588696006]
assert M[-1][-1]==1657231

```

The fraction-free elimination formula is the usual two-by-two determinantal identity at each pivot; because the matrix has no zero pivot, the final entry is exactly its determinant. All computations are integral and no field search, software group classification, or approximation is used. The actual positive-characteristic witness is a different conclusion than existence of a compact complex representation.
