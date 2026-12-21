# R147d: a Lorentz-rank bound for hyperbolic circles, horocycles and hypercycles in Euclidean books

This is a pure metric theorem. It names the three curve types rather than relying on a classification of constant-geodesic-curvature curves. It does not exclude a general noncollinear seven-mark set, arbitrary spectral configurations, or geodesic samples.

**Theorem.** Let \(n\) distinct marks lie on one nontrivial hyperbolic circle, one horocycle, or one hypercycle at fixed **nonzero signed** Fermi distance from a geodesic in curvature \(-1\). If their hyperbolic pair distances are realized in a literal Euclidean \(m\)-page book, then
\[
 n\le \max(2,m_{\mathrm{active}})+1\le \max(2,m)+1,
\]
where \(m_{\mathrm{active}}\) is the number of pages with a positive-height mark. In particular a four-page book contains at most five such marks. This is a rank exclusion for those three classes, not an assertion for general hyperbolic placements.

## Euclidean book distance and positive index

A positive-height mark in page \(j\) has coordinates \((x,h)\), where \(x\) is its spine coordinate. Represent it by \(p=(x,h e_j)\) in \(\mathbb R\times\mathbb R^m\). A spine mark has \(p=(x,0)\) independent of page. Define the quadratic form
\[
 Q(x,y)=x^2+2\sum_j y_j^2-\left(\sum_j y_j\right)^2.
\]
For two marks in the same page, the height part of their difference has one component \(h-h'\), and \(Q(p-p')=(x-x')^2+(h-h')^2\). For distinct open pages its two components are \(h,-h'\), giving \((x-x')^2+(h+h')^2\), exactly the squared book distance by unfolding the two pages. This covers spine endpoints too. The height matrix is \(2I-J\), with eigenvalue 2 on the all-ones orthogonal complement and \(2-m\) in the all-ones direction. The independent spine term adds one positive direction. Thus for \(m\ge3\) the form has \(m\) positive and one negative direction; for \(m=2\) it has two positive directions and a one-dimensional radical; for \(m=1\) it is positive definite of dimension two. Inactive page coordinates can be deleted; if no page is active the configuration is on a line, and the stated inequality still holds.

Suppose the squared distance matrix is **strictly conditionally negative definite**, meaning that \(\sum_{ij}\lambda_i\lambda_j d_{ij}^2<0\) for every nonzero vector with \(\sum_i\lambda_i=0\). Then
\[
 Q\!\left(\sum_i\lambda_i p_i\right)=-\tfrac12\sum_{ij}\lambda_i\lambda_j d_{ij}^2>0 .
\]
In particular the map from zero-sum coefficients to the span of the centered vectors is injective, and that entire \((n-1)\)-dimensional span is positive definite. Its dimension cannot exceed the positive index just computed.

## Strict Gaussian positivity and the squared-distance kernel

For distinct points \(z_i\) in a finite-dimensional Euclidean space and \(s>0\), the Gaussian matrix \(E_{ij}=\exp(-s\|z_i-z_j\|^2)\) is strictly positive definite. Here is an elementary proof. For real coefficients \(b_i\), put \(c_i=b_i e^{-s\|z_i\|^2}\). Expanding the exponential gives
\[
 \sum_{ij} b_i b_j E_{ij} =
 \sum_{k\ge0}\frac{(2s)^k}{k!}
 \left\|\sum_i c_i z_i^{\otimes k}\right\|^2 .
\]
If the left side vanishes, every tensor moment vanishes. Choose a linear functional taking distinct values \(u_i\) on the \(z_i\) (avoid finitely many proper hyperplanes) and evaluate those moments in degrees \(0,\ldots,n-1\). This gives \(\sum_i c_i u_i^k=0\); the Vandermonde matrix is invertible, so \(b_i=0\) for all \(i\).

Consequently, if a real function \(f\) on \([0,\infty)\) has representation
\[
 f(x)=a x+\int_{(0,\infty)}\frac{1-e^{-s x}}{s}\,\mu(ds),
 \qquad a\ge0,\quad \mu\text{ finite, positive and nonzero},
 \tag{1}
\]
then \(f(\|z_i-z_j\|^2)\) is strictly conditionally negative definite. The linear squared Euclidean part is nonpositive on zero-sum vectors. The integral is strictly negative by Gaussian positivity after cancellation of the constant part at each \(s>0\). There is no convergence ambiguity: \((1-e^{-s x})/s\le x\), so the finitely many terms can be integrated separately against finite \(\mu\).

## Circles and horocycles

For a hyperbolic circle of radius \(R>0\), choose the center at the hyperboloid origin and write a site as \((\cosh R,\sinh R\,u)\) with \(u\) a Euclidean unit circle vector. The Lorentz cosine law gives
\[
 \cosh d=1+\tfrac12\sinh^2R\,\|u-u'\|^2,\qquad
 d=2\operatorname{arsinh}((\sinh R/2)\|u-u'\|).
\]
An appropriately normalized horocycle has hyperboloid coordinates \((1+t^2/2,t,t^2/2)\), \(t\in\mathbb R\), and similarly \(\cosh d=1+(t-t')^2/2\), \(d=2\operatorname{arsinh}(|t-t'|/2)\). Thus both squared metrics have the form \(4f(\|z_i-z_j\|^2)\) for distinct Euclidean parameters and \(f(x)=\operatorname{arsinh}^2\sqrt x\).

The derivative (continuously at zero) is
\[
 f'(x)=\frac{\operatorname{arsinh}\sqrt x}{\sqrt{x(1+x)}}=
 (1+x)^{-1/2}\int_0^1 (1+t^2 x)^{-1/2}\,dt.
\]
Each \((1+x)^{-1/2}\) is a probability Laplace transform, by the Gamma integral with shape \(1/2\) and rate 1; each scaled second factor is also, including \(t=0\). Their product corresponds to a sum of two independent nonnegative variables, the first strictly positive almost surely. Integration in \(t\) therefore gives a nonzero positive finite Laplace measure supported on \((0,\infty)\). Integrating in \(x\) from zero gives (1) with \(a=0\). This provides strict conditional negative definiteness, not just nonpositive inequalities.

## Hypercycles at nonzero distance

In Fermi coordinates a hypercycle of fixed signed height \(r\ne0\) is the set of points \((\cosh r\cosh t,\cosh r\sinh t,\sinh r)\) with \(t\in\mathbb R\). Thus with \(k=\cosh r>1\),
\[
 \cosh d=1+k^2(\cosh(t-t')-1),\qquad
 d=2g(|t-t'|/2),\quad g(x)=\operatorname{arsinh}(k\sinh x).
\]
This is a DIFFERENT function from the circle/horocycle kernel. Put \(f(u)=g(\sqrt u)^2\) and \(\alpha=1-k^{-2}\in(0,1)\). Direct differentiation gives
\[
 G(u)=g'(\sqrt u)=(1-\alpha\,\operatorname{sech}^2\sqrt u)^{-1/2},\qquad
 f'(u)=G(u)\int_0^1G(t^2u)\,dt
\]
(including the continuous values at zero). To see the positive transform, use the standard Euler product for cosine at an imaginary argument:
\[
 \cosh\sqrt u=\prod_{n\ge1}(1+u/\beta_n),\qquad \beta_n=((2n-1)\pi/2)^2.
\]
The reciprocal square is the Laplace transform of the sum of independent Gamma variables with shapes 2 and rates \(\beta_n\). The sum is positive almost surely and finite almost surely since its expected sum \(\sum 2/\beta_n\) converges. The binomial series for \(G\) has positive coefficients: its constant term is 1, and each further term is a positive multiple of a power of that reciprocal-square Laplace transform. Products correspond to sums of independent positive variables, and the total mass of the series is finite since \(\alpha<1\). Thus \(G=1+\) a nonzero positive finite Laplace transform supported on \((0,\infty)\). Its positive-scale average \(\int_0^1 G(t^2 u)\,dt\) has the same property (the zero-scale endpoint has measure zero). Their product does too. It follows that \(f'\) is 1 plus such a transform, hence (1) holds with \(a=1\) and a nonzero positive finite measure. Use the distinct Euclidean parameters \(z_i=t_i/2\) to finish. If \(r=0\), then \(\alpha=0\) and the positive mixture disappears: the metric is just ordinary line distance and its squared matrix is not in general STRICTLY conditionally negative definite. This explains why the capacity argument gives no bound for geodesic samples.

## Optional saturated-index physical cut

For \(m\ge3\), if \(n=m+1\) of these strictly negative-type marks include one in each open page at coordinates \((x_i,h_i)\), \(h_i>0\), and a single spine mark \(x_0\), define \(a_i=(x_i-x_0)/h_i\). Their centered \(m\)-span is the graph \(x=\sum a_i y_i\). Its restricted quadratic matrix is \(2I-J+aa^\top\), which must be positive definite. Since \(2I-J\) already has \(m-1\) positive directions, the rank-one update is positive definite exactly when its determinant is positive. The determinant lemma and \((2I-J)^{-1}=\tfrac12 I-\tfrac1{2(m-2)}J\) give the explicit required cut
\[
 \left(\sum_i a_i\right)^2>(m-2)\left(2+\sum_i a_i^2\right).
\]
A centered set with \(\sum a_i=0\) cannot saturate the capacity bound in this spine configuration. The same criterion holds for the graph slopes if the additional mark instead duplicates one open page at a different height: the affine height projections span \(\mathbb R^m\), with graph intercept \(c\) fixed by the line joining the two marks on that page, and \(a_i=(x_i-c)/h_i\) for one representative per page. For a same-height duplicate, the centered span contains the spine direction and its height projection is the hyperplane \(\sum y_i/h_i=0\). That hyperplane is positive definite for the height form iff its normal is timelike in the dual form, which requires \((\sum h_i^{-1})^2>(m-2)\sum h_i^{-2}\). These area-free inequalities are necessary rank tests, not sufficient H-distance matching.
