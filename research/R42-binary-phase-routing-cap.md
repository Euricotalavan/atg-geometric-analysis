# R42: A phase contraction attains, but does not beat, the routing bound

We retain the complex-field point-glued spectral control and the tensor \(T\) of [R41](R41-hyperbolic-nine-cross-routing-gap.md). Let \(H=h_{22}\) and \(t=(4-H)/(2-\sqrt2)\). In one base copy there are four inner--inner edges, eight inner--outer mixed edges, and four axial tethers. In \(T\) the mixed edges have capacity four and the tethers have capacity eleven. For independent path and shared-label lanes the R41 bound, before subtracting the tether charge, is \(4(7H+10)\) in physical price units per copy of \(T\).

## One valid contraction that is not an independent copying lane

Choose opposite adjacent terminal pairs, say \((X_+,Y_+),(X_-,Y_-)\). Give the first pair a tree carrying one bit \(x\), the second a disjoint set of tree edges carrying a second bit \(y\), and let both trees visit an inner auxiliary vertex \(z\). At any auxiliary site, require the ports belonging to each tree to agree. At \(z\) multiply by \((-1)^{xy}\). With one exposed bit at each of the four terminals, this contracts the binary wires to
\[
C=\sum_{x,y\in\{0,1\}}(-1)^{xy}|x,x,y,y\rangle.
\]
For each output assignment satisfying the equality constraints the tree-edge labels are unique, so the coefficients have no additional multiplicity.

For the planar square of side \(\sqrt2 t\), the binary character-table calculation in [Zhou, v3, p. 80](https://arxiv.org/pdf/2611.38525v3#page=80) gives physical price \((\sqrt2+2)t\). To transfer it to the four ends of the wedge, use the irreducible-support condition in [Grenfell, Definition 9.1 and Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21). Indeed, on the four factors in the displayed order the Pauli operators \(Z_1Z_2,Z_3Z_4,X_1X_2Z_3,Z_1X_3X_4\) preserve \(C\). At each individual factor their induced group contains both \(X\) and \(Z\); this acts irreducibly on the two-dimensional factor over \(\mathbb C\), and the support of the grouped complement is its dual. Each of the four singleton gluings therefore adds the price of a rank-two wire of length \(2-t\). The resulting value is exactly
\[
(\sqrt2+2)t+4(2-t)=H+4.
\]
The other legs at a gluing port are scalar for this calculation. The same formula applies to the other adjacent matching by the symmetry of the selected Euclidean core price system, not an assumed symmetry of every spectral point.

## Exact dual cap

Use the fixed-budget dual from R41: outer tethers have length \(a=H-2\), inner--inner edges have length \(b=4-H\), and inner--outer edges have length 2. For an inner vertex such as \(x_+\), its four distances to outer terminals in this auxiliary graph are \(a,6-H,2,2\). The first and last two are attained by the tether and direct mixed edges; any alternative to a direct mixed edge must start with a tether and an inner--inner edge (cost \(a+b=2\)), or with another mixed edge (already cost 2). For the opposite terminal \(X_-\), the path \(X_-\,x_-\,y_+\,x_+\) has length \(a+2b=6-H\). A matching lower bound is certified by assigning potentials \(0,a,2,2,6-H,H,H,4\) to \(X_-,x_-,y_+,y_-,x_+,Y_+,Y_-,X_+\), respectively: each edge difference is at most its dual length. The other inner positions are symmetric.

Each equality tree contains its pair of terminals and \(z\). Doubling a spanning tree gives a traversal of these three marks, so its dual cost is at least half the sum of their three graph distances. Adding the two estimates gives at least \((2H+8)/2=H+4\). Thus a phase gadget never contributes more price than its dual charge. All independent route/copy lanes also obey the same charge, and edge copies for separate gadgets or lanes are charged separately. This proves the unchanged raw cap \(4(7H+10)\) per \(T\) for this restricted family.

The cap is sharp even with actual phase gadgets. In \(T^{\otimes2}\), take all eight dihedral images, with separate wire copies, of the following two trees: \(X_+\,x_+\,Y_+\) with the additional edge \(x_+\,y_-\), and \(X_-\,y_-\,Y_-\). The shared vertex for the phase is \(y_-\). The eight gadgets use 4 copies of each tether and 2 of each mixed edge. Of the remainder, use 6 copies of every inner--inner edge and 3 of every inner--outer edge for adjacent-terminal routes, using 18 further copies of each tether. Finally pair the 3 remaining copies on each inner--outer edge with those from the opposite outer terminal at the same inner mark. The value is
\[
8(H+4)+24H+24H+48=8(7H+10).
\]

This is a negative result for the specified two-equality-tree phase scheme, and an explicit saturation witness. It is not an upper bound for general covectors. R41 gives a strictly higher asymptotic assisted value on the same fixed resource, but neither R41 nor this test specifies a finite contraction achieving that strict improvement. The dual and resource accounting have independent analytic checks; the phase calculation has not been formalized in Lean.
