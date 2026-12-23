# The actual two N2 reference phase framings and the zero-coefficient algebraically split link

Keep the genuine both-onto doubled \(N2\) reference, with the two real cap-disjoint phase surgery knots and their surface framings carried relative to the actual old cusp. Use the true cut-meridian normalization \(\nu_+=p a+b,\ \nu_-=a+t b\) of [the actual unit-longitude result](poincare-r03-native-N2-both-onto-median-arcs-are-unit-longitudes-of-the-cut-solid-tori.md). Write \(D_0=pt-1\), \(A=p+t-2\), and \(s_0=a\mathbin{\cdot}b=\pm1\). If \(D_0\ne0\), the two phase knots in the actual reference \(\lambda\)-completion have equal rational surface self-framing, and the magnitudes of their self-framing and mutual rational linking are all \(|A/D_0|\). If \(A=0\) in the genuine chart, the actual original completion is surgery with the marked reciprocal coefficients on a genuine algebraically split three-component link in standard \(S^3\). This does not identify the positioned three-component link or any individual phase knot.

## 1. Compare the same two actual surgery tubes at every integer phase

The genuine reference exterior is the [marked solid-torus sum with its genus-one completion](poincare-r03-native-N2-both-onto-zero-reference-is-a-marked-solid-torus-sum-with-a-lens-space.md). Its actual reference \(\lambda\)-fill is the genuine genus-one manifold \(Y_0=L\) of order \(|D_0|\): the old \(\lambda\) meets \(\rho=\ell\) once by the [marked stable-degree calculation](poincare-r03-native-N2-all-two-reference-turn-exteriors-have-exact-integral-first-homology.md), and filling that true solid-torus summand at a distance-one meridian gives the standard \(S^3\) summand. In particular \(Y_0\) is a rational homology sphere when \(D_0\ne0\); it is not an auxiliary unmarked lens chosen to match the order.

The two real phase surgeries are on the two actual disjoint cap-front tubes, in the interior of the marked reference exterior. The original old cusp and the actual \(\lambda\) cap are off both supports. The actual annular-rectangle regluing comparison, used on each disjoint support in [the genuine two-turn construction](poincare-r03-native-N2-both-onto-matched-reference-turns-have-a-symmetric-original-fill.md), §3, gives filling slopes \(m_i+\epsilon_i n_i l_i\) in these true tubes, where \(m_i\) is the positively oriented meridian of the oriented knot \(K_i\), \(l_i\) its oriented surface parallel in the carried framing, and \(\epsilon_i\) is a fixed sign for that local convention. This local surgery law does not require a symmetry or equal exponents. It is the same pair of knots and the same two framed parallels for every \((n_+,n_-)\), and drilling them and performing the fixed old \(\lambda\) cap commute. Thus the actual \(\lambda\)-filled two-phase manifolds are the two specified surgeries on \(K_+\cup K_-\subset Y_0\).

Let \(f_i=\operatorname{lk}_{\mathbb Q}(K_i,l_i)\), the actual rational self-framing of this surface parallel. Let \(d=\operatorname{lk}_{\mathbb Q}(K_+,K_-)\), with the actual orientations. In rational meridian coordinates of the genuine two-component exterior \(Y_0\setminus \nu(K_+\cup K_-)\), the two oriented parallels have respective rows \((f_+,d)\) and \((d,f_-)\). This is the standard rational homology/linking pairing: identify rational first homology by rational linking with the two actual knots, which takes each meridian to its coordinate vector. A pushed longitude has the same linking with the other component as its actual knot, by their parallel annulus. Hence the normalized rational relation determinant for the two slopes is the explicit polynomial
\[
 F(n_+,n_-)
   =1+\epsilon_+f_+n_++\epsilon_-f_-n_-
      +\epsilon_+\epsilon_-(f_+f_--d^2)n_+n_-.
\]

For clarity the precise order factor here is \(|D_0|\), even if the individual knots are nonzero in the lens-space torsion group. For the actual drilled link exterior the excision sequence, using \(H_2(Y_0;\mathbb Z)=0\), gives an exact injection of the free rank-two meridian group into its first homology, with quotient \(H_1(Y_0;\mathbb Z)\). Thus the order after killing the original meridians is \(|D_0|\). Comparing any other full-rank pair of slope columns relative to that meridian basis multiplies this order by the absolute determinant over \(\mathbb Q\): quotient the actual drilled first homology by its finite torsion, compare indices in the resulting rank-two lattice, and then restore the same torsion factor (neither full-rank relation subgroup contains nonzero torsion). A singular relation matrix gives positive free rank. Thus the actual filled order is \(|D_0|\,|F|\), with order recorded as zero when the homology is infinite.

## 2. Coefficient comparison and the actual split reference case

By the [exact integral phase-homology calculation](poincare-r03-native-N2-all-two-reference-turn-exteriors-have-exact-integral-first-homology.md), §§1–2, the same actual \(\lambda\)-filled order is
\[
                         |D_0-s_0 A(n_++n_-)| ,
\]
again with zero denoting positive rank. Hence on the whole integer grid
\[
                    |F(n_+,n_-)| =
           \left|1-\frac{s_0A}{D_0}(n_++n_-)\right|.
\]
Squaring gives a polynomial identity (a polynomial vanishing on every integer pair is zero). The constant terms are both one, so the polynomial \(F\) is exactly the displayed linear factor, not its negative. In particular
\[
       \epsilon_+ f_+=\epsilon_- f_-=-s_0A/D_0,\qquad
                          f_+f_-=d^2 .
\]
If \(A=0\) these identities give \(f_+=f_-=d=0\); otherwise the product of the two self-framings is nonnegative and their common nonzero magnitude forces them to be equal, of absolute value \(|A/D_0|\), and gives the same magnitude for \(d\). This conclusion keeps both local signs explicit; it is not inferred by comparing only one arbitrary phase.

In the genuine coefficient-zero case \((p,t)=(0,2)\) or \((2,0)\), so \(|D_0|=1\). The reference exterior is the real solid torus and the actual \(Y_0\) is standard \(S^3\), by its genus-one distance-one filling. The actual old \(\lambda\)-core \(U\) in this sphere is an unknot, since it is the core of one of the two genuine solid tori of that standard genus-one splitting. Its actual meridian is \(\lambda\) and its actual zero longitude is \(\ell\), the winding-detecting homology marking of its real exterior. The phase knots are already disjoint from \(U\), and both have linking zero with \(U\) by their true stable degree zero in the reference exterior. Between themselves their linking and their two carried surface self-framings are zero by the preceding coefficient calculation. Consequently the three **actual embedded components** \(U,K_+,K_-\) form an algebraically split link in this genuine standard sphere. The original filling is precisely simultaneous surgery with slopes
\[
       m_U+\delta k\,\ell_U,\qquad
       m_++\epsilon_+n_+\ell_+,\qquad
       m_-+\epsilon_-n_-\ell_-,
\]
where now each \(\ell_i\) is its true zero longitude, \(m_U=\lambda,\ \ell_U=\ell\), and a zero integer gives meridian filling. The first equality uses \(\mu=\delta\lambda+k\ell\) and \(\delta=\pm1\), keeping the actual slope up to its harmless overall sign. There is no assumed vanishing of the higher link invariants and no recognition from these linking numbers alone.
