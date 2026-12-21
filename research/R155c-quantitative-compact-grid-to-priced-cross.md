# R155c. Compact Cartesian grids to one-price cross approximants: second-order metric transfer

**Conditional metric strengthening, not new finite witnesses or an amalgamation theorem.** All given nodes must coexist in one compatible physically scaled spectral space over one fixed admitted field. Work inside its price-preserving complete CAT(0) enlargement ([Euclidean geometry, Theorem 4.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf)). For two exact unit-speed axial intervals from O write \(X_s,Y_t\), and \(k(s,t)=\operatorname{arcosh}(\cosh s\cosh t)\). The hypothesis of actual rails follows if one jointly priced finite mesh has exact axial tables: every axial label satisfies the appropriate equality through its two endpoints and is therefore on the unique corresponding actual interval. Signed rails, when assumed, mean one actual interval per signed axis, not two approximately opposite rays.

## 1. Positive or signed uniform Cartesian grid

Fix positive A,B and a uniform Cartesian grid on \([0,A]\times[0,B]\), or on \([-A,A]\times[-B,B]\) including 0 on each axis. Use steps p,q and at least two cell intervals per axis so every cell has at least one adjacent guard interval. Set \(\mu=\max(p,q)\). Suppose each simultaneous node wire differs from k by at most e. Then on the whole corresponding parameter rectangle, in the same already selected priced enlargement, the mixed distances differ from k by
\[
 O_{A,B}\bigl(e+\sqrt{e\mu}+\mu^2\bigr).
\]
In particular exact positive grids transfer to a whole positive window with \(O_{A,B}(\mu^2)\) distance error, not just Lipschitz \(O(\mu)\).

Put \(g(s,t)=d(X_s,Y_t)\), \(G=g^2-s^2-t^2\), \(F=k^2-s^2-t^2\). By CAT(0) squared comparison, G is convex in each variable separately: subtracting the corresponding squared arclength removes exactly the quadratic term in CN. It vanishes on both axes, as does F. The function \(\operatorname{acosh}(z)^2\) is smooth through \(z=1\), by inversion of the analytic \(w\mapsto\cosh\sqrt w\) near \(w=0\), with nonzero derivative \(1/2\). Thus F is smooth and even separately. For a finite \(M\ge1\) depending only on A,B one has
\[
 |F_{ss}(s,t)|\le M t^2,\qquad |F_{tt}(s,t)|\le M s^2,\qquad
 |F(s,t)|\le M s^2t^2.
\]
For instance take M at least the supremum of \(|\partial_s^2\partial_t^2 F|\) and integrate twice using the axis vanishings and first-derivative evenness. This avoids any curvature singularity near O.

**Guarded one-variable estimate.** Let a convex function v and a smooth f with \(|f''|\le M_0\) be compared on three equally spaced nodes \((a-p,a,a+p)\). If the node errors are ≤δ, then in \([a,a+p]\) the absolute error is ≤\(3\delta+M_0p^2\). The upper bound follows by interior chord interpolation, with smooth-function error ≤\(M_0p^2/8\). For the lower bound write the evaluation point as \(a+\theta p\), \(0\le\theta\le1\), and use convexity's preceding secant \(v(a)+\theta(v(a)-v(a-p))\). Its node error factor is \(1+2\theta\le3\) and the smooth Taylor extrapolation error is ≤\(M_0p^2(\theta+\theta^2)/2\le M_0p^2\). The following three-node guard works symmetrically for a first cell. No differentiability of v is needed.

Apply the estimate first in s at each relevant t-node, then in t at the now fixed s. For \(r=(s^2+t^2)^{1/2}\), every node used has \(|s_i|+|t_j|\le\sqrt2 r+4\mu\). Since *both* metric distances at nodes are ≤\(|s_i|+|t_j|\) by the exact axes through O, their squared-distance error is ≤\(2e(\sqrt2 r+4\mu)\). Bounds in the two applications therefore give
\[
 |g^2-k^2|\le18e(\sqrt2 r+4\mu)
       +3M(|t|+2\mu)^2\mu^2+Ms^2\mu^2.
\]
For \(r\ge\mu\), divide by \(g+k\ge k\ge r/\sqrt2\); the result is ≤\(\sqrt2(C_0 e+28Mr\mu^2)\) for \(C_0=18(\sqrt2+4)\). For \(0<r\le\mu\), the right side in the squared bound is ≤\(U=C_0e\mu+28M\mu^4\). Combine \(|g-k|\le\sqrt2\,r\) by the exact axes with \(|g-k|\le\sqrt2\,U/r\), yielding at most \(\sqrt{2U}\). At O and on the two axes the error is zero. Both bounds are uniform on their respective regions.

**Optional stronger direct signed case.** If the two axes are actual signed intervals and \(\mu\le\min(A,B)/2\), the uniform bound improves to \(O_{A,B}(e+\mu^2)\). In the origin square select grid magnitudes \(P\in[\mu,2\mu]\), \(Q\in[\mu,2\mu]\) using the first multiples of p,q reaching μ. For given nonzero \(s,t\) with \(r\le\mu\), let \(a=\operatorname{sign}(s)P,\ b=\operatorname{sign}(t)Q\). Separate convexity and \(G(0,t)=G(s,0)=0\) give
\[
 -\frac{|s||t|}{P Q}G(-a,b)\le G(s,t)\le\frac{|s||t|}{P Q}G(a,b).
\]
The lower inequality first uses the chord from \(-a\) to s at 0 and then the convex upper bound at \((-a,t)\). The two signed nodes have \(|G(\pm a,b)|\le 2e(P+Q)+M P^2Q^2\). Together with \(|F(s,t)|\le M s^2t^2\) it gives \(|g^2-k^2|\le |st|(4e/\mu+5M\mu^2)\). Divide by \(g+k\ge r/\sqrt2\) and use \(|st|\le r^2/2\). The origin-square error is \(O(e+\mu^3)\); the previous far calculation gives the claimed uniform bound. This refinement does not assume that the approximate outputs of the sign-copy construction already form exact signed rails.

## 2. Feed the improved continuous bound into actual signed copies

Suppose the **positive-rail** result gives a uniform whole-window mixed error \(\zeta\), and put \(w=\sqrt{2A\zeta}\), with \(\zeta<A\), \(\zeta+w<B\). Apply the genuine one-site segment-copy construction and canonical hull correspondence used in [R144e](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R144e-quantitative-positive-quadrant-to-full-cross.md) (Chessa Theorem 1/Proposition 7/Lemma 11, Zhou Theorem 3.15). The cover errors \(\mu_Y,\mu_X\) in R144e can now be removed: their only roles were extending a metric bound from mesh sites to the actual control interval, which the convex estimate has done already.

In detail, \(d(X_A,[O,Y_B])\ge A-\zeta\) holds directly for every point of that true Y interval, since \(k(A,t)\ge A\). First copying \(X_A\) over the actual control interval gives the actual segment between \(X_A,X_A'\), with midpoint M at distance ≤w from O by CN. Reposition signed X output labels \(Z_s\) at the respective fractions on this true segment as in R144e. The whole segment is thus covered parametrically by \(-A\le s\le A\), not by a nearest mesh estimate. The canonical first-copy counterpart and CAT(0) comparison give \(|d(G,Z_s)-k(|s|,B)|\le\zeta+w\) for all s, where \(G=Y_B\); hence \(d(G,[X_A,X_A'])\ge B-\zeta-w>0\). Let \(D=d(M,G)\). The second copy defect \(D-d(G,[X_A,X_A'])\le\zeta+2w\), with no X mesh penalty. At each selection retain the true finite host and predeclare the needed output labels in its actual hull. The rest of the geometric proof is R144e: the positive and negative Y labels are taken at fractions of their actual opposite copied intervals, and the common distance to M changes by at most w.

The resulting same-price finite signed approximants have X/Y/mixed errors bounded respectively by
\[
 2\zeta,\qquad 2\zeta+6w,\qquad \zeta+2w.
\]
Thus when the original positive Cartesian nodes are exact in one price on each fixed window and mesh \(\mu\to0\), this proof supplies \(O_{A,B}(\mu)\) signed approximants, stronger than the \(O(\sqrt\mu)\) rate of a direct mesh-nearest sign bound. Selecting finer nodes or enlarging their window does not imply the finite-price witnesses exist. If cofinal same-fixed-field witnesses are eventually supplied, only then invoke [R143b](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R143b-finite-approximation-to-spectral-completion.md) with [the primary §§2.2–2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=10) for the compatible complete signed cross. No changing fields, amalgamation of selected characters, arbitrary axis repair at this rate, whole-hyperbolic-plane price, or Lean check is asserted.


## 3. Local guard stencils and nonuniform nodes

Uniformity of the grid can be removed from Section 1's positive-window estimate. Along either axis let p denote its largest spacing, with axis length at least 3p. For any elementary cell [a,b] there is at least p of available interval on one side since \(b-a\le p\). On that side choose the closest available guard node at least p beyond the corresponding endpoint; maximal spacing puts its distance \(\ell\) in [p,2p]. The extrapolation factor is at most 1. The smooth lower error for distance d into the cell is at most \(M_0(d^2+d\ell)/2\le 3M_0p^2/2\), and the node-error factor is still ≤3. The upper bound uses the cell chord. Thus the same two-variable reasoning gives the same qualitative rates with larger absolute constants: all used nodes are within 3p and 3q of the evaluation site, and both anisotropic square terms still carry the opposite parameter squared. With exact nodes, this again gives \(O_{A,B}(\mu^2)\) on the full positive window.

This is a *local* error certificate: for the cell being evaluated, only the Cartesian product of its two guarded stencils needs simultaneous approximate node-wire bounds. This allows adjacent-price contour caps to be combined **if** a relative selection has already proved they coexist in one price and on the same real geodesic axes. A stencil that crosses an uncertified hole in the node table has no automatic bound from this lemma; nor can a family of independently selected stencil witnesses supply one output price. For the optional signed-origin estimate it suffices to have both-sign guard magnitudes in [μ,2μ] in each variable (the two signed values need not be equal), with the entire needed corner-wire data jointly available. The same argument works with their separate positive lengths in the convex coefficients.
