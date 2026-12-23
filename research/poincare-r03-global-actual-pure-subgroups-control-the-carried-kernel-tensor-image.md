# Actual pure subgroups determine the rational carried-kernel tensor image

Keep the genuine Heegaard maps \(G=\pi_1\Sigma\xrightarrow{\Phi}P=F_A\times F_B\) of an integral homology sphere, with \(\Phi\) onto and \(K=\ker\Phi\). Let \(S\subset\Sigma\) be an actual compact connected essential carrier with nonempty boundary and take its group \(F=\pi_1S\le G\) via a physical basepath. Put \(J=\Phi(F)\), \(H_A=H_1(F_A;\mathbb Z)\), \(H_B=H_1(F_B;\mathbb Z)\). Let \(A_0\le H_A\) be the integral image of the **actual pure subgroup** \(J\cap(F_A\times\{1\})\) under the first-factor abelianization, and define \(B_0\le H_B\) using \(J\cap(\{1\}\times F_B)\). These are images of true factors of elements of \(J\), not the coordinate intersections of \(H_1(J)\). Then
\[
 A_0\otimes B_0
   \ \subseteq\ \operatorname{im}\bigl(H_2(J;\mathbb Z)\to H_2(P;\mathbb Z)\bigr)
   \ \subseteq\ (A_0\otimes H_B)\cap(H_A\otimes B_0)
       \quad\text{in } H_A\otimes H_B .
\]
In particular the rational image is exactly \((A_0\otimes B_0)\otimes\mathbb Q\). The integral sandwich collapses if either \(A_0\) or \(B_0\) is primitive in its full factor lattice, but in general the two bounds are not identified.

## 1. Two genuinely natural homology spectral sequences

Project \(J\) onto its actual first-factor subgroup \(L_A\le F_A\), with kernel \(N_B=J\cap(\{1\}\times F_B)\), identified with a subgroup of \(F_B\). Use the genuine map of extensions
\[
 \begin{array}{ccccccccc}
 1&\to& N_B&\to&J&\to&L_A&\to&1\\
 &&\downarrow&&\downarrow&&\downarrow\\
 1&\to& F_B&\to&F_A\times F_B&\to&F_A&\to&1 .
 \end{array}
\]
All four base and kernel groups are free, allowing the trivial group and free groups of infinite rank. Their classifying graphs, or the free resolutions from their Cayley trees, give zero homology in degrees above one, also with arbitrary coefficients when used as base groups. In each homological Lyndon–Hochschild–Serre sequence only columns \(p=0,1\) and rows \(q=0,1\) remain. The only total-degree-two term is \(E^2_{1,1}\); it survives without any differential and is the full degree-two abutment. Naturality therefore identifies the actual degree-two map with
\[
 H_1(L_A;H_1(N_B;\mathbb Z))\longrightarrow H_1(F_A;H_B)=H_A\otimes H_B.
\]
Here the identification on the bottom agrees with the oriented mixed Künneth summand of the actual product, since the base factor is \(F_A\) and the fibre factor is \(F_B\).

For any actual \(L_A\)-element the conjugation action on \(H_1(N_B)\) is read using its lift in \(J\); changing a lift changes the action only by an inner conjugation on \(N_B\). Under the map to \(H_B\) this conjugation is the inner conjugation by the second coordinate of the lift, and acts trivially. Thus the coefficient map factors, as an \(L_A\)-module map, through \(B_0\) with **trivial** action. The displayed homology arrow factors through \(H_1(L_A;B_0)\) and then \(H_1(F_A;B_0)=H_A\otimes B_0\). This proves the first upper restriction. Interchanging the two actual factors gives the other upper restriction; the change of tensor order and orientation does not change either sublattice.

For the lower restriction take actual elements of the two pure subgroups with abelianizations \(a_0,b_0\). They commute in \(J\), so their true group torus class (the map of \(\mathbb Z^2\) with them as its ordered generators) maps to \(a_0\otimes b_0\). Such pure tensors generate \(A_0\otimes B_0\). Rationally the two upper subspaces intersect in the lower product, by choosing vector-space complements. Integrally the same direct-sum argument works if either one of the two lattices has an integral complement in its full factor lattice. No general saturation is asserted: for example the equal-parity subgroup of two infinite cyclic factors has degree-two image of index two in their torus homology, while the product of its pure subgroups has index four. This is a group example illustrating the integral distinction, not a claim about that subgroup as the image of an actual carrier.

## 2. What the stronger support says about real carried loops

Write \(K_S=F\cap K\). In the actual extension \(1\to K_S\to F\to J\to1\), the five-term sequence shows that the transgression of \(H_2(J)\) consists exactly of the classes in \(K_S/[F,K_S]\) that are zero in \(H_1(F)\). These are represented by actual common-kernel loops intrinsically homologically zero in \(S\). Naturality with \(1\to K\to G\to P\to1\) therefore identifies the rational span of their **global** coinvariants with the image of \((A_0\otimes B_0)\otimes\mathbb Q\) in the actual native tensor quotient
\[
 (H_A\otimes H_B)\otimes\mathbb Q\ \big/\ \mathbb Q\, M^{-{\mathsf T}} .
\]
This also describes all carried common-kernel coinvariants when the complement of \(S\) is connected, because then the [actual integral carrier Mayer–Vietoris argument](poincare-r03-global-connected-complement-carriers-have-an-exact-mixed-tensor-support-obstruction.md), §1, injects \(H_1(S)\) into \(H_1(\Sigma)\). For a disconnected complement the asserted rational description here is only for the intrinsically homology-zero subset.

In particular, if either pure lattice vanishes, all these global coinvariants vanish. If both are nonzero, choose nonzero \(a_0,b_0\) as in §1 and genuine based loops in \(S\) lifting the corresponding pure elements of \(J\). Their commutator is a genuine carried common-kernel loop with global tensor class \(a_0\otimes b_0\), by the same natural torus transgression. That rank-one nonzero tensor is not an integral or rational multiple of the full-rank \(M^{-{\mathsf T}}\), since \(g\ge2\); hence the carried class is nontrivial. More quantitatively the dimension of this rational span is \(\operatorname{rank}A_0\operatorname{rank}B_0\), decreased by one precisely when both pure lattices have full rank \(g\), which is exactly when their rational tensor product contains the full-rank scalar line. This criterion is stronger than support in the pure coordinate intersections of \(H_1(S)\). It neither supplies simple representatives nor assumes that an arbitrary tensor-supported class is carried.