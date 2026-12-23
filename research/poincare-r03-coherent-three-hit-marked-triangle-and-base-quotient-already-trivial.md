# In the actual coherent order-five chart, killing the opposite regular fibre loses all obstruction

Keep the original simply connected least-genus-three connected four-cuff planar chart with chosen true lens \(N_A=L(5,2)\), genuine infinite opposite of cone type \(S^2(2,3,p)\), and the actual \((2,3)\) opposite disk with the three \(b\)-bank hits coherent. In the simultaneous sector marks, its genuine base quotient has the triangle presentation below. If \(3\nmid p\), the one-relator quotient obtained by taking that **base** and adding the actual old meridian relation is already trivial. Thus this base-only group cannot supply a nontrivial quotient obstruction for the surviving coherent cases. It is not the full opposite group or the full unfilled exterior group.

## 1. The coherent marked base generators, including the product relation

In the [actual coherent sector theorem](poincare-r03-infinite-order-five-coherent-three-hit-excludes-cone-multiple-of-three.md), §§1 and 3, the genuine two sector core loops \(\gamma,\eta\) are based simultaneously by the same actual closing-sphere stems. They generate \(\pi_1(N_B)\) by the genuine dual cap handlebody. The true \(E\)-disk gives \(\gamma^2\eta^3=1\), and the real final \(b\)-sector core \(\eta\) projects to a generator of order three at the actual cone-three fibre. So in the actual base triangle group the two images \(g,h\) generate, \(g^2=h^3=1\), and \(g\ne1\) by infinitude. Thus they have exact orders two and three. The point to check is that the genuine simultaneous product has order \(p\), not just that the two conjugacy classes have the proper orders.

Use the actual faithful orientation-preserving hyperbolic triangle action of \(\Delta(2,3,p)\) (here \(p>6\), since the case 6 is already excluded). The two elliptic fixed points are distinct: if equal, their orientation-preserving rotations about a common point commute and generate a finite cyclic group. Conjugate their directed geodesic in \(\mathrm{PSL}_2(\mathbb R)\) so that the order-two point is \(i\), the order-three point \(iy\), \(y>1\). Use the clockwise normalization of [Knapp, *Doubly generated Fuchsian groups*, §2, pp. 293–299](https://www.math.stonybrook.edu/~aknapp/pdf-files/mich-jour-1968.pdf#page=6), replacing \(h\) by \(h^{-1}\) if necessary. This does not affect the projective order of the product: \(gh^{-1}\) has inverse \(hg\), conjugate to \(gh\) because \(g=g^{-1}\). The normalized determinant-one lifts have traces \(0,-1\); the first is \(\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\), and the second has off-diagonal entries \(b=y\sqrt3/2>0\), \(c=-\sqrt3/(2y)<0\). Their product thus has trace \(c-b<0\).

In Knapp's Theorem 2.3, printed p. 296, cases III, V, VI and VII cannot have traces \(0,-1\). In case IV these traces require \(n=3\), giving product trace \(2\cos(\pi+2\pi/3)=1\), contrary to the actual negative trace. Case II is also impossible for this pair generating the actual cocompact group. At product trace of absolute value two its product is parabolic (it is not scalar, by the unequal generator orders); no parabolic belongs to the compact triangle orbifold action. For trace of absolute value greater than two Knapp's proof uses the fundamental polygon of Fig. 3, with an open interval at infinity between distinct side ends, giving infinite area, contrary to the actual finite triangle covolume. Therefore case I applies. By Knapp Proposition 2.2 the normalized pair generates the Schwarz \((2,3,n)\) presentation with product of order \(n\). The actual covolume is \(2\pi(1/6-1/p)\); the presentation from the normalized fundamental polygon gives \(2\pi(1/6-1/n)\), so \(n=p\). Restoring \(h\) if it was inverted preserves the precise presentation (the relation \((gh^{-1})^p\) is conjugate to the inverse of \((gh)^p\) when \(g^2=1\)). Thus the genuine based base group is
\[
                         \langle g,h\mid g^2=h^3=(gh)^p=1\rangle .
\]
The old meridian has word \(A g A^{2\sigma}h^\delta\), \(\sigma,\delta=\pm1\), by the actual alternating cap sectors in the same coherent theorem. The sign on \(g\) is immaterial only **in the base**.

## 2. The exact base-only quotient

Take the genuine free product with the order-five factor \(C_5=\langle A\rangle\), and first impose the meridian and all the base relations except \((gh)^p\). Put \(R=A g A^{2\sigma}\). The meridian gives \(h=R^{-\delta}\), so after eliminating \(h\) one has
\[
                \langle A,g\mid A^5=g^2=1,\ (gA^{1+2\sigma})^3=1\rangle,
\]
since \(R\) is conjugate to \(gA^{1+2\sigma}\). The exponent \(1+2\sigma\) is a unit modulo five, so substituting \(A^{1+2\sigma}\) for the order-five generator gives the standard spherical \((2,3,5)\) group of order 60. To check the actual marked product, use right-to-left permutation composition with \(A=(12345)\) and
\[
\begin{array}{c|c|c|c|c}
 \sigma&g&gA^{1+2\sigma}&R&gR\\\hline
 -1&(23)(45)&(142)&(253)&(245)\\
 +1&(24)(35)&(123)&(234)&(253).
\end{array}
\]
These images generate \(A_5\): their group has order a multiple of \(2,3,5\) and there is no subgroup of index two in \(A_5\), since it is generated by its 3-cycles. Thus the displayed model is faithful for the order-60 group. In both true signs \(gR\) has order three, and so does \(gR^{-1}\) by the same conjugate-inverse test. Consequently the still-unimposed \(gh\) has order three in this intermediate marked group for either \(\delta\). If \(3\nmid p\), reinstating \((gh)^p=1\) kills \(gh\). Now \(g=h^{-1}\) and the coprime orders two and three force both to be trivial. The actual meridian gives \(A^{1+2\sigma}=1\), hence \(A=1\).

This exact vanishing occurs **after** discarding the regular fibre on the coherent side. It puts no restriction on quotients in which the fibre survives, and does not show triviality of any unfilled group or recognize any original manifold.
