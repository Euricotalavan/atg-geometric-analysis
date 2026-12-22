# Arbitrary finite ambient perturbations near positive hyperbolic quadric rosters

**Theorem.** For every finite tuple of distinct points on a positive-radius tube over a complete curvature \(-1\) hyperbolic plane in \(\mathbb H^d\), there is an open neighborhood of the tuple in the **whole ambient configuration space** whose tables all have one compatible price over each fixed admitted field. The points may move independently, including away from the tube. The product projection on the plane in the chosen model is the actual Fermi projection of each new point. Consequently every finite distinct roster on a level \(Q(X)=b>0\) covered by the [exact PSD quadric theorem](R190-null-cone-quadrics-and-exact-semidefinite-lifts.md) has such an open neighborhood in \(\mathbb H^3\), even for nearby tuples not themselves on any single PSD level. There is no single price common to all tuples, no uniform perturbation size for dense rosters, and no cofinal ambient-domain conclusion.

## 1. Radial strict positivity and repeated feet

At curvature \(-1\), use the notation of the [plane-tube proof](R190-complete-hyperbolic-plane-tubes-have-hilbert-correction.md). For a common transverse radius \(a>0\), let \(B=\sinh^2 a>0\), \(C=1+B\). The complete squared Hilbert residual of the tube over the actual base is
\[
 K_{ij}=d_{\mathbb H^d}(X_i,X_j)^2-d_{\mathbb H^2}(x_i,x_j)^2
       =E_C(d(x_i,x_j))
       -2\sum_{m\ge1}\frac{B^m}{m}
              F_m(C,d(x_i,x_j))\,(\omega_i\cdot\omega_j)^m ,
 \tag{1}
\]
where \(X_i=(\cosh a\,x_i,\sinh a\,\omega_i)\), \(E_C\) is CND and all \(F_m\) are radial PD on the base. The series converges absolutely as in that proof. We need strict negative definiteness on finite zero-sum coefficients, even with repeated base feet.

For every \(m\ge2\), \(F_m(C,\cdot)\) is **strictly** PD on any finite list of distinct base feet. Indeed the expansion in the plane-tube proof contains \(C^{-m} Q_{m,0}\) and all other summands are positive multiples of PD kernels. The exact calculation for \(Q_{m,0}\) in that proof gives a principal spherical measure with positive density except perhaps isolated zeros on \((0,\infty)\). Specifically the negative imaginary factor in the sine-transform proof is the product of
\[
               \frac{2(m-1)\lambda}{(m-1)^2+\lambda^2}
       \quad\text{and}\quad |U_m(-1,\lambda)|^2,
 \qquad U_m(-1,\lambda)=\int_{\mathbb R}e^{(-1-i\lambda)u}\operatorname{sech}^m u\,du .
\]
The harmless remaining normalizing factors are positive. This Fourier transform is analytic in a strip about the real axis because \(m>1\), and not identically zero since its value at zero is strictly positive. Thus the measure is positive on every nonempty real interval inside \((0,\infty)\). For any finite distinct base feet, use the principal Gram \(\phi_\lambda(r)=\sin(\lambda r)/(\lambda\sinh r)\): its off-diagonal entries are bounded by \(1/(\lambda\sinh r_{\min})\), whereas the diagonal is 1. Hence it is uniformly strictly PD for large \(\lambda\) by diagonal dominance; integration against that positive density gives strictness of \(Q_{m,0}\), also in the one-foot case.

Group the menu by distinct base feet \(y_g\). For each \(m\ge2\) and real coefficient vector \(c\), define \(T_g^{(m)}=\sum_{i:x_i=y_g} c_i\,\omega_i^{\otimes m}\). The quadratic form of the \(m\)-th PD summand in (1), before its minus sign and positive scalar, is exactly
\[
    \sum_{g,h} F_m(C,d(y_g,y_h))\langle T_g^{(m)},T_h^{(m)}\rangle .
\]
The strict PD just proved implies this form vanishes only if every \(T_g^{(m)}=0\). On any real zero-sum \(c\), the \(E_C\) term is nonpositive (combine the coefficients at equal feet); all other contributions in (1) are nonpositive as well. If the whole quadratic were zero, the strict positivity of \(B^m/m\) for all \(m\ge2\) would therefore imply \(T_g^{(m)}=0\) for all these \(m\).

At one fixed foot the normal directions \(\omega_i\) are distinct, because the original tube marks are distinct and have the same radius. A polynomial in the normal coordinates can interpolate any values at a finite list of distinct directions, for example by products of squared distances to the other directions and normalization at the chosen one. On the unit sphere, multiply its homogeneous degree-zero and degree-one terms by \(\|\omega\|^2=1\), so that the same restricted function is a sum of homogeneous terms of degrees at least two (both parities are available). Each such term pairs with \(T_g^{(m)}\) at its own degree. Thus the vanishing of the tensors forces every coefficient at that foot to be zero. This holds even for antipodal pairs or for a foot with a single mark. Hence \(K\) is strictly CND on every nontrivial zero-sum vector.

## 2. Finite strictness gives arbitrary independent ambient movements

Choose one menu mark as anchor and form the usual real centered Gram matrix for the other marks using \(K\). The strict CND just proved makes this matrix positive definite. Now move each of the finitely many original marks independently in the whole ambient \(\mathbb H^d\), keep its actual new base projection onto the same \(P\), and subtract the squared distance between these new projections from each new true ambient squared distance. All entries of that residual and its centered Gram vary continuously. The original smallest Gram eigenvalue is positive, so it remains positive on a common open neighborhood of the tuple. The new zero-diagonal residual is exactly a squared Hilbert distance table there. The single \(\mathbb H^2\times\mathcal H\) fixed-field product price yields all original-scale rows of each perturbed instance. The finite Hilbert dimension needed is at most the number of non-anchor marks.

For a PSD level with \(b>0\) and rank at least two, and for rank-one spacelike normal forms, use the fixed Lorentz linear embedding into a plane tube from the exact rank-crossing theorem. A small independent movement of the original sites inside their original \(\mathbb H^3\) then moves their images inside that same ambient \(\mathbb H^d\) by an exact isometry. The base plane remains fixed and its projections move as above. For rank-one timelike or null forms, the nondegenerate sphere and horosphere are strictly CND finite metrics themselves: the positive log integral representing their squared distances is a positive mixture of negatives of Euclidean Gaussian Gram kernels on zero-sum coefficients, and those kernels are strictly PD on finitely many distinct vectors (e.g. their positive Gaussian Fourier density, or strict diagonal dominance for all sufficiently large Gaussian parameters). Hence perturbation there keeps a finite centered Hilbert Gram positive definite with **no** chosen plane projection necessary. The singleton case is immediate. Degenerate zero levels are not part of this strictness claim.

There is no analytic continuation or infinite Gram perturbation implicit in this result. The allowed radius may deteriorate with the roster, and the argument concerns finite collections of exact squared-distance rows at their original scale.

**Review status.** Independent analytic review passed; the root also checked the updated argument and its scope. Not Lean-formalized.
