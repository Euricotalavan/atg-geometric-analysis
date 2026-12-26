# Every actual toroidal finite SU(2)-cyclic surgery over SU(2)-cyclic is integral and has inner depth one

## 1. Statement and the actual companion bound

Let \(K\) be a genuine positive-genus knot in a closed oriented SU(2)-cyclic integral homology sphere \(Y\). Assume its actual exterior is irreducible and toroidal. Let a genuine reduced nonzero preferred surgery \(p/q\), \(q>0\), have a recipient with finite fundamental group and only cyclic SU(2) images. Then \(q=1\). In every [actual marked finite cap descent](poincare-r03-every-genuine-finite-su-two-cyclic-surgery-has-a-marked-coprime-cap-descent-without-squarefree-numerator.md), every actual inner daughter is already terminal: an actual path cannot take a second inner step, with or without intervening outer steps. This is an integrality statement about a true surgery coefficient, not a recognition claim about an arbitrary \(Y\).

Here is the companion estimate used in the proof. At an actual torus split with genuine hyperbolic inner companion \(J\) of genus \(h\), let \(W\ge2\) denote the actual winding. True coprime descent and the [two actual solid-torus caps](poincare-r03-both-actual-compressible-pattern-caps-of-finite-su-two-cyclic-surgery-are-genuine-solid-tori.md) make the companion an actual knot in the same old \(Y\) and its real filling
\[
 r'=\frac{p}{Q},\qquad Q=qW^2\ge4,\qquad \gcd(|p|,Q)=1,
\]
a genuine oriented copy of the original recipient. In particular the old is still SU(2)-cyclic, and the actual inner filling is both finite and SU(2)-cyclic. Its actual adjoint cyclic covers have finite fundamental group, so the cyclically-finite rank-minimality criterion applies, not a general inference from finite group alone. Thus the [actual rank-one rational theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) gives the genuine fibre and \(|p|/Q\ge2h-1\); the actual old rank is one. The same facts are separately included in the marked cap-descent theorem.

Mirror the entire actual pair if needed so \(p>0\). The [finite-slope stable-degeneracy theorem over SU(2)-cyclic](poincare-r03-an-actual-hyperbolic-rank-minimal-fibre-over-su-two-cyclic-has-a-genus-bound-on-every-finite-surgery-slope.md) supplies the genuinely primitive slope \(\delta=a\mu_J+b\lambda_J\) with
\[
 1\le |b|<a\le 4h-2,\qquad |Qa-pb|\le1 .
\]
This theorem uses the genuine tight boundary-relative open book and absence of a taut foliation in the actual old rank-one SU(2)-cyclic sphere to obtain the nonzero twist bound; finite surgery obstructs persistence of its stable lamination. Its hypotheses do not require the old fundamental group to be finite. The above primitive slope comes from an actual boundary prong orbit and is in the true companion's preferred marking.

If \(b<0\), then \(Qa-pb\ge Q+1>1\), impossible. If \(b\ge3\), then
\[
 pb-Qa\ \ge\ Q\big(3(2h-1)-(4h-2)\big)=Q(2h-1)>1,
\]
also impossible. If \(b=2\), primitivity makes \(a\) odd; since \(4h-2\) is even, \(a\le4h-3\). Therefore \(2p-Qa\ge Q\big(2(2h-1)-(4h-3)\big)=Q>1\), again impossible. This leaves the exact primitive signed companion mark
\[
                           b=1,\qquad |Qa-p|\le1 .
\]
Equality is in fact \(|Qa-p|=1\) because \(Q\ge4\) and the actual slope is reduced. No assumption on the sign of the companion's boundary twist in a separately chosen convention was used.

## 2. Actual integrality and all-inner depth

If the original \(q\ge2\), the [actual bridge-braid descent theorem](poincare-r03-genuine-finite-su-two-cyclic-toroidal-cap-descent-has-inner-depth-at-most-two-and-nonintegral-surgery-is-a-single-cable.md) makes the original knot a genuine ordinary cable of a hyperbolic companion in its actual old ambient. In the true preferred marking, its physical cable space fills to the actual solid torus only at distance one from its regular fibre \(AW\mu+\lambda\), where \(A\) is the signed cabling parameter and \(\gcd(A,W)=1\). Thus for \(\epsilon=\pm1\),
\[
                              p=AWq+\epsilon .
\]
Apply the preceding estimate to this true hyperbolic companion. Substitution gives
\[
                |qW(Wa-A)-\epsilon|\le1 .
\]
The integer \(Wa-A\) is nonzero by genuine coprimality and \(W\ge2\), so \(qW\le2\). But \(q\ge2\) and \(W\ge2\) make \(qW\ge4\), a contradiction. This proves integrality without any prior finite-group classification or simply-connected recognition.

Now at any actual node of the genuine finite cap descent, each actual inner daughter has reduced denominator \(q_{\rm node}W^2\ge4\), genuine positive genus, irreducible exterior, SU(2)-cyclic old ambient, and finite SU(2)-cyclic recipient. If this inner daughter were toroidal, the integrality just proved applied to that actual daughter would contradict its reduced denominator. Thus every actual inner daughter is atoroidal, so the only possible sequence of nonterminal nodes is along successive genuine outer steps. In particular an actual path cannot have two inner steps. The result does not say that every outer daughter is terminal. ∎

## 3. An extra exact mark when an actual root is already a cable

The same companion calculation applies at \(q=1\) whenever the actual split is already supplied as an ordinary cable with hyperbolic companion. Then \(qW\le2\) forces \(W=2\). In the mirror with \(p>0\),
\[
            2a-A=\epsilon,\qquad A=2a-\epsilon,\qquad
            p=4a-\epsilon,\qquad r'=(4a-\epsilon)/4,\qquad
            \delta=a\mu_J+\lambda_J .
\]
Indeed \(k=2a-A\ne0\) and \(|2k-\epsilon|\le1\) leave exactly \(k=\epsilon\). This is a necessary mark only, not an assertion of occurrence, not a claim that an integral root must be an ordinary cable, and not a conclusion at any supplied one-bridge pattern whose torus-fibre identity is unavailable.