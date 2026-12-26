# Actual small fibre-meridian splices have a bounded denominator-one-or-two residual and 365 excluded labelled mirror orbits

**R603, finite exact diagnostic and scoped obstruction only.** Consider the supplied actual known torus-knot fibre-meridian splices with both unordered absolute parameter pairs in
\[
 \mathcal T=\{(s,t):2\le s<t\le12,\ \gcd(s,t)=1\},\qquad
 h=|cd\,uv-1|\le1200.
\]
Here \(c,d,u,v\) are the genuine signed torus knot parameters; the positive second parameter is arranged by simultaneous parameter sign reversal within each pair. Include all four product sign assignments, all ordered choices with the first absolute pair no later than the second in \(\mathcal T\), and every actual allowed meridian unit. Exchanging the labels of the two actual splice banks allows the displayed ordering; if the two absolute pairs coincide this convention may keep duplicates. Simultaneously mirroring both signed knot pairs is orientation reversal of the actual splice (the oriented meridian-fibre exchange is the same after transporting its oriented bases). Grouping these two signs together gives **labelled mirror-orbit rows**, without asserting that distinct such labels are inequivalent as unmarked manifolds.

Suppose a nonlocal knot in an actual hypothetical nonstandard simply connected irreducible source \(Q\) has one of these displayed splices as a genuine reduced preferred slope surgery. Then it must have a hyperbolic exterior and, after fully mirroring the surgery if necessary, a positive slope \(a/b=h/b\), \(b\in\{1,2\}\). Among the 483 labelled mirror-orbit rows, exactly 365 have no compatible arithmetic mark for *either* orientation at **any** possible denominator, and hence are excluded as actual recipients of such a nonlocal surgery. The remaining 118 labelled mirror-orbit rows have necessary formal Alexander registers; no occurrence, classification, or realizability of them is claimed.

## 1. Why the finite test is exhaustive for the stated scope

The supplied oriented two-torus-knot splice is cyclically finite and \(SU(2)\)-abelian by the exact [ordinary cyclic-cover theorem](poincare-r03-an-actual-two-torus-knot-fibre-meridian-splice-has-cyclic-homology-in-every-ordinary-cyclic-cover-and-is-automatically-cyclically-finite.md) and the original actual splice character theorem there cited. Under the genuine nonstandard-source guard, the [one compressed-companion-step theorem](poincare-r03-every-actual-toroidal-surgery-to-a-known-fibre-meridian-torus-splice-over-a-nonstandard-source-is-one-compressed-companion-step.md) including its independently replayed bounded \(4,8,9\) table excludes all toroidal old knot exteriors for these pairs. The actual fibre/rank and genus-one/two recognition, together with the periodic monodromy Seifert recognition, then leave a hyperbolic old exterior of genus at least three. The actual displayed splice contains its injected interface \(\mathbb Z^2\). Hence the actual cusp estimate and negatively curved filling metric of the [terminal denominator theorem](poincare-r03-an-actual-atoroidal-su-two-abelian-recipient-with-a-large-terminal-companion-denominator-admits-strictly-negative-curvature.md), whose metric statement applies to this supplied hyperbolic old exterior regardless of whether the recipient itself is atoroidal, contradict Preissmann if the reduced denominator is \(b\ge11\). Therefore \(1\le b\le10\). Since \(|a|=h\), positive orientation normalization gives \(a=h\); full mirroring reverses the sign of the surgery and both torus-knot products, and both possibilities are included. This is a genuine reduction of the surgery denominator range, not a numerical conjecture about large denominators.

For each included signed row \(L=cd,\ U=uv,\ h=|LU-1|\), use precisely the [genuine all-character integral register](poincare-r03-an-actual-fibre-meridian-torus-knot-splice-surgery-has-an-exact-all-character-integral-alexander-coefficient-register.md). Its actual meridian mark \(j\) is a unit modulo \(h\), \(\kappa=\mathrm{sign}(LU-1)\), and the linking form requires \(b j^2\equiv\kappa U\bmod h\). Its aligned folded Alexander vector is exactly
\[
 A_{\mathrm{fold}}=\kappa B+\frac{1-\kappa B(1)}h\, S_h
       \quad\bmod(t^h-1),\qquad
 B=S_{b^{-1}}S_jS_{Lj}\!\!\prod_{e=cj,dj,uLj,vLj}\!\!S_{e^{-1}}(t^e).
\]
The exponent subscripts and steps use their positive unit representatives. Every actual Alexander polynomial is one cyclic shift of this integer vector, before unfolding. Its actual breadth \(D=2g\) is even and at least six, monic positive endpoints, symmetric with respect to its middle, and nonzero coefficients alternate \(+1,-1,\ldots,+1\). The genuine rank ray supplies \(b(D-1)\le h\) for \(b\ge2\), thus \(D<h\); the genuine strict integral threshold supplies \(D\le h\) for \(b=1\). These include equality where allowed; no stronger strict rational threshold is used.

For the generic \(D<h\) case every coefficient is in \(\{-1,0,1\}\). On the cyclic nonzero list there must be exactly one equal-sign successive pair, the end/start \(+1,+1\), which uniquely supplies the necessary cut (even when there is just a single nonzero entry, its cyclic gap is \(h\)). If its gap is \(d\) the only possible unfolded breadth is \(h-d\). The replay checks the optimistic minimum breadth \(h-\max(\mathrm{all\ gaps})\) first for \(b>1\), then this exact cut, the bound and parity, alternation, reciprocal symmetry and \(D\ge6\). The \(D=h\) endpoint case can happen only for \(b=1\) and even \(h\), with exactly one entry \(+2\), from the two folded end coefficients. The replay permits the preliminary range of up to three in just this case; it tests the actual single collision, then unfolds to two \(+1\) endpoints and the remaining \(h-1\) cyclic entries, and checks all the same marked staircase requirements exactly. Thus none of the genuine integral or endpoint possibilities are lost by the pruning. Constant cyclic-centering is the exact augmentation-one shift; no numerical fitting, floating point products, or alternative signs are permitted.

## 2. Reproducible exact enumeration

The companion raw source is [bounded denominator-one-through-ten all-character replay](poincare-r03-actual-splice-denominator-one-through-ten-all-character-bounded-register-replay.js). It contains the complete loop over \(\mathcal T\), the four sign assignments, all \(1\le b\le10\) relatively prime to \(h\), and all \(1\le j<h\) satisfying the above unit and congruence conditions. Integer coefficient arithmetic, augmentation, centering, and the inequality occur in exact arbitrary-precision BigInt. All elementary index, parameter and Euclidean inverse operations are exact small integers (at most the order bound and products of its indices, far below \(2^{53}\)). Each convolution traverses all \(h\) cyclic slots in its actual unit stride, summing the specified geometric window; every step is checked by the integer augmentation. Execute the unmodified source with ordinary JavaScript, or via a JS runtime providing console.log; there are no dependencies.

There are 34 absolute parameter pairs, 966 signed parameter rows under the order bound, 8,830 denominator rows after the first coprimality test, and 9,618 genuine unit-mark arithmetic rows. Counts by denominator:

| \(b\) | tested | survive the necessary checks |
|---:|---:|---:|
| 1 | 1018 | 208 |
| 2 | 1032 | 90 |
| 3 | 950 | 0 |
| 4 | 960 | 0 |
| 5 | 890 | 0 |
| 6 | 976 | 0 |
| 7 | 918 | 0 |
| 8 | 1032 | 0 |
| 9 | 954 | 0 |
| 10 | 888 | 0 |
| total | 9618 | 298 |

Among all tests 4,662 failed the preliminary coefficient range; 4,574 failed the optimistic breadth; 78 failed the cyclic sign alternation; four failed the endpoint collision rule; two failed the centered coefficient range; 298 passed every displayed necessary check. No permitted folded \(+2\) endpoint case passed. There are 138 signed parameter rows with at least one pass and 828 with none. Grouping simultaneous sign reversals by the actual abs-pair indices and product sign gives 483 labelled mirror-orbit rows, of which 118 have at least one surviving mark and 365 have none in either orientation. For example even the smallest \((2,3),(2,3)\) labels have formal surviving marks: two negative products at \(h=35,b=1,j=8\), and products \(6,-6\) at \(h=37,b=2,j=15\). This explicitly records remaining formal possibilities, not counterexamples or geometric realizations.

Every actual source, recipient, core, boundary basis, genus condition, and applicable degree/filling theorem in this argument remains under the stated genuine hypotheses. The finite exclusion uses an exhaustive bounded enumeration only after the analytic/topological reductions establish the entire necessary denominator interval. It does not extend the parameter bounds, infer that every actual splice comes from a surgery, distinguish the remaining labels up to homeomorphism, or supply a general simply connected recognition theorem. \(\square\)
