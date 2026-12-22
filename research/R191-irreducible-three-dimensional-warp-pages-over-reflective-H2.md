# Whole irreducible three-dimensional warped pages along one complete curved H² seam

**Theorem.** Fix a field in the audited reflective-selector and scalar-bank product scope. Given any finite list \(a_1,\ldots,a_m>0\), the complete smooth three-dimensional Hadamard manifolds
\[
 P_i=(\mathbb R_{x_i}\times\mathbb R_z\times\mathbb R_t,\quad
       dx_i^2+dz^2+\cosh^2(a_i x_i)\cosh^2 z\,dt^2)
\tag{1}
\]
admit an exact intrinsic CAT(0) book over their complete common plane \(D=\{x_i=0\}\) with one compatible spectral price, at the displayed original physical scale. Every declared page is locally irreducible everywhere (not a Riemannian product, even locally), and different \(a_i\)'s give globally nonisometric smooth page metrics. The common seam is a true curvature-\(-1\) H², with its full intrinsic metric and literal common labels. This can be made relative to one existing original page at its **selected** full price, or to the larger selected umbrella below. Neither arbitrary preassigned full prices, arbitrary nonreflective seams, nor full H³ is asserted.

## 1. One true smooth umbrella, with all pure types present

Use \(\mathbf x=(x_1,\ldots,x_m)\) and
\[
 U=(\mathbb R^{m+1}_{(\mathbf x,z)}\times\mathbb R_t,\quad
                  |d\mathbf x|^2+dz^2+f(\mathbf x,z)^2dt^2),
 \qquad f(\mathbf x,z)=\cosh\!\sqrt{\sum_i a_i^2 x_i^2}\,\cosh z .
\tag{2}
\]
The radial cosh factor is smooth at the origin by its power series in \(\sum_i a_i^2x_i^2\), with \(f\ge1\). Positivity of its full horizontal Hessian follows first in linear coordinates \(\xi_i=a_i x_i\), \(r=|\xi|\). At \(r>0\) the tangential-to-r sphere eigenvalue is \(\sinh r\cosh z/r>0\), repeated \(m-1\) times, and in the radial-\(z\) plane the Hessian matrix is
\[
 \begin{pmatrix}
 \cosh r\cosh z&\sinh r\sinh z\\
 \sinh r\sinh z&\cosh r\cosh z
 \end{pmatrix}
\]
with eigenvalues \(\cosh(r+z),\cosh(r-z)>0\). The limits at \(r=0\) are positive as well. The nonsingular linear coordinate change pulls this Hessian back by congruence, preserving strict positivity. For \(m=1\), use the same even expression directly in \(x_1\).

The signed scalar-warp metric in (2) is genuinely compatibly priced and belongs to the class with finite **metric** flat-bank cofinal approximants: use the audited [higher-base continuous scalar warp banks](R190-relative-higher-base-continuous-scalar-warp-books.md), applying its two-wing construction to the restrictions on \(t\ge0\) and \(t\le0\) after sign reversal. Its whole signed native metric is exactly its two-wing metric; a path between opposite signs crosses the shared flat, while a path between same-sign endpoints can be clamped to that side without increased length by deleting the exceptional vertical derivative. That source explicitly constructs true finite Euclidean-piece bank trees for finite menus, not just a price on one warp. Hence [R187 iterative flat-bank products](R187-product-with-flat-bank-cofinal-factor-and-spare-isotropy.md) provide every actual finite weighted power of U over the same field, with arbitrary needed wide spare. Uniform scalar rescaling of a factor preserves the finite flat-bank metric hypothesis. This checks the stronger input to diffuse equivariance, rather than assuming product closure of compatible prices generally.

All these spaces are complete smooth Hadamard. Here are curvature details to make the claim intrinsically geometric. In a scalar warp \(g=dX^2+f(X)^2dt^2\) with Euclidean horizontal coordinates, put \(T=f^{-1}\partial_t\). For constant horizontal vectors \(V,W\), the Koszul formula gives
\[
 \nabla_V W=0,\qquad \nabla_V T=0,\qquad
 \nabla_T V=\frac{Vf}{f}T,\qquad
 \nabla_T T=-\frac{\nabla f}{f},\qquad [V,T]=-\frac{Vf}{f}T .
\]
Thus horizontal two-plane curvatures vanish, and on mixed bivectors \(V\wedge T\) the curvature block is \(-f^{-1}\operatorname{Hess}f\), with no other block terms (e.g. \(R(V,T)T=-\operatorname{Hess}f(V)/f\), and \(R(V,W)T=0\)). Hence the full sectional curvature is nonpositive. The ambient metric dominates the Euclidean coordinate metric since \(f\ge1\), and is locally uniformly equivalent to it on every bounded neighborhood, which proves completeness. Simply connectedness follows from the coordinates.

The subgroup of coordinate sign reflections \(x_j\mapsto-x_j\) is genuine. The joint sign involution \(\sigma(\mathbf x,z,t)=(-\mathbf x,z,t)\) has fixed submanifold \(D=\{\mathbf x=0\}\). By geodesic uniqueness each coordinate submanifold with only \(x_i\) potentially nonzero is a complete convex subspace, as the intersection of fixed-point sets of the other coordinate reflections. Its induced pure metric is exactly (1). The common fixed locus D is likewise complete convex, with induced metric \(dz^2+\cosh^2z\,dt^2\), the global Fermi metric about a complete geodesic of curvature-\(-1\) H².

## 2. The pages are genuinely different and do not split

For \(P_i\), write \(f_i=\cosh(a_i x)\cosh z\). Its Hessian divided by \(f_i\) in the Euclidean horizontal orthonormal basis \((\partial_x,\partial_z)\) is
\[
 \begin{pmatrix}
        a_i^2 & a_i\tanh(a_i x)\tanh z\\
        a_i\tanh(a_i x)\tanh z & 1
 \end{pmatrix},
\]
strictly positive definite at every point. Its trace is \(a_i^2+1\). Hence the scalar curvature is constantly \(-2(a_i^2+1)\) on this whole page, distinguishing physically different \(a_i\)'s even without a seam registration. At the seam the three sectional eigenvalues are \(0,-a_i^2,-1\); in particular a page is not H³.

To exclude any local Riemannian product, diagonalize the positive horizontal Hessian at any point in the page. Its two horizontal eigenvectors \(V_1,V_2\) yield curvature endomorphisms \(R(V_1,T)\) and \(R(V_2,T)\) that are nonzero rotations in the planes they span with T, with respective one-dimensional kernels \(\mathbb R V_2\) and \(\mathbb R V_1\). Their common kernel is zero. A nontrivial local product in dimension three has a one-dimensional parallel tangent factor, so locally has a nonzero parallel unit vector field. Every curvature endomorphism annihilates that vector, by the definition of the curvature of the connection, contradiction. This proves local irreducibility without requiring a global holonomy classification.

## 3. One selected reflective price, all heterogeneous mixed rows

Apply the independently audited [exact reflective normal capacity and whole-book theorem](R191-exact-reflective-normal-capacity-and-curved-diagonal-books.md) to the entire U with the joint sign involution \(\sigma\). The finite-power hypothesis was verified in §1. This selects one actual full source price on the literal original U (the constant copy in the invariant diffuse construction). It gives a true relative book of as many complete U copies as needed over the whole fixed locus D, retaining this chosen original U and every registered full pure copy. Its native reflective capacities hold for each finite common \(S\subset D\) containing the relevant contacts in its convex hull, because every true outgoing normal is carried to its opposite by the actual involution. All other hypotheses and the actual one-price selection are those of the audited reflective result, not a new inference from shared wire values.

In the corresponding copy of U keep just its native \(P_i\). Distances to every contact \(q\in D\), as well as all native same-page distances, use the exact metric of \(P_i\) by convexity proved above. Thus between different declarations \(P_i,P_j\) the already selected U-book row is exactly
\[
                    \min_{q\in D}\bigl(d_{P_i}(x,q)+d_{P_j}(q,y)\bigr),
\]
the whole intrinsic heterogeneous book row. Within each page and on the common seam the pure rows are also exact. Domain completeness, D closed convex, and the true detour geodesic ensure the resulting page union is a genuine convex intrinsic CAT(0) book in the appropriate enlargement. If desired keep the whole actual old U with its exact U-to-new-page detours in the relative statement, or restrict it to one old native \(P_i\). Every claimed price is a restriction of this one chosen extension; no individually preassigned source prices are matched.

## 4. Rotating meridians: a second irreducible family with flexible seam incidences

On \(\mathbb R^2_X\times\mathbb R_t\) instead take \(f(X)=\cosh|X|\). Its horizontal Hessian has positive radial and azimuthal eigenvalues \(\cosh|X|\) and \(\sinh|X|/|X|\) (value 1 at zero), so the same arguments make it complete, Hadamard, and locally irreducible. It has exactly the same scalar-bank finite-power property. The whole compact \(O(2)\) acts isometrically on X. Every intrinsic plane over a line through \(X=0\) is a true reflective waist, with induced metric \(ds^2+\cosh^2s\,dt^2\), i.e. complete H². Different waist planes intersect on the common genuine t-axis, with arbitrary allowed horizontal incidence angles. The [registered reflective curved-seam tree theorem](R191-registered-reflective-curved-seam-trees.md), using the same compact group for those reflections, realizes finite trees of complete copies along any such repeating or intersecting meridians, with the one selected common pure template. This is a finite tree construction, not a cyclic fan gluing or H³ polar approximation: its own angular warp in the horizontal plane is \(r^2d\theta^2\), not \(\sinh^2r\,d\theta^2\).


**Review status.** Independent analytic review passed on curvature block, irreducibility, true umbrella convexity and weighted-power source, and selected reflective-price restriction. Not Lean-formalized.
