# Whole three-dimensional isotropic warps with a convex monotone profile

**Theorem.** Let \(f:\mathbb R\to(0,\infty)\) be continuous, convex and nondecreasing, or continuous, convex and nonincreasing. Give \(W_f=\mathbb R^3\) the intrinsic length metric of
\[
                           dx^2+f(x)^2(du^2+dv^2).
\tag{1}
\]
Then \(W_f\) is a complete CAT(0) space and has one compatible full spectral price over each fixed admitted finite field. More generally, if \(C\) is any complete separable CAT(0) space with an actual compatible price on \(C\times_2 H_\infty\) for a separable infinite-dimensional real Hilbert factor, then the entire \(C\times_2 W_f\times_2 H_\infty\) is compatibly priceable over that field. This is existence, not preservation of an arbitrarily preassigned \(C\times H_\infty\) price. For \(C\) a point, the ordinary R181 §4 finite-table transfer gives metric existence over every field. This theorem includes \(f=e^x\) and many nonconstant-curvature warps; it does not assert that arbitrary nonmonotone convex profiles or arbitrary warped Hadamard manifolds admit this construction.

## 1. Exact convex radial profile in native smooth Hadamard surfaces

First let \(f\) be smooth, positive and convex with \(f'>0\) everywhere. Given a target radial band \([-K,K]\), choose \(a>1\) satisfying
\[
                    a f'(-K-1)>f(-K-1),
                    \qquad R=a+K+1.
\tag{2}
\]
For all sufficiently large \(S>0\) there is a smooth convex \(g:[0,\infty)\to\mathbb R\) such that \(g(r)=r\) near zero and
\[
                         g(r)=S f(r-R)\qquad (r\ge a). \tag{3}
\]
Here \(S\) can be chosen arbitrarily large after (2).

Indeed choose a smooth \(0\le\chi\le1\), equal to one near \(a\) from the left and supported in a sufficiently short left neighborhood of \(a\). Use \(k_0(r)=S\chi(r) f''(r-R)\) on \([0,a]\). To match the desired height and slope at \(a\), the remaining acceleration must have mass and first backward moment
\[
 A=S f'(-K-1)-1-\int_0^a k_0(r)\,dr,\quad
 B=S f(-K-1)-a-\int_0^a(a-r)k_0(r)\,dr .
\]
First choose the support of \(\chi\) sufficiently short. Then the limits as \(S\to\infty\) of \(A/S,\ B/S,\ (aA-B)/S\) are strictly positive: the last is \(a f'(-K-1)-f(-K-1)-\int_0^a r\chi(r) f''(r-R)\,dr\), and the first two are similarly small perturbations of the corresponding positive values. Thus \(A>0\) and \(0<B<aA\) for \(S\) large. Put one nonnegative smooth symmetric bump of mass \(A\), centered at \(r_0=a-B/A\in(0,a)\), in a sufficiently short interior interval. Its backward moment is exactly \(B\). Taking \(k\) to be the sum of the tail and this bump, set \(g(r)=r+\int_0^r(r-t)k(t)\,dt\) for \(r\le a\), then extend by (3). Near \(a\), the second derivatives agree and the first derivative and value at \(a\) match, so the gluing is smooth of all orders. Near zero \(g=r\). The convexity is global and \(g'\ge1\).

The polar metric \(dr^2+g(r)^2d\theta^2\) on the whole plane is genuinely smooth, including its origin (it is literally Euclidean near there). Its Gaussian curvature outside the origin is \(-g''/g\le0\) by the standard polar metric formula, and is zero near the origin. It is simply connected and complete: radial travel controls distance to the origin, and bounded radial regions are compact in its smooth topology. Thus the native surface \(M_g\) is a complete smooth Hadamard plane, not a chart with a fake rotational symmetry.

## 2. Genuine priced reflective chains with a spectator

Take the actual smooth page \(B=(M_g\times_2 M_g)/\sqrt2\). Its finite weighted powers with any unchanged genuinely wide-priceable \(C\) and one spare \(H_\infty\) are actual joint prices by repeated applications of the [wide flat-bank product theorem R187](R187-product-with-flat-bank-cofinal-factor-and-spare-isotropy.md) to the admitted Hadamard plane \(M_g\), including positive dilations. If necessary reselect the initial actual \(C\times H_\infty\) price isotropically using the reviewed compact fixed-point lemma; there is no retention requirement on that initial price. Each step of R187 leaves a genuine spare and the thus constructed factor product. In particular (not just as separate factor prices) these are the full input of the [reflective tree selector with a genuine CAT(0) spectator](R191-reflective-tree-products-with-genuine-cat0-spectators.md).

Write \(T_\alpha\) for the genuine circular rotation on native \(M_g\). In \(B\) the complete seam
\[
       D_v=\{(p,T_{2v/S}p):p\in M_g\}
\]
is the true fixed locus of \((p,q)\mapsto(T_{-2v/S}q,T_{2v/S}p)\) in the compact rotation-and-swap group. For every finite ordered station mesh use the intrinsic path-shaped tree of \(B\)-pages glued along successive \(D_v\)'s by identical real page coordinates. Although these fixed loci contain a common origin, the actual accepted reflective theorem works by positive-height separation, one-source exact normal capacities, genuine positive old prefix relays, and a same-field metric limit. Apply the spectator version with \(C\times_2 E\), where \(E\) is a real separable infinite Hilbert factor and the auxiliary diffuse Hilbert factor is an orthogonal summand of the input \(H_\infty\). This gives an actual price on the **whole** product of the intrinsic core chain and \(C\times E\). We do not fit the target rows independently.

## 3. Uniform approximation of the native warp metric

Fix a bounded target coordinate box \(|x|,|u|,|v|\le A_0\) and a common finite upper bound \(D\) on all its target distances. Such an upper bound is provided simply by straight coordinate paths staying within the box. Take \(K>A_0+\sqrt2(D+1)\), choose \(R\) by (2), and choose \(S\) large in §1. Each named mark uses the actual seam \(D_v\), with native factor polar coordinates
\[
                (R+x,(u-v)/S),\qquad (R+x,(u+v)/S). \tag{4}
\]
Include all requested \(v\)'s in the finite station mesh, refined to maximum gap \(\delta\). For smooth \(f\), (1) is a smooth complete Riemannian metric, since radial travel controls \(|x|\) and \(f\) has a positive lower bound on every bounded radial band. More explicitly a curve of bounded length starting in the box has bounded x, and then bounded horizontal travel by that positive lower bound. This also shows properness and existence of minimizing target geodesics. The conserved affine-geodesic quantities \(f(x)^2\dot u,f(x)^2\dot v\) make the horizontal coordinates monotone. Along any such target geodesic between box points \(|x|\le A_0+D<K\). On this entire band (3) makes the native squared speed of the lift (4) **exactly** (1). Sampling at each literal station along the monotone target geodesic, or keeping both endpoints on the same seam if its station is constant, proves
\[
                                  d_{\rm chain}\le d_f. \tag{5}
\]

For the converse it suffices to consider all competing ordered core routes of total native length at most \(D+1\), since (5) holds. Develop all legs as their true native product geodesics in the common \(B\) chart, without moving any common gate. Each factor path has total length at most \(\sqrt2(D+1)\); thus its radial coordinate lies in \([R-K,R+K]\) throughout. Let \(F_{\min}\) and \(F_{\max}\) be the positive minimum and finite maximum of \(f\) on \([-K,K]\). The total angular variation is at most \(\sqrt2(D+1)/(S F_{\min})\). Taking \(S\) large depending only on the box and f, one global real angular lift in each factor, initialized by (4), is consistent at all gates and at the exact endpoint: the seam identity is \(\theta_2-\theta_1=2v/S\) modulo \(2\pi\), and the angles and \(2v/S\) are all uniformly \(O(1/S)\). No winding or excursion near the polar origin occurs for these bounded competing routes. The developed path can have any native contact coordinates on the given seams and need not be minimizing or transverse.

For each native leg between consecutive stations, rotate factor 2 back by the first seam angle. Its adjusted and factor 1 paths start equal and end at a common radius with angular difference at most \(2\delta/S\). The circular comparison arc then bounds the endpoint discrepancy by \(2F_{\max}\delta\). Synchronized CAT(0) convexity gives \(|r_1-r_2|\le2F_{\max}\delta\) along the leg, including the same-seam case with identical radial paths. In the target project the global developed path by
\[
         x=(r_1+r_2)/2-R,\qquad
         u=S(\theta_1+\theta_2)/2,\qquad
         v=S(\theta_2-\theta_1)/2.
\]
Its endpoints are precisely the requested target endpoints. Jensen controls its squared radial derivative by the native half-sum. The squared horizontal derivative is \(S^2(\dot\theta_1^2+\dot\theta_2^2)/2\). With \(L=\sup_{|x|\le K}|f'(x)/f(x)|<\infty\), the radial proximity bound gives
\[
                 f(x)\le e^{L F_{\max}\delta} f(r_i-R),\qquad i=1,2 .
\]
Thus its target length is no more than \(e^{L F_{\max}\delta}\) times the competing native length. Take infima; all rows obey
\[
                  e^{-L F_{\max}\delta}d_f\le d_{\rm chain}\le d_f. \tag{6}
\]
These bounds are uniform over the entire box for all finite label arrangements and all choices of competing gates. In particular \(R,S,M_g\) can be fixed for a bounded box while the station mesh is refined.

By §2 one jointly priced product menu contains all actual spectator coordinates with their exact product metric; its error is no larger than the core error in (6), by the reverse triangle inequality for the Euclidean norm of the two distances. Over each fixed field take the finite-menu transport limit to get the complete (1), with its actual C and spare factor if desired. There is no assumption on convergence of chosen controller prices and no prescribed exterior old full price. The smooth \(W_f\) is Hadamard: in the orthonormal frame \(\partial_x,f^{-1}\partial_u,f^{-1}\partial_v\), the curvature operator is diagonal on the coordinate two-planes, with the two radial curvatures \(-f''/f\) and the horizontal curvature \(-(f'/f)^2\). These follow from \(\nabla_{\partial_x}(f^{-1}\partial_u)=0\), \(\nabla_{f^{-1}\partial_u}\partial_x=(f'/f)f^{-1}\partial_u\) and the analogous identities for v (the same horizontal vector's connection back to \(\partial_x\) is \(-(f'/f)\partial_x\), and the distinct horizontal connections vanish). Completeness and simple connectedness give CAT(0).

## 4. Continuous profiles and strict derivative release

The nonincreasing case reduces by \(x\mapsto -x\) to the nondecreasing case. In that case take nonnegative smooth compactly supported approximate identities \(\rho_j\); the functions \(f_j=f*\rho_j+j^{-1}e^x\) are smooth positive convex, have \(f_j'>0\), and converge locally uniformly to \(f\). On any bounded box, straight coordinate paths give uniformly bounded upper distances for all sufficiently large \(j\), as well as for \(f\). All competing paths of slightly greater bounded length remain in a common bounded radial band, where \(f_j/f\to1\) uniformly and \(f\) is bounded below. Thus both intrinsic distance comparisons follow from the same uniform length comparison on that band, and \(d_{f_j}\to d_f\) uniformly on the box. The continuous warp is proper and complete, because bounded-length paths control x and then horizontal variation, and on bounded coordinate boxes the metric induces the usual topology. It is a length space by definition, hence geodesic. Embed it by the distance convergence into a pointed CAT(0) ultralimit of the smooth \(W_{f_j}\); its geodesic image is convex by uniqueness, so its own metric is CAT(0). The same fixed-field finite-menu limit of the genuinely priced products with C and H gives its asserted full price. No global lower bound for f, positive derivative at a fixed finite r in the unsmoothed target, or real-analyticity is required.
