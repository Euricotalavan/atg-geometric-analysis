# Entire hyperbolic axis and arbitrarily many small transverse marks through distinct Jacobi arcs

**Theorem.** Let \(d\ge3\), let \(L\) be a complete curvature-\(-1\) hyperbolic geodesic, and identify the normal fibres to \(L\) by parallel transport. Fix finitely many longitudinal feet \(z_i\), unit normal directions \(\omega_i\in\mathbb R^{d-1}\), and positive transverse ratios \(r_i\). Assume any equal-foot pair has parallel normal directions, allowing either sign. For an open dense set of choices of the positive ratios \(r_i\), and for every sufficiently small common \(\epsilon>0\), the entire axis and all marks with Fermi data \((z_i,\epsilon r_i,\omega_i)\) have **one** compatible price over each fixed admitted field. The source is a single smooth complete convex scalar warp over \(\mathbb R^{d-1}\). In particular the number of marks and the longitudinal diameter can be arbitrarily large. There is no uniform positive smallness threshold as the fixed roster varies. An explicit weaker assumption than generic radii is given by the noncoincident conics in §2.

This differs from small radial contraction of a finite pattern: every longitudinal coordinate, every axis distance, and the whole two-sided infinite axis are retained exactly. It also differs from the independent-normal roster: here arbitrarily many linearly dependent directions are allowed. A nonparallel pair at the same foot is outside this argument.

## 1. Genuine source and correct singular limit

Write \(A_i=r_i\omega_i\) and use the physical model
\[
 g_{\epsilon,c}=|dy|^2+F_{\epsilon,c}(y)^2\,dz^2,\qquad
 F_{\epsilon,c}(y)=\cosh\|y\|+
      \epsilon^4\sum_e c_e\psi_e(y/\epsilon).
\tag{1}
\]
Here the smooth nonnegative compactly supported bumps are chosen in §2 and indexed by unordered pairs with distinct feet and nonparallel directions. They vanish near all the normal radial lines \(\mathbb R A_i\). For any bounded set of coefficients and sufficiently small positive \(\epsilon\), the baseline Hessian in (1) is at least the identity (its radial and tangential eigenvalues are \(\cosh\|y\|\) and \(\sinh\|y\|/\|y\|\)); the perturbation's Hessian is \(O(\epsilon^2)\) globally. Also \(F_{\epsilon,c}\ge1/2\), so the metric is complete. The sectional curvatures are nonpositive by the scalar-warp formula, with underlying manifold simply connected. Thus this is a genuine complete smooth Hadamard manifold, admissible by the [Euclidean scalar convex warp pricing theorem](R188-exact-small-orthogonal-hyperbolic-grids-by-convex-warp-bumps.md), §1, based on actual fixed-field R180/R181 Euclidean convex-bank approximants.

The model axis is \(\{0\}\times\mathbb R_z\); mark \(i\) is \((\epsilon A_i,z_i)\). In a neighborhood of every radial plane \(\mathbb R A_i\times\mathbb R_z\), the metric agrees with the unperturbed radial warp. In the unperturbed model this plane is totally geodesic by orthogonal reflection fixing it, and its line element is exactly the signed hyperbolic Fermi plane. Its intrinsic geodesics remain ambient geodesics for the perturbed metric since the metric agrees on a neighborhood of their entire images. As the perturbed ambient metric is Hadamard, those geodesics are globally minimizing. Thus all model axis distances and mark-to-entire-axis distances are already exact, and all pairs whose normal directions are parallel (either sign) are exact. Deduplicate literally equal labels.

For each remaining pair \(e=ij\), we must treat the limit with fixed longitudinal difference rather than shrink the whole configuration. Let \(x=y/\epsilon\), \(G_{\epsilon,c}(x)=\cosh(\epsilon\|x\|)+\epsilon^4\sum c_e\psi_e(x)\), and parametrize our geodesic by affine \(u\in[0,1]\). The pulled-back energy is \(\int(\epsilon^2|x'|^2+G^2 z'^2)\,du\). Its actual geodesic equations for \(\epsilon>0\) are
\[
 x''=\frac{G\nabla_xG}{\epsilon^2}\,(z')^2,\qquad
 z''=-2G^{-1}(\nabla_xG\cdot x')z'.
\tag{2}
\]
The vector \(G\nabla_xG/\epsilon^2\) is smooth and even through \(\epsilon=0\), with limit \(x\); the right side of the second equation vanishes there. This follows directly from the power series in \(\epsilon^2\|x\|^2\) and the \(\epsilon^4\) bump factor. Denote \(\ell=|z_j-z_i|>0\). The exact limiting boundary-value solution is linear \(z=z_i+(z_j-z_i)u\) and
\[
 J_{ij}(u)=\frac{\sinh(\ell(1-u))A_i+\sinh(\ell u)A_j}{\sinh\ell}.
\tag{3}
\]
The shooting derivative from initial velocities \((x'(0),z'(0))\) to final coordinates is block triangular at this solution: \(\partial z(1)/\partial z'(0)=1\), \(\partial z(1)/\partial x'(0)=0\), and the \(x\)-block at fixed initial \(z'\) is \((\sinh\ell/\ell)I\). The solution therefore extends smoothly and evenly in \(\epsilon\) and smoothly in \(c\) through zero, for every finite \(c\) in a neighborhood. The underlying smooth ODE for initial data on the whole compact parameter interval \([0,1]\) is regular near this limiting solution, and the derivative is independent of \(c\) at zero. For positive \(\epsilon\) the resulting physical solution is the true global minimizing geodesic, since it solves (2) between the correct fixed endpoints in a complete simply connected nonpositive-curvature model. Hence its energy is the **actual** squared distance.

## 2. Separating actual limiting path supports

Each corrected pair uses linearly independent \(A_i,A_j\). The compact Jacobi arc (3) lies in their two-dimensional linear span, and its interior has both coefficients strictly positive in that basis. It is an arc of the centered nondegenerate conic \(Q_{ij}(x)=1\), where the homogeneous quadratic form on that plane is specified by
\[
 Q_{ij}(s A_i+t A_j)=s^2+t^2+2\cosh(\ell)\,st.
\tag{4}
\]
Substituting (3) gives 1 and the determinant of the coefficient matrix is \(-\sinh^2\ell\ne0\). The arc is nonconstant and does not follow any radial line on an open interval: for example the ratio of its two positive coefficients strictly varies.

Two arcs in different two-dimensional subspaces cannot have an open common subarc, since the common linear subspace has dimension at most one. For two different quadratic forms on the same plane, their difference is a nonzero homogeneous quadratic, whose zero set is contained in at most two lines through zero, so again no common subarc. Thus it is enough to assume that distinct corrected pairs in the same plane have different forms (4). This condition is open dense in the positive ratios for any fixed feet and directions as in the theorem. Indeed for a given pair of pairs choose an endpoint index \(k\) belonging to the second pair but not the first. If the forms coincide, the second endpoint must lie on the first conic: \(r_k^2 Q_{ij}(\omega_k)=1\). With all other radii fixed, this has at most one positive solution in \(r_k\). The exceptional equation is continuous on the positive parameter region (the spans depend only on the fixed directions), and has empty interior. Exclude this finite union of closed nowhere dense sets. No assumption of linearly independent entire normal roster is used.

For each corrected pair choose an interior point of its arc off all the finitely many radial lines and all the other arcs. These closed bad subsets cannot contain any open subarc by the preceding argument. The chosen points are distinct; choose small pairwise disjoint compact balls centered there, each avoiding the actual other limiting arcs and all radial lines. Take \(\psi_e\ge0\) supported in its ball and strictly positive near the chosen point. These supports are selected using the genuine limiting Jacobi trajectories, not Euclidean chords with the wrong length parameter. Actual rescaled geodesics converge to (3) uniformly near each coefficient vector, so their cross incidences remain separated for small \(\epsilon\), though the derivative argument needs only the limiting incidences.

## 3. Exact high-order fitting

Let \(E_e(\epsilon,c)\) be the actual squared distance in (1) for a corrected pair and \(E_e^H(\epsilon)\) the target squared hyperbolic Fermi distance. From §1 the first extends to a smooth even function through zero. The latter is smooth and even by the explicit hyperbolic Lorentz cosine formula (or the Hadamard squared distance function). Their value at \(\epsilon=0\) is \(\ell^2\). Expanding the actual energy in rescaled coordinates, the coefficient of \(\epsilon^2\) is
\[
 \int_0^1 (|J_{ij}'|^2+\ell^2\|J_{ij}\|^2)\,du
 =\frac{\ell}{\sinh\ell}
       \big(\cosh\ell(\|A_i\|^2+\|A_j\|^2)-2\langle A_i,A_j\rangle\big).
\tag{5}
\]
For the energy expansion, the contribution from the order-\(\epsilon^2\) longitudinal correction integrates to zero because both longitudinal endpoints are fixed. For the equality use \(J''=\ell^2J\) and the endpoint bracket \([\langle J,J'\rangle]_0^1\), computed from (3). Formula (5) is also exactly the target coefficient: \((\operatorname{arcosh}\cdot)^2\)' at \(\cosh\ell\) is \(2\ell/\sinh\ell\), and the cosine formula's quadratic coefficient follows by expanding the transverse \(\cosh,\sinh\) functions. Thus \(R_e=(E_e-E_e^H)/\epsilon^4\) extends smoothly through zero. Both evenness and actual endpoint derivatives were used here.

For positive \(\epsilon\) differentiate the energy of the true geodesic against \(c_f\). The endpoint variation is zero and the path variation cancels by the geodesic Euler–Lagrange equation, giving
\[
 \partial_{c_f} R_e
  = 2\int_0^1 G_{\epsilon,c}(x_e(u))\,\psi_f(x_e(u))\, (z_e'(u))^2\,du.
\]
At zero its value is \(2\ell^2\int_0^1 \psi_f(J_{ij}(u))\,du\), zero for \(f\ne e\) and strictly positive for \(f=e\) by §2. This diagonal derivative is independent of \(c\). Consequently \(R(0,c)\) is affine with invertible diagonal linear part. Choose its unique finite zero \(c_*\), and apply the smooth implicit function theorem at \((0,c_*)\), obtaining all residuals zero simultaneously for sufficiently small positive \(\epsilon\). The coefficient vectors stay bounded near \(c_*\), which is exactly the bound needed for convexity and completeness in §1; no smallness of \(c_*\) itself was presumed. If there are no corrected pairs, the pure radial warp already suffices. The resulting one actual warp realizes every required distance, and restriction of its fixed-field price finishes the proof.

The threshold depends on the actual fixed roster, the support separation, the shooting neighborhoods and \(c_*\). No positive uniform threshold across nearly coincident conics or longitudinal collisions follows. In particular a nonparallel pair at a common foot has constant longitudinal coordinate and cannot be changed by these vertical warp bumps. No cofinality for a fixed nonzero transverse radius or entire hyperbolic three-space is inferred.


## 4. Optional common-foot groups with independent directions

The same construction permits many nonparallel equal-foot pairs under a distinct condition. Partition the roster by equality of longitudinal foot. Suppose the normals **within each foot group** are linearly independent, and every pair from two different foot groups has nonparallel normals. Different groups need not have jointly independent normals. With the same generic conic condition on the distinct-foot cross pairs, the entire conclusion holds unchanged. Within a foot group the number of marks is at most \(d-1\), but the number of foot groups is arbitrary.

To prove it, first match the equal-foot distances by adjusting only that group's directions. Let \(D_{ij}^H(\epsilon)\) be a target equal-foot distance and put
\[
 P_{ij}(\epsilon)=\frac{r_i^2+r_j^2-D_{ij}^H(\epsilon)^2/\epsilon^2}{2r_i r_j}
 \quad (i\ne j),\qquad P_{ii}(\epsilon)=1.
\]
The quotient has a smooth even extension through zero, and (5) at \(\ell=0\) shows \(P(0)=(\langle\omega_i,\omega_j\rangle)\). The latter is positive definite within each group. Thus \(P(\epsilon)\) is positive definite for small \(\epsilon\), and is realized by smoothly and evenly varying unit vectors \(\omega_i(\epsilon)\) in the group's fixed linear span, agreeing with the original \(\omega_i\) at zero. For instance choose a smooth Cholesky square root of \(P(\epsilon)\) and identify its vectors at zero with the original group by the fixed linear isometry of their spans. Place mark \(i\) now at \((\epsilon r_i\omega_i(\epsilon),z_i)\). The slice \(z=z_i\) is a convex fixed set of the global reflection \(z\mapsto2z_i-z\) in (1), with its exact Euclidean metric. So this choice matches the full equal-foot table without involving the bumps.

Every selected bump support avoids all limiting radial lines by a positive margin. Because the radial planes through the moving lines stay uniformly close on the compact supports, the moving mark-to-axis Fermi planes are still entirely undisturbed for small \(\epsilon\). The shooting problem has smoothly varying even endpoints in the rescaled variables; its limiting \(J_{ij}\) along the distinct-foot cross pairs is unchanged. All derivative and division arguments in §§1–3 are therefore unchanged, with the same diagonal leading Jacobian. The cross-pair nonparallel hypothesis ensures each such pair has a usable limiting arc; no conclusion is asserted for a cross pair whose directions begin parallel but may split under the group-wise Gram correction.
