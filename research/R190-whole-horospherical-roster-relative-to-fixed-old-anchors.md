# A whole hyperbolic horocycle relative to two arbitrary fixed old axial anchors

**Theorem.** Work over a fixed finite field admitted by the audited R185 relative full Euclidean-factor-fibre theorem. Let \(P=\mathbb H^2\times_2 H\) be an already genuinely compatibly priced product with an actual separable infinite-dimensional Hilbert factor and its entire given old price. On a true old base geodesic \(L\) through \(o\), fix **any** prescribed antipodal anchor pair \(L(-r),L(r)\), \(r>0\). There is a single relative price extension preserving all of \(P\) and matching the exact target \(\mathbb H^3\) metric on those two old labels and a **whole complete unbounded horocycle** in the target \(\mathbb H^2\) perpendicular to \(L\) through \(o\). In this perpendicular plane choose upper-half-plane coordinates with \(o=(0,1)\); the target horocycle has height \(y_0=\operatorname{sech}r\). Every horocycle point is genuinely fresh, with one common positive transverse offset in one registered copy. Neither old \(o\)-to-horocycle nor other old spectator mixed rows are prescribed.

No limiting change of \(r\), the target curve, the actual offset, or the old price is made as the roster varies. The fresh pure curve and its two complete old-anchor distance profiles are jointly exact; the intrinsic distance on the horocycle as a one-dimensional submanifold is not the target.

## 1. Target squared distances and the exact mixed offset

Put \(F(s)=\operatorname{arsinh}(\sqrt{s})^2\) for \(s\ge0\), set \(a=\sinh^2r/4>0\), and parametrize the entire target horocycle by \(X_\xi=(y_0\xi,y_0)\), \(\xi\in\mathbb R\). The pure squared target distances are
\[
          d_{\mathbb H^3}(X_\xi,X_\zeta)^2
               =4F\big((\xi-\zeta)^2/4\big).
\]
Indeed the target pure cosine is \(1+(\xi-\zeta)^2/2\), and \(\operatorname{arcosh}(1+2s)=2\operatorname{arsinh}\sqrt{s}\). For the mixed row from either old anchor, orthogonality of \(L\) and the perpendicular plane gives
\[
 \cosh d_{\mathbb H^3}(L(\pm r),X_\xi)
  =\cosh r\,\frac{1+y_0^2+y_0^2\xi^2}{2y_0}
  =1+2\left(a+\frac{\xi^2}{4}\right).
\]
Thus both mixed squared rows are \(4F(a+\xi^2/4)\). The particular horocycle level \(y_0=\operatorname{sech}r\) matches the coefficient of the squared coordinate in precisely these two formulas.

## 2. One genuine Hilbert orbit with the required variable squared norm

From
\[
        F'(s)=\int_0^1(1+s)^{-1/2}(1+t^2s)^{-1/2}\,dt
\]
we get a concrete Bernstein representation \(F(s)=\int_{(0,\infty)}(1-e^{-\lambda s})\,\nu(d\lambda)\). In fact take independent Gamma random variables of shape \(1/2\) and rate 1, \(A,B\), and independent uniform \(t\in[0,1]\); let \(\mu\) be the law of \(\lambda=A+t^2B>0\). Then \(F'(s)=\int e^{-\lambda s}\mu(d\lambda)\); integration from zero gives \(\nu(d\lambda)=\mu(d\lambda)/\lambda\). This is a positive sigma-finite measure, and \(\int(1\wedge\lambda)\nu(d\lambda)\le1\).

For each \(\lambda\) let \(\gamma_\lambda\) be the centered real Gaussian of variance \(\lambda/2\), so \(\int\cos(k\xi)\gamma_\lambda(dk)=e^{-\lambda\xi^2/4}\). In the real Hilbert space \(L^2(\nu(d\lambda)\gamma_\lambda(dk);\mathbb R^2)\) take the single family
\[
  w(\xi)(\lambda,k)=\sqrt2\left(
       \cos(k\xi)-e^{-a\lambda},\ \sin(k\xi)\right).
\]
Indeed, with \(s=\xi^2/4\) and \(c=e^{-a\lambda}\), the conditional squared norm is
\[
 2(1+c^2-2c e^{-\lambda s})
    =4(1-e^{-\lambda(a+s)})-2(1-e^{-2\lambda a}).
\]
Both terms on the right are individually integrable in \(\lambda\), so the orbit is actually in the single Hilbert space. Their difference integrates to
\[
       \|w(\xi)\|^2=4F(a+\xi^2/4)-2F(2a).
\]
Subtracting two genuine feature vectors instead cancels \(e^{-a\lambda}\) exactly and gives
\[
       \|w(\xi)-w(\zeta)\|^2=4F\big((\xi-\zeta)^2/4\big).
\]
The orbit is Hilbert-norm continuous by this last identity and its closed linear span is separable. A common pad orthogonal to this entire span changes every squared norm by its constant squared length, without affecting any pure row.

## 3. One true relative factor seam and the positive gap

Split the actual wide \(H=\mathbb R e_\perp\oplus E\), where \(E\) contains an isometric copy of the complete feature span plus one orthogonal real unit \(e_*\). Use the exact R185 [relative whole-fibre gluing theorem](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md) for the already given actual product \((\mathbb H^2\times_2\mathbb R e_\perp)\times_2 E\): attach one actual registered fresh copy over the whole literal fibre \(\{(o,0)\}\times E\). Its whole intrinsic base-point-wedge × \(E\) metric is exact in one price retaining the actual entire old price. This is the arbitrary-Hilbert-factor version proved by cofinal finite common-foot menus in one fixed-field extension, not an unverified enlargement of any scalar-axis selector.

The decisive strict gap is
\[
  \sqrt{2F(2a)}
    =\sqrt2\,\operatorname{arsinh}(\sinh r/\sqrt2)>r.
\]
This is strict concavity of \(\operatorname{arsinh}\) on the positive axis, with its value zero at zero. Fix \(0<h<\sqrt{2F(2a)}-r\) and put \(b_*^2=2F(2a)-(r+h)^2>0\). At each target label use the actual point of the one fresh copy
\[
             (o,h e_\perp,w(\xi)+b_* e_*).
\]
The nonzero h guarantees it is outside the old \(P\). Pure fresh distances are the norms of axial differences, already exact for every pair by §2. In the literal point wedge, the old anchors have true transverse base distance \(r+h\) to each such tip. Thus each mixed squared distance is
\[
       (r+h)^2+\|w(\xi)\|^2+b_*^2
           =4F(a+\xi^2/4),
\]
exactly §1. The entire unbounded set is realized in the same relative price; finite menus need not select locations or pads afresh.

The same proof gives a full horosphere in a perpendicular \(\mathbb H^m\), \(m\ge2\), inside target \(\mathbb H^{m+1}\): replace \(\xi\) by \(\mathbb R^{m-1}\) and \(k\) by an isotropic Gaussian of covariance \((\lambda/2)I\), so all formulas use Euclidean norms and \(k\cdot\xi\). As with the [whole polar circle](R190-fixed-h3-polar-circle-relative-to-two-genuine-old-anchors.md), this is one actual subspace roster with the prescribed old mixed rows, not a hyperbolic ball or general \(\mathbb H^3\) realization.


**Review status.** Independent analytic review passed on the upper-half-plane mixed formula, shared sigma-finite Hilbert orbit, strict padding margin and exact relative price scope. Not Lean-formalized.
