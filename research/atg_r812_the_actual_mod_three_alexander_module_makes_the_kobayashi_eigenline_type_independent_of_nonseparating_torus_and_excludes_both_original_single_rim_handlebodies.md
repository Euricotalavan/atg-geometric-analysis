# The actual mod-three Alexander module makes the Kobayashi eigenline type independent of the chosen nonseparating torus and excludes both original single-rim handlebodies

R812. This strengthens the earlier conditional atoroidal and anannular exclusions: **neither atoroidality nor annulus classification of X is needed** for the actual single-rim bank obstruction. The decisive invariant is the rank-one mod-three cyclic Alexander MODULE, not its determinant alone.

Use these exact actual inputs:
- research/atg_r812_the_actual_classical_genus_three_bank_has_two_genuine_classically_embedded_genus_two_single_rim_cut_banks_and_the_original_singly_longitude_partners_are_their_actual_handlebody_caps.md @03:54:19.326161Z11593B;
- research/atg_r811_the_actual_nonzero_wrap_four_leaf_torus_cut_is_an_irreducible_one_two_winding_link_exterior_and_remains_fixed_under_every_integer_partner_cap_twist.md @03:50:03.170090Z9546B;
- research/atg_r812_every_actual_kobayashi_adapted_genus_two_nonseparating_torus_with_the_wrap_four_Alexander_order_has_primitive_eigenline_distance_three.md @04:04:25.913644Z10040B.

**Portable torus-invariance theorem.** Let Y be an actual connected closed oriented 3-manifold with \(H_1Y=\mathbb Z\), and actual normalized integral primitive cyclic Alexander polynomial \(5-2(t+t^{-1})\). For ANY actual embedded orientable nonseparating torus T, the normalized cut inclusion pair \(A,A-I\) is of one of the two integral conjugacy types
\[
 A=\begin{pmatrix}2&k\\0&-1\end{pmatrix},\qquad k=0,1.
\]
The value \(k\in\{0,1\}\) (equivalently the distance one or three between its two actual primitive rational eigenline slopes) is independent of the actual choice of nonseparating torus T, including different nonisotopic tori. No hypothesis of atoroidality, uniqueness, or mutual disjointness of tori is used. 

**Actual source application.** In the genuine original nonzero-even wrap-four local-unknot row of the earlier actual genus-three classical cut \(Z=D\mid\widehat M\), let \(Z_i=Z[b_i]\) be either of the two single-rim cut banks. Then BOTH actual classically embedded genus-two banks \(Z_0,Z_1\) are NOT handlebodies. The original singly-longitude partners have actual HB2 caps on them, but their OTHER banks cannot also be HB2. No compressibility of those banks is asserted, and the original whole genus-three bank Z could still be HB3 with two nonprimitive rim attachments. Thus this is a genuine geometric-classical obstruction, not yet recognition of the original Q.

## 1. Literal cyclic cover with mod-three coefficients

Take any actual connected orientable nonseparating torus T in Y. Cutting it gives an actual connected compact bank B with two actual torus boundary copies. Integral MV for the true rejoining shows that the difference of their inclusions \(H_1T\to H_1B\) surjects: the map \(H_1Y\to H_0T=\mathbb Z\) is actual intersection with the genuine primitive dual class, hence an isomorphism. Moreover the target has rank at least two by the ordinary boundary symplectic half-lives pairing on a compact oriented manifold with two tori. This surjection from \(\mathbb Z^2\) is accordingly an integral isomorphism. In the actual resulting difference basis, the pair is \(A,A-I\). The actual infinite cyclic cover for the character given by that genuine torus cut is the genuine oriented chain of copies of B joined along actual torus faces. The true H₀ map of the chain over any field's Laurent ring is multiplication by \(t-1\) (both pieces connected), hence injective. Therefore the actual cyclic first homology over \(\mathbb Z[t,t^{-1}]\) and, independently, over \(R=\mathbb F_3[t,t^{-1}]\) is presented by the ACTUAL inclusion matrix pencil
\[
                         tA-(A-I).
\tag{1}
\]
Here the same integer matrices give the field-coefficient maps by the ordinary universal coefficient theorem on B,T, since their actual H₁ groups are free and connected. This is an actual module presentation; it is stronger than supplying only an order polynomial. In the integral presentation the determinant equals \(-2t^2+5t-2\): the actual polynomial has breadth two, and the determinant is degree at most two with value one at t=1. Therefore \(\det A=\det(A-I)=-2,\ \operatorname{tr}A=1\). As above select an integral primitive 2-eigenline generator and extend to an integral basis, giving triangular offdiagonal k modulo three; change sign of the second basis vector to leave k=0 or1. The primitive distance between the actual 2 and −1 eigenline slopes is one or three respectively.

Now use the actual module (1) with coefficients \(R\). Set \(s=2t-1\in R\) (equivalently a nonzero scalar multiple of \(t+1\) in characteristic three). Modulo three, both diagonal entries of A are 2 and those of \(A-I\) are 1. For type k=0 the actual presentation becomes \(\operatorname{diag}(s,s)\), so its actual cyclic homology module is
\[
                       R/(s)\ \oplus\ R/(s).
\tag{2}
\]
For type k=1 the presentation becomes
\[
                       \begin{pmatrix}s&t-1\\0&s\end{pmatrix}.
\]
The offdiagonal \(t-1\) is coprime to s (at t=-1 its residue is 1 in \(\mathbb F_3\)). Since R is a PID, the Smith form of this actual square presentation has first entry a unit (the gcd of all entries), second entry \(s^2\) up to unit (its determinant). Thus its actual cyclic module is
\[
                              R/(s^2).
\tag{3}
\]
Modules (2) and (3) are NOT isomorphic: quotienting each by multiplication by s yields an \(\mathbb F_3\) vector space of dimension two and one respectively. One may see this without Smith form as well by reducing the genuine presentation modulo s, which becomes the zero 2×2 matrix in type0 and a rank-one nilpotent matrix in type1. The dimension of \(H_1(\widetilde Y;\mathbb F_3)/(t+1)H_1(\widetilde Y;\mathbb F_3)\) is therefore a literal invariant detecting the type.

For a different actual nonseparating torus in the same Y, its class is primitive (a genuine loop crossing it once exists in its connected complement). In \(H^1Y=\mathbb Z\) it gives the SAME primitive cyclic character up to sign. The actual infinite cyclic cover is thus the same cover, and its generator of deck translation is either the same or inverse. Reversal sends \(t+1\) to \(t^{-1}+1=t^{-1}(t+1)\), a unit multiple of itself, so the detecting vector-space dimension is unchanged. This proves the actual torus-invariance theorem even for unrelated intersecting nonseparating tori. No assumption on the torus being geometrically unique was used.

## 2. No genuine genus-two Heegaard manifold in type zero

Suppose Y also has a genuine genus-two Heegaard splitting and contains a genuine nonseparating incompressible torus. Use the precisely marked Kobayashi theorem from the third cited proof, with the actual classical two-bridge link plus two pushed-meridian surgeries on its selected literal torus cut. In the present actual polynomial row that proof forces the chosen incompressible nonseparating torus's primitive eigenline distance THREE, hence its normalized integral type k=1. That proof is not an assertion that the selected torus is isotopic to any other torus. By §1 no isotopy is needed: all actual orientable nonseparating tori in Y have the same type, so Y cannot contain ANY such torus of type k=0. This conclusion holds regardless of JSJ tori, annuli, Seifert pieces, or relative knot embeddings. Genus at most one is also impossible when Y has the supplied incompressible torus and H₁=Z, since the only such genuine genus-one gluing with \(H_1=\mathbb Z\) is the known sphere product, whose fundamental group has no torus subgroup (genus zero is the known sphere). The conclusion uses the actual genus-two Heegaard splitting and the genuine incompressible-torus hypothesis, not just a rank-two presentation of its fundamental group.

## 3. Apply the true integer cap pencil with its actual fixed single-rim bank

Now return to the actual original nonzero-even wrap-four configuration, with original cut \(Z=D\mid\widehat M\) and its two true single-rim banks \(Z_i=Z[b_i]\). Fix either i. The true bank \(Z_i\) is classically embedded in a known sphere (two genuine exterior STs plus one arc tube form its actual complementary HB2), and each actual singly-longitude partner 
\[
                          Y_i(n)=D(b_i,a_j+n b_j)
\]
uses that SAME marked \(Z_i\) with a true genus-two handlebody cap \(H_i(n)\), as proved in the first cited exact theorem. The actual \(Z_i\) is unchanged when the integer n on the OTHER cap varies; this is not any assertion that the changed mixed Q remains simply connected.

Use the genuine leaf-torus integer twisting theorem, the second cited exact input. For EVERY integer n in this fixed-D pencil, \(Y_i(n)\) has a genuine orientable nonseparating incompressible torus and the same actual cut X up to the specified torus regluing. Its integral first homology remains \(\mathbb Z\) and its normalized primitive Alexander order remains \(5-2(t+t^{-1})\). The genuine port matrices in their actual new difference basis cycle their offdiagonal residues modulo three: if \(\ell\) is the true eigenline slope of eigenvalue \(\lambda=2\) or −1, the offdiagonal changes by \(-(\lambda-1)^2 k\) for a coherent signed integer change k of the other cap. Both 1 and 4 are invertible modulo three. Choose one real integer partner state in which the actual old leaf-torus type is k=0.

If the fixed actual \(Z_i\) were HB2, this particular true \(Y_i(n)\) would have a genuine genus-two Heegaard splitting using its actual two HB2 banks (and indeed genus exactly two by H₁ and the actual incompressible torus). But it contains the actual nonseparating torus of type0 selected by the real pencil, contrary to §2. Hence \(Z_i\) is NOT a handlebody. The reasoning is the same for the other original actual boundary label and gives the claimed BOTH-bank exclusion. There was no comparison of the separate varied simply connected sources or inference of a topological handlebody from homology.

This strengthens the earlier conditional exclusion @04:05:29.876691Z9742B and the later atoroidal annulus variant @04:13:53.816679Z16388B: those atoroidal hypotheses are now unnecessary for this specific conclusion. Their independent actual cable-space and torus uniqueness information may still be useful for other purposes. This theorem does not force an actual compression of either \(Z_i\) or the original Z, and does not identify arbitrary genus-three Heegaard cap sources. Independent hostile WHOLE requested, particularly the actual coefficient module (not determinant), reversal of the true cyclic generator, and dependence on the preceding real Kobayashi and cap-pencil constructions. No public or paid operations.