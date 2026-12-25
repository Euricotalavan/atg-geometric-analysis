# The actual Alexander norm bounds both marked opposite-lid intersections, and the Alexander-unit rim is unique

Keep the fixed actual \(P(p,q)\), \(p\ge2\), \(0<q<p\), \(\gcd(p,q)=\gcd(p,q-1)=1\) (so \(p\) is odd), its old four-holed \(S\), paired lips and natural square triod of the [general actual Fox roster](poincare-r03-the-alexander-polynomial-of-a-general-actual-opposite-lid-cut-companion-gives-an-exact-roster-of-at-most-p-marked-simple-rims.md). Use the true pillowcase basis \(J,C_0\), whose lifts are the genuine natural product-lid seam \(aa'\) and the genuine paired reference \(c_0=ab_*\), respectively. This \(J\) is the natural product-lid seam, not the exceptional pants-book binding seam in the alternative triod. For a genuine paired \(c\) write \(\Delta=\Delta_{R[c]}\), up to Laurent unit, and \(\|\Delta\|_1\) for the sum of the absolute values of its Laurent coefficients. Then
\[
                   i_S(c,J),\ i_S(c,c_0)\ \le\ 2\|\Delta\|_1 .
\]
In particular the only possible paired rim with unit Alexander polynomial is \(c_0\). Such a rim occurs exactly at \(q=2\) or \(q=2^{-1}\bmod p\), and in that event the actual \(R[c_0]\) is a solid torus. This identifies the unique actual unoriented paired solid-torus rim at the two residues, not an arbitrary other cap disk or slope.

## 1. Bound the two signed components of the actual lifted rim

Use \(t=T^p\) and \(A=1+T+\cdots+T^{p-1}\). The actual derivative \(F=\partial_y(w_R)\) equals \(A\Delta\) up to \(\pm T^m\). For any fixed residue \(r\bmod p\), each one of the monomials of \(\Delta\) contributes to exactly one monomial in residue \(r\) of \(A\Delta\), as there are exactly \(p\) consecutive monomials in \(A\), one in each residue. Thus the \(\ell^1\) coefficient norm of each residue polynomial \(F_r(t)\) is at most \(\|\Delta\|_1\), also after the actual Laurent unit.

Write \(D=D_{b_*}\) and \(E=D_{a'}\) in the old \(S\)-Fox column. In any residue other than \(r_0=q-1\), the only actual column is \(U_rD\), where \(U_r\) is a signed monomial. Consequently \(|D(-1)|\le\|\Delta\|_1\). At the exceptional residue the exact lower coefficient is \(L_{r_0}=-(1-t^{-1})\), so \(|L_{r_0}(-1)|=2\); the upper coefficient still has magnitude one there. Hence
\[
                 2|E(-1)|\le \|\Delta\|_1+|D(-1)|\le2\|\Delta\|_1 .
\]
The actual lift vector in the capped cycle lattice is \(D_a(-1),E(-1),D(-1)\), and in the actual basis \(J=(1,-1,0),C_0=(1,0,-1)\) its coordinates are \((-E(-1),-D(-1))\). The usual actual pillowcase determinant doubles the coordinate intersections downstairs, giving the claimed bound. Since \(E(1)=0\) for the true paired pants and \(D(1)=\pm1\), also \(E(-1)\) is even and \(D(-1)\) is odd. When \(\|\Delta\|_1=1\), these bounds force \(E(-1)=0,\ D(-1)=\pm1\). This is exactly the real simple rim \(c_0\), by its true marked slope. No formal column is assumed realizable here.

## 2. The exact arithmetic of the unit reference

The actual square triod gives the word \(xB^{-1}\) of the genuine paired \(c_0\), so \(\partial_y((c_0)_R)=-\partial_y B\). The polynomial is a unit exactly when the \(p\) positive monomials of \(\partial_y B\) occupy \(p\) consecutive exponents. The [actual upper edge heights](poincare-r03-a-general-actual-opposite-lid-cut-companions-alexander-polynomial-determines-its-unique-marked-simple-rim.md#1-the-true-upper-edge-heights-and-the-only-possible-phase-shifts) are, up to the common additive \(q-1\),
\[
                     s_j=j+(-qj\bmod p),\qquad j=1,\ldots,p .
\]
Here \(s_p=p\) and \(s_{p-j}=2p-s_j\) for \(1\le j<p\). Thus being consecutive forces \(\min_j s_j\ge(p+1)/2\). The index \(j=1\) gives \(q\le(p+1)/2\). If \(3\le q\le(p-1)/2\), take \(k=\lfloor p/q\rfloor\ge2\) and \(r=p-qk\in\{1,\ldots,q-1\}\). Then \(s_k=k+r\), and
\[
                   2(k+r)<p+1
\]
because \((q-2)k>r-1\). This is a contradiction. The only remaining values are \(q=2\) and \(q=(p+1)/2=2^{-1}\pmod p\).

At \(q=2\), the \(s_j\) for \(j=1,\ldots,(p-1)/2\) are \(p-j\) and for \((p+1)/2\le j<p\) they are \(2p-j\). Together with \(s_p=p\) these are the interval \([(p+1)/2,(3p-1)/2]\). For \(q=(p+1)/2\), the even indices \(j=2i\) with \(1\le i\le(p-1)/2\) give \(s_j=p+i\), while the odd indices \(j=2i+1<p\) give \(s_j=(p+1)/2+i\); the same interval results. Thus the actual reference \(c_0\) at each residue has unit polynomial. Conversely, at either residue the [positive real solid-torus construction](poincare-r03-at-either-allowed-foot-residue-an-actual-opposite-lid-has-a-paired-cut-with-a-solid-torus-companion.md) supplies at least one actual paired rim with genuine solid-torus companion, which necessarily has unit polynomial. Section 1 identifies that actual rim as \(c_0\); therefore this specific \(R[c_0]\) is truly solid. This last implication compares actual rims, not abstract fundamental groups with determinant one.
