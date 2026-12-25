# Actual degree-four knot fillings have only three root-degenerate SU(2)-cyclic registers

Supply an actual positive-genus knot \(K\) in an oriented SU(2)-cyclic integral homology sphere, with genuine irreducible boundary-injected exterior and preferred marking. Suppose its actual symmetric normalized Alexander polynomial has Laurent degree exactly four. At a nonzero reduced slope \(n/q\), \(q>0\), call it root-degenerate if an \(N\)-th root of unity is a zero of the true polynomial, for \(N=|n|/\gcd(|n|,2)\), the genuine maximal adjoint cyclic order.

If the actual filling is SU(2)-cyclic and root-degenerate, necessarily
\[
\begin{array}{c|c}
 t^4\Delta_K(t)&\text{necessary numerator divisibility}\\\hline
 \Phi_{15}(t)&15\mid n\\
 \Phi_{20}(t)&40\mid n\\
 \Phi_{30}(t)&60\mid n .
\end{array}
\]
If a nonzero actual cyclic filling is root-regular instead, then the actual knot is fibred of genus four, \(|n/q|\ge7\), and its positive Alexander support is one of
\[
             (4,3),\quad(4,3,1),\quad(4,3,2),\quad(4,3,2,1)
\]
with the genuine normalized alternating signs. Thus the only possible nonzero cyclic slopes of a genuine nonfibred degree-four exterior, or of the exact \(\Phi_{20}\) and \(\Phi_{30}\) rows regardless of separate fibredness, are in the indicated root-degenerate rows. There is no assertion that any of those marked exceptional slopes is cyclic, and no preferred-zero conclusion is drawn here.

## 1. Exhaustion at the actual adjoint order

A root of unity in the genuine uncentered polynomial of degree eight has order \(m\) with \(\varphi(m)\le8\). The possible \(m>1\) are
\[
     2,3,4,5,6,7,8,9,10,12,14,15,16,18,20,24,30 .
\]
Indeed the prime factors can only be \(2,3,5,7\); the allowed prime powers are \(2,4,8,16,3,9,5,7\). Among odd products of distinct primes only \(3\cdot5\) has totient at most eight. Multiplying these odd possibilities by powers of two while imposing the bound gives exactly the displayed list. \(m=1\), and every prime-power \(m>1\), are excluded by the actual normalization \(\Delta(1)=1\), using \(\Phi_{\ell^a}(1)=\ell\). The remaining possibilities are \(6,10,12,14,15,18,20,24,30\).

A genuine sampled root of order \(m\in\{6,10,14,18\}\) makes the actual determinant nonunit, because \(\Phi_m(-1)=3,5,7,3\), respectively. All four \(m\) are even, so \(m\mid N\) makes \(n\) even and then \(4\mid n\). The [actual binary-dihedral slope theorem](poincare-r03-an-actual-integral-homology-sphere-knot-with-nonunit-determinant-has-a-binary-dihedral-representation-at-every-four-divisible-numerator.md) gives a genuine irreducible SU(2) representation on that fill.

For \(m=12,24\), the true factor reduces modulo two to \(Q_0^2,Q_0^4\) respectively, where \(Q_0(t)=t^2+t+1\): \(\Phi_{12}=t^4-t^2+1\) and \(\Phi_{24}=t^8-t^4+1\). Both \(m\) are divisible by three, so \(m\mid N\) gives actual \(3\mid n\). The [actual repeated mod-two tetrahedral theorem without a leading-coefficient guard](poincare-r03-an-actual-repeated-mod-two-tetrahedral-alexander-factor-forces-binary-tetrahedral-filling-images-without-a-leading-coefficient-guard.md) gives a genuine longitude-killing SU(2) lift with actual meridian of order three, and hence a nonabelian representation of this fill. The actual polynomial reduction is performed in the genuine Laurent module marking; no parity assumption on the leading coefficient of a supplied higher-genus Seifert matrix is needed.

Only \(m=15,20,30\) remain. Each \(\Phi_m\) has full degree eight, so divisibility and normalization force equality \(t^4\Delta=\Phi_m\) rather than a hidden extra factor. In these cases \(m\mid N\) is respectively \(15\mid n,\ 40\mid n,\ 60\mid n\): dividing by two cannot change divisibility by odd \(15\), whereas in the even-order cases \(n\) is necessarily even and \(N=|n|/2\). The displayed three possibilities follow.

## 2. The actual root-regular branch

In the root-regular case a cyclic fill satisfies the genuine adjoint cyclic finiteness criterion used in [the actual degree-at-most-three proof, §2](poincare-r03-an-actual-knot-of-alexander-degree-at-most-three-can-have-a-nonzero-cyclic-filling-only-if-fibred.md#2-root-regular-rank-and-the-actual-fibre). That actual meridional-cover and filling computation uses root nonvanishing and the primitive true attaching slope, not the earlier degree bound. Thus the supposition yields an actual rational instanton L-space surgery in the genuine rank-one source. The [actual rank-one rational L-space theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) gives actual fibredness, actual genus equal to degree four, the slope bound, and alternating genuine unit coefficients with one-dimensional nonzero \(KHI\) grades. [Baldwin–Sivek, Theorem 1.7](https://arxiv.org/pdf/1801.07634#page=3) requires the next-to-top grading of this genuine fibre to be nonzero (the excluded connected sum has positive \(b_1\), unlike the actual source). Hence the leading two terms of the actual normalized polynomial are \(t^4-t^3\). The only remaining positive support choices are whether to include each of \(1,2\), giving the four actual support possibilities in the statement.

In particular \(\Phi_{20}=t^8-t^6+t^4-t^2+1\) has a missing next-to-top coefficient, and \(\Phi_{30}\) begins \(t^8+t^7\), since \(\Phi_{30}(t)=\Phi_{15}(-t)\) and \(\Phi_{15}(t)\) begins \(t^8-t^7\). Thus neither exact row can be root-regular and cyclic. These exclusions are all for the actually supplied exterior and actual marked slope. The three listed root-degenerate rows have not been shown to occur or to be cyclic.
