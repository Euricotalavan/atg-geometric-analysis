# An actual infinite complex projective image forces positive first Betti or unbounded integral homology in regular covers

## 1. The genuine prime-field kernel cover dichotomy (R566)

Let \(M\) be an actual closed connected oriented integral homology sphere admitting an actual homomorphism
\[
                  \pi_1(M)\longrightarrow \operatorname{PSL}_2(\mathbb C)
\]
of infinite image. Then there is an unbounded set of primes \(p\ge7\) and actual connected regular kernel covers \(V_p\to M\) with full deck group \(\operatorname{PSL}_2(\mathbb F_p)\). Every such selected cover has
\[
 \dim_{\mathbb F_p}H_1(V_p;\mathbb F_p)\ge3,\qquad
 H^1(V_p;\mathbb F_p)^{\operatorname{PSL}_2(\mathbb F_p)}=0,\qquad
 H_1(V_p;\mathbb F_2)\ne0.
\]
In particular at least one such genuine finite cover has positive first Betti number, **or** there are genuine rational-homology-sphere covers of arbitrarily large degree with
\[
               |H_1(V_p;\mathbb Z)|\ \ge\ 2p^3
                \ >\ 4\deg(V_p\to M).
\]
More precisely the latter conclusion holds for every selected \(V_p\) that is itself a rational homology sphere, whether or not there are also positive-Betti covers. This is a dichotomy concerning actual finite covers, not an assertion of positive Betti or of a compact image in the original closed manifold from complex representation data alone.

By the [actual infinite complex projective image theorem](poincare-r03-an-actual-integral-homology-sphere-has-infinite-complex-projective-image-exactly-when-it-has-unbounded-prime-field-psl2-quotients.md), there are actual surjections onto \(\operatorname{PSL}_2(\mathbb F_p)\) at infinitely many distinct primes \(p>5\). Their kernels give genuine connected regular covers of the known \(M\); choose one for each of these primes. The [genuine prime-field deck module obstruction](poincare-r03-an-actual-prime-field-psl-two-deck-group-must-act-nontrivially-on-mod-prime-first-homology.md) gives rank at least three. The [actual full-deck IHS invariant computation](poincare-r03-an-actual-integral-homology-sphere-with-full-psl-two-deck-quotient-has-a-precise-defining-prime-invariant-module.md) gives zero invariant vectors because this actual full deck group is prime-field with \(p\ge7\), not one of the exceptional orders \(4,9\). The [genuine simultaneous-prime obstruction](poincare-r03-every-actual-psl-two-finite-field-deck-subgroup-forces-mod-two-first-homology-of-its-cover.md) gives the actual mod-two homology assertion.

If the actual \(V_p\) has \(b_1=0\), its integral first homology is finite (it is a closed three-manifold), so the nonzero mod-two quotient forces even order. The mod-\(p\) rank at least three forces \(p^3\) to divide the order by the finite abelian group decomposition. As \(p\) is odd the combined divisor is \(2p^3\). The actual degree is \(|\operatorname{PSL}_2(\mathbb F_p)|=p(p^2-1)/2\); this follows from choosing the nonzero first column of an actual special-linear matrix and its determinant-one second column, then dividing its order by two for the centre. Therefore \(2p^3>4\deg(V_p\to M)\). If no selected cover has positive first Betti, this estimate applies to all the infinitely many chosen covers and gives the asserted unbounded-degree and unbounded-homology conclusion. In general these same estimates apply to each chosen cover with \(b_1=0\).

This applies equally to the special case of a dense compact representation, or of any unbounded prime-field projective quotient supply, by the same equivalence theorem. It makes no claim that one of these actual covers is simply connected, that their finite homology order alone determines their fundamental group, or that these quotient families exhaust an arbitrary original group. ∎