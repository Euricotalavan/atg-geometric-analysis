# The actual six-turn old rims have Seifert determinant minus 272 and exact independent Casson drift

Keep the actual **old** six-turn rim link \(c,d\) in its known \(S^3\) seed, not the native knot. Both true old knots have the normalized Alexander polynomial
\[
                  \Delta_c(t)=\Delta_d(t)=1-272(t+t^{-1}-2).
\]
Let \(Y(r_c,r_d)\) be the actual closed recipient of the independent old reciprocal slopes \(\mu_i+r_i\ell_i\) for \(i=c,d\), \(r_c,r_d\in\mathbb Z\), including the meridian when \(r_i=0\). In the signed Casson convention in which the \(+1/r\) knot surgery increment is \(r\Delta''(1)/2\), the true integral homology sphere recipient satisfies
\[
                         \lambda(Y(r_c,r_d))=-272(r_c+r_d).
\]
This is an exact oriented marked surgery formula, not a claim about native fillings or the existence or density of compact representations. In the earlier opposite paired powers the actual denominators were \(r_c=\epsilon j,\ r_d=-\epsilon j\), so that family is Casson zero, as expected.

## 1. The actual old chain realizes the Seifert pairing

Use the true northern fan \(u_0,\ldots,u_7\) and the physical genus-three known-sphere equatorial Heegaard splitting from the [actual joint marked seed](poincare-r03-the-actual-known-sphere-hyperelliptic-level-has-a-commuting-isolated-action-and-an-exchanged-diskbusting-pair.md) and [actual native-tube comparison](poincare-r03-the-actual-joint-symmetric-sphere-seed-has-an-unknot-native-tube-and-a-torelli-moved-diskbusting-zero-side-pair.md). On the genuine branch level put \(w_i=[u_i u_{i+1}]\) in \(H_1\), using the same chosen northern sheet, with subscripts mod eight. This is the oriented core lift of the interval between the two adjacent real branch points: the based positive disk circle is the product of those two consecutive fan meridians, and each of its two lifts is parallel to the core of the real two-point annulus. The northern access into that small disk fixes the lift and its orientation. The two actual intervals sharing one endpoint yield transverse lifted circles at their unique common point; nonadjacent intervals give disjoint circles. The adjacent algebraic signs are all the same, as follows in the local square-coordinate chart at each common endpoint. Orient the real equatorial interval consistently in its cyclic direction, and use the northern open half-plane where the fan sheet is unbranched. On that sheet the north side of a positively oriented small disk boundary runs from the forward endpoint to the backward endpoint. The two arcs adjacent at a point therefore have tangents respectively along the lifted backward ray pointing out and the lifted forward ray pointing in. The local square map identifies these with the same ordered transverse axes at every endpoint. Choose the overall sign of the symplectic form so that \(\omega(w_i,w_{i+1})=1\); the opposite convention only changes the overall sign of the calculation and does not change either determinant.

In particular \(w_0,\ldots,w_5\) give an integral basis: their skew tridiagonal pairing with successive entries \(+1\) has determinant one, so they have index one in the actual rank-six unimodular surface lattice. The actual even-interval rims \(w_0,w_2,w_4\) bound true meridians on \(A\), and the odd-interval rims \(w_1,w_3,w_5\) on the other real bank \(B\), by the lifted actual bridge disks. These triples are exactly the two Lagrangians \(L_A,L_B\): they lie in the respective rank-three kernels and are the displayed direct-summand bases. Thus the \(L_B\) component \(a_B\) of an actual homology vector keeps exactly its odd positions in this true basis.

For cycles \(a,b\) on the real level, the form \(V(a,b)=\operatorname{lk}(a^+,b)\) with \(a^+\) pushed toward \(A\) depends only on their level classes. It vanishes for \(a\in L_A\), since the pushed cycle has an actual bounding chain on the \(A\) side, and for \(b\in L_B\), by a bounding chain on the other side and linking symmetry. The difference of the two push-off orders is the actual oriented surface intersection, up to the common normal convention, by the collar crossing calculation. Therefore \(V(a,b)=\omega(a_B,b)\) in one common sign choice. Changing that common sign or changing to the other surface normal does not change the determinant on a genus-one page. Restricting this form to either true old rim page gives its physical genus-one Seifert form, since both actual pages sit as subsurfaces of the common old Heegaard level.

## 2. The exact actual two Seifert determinants

The [actual old-rim link comparison](poincare-r03-the-actual-six-turn-rim-link-is-hyperbolic-and-its-long-fillings-have-strong-distance-exactly-two.md#1-the-actual-three-cut-surfaces-and-all-relative-subgroup-intersections) gives the two genuine disjoint genus-one pages, with based even word bases \((u_3u_2,u_4u_2)\), \((u_7u_6,u_0u_6)\) **before** the actual six signed fan turns. Transport these four based words by the actual signed Artin moves \(H=[1,1,-2,1,4,-3]\); the upper transport is the lift keeping the chosen northern access. It is the very transport of those actual pages, not a change of one of the bank markings.

To read each genuine even word in the true integral basis, put \(g_i=[u_i u_0]\) and \(g_0=0\). Then \(w_i=g_i-g_{i+1}\), and the genuine sphere product gives \(w_0+w_2+w_4+w_6=0\). Thus \(g_i=-\sum_{k<i}w_k\), with \(w_6=-w_0-w_2-w_4\). Pairing adjacent symbols in an even word reads the alternating sum of the corresponding \(g_i\); the signs of the point symbols are ignored only here, because in this actual branched-sphere orbifold group each point meridian has square one. This uses the exact genuine global sphere relation, not an arbitrary abelianization of a free diagram.

The [immutable exact transport and integral pairing replay](poincare-r03-actual-six-turn-old-rim-seifert-matrix-replay.js) gives the following actual \(w_0,\ldots,w_5\) coordinates and Seifert forms (up to the common sign convention in §1):
\[
\begin{array}{c|c|c|c}
 &\text{first page class}&\text{second page class}& V\\ \hline
c &(2,2,0,2,1,1)&(4,2,8,-4,-2,3)&
             \begin{pmatrix}-3&-10\\-11&54\end{pmatrix}\\[2pt]
d &(1,1,0,2,2,0)&(12,9,8,8,8,6)&
             \begin{pmatrix}3&-4\\-5&-84\end{pmatrix}
\end{array}
\]
Each pairing is \(+1\), and both determinants are \(-272\). The genuine genus-one Seifert matrix formula is \(t^{-1}\det(tV-V^{T})\); its value at \(t=1\) is \(1\), and its two outside coefficients are the displayed determinant. This proves the claimed exact normalized polynomials and \(\Delta_i''(1)/2=-272\).

## 3. The genuine boundary-link surgery and exact slope signs

The two actual pages in §2 are disjoint including their collars, so \(c\cup d\) is a genuine boundary link. Its actual linking number is zero, and each stated reciprocal slope kills just its real meridian class in the first homology of the two-component exterior. Hence the single and double recipients in the following formula are integral homology spheres. [Lescop, *Surgery formulae for finite type invariants of rational homology 3-spheres*, Theorem 4.1, physical p.8](https://arxiv.org/pdf/math/0703347#page=8) gives vanishing of the degree-one alternating surgery sum for a genuine two-component boundary link: use \(n=1,\ r=2\) and apply the degree-one Casson weight. Thus the actual double-surgery Casson invariant is the sum of the two single-surgery Casson invariants minus that of the unsurgered known sphere. Equivalently, surgery on one old component does not alter the other component's actual Seifert linking form: its real page and push-offs are off the first component's disjoint spanning page, and their linking can be computed by chains in the complement of that component.

The same reference's actual signed knot surgery formula (Introduction, physical p.4) uses \((q/p)\Delta''(1)/2\), with the lens correction zero at \(p=1\). Therefore the two genuine slopes \(1/r_c,1/r_d\) give \(-272 r_c,-272 r_d\) in this same fixed orientation and the known unsurgered \(S^3\) contributes zero. If one \(r_i=0\) the actual meridional fill restores precisely the old deleted neighborhood, and the one-knot formula already gives this case. This proves the exact signed formula without assigning an orientation to an unmarked knot or assuming a particular Casson behavior of unpaired powers. ∎
