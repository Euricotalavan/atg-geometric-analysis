# The genuine page-framing symmetry gain forces a short normalized slope

In the actual reciprocal figure-eight branch, keep \(p=|\det(x,Fx)|>5\) and the hyperbolic [marked two-cusp exterior](poincare-r03-native-adjacent-first-compressions-share-a-hyperbolic-two-cusp-exterior.md) \(P_D=E\setminus\operatorname{int}\nu(k_D)\). On its new cusp \(T_D\), the actual meridian \(\xi_D\) restores \(E\), whereas the actual page framing \(\eta_D\) produces the genuine shifted primitive page-knot exterior \(Z'=P_D(\eta_D)\). Assume \(Z'\) is hyperbolic; this is the actual previously established high-framing case. The formulation below requires only this hyperbolicity and \(p>5\), in addition to the named marking. Denote the normalized length of \(\eta_D\) by \(L=\operatorname{len}_{T_D}(\eta_D)/\sqrt{\operatorname{area}(T_D)}\), independent of the horotorus chosen at that cusp. Then
\[
                 L < \max\!\left\{10.1,\sqrt{58+\frac{2\pi}{\operatorname{sys}(P_D)}}\right\}.
\]
More precisely, if \(L\ge 10.1\), then \(\operatorname{sys}(P_D)<\mathrm{sysmin}(L)\) for the function of [Futer–Purcell–Schleimer, Definition 7.25](https://users.monash.edu.au/~jpurcell/papers/EffectiveBilipschitz.pdf#page=48). This bounds one actual slope relative to the systole of its actual drilled parent, not uniformly in \(p,q\) or across parent manifolds. No original closed manifold is recognized.

## 1. The actual page-filled core cannot be the unique shortest geodesic up to ambient isotopy

The [registered core exchange](poincare-r03-native-figure-eight-page-framed-second-cusp-gives-shifted-alternate-and-lens.md), §§3–4, identifies the surviving old cusp \(T_E\) with the knot cusp of a genuine primitive simple curve in a once-punctured-torus page of the genuine shifted open book. The [real page half-turn](poincare-r03-native-high-framing-mixed-filling-is-never-finite-by-actual-inversion-and-instantons.md), §1, consequently gives an orientation-preserving involution of \(Z'\) with action \(-I\) on \(H_1(T_E;\mathbb Z)\). Only that section is used here; no finite-group or original rank hypotheses are needed for the half-turn. Mostow–Prasad rigidity gives its isometric representative, also an orientation-preserving involution: the original involution squares to the identity, its marked peripheral action \(-I\) is nontrivial and preserved under the induced outer automorphism, and the isometry representation in outer automorphisms is faithful. In particular, the isometry reverses the oriented old longitude \(\ell\).

Suppose the *actual* core of the \(\eta_D\)-attached solid torus is ambiently isotopic to the unique shortest closed geodesic of \(Z'\). The isometric involution preserves this geodesic setwise and preserves its sufficiently small metric tube. Drill this tube. A compactly supported ambient isotopy carrying the actual filling core to this geodesic, followed by the usual tubular-neighborhood identification, gives a homeomorphism back to the marked \(P_D\): it identifies the meridian of the drilled core with the actual \(\eta_D\), and is unchanged at the surviving old cusp. The conjugated homeomorphism preserves the slope \(\eta_D\) and has finite order, ambient orientation positive, and the same \(-I\) on \(T_E\). On \(H_1(T_D;\mathbb Z)\) its action therefore belongs to \(\mathrm{SL}(2,\mathbb Z)\), has order dividing two, and preserves the primitive line of \(\eta_D\). Such a matrix is \(I\) or \(-I\) (in a basis based at that primitive slope it is upper triangular with diagonal entries both \(1\) or both \(-1\), and the square kills the shear). Thus it also preserves the specific actual slope \(\xi_D\). The standard extension of a boundary map preserving the filling meridian extends this homeomorphism over the actual \(\xi_D\)-filling to an orientation-preserving homeomorphism of \(E\), still reversing \(\ell\) on \(T_E\). No finite-order extension over \(\xi_D\) is needed. This contradicts the [marked closed-JSJ reversal obstruction](poincare-r03-native-closed-longitude-jsj-obstructs-all-high-norm-cusp-reversals.md), §§1–2.

## 2. Read the metric inequality with the exact equality guard

Apply [Futer–Purcell–Schleimer, Theorem 7.28](https://users.monash.edu.au/~jpurcell/papers/EffectiveBilipschitz.pdf#page=49) to the genuine \(P_D\) and the singleton slope tuple \((\eta_D)\) on its new cusp, leaving the old cusp unfilled. If \(L\ge 10.1\) and \(\operatorname{sys}(P_D)\ge\mathrm{sysmin}(L)\), use \(L_0=L\) in the theorem. Its conclusion asserts that the actual filling core is isotopic to a geodesic, with a metric tube, and that there is no other geodesic of length at most the core length. For one core this is the unique-shortest assertion forbidden in §1, so the indicated parent-systole inequality is strict in the opposite direction whenever \(L\ge10.1\).

By [Lemma 7.26](https://users.monash.edu.au/~jpurcell/papers/EffectiveBilipschitz.pdf#page=48), for \(L\ge10.1\),
\[
                     \mathrm{sysmin}(L)<\frac{2\pi}{L^2-58}.
\]
If \(L\) is at least the maximum in the displayed claim, the right-hand side is at most \(\operatorname{sys}(P_D)\), also at equality in that maximum. The theorem would apply, so the displayed upper bound on the normalized slope is strict. This addresses only the symmetry gained by the named page-framing and no numerical control of the still-variable parent systole is claimed.

## 3. The same bound for both true page slopes on the distinct original two-core exterior

Separately suppose the actual original native two-core exterior \(R\) is hyperbolic, in the high-framing branch of the [marked Newton theorem](poincare-r03-native-original-two-core-newton-polygon-forces-four-turn-cusp-exchange.md), §§1–3. Distinguish this \(R\) from the two-cusp \(P_D\) of §§1–2: filling \(R\) along either actual page slope \(\eta_i\), \(i=B,D\), gives a [genuine one-cusp binding exterior](poincare-r03-native-single-page-framed-binding-has-unique-seifert-surface-and-no-strong-inversion.md) \(\mathcal L_i=R(\eta_i)\), not the shifted page-knot exterior \(Z'\). Assume \(d=|f-k|>2\), as in the high-framing branch. For both \(i\),
\[
            L_R(\eta_i)<\max\!\left\{10.1,
                 \sqrt{58+\frac{2\pi}{\operatorname{sys}(R)}}\right\}.
\]
If \(L_R(\eta_i)\ge10.1\), then also \(\operatorname{sys}(R)<\mathrm{sysmin}(L_R(\eta_i))\).

Indeed the actual binding has a genuine orientation-preserving isometric involution acting by \(-1\) on its order-\(d\) homology torsion, by §3 of that binding theorem. If the true \(\eta_i\)-core was ambiently isotopic to its unique shortest geodesic, this involution would preserve an actual geodesic tube, and drilling it and using the marked ambient isotopy gives a self-homeomorphism of \(R\) fixing its two cusps setwise. It preserves the actual filling slope \(\eta_i\) and induces the stated binding involution after the tube is restored. In particular it induces its torsion action on the usual quotient
\[
 H_1(\mathcal L_i;\mathbb Z)
   =H_1(R;\mathbb Z)/\langle[\eta_i]\rangle
   =(\mathbb Z b\oplus\mathbb Z z)/\langle j z\rangle ,
 \qquad j=k-f,\quad |j|=d .
\]
Here the actual page-framing classes are \([\eta_B]=jz\) and \([\eta_D]=-jz\); the standard filling quotient imposes only the meridian relation because a second primitive boundary direction maps to the generator of the restoring solid torus. Naturality only needs the actual tube and meridian marking, not isotopy of the second core. The Newton theorem's cusp-fixing statement makes the induced action on \(H_1(R)\) the identity. It would make the torsion action \(+1\) on the quotient, contradictory to \(-1\) for \(d>2\). Thus the unique-shortest assumption fails for each true core individually, and the same singleton application of primary FPS Theorem 7.28 and Lemma 7.26 proves both strict inequalities. Neither this conclusion nor §§1–2 provides an independent lower bound on the systole of the applicable drilled parent.
