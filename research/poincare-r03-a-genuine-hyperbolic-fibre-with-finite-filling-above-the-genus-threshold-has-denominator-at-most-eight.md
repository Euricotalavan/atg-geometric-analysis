# A genuine hyperbolic fibre with finite filling above the genus threshold has denominator at most eight

## 1. Statement and genuine marked stable slope (R566)

Let \(Y\) be an arbitrary oriented integral homology sphere, and let \(J\subset Y\) be an actual fibre knot of genus \(g\ge2\), with genuine hyperbolic exterior and its real meridian–preferred longitude \((\mu,\lambda)\). Suppose an actual reduced nonzero filling \(p/q\), \(q>0\), has finite fundamental group, and that its true coefficient satisfies
\[
                                 |p|/q\ge2g-1.
\]
Then \(q\le8\). No hypothesis on the \(SU(2)\) character spaces, Floer homology, the actual old fundamental group, or geometric recognition of the actual recipient is needed. The same result holds at genus one if the actual normalized Alexander polynomial has top coefficient \(+1\). In particular the genuine genus condition is not an assumption on the geometry of either closed manifold.

Suppose \(q\ge2\), and mirror the real pair so \(p>0\). The single true page boundary represents the preferred longitude: it bounds the actual page in the homology-solid-torus exterior and is a primitive boundary curve. The actual punctured-surface return is pseudo-Anosov by hyperbolicity of its genuine surface bundle. Use the suspended stable lamination as in [Calegari–Dunfield, §10, physical p. 46](https://arxiv.org/pdf/math/0203192#page=46) and [Calegari, Definition 6.42 and Theorem 6.48, physical pp. 237–239](https://math.uchicago.edu/~dannyc/books/foliations/oupbook.pdf#page=237). The relevant marked slope is the actual suspended ideal-direction orbit enclosing the puncture; its actual oriented primitive slope is \(\delta=a\mu+b\lambda\). The true boundary prong Euler equation \((N-2)+\sum_i(N_i-2)=4g-4\) gives \(N\le4g-2\), since each genuine interior singularity has \(N_i\ge3\), and one takes \(N=2\) for a regular capped point. The actual meridional coefficient of the orbit is its positive projection degree on bundle time, so \(1\le a\le N\). This is precisely the local proof in [the marked stable-lamination theorem, §2](poincare-r03-a-genuine-hyperbolic-fibred-knot-with-finite-meridional-cap-has-a-genus-bound-on-all-nonintegral-finite-slopes.md) **before** its separate use of a finite old meridian. A genuine finite-group filling cannot preserve the essential stable lamination by [Gabai–Oertel](https://annals.math.princeton.edu/1989/130-1/p02), so lamination persistence at distance greater than one gives
\[
                        |qa-pb|\le1,\qquad 1\le a\le4g-2 .
\]
We do not assume any bound on \(b\) coming from an old cap, contact tightness, or absence of taut foliations there.

If \(b\le0\), then \(qa-pb\ge q>1\). If \(b\ge3\), then \(pb-qa\ge q(2g-1)>1\) using the supplied genus threshold. If \(b=2\), actual primitivity forces \(a\) odd and hence \(a\le4g-3\), giving \(2p-qa\ge q>1\). Thus \(b=1\). The true \(p/q\) is reduced with \(q\ge2\), so equality \(p=qa\) is impossible and the genuine vector relation is
\[
                            p\mu+q\lambda=q\delta+\eta\mu,
                               \qquad \eta\in\{-1,1\}.
\]

## 2. Actual cusp geometry and the uniform bound

On the actual maximal torus cusp of the hyperbolic exterior, write \(\mathcal A\) for Euclidean area. The genuine fibre is essential for [Agol's pleated-surface length bound, Theorem 5.1, physical p. 7](https://arxiv.org/pdf/math/9906183#page=7): inclusion injects on the fundamental group; a supposed proper arc homotopy into the cusp lifts to the true \(F\times\mathbb R\) time cover and projects to a homotopy into the true \(\partial F\); and a fibre element conjugate into the genuine cusp must have meridional coefficient zero by the integral time character. It is then conjugate to a longitude power already inside the fibre, because the remaining time part of the conjugator is a power of the actual meridian and commutes with the genuine longitude. These checks exclude accidental parabolics. Thus \(\ell(\lambda)\le6(2g-1)\). As the actual group after filling is finite, [Agol Theorem 6.2, physical p. 10](https://arxiv.org/pdf/math/9906183#page=10) implies \(\ell(p\mu+q\lambda)\le6\). The lengths are on the same actual cusp, taking limits of embedded submaximal horotori if needed. True reduction and the supplied threshold give \(p\ge q(2g-1)+1\), so by the actual triangle inequality \(\ell(\mu)\le6\). The [Cao–Meyerhoff area bound as stated in Agol Theorem 8.1, physical p. 17](https://arxiv.org/pdf/math/9906183#page=17) gives \(\mathcal A\ge3.35\) for this actual orientable one-cusped hyperbolic manifold.

By [Adams, *Waist size for cusps in hyperbolic 3-manifolds II*, Theorem 10, physical p. 9](https://arxiv.org/pdf/1703.01324#page=9), the only true cusps of waist at most \(\sqrt[4]{2}\) are those of the genuine figure-eight knot exterior, \(5_2\) knot exterior, and the indicated \((2,1)\) Whitehead-link surgery. The first two actual exteriors have normalized Alexander polynomials \(3-t-t^{-1}\) and \(2t-3+2t^{-1}\), respectively (the directly calculated [\(4_1\) table](https://katlas.org/wiki/4_1) and [\(5_2\) table](https://katlas.org/wiki/5_2)). Both have degree one, whereas the actual fibre makes the Alexander degree \(g\), by the \(F\times\mathbb R\) time cover. At genus one their leading coefficients \(-1,2\) exclude them under the stated additional hypothesis. The Whitehead link has genuine linking number zero, so \((2,1)\)-filling one cusp kills \(2\mu\) in its actual two-meridian homology, giving \(\mathbb Z\oplus C_2\), not the genuine \(H_1(X;\mathbb Z)=\mathbb Z\). Thus the true primitive \(\delta\) has length greater than \(\sqrt[4]{2}>19/16\).

Finally put \(u=\eta\mu\), \(v=p\mu+q\lambda\) as true Euclidean lattice vectors. Their lengths are at most six, \(v-u=q\delta\), and \(|\det(u,v)|=q\mathcal A\) in the actual full basis. If \(q\ge9\), let \(x=\|v-u\|>(19/16)q\). If this exceeds twelve there is already a contradiction; otherwise the parallelogram identity gives
\[
 q\mathcal A\le\tfrac12x\sqrt{144-x^2}.
\]
On \(x\in[\sqrt{72},12]\) the right-hand function decreases, as is seen by squaring and differentiating. Hence
\[
 \mathcal A\le \frac{19}{32}\sqrt{144-(19q/16)^2}
       \le \frac{19}{512}\sqrt{7623}<\frac{209}{64}<3.35,
\]
using \(\sqrt{7623}<88\). This contradiction proves the stated portable bound. The previous [true SU(2)-cyclic finite surgery theorem](poincare-r03-an-actual-hyperbolic-knot-over-su-two-cyclic-has-uniform-denominator-at-most-eight-for-finite-su-two-cyclic-surgery.md) is one source of the genus-threshold and leading-coefficient hypotheses, not a requirement of the geometric argument. ∎