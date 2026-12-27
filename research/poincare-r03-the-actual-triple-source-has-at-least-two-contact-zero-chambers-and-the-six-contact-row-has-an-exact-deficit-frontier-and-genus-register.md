# The actual triple source has at least two contact zero chambers and the six-contact row has an exact deficit, frontier and genus register

**R644 — arbitrary-contact physical distribution, with a necessary six-contact specialization.** Supply the actual simple-threefold projection \(p:Q\to S^3\) from an oriented irreducible integral homology sphere, literal ramified unknot \(R\) and singleton \(J\), original known ball \(B\) containing \(R\) and a genuine spanning disk, and its genuine fixed-projection lexicographic minimum \((b,t,I)\). Work in the actual nonempty triple-bearing row \(t>0\). Let \(\kappa_F=4\chi(F)-c_F\) for each actual old normalized face, with \(c_F\) its true corner multiplicity. Write \(P\) for the positive-curvature sum and \(D=D_1+D_M+D_3\) for the negative-curvature deficit separated into low, middle and high faces, as in the [actual source deficit theorem](poincare-r03-the-actual-source-type-tree-has-an-exact-curvature-deficit-budget-and-a-spherical-extreme-star-in-the-zero-and-one-deficit-four-contact-rows.md), @13:54:06.854303Z. In particular \(P-D=8,\ D\le3b-8\), so \(b>0\).

For a genuine zero-sheet target chamber \(N\), let \(r_N\) be its true number of singleton contacts, \(K_N\) the signed old low-face curvature on its actual boundary, \(T_N\) its true number of target triples and \(g_N\) its connected boundary genus. There are at least **two distinct** actual contact-bearing zero chambers. Moreover
\[
\boxed{\quad
K_N\ge8+D_3+D_M-3(b-r_N),\qquad
\sum_{N:\ r_N>0} K_N\ge8+D_3+D_M .
\quad}
\tag{1}
\]
Each contact-bearing zero chamber has a positive even \(r_N\), and there are at least \(\lceil(8+D_3+D_M)/8\rceil\) actual contact-bearing spherical zero boundaries. These assertions apply for arbitrary supplied \(b\); no uniform bound on the number of triples or an existence theorem for a small-contact presentation is asserted.

When \(b=6\), the following sharper necessary physical restrictions hold.

* The genuine contact-bearing zero chambers have contact partition \(4+2\) or \(2+2+2\). Every actual four-contact zero chamber is spherical. Every two-contact zero chamber has genus at most one; if toroidal, it must have \(T_N\le4-D_3-D_M\). In particular if \(D_3+D_M\ge6\), all contact-bearing zero chambers are spherical; if \(D_3+D_M=10\), there are exactly three, with two contacts on each.
* The genuine deficit pairs \((D_3,D_M)\) and the genuine third-coordinate frontier Euler characteristics satisfy the table
\[
\begin{array}{c|c|c|r|r|r}
D_3&D_M&\text{upper bound on }D_1&\chi(\Sigma_B)&\chi(\Sigma_C)&\chi(\Sigma)\\\hline
0&0&10&-2&0&-2\\
4&0&6&0&0&0\\
8&0&2&2&0&2\\
2&4&4&1&-1&0\\
6&4&0&3&-1&2\\
0&8&2&2&-2&0
\end{array}
\tag{2}
\]
Here \(\Sigma\) is the true both-other-inside membership frontier of the unchanged projection, cut into its actual old-inside and old-outside pieces \(\Sigma_B,\Sigma_C\). In the two rows of total \(\chi(\Sigma)=2\), there is one genuine sphere component, with either four or six real \(R\)-hits, and the others are tori. In the four rows with \(D_3+D_M\ge6\), there is no closed inside sphere and at least \(\chi(\Sigma_B)\) actual disjoint embedded proper inside disks each with positive even \(R\)-hit count. The fifth row, \((D_3,D_M)=(6,4)\), has exactly three two-hit inside disks, all other inside pieces annular or toroidal and ramification-free, and exactly one negative-Euler-characteristic outside component, of Euler characteristic \(-1\). No other negative-Euler-characteristic outside components occur in that row.
* Every actual full-three target chamber has boundary genus zero or one. Every actual zero target chamber has boundary genus at most two. The only remaining possible genus-two extreme boundary is a **contact-free zero chamber** in the row \(D=D_1=10,\ D_3=D_M=0\), with precisely two true boundary triples. All old positive curvature in that row is carried by six true one-contact low monogons. If such a genus-two zero chamber occurs, its low faces use the entire negative deficit. These genus assertions concern actual embedded extreme closures, not their unknown higher-sheet banks.

The finite positive-curvature disk count possibilities for \(b=6\), including the elementary \(D=0\) deletion of all zero-corner disk rows, are given in section 2. All lists are necessary, not occurrence claims. In particular there is no conclusion that every listed row admits a true immersion.

## 1. Actual contact distribution and the single-zero-chamber obstruction

Recall the [actual extreme Euler register](poincare-r03-the-actual-extreme-chamber-euler-register-forces-a-mod-eight-curvature-balance-and-recognizes-both-contact-bearing-four-contact-zero-balls.md), @13:59:24.183721Z. Its genuinely embedded connected extreme chamber boundaries have
\[
8(1-g_N)=T_N+K_N \quad(N\text{ zero or full-three}).
\]
The true low faces are assigned to their unique adjacent zero chamber through their actual connected smooth interiors. Each real singleton contact has its own distinct projected true transverse lower-knot intersection, and conversely each such intersection on a zero boundary comes from that actual old singleton contact. The connected embedded closed extreme boundary separates in the known lower sphere, so its total contact count is even. The total over all zero boundaries is the actual \(b\).

Every genuine positive-curvature face is a branch-bearing low disk, and its positive term is at most three times its actual contact count. Indeed its possible positive values are \(4,3,2,1\) for respectively \(0,1,2,3\) corners, with minimum actual contact costs \(2,1,2,1\) by the [actual disk parity and curvature theorem](poincare-r03-an-actual-ramified-unknot-triple-boundary-has-no-self-ending-through-arc-or-self-corner-digon-and-an-exact-disk-curvature-register.md). Thus at most \(3(b-r_N)\) actual positive curvature can be allocated outside a selected zero chamber \(N\). Its negative curvature is a subset of that genuine low deficit \(D_1\). This proves the first inequality (1), since \(P-D_1=8+D_3+D_M\). The sum over contact-bearing zero chambers includes every actual positive face and subtracts at most \(D_1\), proving the second. For a spherical component \(K_N\le8\); for any positive-genus component \(K_N\le0\), since \(T_N\ge0\). The stated lower bound on the number of contact-bearing spheres follows.

Suppose all genuine contacts were on one zero chamber \(N\). The first inequality gives \(K_N\ge8+D_3+D_M\); the exact connected-boundary Euler identity gives \(K_N+T_N\le8\). Equality forces \(T_N=0,\ g_N=0,\ D_3=D_M=0\), and all actual low negative curvature allocated on that same \(N\). Here every actual nonzero-curvature old face is incident to \(N\): all positive faces are contact-bearing, and all negative faces must now be low and on \(N\). All faces incident to \(N\) are cornerless because \(T_N=0\). Consequently every actual old face with a true positive number of corners has \(\kappa_F=0\). It is a genuine disk quadrilateral, since its actual normalized surface is planar with boundary and a nondisk cannot have \(\chi>0\).

Choose any actual connected triple-bearing component of the old singular graph on \(S=\partial B\). A small real regular neighborhood of that component in the old sphere can be taken disjoint from every other graph component and isolated old double circle. Each genuine boundary circle of this neighborhood follows an actual side of a normalized graph arc and some actual triple sector turn, hence it has positive corner count. Indeed the selected component has vertices and every edge of that component has one of its true vertex ends; a cornerless annular boundary would follow a separate isolated no-vertex component. Each indicated rim must therefore abut an actual normalized old face with corners, hence a disk quad. Different rims abut different disk faces because each such face has only one genuine boundary rim. Adjoining all these genuine disk faces to the selected connected graph neighborhood gives a compact embedded closed connected subsurface of the original sphere, necessarily the whole sphere. Thus there is no isolated old singular circle anywhere. This is the exact graph-neighborhood argument of the [small-contact theorem](poincare-r03-an-actual-contact-minimum-homology-sphere-ramified-unknot-chart-with-at-most-four-contacts-must-have-two-branch-bearing-monogons-or-be-known.md), without using its value \(b\le4\).

But \(P\ge8\) and every actual positive-curvature face in the supposed single contact chamber is cornerless. Any such genuine disk has one cornerless rim; this is an actual lift of an isolated double circle (the nonempty triple chart excludes an unbounded empty type graph). This contradicts the preceding graph-neighborhood conclusion. Hence there are at least two actual contact-bearing zero boundaries. No assumption of their having spherical boundaries was needed to prove the contradiction.

For \(b=6\), evenness and the two-chamber minimum give exactly the two possible positive partitions stated above. A genuine contact chamber with \(r_N=4\) has \(K_N\ge2+D_3+D_M>0\) by (1), hence is spherical. A genuine two-contact chamber has \(K_N\ge-4+D_3+D_M\ge-4\); thus its genus is at most one, and in the torus case \(T_N=-K_N\le4-D_3-D_M\). This proves the first bullet. In particular when \(D_3+D_M=10\) the required sum of contact-bearing spherical boundaries is at least three, by (1), and \(b=6\) allows only three with two contacts each.

## 2. Exact necessary six-contact numerical rows

For actual positive disks put \(d_j=\#\{F:\kappa_F>0,\ c_F=j\}\), \(0\le j\le3\). The minimum actual contact costs and their exact positive terms imply
\[
 2d_0+d_1+2d_2+d_3\le6,\qquad
 D=4d_0+3d_1+2d_2+d_3-8\ge0.
\tag{3}
\]
There are no possible \(D>10\). For \(D=0\), every old face with corners is a disk (positive curvature or zero curvature), since genuine positive curvature belongs to disks and any other corner-bearing nondisk would have negative curvature. The same genuine source graph-neighborhood argument of section 1 seals the sphere and excludes isolated circles. Hence \(d_0=0\) in this row. The resulting exact finite necessary count vectors are shown below, each four-digit string being the ordered tuple \((d_0,d_1,d_2,d_3)\):
\[
\begin{array}{c|l}
D&\text{vectors}\\\hline
0&0105,\ 0113,\ 0121,\ 0202,\ 0210\\
1&0203,\ 0211,\ 0300,\ 1102,\ 1110,\ 2001\\
2&0204,\ 0212,\ 0220,\ 0301,\ 1103,\ 1111,\ 1200,\ 2002,\ 2010\\
3&0302,\ 0310,\ 1201,\ 2100\\
4&0303,\ 0311,\ 0400,\ 1202,\ 1210,\ 2101,\ 3000\\
5&0401,\ 1300\\
6&0402,\ 0410,\ 1301,\ 2200\\
7&0500\\
8&0501,\ 1400\\
10&0600
\end{array}
\tag{4}
\]
For an elementary independent enumeration, first choose \(a=d_0\in\{0,1,2,3\}\), then \(c=d_2\in\{0,\ldots,3-a\}\), then \(m=d_1\in\{0,\ldots,6-2a-2c\}\), and finally \(n=d_3\in\{0,\ldots,6-2a-2c-m\}\); record the tuple exactly if \(4a+3m+2c+n-8\ge0\), discarding \(a>0\) at \(D=0\) by the preceding argument. This gives the displayed 41 rows, with no \(D=9\). Equation (4) is an arithmetic necessary list with one geometric deletion, not a claim of realizability or of absence of further obstructions.

The exact extreme balance gives \(2D_3+D_M\equiv0\pmod8\). The high deficit \(D_3\) is nonnegative even (genuine high faces branch-free, even corner parity), the middle deficit \(D_M\) is a nonnegative multiple of four, and \(D_3+D_M\le D\le10\). Testing \(D_M=0,4,8\) gives precisely the six pairs in (2): for \(D_M=0\), \(D_3=0,4,8\); for \(D_M=4\), \(D_3=2,6\); for \(D_M=8\), \(D_3=0\). In each such pair the actual \(D_1=D-D_3-D_M\), nonnegative, must also satisfy the bound displayed in (2).

## 3. Actual frontier Euler and disk consequences

The [general actual third-coordinate frontier theorem](poincare-r03-the-actual-third-coordinate-frontier-has-a-componentwise-contact-curvature-budget-and-canonical-inside-disk-count-for-arbitrary-contact-minima.md), @15:50:51.561235Z, uses the *contact* curvature shortfall, which is different from the negative low-face deficit \(D_1\) of this note. Denote that shortfall by
\[
 E_1=3b-\sum_{\mathrm{low}}\kappa(F)=3b-(P-D_1)=3b-8-D_3-D_M.
\]
The theorem proves for the genuine embedded third-coordinate frontier and its true cuts
\[
\begin{split}
 \chi(\Sigma_B)&=\frac b2-\frac{E_1}2=4-b+\frac{D_3+D_M}2,\\
 \chi(\Sigma_C)&=-\frac{D_M}{4},\\
 \chi(\Sigma)&=4-b+\frac{D_3}2+\frac{D_M}4.
\end{split}
\tag{5}
\]
Substitution of \(b=6\) gives the last three columns of (2). It also proves every closed sphere in \(\Sigma\) carries at least four actual \(R\)-hits. Since the total is six there is at most one such sphere, while every other orientable closed component has nonpositive Euler characteristic. Thus total Euler characteristic two forces one sphere and only tori otherwise. The transverse hits of a separating closed surface are even (the source is an integral homology sphere), so its actual count is four or six. No assertion of essentiality of that sphere or of the tori is made.

The same actual frontier theorem proves every closed inside sphere has at least six actual \(R\)-hits, every inside disk at least two, that these inside hit counts are even, and no outside disk or sphere. We now observe an extra obstruction to a closed inside sphere when \(b=6\) and \(D_3+D_M\ge6\). Such an inside sphere would contain all six actual hit points. It can have no carried actual corner-bearing low piece: at every true low corner the lifted ordered other-coordinate relation has one genuine \(\alpha\) side and one genuine \(\beta\) side on its boundary. In the true inside \(\alpha\)-gluing, the \(\beta\) side remains a genuine boundary interval on the old sphere, by the actual third-coordinate local charts. A closed inside component has no such interval. In particular every actual low face carrying a contact of this sphere is cornerless: its corresponding picked actual branch cover of the low normalized face is a genuine connected covering with the true simple branch extensions, meets every actual boundary component of that face by proper covering continuation, and a corner-bearing face would furnish such a genuine lifted \(\beta\) interval. The six actual ramified hits correspond one-to-one to the original singleton contacts. Thus every contact is on a cornerless old low face. Every positive-curvature face is among the contact-bearing faces, now a zero-corner disk of curvature four with at least two contacts. It follows that \(P\le2b=12\), giving \(D=P-8\le4\), contrary to \(D\ge D_3+D_M\ge6\).

In those four rows of (2) with \(D_3+D_M\ge6\), \(\Sigma_B\) has no closed sphere; its only possible positive Euler terms are genuine proper disks. Therefore at least \(\chi(\Sigma_B)\) such disks occur, with positive even actual \(R\)-hit counts. They are genuine disjoint embedded cuts by the earlier frontier, not independently selected immersions. In the \((D_3,D_M)=(6,4)\) row the genuine contact shortfall \(E_1=0\), so the earlier saturation theorem gives exactly \(b/2=3\) two-hit disks, all other inside pieces ramification-free annuli or tori. The outside contributions are all nonpositive, and sum to \(-1\); thus exactly one component has Euler characteristic \(-1\), all others zero. This includes any genuine isolated seams, rather than assuming \(I=0\). The analogous topology for the other deficit pairs is not automatic.

## 4. Excluding the apparent higher-genus extreme rows with cornerless deficit

For an actual extreme chamber of either type the exact Euler identity yields \(8(1-g_N)=T_N+K_N\ge-D\ge-10\), so \(g_N\le2\). A high genus-two boundary would require its local negative deficit \(8+T_N\), since no high face has positive curvature. But \(D_3\le8\) by (2). Thus the only apparent high genus-two row has \(D_3=8,\ D_M=0,\ T_N=0\), with every true high deficit allocated to that chamber's cornerless old high faces. We show that even this row is impossible.

Use the genuine [type-circle tree and saturation theorem](poincare-r03-the-actual-source-type-tree-has-an-exact-curvature-deficit-budget-and-a-spherical-extreme-star-in-the-zero-and-one-deficit-four-contact-rows.md), §2 and its marked degree/channel prerequisites. A genuine middle cluster with positive true channel count and vanishing middle deficit has only positive-weight actual rims. An inactive middle cluster has degree two when its deficit vanishes, by the exact formula \(4(d_H-2)-2q_H\) with \(q_H=0\); both its rim weights are zero. The only cornerless actual type circles are the actual isolated old double preimage circles. Thus the subgraph of the actual finite type tree formed by edges of weight zero is a forest. For a nonempty component there must be at least two degree-one vertices in that subgraph. Such a vertex must be an actual cornerless extreme disk or a mixed extreme nonleaf (an extreme vertex having some incident weight zero and some positive weight) with exactly one zero-weight edge. Indeed the inactive middle vertices have two zero edges, active middle vertices none; a completely cornerless extreme vertex has its whole actual degree in the zero subgraph. The genuine branch-free old disk minimum excludes all cornerless high disks and all contact-free cornerless low disks.

In the proposed high genus-two row, \(D\) is either 8 or 10 by (4) and \(D_1=D-8\). All high negative-curvature faces are cornerless, and no high mixed nonleaf is possible: any with positive corners has strictly negative curvature, which would be outside the indicated cornerless chamber. If \(D=8\), \(D_1=0\), so no low mixed nonleaf is possible either, and there is at most one actual cornerless low disk by (4). If \(D=10\), there are six one-contact monogons and no cornerless disk; all other actual low faces are branch-free. With \(D_1=2\), at most one low mixed nonleaf exists: its negative curvature \(4(d-2)+c\) is at least two by the branch-free even corner count \(c>0\), and degree \(d\ge2\). In either case there is at most one possible degree-one vertex in the zero-weight forest. But the genuine cornerless genus-two high boundary consists of actual cornerless facets and isolated seams; it has at least one true rim since the actual old faces have boundary in the nonempty triple chart. Thus the forest has a nonempty edge component, requiring at least two degree-one vertices, a contradiction. Hence no actual high genus-two boundary occurs.

For an actual genus-two zero chamber, its local negative deficit is \(8+T_N+P_N\), where \(P_N\ge0\) is its own total positive low curvature. Thus \(D_1\ge8\). By the six mod-eight pairs and \(D\le10\), necessarily \(D_3=D_M=0\) in that row; also \(D=8\) or \(10\) by (4). Such a genus-two boundary is contact-free by section 1, so \(P_N=0\), and its actual \(T_N\) is even. The bound \(8+T_N\le10\) leaves zero or two true triples.

In the case \(T_N=0\), exactly eight units of negative low deficit belong to its cornerless faces. As just proved, the zero-weight forest must have two degree-one vertices in any nonempty component, and the actual cornerless chamber supplies an edge. Here every mixed low nonleaf must be outside the selected cornerless chamber; only \(D-8\le2\) units of negative low deficit are available there. All high deficits are zero, so no high mixed nonleaf occurs. At \(D=8\) equation (4) gives at most one cornerless disk and no mixed low nonleaf. At \(D=10\) all six contacts are on genuine one-contact monogons, hence there is no cornerless disk, and the remaining budget two allows at most one branch-free mixed low nonleaf. Again the forest lacks the required two terminal vertices. Thus this zero-triple genus-two case is impossible.

The actual two-triple genus-two zero case requires the full ten low deficit units; the six one-contact monogons of the only \(D=10\) vector lie outside that contact-free chamber, and every negative low-face unit is incident to that chamber, as asserted. We do not deduce that such a chart is possible, or exclude that last positive-genus row. \(\square\)
