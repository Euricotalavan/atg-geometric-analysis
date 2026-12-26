# An actual hyperbolic knot over SU(2)-cyclic has uniform denominator at most eight for finite SU(2)-cyclic surgery

## 1. Actual rank and both genuine cusp lengths (R566)

Let \(Y\) be an actual oriented SU(2)-cyclic integral homology sphere, and \(J\subset Y\) a genuine positive-genus knot with actual hyperbolic exterior \(X\). If a true reduced preferred rational filling \(p/q\), \(q>0\), has finite fundamental group and only cyclic SU(2) images, then
\[
                                      q\le8 .
\]
The bound is independent of genus. It does not assume the old meridional cap is finite or nonhyperbolic, nor does it assume that a finite cyclic recipient has supplied lens geometry.

Only \(q\ge2\) requires proof; mirror the actual pair to take \(p>0\). The genuine finite rank and fibre argument and the [actual rank-one rational theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) supply the true once-bordered fibre \(F\) of genus \(g\), actual degree \(g\) normalized Alexander polynomial with top coefficient \(+1\), and \(p/q\ge2g-1\); since the slope is reduced,
\[
                                 p\ge q(2g-1)+1.
\]
Write \(C\) for a maximal horocusp of the true one-cusped interior of \(X\), and measure all lengths on its genuine flat boundary torus. The cusp may be tangent to itself at its maximal size; use a slightly smaller embedded horotorus and pass to the limit whenever necessary.

The actual fibre is essential in the sense needed in [Agol, *Bounds on exceptional Dehn filling*, Theorem 5.1, physical p. 7](https://arxiv.org/pdf/math/9906183#page=7). It is \(\pi_1\)-injective as a fibre, and no essential proper arc can map homotopically into the boundary rel its endpoints: lift any such homotopy to the genuine infinite time cover \(F\times\mathbb R\) and project to \(F\), where the lifted boundary projects into \(\partial F\). The genuine boundary curve maps to the nontrivial cusp slope \(\lambda\). There are no accidental parabolics: an element of the fibre group conjugate into the actual cusp has meridional coefficient zero because it maps trivially to the time character. Hence it is conjugate in \(X\) to a power of \(\lambda\); write the conjugator as an element of the fibre group followed by a power of the actual meridian. The latter commutes with the actual boundary longitude, so the conjugacy already occurs in the fibre group. Thus Agol's actual essential-surface theorem applies to the punctured fibre and gives \(\ell_C(\lambda)\le6|\chi(F)|=6(2g-1)\).

The genuine finite-group filling is not a hyperbolike filling in [Agol, Theorem 6.2, physical p. 10](https://arxiv.org/pdf/math/9906183#page=10), whose proof explicitly rules out finite fundamental group at length larger than six. Hence \(\ell_C(\beta)\le6\) for the real slope \(\beta=p\mu+q\lambda\). In the actual Euclidean vector torus the triangle inequality now gives
\[
 p\,\ell_C(\mu)\le\ell_C(\beta)+q\,\ell_C(\lambda)
       \le6\{1+q(2g-1)\}\le6p.
\]
Thus the genuine meridian also has length at most six, even if its true old filling need not be exceptional. The [Cao–Meyerhoff maximal-cusp area bound, Theorem 5.9, as stated and applied in Agol Theorem 8.1, physical p. 17](https://arxiv.org/pdf/math/9906183#page=17), applies to this actual orientable one-cusped hyperbolic manifold and gives \(\mathcal A=\operatorname{area}(\partial C)\ge3.35\).

## 2. Real stable marking, waist exclusion, and determinant bound

The [actual stable-degeneracy theorem over SU(2)-cyclic](poincare-r03-an-actual-hyperbolic-rank-minimal-fibre-over-su-two-cyclic-has-a-genus-bound-on-every-finite-surgery-slope.md) supplies a genuine primitive \(\delta=a\mu+b\lambda\), \(1\le |b|<a\le4g-2\), with \(|qa-pb|\le1\). As in the [genuine divisor-branched cover theorem, §1](poincare-r03-every-actual-divisor-branched-cover-of-a-hyperbolic-nonintegral-finite-su-two-cyclic-surgery-source-is-an-integral-homology-sphere.md), positivity gives \(b>0\), \(b\ge3\) violates \(pb-qa\ge q(2g-1)\), and \(b=2\) makes \(a\) odd so that \(2p-qa\ge q\). Thus \(b=1\), and the genuine vector relation is
\[
                             \beta=q\delta+\eta\mu,\qquad \eta=\pm1.
\]
Here the primitive stable slope is a true nonzero cusp lattice vector, not a fractional rotation parameter.

By [Adams, *Waist size for cusps in hyperbolic 3-manifolds II*, Theorem 10, physical pp. 9–10](https://arxiv.org/pdf/1703.01324#page=9), a genuine cusp of waist at most \(\sqrt[4]{2}\) occurs only in the figure-eight knot complement, the \(5_2\) knot complement, or the stated one-cusp manifold from \((2,1)\)-filling of the Whitehead link. None is this actual exterior. In the first two, the primitive-generator normalized Alexander polynomials are \(3-t-t^{-1}\) and \(2t-3+2t^{-1}\), respectively (the [actual directly computed \(4_1\) and \(5_2\) Knot Atlas tables](https://katlas.org/wiki/4_1) and [\(5_2\) table](https://katlas.org/wiki/5_2)); neither has top coefficient \(+1\). This calculation of the exterior invariant uses only its actual primitive integral abelianization and is unchanged by reversing that generator or orientation. In the Whitehead filling comparison the genuine link has linking number zero; killing the actual slope \(2\mu+\lambda\) on one cusp gives first homology \(\mathbb Z\oplus C_2\), not the real \(H_1(X;\mathbb Z)=\mathbb Z\). Therefore
\[
                       \ell_C(\delta)>\sqrt[4]{2}>\frac{19}{16},
\]
where the last inequality follows from \(19^4<2\cdot16^4\).

Set \(u=\eta\mu\), \(v=\beta\) as actual Euclidean vectors. Both lengths are at most six. Put \(x=\|v-u\|=q\ell_C(\delta)\). Their actual determinant is \(q\mathcal A\), since \((\mu,\lambda)\) is a genuine full basis. By the parallelogram identity and the determinant bound,
\[
 q\mathcal A
   =|\det(u,v)|
   =\tfrac12|\det(v-u,v+u)|
   \le\tfrac{x}{2}\sqrt{144-x^2}.
\]
If \(q\ge9\), then \(x>(19/16)q\ge171/16>\sqrt{72}\), while \(x\le12\). On \([\sqrt{72},12]\) the function \(x\sqrt{144-x^2}\) is decreasing, by differentiating its square. Consequently
\[
 \mathcal A
 \le \frac{19}{32}\sqrt{144-\left(\frac{19q}{16}\right)^2}
 \le \frac{19}{512}\sqrt{7623}
 <\frac{209}{64}<3.35,
\]
where \(\sqrt{7623}<88\). This contradicts the genuine maximal cusp area. Hence \(q\le8\), as asserted. This is a portable rank-plus-cusp bound, not the exceptional–exceptional distance theorem, since the actual meridional cap was never assumed exceptional. ∎