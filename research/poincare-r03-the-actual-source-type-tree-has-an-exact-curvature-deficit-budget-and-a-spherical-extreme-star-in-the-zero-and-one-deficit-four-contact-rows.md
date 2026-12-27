# The actual source type tree has an exact curvature-deficit budget and a spherical-extreme star in the zero- and one-deficit four-contact rows

**R639 — structural consequences of the actual marked contact/triple/isolated-double minimum.** Supply a genuine simple-threefold ramified-unknot projection of an irreducible oriented integral homology sphere \(Q\), a genuine known ball \(B\) containing the marked ramified knot and a real spanning disk, and the genuine fixed-projection lexicographic minimum \((b,t,I)\) of transverse singleton contacts, actual triple image points, and isolated double image circles. Work in the actual nonempty triple-bearing row \(t>0\). Use the genuine [type-circle tree](poincare-r03-the-actual-triple-source-type-circle-resolution-has-an-extreme-leaf-tree-and-excludes-middle-leaves-at-a-contact-minimum.md), its [actual corner flow](poincare-r03-the-actual-resolved-type-tree-carries-integral-singleton-contact-flow-supported-only-on-k0-edges.md), the [actual old-face disk curvature theorem](poincare-r03-an-actual-ramified-unknot-triple-boundary-has-no-self-ending-through-arc-or-self-corner-digon-and-an-exact-disk-curvature-register.md), and the [middle-cluster degree/channel theorem](poincare-r03-every-actual-middle-type-cluster-at-a-triple-minimum-has-a-sharp-degree-channel-budget-and-a-degree-three-paired-monogon-form.md). The latter retains the actual source corner multiplicities.

For each genuine old normalized face \(F\), write \(c_F\) for its actual triple corner occurrences, and define its signed curvature \(\kappa_F=4\chi(F)-c_F\). Let
\[
 P=\sum_F\max(\kappa_F,0),\qquad D=\sum_F\max(-\kappa_F,0).
\]
Here \(D\) is an integer **curvature deficit**, not a branch disk or a projection. Then
\[
 P-D=8,\qquad 0\le D\le3b-8 .
\tag{1}
\]
For each actual middle type-tree vertex \(H\), with degree \(d_H\) and actual channel count \(q_H\), its whole carried old-middle deficit is exactly
\[
 \delta_H=4(d_H-2)-2q_H\in4\mathbb Z_{\ge0}.
\tag{2}
\]
In particular the number of genuine active degree-three middle vertices is at most \(\lfloor D/2\rfloor\). An active vertex means \(q_H>0\). No upper bound on the total number of triples from \(b\), or on the lengths of zero-weight paths, is inferred.

If \(b\le4\) and \(Q\) is not the known sphere, the [actual small-contact theorem](poincare-r03-an-actual-contact-minimum-homology-sphere-ramified-unknot-chart-with-at-most-four-contacts-must-have-two-branch-bearing-monogons-or-be-known.md) gives \(b=4\), \(t>0\), and at least two real branch-bearing monogon disks. Write \(d_j\) for the number of true positive-curvature disk faces with exactly \(j\) genuine corners, \(0\le j\le3\). The exact list of remaining necessary count vectors (not a realizability list) is
\[
\begin{array}{c|c|c}
(d_0,d_1,d_2,d_3)&P&D\\\hline
(0,2,1,0)&8&0\\
(0,2,0,2)&8&0\\
(0,3,0,0)&9&1\\
(0,3,0,1)&10&2\\
(1,2,0,0)&10&2\\
(0,4,0,0)&12&4
\end{array}
\tag{3}
\]
In the \(D=0\) and \(D=1\) rows the actual type tree is a **single active middle vertex with only extreme disk leaves**; there are no isolated old double circles, \(I=0\). All genuine old middle normalized faces are quadrilateral disks. All high (label-three) faces are quadrilateral disks, and every low (label-one) face is a disk, with at most four corners in the \(D=0\) row and at most four except for one five-corner, one-contact disk in the \(D=1\) row.

In those two deficit rows all actual zero-sheet and full-three-sheet chambers have genuinely embedded **spherical** boundaries and are known balls in the independently known sphere. Every actual full-three chamber carries exactly eight true triples. Every actual zero-sheet chamber carries at most eight, with exactly two genuine contact-bearing zero chambers carrying two actual singleton contacts each. In particular \(t\) is a positive multiple of eight, the number of full-three chambers is \(t/8\), and the number of zero-sheet chambers is \(t/8+1\). The two true contact-bearing zero chambers have the following exact triple-count pairs:
\[
\begin{array}{c|c}
(d_0,d_1,d_2,d_3)&\text{number of true triples on those two boundaries}\\\hline
(0,2,1,0)&(2,6)\\
(0,2,0,2)&(2,6)\ \text{or}\ (4,4)\\
(0,3,0,0)&(2,6).
\end{array}
\tag{4}
\]
These are necessary physical chamber restrictions; they do not assert existence of a four-contact minimum, or remove all of these branch-bearing chambers.

## 1. Exact deficit decomposition and the six count vectors

At the genuine minimum every branch-free old normalized disk has at least four actual corners by the actual disk curvature theorem (including its nonempty singular graph hypothesis and the true branch-free digon move). A nondisk normalized old planar face has nonempty boundary and Euler characteristic at most zero. Thus positive curvature comes only from a genuine branch-bearing normalized disk with \(j=0,1,2,3\) corners. Its actual singleton contact count is positive and congruent to \(j\) modulo two, so the minimum contact costs for those four types are respectively \(2,1,2,1\). Its positive curvature is respectively \(4,3,2,1\). In particular each positive contribution costs at most three times its actual contact count, while all actual contacts lie on the old low faces. The exact old-sphere curvature identity gives \(\sum_F\kappa_F=8\). This proves (1), including the direction of the inequality.

For a genuine middle cluster the old carried faces are branch-free and have no positive curvature. The exact local counts of the cited degree/channel theorem give
\[
 \sum_{F\subset H}\chi(F)=\chi(H)+q_H,\qquad
 \sum_{F\subset H}c_F=2q_H,\qquad\chi(H)=2-d_H.
\]
Negating their summed curvature yields (2). Its divisibility by four uses the actual corner-flow parity \(q_H\equiv0\bmod2\), not any assumed integrality of projected seam cycles. The other pieces contributing to \(D\) are exactly the negative-curvature extreme faces. In particular if an extreme face is a type-tree vertex of degree \(d\ge2\), its own deficit is
\[
                       4(d-2)+c_F .
\tag{5}
\]
This includes every genuine incident rim-corner occurrence.

For an active degree-three middle vertex the cited exact pants description has \(q_H=2\) and one genuine \(k1\) rim with two corners. Its actual high-three neighbor is not a leaf, by the true branch-free disk digon obstruction. The full weight two of that rim is counted in the \(c_F\) term of (5) at that genuine high neighbor. For different active degree-three vertices their incident genuine \(k1\) edges are different edges of the actual marked tree. The corner occurrences thus remain distinct terms in (5), whether or not some of the vertices have the same high neighbor. Summing gives at least two units of high-face deficit per active degree-three middle vertex, proving the asserted bound.

Now suppose \(b\le4\) and the source is not known. The cited actual small-contact recognition gives \(b=4\), \(t>0\), \(d_1\ge2\). The precise curvature and minimum-cost formulas above give
\[
 2d_0+d_1+2d_2+d_3\le4,\qquad
 4d_0+3d_1+2d_2+d_3=P\ge8.
\]
With nonnegative integers and \(d_1\ge2\) there are just the six rows (3): if \(d_1=4\), the remaining cost is zero; if \(d_1=3\), at most one \(d_3\) is possible and \(d_0=d_2=0\); if \(d_1=2\), the residual cost two allows one \(d_0\), one \(d_2\), or up to two \(d_3\), and the lower bound \(P\ge8\) in the last alternative forces two \(d_3\). Subtract eight to get the displayed deficits. In all rows but \(D=1\) exactly the four available contacts are consumed by those positive disks at their minimum contact costs. This is a restriction on the actual present faces.

## 2. The exact star structure for zero deficit

If \(D=0\), every middle cluster has \(\delta_H=0\). Because \(t>0\) there is an actual active \(H\). Equality with \(q_H>0\) in the cited local degree/channel theorem makes each carried old middle face a normalized disk with exactly four corners. Each such normalized disk has a single actual rim, carrying those genuine corner occurrences. Consequently none of its old rims is an isolated double preimage circle. Every edge arc on those rims ends at actual old triple corners. The genuine channel assembly pairs adjacent \(k0\) rays and adjacent \(k1\) rays at each such corner; each resulting resolved boundary circle traverses carried old arcs and their prescribed corner turns. It cannot acquire a separate cornerless circle from the channel neighborhoods. Equivalently the only cornerless type circles of this genuine resolution are carried isolated old double preimage circles. Thus **every actual boundary rim of this active \(H\) has strictly positive corner weight**.

Each extreme vertex adjacent to \(H\) has that positive weight as part of its actual \(c_F\). If it is a nonleaf, (5) would give strictly positive deficit, contrary to \(D=0\). Thus every adjacent extreme vertex is a leaf, an actual old planar disk. The genuine type tree is connected; the star consisting of \(H\) and these distinct leaves has no edge leading to any other vertex. Hence it is the whole tree. In particular there is exactly one active middle cluster, every old extreme face is a disk, every incident rim has positive weight, and there is no isolated old double preimage circle anywhere. Each true isolated target double circle would have its two actual old source lifts; therefore \(I=0\). Each high-three disk is branch-free and has no negative curvature, hence precisely four corners. All low disks have \(c_F\le4\).

## 3. The one-deficit row has the same star and exactly one five-corner low disk

In the \(D=1\) count row there are three positive-curvature monogon disks, each using exactly one singleton contact. There is exactly one remaining true contact, on a genuine old low face \(F\) other than those monogons. Its corner count is odd by the actual corner/contact parity. It is not one of the listed positive-curvature disks. If it is a disk the least possible such odd count is five; its negative curvature is then at least one, with equality exactly at five. If it is not a disk, (5) and the odd corner count give negative curvature at least one, with equality exactly for an annulus carrying one corner. Thus the whole unit of deficit occurs at this actual \(F\), and every other curvature contribution is nonnegative. In particular all \(\delta_H=0\).

We exclude the annulus alternative directly in the genuine type tree. Such an extreme annulus has two true rims, one with weight one and one with zero, since the true total corner count is one. A zero-weight edge incident to a middle vertex cannot reach an active \(H\): all the active clusters are saturated and the argument of §2 shows each of their rims has positive weight. Every inactive middle vertex has \(q_H=0\), and (2) with \(\delta_H=0\) gives degree two; both of its rim weights are zero. Every other extreme nonleaf has zero deficit and therefore, by (5), degree two and zero corner count. There is no zero-weight extreme leaf: such a genuine old disk would have zero corners and curvature four, and the actual list has \(d_0=0\). Start along the actual zero-weight rim from the hypothetical one-corner annulus. At every subsequent vertex of this zero-weight path there is precisely one other zero-weight edge and no termination. This is impossible in the finite genuine tree. Thus \(F\) is the five-corner disk with the one remaining contact. There is now no deficit at any nonleaf extreme face and no deficit in any middle cluster. The active middle cluster and all its adjacent extreme leaves exhaust the tree by the same argument as §2. There are no isolated old rims, the old high faces are quadrilateral disks, and all other old low disks have at most four true corners.

## 4. Exact genuine extreme chamber counts in the star rows

Use the actual [double-normalization target chamber theorem](poincare-r03-an-actual-finite-generic-punctured-source-boundary-with-triples-has-an-exact-double-normalization-chain-register-for-its-target-chambers.md), §4. It establishes that each genuine extreme (zero- or full-three-sheet) chamber closure has its actual connected embedded boundary: the extreme occupies a single adjacent half-space, quadrant, or octant in the true local smooth, double, or triple chart. Its interior chamber has \(H_2=0\), so the ordinary relative homology sequence forces the actual boundary to be connected. No middle chamber closure is presumed to have this embedded-boundary property.

In the star rows all extreme old faces are actual normalized disks, all corresponding rims have genuine corners, and there are no isolated double circles. For one actual extreme chamber \(N\), write \(T_N\) for the number of true target triple points on its genuine boundary. At each of them the extreme has exactly one local octant. Its boundary crease graph has three genuine edges incident at each vertex, one per actual pair-of-boundary-sheet seam adjacent to the extreme. Every edge joins triple endpoints, counted with multiplicity, because there are no isolated seams. Consequently its numbers of true graph vertices and edges are \(T_N\) and \(3T_N/2\), and \(T_N\) is even. Each of its normalized genuine extreme faces is one of the actual old extreme disks just identified. The interiors of those disks each map one-to-one onto the corresponding real facet; boundary identifications are the actual crease graph incidences. Hence this is an actual finite surface cell decomposition, valid even if an attaching rim revisits a graph vertex. Every true triple on this boundary contributes exactly three corner occurrences to these disk facets. Let \(f_N\) be their number and \(K_N\) the sum of their genuine old curvatures. We obtain
\[
 3T_N=\sum_{F\ {\rm carried\ by}\ N}c_F,\qquad
 K_N=4f_N-3T_N,\qquad
 \chi(\partial N)=f_N-T_N/2=(T_N+K_N)/4.
\tag{6}
\]
The boundary is nonempty and has an actual facet; since all its carried faces have genuine corners, \(T_N>0\), hence \(T_N\ge2\). Each actual old high face attaches to exactly one full-three chamber across its unique high side, and each actual old low face to exactly one zero chamber across its unique low side. These observations are physical local sector statements and do not multiply the vertex count by counting old source lifts.

For every high chamber \(K_N=0\), as all those actual faces are quadrilateral disks. Thus (6) is positive. Its actual connected orientable embedded boundary is a sphere, and \(T_N=8\). For every low chamber \(K_N\ge0\) in the zero-deficit row, and \(K_N\ge-1\) in the one-deficit row; in either case (6) is positive, so again its boundary is a sphere and \(T_N+K_N=8\). By Schoenflies in the independently known target sphere every such actual extreme chamber is a known ball.

Every singleton contact on an actual old low face maps to a genuine transverse intersection of the lower knot with the boundary of the corresponding zero chamber, and different contacts are distinct because these are genuine smooth singleton-contact values in that boundary. The actual embedded sphere therefore carries an even number of such contacts, by the ordinary mod-two intersection pairing in the known sphere. In the \(D=0\) rows all four contacts are consumed by positive disks. In the \(D=1\) row exactly three are on the monogons and one on the five-corner disk. Thus a zero chamber carrying all four would have \(K_N=8\) in either deficit row, forcing \(T_N=0\) by (6), already excluded. The even-contact property and total four therefore give exactly two contact-bearing zero chambers, each with two contacts.

For \((d_0,d_1,d_2,d_3)=(0,2,1,0)\), the two-corner disk carries two contacts and curvature two, while the two monogons carry one contact and curvature three each. The whole two-contact disk lies on a single actual zero-chamber boundary, so its chamber has \(K_N=2\) and six triples; the other contact-bearing chamber has the two monogons, \(K_N=6\) and two triples. For \((0,2,0,2)\) each of the two monogons has one contact and curvature three, each of the two three-corner disks one contact and curvature one. Pairing them into actual two-contact chambers gives the necessary \(K_N\) pairs \((6,2)\) or \((4,4)\), and hence the same unordered pairs of triple counts. Finally for the one-deficit row the five-corner disk's one contact and curvature \(-1\) must lie on the same zero chamber as one of the monogons, hence \(K_N=2,T_N=6\); the remaining two monogons give \(K_N=6,T_N=2\). All other zero chambers are contact-free on their boundary and their carried faces have curvature zero. Thus every zero chamber here indeed has \(T_N\le8\), including the one-deficit row.

Each actual target triple is incident to exactly one full-three and exactly one zero chamber, by its true local octants. Consequently summing their genuine counts separately gives \(t\) on each side. The high side has eight triples per chamber, so \(t\) is divisible by eight with exactly \(t/8\) high chambers. The total genuine low curvature is eight (all other old faces have curvature zero in these star rows). Thus summing \(T_N+K_N=8\) over the actual zero chambers gives precisely \(t/8+1\). This proves (4) and all the stated counts. The argument gives a genuine physical extreme chamber roster in these small deficit rows; it does not prove that the actual branch arcs permit a same-projection cancellation or that arbitrary hypothetical sources have a four-contact chart. \(\square\)
