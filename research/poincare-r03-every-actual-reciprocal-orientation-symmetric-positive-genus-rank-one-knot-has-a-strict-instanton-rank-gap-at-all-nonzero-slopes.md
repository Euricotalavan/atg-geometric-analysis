# Every actual reciprocal orientation-symmetric positive-genus rank-one knot has a strict instanton rank gap at all nonzero slopes

**R612 — a marked uniform rank obstruction, including the negative-invariant hyperbolic knot construction.** Let \(Q\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C} I^\#(Q)=1\). Let \(K\subset Q\) be a genuine positive-genus knot with irreducible exterior \(E\). Suppose the actual \(E\) admits an orientation-reversing homeomorphism carrying genuine meridian and preferred longitude lines by the signed rule
\[
(\mu,\lambda)\longmapsto(\mu,-\lambda)
\]
(up to simultaneous reversal of their signs). Then there is an actual nonnegative **even integer** \(r_0\ge2\), independent of the actual primitive slope, such that
\[
\dim_{\mathbb C} I^\#\bigl(Q_{p/q}(K)\bigr)
   =|p|+q r_0\ \ge |p|+2q,\qquad p\ne0,\quad q\ge1,\quad\gcd(p,q)=1.
\]
In particular no such actual nonzero cap is an instanton L-space, and no such cap can be simultaneously \(SU(2)\)-abelian and cyclically finite. A supplied \(SU(2)\)-abelian cap, if it occurs, must fail the latter adjoint-cover finiteness condition. For every nonzero slope with \(|p|=1\) or prime-power \(|p|\), there is thus an irreducible ordinary \(SU(2)\) representation of the actual cap.

This applies to every actual hyperbolic negative-invariant knot over a simply connected source of [the actual free negative exterior theorem](poincare-r03-every-actual-negative-isolated-point-involution-of-a-simply-connected-source-has-infinitely-many-marked-negative-hyperbolic-knot-exteriors.md); its source is an integral homology sphere of framed rank one by the genuine ordinary representation count. Nothing here forbids arbitrary finite noncyclic fillings or forces a symmetry over an arbitrary source.

## Proof

The genuine symmetry sends the actual primitive slope \(p\mu+q\lambda\) to \(p\mu-q\lambda\), the same unoriented meridian line as \(-p\mu+q\lambda\). The actual attaching-solid-torus extension criterion therefore identifies \(Q_{p/q}(K)\) with the **orientation reverse** of \(Q_{-p/q}(K)\). It need not extend over either individual nonzero cap. Ordinary framed Floer orientation duality over \(\mathbb C\) gives equality of their total dimensions; we use no identification of absolute parity gradings beyond that dimension equality.

Apply the already published [R539 signed rational rank theorem](poincare-r03-the-actual-rank-one-instanton-surgery-ranks-have-one-signed-integral-break-and-an-exact-reciprocal-law.md) on this actual rank-one source and genuine positive-genus knot. That theorem checks the local marked trace and two genuine zero-bundle comparisons in an arbitrary rank-one integral homology sphere rather than applying the printed known-sphere numerical formula without verifying its hypotheses. Its exact actual nonzero-slope rank law is
\[
R(p,q)=qr+|p-q\nu|,\qquad
r\ge|\nu|,\qquad r\equiv\nu\bmod2,\qquad \nu\in\mathbb Z.
\]
All numerical hypotheses hold here. Equality of the ranks of the two opposite genuine slopes implies
\[
   |p-q\nu|=|-p-q\nu|.
\]
Squaring gives \(4pq\,\nu=0\). A nonzero \(p\) and positive \(q\) give \(\nu=0\). Thus the actual rank is \(qr+|p|\), where \(r\ge0\) is even.

If \(r=0\), then every actual nonzero slope is an instanton L-space slope (its actual integral first-homology order is \(|p|\), by true ordinary meridional surgery homology). This contradicts the already published [R593 actual positive-genus rank-one rational ray theorem](poincare-r03-an-actual-positive-genus-knot-in-a-rank-one-homology-sphere-has-an-exact-rational-instanton-l-space-ray.md): for a genuine positive-genus knot in this rank-one integral homology sphere with irreducible exterior, if an actual nonzero rational instanton L-space surgery exists, its full slope set has **one** fixed sign and begins at absolute value \(2g(K)-1\). Here both opposite signs would occur, with the same actual exterior and original preferred framing. Hence \(r=r_0\ge2\), proving the uniform gap.

If the actual nonzero cap were both \(SU(2)\)-abelian and cyclically finite, the [actual torsion-free integral framed count for a cyclically finite SU(2)-abelian rational homology sphere](poincare-r03-an-actual-cyclically-finite-su-two-abelian-rational-homology-sphere-has-torsion-free-integral-framed-instantons.md) would make its integral framed homology free of rank \(|p|\), hence its complex rank \(|p|\). Its hypotheses concern its actual ordinary adjoint covers, not finite ordinary fundamental group. This contradicts the displayed gap. Finally the actual root-nondegeneracy criterion of [R597 actual cyclically-finite slope and strict integral ray](poincare-r03-an-actual-su-two-abelian-surgery-with-root-nondegeneracy-over-an-su-two-cyclic-homology-sphere-has-a-strict-integral-fibred-ray.md), §1, is the actual purely topological Alexander-cover equivalence: every potentially abelian character's adjoint cover must have degree dividing \(|p|/\gcd(2,|p|)\), and actual cyclic finiteness is equivalent to \(\Delta_K(\zeta^2)\ne0\) for \(\zeta^{|p|}=1\). Its verification is for any actual knot in an integral homology sphere, independent of the stronger source representation hypothesis of the rest of that earlier theorem. If \(|p|\) is a prime power, \(\Delta_K(1)=1\) precludes all prime-power cyclotomic factors; if \(|p|=1\), there is just the identity character. Therefore an \(SU(2)\)-abelian cap in either such numerator row would be cyclically finite, a contradiction. Nonabelian and irreducible ordinary \(SU(2)\) representations are equivalent (a reducible unitary two-dimensional determinant-one representation diagonalizes).

For the genuine negative-invariant hyperbolic construction, the actual peripheral signs follow from the negative ambient and reversed knot, with the genuine longitude fixed as the homological kernel. The hyperbolic compact core is irreducible and has incompressible boundary, so the actual knot has positive genus (a spanning disk would give a compression with the preferred longitude rim). If its original source \(Q\) is simply connected then its actual ordinary \(SU(2)\) representations are trivial and its only adjoint cover for the integral count is itself; the same published integral framed count gives \(\dim_{\mathbb C} I^\#(Q)=1\). Thus all the stated hypotheses are available for those actual supplied exteriors.

This is distinct from the earlier [R551 native isolated-involution exclusion](poincare-r03-the-actual-isolated-involution-native-exterior-over-an-su2-cyclic-original-has-no-finite-nonzero-reciprocal-filling.md): that earlier theorem excluded **finite groups** at the numerator-one reciprocal slopes of a particular physical native survivor by trefoil recognition. Here the conclusion is the quantitative rank gap at every signed rational slope of any actual rank-one positive-genus irreducible knot exterior with the indicated genuine symmetry; the corresponding \(SU(2)\) conclusion requires the explicitly stated cyclic-finiteness guard, and does not replace or broaden the earlier assertion about all finite (including nonabelian) groups without that guard. \(\square\)
