# The integer and nonabelian incidence quotients of a genuine bordered recut

Let \(M=A\cup_{\Sigma}B\) be a closed orientable integral homology sphere with a genuine Heegaard splitting. Let \(P\subset\Sigma\) be an actual connected proper essential subsurface with at least one cuff. On each real side choose any actual system of disjoint proper meridian disks whose boundaries are in the interior of \(P\). The two systems may intersect across the sides. Use the [genuine bordered recut](poincare-r03-actual-bordered-kernel-carrier-width-and-primitive-lid-gate.md): a collar of \(P\) with those actual 2-handles on its two different lids is the connected \(Y\); \(Z\) consists of the actual cut handlebodies on each side joined across the actual complement \(Q=\overline{\Sigma-P}\) by its boundary collars. No component is capped or deleted. Put \(F=\partial Y=\partial Z\), rounded. No incompressibility or maximality of the chosen systems is needed for this graph gate.

Define two actual finite graphs.
* In \(\mathcal L\), vertices are the connected genuinely compressed A and B lid faces of \(F\), and one edge runs **from the A lid to the B lid** across each actual original cuff annulus. Keep sphere lid components without cuffs as isolated vertices.
* In \(\mathcal G\), vertices are the actual A and B cut handlebody components of \(Z\), and one edge runs **from the A component to the B component** for each true connected component of \(Q\). Again retain isolated vertices.

There is a genuine graph map \(f:\mathcal L\to\mathcal G\). A compressed lid belongs to the actual boundary of one cut handlebody after the collar shave. Its cuff is on the same physical annular rim as the original \(P\) cuff against one particular \(Q\)-component. Accordingly each edge maps, preserving its designated A-to-B orientation, to the edge of its own \(Q\)-component. Different occurrences of a cuff may map to the same edge, but are not prematurely identified on \(\mathcal L\).

## 1. Physical graph factorization and the nonabelian quotient

Collapse each true cut vertex portion of \(Z\) to its vertex, and use the interval coordinate of each actual \(Q\)-collar for its edge. This gives a continuous map \(Z\to\mathcal G\), onto fundamental group on each component: visit any successive collar ends by actual comparison paths in the connected cut handlebody. Restricted to the true rounded \(F\), this is the analogous collapse \(F\to\mathcal L\) of each compressed lid to its vertex and traversal of its annular cuff collars, followed by \(f\). Indeed the annular rim is \(\partial Q\) times the collar interval; a little collar reparametrization if necessary makes the restriction the exact edge map. Each \(F\)-component maps onto the fundamental group of its corresponding \(\mathcal L\)-component, by choosing comparison paths in each connected actual compressed lid. This uses no presumed injection of either compressed faces or complementary faces. Thus the image of a frontier group in \(\pi_1\mathcal G\) is exactly the image of its graph group under \(f\), with the usual basepoint path.

Every component of \(Z\) meets \(F\) because \(M\) is connected. Since \(Y\) is connected and \(H_1(M;\mathbb Z)=0\), each component of \(Z\) meets **exactly one** \(F\)-component: otherwise the difference of two such components gives a nonzero kernel of the actual map \(H_0(F)\to H_0(Y)\oplus H_0(Z)\), contrary to Mayer–Vietoris. Hence \(f\) matches the corresponding connected components \(\mathcal L_i,\mathcal G_i\) of the two graphs, including isolated vertices. The actual graph of the gluing of \(Y\) to all \(Z_i\) is a star. Van Kampen, followed by killing the \(Y\) group and projecting each real \(Z_i\) group to its graph group, gives a natural epimorphism
\[
       \pi_1 M \twoheadrightarrow
       \mathop{\ast}_i
            \Bigl(\pi_1(\mathcal G_i)\big/
              \llangle f_*(\pi_1(\mathcal L_i))\rrangle\Bigr).
\]
No normal form or injection of the actual frontier groups into \(Y,Z\) is needed to obtain this quotient. A nontrivial quotient on even one matched component obstructs simple connectivity.

## 2. The full integral lattice gate, including torsion

Give the basic integral edge lattices the A-to-B orientations specified above. Let
\[
      T:\mathbb Z^{E(\mathcal L)}\longrightarrow\mathbb Z^{E(\mathcal G)}
\]
be the edge-grouping map: it adds the signed coordinates of all actual cuff annuli whose \(Q\)-edge is the stated target. Together with the vertex map this is a chain map for the usual signed incidence operators \(\partial_{\mathcal L},\partial_{\mathcal G}\). Since these are graphs, their integral first homology is exactly their integral cycle kernel. Abelianizing the genuine quotient in §1 shows that the whole lattice map
\[
               T\bigl(\ker\partial_{\mathcal L_i}\bigr)
                             =\ker\partial_{\mathcal G_i}
\]
is necessary on each matched component of an integral homology sphere. Full rank over \(\mathbb Q\) is not enough: in integral cycle bases, every target Smith invariant must be one, with no missing rank. Both bases can be read by choosing actual spanning trees and their fundamental cycles. This detects torsion without assuming that no two signed rim occurrences came from the same genuine \(Q\).

For example, in the genuine four-holed case with two opposite different pairings, \(\mathcal L\) is one four-edge cycle with alternating signs. If the exterior uses the third \(2+2\) pairing, the two positive edges group together and the two negative ones group together; their image in \(\mathcal G\), which has two vertices and two edges, is twice a real primitive cycle. The cokernel is \(\mathbb Z/2\), and the nonabelian quotient is also \(\mathbb Z/2\). If a unique two-cuff exterior component groups opposite entries and the other cuffs are singletons, then \(\mathcal G\) has three edges between its two vertices; the one cycle of \(\mathcal L\) cannot surject onto its rank-two cycle lattice. These recover the [marked planar obstructions](poincare-r03-four-holed-carrier-marked-rational-tangle-recut.md#4-distinct-pairings-the-actual-exterior-graph-excludes-two-complement-partitions), with their actual orientations. For a general carrier the gate neither constructs the needed disk systems nor turns a successful homology test into absence of a nonabelian obstruction.


## 3. Exact frontier genus from the nonannular face ranks

Suppose now that \(P=\Sigma_{h,b}\) is an actual common-kernel carrier in a strongly irreducible splitting. Let \(r_A,r_B\) be the free ranks of its two actual factor images. Use genuine maximal systems on each side and their exact kernel/face description from [the maximal relative theorem](poincare-r03-maximal-relative-meridians-exact-kernel-and-annular-rank.md). Retain only the disk edges outside an actual spanning forest of the dual graph rooted with one cuff-bearing face per tree, exactly as in [the annular minimum-rank construction](poincare-r03-minimum-rank-annular-compression-and-planar-bridge-obstruction.md), §1. This forest procedure works without assuming annular faces: every other vertex is a genuine sphere spot, connected by a tree, so restoring these disk-edge annuli to the roots preserves their genera and their original cuff occurrences. No cuff-free faces remain. If \(c_A,G_A\) denote the number and total genus of the real surviving A compressed lid faces, the number of selected disks is
\[
 s_A=h-G_A+c_A-1=(2h+b-1)-r_A ,
\]
using the genus of the actual dual graph and the verified rank of the actual factor image. Likewise for B. Each true component of \(P\) cut at the selected boundaries meets an original cuff.

Write \(\ell\) for the number of components of the real frontier \(F\), also of \(\mathcal L\) and \(\mathcal G\). Every frontier component is orientable and has genus at least one, because the Euler characteristic is the sum of its cuff-bearing lid Euler characteristics, each nonpositive (one cuff cannot be a disk). It is a torus exactly when every one of its genuine incident lid faces is an annulus. More precisely, if a component of \(\mathcal L\) has local lid genus sum \(G_i\), the corresponding physical frontier component has genus \(G_i+b_1(\mathcal L_i)\), by the actual boundary-annulus surface gluings (tree joins first, then remaining edges add handles). Therefore its total genus is
\[
 G_F=G_A+G_B+b-c_A-c_B+\ell
                  =r_A+r_B-2h-b+\ell .
\]
Equivalently, set \(d_A=r_A-h-\lceil b/2\rceil\) and similarly \(d_B\). Then
\[
                 \sum_{i=1}^{\ell}(g(F_i)-1)
                           =d_A+d_B+(b\bmod 2).
\]
This bounds the number and genera of non-torus frontier components by exact rank excess, without assuming the frontier injects. For odd \(b\) with both ranks minimum, there is exactly one genus-two component and all other components are tori. Literally its incidence component contains the two odd-degree lid vertices, one from each side, since each other vertex is an annulus of degree two and a graph component has an even number of odd-degree vertices. The exceptional vertex is a pair of pants of degree three or a once-holed torus of degree one. In the first–first, first–second, and second–second cases, that component respectively has graph Betti number two, one, or zero, with lid genus sum zero, one, or two.

There is also an actual width consequence in the irreducible simply connected positive least-genus residual. The forest makes each side eligible for [the genuine primitive-lid width gate](poincare-r03-actual-bordered-kernel-carrier-width-and-primitive-lid-gate.md), §3, since every resulting component touches an actual original cuff. Absorbing the one side with smaller \(r\) into its prescribed product-lid handle cancels its genuinely dual handles and gives inside total genus peak at most \(\min(r_A,r_B)\). In the complementary true crosscut construction of that source the total genus peak is
\[
 \begin{aligned}
 G_Z&=2g-s_A-s_B+\#\pi_0(Q)+\ell-2\\
    &=G_F+\sum_{Q_r}\operatorname{rank}\pi_1(Q_r).
 \end{aligned}
\]
The second equality uses the actual \(s_A,s_B\) above and \(\chi(Q)=\chi(\Sigma)-\chi(P)\). No genus of a nonannular piece is discarded. Thus the specified residual is impossible if both \(\min(r_A,r_B)\le g-1\) and \(G_F+\sum_r\operatorname{rank}\pi_1(Q_r)\le g-1\): the two literal handle orders give thin width smaller than \(2g-1\). This is an actual rank-controlled obstruction on a given carrier; it does not imply that any carrier or rank regime meets those two bounds.


## 4. The genuine torus complement, signed peripheral class, and longitudinal leaves

Let \(F_i\) be an actual torus component in the reduced recut of §3. All its genuine lid faces are annuli. Thus its \(\mathcal L_i\) is an alternating cycle on its true cuff rims. The cuff circles in this actual torus represent one essential slope \(\mu_i\), and a transverse representative \(\lambda_i\) traverses the successive annuli and crosses each cuff exactly once. Let \(w_r\) be the signed coefficient of the actual \(Q_r\)-edge in \(f_*[\lambda_i]\) in the graph cycle lattice of \(\mathcal G_i\).

If \(b_1(\mathcal G_i)>0\), §2 forces \(b_1(\mathcal G_i)=1\) and \(f_*[\lambda_i]\) a primitive generator. In particular an edge on its unique cycle has \(w_r=\pm1\). This signed coefficient also computes the actual boundary class of the real \(Q_r\) as a properly embedded surface in \(Z_i\). To see this, orient its product seam using coorientation A-to-B. A small push of \(\lambda_i\) to the \(Z_i\) side meets that seam with exactly the designated map's crossing signs. The same signed number is \(i_{F_i}(\lambda_i,\partial Q_r)\) up to the one fixed boundary-orientation convention. Since each physical cuff of \(Q_r\) on \(F_i\) is parallel to \(\mu_i\), and \(i_{F_i}(\lambda_i,\mu_i)=1\) after orienting the two generators, this gives
\[
                          [\partial Q_r]=\pm w_r[\mu_i]
                            \quad\hbox{in }H_1(F_i;\mathbb Z).
\]
All boundary circles of this edge are in this \(F_i\), since its \(Z_i\) has just that one boundary component. As the actual oriented \(Q_r\) bounds this sum in \(Z_i\), the unit coefficient gives \([\mu_i]=0\) in \(H_1(Z_i;\mathbb Z)\). The genuine separating torus decomposes \(M\) into \(Z_i\) and its connected other side; the actual integral Mayer–Vietoris map from \(H_1(F_i)\) to the sum of their \(H_1\)'s is an isomorphism in a homology sphere. Consequently \(\mu_i\) maps to a primitive class on the other side in this case. There is no assertion that this class has an actual geometric dual disk in an arbitrary other side.

A different restriction holds if \(F_i\) compresses in its actual \(Z_i\). In the present strong-carrier situation all genuine \(Q\) edges inject by the relative Loop argument, their cut vertex groups inject by the graph normal form, and \(Z_i\) is irreducible by gluing along these actual incompressible faces. Thus a compressible single torus boundary makes \(Z_i\) a genuine solid torus. Every actual cut vertex has an incident \(Q\)-edge (there are no isolated cuff-free lids in the reduced recut) and its nontrivial real cuff class, so the injective cut vertex groups make each such vertex a solid torus. The quotient \(\pi_1 Z_i\twoheadrightarrow\pi_1\mathcal G_i\) kills these nontrivial groups. This forces \(\mathcal G_i\) to be a tree: otherwise a surjection from \(\mathbb Z\) to a nontrivial free group would have to be an isomorphism onto \(\mathbb Z\) and could not kill a nontrivial vertex group. Every real \(Q_r\) face is then an annulus, because its group injects into a solid-torus vertex and its true cuffs are essential. Thus its two physical rims are paired in the alternating cycle with opposite signs. This actual pairing is noncrossing in that cyclic order: removing the corresponding tree edge separates the graph, and the true rim traversal enters and leaves that component across the two occurrences of the edge, exhausting its crossings there without interleaving another tree-edge pair.

At each genuine solid-torus vertex \(v\), all its actual \(Q\) annuli have parallel essential slope, say of absolute winding \(n_v\ge1\). Along the tree the core of each such annulus is identified with the corresponding parallel cuff at the adjacent piece; these are all copies of the real slope \(\mu_i\) up to conjugacy and sign. The actual tree-of-groups presentation therefore gives
\[
                       \pi_1(Z_i)/\llangle\mu_i\rrangle
                              \cong \mathop{\ast}_{v} C_{n_v}.
\]
Indeed the relations identifying the powers along any edge become redundant after killing the common core on the whole tree. Since \(Z_i\) is a solid torus, this quotient is cyclic; hence at most one real vertex has winding bigger than one. Root at that vertex if present, otherwise any vertex. Every other piece can be absorbed from a leaf through its actual longitudinal annulus as an annulus-product collar. In particular at least one true leaf is already longitudinal before any absorption (the tree has an edge from an actual cuff correspondence, and at least two leaves). This is an actual placement and absorption restriction on the exterior of a torus frontier; it is not a recognition or an assertion that the original Heegaard genus drops in every such case.


## 5. All-annular torus exteriors: the tree and at most two exceptional vertices

Suppose instead that every actual \(Q_r\) for this \(Z_i\) is an annulus, without assuming it compresses. The physical vertex boundaries are all tori: each is cut into actual \(Q_r\) annuli and actual frontier-lid annuli, with no closed extra boundary component. Each cut vertex is a real solid torus with nonzero common annular winding \(n_v\), as before. Integral Mayer–Vietoris on the separating \(F_i\) gives \(H_1(Z_i;\mathbb Z)=\mathbb Z\): the two sides' first homologies add to \(\mathbb Z^2\) and each has rank at least one by the usual half-lives-half-dies formula for a torus boundary. Thus the actual graph has first Betti number at most one.

If the graph is unicyclic, orient vertex generators along a real spanning tree so the tree-edge relations identify all \(n_v a_v\) with the same sign in the abelianization. The one remaining edge adds a stable generator and imposes equality, or negative equality, of the two common signed powers; the stable generator does not enter these abelian relations. The positive case leaves a vertex rational rank of one in addition to the stable generator. In the negative case those relations have a nonzero vertex quotient modulo two: if some \(n_v\) is even send its generator alone to \(1\); if all are odd send all vertex generators to \(1\). This leaves at least two independent mod-two coordinates including the stable generator. Both contradict \(H_1(Z_i;\mathbb Z)=\mathbb Z\). Therefore the true graph is a tree.

In the tree, a prime \(p\) dividing two different \(n_v\)'s likewise gives two independent vertex coordinates modulo \(p\): each corresponding generator can be assigned arbitrarily with every actual common power zero. Hence the \(n_v\) are pairwise coprime. The true cuff class has absolute **homological** winding \(\prod_v n_v\) in \(Z_i\): map each \(a_v\) to \((\prod_w n_w)/n_v\), which respects all tree relations and is onto by pairwise coprimality. This just computes the common actual core in the cyclic homology, not in a hypothetical solid-torus vertex when \(Z_i\) is incompressible.

There is a matched geometric description in this tree case. At each actual solid-torus vertex use the genuine Seifert solid-torus model with regular fibers the given parallel annular slopes of nonzero winding \(n_v\). The physical disjoint marked annuli can all be chosen saturated: put the parallel curves in the needed tracks by a real torus collar carrying that actual meridian class. Match their prescribed gluings by annular collar isotopies, since a homeomorphism of an annulus is isotopic relative to its two end circle maps to a circle-fiber map with the same integral twist. Starting at one vertex, transport the fiber orientations and gauges across the actual tree. The quotient base is disks joined along their actual annular quotient intervals in a tree, hence a disk, with one cone of order \(n_v\) for each \(n_v>1\). This constructs a Seifert fibration of the genuine \(Z_i\) with regular boundary fiber exactly the true \(\mu_i\), without any assumption that a general link complement is Seifert.

If \(\pi_1M=1\), killing the entire actual complementary side of the torus gives \(\pi_1(Z_i)/\llangle\pi_1(F_i)\rrangle=1\). In the actual fibration above, a true complementary slope \(\lambda_i\) projects once around the base boundary, since it meets the genuine regular fiber once. Killing the actual two torus directions therefore kills the fiber and the base boundary word. The remaining quotient is the ordinary sphere cone group on the exceptional orders. Three or more genuine nonunit orders give a nontrivial triangle group quotient (kill the other cone generators), impossible. Thus in the simply connected setting there are at most **two** exceptional vertices on an all-annular \(Z_i\) tree, and if there are two their orders are coprime. A torus-compressible side already has at most one by §4. Two exceptional orders describe a genuine local Seifert base disk, not automatically a knot exterior in standard \(S^3\).
