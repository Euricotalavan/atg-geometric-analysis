# R156d: a split-direction screen for one or two collapsing book pairs

## 1. One-pair limit, and a quantitative three-angle test

Fix an actual open-page book mark \(o\) and a matching point \(\bar o\) in \(\mathbb H^2_{-1}\). For a remote mark \(j\), let \(d_j>0\) be its common distance from these anchors. In the book, unfold the page containing \(j\) across the spine into the complete chart of \(o\); if \(j\) is in the page of \(o\), use its chart directly. Write \(b_j\) for the resulting unit direction at \(o\), \(h_j\) for the hyperbolic unit direction at \(\bar o\), and
\[
 \Delta_{jk}=h_j\cdot h_k-b_j\cdot b_k,
\]
where the hyperbolic dot is in the actual tangent plane at \(\bar o\). Both families live in their own common two-dimensional tangent charts. No simultaneous metric unfolding of the remote pages is being asserted.

Suppose an extra mark at distance \(\ell>0\) from the anchor extends the *fixed* old full distance match. If it is in the same closed book page as \(o\), write \(v_b,v_h\) for the two joining unit directions. Put \(a^b_j=v_b\cdot b_j\), \(a^h_j=v_h\cdot h_j\). Along either joining segment let \(f(s)\) be the distance to the old mark \(j\). For \(0<\ell<d_{\min}\), it satisfies
\[
 0\le f''(s)\le \coth(d_{\min}-\ell),\qquad 0\le s\le\ell ,
\]
where \(d_{\min}\) can be the minimum on just the tested subset. In the book each individual leg is exactly planar in this neighborhood, so \(f''=(1-(f')^2)/f\); in \(\mathbb H^2\), differentiating the cosh distance identity along a unit geodesic gives \(f''=\coth(f)(1-(f')^2)\). Both use \(f\ge d_{\min}-\ell\) and \(\coth x>1/x\). At the two endpoints the old and new distances exactly agree. Integrating each derivative, and observing that both convex errors have the same sign, gives
\[
 |a^b_j-a^h_j|\le E:=\tfrac12\ell\coth(d_{\min}-\ell).
\]

Use \(v_b\) and \(v_h\) as positively oriented reference directions for the two orthonormal frames. Write \(b_j=(a^b_j,\sigma^b_j\beta^b_j)\), \(h_j=(a^h_j,\sigma^h_j\beta^h_j)\), with \(\beta^s_j=\sqrt{1-(a^s_j)^2}\ge0\). Assign either sign to a zero transverse component. Give \(j\) color \(\varepsilon_j=\sigma^b_j\sigma^h_j\). For any same-colored pair,
\[
 |\Delta_{jk}|\le 2E+2\sqrt{2E},
\]
since parallel products change by at most \(2E\) and each absolute transverse component by at most \(\sqrt{2E}\). Consequently **the graph of old defects of magnitude strictly greater than \(2E+2\sqrt{2E}\) must be bipartite**. It suffices to find a triangle of such defects. This uses only three old anchor distances and three old angle defects if one such triangle is available.

For a sequence of matched configurations with one within-page pair tending to a positive-height center, the same argument passes to the limit along a subsequence of signed unit splitting directions, even if the old matches themselves vary. On any subsequential limiting geometric match with positive anchor distances, the estimates are uniform. This need not apply to an unrelated realization of the same limiting table. In the limit, \(a^b_j=a^h_j\), so the common transverse magnitudes \(\beta_j\) are equal in the two geometries. On the nonzero-\(\beta\) labels the nonzero-defect graph is therefore complete bipartite (allowing one empty part), and its signed opposite-color block is rank one:
\[
 \Delta_{jk}=-2(\sigma^b_j\beta_j)(\sigma^b_k\beta_k)
 \quad\text{for }\varepsilon_j\varepsilon_k=-1 .
\]
Zero-\(\beta\) labels are isolated. Thus the full real symmetric defect matrix has rank at most two. No common shrinking rate or equal page height is assumed.

If three other pages each keep a genuine pair \(j,k\) not collinear with the hyperbolic anchor, the exact local unfolded book angle for this particular remote pair is its Euclidean comparison angle. The hyperbolic angle is strictly smaller. For completeness, with side lengths \(d_j,d_k>0\) and \(0<\theta<\pi\), put \(U=d_j+d_k,V=|d_j-d_k|\), \(T=1-\cos\theta\). The hyperbolic cosine-law right side is \((1-T/2)\cosh V+(T/2)\cosh U\), which by the strict convexity of \(x\mapsto\cosh\sqrt x\) is strictly greater than the cosh of the same-side Euclidean chord. Strict monotonicity in the included angle then proves the stated comparison for a fixed nondegenerate triangle. Hence each within-pair \(\Delta_{jk}>0\): its two endpoints have opposite colors, both transverse magnitudes are nonzero, the book split line strictly cuts the remote segment, and the hyperbolic split line puts both ends on the same side. The three remote segments therefore share a single true unfolded ray from \(o\) through all their interiors, because all are in the common opposite half-plane from the positive-height anchor. Across any two of the three remote pairs, *exactly* two of the four mixed angle defects must be zero, in one of the two matching patterns. This is stronger than mere aperture intersection and excludes any base with all four defects nonzero for a remote pair of pages. These are necessary conditions only.

## 2. Two shrinking pairs and a four-angle equality gate

Suppose distinct centers \(A,B\) in two positive-height open pages each arise from a shrinking within-page pair, while two other pages each keep two distinct marks \(Z\), not collinear with either hyperbolic center. Assume the limiting center and remote metric has an exact book/hyperbolic match. Taking the four endpoint distance mixed difference across \(AB\), divided by the *product* of the two within-page lengths, gives the mixed endpoint second derivative in the two limiting signed unit displacement directions. The quotient is an integral average of the mixed Hessian on the short endpoint segments, so neither common scale nor a drift rate for the centers is required. For the transverse components the planar kernel is \(-1/L\), the hyperbolic kernel \(-1/\sinh L\), where \(L=d(A,B)>0\). The latter is the normalized derivative at the other end of the scalar transverse Jacobi solution \(J(s)=J(L)\sinh(s)/\sinh L\); the parallel contribution is zero. As first variations agree, the absolute transverse components at both ends agree. Since \(\sinh L>L\), the common mixed derivative can then agree only if one end is tangent to \(AB\).

If \(A\) is such an end, the two aligned signed unit directions point in the corresponding directions along \(AB\) (same sign, since the first variation toward \(B\) agrees). The one-pair directional equation with respect to every surviving \(Z\) now forces
\[
 \Delta_{A;B,Z}=0
\]
for all four remote labels simultaneously. Moreover, the **specific** ray from \(A\) toward \(B\) in the unfolded anchor chart must cross both remote segments, by the within-pair argument above; the two ends of each segment lie on one strict side of the hyperbolic line \(AB\). In particular if neither center passes the four equal-angle tests, no such two-pair collapse is possible. This statement does not exclude an arbitrary four-double metric with no small pairs.

## 3. Exact finite control: no tiny fourth-page second mark near the R147 singleton

Take the actual certified R147 seven-site embedding, with pages \(\{A,B\},\{P_-,P_+\},\{Q_-,Q_+\},\{D\}\). Its singleton depth is exactly \(.044\), so any new label a distance less than \(.044\) from \(D\) must lie in that same page. For the distance bound \(.04\) used here there is strict clearance. In R147 raw coordinates the unfolded remote triple in the chart of \(D\) is \(A,S(P_-),S(Q_-)\), where \(S\) is reflection in the actual spine. At \(D\) the directed recheck gives:
\[
\begin{array}{c|c}
\text{ pair}&\Delta_{jk}\\\hline
A,P_-&(-.666656,-.666654)\\
A,Q_-&(-1.494131,-1.494127)\\
P_-,Q_-&(-.748327,-.748324)
\end{array}
\]
and all three tested anchor distances exceed \(.9\). The hyperbolic tangent cosines are computed directly from the matched Lorentz inner products: for \(c_i=\cosh d_i\) and \(c_{ij}=\cosh d_{ij}\), they are \((c_i c_j-c_{ij})/\sqrt{(c_i^2-1)(c_j^2-1)}\). Book tangent cosines use the actual normalized planar unfolded vectors. There is no new fitted root.

If \(0<\ell\le .04\), then \(d_{\min}-\ell>.86\); \(\coth .86<2\) follows from \(e^{1.72}>3\) by three positive Taylor terms. Hence \(E<.04\) and \(2E+2\sqrt{2E}<.08+.4\sqrt2<.65\). The three defects each have magnitude \(>.66\). Their triangle contradicts bipartiteness. Thus this actual R147 joint configuration cannot adjoin *any* distinct mark at distance at most \(.04\) from its singleton (even allowing further book pages). The result also holds for small perturbations of the typed old matching geometry keeping these displayed strict conditions. It is not an exclusion for other choices of old realizations of the seven metric, for larger radii, or for a different metric architecture.

Exact replay: the [standalone Q54 source](../code/atg-r156-collapsing-book-pair-angle-defect-q54.mjs) (`node code/atg-r156-collapsing-book-pair-angle-defect-q54.mjs`) reuses the validated R147 interval contraction and appends the three distances and cosine defects, with outward strict comparisons.