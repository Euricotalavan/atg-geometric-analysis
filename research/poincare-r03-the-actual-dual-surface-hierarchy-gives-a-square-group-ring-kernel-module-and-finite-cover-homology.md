# The actual dual-surface hierarchy gives a square group-ring kernel module and finite-cover homology

Keep the actual circle-free regular marked top-cell extension of an integral homology-sphere Heegaard presentation, its true exterior \(W\) in the known domain ball, and the marked epimorphism \(q:\pi_1(W)\to F_g\) onto the actual first-bank rose. Use the supplied final genuine dual surfaces \(F_i\) and connected cut piece \(V\) of [the terminating relative hierarchy](poincare-r03-a-circle-free-marked-top-cell-tangle-has-a-terminating-dual-surface-hierarchy-and-an-infinite-kernel-alternative.md). Their respective genera are \(h_i\), with \(H=\sum_i h_i\). The actual side inclusions of \(F_i\) into \(V\) are \(j_i^-,j_i^+\), where following a positive \(x_i\)-crossing leaves the minus side and enters the plus side. Use precisely these two true maps, identified across the original cut.

Set \(\mathcal R=\mathbb Z[F_g]\), and \(K=\ker q\). Then the abelianization of the actual kernel, with the natural \(F_g\) deck action, has an exact square free \(\mathcal R\)-module presentation
\[
 H_1(K;\mathbb Z)=\operatorname{coker}\mathcal D,\qquad
 \mathcal D:\bigoplus_{i=1}^g \bigl(\mathcal R\otimes_{\mathbb Z}H_1(F_i;\mathbb Z)\bigr)
            \longrightarrow\mathcal R\otimes_{\mathbb Z}H_1(V;\mathbb Z),
\]
whose formula on an actual word coordinate is
\[
 \mathcal D(w\otimes z\text{ in summand }i)
    =w\otimes (j_i^-)_*z-w x_i\otimes (j_i^+)_*z .
\]
Both free modules have rank \(2H\) over \(\mathcal R\). This orientation uses the outgoing minus side and incoming plus side; reversing the edge convention changes the corresponding marked basis, not the module.

For any fixed finite transitive right \(F_g\)-set \(\Omega\) of size \(d\), let \(W_\Omega\) be the true connected cover of this same exterior induced by that action through \(q\). Evaluating the same differential on the actual sheet permutation module, namely
\[
 \mathcal D_\Omega(s\otimes z\text{ in summand }i)
       =s\otimes (j_i^-)_*z-(s\cdot x_i)\otimes (j_i^+)_*z,
\]
gives an actual integral square matrix of size \(2Hd\), and
\[
 H_1(W_\Omega;\mathbb Z)
         \cong\operatorname{coker}\mathcal D_\Omega
                           \ \oplus\ \mathbb Z^{\,1+(g-1)d}.
\]
The free splitting need not be canonical; the cokernel is the canonical kernel of the map to the indicated sheet graph homology. On the one-sheet action \(\mathcal D_\Omega\) is unimodular. Finally \(K\) is perfect exactly when the square \(\mathcal D\) has a two-sided inverse over \(\mathbb Z[F_g]\). In that event every one of these actual finite covers obtained by factoring through \(q\) has just the displayed free first homology.

These statements concern one fixed actual marked exterior, not every representation of its group or an unknown original. In particular a perfect kernel need not be the trivial group; the earlier relative hierarchy leaves the infinite-generation alternative. No converse from homology of factoring finite covers to perfectness or to a good extension is asserted.

## 1. The actual marked tree differential

Each surface \(F_i\) is orientable of genus \(h_i\) with exactly one boundary circle, so its integral first homology is free of rank \(2h_i\). The connected cut \(V\) is an actual compact submanifold of the known \(S^3\), of boundary genus \(2H\), and the hierarchy computed its first Betti number as \(2H\). Its integral first homology is free as well: glue it to its actual complementary closure in the known sphere. The genuine Mayer--Vietoris sequence gives
\[
 H_1(\partial V;\mathbb Z)
          \ \cong\ H_1(V;\mathbb Z)\oplus
                     H_1(\overline{S^3\setminus V};\mathbb Z)
\]
since \(H_2(S^3)=H_1(S^3)=0\). Thus \(H_1(V;\mathbb Z)\) is a direct summand of a free finite-rank abelian group.

Use the genuine covering of \(W\) corresponding to \(K\). By the marked hierarchy this is built from one actual copy \(V_w\) of \(V\) at each vertex \(w\) of the Cayley tree of \(F_g\), and genuine product collars of the actual \(F_i\) from \(V_w\) to \(V_{w x_i}\). The vertex and edge pieces lift homeomorphically because \(q\) kills the vertex and edge groups. A choice of lift of the original basepoint and its true stable-letter paths fixes the displayed vertex and edge names. Deck group elements act by left word multiplication; the induced action on the abelianization of \(K\) is well defined since any change of representative of a deck element conjugates by a member of \(K\), acting trivially there.

Apply the ordinary integral Mayer--Vietoris sequence for these genuine pieces and their product collars. One can first take finite connected subtrees, using the two endpoint inclusions of each actual edge collar, and then pass to the direct limit: compact chains have finite support in the real locally finite tree of pieces. Equivalently the degree-one part of the graph-of-spaces sequence is
\[
 \bigoplus_{\text{edges}}H_1(F_i)
       \longrightarrow
 \bigoplus_{\text{vertices}}H_1(V_w)
       \longrightarrow H_1(\widehat W;\mathbb Z)
       \longrightarrow
 \bigoplus_{\text{edges}}H_0(F_i)
       \longrightarrow
 \bigoplus_{\text{vertices}}H_0(V_w).
\]
The first map is the difference of the actual two inclusions. The last map is the oriented incidence of the actual tree (up to a common sign on each edge), and is injective on finite-support edge chains, because a nonempty finite subtree has a leaf at which the induced incidence cannot cancel the unique contributing leaf edge. This proves the cokernel formula in degree one. Every term carries its true deck action. Identifying vertex and edge sums with their displayed free \(\mathcal R\)-modules gives exactly \(\mathcal D\) as above. The rank count is
\[
                  \sum_i2h_i=2H=\operatorname{rk}H_1(V).
\]
And \(H_1(\widehat W;\mathbb Z)\) is the abelianization of \(K=\pi_1(\widehat W)\). This proof needs no asphericity inference from an abstract graph-of-groups presentation.

## 2. The actual covers through the fixed marked quotient

For the action on \(\Omega\), the same actual graph-of-spaces reasoning applies to its degree-\(d\) cover. Each genuine vertex piece and edge collar again lifts to complete copies; their new incidence graph has one vertex per sheet, and one oriented edge of label \(i\) from \(s\) to \(s\cdot x_i\). It has \(d\) vertices, \(gd\) genuine edges and is connected by transitivity. Edges that are loops or repeated parallel edges are actual occurrences and are counted separately. The same actual Mayer--Vietoris sequence gives kernel and cokernel of the incidence map in the ordinary connected graph. Its first homology is free of rank \(1+(g-1)d\). Consequently there is an exact sequence
\[
 0\longrightarrow \operatorname{coker}\mathcal D_\Omega
   \longrightarrow H_1(W_\Omega;\mathbb Z)
   \longrightarrow H_1(\text{sheet graph};\mathbb Z)
   \longrightarrow0 .
\]
It splits as an exact sequence of abelian groups since the last group is free. The first differential has exactly the stated formula because the same marked inclusions are placed at their actual two sheet endpoints. In particular this is not an assumption that a presentation of the kernel over a commutative field still encodes the noncommuting sheet action.

For the trivial one-sheet action the graph is the original rose and the homology map to it is \(q_*\), by the preserved ordered dual-crossing rule. The actual first homology theorem for circle-free tangles proved that \(q_*:H_1(W;\mathbb Z)\to H_1(F_g;\mathbb Z)\) is an integral isomorphism: the true meridians of the proper tubes form a basis and their actual relator exponent columns form an integral basis. Thus \(\operatorname{coker}\mathcal D_\Omega=0\) in this one-sheet case. A surjective square integer matrix is unimodular, giving the specialization assertion even if \(H=0\), when the unique empty matrix is understood as an isomorphism of zero modules.

## 3. Perfectness and an exact finite group-ring inverse certificate

The formula of §1 says \(K\) is perfect precisely when \(\mathcal D\) is surjective over \(\mathcal R\). A surjective endomorphism of a finite-rank free left module has a right inverse: choose a preimage of each basis member, and extend by module linearity. Because the source and target here have the same free rank, this yields a square-matrix right inverse upon choosing integral bases of the finite surface and vertex first homologies. For clarity the following elementary argument promotes it to a two-sided inverse in this exact noncommutative ring.

The free group is residually finite. For example the elementary Magnus formal expansion \(x_i\mapsto 1+X_i\) detects a nontrivial reduced block word by its nonzero block monomial coefficient, as in the [lower-central calculation](poincare-r03-a-circle-free-actual-top-cell-tangle-has-the-same-nilpotent-quotients-as-its-marked-free-bank.md). Reduce the coefficients modulo a prime not dividing that coefficient and truncate the series beyond its degree. The units with constant coefficient one in that finite truncated noncommutative polynomial ring form a finite group detecting the given word. Thus any finite set of distinct group elements can be separated simultaneously in a single finite quotient of \(F_g\), by taking the product of finitely many separating quotients for all their pairwise differences.

In any finite square matrix identity over \(\mathbb Z[F_g]\), if one matrix entry is nonzero then it is a finite nontrivial integral sum of distinct group elements. Choose just such a finite quotient separating those elements. The given entry remains nonzero in \(\mathbb Z[Q]\) for that quotient \(Q\), since the distinct group elements are distinct basis elements in its group ring. Suppose now that a square pair of matrices has composition the identity in one order but not the other. The nonzero entry of the difference in the other order would remain nonzero under the above finite quotient map. But over \(\mathbb Q[Q]\), the regular action represents the group ring faithfully as endomorphisms of a finite-dimensional rational vector space. The induced square matrices act on a finite-dimensional direct sum of those spaces. A one-sided inverse of an endomorphism of a finite-dimensional vector space is automatically a two-sided inverse, a contradiction. This argument works with the actual left-module coefficient convention (equivalently with matrices over the opposite ring and the right regular action); it is an assertion about endomorphism composition, not a silent commutation of coefficients.

This proves directly the needed matrix direct finiteness over \(\mathcal R\). Thus if \(K\) is perfect, a two-sided inverse of \(\mathcal D\) exists in the same integral group ring; conversely such an inverse gives zero cokernel and perfectness. A displayed finite-support inverse supplies an exactly checkable algebraic certificate, by multiplication and free reduction of its finitely many word terms. This statement is only a certificate condition for perfectness, not a decision procedure for invertibility or for the original tangle.

Finally \(\mathbb Z[\Omega]\) is a right \(\mathcal R\)-module by its given finite sheet action. Tensoring the displayed inverse identity with this module retains the inverse identity, and its differential is exactly the integral \(\mathcal D_\Omega\) of the true sheets. Hence every such actual factoring cover has first homology \(\mathbb Z^{1+(g-1)d}\) when \(K\) is perfect. It is not asserted that every finite cover of \(W\) is obtained by this factorization through \(q\); the separate genuine finite-witness theorem detects a nontrivial kernel by some finite image *not* factoring through \(q\). Nor does the perfect-kernel certificate imply that the kernel is trivial or that the supplied extension has handlebody exterior.
