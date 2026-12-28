# The actual higher contact conformal structures are noncollapsing in puncture-labelled moduli and their hyperbolic cone metrics converge to complete cusped metrics

**R674 — actual puncture-labelled, not originally marked Teichmüller, compactness.** Retain every hypothesis and actual metric of the intrinsic systole theorem @07:19:12.204285Z, including its actual no-ramified-accidental row, the fixed actual contact \(b\), the genuine connected higher cone surfaces \(F_{i,a}\) in \(V'_a\), the same \(b\) order-\(a\) genuine cone marks, and the genuine tensor comparison \(K_0^{-1}h_{i,a}\le g_{i,a}\le h_{i,a}\). Write \(F_{i,a}^\circ\) for the very same surface with its genuine cone points deleted. Let \(k_{i,a}\) be the complete finite-area ordinary curvature \(-1\) cusp uniformization of the induced conformal structure on \(F_{i,a}^\circ\). This conformal structure is the ordinary punctured restriction of the actual quotient conformal structure from the smooth covering surface. Its underlying topological genus and number of labelled punctures are fixed,
\[
                           g=b/2-1,\qquad n=b.
\]

There are uniformly positive lower bounds on all essential nonperipheral simple geodesic lengths for \(k_{i,a}\). In particular the actual conformal structures belong to a compact set of ordinary hyperbolic moduli with the \(b\) punctures individually labelled. Given **any** sequence \(a_j\to\infty\), for each color one can pass to a common subsequence and choose orientation-preserving parametrizations \(q_{i,j}\) from a fixed punctured surface \(S_i^\circ\) with those same distinct labelled punctures, taking each labelled end to its actual corresponding end, for which
\[
 \begin{split}
 q_{i,j}^{*}k_{i,a_j}&\longrightarrow k_{i,\infty},\\
 q_{i,j}^{*}h_{i,a_j}&\longrightarrow k_{i,\infty}
 \end{split}
 \qquad\text{smoothly on every compact subset of }S_i^\circ ,
\tag{1}
\]
where \(k_{i,\infty}\) is a complete finite-area ordinary hyperbolic cusp metric on the entire punctured surface. The original induced metrics still satisfy the actual pointwise comparison
\[
               K_0^{-1}q_{i,j}^{*}h_{i,a_j}
                \ \le\ q_{i,j}^{*}g_{i,a_j}
                \ \le\ q_{i,j}^{*}h_{i,a_j}
                \ \le\ q_{i,j}^{*}k_{i,a_j}.
\tag{2}
\]

These parametrizations are free to vary by pure mapping classes of the punctured surface. Thus this statement makes no unsupported compactness claim in the old fixed marking in Teichmüller space, no simultaneous marked isotopy statement in the ambient manifold, and no generic transverse intersection claim. It is a statement about the actual surfaces with their genuine labelled points and actual inherited metrics.

## 1. Exact pointwise comparison with ordinary cusp uniformization

Fix one actual color and order \(a\), suppressing indices. The smooth induced complex structure on the actual degree-\(a\) cover, and its finite conformal quotient, supply genuine complex coordinates across the actual cone points in the underlying closed surface. Classical punctured-surface uniformization of this compact conformal surface with \(b\) distinct points deleted gives its unique complete finite-area hyperbolic cusp metric \(k\). The condition \(2g-2+b>0\) holds. In a genuine underlying quotient conformal coordinate \(z\) centered at a cone point, the pullback by a local smooth covering coordinate \(w\) with \(z=w^a\) is the smooth positive metric upstairs. Accordingly, locally off \(z=0\),
\[
                      h=f(z)|z|^{2/a-2}|dz|^2
\]
where \(f\) is bounded above and below by positive constants near the point for this fixed order. In another centered cusp conformal coordinate \(z'\), the actual complete cusp metric has expression
\[
                      k=\frac{|dz'|^2}{|z'|^2(\log|z'|)^2}.
\]
These coordinates give the same punctured conformal structure, and their transition at the filled puncture is holomorphic with nonzero derivative, because the complete cusp end compactifies by its puncture in that conformal structure. Hence the ratio of the actual metric tensors tends to zero:
\[
                \frac hk=O\!\left(|z|^{2/a}(\log |z|)^2\right)
                     \longrightarrow0\quad(z\to0).
\tag{3}
\]
The constants here need not be uniform in \(a\); this comparison will be used for a maximum principle at each fixed order.

Write \(h=e^{2v}k\) on the ordinary punctured surface. Both metrics have curvature \(-1\) there, so with the divergence-gradient Laplacian,
\[
                       \Delta_k v=e^{2v}-1 .
\tag{4}
\]
Equation (3) implies \(v\to-\infty\) at each of its finitely many punctures. Thus \(v\) has a maximum attained at an ordinary interior point. At that maximum \(\Delta_kv\le0\), and (4) forces \(v\le0\). Consequently
\[
                                    h\le k.
\tag{5}
\]
This is a genuine comparison on the same actual ordinary punctured conformal surface, not a comparison after forgetting the positions of the marked punctures. Combining with the prior systole theorem gives (2) before choosing any reparametrization.

Every essential nonperipheral simple curve class in the actual punctured surface determines an infinite-order cone-orbifold element for the sufficiently large \(a\) under consideration, by the genuine hyperbolic cone simple-geodesic classification checked in @07:19:12.204285Z §3. A simple geodesic in that class for \(k\) is an actual ordinary loop and its length for \(h\) is at least the prior uniform \(\ell_0>0\). By (5), its length for \(k\) is at least \(\ell_0\). The ordinary complete cusp surfaces are therefore uniformly noncollapsed in the nonperipheral simple-geodesic sense.

## 2. Actual labelled moduli compactness and compact smooth convergence of the ordinary cusp metrics

One can use the ordinary punctured Mumford compactness theorem here. We record a concrete pants proof to make the fixed-topology and labelled-end assertions precise.

The primary authors F. Balacheff, H. Parlier and S. Sabourau, *Short loop decompositions of surfaces and the geometry of Jacobians* [author preprint arXiv:1011.2962, printed p.26/PDF p.26, Corollary 6.11](https://arxiv.org/pdf/1011.2962#page=26), establish a uniform bound \(C_g n\log(n+1)\) for the total pants-decomposition cuff lengths of a noncompact hyperbolic surface of genus \(g\) with \(n\) cusps. Their actual corollary and proof give the bound for this ordinary complete hyperbolic metric, not the cone metric. In particular it applies to the complete finite-area \(k_{i,a}\) of the fixed signature above. Replace every cuff by its unique ordinary hyperbolic simple geodesic. The disjoint cuff classes have disjoint geodesic representatives and no length increases. The genuine lengths of all nonpuncture cuffs are now in
\[
                               [\ell_0,L],\qquad
                               L=C_g b\log(b+1).
\tag{6}
\]
All other pants boundaries are the actual marked punctures with their genuine ordinary cusp ends.

There are only finitely many pants adjacency graphs for the fixed signature with the \(b\) puncture half-edges individually labelled, since the numbers of pants and cuffs are finite and fixed by \(g,b\). Passing to a subsequence keeps this full graph fixed, including its labels. Choose orientations and boundary orderings in the pants model consistently along that subsequence (there are finitely many choices). In each actual surface choose the marked pants parametrizations using the standard geodesic seams, with the cusp pants ends in the ordinary cusp cylinders. Fenchel–Nielsen pants assembly expresses its metric by these positive geodesic cuff lengths and real twists. Changing the chosen parameter marking by an integral Dehn twist along a cuff changes its twist coordinate by that actual cuff length. These orientation-preserving mapping classes fix every puncture label. Choose such reparametrizations independently on the disjoint cuffs to bring each twist into \([0,\ell]\), where \(\ell\) is its actual cuff length. Then all lengths and twists range over one compact rectangular bound, and all positive lengths are at least \(\ell_0\).

The ordinary hyperbolic pants construction is smoothly dependent on the finite positive boundary lengths on these compact ranges, with the cusp boundaries prescribed to remain cusps. This is the usual Fenchel–Nielsen construction by two right-angled hexagons (ideal vertices for each cusp), gluing the actual positive boundary circles by the specified twists. For smooth compact convergence one can cut each of the finitely many cusp pants ends along a standard sufficiently small horocycle: on the compact length range these truncated polygons and their ordinary hyperbolic coordinates vary continuously and smoothly with the positive lengths, and the remaining actual cusp cylinder is the fixed standard hyperbolic cusp above that horocycle. The ordinary cusp cylinder of prescribed horocycle circumference is isometric to \(dt^2+c^2e^{-2t}d\theta^2\), so can be parametrized on every compact truncation with the same coordinates. Across positive geodesic cuffs use fixed-width small collar coordinates and the twist translations along the geodesic to obtain smooth assembled metric parametrizations. The widths can be chosen positive on the compact range (6). Equivalently these are the usual smooth local charts for the ordinary Fenchel–Nielsen deformation with all marked cusp lengths fixed equal to zero.

Now pass to a further subsequence for which every length and twist converges. Their limits define the complete finite-area hyperbolic pants assembly on a fixed punctured surface with the same labelled graph and genuinely the same number of cusps. The parametrizations just described give \(q_j^*k_j\to k_\infty\) smoothly on compact sets, preserving the end labels. One can take the three colors simultaneously by successive subsequences, since their number is finite. This also proves the compactness assertion in the finite-label moduli space without invoking compactness in the full fixed original Teichmüller marking.

## 3. An exact vanishing-area-deficit argument upgrades cone-to-cusp convergence

Continue along this subsequence, and pull back both metrics to the same fixed punctured surface, writing simply \(k_j,h_j\) and \(h_j=e^{-2w_j}k_j\). Here \(w_j\ge0\) by (5). Orbifold Gauss–Bonnet for the genuine compact cone surface and ordinary Gauss–Bonnet for the genuine complete finite-area cusp surface give
\[
 \begin{split}
 {\rm area}(h_j)&=2\pi(2g-2+b(1-1/a_j)),\\
 {\rm area}(k_j)&=2\pi(2g-2+b).
 \end{split}
\]
In particular their difference is the exact global deficit
\[
      \int_{S^\circ}(1-e^{-2w_j})\,dA_{k_j}
          =\frac{2\pi b}{a_j}\longrightarrow0 .
\tag{7}
\]
There is no change of markings in this equation after pullback; both metrics were pulled back by the same actual parametrization. Equation (4) becomes
\[
                       \Delta_{k_j} w_j=1-e^{-2w_j},
                         \qquad 0\le\Delta_{k_j}w_j\le1 .
\tag{8}
\]

We explain why the area deficit alone, combined with (8), controls \(w_j\) on every compact ordinary coordinate region. Choose any relatively compact smooth coordinate disk \(D\subset S^\circ\) and smaller concentric disks; the coefficients and ellipticity of the actual \(k_j\) on the closure of \(D\) are uniformly controlled to all orders by the first part of (1). Solve the scalar Dirichlet problem \(\Delta_{k_j}p_j=1-e^{-2w_j}\) on \(D\) with zero boundary. The usual uniformly elliptic maximum principle and barriers give \(-C_D\le p_j\le0\). Standard local estimates also give uniform interior first derivative Hölder bounds for \(p_j\), since the right hand sides are bounded. The function \(w_j-p_j\) is a nonnegative \(k_j\)-harmonic function on \(D\). For a fixed smaller disk of positive \(k_j\)-area bounded below, (7) guarantees a point \(x_j\) in that disk with \(w_j(x_j)\to0\): otherwise \(1-e^{-2w_j}\) would have a uniform positive lower integral there. Hence \((w_j-p_j)(x_j)\) is uniformly bounded. The interior Harnack inequality for the positive harmonic function, with uniform constants on any fixed smaller compact disk in \(D\), bounds \(w_j-p_j\) on that disk independently of \(j\). Since \(p_j\le0\) and \(w_j\ge0\), this bounds \(w_j\) there as well.

Cover any fixed compact subset with finitely many such nested disks. Local elliptic estimates on (8) first bound \(w_j\) in \(C^{1,\alpha}\) on smaller disks (via interior \(W^{2,p}\) estimates for bounded right hand side and smooth uniformly controlled coefficient metrics, choosing \(p>2\)); then the smooth expression \(1-e^{-2w_j}\) and successive Schauder estimates give uniform higher derivatives on smaller compact subsets. Every subsequence therefore admits a further locally smooth sublimit \(w_\infty\ge0\) on compact sets. From (7) and smooth positive convergence of the area elements, every such sublimit must satisfy \(1-e^{-2w_\infty}=0\) identically, since a point with positive value would give a compact disk of positive integral. Thus \(w_\infty=0\). Since this is true of every further sublimit, the entire already chosen subsequence has \(w_j\to0\) smoothly on compact sets. Consequently \(h_j\to k_\infty\) there, proving the second part of (1).

Notice that the cusp/cone comparison is not a uniform comparison all the way out the actual punctures for each finite \(a\): (3) says its ratio tends to zero there. This is consistent with, and does not weaken, smooth convergence on every fixed compact subset as \(a_j\to\infty\). Neither a uniform bound on the full punctured metric end ratio nor convergence of the *old* prescribed marking is asserted. The exact metric estimate (2) remains valid on all actual regular parameter points. QED.
