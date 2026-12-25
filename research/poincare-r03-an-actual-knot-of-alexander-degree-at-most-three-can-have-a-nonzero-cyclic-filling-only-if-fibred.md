# An actual knot of Alexander degree at most three can have a nonzero cyclic filling only if fibred

Supply a genuine positive-genus knot \(K\) in an oriented SU(2)-cyclic integral homology sphere with genuine irreducible boundary-injected exterior, and use its actual preferred coordinates. Let \(d\le3\) be the Laurent degree of the symmetrically normalized actual Alexander polynomial \(\Delta\), allowing \(d=0,\Delta=1\). Then:

* Preferred zero admits an irreducible SU(2) representation if the true determinant is nonunit, if the true mod-two polynomial has a repeated tetrahedral factor, or if the true polynomial has no unit-circle root. The remaining preferred-zero cases are explicitly left open by this proof.
* Any nonzero cyclic preferred filling must be root-regular at its true adjoint cover order, and the actual knot is genuinely fibred with \(g=d\). Its normalized polynomial is one of \(t^{-1}\Phi_6,\ t^{-2}\Phi_{10},\ t^{-3}\Phi_6\Phi_{12},\ t^{-3}\Phi_{14}\); the absolute actual filling slope is at least \(2g-1\).
* In particular, a genuine nonfibred exterior under these hypotheses has no nonzero nonmeridional cyclic slope, and no cyclic preferred zero under any of the preceding zero tests. Every genuine nonfibred case with \(d\le1\) satisfies one of these zero tests. If \(\Delta=t^{-2}\Phi_{12}=t^2-1+t^{-2}\), the same conclusion holds without separately assuming nonfibredness.

No sufficiency or actual knot recognition from any normalized polynomial is claimed. The degree bound is not a supplied upper bound on the genus of a Seifert surface; the construction for the determinant-one resonant row explicitly allows the true Alexander presentation matrix to be singular modulo two.

## 1. Exact root and determinant alternatives

A cyclotomic factor of the actual integer polynomial \(t^d\Delta(t)\) has \(\varphi(m)\le6\). The possible \(m>1\) are exactly \(2,3,4,5,6,7,8,9,10,12,14,18\). For completeness, every prime divisor satisfies \(\ell-1\le6\), so \(\ell\in\{2,3,5,7\}\); \(\ell^{a-1}(\ell-1)\le6\) leaves powers \(2,4,8,3,9,5,7\). Multiplying distinct prime-power factors in the Euler function leaves the displayed options, and \(m=1\) is excluded by \(\Delta(1)=1\). No prime-power factor survives because \(\Phi_{\ell^j}(1)=\ell\) and \(\Delta(1)=1\). Hence the only possible actual root orders and their \(-1\) values are
\[
\begin{array}{c|rrrrr}
 m&6&10&12&14&18\\\hline
 \Phi_m(-1)&3&5&1&7&3 .
\end{array}
\]

Consider a genuine nonzero reduced slope \(n/q\) with \(q>0\) and write \(N=|n|/\gcd(|n|,2)\). If there is a root at a genuinely sampled \(N\)-th root of unity, one of these even orders divides \(N\). Thus \(n\) is even and \(4\mid n\). If the genuine determinant \(|\Delta(-1)|>1\), the [actual binary-dihedral filling theorem](poincare-r03-an-actual-integral-homology-sphere-knot-with-nonunit-determinant-has-a-binary-dihedral-representation-at-every-four-divisible-numerator.md) then supplies a nonabelian SU(2) representation of this specific actual filling.

If the actual determinant is one and \(\Delta\) has a root of unity, the table forces \(\Phi_{12}\) as a factor: any other would have a nonunit integer \(-1\) value dividing the actual determinant. Divide by the **centered** factor \(t^{-2}\Phi_{12}\); the quotient is an integral reciprocal Laurent polynomial of degree at most one, normalized to be one at one and with determinant of magnitude one by multiplicativity. It is of the form \(a(t+t^{-1})+1-2a\). Its \(-1\) value \(1-4a\) has absolute value one only for \(a=0\). Thus the polynomial is exactly \(t^{-2}\Phi_{12}\). Its sampled degeneration means \(12\mid N\), hence \(24\mid n\). The [actual all-surface binary tetrahedral theorem](poincare-r03-an-actual-repeated-mod-two-tetrahedral-alexander-factor-forces-binary-tetrahedral-filling-images-without-a-leading-coefficient-guard.md) applies because the genuine mod-two normalized polynomial is \(t^2+1+t^{-2}\). It sends the actual meridian to an order-three element and the actual preferred longitude to one, so gives an irreducible SU(2) representation at that specific actual slope (\(3\mid n\)). This is valid regardless of the actual Seifert genus. Therefore **every** root-degenerate nonzero case is genuinely noncyclic.

## 2. Root-regular rank and the actual fibre

If a nonzero actual filling is cyclic, it is thus root-regular. The genuine adjoint-kernel covers are rational homology spheres by [the actual cyclic-cover calculation, §1](poincare-r03-every-actual-small-nonzero-cyclically-finite-surgery-on-a-positive-genus-knot-in-a-casson-zero-rank-one-homology-sphere-has-an-irreducible-su2-representation.md#1-a-genuine-su2-abelian-filling-and-the-seifert-genus), before any small-slope assumption is used in that proof: their degrees divide \(N\); the actual connected meridian cover has rational first Betti number one by Alexander regularity, and the true lifted meridian slope projects to \(n[\mu]\ne0\), killing that direction. [Baldwin–Sivek, Theorem 4.6](https://arxiv.org/pdf/1611.05629#page=35) and actual homology order then make this genuine filling an instanton L-space. The genuine old cap has rank one by the same theorem, since its only representation is trivial. The [actual rational rank-one L-space theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) gives genuine fibredness, \(d=g\), coherent alternating coefficients and actual slope magnitude at least \(2g-1\).

In particular the genuine Alexander grading \(g-1\) of the fibre is nonzero by [Baldwin–Sivek, Theorem 1.7](https://arxiv.org/pdf/1801.07634#page=3). Its ambient exception is a connected sum of \(2g\) copies of \(S^1\times S^2\), impossible for the genuine integral homology sphere. This grade has dimension one by the actual coherent chain, so its Alexander coefficient is the alternating top-minus coefficient \(-1\), not zero. Exactly the support enumeration of [the actual small-genus limit theorem, §1](poincare-r03-an-actual-positive-genus-at-most-three-knot-over-an-su2-cyclic-homology-sphere-has-only-integral-cyclic-accumulation-limits.md#1-exact-actual-alexander-support) now applies (that enumeration uses only this support and the fibre, not the infinitude of slopes). This gives the four indicated possibilities and excludes \(\Phi_{12}\) itself, whose \(g-1\) coefficient would vanish when \(g=2\).

## 3. Exact preferred-zero tests and the honest residual

At actual preferred zero the marked binary-dihedral theorem applies if \(|\Delta(-1)|>1\), and the marked binary-tetrahedral theorem applies if \(Q_0(t)^2\mid\Delta(t)\bmod2\) for \(Q_0(t)=t^2+t+1\). Both give an actual preferred-longitude-killing irreducible representation. The [actual unit-root-free preferred-zero theorem](poincare-r03-an-actual-unit-root-free-knot-exterior-over-an-su2-cyclic-homology-sphere-has-an-irreducible-preferred-zero-representation.md), which uses the actual irreducible boundary-injected exterior over the genuine SU(2)-cyclic original, covers the case with no roots anywhere on the entire unit circle. These are sufficient zero tests; absence of a *root of unity* alone is not the last test.

In the determinant-one part they can be checked explicitly for every such genuine low-degree polynomial. Write
\[
 \Delta=a(t^3+t^{-3})+b(t^2+t^{-2})+c(t+t^{-1})+d_0,\qquad a,b,c,d_0\in\mathbb Z .
\]
The two normalizations give \(d_0=1-2(a+b+c)\) and \(\Delta(-1)=1-4(a+c)\). Since \(|\Delta(-1)|=1\), necessarily \(c=-a\). In the coordinate \(s=t+t^{-1}\) this reads
\[
                       \Delta=1+(s^2-4)(as+b).
\]
Modulo two it is \(1+s^2(as+b)\). At the roots of \(Q_0\), \(s=1\) and the derivative of \(s=t+t^{-1}\) is nonzero in characteristic two. The root is present there exactly when \(a+b\) is odd, and repeated exactly when additionally \(a\) is even (the derivative in \(s\) is \(as^2\)). Thus the actual tetrahedral preferred-zero test is exactly the parity condition \(a\) even, \(b\) odd in this determinant-one family.

On the true unit circle \(s\in[-2,2]\). The polynomial has no circle root exactly when
\[
                M=\max_{0\le x\le2}(4-x^2)(|a|x+b)<1.
\]
Indeed the function \((4-s^2)(as+b)\) is zero at both endpoints, and its true maximum is the displayed maximum by choosing the sign of \(s\) for each \(|s|=x\). Its continuous range contains \(1\) exactly when \(M\ge1\). This maximum is fully explicit: set \(A=|a|\); if \(A=0\), \(M=\max(0,4b)\), and if \(A>0,\ b\le-2A\), \(M=0\). Otherwise it is the value at the unique positive derivative root
\[
                         x_*=\frac{-b+\sqrt{b^2+12A^2}}{3A}\in(0,2)
\]
(the derivative \(4A-2bx-3Ax^2\) is positive at zero, negative at two, and has one positive root). When \(d\le1\), determinant one forces \(a=b=c=0\), so this is the root-free case. For \(\Phi_{12}\) the actual parity test gives preferred zero as asserted. The remaining determinant-one rows with \(M\ge1\) and without this parity match are not covered at zero. For example the formal polynomial \(2(t^2+t^{-2})-3\) has determinant one and no root of unity, but has actual algebraic unit-circle roots as a polynomial (\(s^2=7/2\), not a rational algebraic integer for a torsion \(t\)); it illustrates why the exact condition is necessary for this argument, not a claim that a knot with a cyclic zero has been found.
