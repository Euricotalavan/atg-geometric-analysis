# An actual bordered-carrier re-cut: the crude obstruction and a primitive-lid width gate

Let \(M=A\cup_\Sigma B\) be a closed orientable irreducible simply connected manifold with a real Heegaard splitting of least genus \(g\ge2\). Let \(P\subset\Sigma\) be a connected proper essential subsurface with nonempty boundary, let \(Q=\overline{\Sigma\setminus P}\), and put \(r_P=1-\chi(P)\). Choose actual disjoint compressing disks on each side with boundaries in \({\rm int}\,P\), with numbers \(s_A,s_B\). Disjointness is required within each chosen system, not between the two systems. In particular \(P\) may be an actual common-kernel carrier; the [rank-two carrier and Loop Theorem criterion](poincare-r03-actual-minimal-common-kernel-carriers-and-adaptive-pinching.md) guarantees at least one disk of each type in a carrier, not either large system below.

There is a genuine width re-cut along a regular neighbourhood of \(P\) with the chosen disks. Its **unabsorbed** estimates cannot lower genus by themselves in an integral homology sphere, for a precise homological reason. If one side's marked lid curves are actually jointly primitive in \(P\times I\), the correct smaller width estimate can force a real genus contradiction. This applies independently of the Type L midpoint architecture, but does not assert that the needed primitive system or cut sizes always exist.

## 1. Literal bordered re-cut and the complementary tunnel handlebodies

Choose a true collar \(\Sigma\times[-1,1]\), and isotope the meridians to meet this collar in their actual boundary collars. Let \(Y\) consist of \(P\times[-1,1]\) together with the thickened proper chosen disks outside the collar. These are real \(2\)-handles on the two different physical lids. On each lid the chosen curves are disjoint; curves from opposite sides need not be disjoint on the original \(\Sigma\). Do not cap any boundary spheres by declaration. The first forward handle stage is the genuine \(P\times I\) handlebody of genus \(r_P\), followed by the two systems of actual \(2\)-handles. Its thick genus is at most \(r_P\).

The closure \(Z=M\setminus {\rm int}\,Y\), rounded at the interface, consists of the actual handlebodies \(A'\) and \(B'\) obtained by cutting the two sides along the chosen proper disks, glued through the literal product \(Q\times[-1,1]\). The residual cut-disk spots stay where the actual cuts leave them. In this description no negative boundary surface is presumed to be a compression body. Write \(c=\#\pi_0 Q\), \(C_A=\#\pi_0 A'\), and \(C_B=\#\pi_0 B'\). The gluing graph \(\mathcal G\) has these \(C_A+C_B\) genuine cut-handlebody vertices and one edge for each of the \(c\) genuine shared \(Q\) components; let \(\ell_Z=\#\pi_0\mathcal G\). Empty-incidence cut components are kept as vertices.

Choose an actual disjoint proper arc system in each \(Q\) component cutting it to one disk, with distinct endpoints in its real cuff boundaries. View the arcs in the middle gluing surface in \(Q\times I\). Drill their genuine disjoint spanning crosscut tunnels, with endpoints on the real \(\partial Z\). This shaves boundary half-neighbourhoods on the two handlebody sides without changing their handlebody types, and cuts their shared gluing surfaces to the \(c\) literal disks. The tunnel complement is thus the actual cut handlebodies joined along these physical disk spots. Traverse a spanning tree of each component of \(\mathcal G\): a joining spot gives a boundary sum and adds the genera, and identifying the two actual spots for each remaining graph edge adds one handle. The total tunnel-complement handlebody genus is exactly
\[
 \begin{aligned}
 G_Z
   &= (g-s_A+C_A-1)+(g-s_B+C_B-1)
                  +(c-C_A-C_B+\ell_Z)\\
   &=2g-s_A-s_B+c+\ell_Z-2.
 \end{aligned}
\tag{1}
\]
The first two terms follow by counting real disk cuts; a nonseparating cut lowers total genus by one, and a separating cut raises the number of components instead. A complementary component need not have met any \(Q\) edge; the formula retains its own handlebody.

Build \(Z\) from these actual \(0/1\)-handlebodies, then restore the crosscut tunnels as genuine \(2\)-handles on their lateral annuli. Reverse this order relative to \(\partial Y=\partial Z\), and concatenate at that true interface with the inside order. This makes an actual linear Scharlemann–Thompson decomposition of the same closed \(M\). It is harmless if either interface or thick level is disconnected or includes spheres: no boundary is filled by assumption, and [Scharlemann–Thompson, *Thin position for 3-manifolds*, printed pp. 232–236](https://web.math.ucsb.edu/~mgscharl/papers/thinpostn.pdf) counts a sphere as zero and sums the \(2g_i-1\) complexities of the positive-genus thick components. The reverse \(0\)-handles are the actual final \(3\)-handles. If both total genus bounds \(r_P,G_Z\) were at most \(g-1\), the width would contradict the primary irreducible non-Haken formula \(\{2g-1\}\); simple connectivity rules out positive-genus incompressible surfaces by the Loop Theorem. No assumption about incompressibility of the cut interface is used.

## 2. Why the unabsorbed test cannot fire

Let \(r_A,r_B\) be the ranks of the spans of the chosen actual meridian boundary classes in \(H_1(\Sigma;\mathbb Q)\). A disjoint multicurve with \(s\) components and \(C\) complementary components in a connected closed orientable surface has homology span of rank \(s-C+1\): its relations are the actual oriented boundaries of the cut components, with their sole overall relation (equivalently use the dual graph of the cut). For the meridian system on a handlebody, these surface cut components correspond exactly to the cut-handlebody components: each has connected boundary, and deleting its cut-disk spots leaves a connected surface. Thus \(r_A=s_A-C_A+1\), and likewise for B. Substituting in (1),
\[
                       G_Z=2g-r_A-r_B+b_1(\mathcal G).
\tag{2}
\]
The two actual meridian homology spaces are complementary because \(H_1(M;\mathbb Q)=0\) by Mayer–Vietoris. The selected spans are therefore independent of one another, and both lie in the image of \(H_1(P;\mathbb Q)\). Consequently \(r_A+r_B\le r_P\), and \(G_Z\ge2g-r_P\). In particular the crude two-peak test with unchanged \(P\times I\) cannot prove descent: if \(r_P\le g-1\), then its complementary peak is already at least \(g+1\). Taking additional separating or parallel disks without changing the actual width construction does not evade this obstruction; their component counts are present in (2).

## 3. Absorbing a genuinely primitive lid

Suppose that every component of the **actual P cut along the chosen A-meridian boundary curves** meets an original boundary circle of \(P\). On each cut component choose disjoint proper arcs from an original cuff to the real incident cut-cuff sides, one to each side. These can be chosen inductively by spanning two distinct boundary circles in the already cut component; such a span leaves it connected. The successive starts can be placed in separate slots of the original cuff, because after every spanning cut that original portion remains on the merged boundary. At the paired cut cuffs choose the endpoints in the same true phase before restoration. Restoring the cut curves therefore joins the indicated two arcs to make disjoint genuine proper arcs \(\eta_i\) in \(P\), crossing their corresponding A curve once and no other A curve. Their vertical product disks \(\eta_i\times I\) in the **actual** \(P\times I\) are geometric duals on the A lid.

Thus attaching all those A \(2\)-handles yields a genuine handlebody \(Y_A\) of genus \(r_P-s_A\), by ordinary actual primitive \(1/2\)-handle cancellations. One can see this as deleting the corresponding disjoint dual handles: each selected attaching circle has its one transverse hit and misses all other selected dual belts. The actual original B attaching annuli are still on the real other lid of \(Y_A\); they are used only after forming \(Y_A\), and are not claimed disjoint from the A duals in the old product chart. Start the forward Y order with a \(0/1\) description of this genuine \(Y_A\) instead, then attach those true B \(2\)-handles. The inside peak bound is now \(r_P-s_A\), and the same outside chart has the genuine bound (2).

It follows that the following two simultaneous inequalities are impossible in the stated least-genus simply connected setting:
\[
                r_P-s_A\le g-1,\qquad
                r_A+r_B\ge g+1+b_1(\mathcal G),
\tag{3}
\]
under the actual primitive-lid condition. The roles may be exchanged. Unlike the crude version, (3) is not excluded just by the ambient rank inequality when \(r_P\ge g+1\). The content is a genuine thin-width obstruction to a specified dense arrangement of marked disks, not an assertion that a higher-rank common-kernel carrier has that arrangement. Creating or forcing appropriately primitive disk systems, or replacing the complementary crosscut order by a genuinely lower-width order, remains open.
