# Exact small generic hyperbolic finite patterns in a product of scalar warps

**Result.** Let \(d\ge3\) and let \(X=\{x_1,\ldots,x_N\}\subset T_o\mathbb H^d\) be a finite set of distinct tangent vectors. Assume every affine line not containing 0 contains at most two of them. For all sufficiently small common positive \(\epsilon\), all the distances of the hyperbolic marks \(\exp_o(\epsilon x_i)\) have one compatible spectral price. The origin may be included. Any number of marks may lie on genuine radial lines, and the number of directions need not be bounded by d. In particular the hypothesis holds on an open dense set of finite tangent configurations. For \(d=3\), the actual source is a product of just two smooth convex scalar-warped three-spaces. The construction uses the audited R187 product theorem **only** for scalar warps possessing genuine cofinal flat-bank approximants. There is no claim for any prescribed uniform positive radius, arbitrary unscaled configurations, or all of H³.

## 1. Choose an admissible actual source whose diagonal tangent matches the whole curvature tensor

Choose an orthonormal frame \(e_1,\ldots,e_d\) in the tangent, and use \(m=d-1\) scalar-warp factors, each in dimension d. In factor \(\ell\) the vertical direction is \(e_\ell\), the horizontal coordinates belong to \(e_\ell^\perp\), and the quadratic warp form is
\[
 Q_\ell(y)=m^2\left(\frac12\sum_{\substack{j<d\\j\ne\ell}} y_j^2+y_d^2\right).
\]
Each form is strictly positive. Set \(\alpha=m^{-1/2}\). For radius multiplier \(\epsilon\) use normalized coordinates and baseline metric
\[
 g_{\ell,\epsilon,0}=|dy|^2+(1+\epsilon^2Q_\ell(y)/2)^2\,dz_\ell^2.
\]
In factor \(\ell\), the marked site for \(x_i\) is the actual baseline geodesic point reached at time one with initial vector \(\alpha x_i\). These geodesics/points depend smoothly and evenly on \(\epsilon\). In the product the simultaneous initial assignment \(x_i\mapsto(\alpha x_i)_\ell\) is isometric at order zero. A pair of radial marks on the same line through zero already has exact normalized distance \(|x_i-x_j|\): use the actual same-geodesic arclength in every factor. The product also gives the exact distance from the common origin.

For a pair of general tangent vectors \(x_i,x_j\), the normalized hyperbolic squared target has constant \(|x_i-x_j|^2\) and \(\epsilon^2\) coefficient \(\tfrac13|x_i\wedge x_j|^2\). This follows by expanding the signed hyperbolic cosine law (including zero endpoints by continuity) and the analytic inverse of \(s\mapsto\cosh\sqrt s-1\). By the independently checked R188 moving-endpoint energy calculation, the corresponding order-two contribution of the \(\ell\)-th **actual baseline** squared distance is
\[
 \frac{\alpha^4}{3}Q_\ell\bigl(x_{j,\ell}x_{i,\ell^\perp}
                                  -x_{i,\ell}x_{j,\ell^\perp}\bigr).
\]
Summing these terms gives exactly \(\tfrac13|x_i\wedge x_j|^2\): each wedge component with both coordinate indices \(<d\) is counted twice at half weight, while a component with one index d is counted once at full weight. Thus equality through second normalized order holds for **every pair of this finite configuration**, not just coordinate-axis pairs. Evenness makes the residual order at least four.

## 2. A generic projected frame separates the nonradial chords

Choose \(e_1\) generically and then complete the frame. For each nonradial chord (its two endpoint vectors do not lie on one line through 0), require a nonzero vertical increment along \(e_1\), nonzero projected length, and that the projected chord **line** in \(e_1^\perp\) not coincide with any other nonradial chord line or any radial line of a marked point. The hypothesis makes all original lines in these comparisons distinct after deduplicating the radial lines. For two distinct affine lines, equality of their projected lines implies that their affine hull lies in the projected line's inverse image, an affine plane with direction containing \(e_1\). Thus either the hull has dimension at least three and coincidence is impossible, or it is an affine plane and \(e_1\) must belong to its proper two-dimensional direction space. Zero vertical increment and collapse of a projected chord also forbid only proper linear subspaces. There are finitely many conditions, so choose outside them. These observations hold for \(d=3\) as well as higher d.

In the first factor's horizontal coordinates put one nonnegative smooth compact bump \(\psi_j\) in a ball through an interior point of each projected nonradial straight segment between the limiting endpoints \(\alpha x_i,\alpha x_k\). Avoid every other projected line and all projected radial lines. The finitely many balls are chosen disjoint and with the bump positive along a nontrivial subinterval of its own segment. Keep all other factors unchanged, and put
\[
 g_{1,\epsilon,\mathbf c}
 =|dy|^2+\left(1+\epsilon^2 Q_1(y)/2
                  +\epsilon^4\sum_j c_j\psi_j(y)\right)^2dz_1^2 .
\]
At small \(\epsilon\) and bounded coefficients, every actual baseline radial trajectory up to the largest signed radius of its labels stays outside the bump supports, by smooth convergence to its projected radial segment. Thus the very same full radial trajectories and axis labels remain geodesics in the perturbed factor. Strict global positivity of the physical warp Hessian is \(Q_1+O(\epsilon^2)\); the warp stays at least \(1/2\). All factors are therefore complete Hadamard, so these radial trajectories and the locally smooth mixed segments are their true globally minimizing geodesics. No axial distance, including opposite signs or repeated radii on one ray, was changed.

## 3. Exact nonlinear correction in the same product metric and price

For each nonradial pair use the residual of the actual **product squared distance** (sum of the actual factor squares) from its normalized hyperbolic target, divided by \(\epsilon^4\). These functions extend smoothly at zero: the true factor geodesics vary smoothly by the endpoint-map inverse near the original Euclidean chords, all placements/metrics are even in \(\epsilon\), and §1 cancels the constant and quadratic terms identically in the bump coefficients. At zero the bump Jacobian is diagonal:
\[
 \partial_{c_j}G_i(0,\mathbf c)=
 2\,\bigl(\alpha\langle x_{i,k}-x_{i,l},e_1\rangle\bigr)^2
      \int_0^1\psi_j((1-\theta)A_i+\theta B_i)\,d\theta .
\]
Here the \(i\)-th row is the pair of labels \(x_{i,k},x_{i,l}\); \(A_i,B_i\) are their first-factor horizontal straight endpoints after the \(\alpha\) scale. This is the first derivative of the true factor energy with endpoints already fixed independently of \(\mathbf c\). Off-diagonal terms vanish by support, and each diagonal is strictly positive. The zero-limit residual is an affine function of \(\mathbf c\), with a finite unique zero. The implicit function theorem gives one bounded vector \(\mathbf c(\epsilon)\) solving all rows simultaneously for every sufficiently small \(\epsilon>0\). The radial rows were already exact.

Undo normalization by the common physical scale \(\epsilon\); the physical first warp is \(1+Q_1(y)/2+\epsilon^4\sum c_j(\epsilon)\psi_j(y/\epsilon)\), and the other physical warps are \(1+Q_\ell/2\). Each has genuine finite flat-bank cofinal approximants by the independently checked R188 Euclidean-base scalar-warp construction. The independently audited [R187 product with a flat-bank cofinal factor and spare isotropy](R187-product-with-flat-bank-cofinal-factor-and-spare-isotropy.md) therefore gives one compatible price on their whole metric product: begin with a wide isotropic Hilbert source, insert the actual factors successively, and restrict the reserve. This uses no arbitrary product closure. The full finite table transfers over fields by R181. The smallness threshold depends on the chord-separation disks, the finite pattern, vertical increments and the bounded IFT coefficients.

## Geometric corollary: arbitrary finite hyperbolic sets admit a generic center for this contraction

For any finite set of distinct points in real hyperbolic \(d\)-space, there is a choice of center \(o\) such that its tangent logarithms have no affinely collinear triple and no pair lies on a radial line through the center. For any triple not lying on one actual hyperbolic line, taking the center at a member of the triple makes the three logs affinely noncollinear; the bad locus is therefore a proper real-analytic zero set, since the hyperbolic logarithm depends analytically on the center, also at the diagonal. For a triple on a hyperbolic line L and center off L, work in the hyperbolic plane spanned by L and the center. Let a be the positive number \(\tanh d(o,L)\). In tangent coordinates with the first coordinate toward its perpendicular foot, the logarithmic image of L lies on
\[
 X_1=a\,\|X\|\coth\|X\|.
\]
Indeed in the hyperboloid model the line has representatives \((\cosh d\cosh t,\sinh d\cosh t,\sinh t)\) with \(\cosh\|X\|=\cosh d\cosh t\). The radial function \(r\coth r\), extended by 1 at zero, is strictly increasing for \(r>0\) and strictly convex; its radial extension is strictly convex in that plane. Thus this level curve is the boundary of the strictly convex superlevel set \(X_1-a\|X\|\coth\|X\|\ge0\), and contains no three affinely collinear points. Avoid the finite union of these bad loci and all lines through a pair of marked sites. The theorem therefore prices a sufficiently small **radial contraction about some chosen center** of any fixed finite hyperbolic point pattern. This contraction changes its metric non-homothetically in curvature \(-1\); it does not price the original arbitrary finite table.
