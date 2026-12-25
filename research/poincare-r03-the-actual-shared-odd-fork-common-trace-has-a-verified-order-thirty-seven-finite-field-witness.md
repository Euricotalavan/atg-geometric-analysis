# The actual shared odd fork common trace has a verified order-thirty-seven finite-field witness

Supply the genuine shared odd three-return planar fork with its exact physical \(j=5\) and common-trace word \(U=s^2v^2s^2\) from the [actual odd marked word theorem](poincare-r03-the-actual-odd-three-return-planar-forks-and-same-corners-have-exact-three-factor-common-trace-words.md). Require its actual rejoin integers to satisfy
\[
                             37\mid d,\qquad D\equiv5\pmod {37}.
\]
Then every genuine marked filling recipient of this same cuff exterior has a homomorphism of its actual group into \(SL_2(\mathbb F_{1657231})\) with an element of order \(37\) in the image, hence has nontrivial fundamental group. In particular it cannot be simply connected. A finite group of order coprime to \(37\) is also impossible, but no claim of infinitude or arbitrary finite-group classification is made in this note. This is a sufficient arithmetic screen for the supplied actual marked rejoin, not an assertion that such a rejoin is always present.

## 1. Exact modulus and the specific two actual cyclic generators

Let \(P=1657231\). For clarity, a short exact prime certificate is
\[
 P-1=2\cdot3\cdot5\cdot37\cdot1493,
 \qquad 23^{P-1}\equiv1\pmod P,
\]
and the residues \(23^{(P-1)/q}\) for the five displayed prime divisors \(q\) are respectively
\[
                 1657230,\ 502428,\ 815543,\ 1193913,\ 309042.
\]
The number \(1493\) is prime: its remainders modulo the primes \(2,3,5,7,11,13,17,19,23,29,31,37\) (all primes up to its square root) are respectively \(1,2,3,2,8,11,14,11,21,14,5,13\). Thus the multiplicative order of \(23\) modulo \(P\) is exactly \(P-1\), as no proper divisor of \(P-1\) can be its order. In particular \(\varphi(P)\ge P-1\), which forces \(P\) prime. This verifies the field rather than merely treating an arbitrary residue ring as a field.

Work with the exact matrices in that field:
\[
 S=\begin{pmatrix}878328&0\\0&609771\end{pmatrix},
 \qquad V=\begin{pmatrix}554333&1\\291235&1428680\end{pmatrix}.
\]
Both determinants are \(1\). Direct modular multiplication gives \(S^5=I\), \(V^{37}=I\), and \(V\ne I\). More strongly \(V\) is noncentral since its upper-right entry is \(1\), so its projective order is \(37\) as well. For the **specified physical** word \(U=s^2v^2s^2\), the image is
\[
 W=S^2V^2S^2
   =\begin{pmatrix}1147751&325782\\988789&1106829\end{pmatrix}.
\]
The signed genuine rejoin relation is
\[
             S W V^5 W^{-1}V=I,
\]
with exact intermediate product
\(S W V^5=\begin{pmatrix}810169&480119\\707550&847062\end{pmatrix}\).
Thus the relator \(s U v^D U^{-1}v\) is killed with its actual signs by this assignment whenever \(D\equiv5\bmod37\), and the true relation \(v^d=1\) is killed whenever \(37\mid d\). The actual \(s^5=1\) is also killed. These are all relations of the genuine group quotient; hence this is a genuine representation of that quotient. The [actual common-trace theorem](poincare-r03-killing-the-actual-planar-cut-fibre-gives-a-marked-cyclic-one-relator-common-trace.md) says this quotient is shared by every actual marked filled recipient, so the nontrivial image transfers to each, as asserted.

## 2. Integer-only replay of the witness

Here is a self-contained arithmetic replay, requiring no numerical tolerance or group library. The table in §1 and these exact modular relations were computed by modular repeated squaring. This code does not enumerate topological occurrences or identify any unknown three-manifold.

```python
p = 1657231
qs = (2, 3, 5, 37, 1493)
assert p-1 == 2*3*5*37*1493
assert 37*37 < 1493 < 39*39
assert all(1493 % t for t in (2,3,5,7,11,13,17,19,23,29,31,37))
assert pow(23,p-1,p) == 1
assert [pow(23,(p-1)//q,p) for q in qs] == [1657230,502428,815543,1193913,309042]
I = (1,0,0,1)
def mul(A,B):
    a,b,c,d=A; e,f,g,h=B
    return ((a*e+b*g)%p,(a*f+b*h)%p,
            (c*e+d*g)%p,(c*f+d*h)%p)
def det(A):
    a,b,c,d=A; return (a*d-b*c)%p
def inv(A):
    a,b,c,d=A
    assert det(A)==1
    return (d,-b%p,-c%p,a)
def mpow(A,n):
    R=I
    while n:
        if n&1: R=mul(R,A)
        A=mul(A,A); n//=2
    return R
S=(878328,0,0,609771)
V=(554333,1,291235,1428680)
assert det(S)==det(V)==1
assert mpow(S,5)==mpow(V,37)==I
assert V[1]==1
W=mul(mul(mpow(S,2),mpow(V,2)),mpow(S,2))
assert W==(1147751,325782,988789,1106829)
assert mul(mul(S,W),mpow(V,5))==(810169,480119,707550,847062)
assert mul(mul(mul(mul(S,W),mpow(V,5)),inv(W)),V)==I

```
