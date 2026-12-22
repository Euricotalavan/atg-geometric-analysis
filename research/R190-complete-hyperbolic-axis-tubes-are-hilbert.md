# Complete tubes around a hyperbolic geodesic have Hilbert ambient metrics

**Theorem.** In curvature \(-1\) \(\mathbb H^d\), \(d\ge2\), fix a complete geodesic \(L\) and \(a\ge0\). The entire distance-\(a\) tube about \(L\), with its **ambient** pair distances (not intrinsic surface-path distances), is a real Hilbert metric. There is an isometric embedding with axial arclength projection as its first Euclidean coordinate. Hence in the admitted Hilbert source it has one jointly compatible price over each fixed field in scope. In \(\mathbb H^3\) and \(a>0\) this is an entire noncompact cylinder, all angular and longitudinal pairs together. The proof works for the transverse sphere in any dimension and is not a realization of the interior of the tube or the full hyperbolic space.

## 1. A positive convolution lemma on the longitudinal line

Use PD for positive definite and CND for conditionally negative definite; CND here means the quadratic sign on real total-zero coefficients, without demanding a zero diagonal for intermediate kernels. Fix \(p>k\ge0\) with \(k\) an integer. The even function
\[
 Q_{p,k}(z)=\int_0^\infty
       \frac{\cosh^k v}{(\cosh z+\cosh v)^p}\,dv
 \tag{1}
\]
is PD on \(\mathbb R\). Use half of the full-line integral, which is allowed for the **whole** even numerator in (1), then expand that numerator as a nonnegative linear combination of \(e^{\ell v}\) with \(|\ell|\le k\). Individual exponential terms are treated on the full line. For fixed \(z\), set \(u=(z+v)/2\), so \(z-u=(z-v)/2\), \(dv=2du\), and \(\cosh z+\cosh v=2\cosh u\cosh(z-u)\). For \(h_\ell(u)=e^{\ell u}\operatorname{sech}^p u\), the full-line term becomes
\[
 2^{1-p}\int_{\mathbb R} h_\ell(u)h_{-\ell}(z-u)\,du
   =2^{1-p}\int_{\mathbb R}h_\ell(u)h_\ell(u-z)\,du .
 \tag{2}
\]
Here \(h_\ell\in L^1\cap L^2\) because \(p>|\ell|\). This is an actual translation Gram. Equivalently its Fourier transform, with \(\widehat f(\lambda)=\int f(z)e^{-i\lambda z}dz\) in longitudinal arclength \(z\), is \(2^{1-p}|\widehat h_\ell(\lambda)|^2\); there is no additional frequency rescaling. This proves (1), also for noninteger \(p\).

For \(C\ge1\) and an integer \(m\ge1\), put
\[
 F_m(C,z)=\int_0^\infty(C\cosh z+\cosh v)^{-m}\,dv,\qquad
 \kappa=1-C^{-1}\in[0,1).
\]
The factorization
\(C\cosh z+\cosh v=C(\cosh z+\cosh v)(1-\kappa\cosh v/(\cosh z+\cosh v))\)
and the binomial series give
\[
 F_m(C,z)=C^{-m}\sum_{k\ge0}\frac{(m)_k}{k!}\kappa^k Q_{m+k,k}(z).
 \tag{3}
\]
All terms are nonnegative, and the original integral is finite. Thus the series is justified by monotone convergence and its pointwise limit is PD. Here \((m)_k=m(m+1)\cdots(m+k-1)\) with \((m)_0=1\).

## 2. The angular-independent logarithmic difference is CND

Define
\[
 E_C(z)=2\int_0^\infty
 \log\frac{C\cosh z+\cosh v}{\cosh z+\cosh v}\,dv .
\]
This integral is finite at every fixed \(z\), locally uniformly, by \(\log(1+x)\le x\) and exponential growth of \(\cosh v\). Combining \(\log C=-\log(1-\kappa)\) with the negative logarithm from the factorization above proves
\[
 E_C(z)=2\sum_{m\ge1}\frac{\kappa^m}{m} L_m(z),\qquad
 L_m(z)=\int_0^\infty\left[1-
             \left(\frac{\cosh v}{\cosh z+\cosh v}\right)^m\right]dv .
 \tag{4}
\]
In particular the terms under the sum are nonnegative and the interchange follows by monotone convergence; the apparently infinite constant integrals have never been separated.

For \(\epsilon>0\), \(J_{m,\epsilon}=Q_{m+\epsilon,m}\) is PD by (1), with the strict \(p>k\) required there. Thus \(J_{m,\epsilon}(0)-J_{m,\epsilon}(z)\) is CND. For \(0<\epsilon\le1\), the difference of its integrands is nonnegative and at most
\[
 (m+1)(\cosh z-1)\frac{\cosh^m v}{(1+\cosh v)^{m+1}}
 \le \frac{(m+1)(\cosh z-1)}{\cosh v},
\]
by the mean value theorem. Letting \(\epsilon\downarrow0\) therefore gives \(L_m(z)-L_m(0)\) by dominated convergence. Constants do not affect the zero-sum sign, so \(L_m\) is CND. Finite positive sums and the pointwise limit in (4) give that \(E_C\) is CND.

## 3. The actual tube and every angular mode

Write a tube point on the true Lorentz hyperboloid as
\[
 X(z,u)=(\cosh a\cosh z,\ \cosh a\sinh z,\ \sinh a\,u),
      \qquad u\in S^{d-2}.
\]
For two such marks let \(s=z-w\), \(q=u\cdot v\in[-1,1]\), \(B=\sinh^2 a\), \(C=1+B\). The actual squared distance is \((\operatorname{arcosh}(C\cosh s-Bq))^2\). As above,
\[
 (\operatorname{arcosh} x)^2
  =2\int_0^\infty\log\frac{x+\cosh t}{1+\cosh t}\,dt,\qquad x\ge1 .
\]
This follows by differentiating and using \(\int_0^\infty(x+\cosh t)^{-1}dt=\operatorname{arcosh}(x)/\sqrt{x^2-1}\), with the limit at \(x=1\), then integrating from 1. Subtract the same formula for \(s^2\). With (3), the exact residual is
\[
 \begin{split}
 K((z,u),(w,v))
 &= d_{\mathbb H^d}(X(z,u),X(w,v))^2-(z-w)^2\\
 &= E_C(s)-2\sum_{m\ge1}\frac{B^m}{m}\,q^m F_m(C,s).
 \end{split}
 \tag{5}
\]
Indeed \(B/(C\cosh s+\cosh t)\le B/(C+1)<1\). Absolute convergence before interchanging is bounded by a fixed multiple of \(B F_1(C,s)\) from this ratio; in fact \(F_1(C,s)\le F_1(C,0)\). Thus the full angular and longitudinal kernel is handled on one parameter set.

The kernel \(q^m=(u\cdot v)^m\) is PD, the tensor power Gram of the unit vectors. The product with \(F_m(C,z-w)\) is PD by the tensor-product Gram, so the negative of each such term is CND. For \(d=3\), this is exactly the simultaneous angular Fourier sign: \(\cos^m(\theta-\phi)\) has nonnegative coefficients in all its modes, including its zero coefficient, and each coefficient is multiplied by one PD longitudinal function. The zero angular part of (5) thus consists of \(E_C\), already CND by (4), plus a negative positive sum of PD kernels. There is no missing longitudinal zero frequency and no inference from only the \(m=1\) variation. Pointwise convergence proves CND of \(K\) on the full cylinder, or sphere tube in general.

Actual diagonal distances in (5) are zero, so \(K\) is a squared real Hilbert distance kernel by the centered Gram construction. Its single global feature map \(\Phi\) gives the isometry \(X(z,u)\mapsto(z,\Phi(z,u))\) into one real Hilbert product. All lengths are exact and at the original curvature scale. For \(a=0\) the circle fibers coalesce and the metric is just the original line; (5) gives \(K=0\) exactly. For \(a>0\) the feature space may be taken separable because the tube is separable and the residual is continuous. The admitted full Hilbert geometry, or its fixed-field cofinal closure from exact finite-dimensional Euclidean spans, gives one price on all marks simultaneously. No other independent prices are amalgamated.

## 4. Even one axis point cannot be added in a Hilbert target

This is a separate limit noted in independent review. For \(a>0\), fix any one complete longitudinal generator \(X(z,u)\) of the tube, and one point \(P\) on the original axis, translating stations so \(P\) is at \(z=0\). Put \(c=\log\cosh a>0\). The actual pure generator distance \(D(z)=d(X(z,u),X(0,u))\) and its axis-point distance \(R(z)=d(X(z,u),P)\) satisfy
\[
 D(z)=|z|+2c+O(e^{-|z|}),\qquad R(z)=|z|+c+O(e^{-|z|})
\]
from the same cosh laws. In a hypothetical Hilbert embedding translate the image of \(X(0,u)\) to zero and write \(v_z,v_{-z},p\) for the other three images. Then
\[
 \|v_z+v_{-z}\|^2=4D(z)^2-D(2z)^2=8c|z|+12c^2+o(1),
 \qquad
 \langle v_z+v_{-z},p\rangle
   =D(z)^2+\|p\|^2-R(z)^2=2c|z|+O(1).
\]
The resulting norm grows only as O(√|z|), whereas the second inner product grows linearly, contradicting Cauchy–Schwarz. Thus adding a single original axis point is not possible in **any** Hilbert model, even one not preserving the chosen projection. It does not rule out a different compatible spectral geometry for that joint set.