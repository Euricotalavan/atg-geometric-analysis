# The conditional arithmetic normalized tower has a degree-dependent lower bound on its actual cone-core length

**R619 — exact arithmetic norm bound using the genuine half-longitude integrality.** Retain the actual normalized determinant-three hyperbolic dihedral tower of a hypothetical nonstandard irreducible simply connected source \(Q\). Assume its actual closed hyperbolic manifold layers are arithmetic. Write \(k,A\) for the actual common invariant trace field and quaternion algebra, \(r_1\) for the number of real embeddings of \(k\), and \(\ell>0\) for the actual lower cone-knot length, equal to its genuine once-longitudinal regular elevation lengths. Let \(\ell+i\theta\), with \(\theta\) taken modulo \(2\pi\), be the genuine complex length of the actual longitude holonomy. Then
\[
  \sinh^2(\ell/2)>2^{\,r_1/2}-\tfrac12,\qquad
  \ell>2\,\operatorname{arsinh}\!\sqrt{\,2^{\,r_1/2}-\tfrac12\,}.
\]
In particular \(r_1\) is even and at least two by the previous normalized arithmetic theorem, and the actual cone-core length satisfies
\[
                 \ell>2\,\operatorname{arsinh}\sqrt{3/2}
                       \ \simeq\ 2.06343707.
\]
If the geometric preferred-longitude trace is real, so \(\theta=0\bmod2\pi\), the genuine sharper formula is
\[
           \ell>2\,\operatorname{arsinh}
                 \sqrt{\frac{\sqrt{1+4\cdot2^{r_1}}-1}{2}} .
\]
At \(r_1=2\) this is approximately \(2.09471255\). These bounds apply to this actual marked branch-core element, not arbitrary geodesics in all arithmetic hyperbolic 3-manifolds. No arithmeticity is inferred for an arbitrary normalized row, no assertion about an actual volume-minimum or an outside quantity is made, and no general source recognition follows.

## Proof

Let \(t\in k\) be the actual determinant-one trace of the genuine preferred longitude in the regular-layer group \(K\). The exact R619 [half-longitude integrality theorem](poincare-r03-every-actual-bounded-finite-place-forces-integral-half-longitude-trace-in-the-normalized-perfect-tower.md) gives the algebraic integer
\[
                                      x=t/2\in\mathcal O_k
\]
in this conditional arithmetic row. That theorem uses the actual simply connected underlying source via its genuine meridional normal generation, so this integrality is genuinely stronger than the usual integral trace criterion. The actual longitude is loxodromic with nonzero translation length; hence \(x\ne0\) and \(x^2\ne1\). Indeed zero trace would give eigenvalues \(i,-i\) of unit modulus, and trace \(\pm2\) would give repeated eigenvalue \(\pm1\), neither loxodromic.

The earlier [normalized arithmetic theorem](poincare-r03-the-actual-determinant-three-hyperbolic-regular-closure-has-no-finite-ramification-in-its-invariant-quaternion-algebra.md) proves that \(k\) has exactly one complex place, and \(A\) is ramified at all its \(r_1\) real places with \(r_1\) even and at least two. At every real embedding \(\sigma\), [the actual longitude squareclass theorem](poincare-r03-the-actual-longitude-trace-determines-the-meridional-norm-squareclass-and-both-knot-exterior-surface-slopes-in-the-normalized-hyperbolic-tower.md) gives \(4-\sigma(t)^2>0\): its identity \(4-t^2=d u^2\) has a positive Hamilton quaternion norm \(\sigma(d)>0\), and \(u\ne0\). Thus
\[
                                 0<|\sigma(x)|<1 .
\]
The strict lower bound uses injectivity of \(\sigma\) and \(x\ne0\).

Consider the nonzero actual algebraic integer
\[
                             f=x^2(1-x^2)\in\mathcal O_k.
\]
It has at each real embedding \(0<\sigma(f)\le1/4\), since \(y(1-y)\le1/4\) for \(0<y<1\), with equality just at \(y=1/2\). Equality cannot hold at even one embedding: \(\sigma(x)^2=1/2\) would by injectivity imply \(x^2=1/2\) in \(k\), contradicting that \(x^2\) is an algebraic integer. Hence **every** such real factor is strictly less than \(1/4\). Let \(\iota\) denote the actual geometric complex embedding of \(k\), and \(\bar\iota\) its conjugate. The norm of this nonzero algebraic integer is a nonzero rational integer, so using these exactly two nonreal embeddings gives
\[
 \begin{aligned}
  1
    &\le |N_{k/\mathbb Q}(f)|\\
    &=|\iota(f)|^2\prod_{\sigma\text{ real}}|\sigma(f)|
      < |\iota(f)|^2\,4^{-r_1}.
 \end{aligned}
\]
Consequently \(|\iota(f)|>2^{r_1}\). This is a genuine integer norm estimate; it uses neither a conjectural Salem-number gap nor the sign of a chosen square root in the quaternion algebra.

By the exact geometric longitude marking, its determinant-one eigenvalue of modulus greater than one is \(\pm\exp((\ell+i\theta)/2)\) for the actual rotation angle \(\theta\) modulo \(2\pi\), and the other eigenvalue is reciprocal. Thus \(\iota(x)=\pm\cosh((\ell+i\theta)/2)\); its absolute values in the following identities are independent of that sign choice. Put
\[
                          s=\sinh^2(\ell/2),\qquad a=\sin^2(\theta/2)\in[0,1].
\]
The elementary complex hyperbolic-function formulas give exactly
\[
 |\iota(x)|^2=s+1-a,\qquad
 |1-\iota(x)^2|=|\sinh((\ell+i\theta)/2)|^2=s+a.
\]
In particular the actual norm factor is
\[
          |\iota(f)|=(s+1-a)(s+a)\le(s+\tfrac12)^2,
\]
where the inequality is just the product bound for two nonnegative numbers of sum \(2s+1\). Combining it with the strict integer norm estimate proves \((s+1/2)^2>2^{r_1}\), hence \(s>2^{r_1/2}-1/2\) and the claimed first length bound since the inverse hyperbolic sine is increasing on nonnegative arguments. The least allowed \(r_1=2\) gives \(s>3/2\), which yields the displayed absolute numerical consequence in the arithmetic row.

If the geometric trace is real, the imaginary part of \(\cosh((\ell+i\theta)/2)\) is \(\sinh(\ell/2)\sin(\theta/2)=0\). As \(\ell>0\), necessarily \(a=0\) (so the actual rotation angle is zero modulo \(2\pi\)). In this case the exact norm factor above is \(s(s+1)\), not merely bounded by an arithmetic mean. Thus \(s(s+1)>2^{r_1}\), or \(s>(\sqrt{1+4\cdot2^{r_1}}-1)/2\), giving the claimed sharper real-trace inequality. This applies in particular to the true conditional Salem-number row of the R618 arithmetic Mahler theorem. Both estimates concern the genuine once-longitudinal cone-core length in the actual arithmetic normalized tower. \(\square\)
