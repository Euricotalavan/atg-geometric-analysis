# An actual irreducible integral-homology-sphere diagram needs more than five-genus contacts

Let \(M=A\cup_\Sigma B\) be an actual genus-\(g\ge4\) Heegaard splitting of a closed orientable integral homology sphere. For two genuine complete nonseparating disk systems in simultaneous minimal position, let \(C\) be their total geometric contact count. If the original splitting is irreducible (no common essential meridian) and is not stabilized, then
\[
                                      C\ge5g+1.
\]
Equivalently, every supplied complete diagram with \(C\le5g\) gives a genuine original one-hit pair or a genuine original separating reducing rim, even when \(\pi_1(M)\) is infinite. Neither an upper contact bound nor existence of this small a diagram is asserted.

## 1. The exact equality presentation cannot be the group of this manifold

The [actual five-genus contact theorem, §§1–2](poincare-r03-a-complete-actual-integral-homology-sphere-diagram-needs-five-genus-contacts-unless-it-stabilizes.md) says that an unstabilized original diagram has \(C\ge5g\), and that a disconnected physical contact graph gives a genuine separating reducing rim. At \(C=5g\) the remaining connected graph has one actual cyclic roster, each row crossing its own opposite rim three times and the next opposite rim twice. The exact signed determinant calculation there says that at least one actual two-contact exponent is zero for \(g\ge4\), and all three-contact exponents are \(\pm1\).

Use the [exact original cyclic group and endpoint-amalgam calculation, §§1–2](poincare-r03-the-actual-five-genus-contact-cycle-forces-a-nontrivial-closed-group-in-genus-at-least-four.md). For this zero-exponent row, cyclic cancellation would give a geometric primitive original rim and hence a real stabilizing pair. Otherwise its actual cyclic relator is
\[
              y^\epsilon x^{2\delta}y^{-\epsilon}x^{-\delta},
                                  \qquad \epsilon,\delta\in\{\!-1,1\}.
\]
Its actual two-generator row group has the named relation \(y^{-\epsilon}xy^\epsilon=x^2\), with \(x\) infinite order (the exhibited affine model already proves this). The original closed group contains that very row group, by the genuine two-chain amalgam of the same cyclic presentation with at least two rows on each side. In particular the named \(x\) in the original closed group still has infinite order. This injection, rather than merely the formal presence of the relator, is needed.

Apply [Shalen, *Three-manifolds and Baumslag–Solitar groups*, Theorem 1, printed p. 113](https://www.sciencedirect.com/science/article/pii/S0166864199001674), with the [author's copy](https://homepages.math.uic.edu/~shalen/bs5.dvi). It states that in the fundamental group of a connected orientable three-manifold, a relation \(x^n=t x^m t^{-1}\), with nonzero integers \(m,n\), implies that \(x\) has finite order or that \(|m|=|n|\). Here \(n=2,m=1,t=y^{-\epsilon}\), violating both alternatives. This is the pre-Perelman torus-theorem group obstruction, not a use of general geometrization or sphere recognition. It rules out the physical equality diagram altogether; the original one-hit or separating-reduction alternatives at \(C\le5g\) follow. No analogous argument is asserted in genus two or three, where the signed roster and two-chain cut are different.