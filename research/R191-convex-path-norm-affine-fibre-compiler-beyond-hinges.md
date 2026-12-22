# Convex path norms from whole affine seams: a fibre compiler strictly beyond positive hinges

Fix a field in the audited actual affine-motion and reflective-controller scope. For unit vectors \(n_1,\ldots,n_N\in\mathbb R^m\), define the **path norm** of \(h\in\mathbb R^N\) by
\[
 \Phi(h)=
 \min_{\substack{z_0=z_{N+1}=0\\ n_i\cdot z_i=h_i,\ i=1,\ldots,N}}
                \sum_{i=0}^N\|z_{i+1}-z_i\|.
\tag{1}
\]
Let \(h(s)=(\ell_1(s),\ldots,\ell_N(s))\) be affine on \(\mathbb R^d\). Suppose \(g:\mathbb R^d\to(0,\infty)\) is a positive locally uniform limit of finite nonnegative sums of such \(\Phi(h(s))\), allowing different motifs and a positive constant. Then the whole scalar fibre \(Y=(\mathbb R^d_s\times\mathbb R_t,\|ds\|^2+g(s)^2dt^2)\) has simultaneous finite-menu approximation by true Euclidean page paths whose seams are **entire affine subspaces**. Consequently, for any positive continuous convex \(f\) on a finite-dimensional Euclidean base, \(\mathbb R^b\times_f Y\) has one actual compatible full price at original scale, and can be carried with any eligible CAT(0) spectator and a genuine Hilbert spare at any fixed physical dilation. There is no arbitrary prior full-price prescribed extension. These fibres strictly exceed the positive affine-hinge class, even for smooth positive convex coefficients. This is not a compiler for arbitrary curved fibres or the full \(\mathbb H^2\) fibre.

## 1. The actual finite motif and its two-sided metric estimate

The minimum in (1) exists: \(z_i=h_i n_i\) is one feasible tuple and bounded length controls every \(\|z_i\|\) in the finite product. Positivity and finiteness follow from
\[
            2\max_i |h_i|\le\Phi(h)\le2\sum_i|h_i|.
\]
Symmetry, homogeneity and the triangle inequality follow by taking negated, scaled and summed feasible tuples. Thus \(\Phi\) is a genuine norm. Shifting each \(z_i\) by \((h_i'-h_i)n_i\) proves \(|\Phi(h')-\Phi(h)|\le2\sum_i|h_i'-h_i|\).

First take one positive \(g(s)=\Phi(h(s))\). For a true phase slab of width \(\Delta\), use successive native Euclidean \((s,z)\)-pages with the literal full affine seam sequence
\[
     z=0,\qquad n_i\cdot z=\Delta\ell_i(s)\quad(i=1,\ldots,N),\qquad z=0.
\tag{2}
\]
The first and last rails are whole affine subspaces of codimension \(m\); the intermediate seams are full affine hyperplanes. Use their unmodified native coordinates on each registration. Include all target phases as literal zero-rail stations in an ordered mesh of maximal slab width \(\delta\). For a nonnegative weighted sum of finitely many motifs, concatenate their separate round trips to the zero rail in each slab, using \(\Delta\) times the corresponding coefficient in their right-hand sides. Different fixed motif dimensions can be padded with unused Euclidean coordinates, set to zero in comparison routes and, because the gates are independent of them, removed from competitors by orthogonal projection. A constant can be treated as a one-step constant-height motif. This makes one true finite page path for the whole menu, not a collection of single-wire approximations.

On one slab consider any native tuple of ordered gates with spatial coordinates \(s_i\), start \(s_0\), spatial endpoint increment \(S\), and total spatial variation \(V\), the sum of the absolute native spatial increments. Define \(L=\sum_i\operatorname{Lip}(\ell_i)\) (for multiple motifs, use the coefficient-weighted sum). If each actual \(z_i\) is shifted by \(\Delta(\ell_i(s_0)-\ell_i(s_i))n_i\), it has exactly the frozen height at \(s_0\). This changes the sum of transverse leg lengths by at most \(2\Delta L V\), since \(\|s_i-s_0\|\le V\) and each gate appears in at most two legs. The actual transverse total is thus at least \(\Delta g(s_0)-2\Delta L V\), using the genuine frozen optimization (1) and the zero resets at motif ends. Minkowski applied to the native list \((\Delta s_i,\|\Delta z_i\|)\), and the \(1\)-Lipschitz dependence of the Euclidean norm on its nonnegative transverse argument, give a slab lower bound by the frozen norm
\[
                        \sqrt{\|S\|^2+(\Delta g(s_0))^2}
\]
minus \(2\Delta L V\). The corresponding target affine spatial interpolation along the slab has length at most that frozen norm plus \(2\Delta L V\), since \(g\) has Lipschitz constant at most \(2L\). Sum over slabs, using total \(V\) at most native length, to get \(d_{\rm target}\le(1+4\delta L)d_{\rm chain}\).

Conversely take a target near-minimizing path with monotone phase. Clipping and running maximum make phase monotone without increasing speed while keeping its spatial trace (as in the scalar affine-line compiler). Sample at the slab endpoints, assigning any zero-advance plateau to an adjacent portion. At each slab use genuine frozen optimizing transverse routes from (1), including all zero resets, and put the native spatial increments along the chord in proportion to the nonnegative frozen transverse leg lengths. Their sum of weights is \(\Delta g(s_0)>0\); zero-weight legs need zero allocated spatial increment. With frozen transverse data this costs exactly the frozen norm. Correct each true gate along its normal as above, with total extra cost at most \(2\Delta L V\), where \(V\) is now bounded by the target slab's total spatial variation. The target slab length is bounded below by the norm of the spatial endpoint increment and the actual weighted phase integral, which differs from \(\Delta g(s_0)\) by at most \(2\Delta L V\). This proves the opposite estimate
\[
              (1+4\delta L)^{-1}d_{\rm target}
                   \le d_{\rm chain}\le(1+4\delta L)d_{\rm target}.
\tag{3}
\]
Same-phase rows use their true zero rail and equal the Euclidean base gap. For locally uniform limiting \(g\), compare bounded-length routes on their common bounded spatial band, where \(g>0\), and choose the mesh after the coefficient approximation. All rows then converge jointly. Completeness and geodesicity follow from the bounded base-band positive coefficient estimates, as in the scalar compiler.

For the outer warp and pricing, use the [higher-dimensional affine-hyperplane compiler](R191-higher-dimensional-affine-hyperplane-fibre-warps.md) and its codimension-independent supporting construction as in [the commuting-footprint tree](R191-global-convex-footprint-trees-by-commuting-projections.md), §1. In a native actual \(\mathbb R^b\times_f \mathbb R^{d+m}\) page **every** affine fibre subspace in (2) is the precise fixed locus of its true fibre isometry \(z\mapsto2\pi_H z-z\) in full fibre notation. Its reflection negates the whole normal space in the genuine warped tangent. The [actual Euclidean Haar-cap invariance](R191-euclidean-motion-cellwise-equivariance-by-explicit-haar-caps.md) supplies the needed same-price pointwise reflection cells even for high-dimensional O(q), and positive auxiliary heights make each finite reflective path compiler actual. These are all entire affine subspaces, not compact epigraph clips or imaginary simultaneous station constraints. Scalar outer-warp distance depends only on the true intrinsic fibre gap; a scalar geodesic lifts through the actual ordered contacts without changing the warp length. Therefore the same finite \(Y\)-menus from (3) transfer to true joint outer warped prices with the unchanged spectator and spare. No field or relative physical scale changes during that cofinal limit.

## 2. Exact dual norm with a noncentrally symmetric exposed face

For (1), its dual ball \(D\subset\mathbb R^N\) is
\[
 D=\left\{\lambda:\ \exists c\in\mathbb R^m\text{ with }
           \left\|c-\sum_{j=1}^i\lambda_j n_j\right\|\le1
                         \quad(0\le i\le N)\right\}.
\tag{4}
\]
Here the \(i=0\) sum is zero. This is the explicit convex ball feasibility condition, not an assumed optimization separation: on the space of \(z=(z_1,\ldots,z_N)\) use the norm \(\sum\|z_{i+1}-z_i\|\). Then (1) is its quotient norm by the surjective linear map \(z\mapsto(n_i\cdot z_i)_i\). The functional with coefficients \(\lambda_i n_i\) is bounded by this norm exactly when its representation on the difference-vector subspace extends, by real Hahn–Banach, to the full product of differences (whose primal norm is the sum of Euclidean norms) with dual norm at most 1. Write those dual vectors \(p_0,\ldots,p_N\) with \(\|p_i\|\le1\). Equality of native coefficients is exactly \(p_{i-1}-p_i=\lambda_i n_i\); set \(c=p_0\) to obtain (4). Conversely such vectors supply the norm bound by the Euclidean Cauchy inequalities, giving equality of the described dual balls.

Take \(m=2,N=3\), with
\[
                    n_1=(1,0),\quad
                    n_2=(-1,1)/\sqrt2,\quad n_3=(0,1).
\]
For \(\lambda_1=2\), the two first cumulative points \(0,(2,0)\) have distance 2, forcing the unit disk center \(c=(1,0)\). The next cumulative point relative to that center is \((x,1-x)\), where \(x=1-\lambda_2/\sqrt2\); its unit disk constraint is equivalent to \(0\le x\le1\). The last cumulative point is \((x,1-x+\lambda_3)\). Thus the exposed face
\[
                             D\cap\{\lambda_1=2\}
\]
affinely identifies, in its two remaining coordinates, with the **closed right half unit disk**. This is an actual exposed face, since \(\lambda_1\le2\) in (4) and \((2,0,0)\) is feasible (also \(\Phi(1,0,0)=2\) directly). It is not centrally symmetric: the vertical section at \(x=0\) has diameter 2, at \(x=1\) it is a single point, and any central symmetry would swap these opposite extremal sections.

## 3. A concrete coefficient impossible even as a local positive hinge limit

Set \(g(s_1,s_2)=\Phi(1,s_1,s_2)\) for that motif. It is convex, globally Lipschitz, and everywhere at least 2. The one-sided directional derivative at \(s=0\) is the support function of the above exposed face in its \((\lambda_2,\lambda_3)\) coordinates: in the dual maximum at \(h=(1,0,0)\) only \(\lambda_1=2\) can be an active maximizer, and compactness of D gives the usual exact one-sided derivative (use maximizers along any sequence of decreasing difference quotients and take a subsequence). A support function is linear plus even if and only if its body is centrally symmetric, by translating away the linear part and uniqueness of the supporting convex body. The directional derivative here is not of that form.

By contrast, on any neighborhood of zero a positive affine-hinge sum has the form \(\int|\beta+\alpha\cdot s|\,d\mu(\beta,\alpha)\) for a finite positive measure on the augmented coefficient unit sphere, and so does any locally uniform limit of such sums on that neighborhood. Indeed evaluate at \(0,\pm r e_i\) for a small fixed r in the neighborhood; the sum of the absolute affine evaluations for a unit coefficient vector is bounded away from zero. Hence the coefficient masses are uniformly bounded and weak subsequential compactness recovers such an integral for the limit. Its one-sided directional derivative at zero is
\[
 \int_{\beta\ne0}\operatorname{sgn}(\beta)\,\alpha\cdot v\,d\mu
                  +\int_{\beta=0}|\alpha\cdot v|\,d\mu ,
\]
by domination. This is linear plus even. Thus the above **one actual positive path-norm profile lies outside the positive hinge closure on every neighborhood of zero**. Smooth examples follow: positive compactly supported mollification of this g is a locally uniform limit of finite positive sums of its affine-translated motifs, and for sufficiently small mollifier size remains separated from the closed positive hinge class on any one fixed compact neighborhood exhibiting the obstruction. Such mollifications are convex and everywhere strictly positive, so their full smooth nested warped metrics are also priced by (3).

The larger class still has a real limitation relevant to a hyperbolic fibre seed. For a single variable s, every norm-of-affine profile \(g(s)=\Phi(u+s v)\) has \(g_{\rm even}(s)/s\) nonincreasing for \(s>0\): it equals \([\Phi(v+u/s)+\Phi(v-u/s)]/2\), an even convex function of \(1/s\). This persists under finite positive sums and locally uniform limits. Thus the [four lapse-sample obstruction on long hyperbolic geodesic rails](R191-positive-affine-hinge-lapse-obstruction-for-all-hyperbolic-geodesic-rails.md), §3, applies to this new **frozen affine norm motif** too. No arbitrary affine-subspace tree, other metric approximation, or full hyperbolic fibre is ruled out by this lapse calculation.
