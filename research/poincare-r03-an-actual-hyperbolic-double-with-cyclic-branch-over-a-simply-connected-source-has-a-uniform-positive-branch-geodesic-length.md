# An actual hyperbolic double with cyclic branching of order two over a simply connected source has a uniform positive branch geodesic length

## 1. Scope and bound

Let \(X\) be an actual closed orientable smooth hyperbolic 3-manifold, let \(\tau\) be an actual isometric positive involution whose fixed set is exactly one embedded circle \(J_0\), and suppose its actual underlying quotient \(Q=X/\tau\) is simply connected. The quotient circle \(J\subset Q\) is the image of this fixed circle. The genuine quotient orbifold metric on \((Q,J)\) has cone angle \(\pi\); the two circles \(J_0,J\) have the same geodesic length \(\ell_0\), in curvature \(-1\) units.

Then
\[
 \boxed{\ell_0\ \geq\ c_*:=\frac{3.3957}{24\pi\sqrt2}
       \approx0.03184.}
\]

In particular, in the actual hyperbolic dihedral tower in \`poincare-r03-a-genuine-hyperbolic-ordinary-double-layer-induces-a-marked-hyperbolic-dihedral-orbifold-tower-with-equal-elevation-lengths.md\`, every actual elevation of the lower knot has this same length lower bound, including the ordinary smooth geodesics in the closed covering manifolds. Under the supplied odd prime dihedral presentation and hyperbolic ordinary double, the hypothesis on the genuine singleton fixed circle was already proved there; the R615 global minimum produces such a presentation for each hypothetical nonstandard simply connected prime if one exists. The theorem here is independent of primality, minimality, and the order of that dihedral cover. It requires the actual smooth hyperbolic upstairs metric and actual isometric involution with singleton fixed circle. It is not a lower bound on every short geodesic of a hypothetical source or on arbitrary orbifolds.

## 2. Actual increasing-angle continuation

Use Hodgson–Kerckhoff (HK), *Universal bounds for hyperbolic Dehn surgery*, Annals of Mathematics 162 (2005), 367–421, [author article in the original journal](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n1-p06.pdf). The needed statements are their local cone-angle parameter theorem [28, Theorem 4.8] as invoked explicitly in the introduction (printed pp. 369–371, PDF physical pp. 3–5), Theorem 1.2 (printed p. 371), Theorem 2.7 and formula (22) (printed p. 384, PDF physical p. 18), Schläfli equation (23) (printed p. 385), Lemma 5.2, Proposition 5.3 and Theorem 5.4 with proof (printed pp. 405–406, PDF physical pp. 39–40), and the smooth geodesic tube estimate immediately before Corollary 6.3 (printed p. 414, PDF physical p. 48). The paper's proof is by local rigidity, packing, length control and nondegeneration on the prescribed manifold pair. We use it without invoking geometrization of a simply connected 3-manifold or assuming that \(Q\) is already known to be \(S^3\).

Assume for contradiction that \(\ell_0<c_*\). Since \(c_*<0.111\), the smooth geodesic tube bound on the genuine simple geodesic \(J_0\subset X\) gives maximal embedded tube radius at least \(0.982\) (HK p. 414, citing Gabai–Meyerhoff–Milley Theorem 3.1). The entire metric radius tube of \(J_0\) is \(\tau\)-invariant because \(\tau\) is an isometry fixing \(J_0\) pointwise. Its quotient is an actual embedded cone tube of the same radius around \(J\), with half-turn normal action and no other singularity. In particular the quotient cone tube can be chosen with radius greater than
\[
 R_*=\operatorname{arsinh}(1)\approx0.88137.
\]
This passes a smooth **upstairs** tube bound into an actual downstairs cone tube; we do not use the unsupported assertion that every short singular geodesic in a cone-manifold has a large tube.

The actual starting quotient metric has angle \(\alpha_0=\pi\). The cited HK local cone-angle theorem initiates a smooth path of closed hyperbolic cone-manifold metrics on the **fixed pair** \((Q,J)\) by increasing the angle \(\alpha\). Denote the length there by \(\ell(\alpha)\), the maximal embedded tube radius by \(R(\alpha)\), and
\[
 A(\alpha)=\alpha\ell(\alpha).
\]
Restrict initially to the short interval where the local family is defined. On any interval on which \(R(\alpha)\ge R_*\), Theorem 2.7 gives
\[
 \frac{d\ell}{d\alpha}
 \leq\frac{\ell}{\alpha}\left(1+\frac1{\sinh^2R_*}\right)
 =\frac{2\ell}{\alpha}.
\]
Consequently \(A'(\alpha)\le 3A(\alpha)/\alpha\), and integration yields
\[
 A(\alpha)\leq A(\pi)\left(\frac{\alpha}{\pi}\right)^3
 \leq 8\pi\ell_0\qquad(\pi\leq\alpha\leq 2\pi).
\]

For the bootstrap define the exact HK packing function on its decreasing branch
\[
 h(r)=3.3957\,\frac{\tanh r}{\cosh(2r)},\qquad r\ge0.531.
\]
Lemma 5.2 proves its invertibility on that branch, with maximum \(h(0.531)\approx1.019675\); Proposition 5.3 bounds \(R\ge h^{-1}(A)\) when \(R\ge0.531\) and \(A\le h(0.531)\). In particular
\[
 h(R_*)=\frac{3.3957}{3\sqrt2},\qquad
 8\pi\ell_0<h(R_*).
\]
The strict threshold \(A<h(R_*)\) holds initially. On any initial portion of the existing path with this threshold, the radius-retention argument in the proof of Theorem 5.4 applies (initial radius \(>0.531\), \(A<h(0.531)\)); it retains \(R\ge0.531\). Proposition 5.3 now gives \(R>R_*\) throughout that portion. Thus the integrated estimate above applies to the same portion. By continuity of \(A\), it cannot have a first point equal to \(h(R_*)\): on approach to that point its upper bound is the fixed strictly smaller \(8\pi\ell_0\). This proves the threshold and uniform radius lower bound throughout the maximal path for all angles attained in \([\pi,2\pi]\).

The volume of the actual cone structure is bounded above by its initial volume by Schläfli, since the angle increases. If the maximal increasing interval ended at some \(a\leq2\pi\), Theorem 1.2 gives continuous bilipschitz convergence on the original pair to a cone metric of angle \(a\). For \(a<2\pi\) the same local cone-angle theorem extends it past \(a\), so the maximal interval cannot stop earlier. At \(a=2\pi\) the limiting metric is nonsingular. In particular the original underlying \(Q\) becomes a closed smooth hyperbolic 3-manifold. It cannot be simply connected: its complete simply connected hyperbolic universal cover is \(\mathbb H^3\), which is noncompact. Contradiction.

## 3. Precise limit of the result

This is a concrete positive lower bound for the actual singleton branch geodesic, not an upper bound on the total volume and not a global recognition theorem. The constant is a conservative consequence of HK; it is not claimed optimal or new as a general cone-deformation estimate. The argument proves necessity at least \(c_*\) by excluding strict inequality; it does not decide equality. A fixed geodesic outside the actual singleton orbit, a multiple-singular-component initial cone metric, or a merely topological involution without a realized hyperbolic metric is not covered by this proof. In particular we did not infer from simply connectedness that an angle-increasing deformation always reaches \(2\pi\); only the explicit small-length and large-tube condition justifies that continuation.