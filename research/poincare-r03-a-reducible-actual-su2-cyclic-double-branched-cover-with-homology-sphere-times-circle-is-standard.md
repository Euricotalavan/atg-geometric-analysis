# A reducible actual SU(2)-cyclic double branched cover with the homology of a sphere times circle is standard

Suppose a closed connected orientable \(M\) is supplied as a genuine connected double cover of the independently known \(S^3\), branched over a nonempty tame link. Assume an actual sphere not bounding a ball exists in \(M\), \(H_1(M;\mathbb Z)=\mathbb Z\), and every representation \(\pi_1(M)\to SU(2)\) has cyclic image. Then the genuine branch link is the two-component unlink and the actual \(M\) is standard \(S^2\times S^1\). In particular a genuine supplied \(Y\#(S^2\times S^1)\), where \(Y\) is an \(SU(2)\)-cyclic integral homology sphere, can have this branched description only if \(Y\) is standard \(S^3\).

## 1. Reuse the actual equivariant sphere, not an infinite-cyclic group inference

The supplied nonball sphere allows the direct use of [Dunwoody's actual equivariant sphere argument](poincare-r03-an-actual-double-branched-cover-of-the-known-sphere-with-infinite-cyclic-group-is-the-sphere-times-circle.md#1-a-genuine-equivariant-sphere-and-its-quotient) with no group hypothesis. Apply it to the genuine deck involution of this very cover (in an invariant triangulation). If the original equivariant sphere has its normal sides exchanged, take the two boundaries of its equivariant collar. As in that argument the resulting actual quotient sphere in the known \(S^3\) either misses the branch or meets it transversely twice, and all of its actual component lifts are spheres not bounding balls. This uses only the supplied actual branch model and the chosen sphere system.

## 2. Cap the true quotient dependencies in each case

If the downstairs sphere meets the branch twice, the two actual known-sphere cut balls cap by true single-string balls. Their two actual connected branched caps \(M_1,M_2\) give a real separating connected sum \(M=M_1\#M_2\); the last cap upstairs on each side is a ball. Free-product abelianization gives
\[
                H_1(M_1;\mathbb Z)\ \oplus\ H_1(M_2;\mathbb Z)\cong\mathbb Z.
\]
Thus one of the actual capped groups has zero abelianization. Both caps are \(SU(2)\)-cyclic because every representation of either true free-product factor extends trivially on the other. The integral homology sphere cap consequently is the genuine standard sphere by the [actual SU(2)-cyclic branched-cover theorem](poincare-r03-a-genuine-heegaard-genus-at-most-two-su2-cyclic-integral-homology-sphere-is-the-standard-sphere.md), with its supplied branched description and no genus restriction. The complementary old side of its final cap ball is a genuine ball by Schoenflies in that recognized sphere. This contradicts the real chosen upstairs sphere not bounding a ball.

The actual quotient sphere therefore misses the branch. Each of its sides contains branch components, or the empty-branch ball would lift to two balls at the chosen upstairs spheres. Cap those two downstairs balls using empty-branch balls. The two actual closed branched caps \(N_1,N_2\), each over its genuine known sphere, have the two-sphere-gluing free-product and first-homology formulas
\[
 \pi_1(M)=\pi_1(N_1)*\pi_1(N_2)*\mathbb Z,\qquad
 H_1(M;\mathbb Z)=H_1(N_1;\mathbb Z)\oplus H_1(N_2;\mathbb Z)\oplus\mathbb Z .
\]
Both actual \(N_i\) are consequently integral homology spheres and \(SU(2)\)-cyclic. Apply the same genuine branched-cover theorem to each. It recognizes both caps as the standard sphere with actual unknot branch (see the proof there). The original genuine branch link is the split union of those two unknots, and the actual two-edge sphere gluing gives standard \(S^2\times S^1\).

For the stated actual \(Y\#(S^2\times S^1)\), the real sphere-times-circle factor supplies a nonseparating sphere and the actual first homology is infinite cyclic. Any \(SU(2)\) representation kills the perfect \(Y\)-factor, because that factor has cyclic image by assumption, so the entire image comes from the cyclic factor. The preceding argument applies, and classical prime cancellation of the indicated standard sphere-times-circle summand recognizes \(Y\). No claim is made about an irreducible \(M\) with these homology and representation conditions, or about occurrence of a branched presentation.
