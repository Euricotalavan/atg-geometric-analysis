# An actual odd cyclic translation with an interior fixed point has an exact composite fibre branched-quotient bound

**R621 — composite extension of the actual marked surface action.** In the setting of [the genuine marked prime surface inertia theorem](poincare-r03-an-actual-odd-prime-translation-with-an-interior-fixed-point-in-a-fibred-axis-parent-has-order-at-most-fibre-genus-plus-one.md), replace the true odd prime order of \(h\) by any actual odd order \(n>1\). Let \(p\) be the least prime divisor of \(n\). The induced finite cyclic action on the marked compactified genus-\(g\) fibre has a point of full order \(n\) at the marked puncture, and its actual quotient \(F_0\) carries the descended infinite-order monodromy class. The necessary bounds are
\[
 \begin{array}{ll}
 g(F_0)>0:& n\le g,\\[2pt]
 g(F_0)=0:& n(2-3/p)\le 2g-1,\\[2pt]
 g(F_0)=0,\ n=p^a:& \varphi(p^a)\le g.
 \end{array}
\]
In particular the last, sharper bound \(\varphi(p^a)\le g\) also holds without specifying the quotient genus when the actual order is an odd prime power. No actual cyclic symmetry occurrence or invariant bundle structure of the original three-dimensional action is asserted.

The genuine fixed-point lift to \(\mathbb H^3\) still has exact order \(n\), and normalizes the true marked fibre group. Each nonidentity power acts nontrivially in its outer automorphism group by the same proof as the prime theorem: an inner automorphism of finite order in a centerless torsion-free free group is the identity, and centralizing its nonelementary hyperbolic image is impossible for the nonidentity positive lift. The oriented boundary conjugacy and commuting monodromy arguments therefore give a marked cyclic subgroup of exact order \(n\). Marked Nielsen realization makes the entire faithful finite subgroup conformal and fixes the actual distinguished puncture. The same marked extremal uniqueness argument gives a commuting representative of the infinite-order monodromy and this actual cyclic branch quotient. At the puncture that conformal action extends with full local order \(n\): a nonidentity finite-order germ fixing a point cannot have derivative one (linearize by averaging a local coordinate over the cyclic subgroup), and any identity germ on an open set is identity everywhere. The descended marked class is infinite order by lifting an isotopy relative to all true branch points, just as in the prime theorem. Thus if the quotient is a sphere there are at least four genuine branch points.

Write their orders as \(e_1=n,e_2,\dots,e_b>1\), where \(e_i\mid n\). Removing the true branch points gives a genuine ordinary cyclic cover with local meridian images of exact orders \(e_i\). The fundamental group relation on the quotient punctured surface shows that these images sum to zero in \(C_n\). The first image generates \(C_n\), so \(b\ge2\), the sum of the remaining images is also a generator up to sign, and if there is just one other image it also has order \(n\). In particular if \(n=p^a\), at least one other image has order \(n\) even when there are more branch points: otherwise all of those images lie in the unique index-\(p\) subgroup.

The actual Riemann–Hurwitz sum is
\[
   2g-2=n(2g(F_0)-2)+\sum_{i=1}^b (n-n/e_i).
\]
For \(g(F_0)>0\), the sum is at least \(2(n-1)\): if \(b=2\) both terms are exactly \(n-1\); if \(b\ge3\) the first is \(n-1\) and two others are at least \(2n/3\) each. This gives \(n\le g\). On the sphere there are at least four terms, the first \(n-1\) and the other three at least \(n(1-1/p)\), so the right side is at least \(n(2-3/p)-1\). In the prime-power row two terms instead equal \(n-1\), with two further terms at least \(n(1-1/p)\); the right side is then at least \(2\varphi(p^a)-2\). This proves the three stated bounds for the actual marked cyclic action. \(\square\)
