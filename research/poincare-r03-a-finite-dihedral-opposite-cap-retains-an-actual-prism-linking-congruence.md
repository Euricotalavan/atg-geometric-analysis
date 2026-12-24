# A finite dihedral opposite cap retains an actual prism linking congruence

In the actual order-five four-sector residue, suppose the finite noncyclic opposite auxiliary \(X_H\) has a genuine dihedral rotation projection in its spherical action. This is the spherical projection of the physical auxiliary; a bare abstract dihedral quotient is enough for the [dihedral word test](poincare-r03-an-actual-dihedral-opposite-quotient-has-an-exact-order-five-alternating-screen.md) but is not substituted for this geometric hypothesis. Write \(n=|H_1(X_H)|\), and take the actual original filling \(Y=Z(\mu)\) to be an integral homology sphere. The genuine oriented opposite cap is a prism manifold \(P(k,q)\), with \(k>1\) odd, \(\gcd(k,q)=1\), and \(n=4|q|\). There is an explicitly identified surgery meridian \(y\) generating its first homology. In the actual projection \(\mu_H=h\,y\), with \(h\) a unit modulo \(n\), one has the signed necessary condition
\[
               5h^2(2q-k)\equiv -\epsilon\,\operatorname{sgn}(q)\pmod{4|q|}.
\]
Here \(\epsilon\) is the actual sign of the integral surgery slope \(\sigma=\epsilon\,5n\,\mu+\lambda\) on the original \(Y\), in the conventions of the [order-five linking register](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md). In a simply connected original output it is also necessary that \(5\nmid k\). None of these tests is sufficient for original simple connectivity or even for realization of a proposed marked chart.

## 1. Identify the actual oriented prism and its surgery generator

As in the first paragraph of the [finite auxiliary argument](poincare-r03-a-finite-odd-charge-opposite-cap-in-the-order-five-residue-is-a-binary-icosahedral-product.md#1-a-genuine-spherical-cap-gives-actual-rotation-quotients), the two true surviving auxiliary groups give irreducibility, and genus-two hyperelliptic finite-group recognition provides the actual spherical cap without recognizing the original \(Y\). This part of the recognition does not use odd charge. By [Scott, Theorems 4.10–4.11 and the Hopf descriptions immediately after them, PDF pp. 55–56](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=55), after choosing the appropriate Hopf fibration the cyclic projection acts fiberwise and the dihedral rotation group \(D_{2k}\) acts on its base sphere. Thus the physical quotient has an oriented Seifert fibration over \(S^2(2,2,k)\), including Scott's coupled index-two dihedral case. Its dihedral projection is onto. The cyclic original \(H_1(X_H)\) rules out even \(k\), for then the actual rotation quotient abelianizes to \(C_2^2\).

Normalize the two order-two Seifert fractions to \(1/2,1/2\). Changing the third numerator by a multiple of \(k\) absorbs the integer Seifert coordinate into the value \(q\), giving the oriented convention \((-1;(2,1),(2,1),(k,q))\) of [Ballinger–Ni–Ochse–Vafaee, *The prism manifold realization problem II*, Introduction and Figure 1A, PDF pp. 2, 7](https://www.its.caltech.edu/~yini/Published/Prism2.pdf#page=7). This normalizes the actual cap, not just its underlying group, and keeps its orientation; \(q\) is signed. The actual \(q\) cannot be zero since \(k>1\) and the third numerator is relatively prime to \(k\). Figure 1A gives the rational linking matrix in the standard positively linking leaf orientations
\[
 A=\begin{pmatrix}
 -1 & 1&1&1\\
 1&-2&0&0\\
 1&0&-2&0\\
 1&0&0&-k/q
 \end{pmatrix}.
\]
The actual homology relations are its rows after scaling the last row by \(q\); this expresses each true attached meridian in the exterior meridian basis. The central Schur complement of the leaves is \(q/k\). Consequently the absolute determinant of the integral relation matrix is \(4|q|\), as asserted.

Let \(y\) be the first \(-2\)-leaf's positively oriented surgery meridian. The inverse matrix on that entry is \(-1/2+k/(4q)\). The oriented linking form on the actual meridians is \(-A^{-1}\) modulo one: this is [Przytycki–Yasuhara, Corollary 1.2, PDF p. 6](https://arxiv.org/pdf/math/0111203#page=6), applied to parallel copies with zero pre-surgery mutual linking and the common unit leaf linking vector. Thus
\[
                 \ell_{X_H}(y,y)=\frac{2q-k}{4q}\pmod1 .
\]
Its denominator has exact absolute value \(4|q|\) because \(k\) is odd and prime to \(q\). Since the order of a class must be divisible by the denominator of its self-pairing, \(y\) generates. This step identifies a genuine geometric generator; any orientation-preserving transport of the surgery diagram to the actual cap can be used, with \(h\) measured in the resulting basis.

## 2. Compare the genuinely projected original slope

The original \(\mu\) on the actual distance-one pair projects onto the two connected-sum linking summands of \(Z(\sigma)=L(5,2)\#X_H\). By the [signed order-five register](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md), its true \(X_H\)-component generates \(H_1(X_H)\); its self-pairing is \(-\epsilon\,5^{-1}/n\) with inverse taken modulo \(n\). Indeed the full \(\mu\) has self-pairing \(-1/(\epsilon 5n)\); projecting by an integer congruent to \(0\) modulo five and \(1\) modulo \(n\) gives precisely the displayed component and pairing. Since \(n\) is prime to five, comparing with \(h^2(2q-k)/(4q)\) proves the claimed signed congruence. Its single sign is fixed by the actual global orientation and slope, not chosen separately at individual primes. The genuine dihedral quotient \(D_{2k}\) in the first section also gives the earlier finite \(A_5\) obstruction whenever \(5\mid k\).

For instance \(P(9,17)\) passes \(n\equiv2,3\pmod5\) and \(5\nmid k\), but it cannot occur in this chart: reducing the new congruence modulo 17 gives \(6h^2\equiv\pm1\). Here \(6\) is nonsquare and both \(1,-1\) are squares modulo 17. This is a linking obstruction on the real cap despite the trivial particular projective dihedral word quotient at \(k=9\).
