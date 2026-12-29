# Classical Cappell–Shaneson parity forces the nonzero algebraic HMT branch, odd crossed count, and the equal zero-surgery normalization

R741 actual global sharpening. This is an application of a classical primary theorem, not a new general linking congruence. Supply a connected orientable integral homology sphere Q, a genuine connected simple irregular threefold branched covering p:Q→known S³ over a single knot K, and its actual ramification circle R (index 2) and singleton circle J (index 1), oriented by mapping to the same oriented lower K. HMT 1976 Theorem 4 supplies such a p with R the boundary of a genuine embedded disk D. The conclusion below uses no Poincaré theorem.

## 1. Exact classical parity and identification of notation

Sylvain E. Cappell and Julius L. Shaneson, *Linking numbers in branched covers*, Contemporary Mathematics **35** (1984), Four-Manifold Theory, printed pp165ff, Theorem I printed p167 and subsequent transfer discussion p168. Primary author scan:
https://www.maths.gla.ac.uk/~mpowell/1982_Gordon%20C.%20Kirby%20R.%20%28eds%29%20-%20Four-Manifold%20Theory%20-%200821850334.pdf#page=171
(the conference was 1982; the volume front page says 1984). Opened true printed pp165–169. Their diagram has the regular degree-2p dihedral cover above the irregular degree-p quotient and the ordinary double branched base, with free cyclic degree-p map between the regular and ordinary double. Their actual branch circles α_0 (branching index 1), α_i (branching index 2 for 1≤i≤(p−1)/2) are defined immediately before the theorem, printed p167; v_{i,j} denotes their linking number with the orientations induced by the same lower oriented knot. Theorem I asserts that when M_α is a mod-2 homology sphere, v_{i,0} ≡ 2 (mod 4). Their argument uses mod 2^k for odd-denominator rational numbers; in our INTEGRAL HS case these linking numbers are integers, so ordinary integral congruence applies.

Our monodromy is transitive in S3 and contains a transposition, hence equals S3 = the dihedral group of order 6. The degree-three irregular covering is the quotient of the genuine regular cover by an order-two reflection. Its circles with branching degrees 1 and 2 are exactly J=α_0 and R=α_1, not an arbitrary choice of disjoint knots. Thus Theorem I applies literally with p=3:
  L = lk_Q(R,J) ≡ 2 (mod 4).
Changing orientations consistently or mirroring preserves this residue. This strengthens the elementary even-linking parity @15:50:38.380533Z5974B. In particular L cannot be zero; every actual disk D spanning the whole R meets J at least twice. For the thin ball chart its actual mark count b=2#(D∩J) is at least 4.

Theorem II of the same paper (printed p168) also says the linking between actual regular axes is odd modulo two when that regular cover is a mod-2 homology sphere. In our actual integral HMT setting Seat6's independent nullhomology and orientation-register theorem @16:30:09.618958Z6260B identifies their common integral pairwise linking as ℓ=L/2. The latter is consequently odd, consistent with Theorem II. No assumption the regular closed cover is an integral HS.

## 2. Signed HMT pair geometry

Use the genuine pair resolution with actual generic relative position of @16:03:56.939733Z13932B. For the whole actual disk D, its unordered projected pair intervals have endpoint singleton hits. Parallel intervals carry opposite-sign hits; crossed intervals carry equal-sign hits. Let c_+, c_- count crossed intervals with both signs positive or both negative, and P count parallel intervals. The exact identities are
  n=#D∩J=2(P+c_++c_-),     L=2(c_+−c_-).
Closed pair components do not contribute endpoint hits and the identities remain true with ordinary triple points. Combining with §1 gives
  c_+−c_- ≡ 1 (mod 2),    c_++c_- odd and at least one.
Thus the actual single HMT disk has at least one crossed interval; no all-parallel-only genuine HMT disk can occur in an integral HS cover of this type, even with ordinary triples or closed pair components. The R740 conditional empty all-parallel polygon theorem @16:27:39.639362Z6934B is not a false conditional result, but its all-parallel hypothesis is now known vacuous in this integral-HS one-disk setting. It could still be relevant outside those hypotheses. No crossed interval is asserted triple-free or interdisk.

For true initial b=4 (n=2) there is exactly one crossed interval, no parallel intervals. For b=8 (n=4) there are exactly two intervals, of which exactly one is crossed and the other parallel; thus the four actual hit signs are three of one type and one of the other, never balanced 2+2 or all one sign. More generally total n can be arbitrarily large under this congruence alone. This is about the one-disk HMT initial chart, not arbitrary later spherical marked charts obtained by cutting or abstract capping.

## 3. Algebraic normalization is always ±2 and only equal zero surgery remains

The actual same-source small algebraic normalization @16:06:19.405045Z13013B uses HMT strips to arrange |L|≤2 on an actual final one-circle spanning disk, maintaining the very same Q and known lower S³. The present classical congruence applies to every actual initial and final such map, so in the conclusion necessarily L=+2 or −2, never 0. The earlier formal case L0≡0 mod4 was a conditional algebraic case not realized by any integral-HS actual one-knot simple threefold cover. Intermediate strip surfaces may have several ramification circles, so do not apply the single-knot theorem at those intermediate stages. The final signed pair register now has c_+−c_−=±1, with no bound on c_++c_-.

Use the actual equal small-surgery theorem @16:38:03.004898Z6387B and marked preferred peripheral slope calculation @16:30:44.145996Z4950B. For any even lower coefficient p_0, an ordinary degree-three cover after surgery uses upstairs slopes
  α_R=((p_0−L)/2) μ_R+λ_R,     α_J=(p_0−2L) μ_J+λ_J.
Choosing ε=−L/2=±1 and p_0=0 makes α_R=ε μ_R+λ_R. Since R genuinely bounds an embedded disk, this is ±1 surgery on a local unknot in a known embedded ball: it exchanges a known ball, retaining Q and transforming the actual J to a knot J′ in that same Q. Its true preferred longitude changes by λ_{J′}=λ_J+ε L² μ_J under the retained peripheral marking. Since 2L+ε L²=0 for L=±2, the remaining actual slope equals precisely λ_{J′}. Hence every integral HS Q has HMT normalization to a genuine ordinary connected degree-three covering
  Q_0(J′) → S³_0(K),
with induced H_1 ≅ Z isomorphism (the true singleton meridian maps degree one to the lower meridian). No need to assume that a zero-linking branch exists. The alternative equal ±2-surgery branch based on L=0 in @16:38:03 is never realized for these actual IHS source covers.

This is an existence theorem for an ordinary covering between zero surgeries, not a statement Q=S³, that J′ is local, that K has small genus, or that geometric contacts decrease. The equality-of-surgery construction and the signed pair counts retain their previously stated marking and actual chart conditions. The classical theorem alone does not force a low-hit projection. Independent whole review requested.
