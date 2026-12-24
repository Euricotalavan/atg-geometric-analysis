# Actual homology-sphere binding incidences form a tree and register all cone quotients

Take the physical restored bindings \(U_J\) and common outside \(N=\coprod_\alpha N_\alpha\) of the [actual two-sided level-drill construction](poincare-r03-two-sided-actual-root-bindings-carry-all-torus-obstructions-in-a-distance-three-level-drill.md), with original closed integral homology sphere \(M\). Do **not** assume \(N\) connected or any restored binding has connected boundary. Then the actual bipartite incidence multigraph of these bindings and outside components is a tree, and
\[
      \#\pi_0(N)-1=\sum_J b_1(\text{actual cuff-binding graph of }J).
\]
In particular the common outside is connected precisely when every actual cuff-binding graph is a tree. Every true outer torus individually separates \(M\) into two integral homology solid tori in the sense of homology groups, with complementary primitive meridional **homology slopes** on their common torus; no disk at either kernel is asserted.

There is also one simultaneous original group quotient,
\[
  \pi_1(M)\twoheadrightarrow
   *_{J}\ \pi_1^{\mathrm{orb}}\!\big(S^2(m_{J,1},\ldots,m_{J,r_J})\big),
\]
where every displayed nonunit order is a true proper winding of the indicated original binding \(J\). If \(\pi_1(M)\) is finite, then each binding has at most three nonunit orders. At most one binding can have three, and that genuine triple must be \((2,3,5)\) up to order, in which case the original group has a quotient \(A_5\) and its order is divisible by \(60\). For a trivial original group there are no three-order bindings.

## 1. Actual incidence and the marked rank-one kernels

Use collar open neighborhoods of the two disjoint unions \(\coprod_J U_J\) and \(\coprod_\alpha N_\alpha\) so that every genuine outer torus is one connected intersection component, and there are no others. The integral Mayer–Vietoris sequence contains
\[
 0=H_1(M)\ \longrightarrow\
 \bigoplus_{\text{outer }T} H_0(T)\ \longrightarrow\
 \bigoplus_J H_0(U_J)\oplus\bigoplus_\alpha H_0(N_\alpha)
 \ \longrightarrow\ H_0(M)\ \longrightarrow 0 .
\]
The middle map is the signed incidence matrix of the actual graph: a labelled edge for the real torus with its two actual incident blocks. Its kernel is the graph's integral cycle group; its cokernel records the connected components. Thus this genuine graph is connected with no cycles, including no parallel double edge. By [the whole actual boundary and Seifert homology calculation, §1](poincare-r03-actual-bindings-in-homology-spheres-have-planar-bases-coprime-roots-and-a-three-root-obstruction.md#1-the-whole-actual-boundary-map-forces-the-planarity-and-the-exact-divisibility), each restored base is planar with \(b_J\) true boundary circles, and its physical cuff-binding graph has first Betti number \(b_J-1\). The true number of outer edges is \(\sum_J b_J\), which the tree identity writes as \(\#\{J\}+\#\pi_0(N)-1\). This gives the equality and the claimed connectedness criterion.

Removing one actual edge of the incidence tree disconnects it into two connected sets of vertices. Joining the other genuine torus interfaces in each set gives the two actual compact connected sides \(R_-,R_+\) of its specified separating torus \(T\); both have sole boundary \(T\). The integral Mayer–Vietoris map
\[
            H_1(T)\xrightarrow{\cong}H_1(R_-)\oplus H_1(R_+)
\]
is an isomorphism because \(H_2(M)=H_1(M)=0\). Each side has free \(H_1\); its boundary map is onto, so the homology pair sequence and Poincaré–Lefschetz duality give \(H_2(R_\pm)=0\) as in the cited whole-boundary argument. The orientable manifold Euler characteristic with torus boundary is zero, forcing \(H_1(R_\pm)\cong\mathbb Z\). The two true inclusion kernels are therefore primitive rank-one sublattices of \(H_1(T)\) and, by the direct isomorphism, together form a basis. They give the stated actual slopes with geometric intersection one, independently of whether either such primitive class bounds a disk.

## 2. Keep all original binding quotients at once

Use van Kampen with collars on the actual gluing tree, transporting basepoints along a tree of true accesses across its named tori. Kill the actual groups of *all* \(N_\alpha\). A genuine edge relation then says only that its actual boundary subgroup in the corresponding \(U_J\) is killed. There are no stable letters and no relations between distinct surviving binding factors. Thus this quotient is precisely the free product of the \(\pi_1(U_J)\) modulo all their true outer torus images. The [physical cone calculation, §2](poincare-r03-actual-bindings-in-homology-spheres-have-planar-bases-coprime-roots-and-a-three-root-obstruction.md#2-the-old-complement-quotient-sees-the-real-cone-orders) identifies those factors with the displayed cone presentations; its §1 proves that each indicated list is pairwise coprime. Van Kampen here does not require actual edges to inject in the closed restored manifold.

For three pairwise coprime orders \(2\le p<q<r\), \(1/p+1/q+1/r<1\) except for \((2,3,5)\). Indeed \(p\ge3\) gives upper bound \(1/3+1/4+1/5<1\); \(p=2,q\ge5\) gives at most \(1/2+1/5+1/7<1\); and \(p=2,q=3\) leaves \(r=5\) or \(r\ge7\). The hyperbolic triangle presentation is infinite, and the spherical \((2,3,5)\) presentation is the rotation group of the icosahedron, \(A_5\). These are the orientation-preserving triangle groups from [Scott, *The Geometries of 3-Manifolds*, physical PDF pp. 20 and 58](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=20). Four or more actual orders permit a triple not equal to \((2,3,5)\), so killing all other cone generators gives an infinite triangle quotient of that factor. If two distinct factors are nontrivial, their free product is infinite by reduced word normal form. These observations prove the finite-group and simply connected gates on the actual supplied binding chart.
