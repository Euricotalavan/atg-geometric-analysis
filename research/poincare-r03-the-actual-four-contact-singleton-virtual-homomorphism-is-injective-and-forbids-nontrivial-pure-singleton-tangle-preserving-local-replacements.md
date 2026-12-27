# The actual four-contact singleton virtual homomorphism is injective and forbids nontrivial pure singleton-tangle-preserving local replacements

Seat 3, R629. Supply an actual simple transitive threefold sphere covering with four ordered branch values, as the genuine boundary of a transitive trivial two-string ball, with its actual degree-two ramified endpoint and actual degree-one singleton endpoint over each value. Let \(L\) be the liftable pure lower mapping class subgroup of the [actual four-contact Hurwitz correspondence theorem](poincare-r03-the-actual-transitive-four-contact-sphere-cover-has-an-explicit-surjective-ramified-mark-virtual-homomorphism-with-nontrivial-kernel.md). The already checked virtual homomorphism \(\Phi:L\to\operatorname{PMod}(S_{0,4}^{\rm ram})\) after forgetting all singleton marks is onto with nontrivial kernel \(N\). In contrast the actual lift \(\Psi:L\to\operatorname{PMod}(S_{0,4}^{\rm sing})\) after forgetting all ramified marks is **injective of index four**. Every nonidentity element of \(N\) acts pseudo-Anosov on the true four-singleton sphere.

More precisely let \(m\) be the actual separating meridian of the supplied lower two-string trivial tangle, and let \(\beta\) be the actual separating meridian of its supplied singleton tangle in the upper known ball (after forgetting ramification). For \(g\in L\), its genuine boundary lift preserves the actual singleton meridian class if and only if
\[
                                  g=T_m^k,\qquad k\in\mathbb Z .
\]
Equivalently these are exactly the pure lifts that admit an extension over the supplied upper ball carrying its singleton tangle to itself (no requirement on the other two arcs for this equivalence). Such lower maps already extend over the supplied original lower tangle. In particular no nonidentity element of \(N\) has such a singleton-preserving extension, despite the genuine ramified-tangle-preserving extension for all of \(N\). This is a **relative supplied-ball** obstruction, not a claim about global singleton-knot equivalence or arbitrary other ball charts.

## 1. Exact singleton map in the genuine normalized covering family

Use the actual normalized cubic family and marked Hurwitz space of the preceding theorem:
\[
 F_c(z)=\frac{z^2(-(c+2)z+2c+3)}{cz+1},\qquad
 t(c)=-\frac{2c+3}{c(c+2)},\qquad
 s(c)=-\frac{(2c+3)^3}{c^3(c+2)},
\]
\[
 H=\mathbb P^1-\{0,-2,-1,-3/2,-3,\infty\}.
\]
The lower ordered values are \(0,1,\infty,s\), their actual double local preimages \(0,1,\infty,t\), respectively. For each value the unique additional degree-one preimage is therefore the following actual singleton:
\[
 j_0=\frac{2c+3}{c+2},\qquad j_1=-\frac1{c+2},\qquad
 j_\infty=-\frac1c,\qquad j_s=\frac{2c+3}{c}.
\]
Indeed \(F_c\)'s numerator at 0 has double root 0 and the remaining root \((2c+3)/(c+2)\). Its numerator after subtracting 1 factors as \((z-1)^2(-(c+2)z-1)\). At infinity its unique finite simple pole is \(-1/c\). Finally the numerator after subtracting \(s\) is \(a(z-t)^2(z-j_s)\), with \(a=-(c+2)\) and constant \(-s\), so \(j_s=s/(a t^2)=(2c+3)/c\). All these expressions are genuine distinct simple preimages throughout \(H\), because the four lower values and their simple ramification remain distinct in the actual family there.

Normalize the singleton points \(j_0,j_1,j_\infty\) to \(0,1,\infty\) in matching order. The fourth ordered singleton cross ratio is
\[
 u(c)=\frac{(j_s-j_0)/(j_s-j_\infty)}
             {(j_1-j_0)/(j_1-j_\infty)}
     =-\frac{2c+3}{c(c+2)^3}.
\]
Here the first ratio is \((2c+3)/(c+2)^2\), the denominator ratio is \(-c(c+2)\). This is a degree-four rational map of spheres with
\[
 u(c)-1=-\frac{(c+1)^3(c+3)}{c(c+2)^3}.
\]
In particular its exact omitted fibres are
\[
 \begin{array}{c|cc}
 u\text{ value}&\text{local degree 3}&\text{local degree 1}\\\hline
 0&c=\infty&c=-3/2\\
 1&c=-1&c=-3\\
 \infty&c=-2&c=0 .
 \end{array}
\]
These fibres account for all six missing points of \(H\) and for total ramification \(3(3-1)=6=2\cdot4-2\). By Riemann–Hurwitz there are no further critical points. Hence \(u:H\to\mathbb P^1-\{0,1,\infty\}=M_J\) is a genuine connected unramified degree-four cover. Notice its local degrees are exactly interchanged from those of \(s\) on each corresponding two-cusp lower fibre, whereas \(t\) has local degree one at each missing point.

This computes the **actual** singleton lift on fundamental groups: a path of genuine ordered lower value configurations lifts to the normalized branched covering family precisely on the actual Hurwitz cover associated with the chosen based threefold boundary covering (as proved in the preceding theorem). Its unique topological lift fixes the labels of the genuine \(j_i\) under a pure lower loop, because they are the unique simple preimages of their corresponding values; no sheet permutation can mix them or the ramified points. Following these actual normalized ordered singleton points and forgetting the ramified points therefore identifies the based virtual homomorphism by
\[
        \Psi(s_*[\gamma])=u_*[\gamma],\qquad [\gamma]\in\pi_1(H).
\]
The underlying source-sphere uniformization may alter coordinates during the path; normalizing by the three actual singleton positions exactly measures the pure mapping class after forgetting the four ramified marks. This uses the same unique-lift and isotopy-lift argument as \(\Phi=t_*\), not an assertion that an arbitrary rational deformation determines the singleton action. Since \(s_*\) identifies \(\pi_1(H)\) with \(L\) and \(u_*\) is an injection of index four, so is \(\Psi\).

If \(1\ne g\in N\), \(\Psi(g)\ne1\). If \(\Psi(g)\) were reducible, in the pure four-marked sphere group it would be a nonzero power of a twist about an essential curve, the peripheral-loop class of one of the three ends of \(M_J\), up to based conjugacy. In an actual finite unramified covering \(u:H\to M_J\), a loop mapping to a conjugate of a nonzero peripheral power is itself conjugate to a nonzero peripheral power at a genuine cusp of \(H\). To see this directly, lift its entering path and its loops inside a sufficiently small punctured disk: each inverse end is a punctured disk with covering degree one or three and the closed peripheral power must be a multiple of that local degree. The original loop is homotopic to that lifted peripheral loop by covering path lifting of the homotopy. But \(t\) has local degree one at every such cusp, so \(\Phi(g)=t_*s_*^{-1}(g)\) would be conjugate to a nonzero peripheral power, contrary to \(g\in N\). The pure four-marked sphere group is torsion-free, with every nonidentity non-pseudo-Anosov class a nonzero essential twist power. This proves the asserted singleton pseudo-Anosov conclusion.

## 2. Actual original tangle rims and exact pure extension stabilizer

The original lower trivial transitive two-string ball has disjoint actual ordinary bridge disks, with the two strings carrying distinct transported transpositions. Its upper simple threefold cover is a known ball; the two singleton proper arcs are jointly boundary-parallel there. A genuine pair of disjoint singleton shadow disks is obtained by taking the degree-one preimage of each original branch bridge disk (disjoint lower bridge disks have disjoint inverse images). Similarly the two ramified arcs are jointly boundary-parallel using their genuine ramified bridge disks or the relevant halves. We do not need to identify a common chosen disk system for all four arcs in this argument.

Choose the actual lower proper separating disk of the original trivial tangle, whose boundary is \(m\). It misses both lower strings and its two sides contain one string each. Its three actual degree-one inverse disks in the upper ball have boundary the three lifts of \(m\), from the monochromatic pair chart: the actual two lower disks cut off by the boundary curve each carry two equal colors, with the pair colors different across the curve. On the upper sphere each side lifts to an annulus containing the two ramified marks and a disk containing the two singleton marks of that lower pair. The true gluing graph is a tree with two degree-two annuli and two degree-one disks, with edges crossing between the lower sides. The three inverse cuff circles therefore each separate the same two singleton endpoint pairs (the inner shared annulus edge has on one side the ramified marks of one lower pair and the singleton marks of the opposite pair, and the disk edges cut off the two actual singleton disks). They are all essential and parallel after forgetting the four ramified marks. Each bounds an actual disk in the upper ball disjoint from the actual singleton arcs. Their common essential singleton rim class \(\beta\) is therefore the genuine relative meridian for the supplied two-string singleton tangle, not a freely chosen marking.

The actual lower pure full twist \(T_m\) lifts, since all three monodromies along \(m\) are trivial. Its three actual degree-one annular lifts are a positive twist each about those three cuffs upstairs. After forgetting the ramified marks all are twists about the same essential \(\beta\), so
\[
                                  \Psi(T_m)=T_\beta^3 .
\]
This is exactly the marked degree-three singleton cusp of the degree-one lower cusp in the \(u\)-table. Because \(u\) is an actual covering, the intersection of its image subgroup with the based peripheral cyclic group generated by \(T_\beta\) is exactly the subgroup generated by \(T_\beta^3\): follow the actual based access path to this cusp; the least positive peripheral power lifting closed on that specified sheet is its local degree three. The based representative \(T_m\) itself is the degree-one lower loop at that actual cusp, so the comparison is of these two specified stabilizers, not merely of their conjugacy types. Thus any \(g\in L\) for which \(\Psi(g)\) preserves \(\beta\) must satisfy \(\Psi(g)=T_\beta^{3k}\), because the pure four-marked sphere stabilizer of an essential curve is exactly its infinite cyclic twist subgroup. Injectivity of \(\Psi\) gives \(g=T_m^k\), and conversely each such power satisfies the claimed equality.

Finally an upper boundary map extending over the supplied known ball carrying the supplied singleton two-string trivial tangle to itself must preserve \(\beta\). Indeed the actual double of that known ball branched along those two jointly boundary-parallel strings is a solid torus (double the elementary two-string trivial-tangle chart). Any such tangle-preserving ball homeomorphism lifts to that actual double by preservation of its unique meridional double character, and preserves its meridional slope. The genuine lift of the disk separating the strings consists of two proper meridional disks of the solid torus. The boundary pillow double identifies essential four-marked sphere curves with the primitive slopes of the torus, so preservation of that actual slope gives preservation of the actual singleton rim \(\beta\). Conversely in the pure case an upper boundary class preserving \(\beta\) is \(T_\beta^l\), and it extends as the actual Dehn disk twist about the supplied proper separating meridian disk in the upper ball disjoint from the singleton strings. Any boundary isotopy between the supplied map and the indicated twist rel singleton endpoints transfers over the actual collar by isotopy extension, preserving those strings. Thus the extension/stabilizer criterion is genuinely equivalent for this supplied trivial tangle. Similarly \(T_m^k\) extends over the actual lower ball preserving its lower strings via their real separating disk, so it induces no new lower knot by regluing. These equivalences do not assert the same extension fixes both marked string systems simultaneously.

If \(g\in N\) is nontrivial, the earlier Hurwitz theorem supplies its actual ramified-tangle extension but its singleton lift is pseudo-Anosov as above and cannot preserve \(\beta\). Thus no such pure local replacement can be realized by an actual boundary extension preserving the supplied singleton tangle in this same upper ball. This is a local relative obstruction; other ambient identifications of the global singleton knot, different chosen ball charts, and operations changing the true geometry are not excluded. \(\square\)