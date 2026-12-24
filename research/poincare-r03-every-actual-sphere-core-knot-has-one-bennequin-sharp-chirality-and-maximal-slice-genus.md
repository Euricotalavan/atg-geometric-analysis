# Every actual sphere-core knot has one Bennequin-sharp chirality and maximal slice genus

Keep the actual standard-sphere core knots \(K_k\) of the fixed order-five two-cusp parent, with the genuine ten-braid axis retained. For every integer \(k\), exactly one of the mirror pair \(\{K_k,\overline{K_k}\}\) is strongly quasipositive and supports the standard tight contact structure by its fibre open book. For this member \(J_k\) the actual ten-strand presentation, after reflecting the ambient sphere if needed, attains
\[
              \overline{\operatorname{sl}}(J_k)
                       = |37+90k|-10 = 2g(K_k)-1.
\]
It is the unique maximal-self-linking transverse knot in that topological knot type up to transverse isotopy. In particular all actual \(K_k\) are chiral, including any middle parameters not addressed by long surgery; for the unordered mirror pair the two \(\tau\) values are \(g(K_k)\) and \(-g(K_k)\), and \(g_4(K_k)=g(K_k)\). This does not assign an absolute right-hand mirror label to the stable-action convention or claim positivity of the displayed word.

## 1. The signed Artin exponent is sharp on the actual knot

The [actual marked Artin calculation](poincare-r03-the-actual-flat-order-five-parent-has-an-explicit-marked-ten-strand-artin-monodromy.md) gives stable action \(W\Delta^{2k}\) in the stated convention. There are 39 positive and two negative letters in \(W\), and one positive full twist on ten strands has exponent \(10\cdot9=90\). Thus this braid has exponent \(37+90k\). Returning from the stable-action convention to the geometric braid return can invert the whole automorphism; changing the oriented disk mirror convention can reverse all Artin signs. In either case the **absolute** exponent of the ten-strand braid of the actual axis is \(|37+90k|\): a reversal changes the signs of the seed and the \(k\) full twists together, not the \(k\)-term alone. This uses the genuine old section \(\alpha_k=\alpha_0+k m\) with no unrecorded boundary twist. The [physical disk bundle after the \(\eta\)-cap](poincare-r03-the-actual-sphere-filling-core-knots-form-one-ten-braid-twist-family-and-are-eventually-fibered.md#1-cap-the-ten-physical-fibre-rims-and-retain-the-actual-axis) places the very attached inner core as the orbit of the ten disk centres in the known \(S^3\), so the braid belongs to the actual knot, not just to an isomorphic abstract group.

Reflection of the whole sphere reverses the crossing signs in a braid of the same strand count. Choose the member \(J_k\) of this unordered mirror pair for which this ten-strand representative has positive exponent \(|37+90k|\), nonzero for all integers \(k\). The genuine [all-parameter genus and fibering formula](poincare-r03-every-actual-sphere-filling-core-knot-is-fibered-and-has-its-exact-linear-genus.md) gives
\[
2g(K_k)-1=
 \begin{cases}
 27+90k,&k\ge0,\\
 -47-90k,&k\le-1,
 \end{cases}
               = |37+90k|-10 .
\]
The usual transverse realization of the genuine closed braid in the standard disk open book of \(S^3\) has self-linking equal to its signed exponent minus its **actual number of strands**, i.e. ten here, by Bennequin's formula; see [Ito–Kawamuro, *Open book foliation*, Remark 3.11, physical PDF p. 30](https://msp.org/gt/2014/18-3/gt-v18-n3-p09-p.pdf#page=30) for the disk specialization and [Etnyre–Van Horn-Morris, §1.3, physical PDF p. 5](https://etnyre.math.gatech.edu/preprints/papers/fibered.pdf#page=5) for the ordinary transverse closure and formula. The sharpness calculation therefore uses the supplied presentation without asserting braid-index minimality. The Bennequin genus bound proves that no transverse representative exceeds it.

## 2. Why the other chirality does not share the sharpness

The old true fibre of \(K_k\) has one boundary on its genuine preferred longitude, and the primitive fibre class takes the actual knot meridian to one. Hence its fibration is a knot open book (in the meridian tube it is the ordinary angular collar). The reflected knot has the corresponding true fibre open book as well. The standard contact structure on \(S^3\) is tight with zero Giroux torsion, so [Etnyre–Van Horn-Morris, Corollary 1.2, physical PDF p. 2](https://etnyre.math.gatech.edu/preprints/papers/fibered.pdf#page=2) applies to the actual sharp transverse representative and says that the fibration of \(J_k\) supports this contact structure. Their Theorem 4.1 gives the asserted uniqueness up to transverse isotopy. [Hedden, Proposition 2.1, physical PDF p. 7](https://arxiv.org/pdf/math/0509499#page=7) identifies this tight fibre condition for a fibre knot in \(S^3\) with strong quasipositivity and \(\tau(J_k)=g(J_k)\).

By [Ozsváth–Szabó, Lemma 3.3, printed p. 627 / physical PDF p. 13](https://msp.org/gt/2003/7-2/gt-v7-n2-p02-p.pdf#page=13), reflection negates \(\tau\) (reversing the orientation of the knot alone does not affect it). All the displayed genera are positive, so \(\tau(\overline{J_k})=-g(J_k)\) excludes tight fibre and strong quasipositivity on that mirror, and distinguishes the two knot types. The exact slice genus follows from \(|\tau|\le g_4\) in their Corollary 1.3, and \(g_4\le g\) by the actual Seifert surface. Nothing about an unequipped closed three-manifold is recognized by these knot invariants.
