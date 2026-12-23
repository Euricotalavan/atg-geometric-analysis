# Every actual higher-genus cuff filling at distance at least two is Haken hyperbolic

Use the [actual two-contact exterior and genuine marked pushout](poincare-r03-the-actual-two-contact-exterior-is-hyperbolic-or-has-one-marked-cable-piece.md), with maximal remaining opposite genus \(h\ge2\). If \(\sigma\) is any actual old cusp slope with \(\Delta(\sigma,\lambda_\Sigma)\ge2\), the genuine \(E(\sigma)\) still contains its actual incompressible closed genus-\(h\) \(C\)-interface and is closed hyperbolic. This holds for integral homology sphere originals without assuming simple connectivity. It does not apply to the actual original \(\mu\), whose distance from \(\lambda_\Sigma\) is one.

## 1. The precise marked surface injection after the actual filling

Use the literal old marking of the exterior proof: \(S=\langle K,s\mid s a_1 s^{-1}=a_0\rangle\) for the actual closed surface, \(F=\pi_1(V)\) containing the actual \(K=\pi_1(J)\), and \(r\in F\setminus K\) from the true \(V\)-span, with \(r a_1 r^{-1}=a_0\). Its stable letter is \(s=tr\) where \(t=\mu\) and \(P=\langle a_0,t\rangle\) is the actual old rank-two cusp with \(a_0=\lambda_\Sigma\). The actual \(D\) on the outside of the pushed-in \(C\)-interface has \(\pi_1D=F*_{\langle a_0\rangle}P\).

Write the primitive actual filling slope as \(a_0^A t^B\), \(\gcd(A,B)=1\), and put \(n=|B|\ge2\). Quotienting the true \(P\) by this relation gives an infinite cyclic group with generator \(z\) in which \(a_0=z^B\) and \(t=z^{-A}\) (choose the generator sign accordingly). Thus the old edge circle still injects, and the exact actual outside group after the genuine fill is
\[
                 \pi_1D(\sigma)=F*_{\langle a_0\rangle=\langle z^B\rangle}
                                      \langle z\rangle .
\]
In particular \(t^{\pm1}\) maps outside the edge subgroup, since \(n\nmid A\).

The \(S\)-map is still injective, by the following exact reduced-word check. A nontrivial HNN word on \(K\) and \(s^{\pm1}\) with no stable letters is already injected in \(F\). Otherwise take a reduced HNN form. Replace \(s\) by \(t r\) and \(s^{-1}\) by \(r^{-1}t^{-1}\), keeping all \(K\)-coefficients in the actual \(F\). Between two consecutive \(t^{\pm1}\) syllables the \(F\)-coefficient, for the sign pairs \(++,+-,-+,--\) respectively, is
\[
                    rk,\qquad rkr^{-1},\qquad k,\qquad kr^{-1},
                       \qquad k\in K .
\]
The first and last cannot belong to \(\langle a_0\rangle\subset K\), since \(r\notin K\). In the two middle cases membership is exactly \(k\in\langle a_1\rangle\) or \(k\in\langle a_0\rangle\), respectively, and would be the forbidden pinch in the reduced \(S\) word. The end \(F\) coefficients may be absorbed into their adjacent syllables when in the edge subgroup, but cannot eliminate a \(t\)-syllable outside it. Therefore this is a genuine amalgam reduced form which cannot be trivial. This retains the very \(S\) of the actual exterior, not merely an abstract isomorphic surface group.

## 2. Actual irreducibility and geometry of the filled manifold

The real \(D(\sigma)\) is an annular gluing of the actual \(V\) to the actual filling solid torus, up to collars. Indeed split the genuine old \(\partial C\times I\) collar into \(J\times I\) and \(P_C\times I\). The first is an added collar on \(V\); the second is an added collar on the actual filling solid torus along its true \(P_C\) side. These two enlarged pieces meet along \(P_V\) prolonged by its two genuine seam strips. The core still has the original \(a_0\) slope, and winds \(|B|=n\) on the actual solid-torus side. The gluing annulus is therefore incompressible on each side, so the actual outside \(D(\sigma)\) is irreducible. Its actual boundary corresponding to \(S\) injects by §1. Together with the pre-existing incompressible boundary of the genuine \(C\), this makes \(E(\sigma)\) irreducible and its closed interior \(S\)-surface incompressible: it is Haken.

In the outside amalgam, the edge circle is malnormal in \(F\) by [forced root-freeness](poincare-r03-a-positive-genus-maximal-opposite-compression-forces-the-actual-cuff-rootfree.md). Both vertex groups have no \(\mathbb Z^2\). The actual amalgam tree argument in the exterior proof, §2, gives no \(\mathbb Z^2\) in the outside group, even though the edge need not be malnormal in \(\langle z\rangle\). In the whole group \(G*_S\pi_1D(\sigma)\), \(S\) is malnormal in the actual compact geodesic-boundary \(G\) and \(G\) has no \(\mathbb Z^2\). The same tree argument gives no \(\mathbb Z^2\) in the closed filled group. Thus the actual Haken \(E(\sigma)\) is atoroidal in the strong homotopic sense. [Thurston's Haken hyperbolization, as proved in Otal's nonfibred case and Thurston's fibred case](https://www.math.univ-toulouse.fr/~otal/SDG-1996-0003-0001-a002.pdf#page=6) gives the asserted actual hyperbolic metric. No claim about the original distance-one filling is used.
