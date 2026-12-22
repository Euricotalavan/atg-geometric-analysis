# A genuine nonflat finite-controller normal-capacity lower from factor extrusion

This gives a nonzero native lower at arbitrarily small outward normal radii for a fixed macroscopically separated nonflat controller. It does not give one near-saturated rate at every required gate.

## 1. A capacity sum and a fixed strong site in any actual priced product

Let \(P=B\times_2\mathbb R\) be a genuine compatible old product over one fixed field supporting the controlled-vector capacity, \(S=\{q_1,\ldots,q_m\}\subset P\) finite nonempty, and let e be a unit vector of its Euclidean factor (either orientation). Write \(a_j(s)=q_j+s e\) in the literal product coordinate. Then
\[
 \sum_{j=1}^m M_S(a_j(s))\ \ge\ s\qquad(s>0),                   \tag{1}
\]
and there is a **single fixed** \(j_*\), independent of s, such that
\[
 M_S(a_{j_*}(s))\ \ge\ s/m\qquad\text{for every }s>0.           \tag{2}
\]
The upper \(M_S(a_j(s))\le s\) comes from copying at the actual \(q_j\).

Indeed the controlled binary tensor with its two output vectors the two coordinate vectors is the added shared diagonal, giving \(M_S(a)\ge W(S\cup\{a\})-W(S)\) (Chessa, *Hidden permutations and free copies*, Proposition 5 and (14)). The actual vertical Minkowski-segment identity applies to **any** finite A in a true product, without assuming its base coordinates coincide:
\[
 W(S\cup(S+se))=W(S+[0,se])=W(S)+s.
\]
For completeness the segment identity uses automatic common-translation price invariance, cut-free copying on true vertical segments, intersecting submodularity along successive translates for the lower bound, and interpolation toward an arbitrarily long segment for the upper bound; see the independently audited R183 vertical extrusion lemma. Intersecting submodularity for the individual added slots, all with the common old controller S, therefore gives
\[
 s\le\sum_j[W(S\cup\{a_j(s)\})-W(S)]\le\sum_j M_S(a_j(s)).
\]
Different slots that accidentally land on the same actual site may be grouped; monotonicity and the display remain valid.

For each j the function \(s\mapsto M_S(a_j(s))\) is convex: every fixed controlled-family rate is convex in its true geodesically moving output slot by joint price convexity, and the supremum preserves convexity. Output transport at dimension \(D\) is bounded by \((\log_2D)d(a,a')\), so this rate is 1-Lipschitz, including at co-located output \(a=q_j\); there the capacity is zero. Each right derivative at zero equals \(\lim_{s\downarrow0}M_S(a_j(s))/s\in[0,1]\). Take this limit in the finite sum (1). At least one fixed derivative is \(\ge1/m\), and convexity gives the all-radius inequality (2).

## 2. A genuine epigraph-normal corollary with macroscopic contact separation

In \(P=\mathbb H^2\times_2\mathbb R\) let \(K_h=\{(b,y):y\ge hG(b)\}\) for smooth geodesically convex \(G>0\), and take \(S=\{q_j=(b_j,hG(b_j))\}\) on its actual boundary. Use the downward vertical direction \(-e_y\) in (1)–(2). Set \(t_j=h\|\nabla G(b_j)\|_{\mathbb H^2}\). Its true outward unit normal is \(n_j=(h\nabla G(b_j),-1)/\sqrt{1+t_j^2}\), and let \(A_j(s)=\exp_{q_j}(s n_j)\) be the genuine outward probe. In the product, its distance to the downward normal proxy \(q_j-se_y\) is exactly
\[
 s\sqrt{2-2(1+t_j^2)^{-1/2}}\le s\,t_j.
\]
The square completion follows from the true base geodesic speed and the vertical speed; the inequality uses the tangent inequality \((1+t_j^2)^{-1/2}\ge1-t_j^2/2\) for the real convex function \(u\mapsto(1+u)^{-1/2}\). Output-index transport therefore yields the two genuinely native estimates
\[
 \sum_j M_S(A_j(s))\ge s\left(1-\sum_j t_j\right),\qquad
 M_S(A_{j_*}(s))\ge\max\{0,(1/m-t_{j_*})s\}
 \quad(s>0).                                                 \tag{3}
\]
Here \(j_*\) is the one fixed index from the downward vertical estimate. The exact normal distance to \(K_h\) is s, since a smooth convex boundary supporting normal makes right or obtuse angle with every actual old inward geodesic and the CAT(0) projection criterion applies.

In the actual horospherical \(G(x,z)=1/z\) bank, choose \(m=3\), \(b_j=(j,1)\), \(j=-1,0,1\). These three actual base labels stay noncollinear and uniformly separated: their equal-height neighbors and outer pair have the strictly positive triangle slack \(4\operatorname{arsinh}(1/2)-2\operatorname{arsinh}(1)\). Their base triangle is not contained in any geodesic, so the actual three-dimensional product controller is not contained in any one convex Euclidean flat therein (any such flat projects to a base geodesic). We have \(\|\nabla G(b_j)\|=1\), hence for every \(0<h<1/3\) at least one fixed actual gate satisfies \(M_S(A_{j_*}(s))\ge(1/3-h)s\) for **all** outward radii s, in any compatible old price. Moreover the total of the three actual rates is at least \((1-3h)s\) at every s. This is independent of the much smaller local tube / shrinking controller regime: the old controller set is macroscopically separated even while s tends to zero.

This is only a **sum guarantee** or a fixed one-site lower. Enlarging the controller with many additional (not already free) labels can lower its capacities, and the fixed selected gate may change. The conclusion does not provide \(s-o(s)\) at each prescribed gate, does not handle a controller containing arbitrarily fine inward tangent probes with only three anchors, and does not yield the R186 finite-relay hypothesis for H³. No independent pair prices or flattening of the old nonflat controller are used.