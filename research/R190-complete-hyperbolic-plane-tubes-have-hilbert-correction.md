# Hyperbolic plane tubes have a full fixed-base Hilbert correction

**Theorem.** In curvature \(-1\) \(\mathbb H^d\) fix a complete totally geodesic plane \(P\cong\mathbb H^2\). For every \(a\ge0\), its entire distance-\(a\) tube, with the **ambient** distances and all normal angular directions at every foot, embeds isometrically in \(P\times_2\mathcal H\) for some real Hilbert space, with the original Fermi projection onto \(P\) unchanged. Hence it has one joint compatible price over each admitted fixed field through the reviewed \(\mathbb H^2\times\mathcal H\) product. For \(d=4\) and \(a>0\) this is an actual noncompact 3-dimensional hypersurface. There is no claim to price the interior of the tube, the full \(\mathbb H^3\), or all radii simultaneously.

In fact the same *metric* product representation holds over a complete totally geodesic \(\mathbb H^3\) in a bigger hyperbolic space, but we do not infer a price for that product because its base is not licensed by this result. When the base is \(\mathbb H^2\) and \(d=3\), the normal sphere is two points and the theorem also gives a different proof of the earlier symmetric double-leaf result. The [geodesic-base tube theorem](R190-complete-hyperbolic-axis-tubes-are-hilbert.md) is separate and gives a fully Hilbert metric, not merely a Hilbert correction.

## 1. The radial weighted cosine convolution is PD on real H³

Write \(r=d_{\mathbb H^3}(x,y)\) for this section. Use
\[
 Q_{p,k}(r)=\int_0^\infty
       \frac{\cosh^k v}{(\cosh r+\cosh v)^p}\,dv,\qquad
           k\in\mathbb Z_{\ge0},\quad p>k+1 .
 \tag{1}
\]
We prove it is PD as a radial kernel on \(\mathbb H^3\), with a finite nonnegative mixture of the elementary principal kernels
\(\phi_\lambda(r)=\sin(\lambda r)/(\lambda\sinh r)\), \(\lambda>0\).
These elementary kernels are PD by the direct Lorentz boundary Gram in §3.

Extend (1) evenly in \(r\). Use half of the full-line \(v\) integral before expanding the even numerator as a positive combination of \(e^{\ell v}\), \(|\ell|\le k\). Let \(Q^\ell_p\) denote the individual full-line integral, and use \(u=(r+v)/2,\ w=(r-v)/2\). Then \(r=u+w,\ v=u-w,\ dr\,dv=2\,du\,dw\), and \(\cosh r+\cosh v=2\cosh u\cosh w\). Define
\[
 U_p(q,\lambda)=\int_{\mathbb R}e^{(q-i\lambda)u}\operatorname{sech}^p u\,du .
\]
Absolute integrability for all needed \(q=\pm\ell\pm1\), and for all derivatives of the corresponding integrands without the Fourier factor, follows from \(p>k+1\). The Fourier transform in \(r\), with convention \(e^{-i\lambda r}\), gives
\[
 \widehat{e^r Q_p^\ell}
      =2^{1-p}U_p(\ell+1,\lambda)\overline{U_p(\ell-1,\lambda)},\qquad
 \widehat{e^{-r} Q_p^\ell}
      =2^{1-p}\overline{U_p(\ell+1,\lambda)}U_p(\ell-1,\lambda).
\]
Here \(U_p(-q,\lambda)=\overline{U_p(q,\lambda)}\) for real \(q,\lambda\). There is no hidden scaling of \(\lambda\).

The sign of the sine transform of \(\sinh r Q_p^\ell(r)\) now follows by a one-line recurrence, without complex Gamma estimates. Integrate the derivative of \(e^{(\ell-i\lambda)u}\operatorname{sech}^{p-1}u\) on the whole line; its boundary term vanishes. Express the remaining cosh and sinh multipliers in terms of the two exponent shifts to get
\[
 U_p(\ell+1,\lambda)
 =\frac{p-1+\ell-i\lambda}{p-1-\ell+i\lambda}\,U_p(\ell-1,\lambda).
\]
The imaginary part of this ratio is
\[
    -\frac{2(p-1)\lambda}{(p-1-\ell)^2+\lambda^2}\le0\quad(\lambda>0).
\]
Taking half the difference of the two Fourier transforms shows that the Fourier transform of the odd function \(\sinh r\,Q_p^\ell(r)\) is purely imaginary and nonpositive imaginary for \(\lambda>0\); since the odd transform equals \(-2i\) times its half-line sine transform, the latter is nonnegative. The positive exponential coefficients show the same for \(Q_{p,k}\), and all transforms decay rapidly by ordinary integration by parts in the one-variable factors. Ordinary sine inversion therefore expresses \(Q_{p,k}(r)\) as \(\int_0^\infty\phi_\lambda(r)\,d\mu_{p,k}(\lambda)\) for a nonnegative finite measure, with density \(2\lambda/\pi\) times that sine transform. The formula extends to \(r=0\) using \(|\phi_\lambda(r)|\le1\) and integrability of the density.

At the endpoint \(p=k+1\) the same function \(Q_{p,k}\) is PD by \(p\downarrow k+1\) and dominated convergence in (1), with integrand bounded by \(1/\cosh v\) for each \(r\). We do **not** assert a principal-only mixture for that endpoint. For integers \(m\ge1\) and \(C\ge1\), the binomial series in [the axis-tube proof](R190-complete-hyperbolic-axis-tubes-are-hilbert.md) now gives the radial PD kernel
\[
 F_m(C,r)=\int_0^\infty(C\cosh r+\cosh v)^{-m}\,dv
  =C^{-m}\sum_{k\ge0}\frac{(m)_k}{k!}(1-C^{-1})^k Q_{m+k,k}(r).
 \tag{2}
\]
The endpoint \(m=1\) is licensed by the preceding limit. All summands are positive multiples of PD kernels and the series converges pointwise by the binomial identity and monotone convergence.

We also need the following radial PD kernel with a finite principal-only mixture:
\[
 H_C(r)=\int_0^\infty\frac{\cosh v}{(C\cosh r+\cosh v)^3}\,dv.
 \tag{3}
\]
The same expansion uses \(Q_{3+k,1+k}\), whose indices satisfy \(3+k>(1+k)+1\), so (1) supplies finite nonnegative principal mixtures for each. The sum of their weighted masses equals \(H_C(0)<\infty\) because \(\phi_\lambda(0)=1\). Hence the whole sum has a single finite nonnegative principal measure \(\mu_C\), with interchanges justified by \(|\phi_\lambda(r)|\le1\).

## 2. The angular-independent logarithmic term is CND on H³

Set
\[
 E_C(r)=(\operatorname{arcosh}(C\cosh r))^2-r^2,\qquad
 g(u)=\frac{u\,\operatorname{arcosh} u}{\sqrt{u^2-1}}
       =\int_0^\infty \frac{u}{u+\cosh v}\,dv .
\]
The continuous value at \(u=1\) is used. From the exact derivative \(\partial_{\log C}E_C(r)=2g(C\cosh r)\) it suffices to show \(g(C\cosh r)-g(C)\) is CND for every \(C\ge1\).

For the radial \(\mathbb H^3\) Laplacian \(\Delta=\partial_r^2+2\coth r\,\partial_r\), the chain rule with \(u=C\cosh r\) gives
\[
 \Delta g(C\cosh r)
    =(u^2-C^2)g''(u)+3u g'(u)
    =2+2(C^2-1)H_C(r).
 \tag{4}
\]
Indeed \(g(\cosh r)=r\coth r\) has radial Laplacian 2, so \((u^2-1)g''+3u g'=2\), and differentiating the integral gives \(-g''(u)=2\int_0^\infty\cosh v/(u+\cosh v)^3\,dv\). Both identities extend continuously at \(r=0\).

The radial solution \(r\coth r-1\) of the constant term in (4) is CND: in §3 we derive genuine PD radial functions \(\varphi_s(r)=\sinh(sr)/(s\sinh r)\) for \(0<s<1\), and
\[
 r\coth r-1=\lim_{s\uparrow1}\frac{1-\varphi_s(r)}{1-s}.
\]
To invert the remaining term of (4), the function
\[
 I_C(r)=\int_0^\infty\frac{1-\phi_\lambda(r)}{1+\lambda^2}
                          \,d\mu_C(\lambda)
\]
is CND and has radial Laplacian \(H_C\) by \(\Delta\phi_\lambda=-(1+\lambda^2)\phi_\lambda\). This last relation follows by differentiating \(\sin(\lambda r)/(\lambda\sinh r)\); the compact-interval derivative bound after dividing by \(1+\lambda^2\) follows directly from \(\phi_\lambda=(r/\sinh r)\int_0^1\cos(\lambda r t)\,dt\). Thus finite \(\mu_C\) justifies differentiation twice, including near zero. Uniqueness of a regular radial primitive vanishing at zero (the homogeneous equation is \((\sinh^2 r\,f')'=0\)) gives
\[
       g(C\cosh r)-g(C)=r\coth r-1+2(C^2-1)I_C(r).
\]
This is CND, and integrating \(2\,dC/C\) from 1 to the desired \(C\) proves \(E_C\) is CND, up to an irrelevant additive constant. Only definite kernels and ordinary radial integration are used; no classification of all spherical functions is needed.

## 3. Direct boundary Gram for the principal and complementary factors

Use the Lorentz hyperboloid \(X=(X_0,X')\), ideal boundary \(\omega\in S^2\) with Haar probability \(d\sigma\), and \(b_X(\omega)=X_0-X'\cdot\omega>0\). If an orthochronous Lorentz isometry sends the null vector \((1,\omega)\) to \(\ell(\omega)(1,\omega')\), then
\[
 b_{gX}(\omega')=b_X(\omega)/\ell(\omega),\qquad
 d\sigma(\omega')=\ell(\omega)^{-2}d\sigma(\omega).
\]
The boundary differential is conformal with length scale \(1/\ell\), as follows by Lorentz pairing of the derivatives of the null-vector identity. The normalized \(L^2(S^2)\) Gram of \(b_X^{-1-i\lambda}\) is therefore Lorentz invariant and, evaluating with the first point the origin, equals \(\phi_\lambda(r)\) by integrating \((\cosh r-t\sinh r)^{-1-i\lambda}\) with \(dt/2\), \(-1\le t\le1\). This is the elementary principal Gram also used in the [single-leaf proof](R189-equidistant-h2-leaf-positive-definite-laplacian-hilbert-correction.md).

For \(0<s<1\) put \(\beta=1-s\), and use the boundary Riesz quadratic kernel
\[
 T_\beta(\omega,\eta)=|\omega-\eta|^{-2\beta}.
\]
It is locally integrable on \(S^2\times S^2\) because \(\beta<1\). It defines a nonnegative quadratic on bounded densities: the regularized kernels \(2^{-\beta}(1-\rho\,\omega\cdot\eta)^{-\beta}\), \(0<\rho<1\), are PD by their positive binomial dot-power series, and converge with the integrable majorant \(T_\beta+2^{-\beta}\). Hence the normalized double-boundary Gram of \(b_X(\omega)^{-1-s}\) using \(T_\beta\) is PD. Lorentz pairing of two null vectors gives \(|\omega'-\eta'|^2=|\omega-\eta|^2/(\ell(\omega)\ell(\eta))\). For each boundary variable the combined scaling power is \(1+s+\beta-2=0\), so this Gram too is invariant. At the first point equal to the origin, integration in its boundary variable yields a constant by rotations; normalize so the value at the origin pair is 1. The remaining integral with \(dt/2\) of \((\cosh r-t\sinh r)^{-1-s}\) is exactly \(\varphi_s(r)\). This derives the full required complementary range with no external positivity assumption.

## 4. The true normal-sphere tube and its price

Let \(x,y\) be base hyperboloid points and \(u,v\) unit vectors of the Euclidean normal factor in the full Lorentz space. The genuine tube points are \(X_a(x,u)=(\cosh a\,x,\sinh a\,u)\). Put \(B=\sinh^2 a\), \(C=1+B\), \(r=d_P(x,y)\), \(q=u\cdot v\). The geometric cosine is \(C\cosh r-Bq\). The exact logarithmic integral and negative log series of the axis-tube proof give the complete squared-distance residual
\[
 d_{\mathbb H^d}(X_a(x,u),X_a(y,v))^2-r^2
      =E_C(r)-2\sum_{m\ge1}\frac{B^m}{m}\,q^m F_m(C,r).
 \tag{5}
\]
The absolute integrability/interchange is unchanged: \(B/(C\cosh r+\cosh t)\le B/(C+1)<1\) and \(F_1(C,r)\le F_1(C,0)\). By §§1–2, \(E_C\) is CND on a real \(\mathbb H^3\) and each \(F_m(C,\cdot)\) is PD there; their restrictions to the actual totally geodesic base \(\mathbb H^2\) preserve these signs. The tensor powers \(q^m\) are PD on the full normal sphere, so (5) is CND on the entire tube. Its zero diagonal yields one centered real Hilbert feature on all marks, fixing \(x\) in the product and reproducing every ambient distance without rescaling.

For the \(\mathbb H^2\) base use the admitted \(\mathbb H^2\times\mathcal H\) fixed-field product, and restrict its single compatible price along this actual Hilbert correction. With the \(\mathbb H^3\) base exactly the same formulas prove the metric representation but no compatible price is asserted here. The zero-radius case is the base itself with all copies identified, and no mixed claim with another distinct radius is inferred.