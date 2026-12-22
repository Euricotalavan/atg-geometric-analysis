# A pointed GH obstruction for large hyperbolic balls in autonomous affine-norm lapse planes

Let \(r_*>0\) be the unique solution of \(r_*\tanh r_*=1\). For a normed real vector space \(E\) and vectors \(u,v\in E\), with \(\|u+s v\|>0\) for all \(s\in\mathbb R\), equip the plane with the complete intrinsic length metric
\[
                 ds^2+g(s)^2dt^2,\qquad g(s)=\|u+s v\|.
\tag{1}
\]
The norm, its space, and \(u,v\) may vary between models. Finite positive sums of such lapses are included by an \(\ell^1\) sum norm, and arbitrary uniform physical dilations and pointed centers are included. If \(R>r_*\), then the compact pointed radius-\(R\) ball of curvature-\(-1\) \(\mathbb H^2\) cannot be the pointed Gromov–Hausdorff limit of compact radius-\(R\) balls of (1), with their actual ambient distances. In particular there is a strictly positive qualitative pointed GH distance floor for this family at fixed R.

This is a **metric** obstruction for the autonomous norm-of-affine warped-plane family, not just a lapse discrepancy in a chosen identification. Its hypothesis is pointed GH convergence of the whole balls, including the usual mutual approximate density; it is not an obstruction to arbitrary finite table fits using uncontrolled additional points. It says nothing against general affine-subspace page trees, independently selected local lapse charts, or compatible pricing of hyperbolic space.

## 1. Compactness rules out high slopes and interior pinches

Suppose for contradiction such pointed GH convergence holds. Move the native centers to \((0,0)\) by shifting the affine arclength \(s\) and the phase \(t\), and rescale only phase to normalize \(g_i(0)=1\). This leaves the actual pointed metrics and the affine-norm form unchanged. Set \(L_i=\|v_i\|\) in each normalized model. The reverse norm inequality gives, for every native center coordinate \(s_0\) and real \(x\),
\[
                      |g_i(s_0+x)-L_i|x||\le g_i(s_0).
\tag{2}
\]
Also \(g_i\) is \(L_i\)-Lipschitz.

Here is the packing test. Whenever \(L_i>0\) and \(\epsilon_i=g_i(s_0)/L_i\to0\) for a fixed \(|s_0|<R\), use the actual rescaled phase coordinate \(t'=L_it\). Its lapse at \(s_0\) is \(\epsilon_i\), and by (2) its lapse at \(s\) is at least \(|s-s_0|-\epsilon_i\). Fix \(a>0\) with \(|s_0|+2a<R\). For each finite N place \(N\) actual points at \(s=s_0+a\), with \(t'=4k\), \(1\le k\le N\). Each is at distance at most \(|s_0|+4N\epsilon_i+a\) from the pointed center by the literal radial-to-\(s_0\), phase, radial route, so for large i all lie in the radius-R ball. A competing path between two such points that visits \(s<s_0+a/2\) pays at least \(a\) in absolute spatial variation. If it stays at \(s\ge s_0+a/2\), it pays at least \((a/2-\epsilon_i)|\Delta t'|\ge a\) for small \(\epsilon_i\). Thus the actual points are pairwise \(a\)-separated for arbitrary fixed N. A sequence of compact balls converging in GH to one compact ball has a uniform bound on \(a\)-separated cardinalities, by transferring such a separated set to a sufficiently close finite net of the limit. This is a contradiction.

If the slopes were unbounded, take a subsequence \(L_i\to\infty\) and use \(s_0=0\), \(\epsilon_i=1/L_i\). Hence the slopes are bounded. Arzelà–Ascoli and \(g_i(0)=1\) give a locally uniform subsequential limit \(g\), continuous nonnegative, on the whole real line. If \(g(s_0)=0\) at some \(|s_0|<R\), then \(s_0\ne0\) and \(L_i\ge(1-g_i(s_0))/|s_0|\) is bounded away from zero. This again contradicts the packing test at that fixed \(s_0\). Consequently \(g>0\) on \((-R,R)\), not merely near the pointed center.

## 2. The compact central strip has its actual local H² metric

Choose \(r_*<R_2<R_1<R\). For fixed sufficiently small \(h>0\), every coordinate point \((s,t)\) with \(|s|\le R_1\), \(|t|\le h\) belongs to the radius-R source ball with a uniform positive margin: a literal radial plus phase route costs at most \(R_1+h\sup_i\max_{|s|\le R_1}g_i(s)<R\). Use approximate isometries to the pointed hyperbolic ball furnished by GH convergence. Pass to a diagonal subsequence on a countable dense coordinate grid in this rectangle. On the rectangle the upper bound
\[
 d_i((s,t),(s',t'))\le |s-s'|+C|t-t'|
\]
holds uniformly by literal coordinate paths. The images of the grid therefore extend to a continuous map \(F\) on the rectangle, with images in the **interior** of the hyperbolic ball by the uniform radius margin and the pointed convergence.

This map is a local metric isometry from the positive continuous warped metric \(ds^2+g(s)^2dt^2\) on the open rectangle. At each point take a small closed coordinate neighborhood strictly inside the rectangle, with an actual positive lower bound for \(g_i\) and g on its spatial band. For pairs in a smaller neighborhood, short straight native paths bound their distances above by quantities less than the necessary cost of a path exiting the larger neighborhood: control first the spatial displacement by path length, then the phase displacement by the positive lower lapse on that band. Thus the relevant ambient native distance infima are exactly local there. Uniform relative comparison \(g_i/g\to1\) on that band gives convergence of those local distances to the intrinsic local warped distances. The actual GH limits of the same pairs, first on the dense grid and then by continuity, are their distances between images under F. This proves the local isometry; it does **not** assume global lower lapse bounds outside the observed central spatial band.

In particular \(F(s,0)\) is a single genuine unit-speed hyperbolic geodesic for \(|s|\le R_1\): the two corresponding source points have distance exactly \(|s-s'|\), because every native path costs at least its spatial displacement and the native radial segment realizes it. The local isometry F is locally injective and has open image locally by invariance of domain, applied to the open coordinate domain and the hyperbolic plane. After restricting to a small enough phase strip about the compact central subarc \(|s|\le R_2\), the entire restricted map is injective: otherwise two distinct source points of shrinking phase width would share images, and a subsequence would limit to two central-rail points with equal image. The central line is injective, so both points then approach the same source point and eventually belong to a single local injectivity neighborhood, a contradiction. Allow a small extra spatial margin when making this restriction. Thus F describes a true connected **open** hyperbolic neighborhood of that compact rail, in the native \(s,t\) coordinates.

## 3. The autonomous phase action gives the actual Jacobi lapse

Small phase translations are exact local isometries of the autonomous continuous metric because they leave its speed formula unchanged. Via the just established true local isometry they give local hyperbolic isometries on the open neighborhood (restrict to a narrower common phase strip). Each such local isometry is the restriction of one global hyperbolic isometry: choose three noncollinear sufficiently nearby points in a small open ball where both initial and translated charts are metric isometries. Their ambient hyperboloid vectors, and the three image vectors, have the same Lorentz Gram matrices by their actual distance preservation. The linear map matching them is therefore a full Lorentz isometry preserving the positive sheet. It agrees with the local map on a neighborhood since all distances to those three landmarks determine a fourth hyperboloid point uniquely. Overlapping such neighborhoods continue the equality to the connected domain of the translated strip.

The resulting hyperbolic isometries \(A_t\) for small t form a continuous local one-parameter group: their values on these three fixed nearby points depend continuously on t, and their multiplication law holds on a common open subset by the actual phase translations, hence globally. Thus this group is smooth. One can see this directly from real matrix logarithms near the identity in the Lorentz model: the matrices commute by the local group law, their small logarithms add and depend continuously on t, so they are \(t\) times a fixed matrix. We therefore have the genuine smooth chart formula \(F(s,t)=A_tF(s,0)\) for the considered rail and small t. Its infinitesimal metric is exactly \(ds^2+g(s)^2dt^2\). Indeed a continuous positive coefficient gives this same first-order norm by relative speed comparison on small coordinate neighborhoods, and the map is already a local metric isometry; its now smooth derivatives have those norms and products. In particular the actual phase field along \(F(s,0)\) is orthogonal and has positive norm \(g(s)\).

The phase action takes the genuine unit \(s\)-geodesic to genuine unit \(s\)-geodesics. Its orthogonal variation field along the central rail is a Jacobi field; in curvature \(-1\), its scalar coefficient against a parallel unit normal obeys \(g''=g\), with sign chosen positive on the rail. Hence on the physical arclength segment \([-R_2,R_2]\),
\[
                        g(s)=A\cosh s+B\sinh s,\qquad A>0 .
\tag{3}
\]
This conclusion came from metric compactness and the actual phase Killing motion, not from assuming any chosen chart convergence in the original GH comparisons.

## 4. The invariant norm-lapse ratio contradicts (3)

For every norm-of-affine lapse \(g_i\) and \(s>0\) the even ratio
\[
   \frac{g_i(s)+g_i(-s)}{2s}
         =\frac{\|v_i+u_i/s\|+\|v_i-u_i/s\|}{2}
\]
is nonincreasing in s: the right side as a function of \(1/s\) is even and convex, thus nondecreasing on the positive half-line of that argument. Local uniform convergence preserves the inequality. But (3) makes this even ratio \(A\cosh s/s\). Its derivative has the sign of \(s\tanh s-1\), so it strictly increases between \(r_*\) and \(R_2>r_*\). This is impossible. This last part is the same lapse inequality as in the [positive affine-hinge and path-norm discussion](R191-convex-path-norm-affine-fibre-compiler-beyond-hinges.md); the additional packing and phase alignment above turn it into a pointed GH statement for this particular autonomous metric family.
