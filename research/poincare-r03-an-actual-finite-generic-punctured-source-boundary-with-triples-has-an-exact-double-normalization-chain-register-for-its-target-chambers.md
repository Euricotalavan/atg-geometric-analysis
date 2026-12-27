# An actual finite generic punctured-source boundary with triples has an exact double-normalization chain register for its target chambers

Seat 3, R632. Supply a genuine compact connected oriented local immersion \(f:C\to S^3\) with a single sphere boundary, at most three simultaneous sheets, and the actual finite generic transverse diagram of its boundary, having only ordinary doubles and ordinary transverse triples with three independent inward normals. Denote its actual boundary image by \(Y=f(\partial C)\). Let \(T\) be the number of actual triple image vertices, and \(m\) the number of connected normalized double-image curves, obtained by continuing each genuine pair-of-boundary-sheets curve through triples along that same pair; include the separate isolated double circles. These normalized curves are genuine compact circles, possibly immersed in the target and visiting the same triple more than once. Form the actual matrix
\[
D\in M_{m\times T}(\mathbb F_2),\qquad D_{iv}=\#\{\text{passages of normalized curve }i\text{ through actual triple }v\}\pmod2,
\qquad r=\operatorname{rank}D.
\]
This matrix is read from the supplied genuine diagram, with multiplicities; it is not an arbitrary realizability assumption.

Then the exact target chamber register is
\[
\boxed{\ \#\pi_0(S^3-Y)=2+m+T-r,\qquad
  \sum_{U\in\pi_0(S^3-Y)}b_1(U;\mathbb F_2)=m-r,\qquad
  H_2(U;\mathbb F_2)=0\quad\text{for each actual chamber }U\ .\ }
\]
The actual mod-two chain kernel of \(\partial C\to Y\) has \(H_1\) dimension \(m+T-r\) and \(H_0\) dimension \(m-r\). In the genuine at-most-three-sheet case its actual even-triple register says every normalized double curve has even total triple passages. Equivalently \(D{\bf 1}=0\); each column has odd sum because the actual triple has precisely three pair-curve passages.

Furthermore, in that same genuine at-most-three-sheet case the closure of every actual zero-sheet target chamber and of every actual full-three-sheet target chamber is a compact connected orientable three-manifold with **one connected boundary**. Its actual boundary genus is exactly the corresponding chamber's mod-two \(b_1\). Thus the sum of the genera of all those extreme chamber boundaries is at most \(m-r\). Any such chamber whose mod-two \(b_1\) is zero is an actual known ball (in the known target sphere); for example, if the number of actual triple-bearing full-three chambers exceeds \(m-r\), at least one such full-three chamber closure is a known ball. These are conditional actual chamber results and do not force a disk contact of any of its inverse balls.

## 1. Actual finite diagram chain kernel

Take the finite genuine graph of the multiple boundary image, with vertices its true triples and additional ordinary subdivision points on its double curves. Its actual inverse graph in \(\partial C=S^2\) consists of the two degree-one local inverse edges over each open double edge and the three actual pairwise-crossing preimages at each genuine triple point. More precisely, a triple has three distinct source boundary points; at each of those points the two corresponding double curves cross in the actual one sheet, while the target triple has the three continued pair curves. Away from the multiple image graph every actual open boundary patch is embedded and has no other boundary preimage at its image. Choose a finite triangulation/cell subdivision of the actual graph with the separate isolated double circles subdivided as well. Lift this subdivision to the actual inverse graph on the source sphere, then triangulate the complementary actual surface regions relative to those boundary subdivisions. Their interiors map injectively, so their image open cells give genuine open cells of a finite CW subdivision of the actual quotient \(Y\). A true double-edge open cell identifies exactly two actual source edge cells, and a true triple vertex identifies exactly three source vertices. This construction is also valid when a source surface region has more than one rim identified to the same seam, because its cellular attaching edges retain their individual rim occurrences. In particular the quotient map is cellular, and \(Y\) is a compact locally contractible finite two-dimensional complex. No arbitrary pairing of open surface cells is introduced.

Use ordinary mod-two cellular chains. The pushed-forward chain map is surjective in each degree (there is at least one actual cell above every image cell, mapped homeomorphically on its interior). Its exact kernel complex \(L_*\) in
\[
0\longrightarrow L_*\longrightarrow C_*(\partial C;\mathbb F_2)
\longrightarrow C_*(Y;\mathbb F_2)\longrightarrow 0
\]
is supported on the actual double/triple graph: \(L_2=0\), since all actual open two-cells have a single boundary preimage. Above every ordinary double open edge the kernel generator is the sum of its two actual inverse edge cells, and at an ordinary double vertex the kernel has one generator, the sum of the two true inverse vertices. At a triple image vertex with the three distinct actual inverse vertices denoted \(a,b,c\), the kernel in degree zero is exactly the two-dimensional even-sum subspace of their three-dimensional free space. Its three nonzero vectors are the pair sums \(a+b,b+c,c+a\). The two opposite local half-arcs of the continued pair curve \(ab\), for instance, both have this same endpoint kernel vector \(a+b\), as follows by taking the literal cellular boundary of the sum of their two actual inverse edge cells. The other pairs have the other two vectors. There is no sign ambiguity over \(\mathbb F_2\), and subdivision of a closed double circle with possible global permutation of its two lifts has no effect on these pair-sum generators.

## 2. Exact computation from the true triple passage matrix

A one-chain in \(L_*\) is a binary assignment to the actual subdivided double edges. At each ordinary subdivision vertex the boundary vanishes exactly when the two adjacent bits agree, so remove those artificial subdivisions when reading the assignments. At an actual triple, write \(e_{ab}\) for the sum of the two incident bits on the continued pair \(ab\), and likewise \(e_{bc},e_{ca}\). The boundary vanishes there exactly when
\[
 e_{ab}(a+b)+e_{bc}(b+c)+e_{ca}(c+a)=0 ,
\]
equivalently \(e_{ab}=e_{bc}=e_{ca}\): the three displayed nonzero vectors span the dimension-two kernel with their single sum-zero relation. Thus at a triple the edge bits either remain unchanged across every one of its three continued pair curves, or toggle across every one. Let \(e_v\) be this common toggle bit at actual triple \(v\).

For any such collection of bits \(e=(e_v)_{v=1}^T\), choose the starting edge-bit on each actual normalized double circle. Propagate around that circle, changing exactly by \(e_v\) at its passage through \(v\). Because the true normalized circle is closed, consistency is precisely that the sum of its encountered \(e_v\)'s, counting every actual passage separately, is zero. For all circles this is exactly \(De=0\). Conversely these conditions suffice to define every edge-bit uniquely from the \(m\) initial bits, and they make the actual kernel-chain boundary vanish at every triple and every subdivision vertex. Each normalized circle contains at least one genuine open edge or isolated circle segment on which to choose its initial bit. Therefore the vector space of kernel one-cycles has dimension
\[
                     m+\dim\ker D=m+T-r.
\]
There are no two-chains in \(L\), so this is \(\dim H_1(L)\).

Every ordinary double subdivision vertex adds one degree-zero kernel basis element and the corresponding additional edge adds one degree-one kernel basis element. The isolated normalized double circles have Euler contribution zero. Among the actual graph with triples, its actual six half-edges at each of the \(T\) vertices give \(3T\) edges with triple endpoints, counted with their multiplicities, and each triple contributes two degree-zero kernel generators. Hence the kernel complex Euler characteristic is \(2T-3T=-T\), unaffected by the ordinary subdivisions. It follows that
\[
                        \dim H_0(L)=\dim H_1(L)-T=m-r .
\]
In the actual at-most-three-sheet case the independent inward chart at a triple shows that the true third interior-sheet indicator \(k\) on each double arc switches between zero and one along each continued pair through the triple. Thus the genuine assignment \(k\) itself has all triple toggle bits equal to one. It satisfies the just-checked kernel condition, and propagation around each actual normalized closed double curve gives \(D{\bf 1}=0\). This also gives the even number of passages on every such curve directly. Each actual triple has three normalized pair passages, so its column sum in \(D\) is \(3=1\) modulo two, even if several of the passages lie on the same normalized curve.

## 3. Homology of the actual image and complement

From the exact chain sequence and \(H_2(S^2;\mathbb F_2)=\mathbb F_2\), \(H_1(S^2;\mathbb F_2)=0\), \(L_2=0\), its long exact sequence gives
\[
 0\to\mathbb F_2\to H_2(Y;\mathbb F_2)\to H_1(L;\mathbb F_2)\to0 .
\]
At degree zero, the map \(H_0(S^2;\mathbb F_2)\to H_0(Y;\mathbb F_2)\) is an isomorphism because \(Y\) is the connected genuine image of the actual sphere. Thus the same sequence gives \(H_1(Y;\mathbb F_2)\cong H_0(L;\mathbb F_2)\). In particular their first and second Betti numbers are exactly \(m-r\) and \(1+m+T-r\), respectively.

Ordinary Alexander duality for this actual compact locally contractible finite image subset of the independently known sphere gives
\[
\widetilde H_i(S^3-Y;\mathbb F_2)\cong\widetilde H^{\,2-i}(Y;\mathbb F_2).
\]
Over a field the cohomology dimensions equal the computed homology dimensions. For \(i=0\) this gives precisely \(2+m+T-r\) complementary connected components. For \(i=1\), first homology is the direct sum over the actual open chambers (there are finitely many), giving the asserted sum. For \(i=2\), the right side is the zero reduced degree-zero group of the connected \(Y\), so every open chamber has zero second homology. This does not require that its ordinary closure be a manifold; no such general assertion about middle-multiplicity chambers is made.

## 4. Genuine extreme chamber boundaries

The local genuine inward half-space charts at a smooth boundary point, transverse double, and independent triple show directly that the minimum zero-sheet sector and maximum full-three-sheet sector, when present, are each a single connected half-space, quadrant or octant. At ordinary points off \(Y\) the chamber count is constant. Hence the closure of any actual zero-sheet or full-three-sheet open chamber is a genuine compact connected three-manifold with locally flat corner boundary, with its interior exactly that chamber. Indeed there is only one relevant adjacent local sector at a boundary-image point; two distinct extreme chambers of the same sheet number cannot have contacting closures there, and this local corner condition supplies the true boundary chart at each point of its closure. Extreme chamber closures are proper subsets of the target and have nonempty boundary: a full target chamber closure would contradict the genuine locally changing sheet count across any open smooth boundary face. Each orientable closure is oriented by the known ambient sphere.

Write \(W\) for such an actual closure. Its interior is homotopy equivalent to \(W\) by the ordinary boundary collar, so the just-proved \(H_2(U;\mathbb F_2)=0\) gives \(H_2(W;\mathbb F_2)=0\). If its boundary had \(s\) components, the relative long exact sequence would include
\[
 H_3(W,\partial W;\mathbb F_2)\cong\mathbb F_2
 \longrightarrow H_2(\partial W;\mathbb F_2)\cong\mathbb F_2^s
 \longrightarrow H_2(W;\mathbb F_2)=0 .
\]
Surjectivity forces \(s\le1\), so \(s=1\) by the nonempty boundary condition. In particular its one actual embedded boundary is a connected orientable closed surface. Its genus \(g(W)\) satisfies
\[
2-2g(W)=\chi(\partial W)=2\chi(W)
       =2\bigl(1-b_1(U;\mathbb F_2)\bigr)
\]
by the ordinary Euler double formula for compact orientable three-manifolds, connectedness, the proven vanishing \(H_2\), and the zero absolute \(H_3\) for the nonempty-boundary case. Thus \(g(W)=b_1(U;\mathbb F_2)\). Summing over the actual extreme chambers only gives the stated upper bound \(m-r\).

If \(b_1(U;\mathbb F_2)=0\), this particular actual embedded boundary is a sphere; ordinary locally flat Schoenflies in the independently known target identifies its two sphere sides as known balls, and the connected actual \(W\) with no other boundary is one of those known balls. In particular if more than \(m-r\) actual full-three chamber closures carrying old triples occur, the nonnegative genus budget forces at least one of that collection to have genus zero. In a genuine ramified-unknot projection that actual full-three ball is also disjoint from \(K\) because each branch point has at most a singleton \(C\)-preimage and a genuine compactness-controlled neighborhood with at most one. It therefore has the three inverse known balls used in the separate same-projection single-disk-contact triple reduction. No claim that one of those inverse contacts is necessarily a disk, or that enough such chambers exist, is made. \(\square\)
