# Exact small hyperbolic orthogonal grids by disjoint convex-warp bumps

**Theorem.** Fix \(d\ge3\), and any finite signed radial pattern on the \(d\) mutually orthogonal axes through the origin of curvature-\(-1\) \(\mathbb H^d\), including the origin. For all sufficiently small common positive multipliers \(\epsilon\) of its radial parameters the full metric table has one compatible spectral price. In fact it embeds isometrically in a single complete smooth scalar-warped space
\[
 (\mathbb R^{d-1}\times\mathbb R,\quad |dx|^2+F_\epsilon(x)^2 dz^2),\qquad F_\epsilon>0\ \text{smooth convex}.
\]
This is not a product-of-trees embedding. The threshold depends on the finite pattern; there is no cofinal fixed-radius claim. Over each admitted finite prime field use R181; R181 finite-table transfer gives the same joint metric over every field.

## 1. Actual positive source for a scalar warp over a Euclidean base

Use the R180/R181 separated-epigraph argument in affine dimension \(d\). At numerical \(z\)-stations use actual Euclidean \(d\)-pages with \(d-1\) base coordinates and one height. Between stations use \(K_i=\{(x,u):x\in C,\ \sigma_i u\ge h_i F(x),\ |u|\le H\}\), where \(h_i\) is half the station increment, signs alternate, and \(C\) is a large fixed Euclidean convex ball. These actual convex positive-diameter seams are disjoint consecutively since \(F>0\). Relative convex attachment in the true \(d\)-flat and its positive old relay give one exact priced chain. The minimizing heights may be lowered to their lips. Compare each resulting length through the norm of base displacement and the appropriate weighted \(F\)-height. For the upper bound sample an actual warped geodesic at the stations; its \(z\)-coordinate is monotone by the first integral \(F^2\dot z\), and Minkowski plus the local Lipschitz bound for \(F\) gives a link error bounded by a constant times angular width times base variation. For the lower bound interpolate the discrete base vertices linearly at constant \(z\)-speed per slab, with the same error bound. A finite bounded-cost route stays in the chosen large compact base ball by its total horizontal length. Refine and use fixed-field compatible-price closure. The proof uses no unproved nonflat-controller selector. The constructed physical \(F_\epsilon\ge1/2\) ensures completeness; smooth convex \(F\) gives nonpositive sectional curvature by the scalar warped-product formula (horizontal curvature zero, vertical mixed curvature from \(-F^{-1}\mathrm{Hess}F\)).

## 2. A generic tilted orthogonal frame and the positive quadratic form

Choose a Euclidean orthonormal axis frame \(E_i=(v_i,t_i)\), vertical components \(t=(t_1,\ldots,t_d)>0\) close to \((1,\ldots,1)/\sqrt d\), and horizontal plane identified with \(t^\perp\) in axis coordinates. The \(v_i\) are projections of the coordinate vectors. Put \(w_{ij}=t_jv_i-t_iv_j\). There is a unique quadratic form Q with \(Q(w_{ij})=1\) for \(i<j\): the \(w_{ij}\) are nonzero scalar multiples of all edge vectors of the affinely independent simplex \(e_i/t_i\) in \(\{t\cdot x=1\}\), and edge lengths determine a quadratic form on its edge span by polarization. At balanced \(t\), \(|w_{ij}|^2=2/d\), so \(Q=(d/2)I\). Continuity makes Q positive definite throughout a neighborhood.

Choose \(t\) in that neighborhood so each distinct-axis mixed chord from \(aE_i\) to \(bE_j\) has nonzero vertical increment \(bt_j-at_i\), and its projected chord line is distinct from every other mixed projected chord line and from every axial line. This only excludes finitely many hyperplanes in \(t\). Within the same pair of axes, a projected chord line determines both endpoints by intersection with the two independent axial lines. In \(d=3\), distinct pairs share an axis: coincidence needs the same endpoint there and collinearity of their three nonzero endpoints; the relation \(\sum_i t_i v_i=0\) is unique, so this forces \(\sum_i t_i/a_i=0\) for those signed radial parameters. In \(d\ge4\), any three different projected axes are linearly independent, excluding any such coincidence, including between disjoint axis pairs. No chord line can coincide with an axial line, which goes through 0, since its two endpoint vectors are independent. Choose a Euclidean ball through an interior point of each projected chord, away from every other actual projected chord line and every axial line; the balls can be disjoint. Let \(\psi_j\ge0\) be a smooth bump in that ball positive along a nonempty chord interval.

## 3. Exact second coefficient for the true baseline marked endpoints

In coordinates divided by the small physical scale use
\[
 g_{\epsilon,0}=|dx|^2+(1+\epsilon^2Q(x)/2)^2 dz^2.
\]
The label for \(aE_i\) is the actual \(g_{\epsilon,0}\)-geodesic at signed time \(a\) with initial vector \(E_i\) from 0. These unit-speed endpoint placements vary smoothly and evenly in \(\epsilon\). For a limiting Euclidean endpoint \((A,u)=a(v_i,t_i)\), the endpoint derivative with respect to the parameter \(\epsilon^2\) at zero is
\[
 (\delta A,\delta u)=\bigl(u^2Q^\sharp A/6,\,-uQ(A)/3\bigr).
\]
Indeed to first order the warped equations are \(x''=\epsilon^2(z')^2Q^\sharp x+O(\epsilon^4)\) and \(z''=-2\epsilon^2 z'\langle Q^\sharp x,x'\rangle+O(\epsilon^4)\); integrate twice with zero initial corrections along the Euclidean axial trajectory. The same formula holds at negative signed time.

For the second endpoint \((B,v)=b(v_j,t_j)\), first variation of the constant-parameter geodesic energy at the straight Euclidean segment gives the squared-distance coefficient at \(\epsilon^2\):
\[
 2\langle(B-A,v-u),(\delta B-\delta A,\delta v-\delta u)\rangle
 +(v-u)^2\int_0^1 Q((1-\theta)A+\theta B)\,d\theta.
\]
Expanding the polarized Q gives \(Q(vA-uB)/3=a^2b^2Q(w_{ij})/3=a^2b^2/3\). Thus the normalized mixed baseline squared distance is \(a^2+b^2+\epsilon^2a^2b^2/3+O(\epsilon^4)\), by evenness. The normalized hyperbolic target has this same expansion by \(\cosh d=\cosh(\epsilon a)\cosh(\epsilon b)\), using the analytic inverse of \(s\mapsto\cosh\sqrt{s}-1\) at zero to obtain a smooth even quotient.

## 4. Independent exact finite wire correction

Use the same actual axial labels in the metrics
\[
 g_{\epsilon,\mathbf c}
  =|dx|^2+\left(1+\epsilon^2 Q(x)/2+\epsilon^4\sum_j c_j\psi_j(x)\right)^2dz^2 .
\]
For bounded coefficients and small \(\epsilon\), the complete relevant **baseline axial geodesic segments**, from 0 to the largest required signed radii (and their opposite concatenations), uniformly approach their straight tangent segments on compact time intervals. The bump balls have strictly positive separation from every projected axial line, so these actual segments stay off the entire bump supports and remain true parametrized geodesics in the perturbed metric. The rescaled warp is positive and globally convex for sufficiently small \(\epsilon\), since its Hessian is \(\epsilon^2Q+O(\epsilon^4)\) uniformly. Hence the spaces are complete Hadamard, and the retained axial segments and the mixed geodesics are their unique global minimizers.

In the rescaled metric, mixed squared distances are smooth in \((\epsilon,\mathbf c)\): use the smooth endpoint map at a straight Euclidean geodesic, invert in the initial velocity, and use unique global minimization to identify that local geodesic with the actual distance. All metrics and endpoints are even in \(\epsilon\). The mixed squared errors against the normalized target therefore divide smoothly by \(\epsilon^4\) (the constant and quadratic terms vanish for every \(\mathbf c\), and odd terms vanish by parity). Denote that smooth vector by \(G(\epsilon,\mathbf c)\).

Its Jacobian in coefficients at zero is
\[
 \partial_{c_j}G_i(0,\mathbf c)=2(\Delta z_i)^2\int_0^1
 \psi_j((1-\theta)A_i+\theta B_i)\,d\theta.
\]
Here the first energy variation uses the genuine straight limiting chord; there is no endpoint term since none of the axial labels depends on \(\mathbf c\). This is diagonal, strictly positive on the diagonal, by the projected-ball exclusions and the nonzero vertical increments. Thus \(G(0,\mathbf c)=\mathbf b+L\mathbf c\) with invertible L. At the finite vector \(-L^{-1}\mathbf b\), the implicit function theorem gives bounded \(\mathbf c(\epsilon)\) solving all mixed equations simultaneously. The axial equations were unchanged, including opposite signs.

The physical warp is \(F_\epsilon(x)=1+Q(x)/2+\epsilon^4\sum_j c_j(\epsilon)\psi_j(x/\epsilon)\), with Hessian \(Q+O(\epsilon^2)\), globally positive for small \(\epsilon\). Apply §1 to this single physical source. The threshold can shrink with near-collisions of projected chord lines, small vertical increments, and menu size. Neither approximation on a fixed interval nor a full \(H^d\) realization follows.


## Corollary: orthogonality is unnecessary for linearly independent axes

The same result holds for a chosen finite pattern on **at most \(d\) geodesic lines with linearly independent tangent representatives** through the origin of \(H^d\), for \(d\ge3\). Extend the unit representatives \(E_i\) to a basis if necessary, with no labels on the added axes. Choose a unit vertical vector \(n\) whose inner products \(t_i=\langle n,E_i\rangle\) are all equal to the same positive \(t\): solve the \(d-1\) orthogonality conditions against \(E_i-E_d\); independence ensures their common value is nonzero, and choose the sign. The points \(p_i=E_i/t_i\) are affinely independent in the affine hyperplane of n-height 1. The required quadratic on their horizontal edge span now has values
\[
 Q(p_i-p_j)=|p_i\wedge p_j|^2.
\]
At this equal-height choice the \(p_i\) have equal norms, so the right hand side is exactly \(\tfrac12\|p_i p_i^\top-p_j p_j^\top\|_{\mathrm F}^2\). The rank-one tensors \(p_i p_i^\top\) are linearly independent (evaluate on each dual basis vector), hence affinely independent. The unique edge-defined quadratic is therefore positive definite. Perturb n slightly, preserving positive definiteness and avoiding the finitely many degeneracies used in §2. In the nonorthogonal basis the unique relation among the horizontal projections is given by the coordinates of n in the \(E_i\) basis, which depend linearly on n; avoiding zeros of those coordinates and, in \(d=3\), the corresponding three-point collinearity conditions, again excludes only finitely many genuine hyperplanes. The vertical chord conditions are also genuine linear exclusions.

Now \(Q(t_jv_i-t_iv_j)=|E_i\wedge E_j|^2=1-\langle E_i,E_j\rangle^2\). The identical endpoint calculation of §3 therefore yields the correct normalized mixed squared coefficient \(a^2b^2(1-\langle E_i,E_j\rangle^2)/3\), while its Euclidean constant term is \(|aE_i-bE_j|^2\). These agree with expansion of the signed hyperbolic cosine law
\(\cosh d=\cosh(\epsilon a)\cosh(\epsilon b)-\langle E_i,E_j\rangle\sinh(\epsilon a)\sinh(\epsilon b)\).
The remainder of the warped-price and independent bump construction is unchanged. This does not claim arbitrary configurations with more than \(d\) different radial directions.
