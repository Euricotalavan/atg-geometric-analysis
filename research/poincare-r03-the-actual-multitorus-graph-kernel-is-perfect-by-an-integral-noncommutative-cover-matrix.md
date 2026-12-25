# The actual multitorus graph kernel is perfect by an integral noncommutative cover matrix

Supply the actual [marked multitorus comparison over algebraically split zero surgery](poincare-r03-an-actual-marked-multitorus-comparison-over-algebraically-split-zero-surgery-forces-compact-image-silence.md). Thus \(Z\) is the genuine preferred-zero surgery on the actual algebraically split \(m\)-component known-sphere link, and is the union of two connected oriented pieces \(E,B\) on \(n=m+1\) genuine torus interfaces \(T_0,\ldots,T_m\). The given actual essential primitive \(\alpha_i\subset T_i\) bounds its sole oriented proper face in \(E\). Retain the specified torus bases \((\alpha_i,\beta_i)\). Write
\[
       q:\pi_1(Z)\twoheadrightarrow F(t_1,\ldots,t_m)
\]
for the actual collapsing homomorphism onto its two-vertex, \(m+1\)-edge cut graph, \(T_0\) the tree edge and the remaining actual edges the marked free stable letters. Put \(K_q=\ker(q)\). Then
\[
                    H_1(K_q;\mathbb Z)=0,
\]
so this **actual graph kernel is perfect**. Consequently for every subgroup \(U\le F(t_1,\ldots,t_m)\), the actual induced map \(q^{-1}(U)\to U\) is an isomorphism on integral abelianizations. In particular every homomorphism from \(\pi_1(Z)\) to a solvable group factors through its actual graph quotient. We make no assertion that the graph kernel is trivial, that it is finitely generated, or that a supplied \(Y\) is geometrically standard.

The proof uses the integral Mayer--Vietoris maps of genuine lifted pieces and explicit elimination with free-group deck entries. It is not a determinant over a commutative Laurent ring when \(m>1\). For \(m=1\) it recovers the vanishing integral cyclic homology of the genuinely specified zero filling in the [no-split two-torus Alexander register](poincare-r03-the-actual-no-split-three-unit-annular-chart-has-trivial-integral-alexander-module.md); the further identification with the exterior cover in that single-knot case refers to the actual lifted longitude.

## 1. The actual integral vertex and peripheral bases

The ordinary integral Mayer--Vietoris sequence for the real common tori contains
\[
 \bigoplus_{i=0}^{m}H_1(T_i;\mathbb Z)
 \xrightarrow{D_1}
 H_1(E;\mathbb Z)\oplus H_1(B;\mathbb Z)
 \longrightarrow H_1(Z;\mathbb Z)\longrightarrow
 \bigoplus_{i=0}^{m}H_0(T_i;\mathbb Z)\longrightarrow H_0(E)\oplus H_0(B).
\]
The last map is the genuine two-vertex graph incidence, with kernel free of rank \(m\). Since the true algebraically split all-zero surgery has \(H_1(Z;\mathbb Z)=\mathbb Z^m\), its map onto that kernel is an integral isomorphism; hence \(D_1\) is onto. Each of the two connected actual compact oriented vertex pieces has \(n=m+1\) boundary tori, Euler characteristic zero, zero third absolute homology, and \(b_2\ge n-1\): in the actual pair exact sequence the \(n\) boundary fundamental classes have exactly one common relation, the relative orientation class. Thus \(b_1\ge n\) on each side. The domain of the surjective \(D_1\) is free rank \(2n\), so the two ranks must equal \(n\), and its kernel, a subgroup of the free abelian domain, has rank zero and is zero. Therefore \(D_1\) is an integral isomorphism, and both actual first homology groups are free of rank \(n\).

The \(E\)-image of each actual \(\alpha_i\) vanishes because it bounds its genuine one-boundary oriented face. Projecting the isomorphism \(D_1\) onto \(H_1(E)\) then shows that the \(n\) images of the actual remaining \(\beta_i\)'s are an integral basis, denoted \(e_i\). Likewise the \(n\) images of the genuine \(\alpha_i\)'s in \(H_1(B)\) are a basis \(f_i\): to express any prescribed \(B\)-class using a preimage under \(D_1\) with zero \(E\)-coordinate, the coefficients of all \(\beta_i\) must be zero, since their \(E\)-images are a basis. Thus the \(\alpha_i\) images generate \(H_1(B)\), and as there are exactly \(n\) generating its free rank \(n\), they are a basis. Write the other marked \(B\)-images as
\[
                        [\beta_i]_B=\sum_{k=0}^{m} b_{ki} f_k,\qquad b_{ki}\in\mathbb Z.
\]
All these bases come from the actual paired ports. No conjectural recognition of either vertex topology is used.

## 2. The true graph cover and its integral noncommutative elimination

Let \(F=F(t_1,\ldots,t_m)\), \(R=\mathbb Z[F]\), and \(t_0=1\). Take the genuine connected regular cover \(\widehat Z\to Z\) corresponding to \(K_q\). The collapsing map kills the vertex and edge groups, so the actual connected lifts of any of the vertex pieces or tori are unchanged homeomorphic copies. Their lifted incidence graph is the universal covering tree of the given cut graph: the actual collapsing map is onto and the covering is its pullback of the universal graph cover. With deck action on the **left**, name a copy by \(g\in F\). The edge \(i\) can be oriented and its stable generator chosen so its lifted copy \(T_{i,g}\) joins \(E_g\) to \(B_{g t_i}\), choosing lifts first along the tree edge. This is the genuine left deck action because a further deck transformation \(h\) sends these endpoints to \(E_{hg}\) and \(B_{hg t_i}\). Reversing a free generator changes its displayed \(t_i\) to \(t_i^{-1}\), still a group unit.

Use ordinary integral singular homology of the cover, so sums of lifted classes have finite supports. The Mayer--Vietoris edge and vertex terms are the direct sums of the homology groups of the indicated copies, equivalently free left \(R\)-modules in the actual bases of §1. One can use collars of the true lifted interfaces and then the usual direct limit over finite subgraphs to obtain this exact sequence. Write coefficients on the left of each basis generator. For an edge \(\alpha_i\)-coefficient \(x_i\in R\) and \(\beta_i\)-coefficient \(y_i\in R\), the actual \(H_1\) edge-to-vertex homomorphism sends them to the two vertex registers
\[
         \text{\(E\)-coordinate at \(e_i\): } y_i,
    \qquad
         \text{\(B\)-coordinate at \(f_k\): }
                  -x_k t_k-\sum_{i=0}^{m} y_i t_i b_{ki}.
\]
The sign is the genuine Mayer--Vietoris difference. The right multiplication \(y_i t_i\) is precisely the actual translation of the labelled edge from \(E_g\) to \(B_{g t_i}\); it commutes with the left module action, and the integers \(b_{ki}\) are central. There is no replacement of noncommuting \(t_i\)'s by commuting powers.

This map is invertible over the full group ring, explicitly: for arbitrary prescribed \(E\)-coordinates \(Y_i\) and \(B\)-coordinates \(Z_k\), the unique preimage is
\[
       y_i=Y_i,\qquad
       x_k=\left(-Z_k-\sum_{i=0}^{m}Y_i t_i b_{ki}\right)t_k^{-1}.
\]
All terms have finite supports, and the specified order of multiplication by the inverse is on the right. Thus the actual \(H_1\) edge map is an integral module isomorphism, not a formal determinant assertion over a noncommutative ring.

The actual \(H_0\) edge-to-vertex map of the lifted graph of spaces is the ordinary incidence boundary of the universal covering **tree**, with finite support. It is injective: any nonzero finite edge chain has a finite forest as support, and in one nonempty component a leaf gives a nonzero incidence boundary coefficient. Consequently the exact lifted Mayer--Vietoris sequence gives
\[
                  H_1(\widehat Z;\mathbb Z)=0
\]
since the preceding \(H_1\) map is onto and the following \(H_0\) map injective. The actual cover has fundamental group \(K_q\), so its first integral homology is exactly the abelianization of that kernel. This proves perfectness.

Finally if \(U\le F\), the actual surjection \(q^{-1}(U)\to U\) has kernel \(K_q\). Since \(K_q=[K_q,K_q]\), it lies in the commutator group of \(q^{-1}(U)\); the induced map on abelianizations is therefore an isomorphism. In particular a homomorphism of \(\pi_1(Z)\) to any solvable group sends the perfect kernel to a perfect subgroup of a solvable group, necessarily trivial by its derived series. It thus factors through the indicated actual free graph quotient. None of this identifies the kernel itself with the identity, and no additional geometric recognition of a manifold follows just from its vanishing first homology.