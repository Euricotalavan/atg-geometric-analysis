# The actual cyclic branched homology orders of a negative invariant knot have an exact parity square class

**R611 — all-degree derivative of the genuine half-Alexander norm.** Retain the same actual negative-invariant knot, its genuine marked cyclic branched covers \(Q_n\), and the integral normalized quotient polynomial \(P(s)=F(s-s^{-1})\) of [the actual half-Alexander theorem](poincare-r03-every-actual-negative-invariant-knot-in-an-integral-homology-sphere-has-a-marked-integral-half-alexander-norm-and-sum-of-squares-determinant.md). Here
\[
                \Delta_K(s^2)=P(s)P(-s),\qquad
                P(s)=P(-s^{-1}),\qquad F(0)=1.
\]
Write \(D=|\Delta_K(-1)|=\Delta_K(-1)>0\) for its actual odd determinant in that normalized convention. For **every** \(n\ge1\) there is a specific integer \(c_n\), given by the actual polynomial orbit product below, such that the resultant of the true branched Alexander presentation is
\[
 \displaystyle R_n=\prod_{t^n=1}\Delta_K(t)=
 \begin{cases}
       c_n^2,& n\ \text{odd},\\
       D\,c_n^2,& n\ \text{even}.
 \end{cases}
\]
If \(c_n=0\), then the actual \(H_1(Q_n;\mathbb Z)\) is infinite. Otherwise its exact finite order is the positive integer on the indicated right-hand side. In particular every finite homology order in the actual even cyclic branched tower has the same square class as the actual determinant \(D\), whereas every finite odd-degree order is an integer square. Because \(D\) is a sum of two squares by the actual norm theorem, every finite order in either parity is a sum of two squares. This is a square-class-of-orders statement, not a group identification, especially in even degree. For every prime-power degree \(n=\ell^k\) the actual first homology is finite and its order is prime to \(\ell\).

## Proof

The actual marked chain and meridional filling calculation in [the odd-degree homology and linking theorem, §1](poincare-r03-every-actual-odd-degree-branched-cap-of-a-negative-invariant-knot-has-square-finite-homology-and-paired-odd-primary-linking-summands.md#1-actual-meridian-filling-and-cyclic-alexander-module) applies at every \(n\): it identifies the actual \(H_1(Q_n)\) with \(A/(t^n-1)A\), where \(A\) is the genuine integral Alexander module of the actual knot exterior. It also proves that if \(R_n=0\) this group is infinite, and if nonzero its exact finite order is \(|R_n|\). These conclusions use the actual cyclic exterior cover and the primitive lifted meridian; there is no arbitrary branched ambient transfer.

For each \(t^n=1\) the two square roots \(s,-s\) are both in the set \(\mathcal S_n=\{s\in\mathbb C:s^{2n}=1\}\). The actual squared-variable norm identity therefore makes the resultant
\[
                           R_n=\prod_{s\in \mathcal S_n}P(s).
\]
The involution \(I(s)=-s^{-1}\) permutes this finite root set, because \(2n\) is even, and the actual \(P\) is invariant under \(I\). Put \(z(s)=s-s^{-1}\); two root values give the same \(z\) exactly when they are equal or are in one such involution orbit. Indeed
\[
                     z(s)-z(u)=(s-u)(1+(su)^{-1}),
\]
whose vanishing says \(u=s\) or \(u=-s^{-1}\). Thus the value \(F(z(s))=P(s)\) is constant on each orbit and the distinct values of \(z\), not an unmarked choice of one square root per \(t\)-value, correspond exactly to the actual root-set orbits. The singleton orbits satisfy \(s^2=-1\), hence are precisely \(i,-i\) when \(n\) is even, since \(i^{2n}=(-1)^n\), and there are no singleton orbits for odd \(n\).

Let \(\mathcal Z_n\) be the set of distinct numbers \(z(s)\) for the two-element orbits in \(\mathcal S_n\). Every such value is an algebraic integer, being a difference of two algebraic-integer roots of unity. The set is Galois-invariant, since the full set of roots is Galois-invariant, both \(I(s)\) and \(z(s)\) commute with every Galois automorphism, and the set of singleton roots, if present, is Galois-invariant as well. Therefore the exact finite product
\[
                              c_n=\prod_{z\in\mathcal Z_n}F(z)
\]
is a rational algebraic integer, hence an integer (empty product one). This is independent of a choice of orbit representatives, since \(z\) is identical on an orbit. Each of these two-element orbits contributes \(F(z)^2\) to \(R_n\). In even degree the two singleton factors contribute exactly
\[
                         P(i)P(-i)=\Delta_K(-1)=D
\]
by the normalized true norm. In odd degree those factors are absent. This proves the displayed all-degree integer square-class identity. Its right side is nonnegative, and if \(c_n\ne0\) it is positive, so the absolute-value convention in the actual homology formula causes no extra sign. If \(c_n=0\), the nonzero \(D\) in even degree cannot conceal the zero and \(R_n=0\) indicates exactly the infinite group case. Since \(D=A^2+B^2\) for integers \(A,B\), the even finite order is \((c_nA)^2+(c_nB)^2\); the odd order is the square plus a zero square. In particular at every prime congruent to three modulo four, the valuation of every such finite homology order is even.

For the prime-power assertion one can use the same true integral Alexander presentation directly and reduce it modulo \(\ell\). If \(n=\ell^k\), the cyclic coefficient ring becomes
\[
                 \mathbb F_\ell[t]/(t^n-1)
                       =\mathbb F_\ell[t]/(t-1)^n .
\]
This is a local Artinian ring whose residue evaluation is at \(t=1\). The determinant of the actual Seifert presentation \(V-tV^T\) is a Laurent unit times \(\Delta_K(t)\), with latter value \(1\) at \(1\). (The Laurent variable remains a unit in this local ring.) Thus its determinant reduces to a unit there. The actual square presentation is invertible over this ring by the adjugate identity, so \(H_1(Q_n;\mathbb Z)\otimes\mathbb F_\ell=0\). Since the actual group is finitely generated abelian, this excludes both a free part and any \(\ell\)-primary torsion. Therefore its finite order is coprime to \(\ell\). This last argument needs no claim that the actual branched recipient is simply connected or a homology sphere. The genuine odd-primary linking splitting in the odd-degree case is a separate additional assertion of the cited odd-degree theorem, and is not inferred from this square class of orders. \(\square\)
