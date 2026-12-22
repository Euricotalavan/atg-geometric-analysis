# An entire hyperbolic axis with a small independent transverse roster

This is a separate multi-mark extension of the unconditional [whole-axis plus two-mark theorem](R188-entire-hyperbolic-axis-and-two-arbitrary-off-axis-marks.md). Its smallness hypothesis cannot be dropped by just reusing the pairwise intermediate value argument: the adjusted angular entries must fit one Gram matrix.

**Theorem.** In curvature-\(-1\) \(\mathbb H^d\), let \(L\) be a complete geodesic. Fix \(2\le k\le d-1\) unit normal directions \(\omega_i\in\mathbb R^{d-1}\) that are linearly independent, identifying the normal fibres by actual parallel transport along \(L\). Fix arbitrary longitudinal feet \(z_i\in\mathbb R\) and any positive radii \(r_i\). For every sufficiently small common \(\epsilon>0\), the entire line and all \(k\) marks with Fermi data \((z_i,\epsilon r_i,\omega_i)\) have one compatible price over each fixed admitted prime field. The source can be the one complete convex scalar warp
\[
 \mathcal W_k=(\mathbb R^k_y\times\mathbb R_z,\ |dy|^2+\cosh^2\|y\|\,dz^2).
\]
The radius threshold depends on the fixed roster; no uniformity as the angular Gram degenerates is asserted.

The price and all distances to \(L\) follow as before from the actual convex reflection Fermi planes, in any dimension. For \(k>2\), use reflection of the y-space fixing the chosen radial line pointwise and negating its orthogonal complement; its fixed set is exactly that radial plane. Only the off-axis angular choices remain.

Fix one pair \(i,j\). Let \(p_{ij}=\langle\omega_i,\omega_j\rangle\in(-1,1)\), and for a variable \(p\) near \(p_{ij}\) realize the pair of model unit directions as \(e_1\) and \(p e_1+\sqrt{1-p^2}\,e_2\). Define \(D_W(\epsilon,p)^2\) to be the actual squared distance for these model directions at the prescribed feet and radii. Squared distance in the complete smooth Hadamard source is smooth jointly in both endpoints, including at the diagonal, and is invariant under simultaneous orthogonal transformations of the two transverse vectors; it is even under simultaneous \(\epsilon\mapsto-\epsilon\). Its homogeneous quadratic coefficient in the actual vectors \(y_i,y_j\) must be of the form
\[
 a_i\|y_i\|^2+a_j\|y_j\|^2+b\,\langle y_i,y_j\rangle
\]
by that full orthogonal invariance. This coefficient is exactly the hyperbolic quadratic coefficient in the normal Fermi vectors: evaluate both quadratic forms on all signed \(y_i=s_i e_1,y_j=s_j e_1\), where their distance functions agree exactly in the common genuine hyperbolic Fermi plane. Such parallel signed vectors determine all three coefficients independently.

Put \(\ell=|z_i-z_j|\) and \(\beta=\ell/\sinh\ell\), continuously \(1\) at \(\ell=0\). From the Lorentz cosine formula of the whole-axis note, the exact \(\epsilon^2\)-coefficient at the prescribed radii is
\[
 \beta\,\bigl(\cosh\ell(r_i^2+r_j^2)-2r_i r_j p\bigr).
\]
Indeed \(d(\operatorname{arcosh}u)^2/du=2\ell/\sinh\ell\) at \(u=\cosh\ell\), continuing smoothly at \(u=1\) by the analytic inverse of \(\cosh\sqrt s\). In the formula the target uses fixed \(p_{ij}\), whereas the model can vary \(p\). Thus
\[
 \frac{D_W(\epsilon,p)^2-D_{\mathbb H}(\epsilon,p_{ij})^2}{\epsilon^2}
\]
extends smoothly at \(\epsilon=0\), with value \(-2\beta r_i r_j(p-p_{ij})\). The simple derivative gives analytic-in-\(p\) implicit roots (only smooth dependence on \(\epsilon\) is needed), one \(p_{ij}(\epsilon)\to p_{ij}\) for each finitely many pair equations. Each targeted table of angular entries has diagonal \(1\); it is positive definite for small \(\epsilon\) since the original directions were independent. It is therefore realized by actual simultaneous unit vectors in \(\mathbb R^k\), which all lie in the same pure scalar warp. Orthogonal invariance identifies every pair distance with its previously solved pair. Together with the unchanged exact entire-axis distances this gives one joint price, not a composite of pairwise prices.

**Why the unrestricted three-mark extension need not follow in this warp.** For equal same-foot radii \(r>0\) and a target normal triple at \(120^\circ\), the target off-axis distances satisfy \(\cosh D=1+\tfrac32\sinh^2 r\), hence \(D>\sqrt3\,r\) by strict hyperbolic hinge comparison (or the power series). The common-foot horizontal slice of \(\mathcal W_k\) is a convex Euclidean fixed set of z-reflection. Three model vectors of norm \(r\) cannot realize all three squared distances \(>3r^2\), since the sum of their three squared distances is \(9r^2-\|\sum_i y_i\|^2\). Full axis distances force the feet and radii. This is only a limitation of this particular warped model, not a spectral obstruction or a contradiction to the independent-normal theorem.
