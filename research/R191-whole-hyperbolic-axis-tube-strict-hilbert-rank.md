# Full fixed-radius hyperbolic axis tubes have strictly negative squared distances

**Theorem.** Let \(d\ge2\), let \(L\) be a complete geodesic in curvature-\(-1\) \(\mathbb H^d\), and fix \(a>0\). For every finite family of **distinct** points on the whole distance-\(a\) tube about \(L\), the matrix of squared ambient hyperbolic distances is strictly conditionally negative definite: its real quadratic form is strictly negative on each nonzero coefficient vector of sum zero. The same holds for the squared-distance kernel after subtracting squared axial arclength difference. Consequently a Euclidean realization of \(n\) distinct such points has affine dimension at least \(n-1\). In an at-most-\(m\)-page literal Euclidean book, \(m\ge2\), at most \(m+1\) marks from any one such tube can occur in an exact target table, even with spine marks or unused pages.

This is a strictness refinement of the positive kernel decomposition in [R190](R190-complete-hyperbolic-axis-tubes-are-hilbert.md), not an assertion about the interior of the tube, variable radii, or general hyperbolic subsets. For \(d=2\) it applies to the union of the *two* signed hypercycles at offsets \(+a\) and \(-a\) from the same axis, not merely to points of a single signed cycle.

## 1. An equality in the R190 decomposition annihilates all tensor-moment frequencies

Write the actual tube coordinates as
\[
 X_i=(\cosh a\cosh z_i,\ \cosh a\sinh z_i,\ \sinh a\,u_i),
 \qquad u_i\in S^{d-2}.
\]
Set \(B=\sinh^2a>0\) and \(C=1+B\). The residual after subtracting \((z_i-z_k)^2\), by R190 eq. (5), is
\[
 E_C(z_i-z_k)-2\sum_{j\ge1}\frac{B^j}{j}
              (u_i\cdot u_k)^j F_j(C,z_i-z_k).
\]
The first kernel is CND, and every summand after the minus sign is PD. Convergence is absolute at every fixed pair. In eq. (3) of R190,
\[
 F_j(C,z)=C^{-j}Q_{j,0}(z)
       + C^{-j}\sum_{p\ge1}\frac{(j)_p}{p!}(1-C^{-1})^p\,Q_{j+p,p}(z),
\]
and every displayed kernel \(Q\) is PD. In particular each \(j\ge1\) contributes a strictly positive coefficient \(2B^j/(j C^j)\) times the defect from \((u_i\cdot u_k)^j Q_{j,0}(z_i-z_k)\). A vanishing quadratic of the full residual on a total-zero real vector \((b_i)\) would force each of these nonnegative PD quadratic forms to vanish separately.

By R190 eq. (2), \(Q_{j,0}\) is a positive constant times the genuine autocorrelation of \(\operatorname{sech}^j\) on true axial arclength. In Fourier space its density is a positive constant times \(|\widehat{\operatorname{sech}^j}(\xi)|^2\). This density is continuous and strictly positive on an interval about 0: \(\operatorname{sech}^j\in L^1\cap L^2\) and has strictly positive integral. Thus the vanishing \(j\)-th quadratic forces
\[
 \sum_i b_i\,u_i^{\otimes j} e^{\,\mathrm i \xi z_i}=0
\]
throughout an interval about 0, by the squared norm integral and continuity. Group indices with a common actual longitude \(z^*\). Derivatives at \(\xi=0\) through order one less than the number of distinct longitudes give a Vandermonde system, separately for each tensor component. Hence, in **each** longitude class,
\[
 \sum_{i:z_i=z^*} b_i u_i^{\otimes j}=0\qquad\text{for every integer }j\ge1.
\]
Taking the trace at \(j=2\) yields the missing constant moment \(\sum_{i:z_i=z^*}b_i=0\) within that class, because every \(u_i\) is a unit vector. No distinctness of longitudes is required. Within each class the \(u_i\) are distinct, because the original tube sites are distinct and \(a>0\). Their tensor moments of every degree, including zero, now vanish. Evaluate the moment functional on \(\prod_{\ell\ne i,\ z_\ell=z^*}\|u-u_\ell\|^2\) for each \(i\) in the class (empty product one). Only its \(i\)-value is nonzero. Thus \(b_i=0\) for each \(i\), contradiction. This proves strictness of the residual. The added squared axial distance has nonpositive quadratic on total-zero vectors, so the original ambient squared distances are strict as well.

## 2. Dimension and occupancy

On Euclidean image points \(v_i\), the squared-distance quadratic on \(\sum_i b_i=0\) is \(-2\|\sum_i b_i v_i\|^2\). Strictness thus requires affine independence. Any two open book pages together with the spine are contained isometrically in one unfolded Euclidean plane, so they contain at most three selected marks from the fixed tube. If \(s\) counts spine marks and \(n_1\ge n_2\ge\cdots\ge n_m\ge0\) counts marks per open page, including unused pages, \(s+n_1+n_2\le3\). When \(n_2=0\) the total is at most three. Otherwise \(n_2=1\), and summing the remaining at most one per page gives at most \(m+1\). This proves the capacity statement. A single page alone has the planar bound three. At \(a=0\) the tube is the actual geodesic, which can contain arbitrarily many collinear Euclidean marks and is correctly excluded.