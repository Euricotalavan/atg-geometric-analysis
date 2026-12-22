# Exact non-Hilbert equidistant hypersurfaces in H³ via a Hilbert correction

Let \(S_a\) be the entire signed-offset leaf at distance \(a\) from a complete geodesic plane \(\mathbb H^2\subset\mathbb H^3\), equipped with **ambient** hyperbolic distances. For every finite offset a, \(S_a\) admits one genuine compatible price. Sections 1–4 give the simpler bounded-offset case; §5 removes the restriction. More precisely it embeds isometrically into a genuinely priced \(\mathbb H^2\times_2\mathcal H\) with \(\mathcal H\) real Hilbert. This holds for arbitrarily distant points of the leaf, not just small marked patterns. The old four-point large-radii test shows \(S_a\) is not itself Hilbert-embeddable. No arbitrary family of different leaves, mixed comparison to the underlying plane, or full \(\mathbb H^3\) is asserted.

## 1. Needed squared-distance correction

Let \(r\) be the actual base hyperbolic-plane distance and \(u=\sinh^2(r/2)\). Put \(F(v)=\operatorname{arsinh}(\sqrt v)^2\). The hyperboloid formula for the leaf gives leaf distance squared \(4F(bu)\) with \(b=\cosh^2 a\); base distance squared is \(4F(u)=r^2\). We will show the radial kernel
\[
 \Psi_b(r)=4(F(bu)-F(u))
\]
is conditionally negative definite (CND) on the actual \(\mathbb H^2\) for \(1\le b\le3/2\). Then a real Hilbert map \(\Phi\) exists with \(\|\Phi(x)-\Phi(y)\|^2=\Psi_b(d(x,y))\), e.g. by the standard pointed Gram construction from CND and \(\Psi_b(0)=0\). The map \(x\mapsto(x,\Phi(x))\) has precisely the leaf metric. The already admitted actual product \(\mathbb H^2\times\mathcal H\) gives its single compatible price by restriction. We do not attempt to retain any independently prescribed leaf price.

Write
\[
 A(v)=F'(v)=\frac{\operatorname{arsinh}\sqrt v}{\sqrt{v(1+v)}},
 \quad P(v)=v F'(v),
\]
with \(A(0)=1\) by continuity. Since \(F(bu)-F(u)=\int_1^b P(\beta u)\,d\beta/\beta\), it suffices to show \(r\mapsto P(\beta u)\) is CND for \(1\le\beta\le3/2\).

## 2. Three true positive definite ingredients

First, on the hyperbolic disk coordinate \(z,w\) one has
\[
 1+u=\cosh^2(d(z,w)/2)
     =\frac{|1-z\bar w|^2}{(1-|z|^2)(1-|w|^2)} .
\]
Therefore \((1+u)^{-t}\) is positive definite (PD) for every real \(t>0\). Indeed \((1-z\bar w)^{-t}\) is PD by its positive binomial power series; multiply by its conjugate (Schur product), then by the two positive diagonal factors. Second, \((1+v)^{-t}=(1+\beta u)^{-t}\) is PD for \(\beta\ge1\), because
\[
 (1+\beta u)^{-t}=\beta^{-t}\sum_{j\ge0}
   \frac{(t)_j}{j!}(1-\beta^{-1})^j(1+u)^{-t-j}.
\]
This series has nonnegative coefficients and converges uniformly on \(u\ge0\); the endpoint \(\beta=1\) is immediate.

Third, \(A(v)=d_v/\sinh d_v\) with \(d_v=2\operatorname{arsinh}\sqrt v\), which is the actual ambient H³ distance between the above equidistant leaf sites at \(\cosh^2 a'=\beta\). The function \(q/\sinh q\) is PD on \(\mathbb H^3\). Here is a direct proof, avoiding a second spectral reference. In hyperboloid coordinates \(x=(x_0,x')\), associate to x the real function \((x_0-x'\cdot\omega)^{-1}\) on the ordinary probability sphere \(S^2\). If \(X\) is future timelike,
\[
 \int_{S^2} (X_0-X'\cdot\omega)^{-2}\,d\sigma
       =(X_0^2-\|X'\|^2)^{-1}
\]
by a one-dimensional integral in the cosine coordinate (also valid at \(X'=0\)). Apply \(1/(ab)=\int_0^1[p a+(1-p)b]^{-2}dp\) to the inner product of two such functions. For \(d(x,y)=q\), the Lorentz squared norm of \(p x+(1-p)y\) is \(1+2p(1-p)(\cosh q-1)\) in the positive timelike convention. Thus their inner product is the integral of this norm's inverse. Substitute \(2p-1=z\) to integrate \(1/[\cosh^2(q/2)-z^2\sinh^2(q/2)]\) on \([0,1]\), getting \(q/\sinh q\). Equality at q=0 is the limit 1. Restriction to the \(\beta\)-offset sites makes \(A(\beta u)\) PD on the source H². This use of ordinary H³ is only a positive kernel proof, not a prior compatible price on H³.

## 3. A positive decomposition of the radial Laplacian

On H² the radial Laplacian in \(u=\sinh^2(r/2)\) is
\(\Delta=u(1+u)\partial_u^2+(1+2u)\partial_u\).
Put \(v=\beta u\). Direct differentiation gives
\[
 P'(v)=\frac{1+A}{2(1+v)},\qquad
 vA'(v)=\frac{1-(1+2v)A}{2(1+v)}.
\]
In particular
\[
 \big[v(1+v)P''+(1+2v)P'\big](v)
   =\frac12+\frac{1+A}{4(1+v)},\qquad
 vP''+P'=\frac{3+(1-2v)A}{4(1+v)^2}.
\]
Changing \(u\mapsto v=\beta u\) adds \((\beta-1)(vP''+P')\) to the first displayed operator. Thus
\[
 \Delta P(\beta u)=\frac12+
 \frac14\left[
 \frac1{1+v}+\frac{3(\beta-1)}{(1+v)^2}
 +(3-2\beta)\frac{A(v)}{1+v}
 +3(\beta-1)\frac{A(v)}{(1+v)^2}\right].
\tag{1}
\]
For \(1\le\beta\le3/2\) all coefficients are nonnegative, and every summand is PD by §2 and the Schur product closure. The formula extends regularly to \(r=0\); in particular its value there is \(\beta\). It is a continuous bounded radial PD function.

## 4. Integrating the radial Laplacian gives the required CND kernel

Use the classical spherical Bochner–Godement theorem for the real hyperbolic plane. A continuous radial PD function is a finite positive measure combination of normalized PD spherical functions \(\phi_\lambda(r)\) with \(\phi_\lambda(0)=1\) and \(\Delta\phi_\lambda=-\lambda\phi_\lambda\), \(\lambda\ge0\); the zero eigenfunction is 1. See Faraut's [Bochner–Godement Theorem II.1](https://webusers.imj-prg.fr/~jacques.faraut/Bitche.Notes.JF.2008.pdf#page=15) and Gangolli's primary [hyperbolic-plane spherical functions and radial eigenvalues](https://www.numdam.org/item/AIHPB_1967__3_2_121_0.pdf#page=63).

For a bounded radial function K define its regular zero-initial inverse
\[
 {\cal T}K(r)=\int_0^r\frac{1}{\sinh t}\int_0^t \sinh s\,K(s)\,ds\,dt.
\]
The solution is unique with regular radial derivative and value zero at 0 (integrate the radial divergence equation). For \(\lambda>0\), \({\cal T}\phi_\lambda=(1-\phi_\lambda)/\lambda\), a CND kernel. For \(\lambda=0\), \({\cal T}1=2\log\cosh(r/2)=\log(1+u)\) is CND as the pointwise limit of \([1-(1+u)^{-\eta}]/\eta\) as \(\eta\downarrow0\), using §2. Each spherical function is bounded in absolute value by one from PD and normalization, so Fubini applies on each finite interval \([0,r]\) in \({\cal T}\). There is no division-by-small-\(\lambda\) integrability issue: the radial integral gives \(|{\cal T}\phi_\lambda(r)|\le {\cal T}1(r)\) uniformly. Consequently \({\cal T}K\) is CND for any such radial PD K.

Apply this to \(K=\Delta P(\beta u)\) from (1); the regular solution with zero initial value is exactly \(P(\beta u)\). Finally the positive integral in §1 gives \(\Psi_b\) CND on the whole plane. This proves the advertised single compatible price on an entire non-Hilbert leaf for \(|a|\le\operatorname{arcosh}\sqrt{3/2}\). The cutoff here is a sufficient algebraic range, not a claimed geometric obstruction for larger offsets.

## 5. All finite offsets: a positive spherical representation of the omitted term

The bound \(\beta\le3/2\) came only from requiring the regrouped terms of (1) to be individually positive. In fact
\[
 {\cal L}(v)=vP''(v)+P'(v)=\frac{3+(1-2v)A(v)}{4(1+v)^2}
\]
is itself PD as a function of \(v=\sinh^2(r/2)\) on actual \(\mathbb H^3\). This removes every restriction on finite offsets in the result.

First take \(f(r)=\operatorname{sech}^2(r/2)\). The identities \(f'=-f\tanh(r/2)\), \(f''=f-\tfrac32 f^2\) and \(A(v)\sinh r=r\) give
\[
 {\cal L}\big(\sinh^2(r/2)\big)\sinh r
       =-\tfrac32 f'(r)-\tfrac r2 f''(r)=:g(r).
\]
The odd extension of g is smooth and Schwartz (all derivatives decay exponentially up to polynomial factors). Put \(C(\lambda)=\int_0^\infty f(r)\cos(\lambda r)\,dr\) and \(S(\lambda)=\int_0^\infty g(r)\sin(\lambda r)\,dr\). By parts, \(\int_0^\infty -f'\sin(\lambda r)\,dr=\lambda C(\lambda)\) and \(\int_0^\infty f''\cos(\lambda r)\,dr=-\lambda^2 C(\lambda)\). The endpoints vanish because \(f'(0)=0\), \(\sin0=0\), and the derivatives decay. Differentiating the latter integral in \(\lambda\) (dominated by \(r|f''(r)|\)) therefore gives
\[
 S(\lambda)=\frac12\lambda\big[C(\lambda)-\lambda C'(\lambda)\big],\qquad
 C(\lambda)=\frac{2\pi\lambda}{\sinh(\pi\lambda)}.
\]
For the transform apply [DLMF 4.40.E9](https://dlmf.nist.gov/4.40.E9) to the full even integral after analytic continuation in its strip of absolute convergence \(|\Re a|<1\), at \(a=i\lambda\); the transform on the positive half-line is half of that real even transform. In particular
\(C-\lambda C'=2\pi^2\lambda^2\cosh(\pi\lambda)/\sinh^2(\pi\lambda)>0\)
for \(\lambda>0\). Near zero S is \(O(\lambda)\), and at infinity it has exponential decay. The positive weight \(\lambda S(\lambda)\) is integrable on the entire half-line. Fourier sine inversion therefore gives
\[
 {\cal L}\big(\sinh^2(r/2)\big)
   =\frac2\pi\int_0^\infty \lambda S(\lambda)
         \frac{\sin(\lambda r)}{\lambda\sinh r}\,d\lambda.
\tag{2}
\]
At \(r=0\) the bracket is 1 by continuity; the integral there follows by dominated convergence using \(|\sin(\lambda r)|\le\lambda r\) and \(r/\sinh r\le1\). No principal value or unintegrated low-frequency singularity occurs.

For completeness each factor\(\ \sin(\lambda r)/(\lambda\sinh r)\) in (2) is PD on H³ by an actual boundary Gram formula. With \(x=(x_0,x')\) in the Lorentz hyperboloid, use the complex feature \((x_0-x'\cdot\omega)^{-1-i\lambda}\) in \(L^2(S^2,d\sigma)\), probability surface measure. An orthochronous Lorentz isometry has
\(g(1,\omega)=\ell(\omega)(1,\omega')\) with \(\ell>0\) and boundary Jacobian \(\ell^{-2}\). To check the latter, differentiate this equality on \(S^2\); the derivative of the scalar multiple is in the null line, orthogonal to the derivative of \(\omega'\), so the tangent norm is scaled by \(\ell^{-1}\). Also
\(-\langle gx,(1,\omega')\rangle_L=(x_0-x'\cdot\omega)/\ell(\omega)\).
The product of the two feature scalings is \(\ell^2\), which cancels the Jacobian. The Gram therefore only depends on the pair distance. At one point equal to the origin, integrate
\(\tfrac12\int_{-1}^1(\cosh r-t\sinh r)^{-1+i\lambda}dt\); the result is the required real \(\sin(\lambda r)/(\lambda\sinh r)\). Its \(\lambda=0\) limit is the earlier \(r/\sinh r\). A real positive-definite kernel follows even though the convenient features are complex. This proves PD of (2).

For any \(\beta\ge1\), the actual geometric equidistant leaf comparison \(r_v=2\operatorname{arsinh}\sqrt v\), \(v=\beta u\), transfers both \(A(v)\) and \({\cal L}(v)\) from H³ as PD kernels on the base H². The first formula of §3 now supplies the positive decomposition
\[
 \Delta_u P(\beta u)
   =\tfrac12+\tfrac14(1+A(v))(1+v)^{-1}
       +(\beta-1){\cal L}(v)
\]
for **every** \(\beta\ge1\), since \((1+v)^{-1}\) is PD on H² by §2. Reverse the radial operator by §4 exactly as before. The positive integral of the resulting CND kernels over \(1\le\beta\le b=\cosh^2 a\) is finite for every finite \(a\) and proves the same real Hilbert correction without an offset restriction. Thus every entire finite signed-offset equidistant leaf in H³ has one compatible price in genuine H²×Hilbert. No transfer to a different ambient dimension or to mixed sites across multiple leaves is implied.
