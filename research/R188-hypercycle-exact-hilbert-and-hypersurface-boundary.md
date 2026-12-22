# Every hypercycle has an exact Hilbert metric, but the full equidistant hypersurface need not

Let \(a\) be any signed offset from a complete geodesic, or more generally from a totally geodesic hyperplane in real hyperbolic space. Give its equidistant leaf the **ambient hyperbolic metric**, not its intrinsic rescaled Riemannian metric. If the base is a geodesic, the complete hypercycle admits one Hilbert metric and therefore one compatible price. For a leaf over \(\mathbb H^{d-1}\), \(d\ge3\), the entire leaf has no Hilbert embedding for any finite offset. The latter is not a spectral impossibility.

## 1. The exact inherited distances

In the hyperboloid model choose a unit spacelike normal n to the geodesic plane (in a fixed totally geodesic \(\mathbb H^2\) when discussing a hypercycle) or the totally geodesic hyperplane. A base point x maps to \(x_a=(\cosh a)x+(\sinh a)n\). For \(x,y\) in the base at distance r,
\[
 \cosh d(x_a,y_a)=\cosh^2a\,\cosh r-\sinh^2a
 =1+2\cosh^2a\,\sinh^2(r/2).
\]
Thus the leaf distance is \(\varphi_c(r)=2\operatorname{arsinh}(c\sinh(r/2))\), with \(c=\cosh a\ge1\). In a single hypercycle r is simply the absolute difference of signed base arclengths. At offset zero this recovers the base metric.

## 2. A genuine real Hilbert embedding for the entire hypercycle

For \(x\ge0\) put \(W(x)=\operatorname{arsinh}(c\sinh x)\), and \(\kappa=1-c^{-2}\in[0,1)\). Then
\[
 W'(x)=(1-\kappa\operatorname{sech}^2x)^{-1/2}.
\]
The [classical cosine hyperbolic infinite product, NIST DLMF §4.36.2](https://dlmf.nist.gov/4.36.E2) gives
\[
 \operatorname{sech}\sqrt u
 =\prod_{j=1}^{\infty}\left(1+\frac{4u}{\pi^2(2j-1)^2}\right)^{-1}.
\]
For each j the factor is the Laplace transform of a nonnegative exponential variable of mean \(m_j=4/[\pi^2(2j-1)^2]\). The independent sum of these exponentials is almost surely finite because \(\sum_jm_j<\infty\), by monotone convergence of the expectations; bounded convergence of their Laplace products identifies the exact displayed transform for all \(u\ge0\). Its positive integer powers are therefore Laplace transforms as well, including the zeroth power of mass at zero.

The binomial series for \((1-z)^{-1/2}\) has positive coefficients. Substituting \(z=\kappa\operatorname{sech}^2\sqrt u\) produces a Laplace transform of a finite positive measure for \(W'(\sqrt u)\); the total mass is \(W'(0)=c\), since \(\kappa<1\). Also \(W(\sqrt u)/\sqrt u=\int_0^1 W'(s\sqrt u)\,ds\) is a positive Laplace transform (average of pushforwards by multiplying the Laplace variable by \(s^2\)), with the continuous definition at zero. By convolution their product is a finite positive Laplace transform, and this product is exactly
\[
 \frac{d}{du}\bigl[W(\sqrt u)^2\bigr].
\]
Integrate from zero to write \(W(\sqrt u)^2=m_0u+\int_{\lambda>0}(1-e^{-\lambda u})\,d\nu(\lambda)/\lambda\) with \(m_0\ge0,\nu\) positive. In fact \(m_0=1\): each binomial series has only its zeroth term's unit atom at zero, and averaging \(s^2\) introduces no further zero atom. The \(a=0\) case is the same formula with only the linear part.

For an entire real parameter t, the desired square is \(4W(|t-s|/2)^2\), with \(u=(t-s)^2/4\). Use the linear real coordinate for the linear term, and the two-component sine/cosine Gaussian feature map from the whole sphere/horosphere note for the positive exponential terms, subtracting one reference feature for square integrability. This gives one real Hilbert isometric embedding of all t with the inherited hyperbolic distance. The product decomposition even retains an unchanged base arclength coordinate t. Exact compatible pricing follows by the genuine Euclidean/Hilbert source over an admitted field and fixed-field finite menus, not by separately selecting each transformed distance.

## 3. Higher-dimensional equidistant leaves: a Hilbert obstruction only

Let the base be \(\mathbb H^{d-1}\) with \(d\ge3\). Fix a base point o and three geodesic rays in a two-plane at angular separation \(120^\circ\). Move out radius R on all rays, then map all four base points, **including the base center**, to the same offset-a leaf. Their three center-to-tip distances in the inherited metric are equal to \(\varphi_c(R)\). The three old hyperbolic tip-to-tip base distances all equal \(2R+O(1)\) by the cosine law. Since \(\varphi_c(r)=r+2\log c+o(1)\) as \(r\to\infty\), the ratio of the common tip-to-tip distance to the common center-to-tip distance tends to 2. In a real Hilbert space three mutually equidistant radius-\(\rho\) marks about a center have common side at most \(\sqrt3\rho\), by the squared identity for their sum of vectors. This gives a finite contradiction for sufficiently large fixed R. Consequently the entire inherited surface is **not** Hilbert embeddable. The center here is an actual point of the same equidistant leaf, not a point on the base hyperplane. Nothing excludes realization in another CAT(0) compatible host.

**Subsequent complement:** [R189](R189-equidistant-h2-leaf-positive-definite-laplacian-hilbert-correction.md) realizes every complete equidistant H² leaf of H³ separately by a genuinely priced H² × Hilbert product, despite the Hilbert-only obstruction here.
