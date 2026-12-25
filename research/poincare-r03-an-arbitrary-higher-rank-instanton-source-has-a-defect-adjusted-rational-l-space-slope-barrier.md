# An arbitrary higher-rank instanton source has a defect-adjusted rational L-space slope barrier

Let \(Y\) be an actual oriented integral homology sphere, \(K\subset Y\) an actual knot of positive Seifert genus \(g\) with irreducible compact exterior, and \(r=\dim_{\mathbb C} I^\#(Y)=2k+1>1\). Fix either sign of surgery once and for all, reversing the whole actual orientation if necessary so the chosen sign is negative in the Li–Ye cone. Put
\[
 a=2g-1,\qquad S=\sum_{-g<s<g}\dim H(A_s)=a+2D,\qquad b=a-D/k .
\]
Here \(A_s\) are the actual bent complexes for that chosen orientation, and \(D\) is a nonnegative integer, not assumed zero. If the actual primitive nonzero rational surgery of magnitude \(u/v\), \(u,v>0\) and \(\gcd(u,v)=1\), is an instanton L-space, then
\[
 \boxed{\qquad \frac{k}{k+1}b\ \le\ \frac uv\ \le\ b.\qquad} \tag{1}
\]
In the actual rank-three case this is the defect-adjusted half-genus interval
\[
                 \frac{a-D}{2}\ \le\ \frac uv\ \le\ a-D.
\]
In particular \(D<ka\). The actual gap map has kernel dimension \((k+1)u-kvb\) and cokernel dimension \(kvb-ku\), using the empty gap at the critical slope. These formulas do not assume fibering, do not identify the complexes after reversing orientation, and are necessary conditions, not a converse.

## 1. Derivation from the genuine rational mapping cone

Use [Li–Ye II, Theorem 3.9 and Proposition 3.8, physical pp.24–25](https://arxiv.org/pdf/2209.11018#page=25) and the proved finite middle-block elimination in [the actual small-rational cone, §1](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md). The underlying grading lattice is \(s(n)=\lfloor n/v\rfloor\); each slot \(n\) of the actual source has the projected components to targets \(j=n\) and \(j=n+u\) via the actual two projections and the isomorphism supplied in the cited theorem. Each target has dimension \(r\), and every middle bent grade \(-g<s<g\) occurs exactly \(v\) times. By the [large-integral argument, §1](poincare-r03-a-general-large-integral-instanton-l-space-slope-forces-a-rank-one-source-or-the-critical-coefficient.md), using the parity of the common \(KHI\) chain dimension, all these bent homologies have positive odd dimension. Thus \(D=(S-a)/2\) is indeed a nonnegative integer. The Euler characteristic of \(I^\#(Y)\) is one, so \(r\) is positive odd.

For \(u\ge va\), the [genuine large-rational cone, §2](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md) gives
\[
                  \dim I^\#(Y_{-u/v}(K))=vS+r(u-va).
\]
Because the actual filled first homology has order \(u\), its L-space condition is exactly
\[
                 0=2vD+(r-1)(u-va).
\]
As \(r>1\), both terms are nonnegative and this forces \(u=va,D=0\); lowest terms then forces \(v=1\). Formula (1) holds at this critical endpoint, with kernel dimension \(u\) and zero cokernel.

For \(0<u<va\), the finite elimination theorem cited above is valid for arbitrary \(r\): the left principal pivots cover \(j\le v(1-g)-1+u\), and the right principal pivots cover \(j\ge vg\). Its ordered endpoint corrections eliminate their actual secondary projection even if \(u<v\). The remaining actual target gap has exactly \(W=va-u\) slots, and the middle source has dimension \(vS\). All corrections are invertible finite column operations on the genuine direct sums and leave the projections to gap slots unchanged. If \(R\) denotes the actual rank of this gap map, the cone dimension is
\[
                     vS+rW-2R .
\]
Equating to \(u\) gives the exact rank
\[
                       R=(k+1)(va-u)+vD. \tag{2}
\]
Consequently, using only the dimensions of the actual domain and codomain,
\[
 \begin{aligned}
 \dim\ker D^{\rm gap}&=vS-R=(k+1)u-kva+vD=(k+1)u-kvb,\\
 \dim\operatorname{coker}D^{\rm gap}&=rW-R=kva-ku-vD=kvb-ku.
 \end{aligned}
\]
Their nonnegativity is exactly (1); their sum is \(u\), as required. At the upper endpoint the gap map is onto, and at the lower endpoint it is injective. At an interior slope neither condition holds. In particular \(u/v>0\) and the upper bound force \(D<ka\). When \(D=0\) this specializes to the earlier critical rank-three barrier; for \(D>0\) it is the shifted interval, not the unshifted estimate \(a/2\) in rank three. The exact gap rank condition (2) must still be checked to establish an L-space filling.

## 2. Consequence for actual connected opposite-sign two-contact comparisons of rank three

Let \(Y\) now have rank three and a supplied actual strong genus-three level with an opposite-sign nonseparating two-contact pair whose compressed common seam \(S\) is connected and four-holed. Let \(K\) be its actual restoring knot, with genuine distance-one alternate slope \(\sigma\); suppose both actual alternate caps are instanton L-spaces and their first homology orders are the nonzero coprime integers \(n,m\). The actual alternate has integral coefficient of absolute value \(P=nm>0\), and the genuine rank product makes \(Y_\sigma(K)\) an instanton L-space. The injected seam and actual four-side torus argument ensure an irreducible boundary-injected knot exterior and positive \(g(K)\), as in [the genuine symmetric packing theorem, §§1–2](poincare-r03-the-actual-connected-two-contact-comparison-has-a-universal-symmetric-packing-bound-and-no-unit-charge-two-instanton-l-space-caps-over-rank-one.md).

Apply §1 with the actual sign chosen, denominator one, \(u=P\). Then
\[
      a\ge P,\qquad \max(0,a-2P)\ \le\ D\ \le\ a-P,\qquad a=2g(K)-1 .
\]
If \(a=P\), then \(D=0\) and the [critical geometric forcing theorem](poincare-r03-critical-genus-equality-in-an-actual-connected-mixed-two-chart-forces-a-geometric-product-bank.md) gives an actual marked product bank; no fibering assumption is needed for that geometric theorem. In the remaining branch \(a>P\), the actual gap has rank \(2(a-P)+D\), kernel dimension \(2P-a+D\), and cokernel dimension \(a-P-D\). Thus there is no assertion here that both L-space caps over rank three force the critical coefficient, the critical geometry, or fibering.

## 3. Defect constraint on a powered companion in the rank-three branch

Additionally, if one of the actual four feet of the comparison is a proper power of exponent \(h>1\), the [true one-powered-foot theorem](poincare-r03-one-powered-foot-in-an-actual-connected-mixed-two-chart-gives-a-marked-cable-and-forbids-zero-charge.md) gives a genuine companion knot \(J\) in the same \(Y\) whose exterior has the actual four-annulus geometry. The real surgery expression is
\[
             Y_\sigma(K)=L(h,k')\#Y_{\beta}(J),
         \qquad |\beta|=P'/h,\quad P'=P/h,\quad\gcd(P',h)=1 .
\]
Here the slope is measured in the actual preferred frame of \(J\); the true companion exterior is irreducible and boundary-injected. The genuine lens rank, actual filled homology order and rank product make \(Y_{\beta}(J)\) an instanton L-space. Thus in the companion's own oriented cone, writing \(a_J=2g(J)-1\) and \(D_J\) for its bent defect, §1 yields
\[
                 a_J-2P'/h\ \le\ D_J\ \le\ a_J-P'/h .
\]
The [genuine rational four-annulus packing bound, §§1–2](poincare-r03-the-actual-connected-four-annulus-chart-at-rational-distance-rules-out-powered-feet-over-two-instanton-l-space-caps.md) proves, independently of ambient rank, \(a_J>P'/3\), and if \(h=2\) it proves \(a_J\ge2P'/3\) because both companion cap orders are odd. In particular \(h\ge6\) forces \(D_J>0\), so such a powered rank-three companion cannot have all middle bent homologies one-dimensional. Also the actual cable norm identity proved in the critical geometric theorem is \(a=h a_J+(h-1)P'\). It yields the purely geometric strict lower bound \(a>(4/3-1/h)P\) when \(h\ge3\), and the stronger \(a\ge7P/6\) when \(h=2\). This companion register does not rule out an arbitrary positive defect or all powered feet in rank three. No recognition by Floer rank or fundamental group is made.
