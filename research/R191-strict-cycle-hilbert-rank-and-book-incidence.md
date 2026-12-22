# Strict Hilbert rank of hyperbolic cycles and a book incidence obstruction

**Theorem.** In curvature-\(-1\) H², every \(n\)-point subset of a positive-radius geodesic circle, a horocycle, or a nonzero signed hypercycle about a complete geodesic has strictly conditionally negative squared ambient distance. Thus any exact Euclidean placement of those same rows requires affine dimension \(n-1\). In particular, four distinct points from one such cycle cannot occur in the unfolded plane of any two pages of an exact Euclidean-book table. In a book with at most \(m\ge2\) pages the number of sites on any one such cycle is at most \(m+1\), regardless of spine assignments. This is a general geometric restriction, not a universal four-page capacity bound.

Consequently a regular hyperbolic octagon and a regular hyperbolic heptagon with center are each impossible in any at-most-four-page Euclidean book, regardless of assignments or radius. This gives a direct alternative to the independent [octagon](R191-regular-hyperbolic-octagon-not-four-double-book.md) and [heptagon-plus-center](R191-regular-hyperbolic-heptagon-with-center-not-four-page-book.md) proofs by symmetry and matching. The quantitative large-radius octagon corollary there is independent of the present qualitative rank statement.

## 1. Circles and horocycles: strict Gaussian deficit

Let \(F(s)=\operatorname{arsinh}(\sqrt s)^2\). A true polar circle of radius \(a>0\) has squared ambient distances
\(4F((\sinh^2 a/4)\|\omega-\omega'\|^2)\) in its ordinary unit angular coordinates. A horocycle at upper-half-plane height \(y_0>0\) has squared ambient distances \(4F(|x-x'|^2/(4y_0^2))\). Both formulas are the exact cosine law, and their Euclidean arguments separate any two distinct sites. The same formulas and proof cover true spheres or horospheres in higher real hyperbolic dimension.

As in the audited [horizontal Gaussian feature proof](R190-whole-horospherical-roster-relative-to-fixed-old-anchors.md),
\[
 F'(s)=\int_0^1(1+s)^{-1/2}(1+t^2s)^{-1/2}\,dt,\qquad
 F(s)=\int_{(0,\infty)} (1-e^{-\lambda s})\,\nu(d\lambda)
\]
for a positive nonzero measure with finite deficits at each finite s. For every \(\lambda>0\) the Euclidean Gaussian kernel \(e^{-\lambda\|z_i-z_j\|^2}\) on finitely many distinct \(z_i\) is **strictly** positive definite: remove its positive diagonal factors and expand \(e^{2\lambda z_i\cdot z_j}\) in tensor power Grams. A vanishing quadratic would force all polynomial moments of its scaled coefficients to vanish. Polynomials distinguish any finite distinct roster, for example by products of squared distances to all but one site, so this forces the coefficients zero. Thus on any nonzero real zero-sum coefficient vector the Gaussian deficit has a strictly negative quadratic. Integrating gives the asserted strict negative type.

## 2. Hypercycles: a strict positive angular summand on one true generator

A nongeodesic signed hypercycle is one complete longitudinal generator of the [full hyperbolic axis-tube theorem](R190-complete-hyperbolic-axis-tubes-are-hilbert.md). For a fixed nonzero offset \(a\), put \(B=\sinh^2 a>0,C=1+B\). The exact formula on that generator, in true longitude \(u\), is
\[
 d(u,u')^2=(u-u')^2+E_C(u-u')-
           2\sum_{j\ge1}\frac{B^j}{j}F_j(C,u-u'),
\]
where \(E_C\) is CND and the \(F_j\) are PD stationary kernels. The series converges absolutely on every given finite table. Only one summand is needed strictly: \(F_1(C,\cdot)\) has a positive multiple of \(Q_{1,0}\), the actual autocorrelation of \(\operatorname{sech}\), as a PD summand, by equation (3) of that theorem. Its Fourier density is continuous and strictly positive on an interval about zero because the actual integral of \(\operatorname{sech}\) is positive. Thus its Gram at distinct real longitudes is strictly PD: the integral of the modulus squared of their finite exponential sum against that density is positive for nonzero coefficients, since such a sum cannot vanish on an interval (the derivative Vandermonde at zero proves uniqueness). The \(j=1\) term therefore contributes strictly negatively on every nonzero zero-sum vector. The other terms and the longitudinal square contribute nonpositively. This proves strictness on every fixed signed nongeodesic hypercycle. It does not claim this for an entire higher-dimensional equidistant hypersurface.

## 3. Page counts and a Lorentz-affine structural consequence

In any Euclidean realization of vectors \(v_i\), the squared-distance quadratic on coefficients with \(\sum a_i=0\) is \(-2\|\sum a_i v_i\|^2\). Strict negativity therefore forbids affine dependence and requires dimension at least \(n-1\). In an exact book table the spine and any two open pages actually unfold into a Euclidean plane, so they contain at most three selected sites from one cycle.

For \(m\ge2\), let s be the count of cycle sites on the spine and \(n_1\ge\cdots\ge n_m\ge0\) the page counts padded with zeros. Always \(s+n_1+n_2\le3\). If \(s=0\), either \(n_1\ge3\), leaving no other occupied cycle page and total at most 3, or \(n_1\le2\) and every other count at most 1; the total is at most \(m+1\). If \(s=1\), either \(n_1=2\) and all others are zero, or all are at most 1, giving the same bound. If \(s\ge2\) the total is at most 3. The possible one-page case simply has the Euclidean bound three. Seven or eight peripheral sites on a circle thus exceed the four-page bound five, even if they are in a larger target set.

There is an exact algebraic consequence for an H² general-position target. If four hyperboloid vectors are affinely coplanar in \(\mathbb R^{1,2}\), their plane has equation \(\langle N,X\rangle_L=c\) with \(N\ne0\). Use Lorentz signature \((-++)\), and put \(N\) in standard form by a hyperbolic isometry and real rescaling of the equation. For timelike N the plane is \(X_0=b\); a nonempty future section has \(b\ge1\), with a singleton at \(b=1\) and otherwise a metric circle of radius \(\operatorname{arcosh}b\). For null N the equation is \(X_0-X_1=b>0\); the upper-half-plane coordinate \(y=1/(X_0-X_1)\) is constant, so this is a horocycle. A null equation with \(b\le0\) has no future section. For spacelike N the equation is \(X_2=b\), with parametrization \((\sqrt{1+b^2}\cosh u,\sqrt{1+b^2}\sinh u,b)\); this is a signed hypercycle at offset \(\operatorname{arsinh} b\), except at \(b=0\) where it is the geodesic. General position rules out the geodesic case. Thus every union of two open double pages of an exact general-position table must have **four affinely independent hyperboloid vectors**. Equivalently, the actual affine chord lines of its prescribed doublets must be pairwise skew in the three-dimensional Lorentz affine chart. This is a necessary structural restriction independent of the unknown book chart, not a sufficient realization test.

## 4. A quantitative local discrepancy against planar tables

For four distinct circle or horosphere sites, use the exact squared distances \(d_{ij}^2=4F(s_{ij})\) above and put \(\sigma=\min_{i\ne j}s_{ij}>0\), \(\Lambda=\max(1,\log(6)/\sigma)\). If \(\widetilde d\) is the table of any four Euclidean plane sites (coincidences allowed), then
\[
 \max_{i,j}|\widetilde d_{ij}^{\,2}-d_{ij}^2|
   \ \ge\ \tfrac12\nu([\Lambda,2\Lambda])
   \ \ge\ \frac{\exp(-3\Lambda/2-1)}
                    {8\pi\sqrt{3\Lambda/2}} .
\tag{1}
\]
Indeed the true Gaussian Gram at each \(\lambda\in[\Lambda,2\Lambda]\) has diagonal 1 and all three off-diagonal entries per row at most \(1/6\), so its smallest eigenvalue is at least \(1/2\) by the row-sum bound. Take any unit Euclidean coefficient vector \(v\in\mathbb R^4\) witnessing affine dependence of the planar sites: \(\sum v_i=0\), \(\sum v_i\widetilde z_i=0\). Then \(-v^{\mathsf T}d^{\,2}v\ge2\nu([\Lambda,2\Lambda])\) from the Gaussian deficit with the factor 4, whereas \(v^{\mathsf T}\widetilde d^{\,2}v=0\). Their difference in absolute value is at most \((\sum|v_i|)^2\le4\) times the maximum squared-row error.

For the explicit measure bound, use the very Bernstein representation with \(\lambda=A+t^2B\), \(\nu(d\lambda)=\mu(d\lambda)/\lambda\), where \(\mu\) is its probability law, \(t\) is uniform on \([0,1]\), and \(A,B\) are independent Gamma variables of shape \(1/2\), rate 1, independent also of t. The event \(t\le1/2\), \(\Lambda\le A\le3\Lambda/2\), \(B\le1\) puts \(\lambda\) in \([\Lambda,2\Lambda]\) since \(\Lambda\ge1\). On the A interval its density is at least \(e^{-3\Lambda/2}/\sqrt{\pi(3\Lambda/2)}\), and \(\mathbb P(B\le1)\ge 2/(e\sqrt\pi)\) by integrating \(e^{-1}/\sqrt{\pi x}\) over \(0<x<1\). Multiply these bounds, the interval length \(\Lambda/2\), the \(1/2\) probability for t, and the reciprocal bound \(1/(2\Lambda)\). This proves the second inequality of (1) with the stated normalization. If an additive length discrepancy rather than a squared-row discrepancy is used, an upper bound \(\epsilon\) on the length errors implies squared-row errors at most \(\epsilon(2D+\epsilon)\) when the target quadruple diameter is D, so (1) also gives a strictly positive length-error lower bound.

For hypercycles one still obtains a uniform positive discrepancy on any compact parameter set with \(0<a_-\le |a|\le a_+<\infty\), bounded longitude span, and the four longitude gaps bounded away from zero. Translate the minimum longitude to zero. The strict negative quadratic on the unit zero-sum coefficient sphere depends continuously on these compact parameters and is everywhere positive by §2; thus its minimum is positive. Apply the same planar affine-dependence test and factor 4. No uniform hypercycle bound across vanishing offset or colliding longitude parameters is claimed.
