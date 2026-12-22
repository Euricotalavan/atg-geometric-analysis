# Positive odd Hilbert kernel for two symmetric hyperbolic offset leaves

Let the two whole leaves of \(\mathbb H^3\) be at signed offsets \(\pm a\) around the same base plane \(\mathbb H^2\), let \(B=\cosh^2a\), \(u=\sinh^2(r/2)\) for base distance \(r\), and \(F(v)=\operatorname{arsinh}(\sqrt v)^2\). The actual within- and across-leaf squared distances are \(4F(Bu)\) and \(4F(Bu+B-1)\). The kernel
\[
 q_B(r)=F(Bu+B-1)-F(Bu)
\tag{1}
\]
is positive definite on \(\mathbb H^2\), in fact radial positive definite on \(\mathbb H^3\), for every finite \(B\ge1\). This establishes the odd part of the symmetric double-leaf Hilbert-correction criterion. The [companion even-kernel proof](R189-symmetric-double-leaf-even-kernel-and-full-pricing.md) now completes the jointly priced plane-base pair. Section 4 gives a separate Hilbert theorem for two complete symmetric hypercycles over a base geodesic.

## 1. Radial Cauchy kernels and the split at parameter 1

The case \(B=1\) is zero. For \(B>1\), use
\[
 F'(v)=\frac{\operatorname{arcosh}(1+2v)}{\sqrt{(1+2v)^2-1}}
    =\int_0^\infty \frac{dt}{1+2v+\cosh t}.
\]
The integral identity follows by \(x=\tanh(t/2)\) and elementary integration, continuing at \(v=0\). With \(L=2(B-1)\) and \(c=1+2h-B\) for \(h\in[0,B-1]\), (1) becomes
\[
 q_B(r)=\frac{1}{2B}\int_{-(B-1)}^{B-1}\int_0^\infty
 \frac{dt\,dc}{\cosh r+d(t,c)},\qquad d(t,c)=\frac{c+\cosh t}{B}.
\tag{2}
\]
All \(d\ge 2/B-1>-1\). Set \(t_0(c)=\operatorname{arcosh}(B-c)\). For \(t\ge t_0(c)\), substitute \(d=\cosh s\), giving
\[
 t=t_c(s)=\operatorname{arcosh}(B\cosh s-c),\qquad
 w_c(s)=\frac{dt_c}{ds}=\frac{B\sinh s}{\sqrt{(B\cosh s-c)^2-1}}.
\]
At an exceptional zero denominator at \(s=0,c=B-1\) use the limit on the half-line; its value at a single endpoint is immaterial. Write \(W(s)=\int_{-(B-1)}^{B-1} w_c(s)\,dc\). Since \(\int_0^\infty(\cosh r+\cosh s)^{-1}ds=r/\sinh r\), the far part of (2) is exactly an \(L\)-multiple of this positive kernel plus the signed remainder with density \(W(s)-L\), all divided by \(2B\). For fixed \(B\), \(W(s)-L\) is integrable: it is bounded near zero by the next inequality, and \(O_B(e^{-s})\) at infinity directly from \(w_c(s)\), uniformly in \(c\).

**Sign of the remainder.** Write \(A_\pm=\operatorname{arcosh}(B\cosh s\pm(B-1))\), \(m=(A_++A_-)/2\), \(h=(A_+-A_-)/2\). Then \(W(s)=2h B\sinh s\), \(\cosh m\cosh h=B\cosh s\), \(\sinh m\sinh h=B-1\), and \(m\ge h\ge0\). In particular \(\sinh^2h\le B-1\). Hence
\[
 (B\sinh s)^2-\sinh^2m=\sinh^2 h+(B-1)^2-(B^2-1)
   =\sinh^2h-2(B-1)\le0.
\]
Consequently \(0\le W(s)/L\le h/\sinh h\le1\), including the zero endpoint by continuity. This is a sign of the **averaged** far density; the individual \(w_c-1\) need not have that sign.

## 2. Positive spherical coefficient

For \(-1<d\le1\) let \(a_d=i\arccos d\); for \(d\ge1\) let \(a_d=\operatorname{arcosh}d\). For real \(r\) we have
\[
 \frac{\sinh r}{\cosh r+d}
 =\tfrac12\left[\tanh((r+a_d)/2)+\tanh((r-a_d)/2)\right].
\]
The derivative is the quarter-sum of the two shifted \(\operatorname{sech}^2\) kernels. Fourier inversion of that derivative gives the exact representation
\[
 \frac1{\cosh r+d}
  =2\int_0^\infty
      \frac{\lambda\cos(\lambda a_d)}{\sinh(\pi\lambda)}
      \frac{\sin(\lambda r)}{\lambda\sinh r}\,d\lambda .
\tag{3}
\]
Indeed the half-line cosine transform of the derivative is \(\pi\lambda\cos(\lambda a_d)/\sinh(\pi\lambda)\) by [DLMF 4.40.9](https://dlmf.nist.gov/4.40.E9), translating the integration line for complex \(a_d\) inside the strip without poles \(|\Im a_d|<\pi\). Integrate the inverse transform from 0 to \(r\), using that the odd hyperbolic ratio vanishes at 0; then divide by \(\sinh r\), continuously at zero. This avoids any transform of a nondiminishing primitive. The integrability is uniform over \(d\) in the bounded near region of (2), since there \(\arccos(d)\le\arccos(2/B-1)<\pi\), and uniform over \(d\ge1\) because \(|\cos(\lambda a_d)|\le1\). The spherical factors in (3) are PD by the direct H³ boundary Gram in [the single-leaf note](R189-equidistant-h2-leaf-positive-definite-laplacian-hilbert-correction.md), §5, bounded by one at all \(r\).

Apply (3) to the near part and to the integrable far remainder separately. Fubini is justified by the just-given uniform integrability, finite near measure, and \(W-L\in L^1\). Apart from the positive prefactor in (3), the resulting spherical density is
\[
 K(\lambda)=\int_{-(B-1)}^{B-1}\int_0^{t_0(c)}
     \cosh\big(\lambda\arccos d(t,c)\big)\,dt\,dc
   +\int_0^\infty (W(s)-L)\cos(\lambda s)\,ds.
\]
Since \(W-L\le0\), replacing the cosine by \(1\) decreases the second term; replacing cosh by \(1\) decreases the first. Their sum after replacement is \(L\log B>0\): integrate \(w_c(s)-1\) up to \(T\) as \(t_c(T)-T-t_0(c)\), use \(t_c(T)-T\to\log B\) uniformly in the compact \(c\)-interval, and cancel the near term \(t_0(c)\). Thus the density is positive. The separated \(r/\sinh r\) term is positive definite as the zero-frequency boundary Gram. All coefficients in the reconstructed kernel are therefore nonnegative, proving (1).

## 3. Exact remaining Hilbert gate

For two symmetric leaves registered over the same base geometry, the symmetric Hilbert correction would be
\[
 \Psi_{\mathrm{even}}(r)
 =2F(Bu)+2F(Bu+B-1)-r^2-2a^2 .
\]
If this kernel is CND, take an even Hilbert map with this squared-distance kernel and an odd Gram map with Gram \(q_B\) and norm squared \(q_B(0)=a^2\). Their orthogonal sum, with the odd feature multiplied by the sign of the leaf, realizes both correction tables exactly. The even CND condition is not a consequence of odd PD alone: subtracting the same-sign odd squared norm from the known single-leaf correction subtracts another CND kernel. In the registered recipe it is also necessary (symmetrize the Hilbert realization by doubling coordinates if needed, then use its even part). This is a precise unresolved gate in this note, not an obstruction to a different actual source.


## 4. Two complete symmetric hypercycles are jointly Hilbert, all offsets

This is a separate positive corollary with **one-dimensional base**: the entire pair of signed offsets \(\pm a\) around one complete geodesic in \(\mathbb H^2\), with all ambient distances, is a single real Hilbert metric. Consequently it has one genuine compatible price in the admitted Hilbert source. There is no smallness condition on finite \(a\). For \(a=0\) the identical copies merge and this is just a line.

For \(B>1\) write \(c_- =1-B,\ c_+=B-1\). Let \(G_c(r)=F(Bu+(c+B-1)/2)\) for \(r\) the absolute base arclength difference, extended evenly to the real line. Then the function
\[
 E(r)=2G_{c_-}(r)+2G_{c_+}(r)-r^2-2a^2
\]
is the even correction of §3. Its value at zero is zero. We prove \(E''\) is positive definite on the real line and hence \(E\) is CND there.

Using the derivative calculation of §1, with \(f_d(r)=\sinh r/(\cosh r+d)\) extended oddly, one has
\[
 G_c'(r)=\tfrac12\int_0^\infty f_{d(t,c)}(r)\,dt
 =\tfrac r2+
 \tfrac12\int_0^{t_0(c)} f_{d(t,c)}(r)\,dt+
 \tfrac12\int_0^\infty (w_c(s)-1)f_{\cosh s}(r)\,ds.
\]
The first equality uses \(d(Bu)/dr=B\sinh r/2\); the second subtracts the reference \(\int_0^\infty f_{\cosh s}(r)\,ds=r\). Thus \(E''\) is the sum of the two bounded near integrals of \(f_d'\) and the single signed tail integral of \(f_{\cosh s}'\) with \(D(s)=w_{c_-}(s)+w_{c_+}(s)-2\). Differentiation under these integrals is justified since \(D\in L^1\) as below and the derivatives of \(f_d\) are uniformly bounded for \(d\ge 2/B-1\) on compact \(r\)-intervals. The exact cosine transform of \(f_d'\) was computed in §2. Its positive common factor is \(\pi\lambda/\sinh(\pi\lambda)\), with multiplier \(\cosh(\lambda\arccos d)\) in the near integrals and \(\cos(\lambda s)\) in the tail. Consequently the total multiplier is at least
\[
 t_0(c_-)+t_0(c_+) -\int_0^\infty |D(s)|\,ds = 2a-\int_0^\infty |D(s)|\,ds.
\tag{4}
\]
The same nonnegative integrable common factors give absolute Fourier inversion, once the sign of (4) is proved; the near region has uniformly \(\arccos d<\pi\), and the far region is dominated by \(\|D\|_1\).

To bound the total variation exactly, put \(T(s)=t_{c_-}(s)+t_{c_+}(s)-2s\), so \(T'=D\), \(T(0)=2a\), \(T(\infty)=2\log B\). In \(x=\tanh(s/2)\in(0,1)\), \(p=B-1\), direct differentiation gives
\[
 D+2=\sqrt B\left[(1+p x^2)^{-1/2}+x(p+x^2)^{-1/2}\right].
\]
The derivative of this sum has the sign of \(1+p x^2-x^{2/3}(p+x^2)=(1-y^2)(1+y^2-py)\) for \(y=x^{2/3}\in(0,1)\). If \(p\le2\) it is nonnegative, so the sum is \(\le2\), its terminal value. For \(p>2\), the quadratic \(1+y^2-py\) crosses zero exactly once on \((0,1)\); hence the sum increases then decreases to \(2\), and \(D\) is either nonnegative everywhere or changes sign exactly once from negative to positive. In all cases \(T\) decreases then increases with either phase possibly empty, giving exact total variation
\[
 \int_0^\infty |D(s)|\,ds=2a+2\log B-2\inf_{s\ge0}T(s).
\]
The derivative expression or the endpoint expansion also directly gives integrability. Now \(t_{c_+}(s)\ge s\) since \(B\cosh s-B+1\ge\cosh s\), and \(t_{c_-}(s)\ge s+\log B\) since \(\cosh(s+\log B)\le B\cosh s\le B\cosh s+B-1\). Thus \(T\ge\log B\), and (4) is nonnegative as required.

The even nonnegative integrable cosine density for \(E''\) now proves CND of \(E\) on the real line. Integrate twice from the origin, using \(E'(0)=0\), to replace each \(\cos(\lambda r)\) by \((1-\cos(\lambda r))/\lambda^2\), with continuous value \(r^2/2\) at zero frequency. Each is CND on \(\mathbb R\), and the resulting integral is finite by this same bound \(r^2/2\). This is an ordinary positive Gram/Hilbert representation, not an assertion that \((1-\cos(\lambda r))/\lambda^2\) is CND on a hyperbolic plane. Combine this even Hilbert squared metric with the odd feature from (1) restricted to the base geodesic, and the unchanged linear arclength coordinate, exactly as in §3. This realizes every within- and across-hypercycle distance simultaneously in a single real Hilbert space.
