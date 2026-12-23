# Saturated primitive-core drilling produces infinitely generated common-kernel coinvariants

## 1. Actual two peripheral free products and the joint image

Use the [simultaneous primitive-core drilling atlas](poincare-r03-global-primitive-core-drilling-atlas-retains-genus-and-forces-hyperbolic-cusps-at-distance-three.md), with its original irreducible, least-genus \(g\ge2\) Heegaard splitting and distance at least three. Drill the entire supplied system of \(g\) separated primitive cores on each side. The actual exterior \(E\) is finite-volume hyperbolic with \(2g\) different torus cusps, and the two actual relative compressionbodies \(C_A,C_B\) have common positive boundary \(\Sigma\). Put \(P_X=\pi_1 C_X=*_{i=1}^g P_{X,i}\), with each \(P_{X,i}\cong\mathbb Z^2\) a genuine negative torus subgroup. Indeed, the atlas cuts each \(C_X\) by \(g-1\) separating joining discs into the actual \(g\) torus products. Choose base paths along the actual tree of pieces, so that each factor is marked and the graph-of-groups edge injections are the trivial ones.

Let \(G=\pi_1 E\), and \(u_X:\pi_1\Sigma\twoheadrightarrow P_X\) be the actual positive-boundary maps. Each is onto by the compressionbody handle presentation. Write \(\alpha_X:P_X\to G\) for the actual inclusion maps. Van Kampen gives \(G=\pi_1\Sigma/(\ker u_A\cdot\ker u_B)\), so each \(\alpha_X\) is onto, and the actual joint image \(H=\operatorname{im}(u_A,u_B)\) is
\[
H=P_A\times_G P_B
 =\{(x,y):\alpha_A(x)=\alpha_B(y)\}.
\]
For the nontrivial inclusion, choose lifts \(s,t\in\pi_1\Sigma\) of \(x,y\) under \(u_A,u_B\), respectively. Equality in \(G\) writes \(s^{-1}t=ab\) with \(a\in\ker u_A,b\in\ker u_B\); then \(sa=tb^{-1}\) maps to the required pair.

Both \(L_X=\ker\alpha_X\) are nontrivial. Otherwise \(G\cong *_g\mathbb Z^2\), which has exactly \(g\) conjugacy classes of maximal rank-two abelian subgroups: in its Bass–Serre tree a rank-two abelian subgroup cannot contain a hyperbolic tree isometry (its centralizer embeds in the translations of its axis, since edge stabilizers are trivial), and so it fixes a vertex. The latter follows also by applying the common-fixed-point property for commuting elliptic isometries successively to two generators. But a torsion-free finite-volume hyperbolic 3-manifold group has exactly one such class for each end, here \(2g\). To see this last count geometrically, a rank-two abelian subgroup cannot contain a loxodromic element since its discrete torsion-free centralizer is cyclic; its nonidentity elements are parabolic with one common fixed point and belong to the same maximal cusp group. Different cusp labels have different orbits of parabolic fixed points. In particular **every** conjugate image of \(P_{A,i}\) meets **every** conjugate image of \(P_{B,j}\) trivially, since a shared nontrivial parabolic would have the same unique fixed point. Each peripheral factor itself injects, by the atlas.

## 2. Explicit square cycles in the joint image

For \(X=A,B\), let \(T_X\) be the Bass–Serre tree for the marked free product, using the above finite tree of torus pieces and trivial edge groups. The subgroup \(L_X\) acts freely on \(T_X\), because it intersects each conjugate peripheral vertex group trivially. Thus the quotient graph \(L_X\backslash T_X\) has fundamental group \(L_X\ne1\), and has a nonzero finitely supported rational cellular 1-cycle. The group \(H\) acts freely without inversions on \(T_A\times T_B\): a product vertex stabilizer lies in a conjugate \(P_{A,i}\) times a conjugate \(P_{B,j}\); its equality in \(G\) gives a common element of distinct opposite cusp groups, hence the identity with both entries trivial. Stabilizers of higher cells are contained in the corresponding vertex stabilizers. The quotient square complex \(S=H\backslash(T_A\times T_B)\) is therefore a two-dimensional \(K(H,1)\).

Here are all the cell labels needed for its top cellular boundary. Use the native underlying tree as a fundamental tree, choosing representatives of the vertices and edges with identical endpoints whenever incident. For a pair of oriented edge types \(e,f\), squares are indexed by \(z=\alpha_A(x)^{-1}\alpha_B(y)\in G\), where \(x,y\) label the two lifts. This value completely determines the orbit since both maps are onto. Replacing the \(A\) edge by its endpoint of type \(i\) makes that same label the left-quotient coset \(\alpha_A(P_{A,i})z\); replacing \(B\) with its endpoint of type \(j\) makes it the right-quotient coset \(z\alpha_B(P_{B,j})\). These are the only changes; there are no translating factors at endpoints of a fundamental tree. In the graph \(L_A\backslash T_A\), use the edge label \(\alpha_A(x)^{-1}\) and its left-quotient endpoints; in \(L_B\backslash T_B\), use \(\alpha_B(y)\) and its right-quotient endpoints. Write their chosen nonzero cycles as \(a=(a_e), b=(b_f)\), with entries in \(\mathbb Q[G]\) and their ordinary signed endpoint sums zero in the corresponding coset modules.

For each \(w\in G\), the chain \(c(w)\) with square coordinates
\[
c(w)_{ef}=a_e[w]b_f
\]
is a 2-cycle. In the boundary terms made from \(A\)-endpoints, the left-quotient projection commutes with right multiplication, so the \(A\)-endpoint sums remain zero after multiplying by \([w]b_f\). The \(B\)-endpoint terms vanish using the right-quotient projection and left multiplication, with the product boundary sign. This does not assume anything about zero divisors in group rings.

Fix one coordinate \(e,f\) with nonzero \(a_e,b_f\), and write their distinct support points as \(x_i,y_j\). Choose a loxodromic \(h\in G\) whose axis is not the axis of any nontrivial loxodromic \(y_jy_k^{-1}\). Such \(h\) exists because a non-elementary hyperbolic manifold group has infinitely many distinct loxodromic axes, for example by conjugating one loxodromic by powers of another with disjoint fixed points. A nontrivial support difference cannot commute with a nonzero power of \(h\): a loxodromic that did so would have the same axis, and a parabolic that did so would fix the two endpoints of that axis. For a collision
\[
x_i h^n y_j=x_k h^n y_\ell
\]
of distinct indexed pairs, both support differences are nontrivial, and the equivalent equation \(h^n(y_jy_\ell^{-1})h^{-n}=x_i^{-1}x_k\) holds for at most one \(n\) per quadruple. Thus there are no internal collisions outside a finite set of \(n\). Recursively choose further positive \(n\) whose support in this coordinate is disjoint from all previously chosen supports: each equation \(x_i h^n y_j=z\) for a previously used point \(z\) forbids at most one additional \(n\), since \(h\) has infinite order. The resulting \(c(h^n)\) are independent over \(\mathbb Q\) even in that single coordinate, all its coefficients being nonzero products. Since \(S\) has no 3-cells, \(H_2(H;\mathbb Q)\) is infinite-dimensional. In particular \(H\) is not finitely presented, since a finite presentation complex would give a finite-dimensional \(H_2\) for its group after attaching cells of dimension at least three.

## 3. The actual drilled common kernel, contrasted with filling

Put \(K^*=\ker u_A\cap\ker u_B=\ker(\pi_1\Sigma\to H)\). The map \(H_1(\Sigma;\mathbb Q)\to H_1(P_A;\mathbb Q)\) is an isomorphism: cutting and capping the \(g-1\) actual separating joining curves divides \(\Sigma\) into the \(g\) actual torus summands, which supply exactly the direct-sum generators of the torus-product compressionbody. As both arrows of \(\pi_1\Sigma\twoheadrightarrow H\twoheadrightarrow P_A\) are onto, it follows that \(H_1(\Sigma;\mathbb Q)\to H_1(H;\mathbb Q)\) is an isomorphism as well. The group homology five-term exact sequence now gives
\[
 (K^*/[\pi_1\Sigma,K^*])\otimes\mathbb Q
 \cong H_2(H;\mathbb Q)/\operatorname{im}H_2(\Sigma;\mathbb Q),
\]
which remains infinite-dimensional. Here the group homology of \(\pi_1\Sigma\) is the surface homology because \(g\ge2\). In particular no finite set of surface words can normally generate this drilled common kernel.

If the same original filling is simply connected, the filled joint image is instead \(F_g\times F_g\) by the same elementary product-kernel identity. Its second rational homology is finite-dimensional \((g^2)\); this contrast concerns a genuine change of kernel under filling. The theorem supplies neither a proper physical common-kernel carrier on \(\Sigma\), nor a compressing disk, nor a second filling slope. The auxiliary square complex is not identified with the native square carrier of the filled Heegaard diagram.
