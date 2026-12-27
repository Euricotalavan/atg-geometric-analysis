# Every integral homology sphere admits a determinant-three simple-threefold knot presentation with a genuine ramified unknot

**R627 — simultaneous source and actual ramified-link normalization; no source recognition.** Let \(Q\) be any closed connected oriented integral homology three-sphere. It admits a genuine connected simple threefold presentation over the known sphere, with lower knot \(K\), ramified elevation \(R\) and singleton elevation \(J\), such that:
\[
        R=\partial\Delta\ \text{for an actual embedded disk }\Delta\subset Q,\qquad
        H_1(Y;\mathbb Z)=C_3,\qquad H_1(X;\mathbb Z)=0.
\]
Here \(Y\) is the genuine ordinary double and \(X\) the genuine regular closure. Both signs of the linking form of order three are realizable with the disk-retaining property. More generally, starting with any supplied genuine simple-threefold knot presentation of the integral homology sphere, the determinant reduction can retain the entire actual ramified knot under an ambient oriented source homeomorphism. It need not retain its singleton partner, any previous lower knot type, or the geometry of old closed ordinary and regular layers. No assertion is made that the supplied disk avoids \(J\), and no Poincaré recognition enters.

## 1. Actual bichromatic access and a disk-retaining cyclic linking replacement

Write \(G=H_1(Y;\mathbb Z)\) and \(\chi:G\to C_3\) for the genuine cyclic-cover character. As in [the original determinant-three reduction](poincare-r03-every-integral-homology-sphere-has-an-actual-simple-threefold-knot-presentation-of-determinant-three.md), \(G\) is finite odd and its nontrivial three-primary part is cyclic \(C_{3^r}\), with \(\chi\) nonzero on a generator. Choose any element \(x\in G\) with \(\chi(x)\ne0\) whose cyclic subgroup is nonsingular in the actual linking form \(\ell_Y\). Using [the actual bichromatic-axis realization](poincare-r03-every-actual-double-layer-homology-class-with-nontrivial-three-colour-is-realized-by-a-bichromatic-twist-axis.md), realize \(x\) by the actual ordinary annulus core of a two-contact bichromatic disk. A small true neighborhood of this disk is an actual trivial two-string lower ball, each short local normal strand with its own transported transposition. Thus it is the exact transitive ball of [the physical distance-two half-twist cube theorem](poincare-r03-every-actual-transitive-two-string-ball-has-a-bichromatic-half-twist-cube-that-preserves-its-genuine-ramified-tangle-and-has-exact-distance-two.md). Its actual ordinary double is the solid torus \(\nu A\), with \(A\) this actual chosen core. Its upper simple-threefold cover is a known ball containing the actual two ramified and singleton proper arcs.

Let \(E=Y-\operatorname{int}\nu A\), choose the actual meridian and annular parallel \(m,f\) from the access theorem, and let \(\varphi:H_1(E)\to\mathbb Z\) be a primitive free coordinate, oriented so \(\varphi(m)=a>0\). Then
\[
                 a=\operatorname{ord}(x),\quad b=\varphi(f),\quad
                 \ell_Y(x,x)=b/a\bmod\mathbb Z,\quad \gcd(a,b)=1 .
\]
The first equality and signed third equality are the actual order and rational linking calculation of [the three-primary twist register](poincare-r03-every-actual-bichromatic-twist-axis-generates-the-three-primary-double-homology-and-all-its-twists-have-distinct-oriented-double-layers.md) and its actual access realization. The coordinates can be used with the oriented transvection convention of the half-twist theorem, reversing its signed integer parameter if necessary. The integer \(a\) is odd. Since the nonsingular group is odd, multiplication of the entire linking form by 2 yields another nonsingular linking form on exactly the same group. Denote it by
\[
                         \mathcal L_Y=2\ell_Y .
\]
This is a bookkeeping choice of form, not a change of the actual topology.

For every odd integer \(j\), the actual distance-two theorem yields a circle of slope \(\nu=jm+2f\), with the same genuine upper ramified separating rim as \(m\). Its genuine half-twist cube powers physically retain the original ramified knot and source while replacing the ordinary cap by the slope pair
\[
               m_k=m+6k\nu,\qquad f_k=f-3kj\nu .
\]
Put
\[
      c=\varphi(\nu)=ja+2b,\qquad
      d=\varphi(m_k)=a+6kc,\qquad b_k=\varphi(f_k)=b-3kjc .
\]
As \(j\) ranges through the odd integers, \(c\) ranges through exactly the odd integers congruent to \(2b\bmod a\), since \(a\) is odd. This is exactly all possible odd representatives of the numerator of \(\mathcal L_Y(x,x)\) on \(C_a\). The freedom comes from actual sphere curves, not from assigning unattainable numerical surgery framings. In particular \(\gcd(a,c)=1\), and \(d\ne0\) because it is odd. The matrix carrying \((m,f)\) to \((m_k,f_k)\) has determinant one, so \(\gcd(d,b_k)=1\). The elementary additional exact identity is
\[
                           jd+2b_k=c .
\]

The torsion \(\mathcal T=\operatorname{Tor}H_1(E;\mathbb Z)\) maps injectively to old and new closed homology, since the respective meridional relations have nonzero free coordinates \(a,d\). Its image in old \(Y\) is precisely \(x^\perp\): its order is \(|G|/a\), and rational linking with \(A\) is zero for every torsion cycle in the drilled exterior. Its actual pairing persists because an integral multiple of any such torsion cycle bounds an integral chain wholly in \(E\), permitting all pairings to be computed there. These are the literal exterior-chain arguments of [the exact nonsingular cyclic replacement](poincare-r03-actual-bichromatic-twists-replace-a-nonsingular-cyclic-linking-summand-and-prescribe-finitely-many-primary-forms.md); they apply to *any* actual slope with nonzero free coordinate.

In the new filled manifold \(Y_k\) the true new core has order \(|d|\), by relative Poincaré–Lefschetz duality using the actual meridian \(m_k\). Its rational self-pairing is \(b_k/d\bmod\mathbb Z\): in the new actual longitude/meridian chart the primitive free coordinate divided by the signed meridional value \(d\) is the rational linking homomorphism with the actual core, and \(f_k\) is the genuine oriented parallel. The possibility \(d<0\) requires exactly this signed denominator. The pairing is nonsingular on the cyclic subgroup since \(\gcd(d,b_k)=1\). The old torsion chains in \(E\) remain disjoint from the actual new core, so the two subgroups are orthogonal; their orders multiply to the new full homology order. They consequently split the new group and linking form. Upon multiplying all pairings by 2 and using \(jd+2b_k=c\), this gives the exact carried replacement
\[
    \mathcal L_{Y_k}\cong
       \mathcal L_Y|_{\langle x\rangle^\perp}\ \perp\
       \left\langle\frac{c}{a+6kc}\bmod\mathbb Z\right\rangle,\qquad
    |H_1(Y_k)|=|G|\frac{|a+6kc|}{a}.
\]
Both the orthogonal complement and the new cyclic block are actual marked groups. This is the identical algebraic operation of the earlier determinant-three theorem, in the doubled form \(\mathcal L=2\ell\) rather than \(\ell\), but now each operation physically retains the ramified knot in its source.

## 2. Finite positive-order descent and both final actual form signs

The purely numerical proof in §§1–3 of [the original exact determinant-three reduction](poincare-r03-every-integral-homology-sphere-has-an-actual-simple-threefold-knot-presentation-of-determinant-three.md) applies without alteration to nonsingular odd-order symmetric linking forms under precisely the preceding replacement rule. To detail why there is no additional topological input in that application: at every step the actual three-primary subgroup \(C_{3^r}\) is available by the actual cyclic-three-primary theorem; every other odd-primary nonsingular form splits off a nonsingular maximal-exponent cyclic summand by polarization and nonsingularity. These statements are unaffected by multiplying the form by 2. Select the full three-block and optionally one such other block. The chosen generator \(x\) of their orthogonal sum has nonzero \(\chi\), and any unit multiple does also. Replacing the generator multiplies its \(\mathcal L\)-numerator by a unit square. Then varying \(j\) realizes every odd representative of that numerator mod its actual order \(a\). These are exactly the selection hypotheses of the preceding arithmetic proof.

Explicitly, for \(a=3^r p^e\) the original small-odd-representative argument gives either \(0<|c|<a/3\), so a nearest integer to \(-a/(6c)\) yields \(0<|a+6kc|\le3|c|<a\), or the exceptional two-step choices at \(a=15,21\). Their carried signed intermediate cyclic numerators \(-27,-45\), respectively, and their actual next pairing numerators are computed from \(c/(a+6kc)\), literally the same formula as in that proof. The old orthogonal complement has not changed. Both exceptional detours therefore finish at a strictly smaller full order as there. Induction on the positive integer total order reaches a pure three-power. If \(a=3^r>3\), choose the actual generator and the corresponding odd representative \(c=\pm1\), matching the unit-square type modulo three; the elementary square lifting at successive odd prime powers is unchanged. Choose \(k\) with \(a+6kc=3\). Thus the finite sequence ends at \(|H_1(Y)|=3\). At every step the lower tangle operation retains exactly the original endpoint pairing, hence the branch is still a knot, and the actual upper homeomorphism retains the ramified knot. All subsequent supplied access disks are chosen in their new actual presentations, not transported without checking.

At \(a=3\), choose \(c=\pm1\) in the available doubled-form numerator class and \(k=-1/c\). The exact signed new denominator is \(-3\), so the doubled form flips sign. Since multiplication by 2 is invertible on \(C_3\), the original actual linking form also flips sign, and the genuine ramified knot is again retained. The original three-primary integral sign-layer theorem makes \(H_1(X)\to H_1(Y)\) injective with cokernel \(C_3\) for these integral-homology-sphere sources. Thus the final actual regular closure is an integral homology sphere.

## 3. Actual ramified disk existence

For any supplied \(Q\), begin with the genuine primary theorem of Hilden--Montesinos--Thickstun, *Closed oriented 3-manifolds as 3-fold branched coverings of \(S^3\) of special type*, Pacific J. Math. 65 (1976), Theorem 4, printed pp.73–74, https://msp.org/pjm/1976/65-1/pjm-v65-n1-p08-p.pdf#page=10. Its simple irregular threefold presentation has the **branch cover itself the boundary of an embedded disk in the actual source**, called \(B(p)\) in that paper. This is the degree-two ramified locus here, not their pseudo-branch cover. Its restriction to the lower branch is one-to-one in the genuine simple local chart, so the lower branch has exactly one component and is a knot. The entire preceding source-retaining reduction retains this actual ramified knot by composed orientation-preserving ambient homeomorphisms, hence transports its actual embedded disk into the final normalized source. The embedded disk need not be disjoint from the singleton locus. Nothing in the construction assumes \(Q\) is standard or forces the final ordinary or regular hyperbolic geometry; those are separate geometric normalization questions. \(\square\)
