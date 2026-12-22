# Positive affine-hinge lapse obstruction for every smooth hyperbolic geodesic rail foliation

This is an architecture limitation for the [positive affine-hinge compiler](R191-warp-over-warp-through-planar-affine-line-chains.md), not an obstruction to general affine-line page trees, arbitrary intrinsic approximations, or compatible pricing.

Let an open hyperbolic disk of radius \(R_{\rm disk}\) admit a smooth foliation by unit-speed genuine geodesic rails. By “positive affine-hinge lapse compiler in this foliation” mean a method requiring, along each considered rail in its physical unit-arclength coordinate, local-uniform approximation of the transverse metric lapse by nonnegative-coefficient finite sums of absolute affine functions (positive constants permitted). The exact compact criterion below describes that class and gives a nonzero four-sample lapse error on every centered leaf segment of half-length \(R>r_*\), where
\[
                             r_*\tanh r_*=1 .
\]
In particular changing the smooth geodesic rail foliation of a disk of radius \(R_{\rm disk}>r_*\) does not remove this failure of the positive-hinge compiler.

## 1. Arbitrary rail gauge gives the same Jacobi lapse

In any smooth rail chart \((u,t)\), where \(u\) is genuine unit-speed arclength and \(t\) labels the leaves, write the metric as
\[
                 (du+a(u,t)\,dt)^2+F(u,t)^2dt^2,\qquad F>0 .
\]
The \(t\)-component of the geodesic equation for \(u\mapsto(u,t_0)\) is \(\Gamma^t_{uu}=(\partial_u a)/F^2\), since \(g_{uu}=1\). Hence \(a=a(t)\). The exact coordinate shift \(u\mapsto u+\int a(t)\,dt\) gives orthogonal rail coordinates, replacing \(F\) by its translated \(u\)-profile on each leaf; this does not change the positive-affine-hinge approximation class. In the orthogonal chart \(\partial_t\) is an orthogonal Jacobi field along each unit-speed rail. Its positive coefficient \(F\) against the parallel unit normal therefore obeys \(F_{uu}=F\) since curvature is \(-1\). Centering at any chosen point of a physical rail segment \([-R,R]\),
\[
                    F(u)=A\cosh u+B\sinh u,\qquad A>0 .
\tag{1}
\]
Orientation may change the sign of \(B\) but not the assertions below.

The leaf through the center of a smooth geodesic foliation of the open disk contains the entire native geodesic segment between radii \(-R,R\) for every \(R<R_{\rm disk}\). Indeed its unit tangent field extends along each compact subsegment in the disk; geodesic uniqueness identifies the leaf with the ambient central geodesic, with no internal termination. A single local foliation strip about that compact segment is available: launch the unit field along a sufficiently short actual transverse geodesic through the center and use smooth flow dependence on the compact time interval. Distinct leaves cannot meet, and each meets a transverse geodesic at most once (unless it is that geodesic, excluded near the center by transversality). The local flow is a smooth immersion with transverse derivative everywhere nonzero, hence gives the desired chart. The previous rail gauge can be recentered on the middle leaf without changing its physical length.

## 2. Exact fixed-rail criterion

For the positive smooth lapse (1) on \([-R,R]\), the positive affine-hinge criterion is exactly
\[
                     \frac{|B|}{A}\le \frac1R-\tanh R .
\tag{2}
\]
To see this, use the compact hinge criterion: for a smooth convex positive \(F\), subtract the contribution of its interior second derivative measure,
\[
                   m(u)=F(u)-\tfrac12\int_{-R}^R |u-z|F''(z)\,dz .
\]
This is affine. Nonnegative endpoint values are necessary because each interior kink of mass \(\mu\) in a positive affine-hinge sum contributes exactly \(\tfrac12\mu|u-z|\) everywhere and all omitted terms are nonnegative. Under uniform convergence of convex sums, test their second derivatives against compactly supported smooth cutoffs, pass by distributional convergence, and exhaust the interior to get both inequalities. Conversely if the endpoint conditions hold, replace \(m\) outside the interval by \(|m|\) and approximate the positive integral by finite nonnegative hinge sums, adding arbitrarily small positive constants if needed. This is the same criterion as the cited compiler, proved on the original arclength coordinate only.

Evaluating at the center using parity and \(F''=F\) gives
\[
                m(0)=A(\cosh R-R\sinh R),\qquad m'(0)=B\cosh R.
\]
Therefore \(m(\pm R)\ge0\) is precisely (2). In particular it implies \(R\tanh R\le1\) no matter which leaf gauge and foliation are taken. The extremal symmetric lapse \(B=0\) is the Fermi centered case; nonsymmetric gauged profiles can have a strictly smaller allowable radius. The calculation does not assert that other kinds of approximants must satisfy any hinge residual.

## 3. Four lapse samples give a strict uniform error

If \(G(u)=\sum_j c_j|\alpha_j u+\beta_j|\) with \(c_j\ge0\), let \(G_{\rm even}(u)=(G(u)+G(-u))/2\). For \(u>0\), each symmetrized summand is \(c_j\max(|\alpha_j|u,|\beta_j|)\). Therefore \(G_{\rm even}(u)/u\) is nonincreasing. Constants and degenerate slopes are included. Suppose \(0<r<R\), and the four physical values \(u=\pm r,\pm R\) of this \(G\) approximate the lapse (1) with absolute error at most \(\varepsilon\). Its even part approximates \(A\cosh u\) with that same error. Applying the monotone ratio at \(r,R\) gives
\[
           \varepsilon\ \ge\
           A\,\frac{r\cosh R-R\cosh r}{R+r}.
\tag{3}
\]
For an allowed relative error \(\varepsilon_{\rm rel}\), the same argument (using positivity of the four target values) gives, whenever the numerator is positive,
\[
 \varepsilon_{\rm rel}\ \ge\
       \frac{(\cosh R)/R-(\cosh r)/r}
            {(\cosh R)/R+(\cosh r)/r}.
\tag{4}
\]
For every \(R>r_*\) choose \(r=r_*\). The function \(\cosh u/u\) has its strict unique minimum at \(u=r_*\), since the sign of its derivative is the sign of \(u\tanh u-1\). Thus (3) and (4) are strictly positive. This is a finite sample error in the actual **lapse**, invariant under rail orientation or origin changes (once recentered at the tested segment). It is **not** a finite metric error theorem unless an independent scheme enforces precisely this lapse approximation; the intrinsic metric of a general affine-line tree need not admit this representation.
