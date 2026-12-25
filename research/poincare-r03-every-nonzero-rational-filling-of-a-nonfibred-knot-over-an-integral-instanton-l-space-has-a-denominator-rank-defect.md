# Every nonzero rational filling of a nonfibred knot over an integral instanton L-space has a denominator rank defect

Let \(Y\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C} I^\#(Y)=1\), and let \(K\subset Y\) be an actual knot of positive Seifert genus \(g\) with irreducible compact exterior. Assume its genuine exterior is not fibred. For every actual finite nonzero primitive rational preferred surgery coefficient \(p/q\), with \(q>0\), \(\gcd(|p|,q)=1\), one has
\[
                  \dim_{\mathbb C} I^\#(Y_{p/q}(K))
                              \ \ge\ |p|+2q .
\]
This is a lower bound in **both actual surgery signs**, not just the absence of an instanton L-space filling. It uses the exact arbitrary-ambient rational cone and the integral L-space fibering implication. In particular every actual reciprocal filling of denominator at least two has framed rank at least five; since these are integral homology spheres, their original groups are infinite by the [finite integral homology-sphere rank bound of three](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md). If an actual \(+1\) or \(-1\) filling has finite fundamental group, its framed rank is exactly three and its signed cone has exactly one middle bent homology of dimension three, every other middle bent homology of dimension one, and no unanchored gap component.

## 1. The two actual signed rank defects

Use first the orientation in which the indicated surgery coefficient is \(-u/v\), \(u=|p|>0,v=q>0\). Let \(a=2g-1\) and \(S=\sum_{-g<s<g}\dim H(A_s)\) be the actual middle bent-homology sum in the corresponding Li–Ye orientation. The [exact arbitrary-ambient small-rational cone, §§1–2](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md) and its large-rational continuation give, without any L-space filling premise,
\[
               \dim I^\#(Y_{-u/v}(K))
                     =u+v(S-a)+2c_{u,v},
\]
where \(c_{u,v}\) is the nonnegative integer number of unanchored components of the actual rank-one gap graph if \(u<va\), and is zero if \(u\ge va\). This is the exact formula with its centred lattice of \(v\) genuine slots per grade, including even denominators; no replacement of the actual rational projections is made.

Every one of those \(a\) middle bent-homology dimensions is a positive odd integer: the underlying common chain-space parity is that of the framed ambient rank one, and taking homology subtracts an even dimension. Thus \(S\ge a\) and \(S-a\) is even. If \(S=a\), the real critical integer surgery \(-a\) has framed rank \(a\) by the [direct large constant-threshold formula](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md). Its first integral homology has order \(a\), so it is an instanton L-space. The [actual arbitrary integral instanton L-space surgery theorem](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md) then makes the genuine original knot exterior fibred, contrary to hypothesis. Hence \(S-a\ge2\). This argument applies separately in either orientation; reversing the actual ambient orientation preserves the rank and irreducibility, genus and nonfibering, and changes the sign of the same actual preferred coefficient. We do not assume the two signed sums \(S\) equal. The displayed exact rational formula gives \(u+2v\) as asserted for either sign.

For \(p=\pm1\) these are actual integral homology spheres, with \(H_1=0\) from the peripheral homology. The finite original group rank bound therefore rules out finiteness for \(v\ge2\), since \(1+2v\ge5>3\). If \(u=v=1\) and the group is finite, the lower and upper bounds give rank exactly three. The exact signed formula then forces \(S-a=2\) and \(c_{1,1}=0\); the positive odd middle dimensions force exactly the single stated dimension-three term. In genus one this is simply the actual sole middle term \(H(A_0)\) of dimension three. No finite-group assertion about the remaining \(\pm1\) fillings is deduced.

## 2. Consequence for a genuine balanced-partner comparison

Now supply the actual balanced-partner exterior from the [marked all-return half-stem handle-addition theorem](poincare-r03-the-actual-all-return-half-stem-gives-a-preferred-seifert-surface-and-a-marked-opposite-handle-addition.md), or another genuine marked balanced comparison with the same proved product, handle transfer and actual closed boundary injection on its cut \(M=B[a]\). The [actual irreducible and nonfibred balanced exterior theorem, §1](poincare-r03-the-actual-balanced-partner-exterior-is-irreducible-and-over-rank-one-has-no-nonzero-instanton-l-space-filling.md) verifies positive genus, irreducibility and nonfibering for precisely these supplied marks. Assume also the actual original \(Y\) has framed rank one, as in particular holds for a simply connected original or a genuine SU(2)-cyclic integral homology-sphere original by the rank-one consequence of the [arbitrary integral ambient theorem, §3](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md).

In this actual comparison all finite-slope primitive fillings other than the coefficients \(+1,-1\) have infinite fundamental group:

* if \(|p|\ge2\), the [actual injected closed-surface persistence theorem](poincare-r03-a-balanced-partner-exterior-keeps-its-actual-closed-surface-at-every-filling-numerator-of-absolute-value-at-least-two.md) gives a genuine injected separating positive-genus closed surface on exactly these marked fillings, without any rank hypothesis;
* if \(|p|=1, q\ge2\), the quantitative rank bound of §1 excludes a finite integral homology-sphere group;
* the preferred-zero filling has its genuine \(H_1\cong\mathbb Z\) and hence infinite group.

Thus the only possible finite fillings of this actual exterior are the original meridional restoration and the two marked integer coefficients \(+1\) and \(-1\). At such a finite nonmeridional coefficient the above exact rank-three single-defect condition is necessary. This does not identify these exceptional fillings or assert they occur. It neither recognizes the original closed manifold nor assumes arbitrary minima supply the marked balanced comparison.
