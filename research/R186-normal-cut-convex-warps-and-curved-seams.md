# Normal cuts of convex tree warps: jointly priced curved seams, and the scope of the method

## 1. Fresh metric construction along a genuinely curved product seam

Fix one admitted finite field. Let \(E'=\mathbb R^m\), \(T\) be a complete separable real tree, and let
\[
 G_\pm:[0,\infty)\times E'\times T\longrightarrow[c,\infty),\qquad c>0,
\]
be positive continuous coefficients, each convex in \((u,y)\) for fixed \(z\in T\). Suppose
\[
 G_+(0,y,z)=G_-(0,y,z)=g_0(y,z),
 \qquad G_\pm(u,y,z)\ge g_0(y,z).
\]
Put on each separately specified half-space the intrinsic length
\[
 \int\sqrt{|\dot u|^2+|\dot y|^2+G_\pm(u,y,z)^2|\dot z|_T^2}.
\]
These two metric halves glue along their actual shared convex seam \(E'\times_{g_0}T\), and the exact whole length gluing has a single compatible price by the scalar-offset version of R182, assuming its admitted pure \((m+2)\)-flat relative selector. This is a fresh joint choice for the stated metrics. It does not preserve two independently prescribed full side prices (not even if a separate matching of their inherited seam restrictions is supplied).

**Convexity of the actual global coefficient.** On \(E=\mathbb R\times E'\) paste \(G(u,y,z)=G_+(u,y,z)\) if \(u\ge0\), and \(G_-(-u,y,z)\) if \(u\le0\). Continuity follows from the exact overlap identity. For fixed \(z\), take an affine segment crossing \(u=0\) at \((0,y_0)\). If its endpoints and crossing are \(p_-,p_+,p_0=(1-\tau)p_-+\tau p_+\), then
\[
 G(p_0,z)=g_0(y_0,z)
 \le(1-\tau)g_0(y_-,z)+\tau g_0(y_+,z)
 \le(1-\tau)G(p_-,z)+\tau G(p_+,z).
\]
On either half-segment use the known side convexity with this crossing bound; this proves the full Jensen bound at every point of the original segment. The pure sign pieces are already convex by assumption. R182 is thus applied once to an actual globally convex coefficient, not applied separately and followed by a price-matching argument.

**Exact metric gluing.** The projection \(u\mapsto0\) is nonexpanding on lengths: horizontal velocity decreases and the transverse coefficient never increases, with \((y,z)\) unchanged. The clippings \(u\mapsto\max(u,0)\) and \(u\mapsto\min(u,0)\) are likewise nonexpanding. Thus the seam and both sides retain their intrinsic metrics in the global warp, without a shortcut through the other side. Completeness follows from \(G\ge c\): the warped metric dominates a positive multiple of the complete product metric, and an ordinary coordinate-product limit also converges in warped distance using local continuity/boundedness of \(G\) and short product geodesics. This applies to the sides and seam as well. Since the ambient compatible-length realization is CAT(0) upon completion, these complete intrinsic isometric subspaces are convex: ordinary length near-midpoints, together with the CAT(0) midpoint inequality, converge inside each closed subspace to its unique ambient midpoint. Any cross-party curve from the plus to the minus side must meet the common \(u=0\) seam. Cut there and compare lengths in the two intrinsic sides (use the clippings if the parts wandered). Conversely concatenate through any seam point. This gives the actual convex-gluing metric, including the exact full cross-route formula.

**A full curved two-dimensional seam.** Take \(E'=\mathbb R_y\), \(T=\mathbb R_t\), and
\[
 g_0(y,t)=\cosh y,\qquad
 G_\pm(u,y,t)=\cosh y+\lambda_\pm u^2,\quad \lambda_\pm\ge0.
\]
The seam is the entire genuine hyperbolic plane \(dy^2+\cosh^2 y\,dt^2\). The two smooth three-dimensional metric sides have \(du^2+dy^2+(\cosh y+\lambda_\pm u^2)^2dt^2\); choosing different nonnegative \(\lambda_\pm\) gives different normal-side profiles. The proof prices this exact H²-seam gluing using only the admitted **three-dimensional** pure Euclidean selector (horizontal base dimension 2 and one scalar offset), not a product selector for arbitrary H² prices. The same construction with a branching \(T\) gives genuinely nonflat tree-warp seams; it still has only one global transverse tree. More generally the example permits distinct tangential/sheaf dependence \(G_\pm\) satisfying the stated pasting hypotheses, not just equal coefficients or entire direct products.

## 2. Necessary boundary of the model, including varying flat-tree approximants of H³

A single positive convex tree warp with horizontal base dimension at least two contains actual convex Euclidean two-flats in its horizontal fibres: the length is at least horizontal Euclidean displacement, and horizontal straight segments attain it exactly. Hence it is not a local model of an open region of \(\mathbb H^3\). The H³ Fermi metric about an entire hyperbolic plane is instead
\[
 du^2+\cosh^2u\,g_{\mathbb H^2}
 =du^2+\cosh^2u\,dy^2+\cosh^2u\cosh^2y\,dt^2 ,
\]
where the coefficient of \(dy^2\) also changes with the normal coordinate. It is not the single coefficient construction above. This coordinate observation alone would not exclude limits of varying warped charts.

There is a stronger metric exclusion via R184b's separator-to-sink lemma. **For every \(n\ge3\), a compact positive-radius ball of \(\mathbb H^n\) has a finite subset with a uniform positive additive approximation gap over all finite trees of convex Euclidean/Hilbert pieces, with no page-count or dimension bound.** Indeed a closed convex Hilbert-flat subset of the target ball lies on a single complete hyperbolic geodesic unless it is empty or one point: a noncollinear triple would supply an entire strict hyperbolic triangle by convexity. The complement of the subset is path connected in the closed ball. For example, use the Klein model where the ball is a convex Euclidean ball and the containing geodesic is a straight chord. For any two allowed points, choose a third interior point outside the two affine spans of their positions with the chord line (these are at most two-dimensional, hence proper for \(n\ge3\)). The two joining straight segments avoid the whole line except for a possible allowed endpoint, and stay in the ball. Empty/point seams are easier. Take a five-point core given by center plus two perpendicular opposite radial pairs at any fixed radius strictly inside the ball. It is non-Hilbert by the strict hyperbolic hinge versus Euclidean parallelogram sum, exactly as in R184b. Thus this core satisfies the flat separator condition and the sink argument supplies a finite witness.

Every individual metric of the R182/normal-cut class has cofinal **metric** approximation by finite flat-piece trees. Hence the same finite uniform gap also excludes approximating this \(\mathbb H^n\) ball by a *varying* family of those warps, without any common coefficient modulus. It does not rule out an actual nonflat-seam atlas, a non-tree-incidence pricing construction, or any other compatible realization of \(\mathbb H^3\). In particular a genuine convex H² separator in an H³ ball would evade the **flat** separator argument; obtaining and retaining its joint price as a relative seam, with a normal warping of the whole intrinsic H² metric, is precisely an extra step not provided by this global one-coordinate pasting.
