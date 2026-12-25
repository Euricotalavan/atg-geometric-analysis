# Six actual even four-return six-word residue families have full projective linear quotients

Supply the genuine shared **even four-return both-annular** nonprimitive planar chart with its real positive mechanical-gap condition and true directed span sum \(B=-1\) in the lower-to-upper direction of the [actual both-annular word theorem](poincare-r03-the-actual-both-annular-planar-guide-has-a-marked-terminal-band-and-cyclic-common-trace-word.md). Then the [actual four-return contact-pattern theorem](poincare-r03-the-actual-even-four-return-annular-guide-has-a-two-hit-minimum-and-two-marked-intermediate-patterns.md) puts it in the physical \((1,3)\) row, with \(k=3\), even \(j\), \(\gcd(j,3)=1\), and the unique intermediate annular interval spanning in the negative direction. The first \(a\)-free excursion when read from \(p'\) to \(p\) has opposite-cuff ends, so its exit is wall \(1\) and the actual span is \(1\to0\). The other possible \((2,2)\) row would have its first \(a\)-free excursion on the same cuff, hence positive span if it spans; that row is not considered here.

Let \(\sigma\in\{-1,1\}\) be the actual sign giving \(\ell^{-1}\equiv3\sigma\bmod j\) for the true section exponent, and \(d,D\) the real rejoin integers. For each row of the following register, if its indicated actual congruences hold, every marked filling of this same cuff has a quotient \(PSL_2(\mathbb F_P)\), hence **infinite fundamental group**.

| \(P\) | \(\sigma\) | requirement on actual \(j\) | requirement on actual \(d\) | actual \(D\) residue |
|---:|---:|---:|---:|---:|
| 13 | -1 | \(13\mid j\) | \(7\mid d\) | \(5\bmod 7\) |
| 13 | -1 | \(7\mid j\) | \(13\mid d\) | \(11\bmod 13\) |
| 17 | 1 | \(8\mid j\) | \(9\mid d\) | \(7\bmod 9\) |
| 17 | -1 | \(8\mid j\) | \(17\mid d\) | \(6\bmod 17\) |
| 19 | 1 | \(5\mid j\) | \(19\mid d\) | \(16\bmod 19\) |
| 19 | 1 | \(10\mid j\) | \(19\mid d\) | \(8\bmod 19\) |

These are six explicit sufficient screens on genuine marks, not a complete classification of possible finite-field representations and not an assertion that any particular numerical chart occurs. The actual determinant and coprimality constraints remain in force.

## 1. The marked relation and exact finite register

From the exact actual both-annular theorem,
\[
 Q=(C_j*C_d)/\langle\!\langle
                    s v^{-1}s^\ell v^D s^{-\ell}v^2\rangle\!\rangle.
\]
Set \(x=s^\ell,\ y=v\), a genuine cyclic generator change, since \(\ell\) is a unit modulo \(j\), inverse \(s=x^{3\sigma}\). Thus the exact relator becomes
\[
                              x^{3\sigma} y^{-1}x y^D x^{-1}y^2.
                                                                  \tag{1}
\]
The presentation is perfect because its abelianization is \(C_j\oplus C_d\) modulo the vector \((1,D+1)\), which generates the group by the genuine \(\gcd(j,d)=\gcd(d,D+1)=1\). This also follows directly from its actual common-trace origin.

Use the following explicit determinant-one matrices \(X,Y\) over each indicated prime field, in the same row order as the register. A tuple lists the two matrix rows consecutively. The integers \(n,m,e\) are the orders and residue conditions \(n\mid j,\ m\mid d,\ D\equiv e\bmod m\) of that row.

| \(P,\sigma,n,m,e\) | \(X\) | \(Y\) | lift of (1) at \(D=e\) | noncentral matrix \(C\) of trace \(+2\) or \(-2\) |
|---|---|---|---|---|
| 13,-1,13,7,5 | (0,12,1,2) | (2,1,7,4) | \(I\) | \(X\) |
| 13,-1,7,13,11 | (0,12,1,6) | (0,2,6,2) | \(-I\) | \(Y\) |
| 17,1,8,9,7 | (0,16,1,5) | (1,14,2,12) | \(I\) | \(XYX^2Y^4=(13,5,5,2)\) |
| 17,-1,8,17,6 | (0,16,1,5) | (0,3,11,15) | \(-I\) | \(Y\) |
| 19,1,5,19,16 | (0,18,1,5) | (0,3,6,17) | \(I\) | \(Y\) |
| 19,1,10,19,8 | (0,18,1,6) | (1,0,17,1) | \(I\) | \(Y\) |

Their projective orders are exactly \(n,m\); the signed relator values and the specified noncentral matrices were computed by exact modular multiplication and repeated squaring. The central signs in (1) are allowed because we are constructing the **projective** representation. A short reproducible integer-only verification, including the specified noncentral test, is:

```python
rows=[
 (13,-1,13,7,5,(0,12,1,2),(2,1,7,4),1,(1,0,0,0)),
 (13,-1,7,13,11,(0,12,1,6),(0,2,6,2),-1,(0,1,0,0)),
 (17,1,8,9,7,(0,16,1,5),(1,14,2,12),1,(1,1,2,4)),
 (17,-1,8,17,6,(0,16,1,5),(0,3,11,15),-1,(0,1,0,0)),
 (19,1,5,19,16,(0,18,1,5),(0,3,6,17),1,(0,1,0,0)),
 (19,1,10,19,8,(0,18,1,6),(1,0,17,1),1,(0,1,0,0))
]
I=(1,0,0,1)
for p,s,n,m,e,X,Y,sign,cword in rows:
    minus=(p-1,0,0,p-1)
    def mul(A,B):
        a,b,c,d=A; f,g,h,i=B
        return ((a*f+b*h)%p,(a*g+b*i)%p,
                (c*f+d*h)%p,(c*g+d*i)%p)
    def inv(A):
        a,b,c,d=A
        assert (a*d-b*c)%p==1
        return (d,(-b)%p,(-c)%p,a)
    def power(A,k):
        if k<0: A,k=inv(A),-k
        R=I
        while k:
            if k&1: R=mul(R,A)
            A=mul(A,A); k//=2
        return R
    inv(X);inv(Y)
    assert power(X,n) in (I,minus) and power(Y,m) in (I,minus)
    assert all(power(X,i) not in (I,minus) for i in range(1,n))
    assert all(power(Y,i) not in (I,minus) for i in range(1,m))
    R=I
    for A,k in ((X,3*s),(Y,-1),(X,1),(Y,e),(X,-1),(Y,2)):
        R=mul(R,power(A,k))
    assert R==(I if sign==1 else minus)
    a,b,c,d=cword
    C=mul(mul(mul(power(X,a),power(Y,b)),power(X,c)),power(Y,d))
    assert C not in (I,minus) and (C[0]+C[3])%p in (2,p-2)

```

Therefore for any row whose actual marked congruences hold, send the true \(x,y\) in (1) to the projective classes of \(X,Y\). Their orders divide \(j,d\), respectively, and \(Y^D=Y^e\) projectively. The actual relator holds projectively. It follows that these exact two matrices, not an arbitrary pair chosen after forgetting the \(a\)-sign, define a nontrivial homomorphism of the actual marked quotient.

## 2. Their images are full, and actual finite groups are excluded

In every row the displayed word \(C\) is noncentral with trace \(2\) or \(-2\). Thus \(C^2\) is a nonidentity unipotent, by Cayley–Hamilton and odd characteristic. Its projective image has a unique fixed line over the prime field. At least one of the two actual generator images \(X,Y\) must move that line: if both preserved it the projective image of \(Q\) would lie in a triangular solvable group, contradicting the nontriviality and perfectness just established. Conjugating \(C^2\) by a generator that moves its fixed line therefore gives a second nonidentity unipotent on a distinct line in the subgroup generated by \(X,Y\). By taking the basis of those two fixed lines, each elementary unipotent family is generated by its one nonzero parameter because this is a prime field. The [explicit two-transverse-unipotent argument](poincare-r03-the-actual-odd-fork-finite-field-witness-generates-the-full-special-linear-group.md#2-generate-the-full-group-using-the-prime-field) now gives all of \(SL_2(\mathbb F_P)\) in this lifted matrix subgroup. Projectivizing proves that the actual homomorphism of \(Q\) is onto \(PSL_2(\mathbb F_P)\).

Every genuine marked filling recipient of this cuff has the actual simultaneous group quotient \(Q\), so each has that same projective special-linear quotient. But the [actual finite three-manifold group obstruction](poincare-r03-a-finite-orientable-three-manifold-group-cannot-surject-onto-a-prime-field-projective-linear-group-above-five.md) proves that a finite group of a closed oriented three-manifold cannot surject onto \(PSL_2(\mathbb F_P)\) for any prime \(P>5\). All six rows have \(P>5\). Thus these actual marked fillings necessarily have infinite fundamental group. This reasoning uses the full projective quotient and its true Borel normalizer obstruction, not the mere existence of a nontrivial finite image.