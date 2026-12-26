# The actual terminal companion denominator forces a negative metric on the same recipient

## 1. Precise scope

Let Q be a closed oriented simply connected prime 3-manifold not homeomorphic to the known sphere. Let C be a genuine nonlocal knot in Q, with capping meridian μ, oriented zero-linking longitude λ, and reduced surgery slope α = aμ+bλ, where a is nonzero and b>0. Suppose its actual recipient P is irreducible, atoroidal, SU(2)-abelian and adjoint cyclically finite, as in the companion-descent theorem. In that theorem SU(2)-abelian means that every representation has abelian image, and cyclically finite is the condition on the actual ordinary covers induced by the adjoint representations, not on the order of the full fundamental group.

Use the actual descent of [same-recipient companion descent](poincare-r03-an-actual-irreducible-atoroidal-cyclically-finite-su-two-abelian-recipient-retains-its-homeomorphism-type-under-every-necessary-companion-genus-step.md), version 19:15:22.862423 UTC: it terminates at an actual one-cusped finite-volume hyperbolic exterior M* in the same Q, with reduced marked cap α* = aμ*+bW²λ*, where W=∏r_i is the product of actual winding magnitudes r_i≥2 (W=1 for the empty descent). Its α* filling is the same oriented P and its μ* filling is the same Q. The theorem below only uses this last marked two-filling information; it also applies if that data is supplied independently.

**Claim.** If bW²≥11, the actual P admits a smooth Riemannian metric whose sectional curvatures are bounded between two strictly negative constants. In particular its group is infinite and torsion-free. The conclusion neither assumes nor asserts a constant-curvature metric. If P does not admit such a metric, then bW²≤10. In particular there is at most one nonempty descent step: for b=1 it has r=2 or 3; for b=2 it has r=2; for b≥3 no step is possible.

## 2. True horospherical lengths and the two actual fillings

Let T* be the maximal horospherical torus, with its Euclidean lattice measured in the limiting metric if the cusp is tangent in the quotient. Write A* for its area and L(β) for the length of the straight primitive representative of slope β on it. Theorem 1.2 of Gabai–Haraway–Meyerhoff–Thurston–Yarmola, [Hyperbolic 3-manifolds of low cusp volume](https://arxiv.org/pdf/2109.14570#page=4) (physical p. 4), says the cusp of a one-cusped orientable hyperbolic 3-manifold has volume at least √3, with the minimum attained precisely on the figure-eight knot complement and its sister. This is the actual geometric lower bound for the maximal horocusp, not a bound for a chosen small cusp. In the upper-half-space metric a height-H horotorus of area A has cusp volume A/2 by integrating A(H/z)² dz/z from H to infinity; hence A*≥2√3. The cusp theorem concerns the true hyperbolic exterior only, and does not classify any filling.

The actual meridian has L(μ*)≤2π. Otherwise shrink the maximal cusp slightly along its horospheres until its boundary is embedded and the meridian still has length >2π. Futer–Kalfagianni–Purcell [Dehn filling, volume, and the Jones polynomial](https://arxiv.org/pdf/math/0612138#page=12), Theorem 2.5 (physical p. 12), constructs on the actual filled manifold a complete metric of negative sectional curvature bounded away from zero, agreeing with the original metric outside the chosen horocusp, provided every filling slope on the chosen embedded horotorus has length >2π. This is the metric version of the 2π-theorem, not the subsequent inference of hyperbolic geometry from geometrization. Since M*(μ*) is Q, this would contradict Cartan–Hadamard: a complete simply connected negatively curved manifold is diffeomorphic to Euclidean space and cannot be closed.

In a Euclidean torus, the area of the parallelogram of the two straight primitive lattice vectors is their geometric intersection number times the full lattice area. The true meridian–longitude basis and reduced α* give
\[
 bW^2 A_* = |\det(\mu_*,\alpha_*)|
 \le L(\mu_*)L(\alpha_*),\qquad
 L(\alpha_*)\ge \frac{\sqrt3}{\pi} bW^2 .
\]
Here the determinant in the equation is Euclidean area, not the coordinate determinant. Since 12>2π²/√3, the bound is strictly >2π when bW²≥12. Shrink slightly to a genuine embedded horotorus again, now retaining L(α*)>2π, and apply the same 2π theorem to α*. The filled manifold is the actual P from §1, so the metric transports to P. Its simply connected Riemannian cover is Euclidean open space by Cartan–Hadamard and cannot be a finite cover of a closed manifold. Its group has no nontrivial finite-order element, since a finite isometry group of a complete simply connected nonpositively curved manifold fixes a point (e.g. by minimization of the sum of squared distances to a finite orbit), whereas deck transformations are free. This proves the claim for bW²≥12 without using the 6-theorem. Two steps would give W≥4 and bW²≥16, and the remaining denominator conclusions follow by integral arithmetic.

## 3. Independent weaker elementary estimate

For comparison, one does not need the sharp cusp-volume theorem to get a weaker assertion. Scale the largest horoball at ∞ to height one. Some non-stabilizing translate is tangent to it at maximality, so its finite Euclidean diameter equals one. Translating this diameter-one ball by each nonzero peripheral lattice vector gives pairwise disjoint interiors; a nonzero translation cannot fix a finite Euclidean center. Consequently every nonzero peripheral vector has length at least one in the maximal height-one metric. For the shortest vector u, primitivity lets us extend to a basis u,v; replace v by v−ku so its component along u has absolute value at most |u|/2. Since |v−ku|≥|u|, the orthogonal component has length at least √3|u|/2, and A*≥√3|u|²/2≥√3/2. The same determinant proof then gives negative curvature when bW²>8π²/√3, i.e. for bW²≥46. The proof in §2 uses the actual stronger A*≥2√3 to improve 46 to 12.

## 4. Actual sharp-to-this-estimate threshold 11

Lackenby's original [Word hyperbolic Dehn surgery](https://people.maths.ox.ac.uk/lackenby/word8-12.pdf#page=2), Theorem 3.1 (physical p. 2 in the author's copy), states that filling every cusp along a slope of length >6 on embedded horocusps gives an infinite word-hyperbolic fundamental group, as well as irreducibility and atoroidality. In particular the **infinitude**, not just word hyperbolicity, is part of this pre-Poincaré theorem. Applied to the actual meridional Q cap after shrinking slightly, it gives the better L(μ*)≤6. Hence
\[
  L(\alpha_*)\ge bW^2 A_*/6\ge bW^2/\sqrt3 .
\]
Since \(11 > 2\pi\sqrt3\), for bW²≥11 the real α* slope is strictly longer than 2π and the very same Futer–Kalfagianni–Purcell metric construction applies to the true P. No claim is made about what happens at denominator ten. This improves the numeric threshold but not the nonempty-descendant roster of §1.

All dependencies concern real marked manifolds, slopes and homeomorphisms; no winding, surgery occurrence or symmetry is being manufactured.