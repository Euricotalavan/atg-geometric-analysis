# An integral homology sphere filling of an actual genus-two level multicurve has a known sphere knot quotient

Use the [actual full genus-two multicurve construction, including parallel strands](poincare-r03-parallel-families-of-an-actual-genus-two-level-multicurve-retain-spherical-finite-fill-recognition.md). In any genuine full filling whose upstairs manifold \(M\) is an integral homology sphere, every separating component has actual surface-framed meridian numerator \(|p_i|=1\). The actual quotient constructed there is known standard \(S^3\), and its actual branch link is **one knot**. No finiteness of the upstairs group is required. More generally, if \(M\) is a rational homology sphere, all \(p_i\ne0\) and
\[
              \prod_{\text{separating }i}
                 \frac{|p_i|}{\gcd(|p_i|,2)}
                   \ \bigm|\ |H_1(M;\mathbb Z)|.
\]
These are necessary constraints only.

## 1. The true branched cover surjects onto the underlying base group

Let \(B\) be the actual underlying filled quotient, \(J\ne\varnothing\) its actual branch link, and \(\mathcal O=(B,J;2)\) the resulting link orbifold. The real covering gives the exact sequence with kernel \(\pi_1(M)\) and quotient \(C_2\). The map \(\pi_1^{\mathrm{orb}}(\mathcal O)\to\pi_1(B)\) kills all genuine branch meridians. A real branch meridian has nontrivial image in the deck \(C_2\) and trivial image in \(\pi_1(B)\). Thus any orbifold element representing a specified element of \(\pi_1(B)\) can be adjusted by that meridian to belong to the actual kernel, with the same image in \(\pi_1(B)\). This proves that \(\pi_1(M)\) surjects onto \(\pi_1(B)\) under the actual branched map, and similarly for integral \(H_1\).

By the genuine marked unlink fill, \(H_1(B)\) is the direct sum over all separating strands of \(\mathbb Z/(|p_i|/\gcd(|p_i|,2))\), with a free \(\mathbb Z\) when \(p_i=0\). The \(S^3\) case uses the empty sum. A finite upstairs \(H_1\) thus precludes every \(p_i=0\), and its order is divisible by the displayed product. If \(H_1(M)=0\), all the quotient lens orders are one, so the **actual** standard unlink surgery summands are all \(S^3\), and \(B\) itself is the known standard sphere. No classification of manifolds from abelianization is made.

## 2. The same genuine branch link has exactly one component

In the known \(S^3\) the abelianization modulo two of the link exterior group has one independent meridian for each actual link component, by Alexander duality. Imposing squared branch-meridian relations does not change this mod-two group. Hence \(\dim_{\mathbb F_2}H_1^{\mathrm{orb}}(\mathcal O;\mathbb F_2)\) is exactly the number of components of \(J\). But \(\pi_1(M)\) has zero abelianization and the true orbifold sequence has quotient \(C_2\). Every mod-two abelian quotient kills this kernel, and the deck quotient itself is available. The dimension is precisely one. Thus the genuine \(J\) is a knot.

The actual projected order-one possibilities are initially \(|p_i|=1\) or \(2\). Each even \(p_i\) adds a separate actual core circle of the corresponding quotient solid torus to \(J\). Independently there is still a nonempty branch part coming either from the true rational-tangle arcs at any nonseparating filled tube or, if there are none, from the old branch link outside all the free separating tubes. The separating tubes have no branch on their boundaries, so none of these outside components joins any new core. It follows that any even \(p_i\) would give at least two branch components, contrary to the actual knot count. Only \(|p_i|=1\) remains, for each separating strand. This uses no assertion that the converse slope condition suffices for integral homology.
