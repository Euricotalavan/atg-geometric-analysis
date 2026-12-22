# A fixed polar level and fixed native fibre parameters have a finite tip count

This is a metric limitation of the particular [old-axis fibre construction for finite H³ polar tips](R190-arbitrary-finite-h3-polar-arc-with-old-four-anchor-relative-price.md), not a restriction on general compatible H³ realizations. Fix a target polar radius \(\tau>0\) in the perpendicular H² plane and two distinct old axial radii \(r_1,r_2>0\). In the one-fibre model every proposed tip has the same true native axial coordinate z and same perpendicular norm h given by the two exact distances to the old radii. The number of **distinct angular labels** that can simultaneously be priced by that native Hilbert arrangement is bounded by a finite constant depending on \(\tau,h\), even if all their angles cluster without a uniform minimum spacing. In particular it cannot realize one open polar arc with these fixed parameters. The positive arbitrary-finite-tip theorem changes the actual \(\tau\), then the old radii, with the roster size; there is no conflict.

## 1. Canonical analytic Hilbert feature of the full target circle

On the actual target H² polar circle, write
\[
 \Delta(\theta)=4\mathcal F(\sinh^2\tau\,\sin^2(\theta/2)),
 \qquad \mathcal F(s)=\operatorname{arsinh}(\sqrt{s})^2
\]
for squared distances at angular difference \(\theta\). It is conditionally negative on the whole circle: by the Laplace identity in the finite-arc note, \(\mathcal F\) is a positive mixture of Gaussian deficits of squared Euclidean distances, here the elementary squared chord function \(\sinh^2\tau\,\sin^2(\theta/2)\). The Gaussian Gram on a Euclidean circle is positive semidefinite (use the usual exponential of the dot product power-series Gram). Conditional negativity follows by integrating on the zero-sum coefficient space. Set
\[
 R^2=\tfrac12\int_{\mathbb T}\Delta(\theta)\,d\theta_{\rm prob},
 \qquad K(\theta)=R^2-\tfrac12\Delta(\theta).
\]
Then K is positive definite. To see this with finite sums, subtract from any finite real signed point measure its total mass times the uniform probability measure; continuity allows that zero-mass energy inequality by finite approximants. The circle's uniform convolution with \(\Delta\) is the constant \(2R^2\). Expanding the inequality gives exactly the positivity of K. Its average is zero. Its real Fourier coefficients \(\widehat K(n)\) are nonnegative by testing the convolution kernel on the sine and cosine modes (integrate finite approximants), and the zeroth coefficient is zero.

The integral formula
\[
 \mathcal F'(v)=\int_0^1(1+v)^{-1/2}(1+t^2v)^{-1/2}\,dt
\]
defines a holomorphic function on \(\Re v>-1\) with its principal square roots; its primitive agreeing at zero with \(\mathcal F\) is holomorphic there. The argument \(v=\sinh^2\tau\,\sin^2(\theta/2)\) lies in that half-plane on a sufficiently thin fixed complex strip about the real angular axis, by periodicity, continuity and its nonnegative real-axis values. Thus K is bounded on a smaller complex strip and its Fourier coefficients decay exponentially (shift the period integral contour). A canonical real Hilbert circle feature is
\[
 \phi(\theta)=
  \left(\sqrt{2\widehat K(n)}\,\cos n\theta,\
        \sqrt{2\widehat K(n)}\,\sin n\theta\right)_{n\ge1}.
\]
It has mean zero, constant norm R, and squared distances \(\Delta(\theta-\theta')\). Exponential coefficient decay gives an actual bounded holomorphic vector orbit on a smaller fixed strip in the complexified Hilbert space (the series converges normally in Hilbert norm). The antipodal target circle distance is \(2\tau\), so \(R\ge\tau\).

## 2. Sphere realizations would produce too many zeros

Any finite roster of distinct angles realized by equal-norm vectors of norm h has minimal finite affine circumradius at most h. This property is intrinsic to its Hilbert distance table. Indeed subtract one point; the remaining difference-vector inner products follow from polarization of the distances, giving a real linear isometry of the spans and then an affine isometry of the original affine spans. In a particular equal-norm realization the orthogonal projection of the origin to that affine span is its equidistant center, and is the unique such center **in the affine span**, since the differences span its direction space.

Let \(c_S\) be the projection of zero to the affine hull of the canonical \(\phi(\theta_i)\) of one such finite roster S. Its actual canonical center-to-point radius is \(\sqrt{R^2-\|c_S\|^2}\); therefore, if \(h<R\),
\[
    R^2-h^2\le\|c_S\|^2\le R^2,\qquad
    \langle c_S,\phi(\theta_i)\rangle=\|c_S\|^2\quad(\theta_i\in S).
\]
Use the real pairing extended complex-linearly to the analytic orbit. The holomorphic functions
\[
               f_S(\theta)=\langle c_S,\phi(\theta)\rangle-\|c_S\|^2
\]
are uniformly bounded on the fixed strip, and their period means are at most the strictly negative constant \(-(R^2-h^2)\), by the centered canonical feature. All the roster angles are actual zeros.

If such rosters had unbounded cardinality, choose a sequence and take a Montel subsequence on a smaller connected strip. Its holomorphic limit is not identically zero, because the period means converge and stay strictly negative. On a compact neighborhood of a full real period the isolated zeros of the limit are finite. Surround them with finitely many disjoint small disks whose boundaries avoid limit zeros, also taking a slightly padded interval to capture period endpoints. Uniform convergence makes all real zeros of the approximants in that period lie inside these disks for sufficiently late terms. Rouché bounds their counts in the disks by the corresponding finite limit multiplicities. This contradicts the unbounded number of distinct label angles. The argument does not assume the label sets have distinct macroscopic limits or positive minimum angular separation.

In the actual native fibre construction, the fitted h always satisfies \(h<\tau\). Indeed
\[
 h=\frac{1}{r_2-r_1}\int_{r_1}^{r_2}(D(r,\tau) D_r(r,\tau)-r)\,dr <\tau :
\]
for positive r, \(D_r<1\) and \(D(r,\tau)<r+\tau\) by the genuine nondegenerate hyperbolic right triangle. Hence \(h<\tau\le R\), as needed. This proves a fixed-parameter finite-cardinality bound even for arbitrarily clustered tip menus, not just impossibility of a fixed open arc. The result concerns the common pure Hilbert tip placement of this one-fibre construction, not arbitrary alternative use of the same old price.

## 3. The same cardinal bound with varying axial directions

Allow the actual common fibre to have an arbitrary Hilbert factor dimension, and allow the axial coordinate \(z_i\) to vary in direction for every tip. Keep the named model condition that all fresh tip representatives live in one actual pure flat through the native seam center (in particular their base in the inherited hyperbolic plane is the fixed o), so their mutual distances are those of their whole Hilbert coordinates. The two fixed radial equations now give
\[
 D(r_j,\tau)^2=(r_j+h_i)^2+\|z_i\|^2,\qquad j=1,2 .
\]
Writing \(f(r)=D(r,\tau)^2-r^2\), subtraction forces the same \(h_i=h\), and the whole tip squared Hilbert norm \(h^2+\|z_i\|^2\) is the same secant intercept
\[
 \rho^2=\frac{r_2 f(r_1)-r_1 f(r_2)}{r_2-r_1}.
\]
This intercept is **strictly below** \(f(0)=\tau^2\), since for all \(r>0\)
\[
 f''(r)=2(1-D_r^2)(D\coth D-1)>0 .
\]
The strict convexity means the affine secant through the two positive radii lies strictly below \(f\) when extrapolated back to zero. In the actual model \(\rho^2\) is nonnegative. Apply §2 to the whole true Hilbert tip vectors with this fixed norm \(\rho<\tau\). Thus even allowing arbitrary axial angular variation (without changing the stated actual pure flat tip host) gives the same fixed-parameter finite-cardinality obstruction. With only one retained old radius this intercept restriction does not follow; no claim about such a one-radius variant is made.


**Review status.** Independent analytic review passed on the full actual metric and scope. Not Lean-formalized.
