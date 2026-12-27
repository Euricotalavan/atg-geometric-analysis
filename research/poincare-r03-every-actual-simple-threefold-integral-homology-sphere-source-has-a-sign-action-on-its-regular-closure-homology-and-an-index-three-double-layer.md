# Every actual simple threefold integral homology sphere source has a sign action on its regular-closure homology and an index-three double layer

**R613 — arbitrary actual link-branch presentation, without a special splitting system.** Let \(Q\to S^3\) be a supplied connected simple threefold branched cover of the independently known sphere along a genuine nonempty tame link \(L\), with the branch meridians acting by transpositions on the three sheets. Assume \(Q\) is an oriented integral homology sphere; simple connectivity and irreducibility are not needed. Let \(X\) be its actual regular \(S_3\)-closure, let \(\sigma\) generate its actual rotation subgroup \(C_3\), and choose the genuine reflection \(\tau\) corresponding to the original singleton-sheet stabilizer, so that \(X/\langle\tau\rangle=Q\). Let \(Y=X/\langle\sigma\rangle\) be the actual ordinary double branched cover of the same known sphere along \(L\). Write
\[
    A=H_1(X;\mathbb Z),\qquad B=H_1(Y;\mathbb Z).
\]
Then the full actual integral \(S_3\)-action on \(A\) is the sign action, and the genuine **ordinary** threefold covering \(f:X\to Y\) has exact marked push-forward sequence
\[
  0\longrightarrow A\xrightarrow{f_*}B\xrightarrow{\chi}\mathbb Z/3\longrightarrow0,
\]
where \(\chi\) is its actual covering character. In particular \(b_1(X)=b_1(Y)\), and the actual push-forward is an isomorphism on every primary torsion subgroup away from \(3\). These assertions include torsion, and do not require the actual link \(L\) to be a knot or to have a special surface presentation.

When \(B\) is finite, \(A\) is finite of order \(|B|/3\). For every prime \(\ell\ne3\), the torsion linking pairing of \(B\) on its \(\ell\)-primary subgroup, transported by that exact isomorphism from \(A\), is exactly three times the linking pairing on \(A\). In fact the identity
\[
             \ell_Y(f_*a,f_*a')=3\ell_X(a,a')
\]
holds on all torsion classes \(a,a'\in A\), including the \(3\)-primary part. No unmarked replacement of the original actual source is asserted.

This recovers the sign-action and index-three conclusions of the repository's [R586 two-surface matrix calculation](poincare-r03-the-actual-two-surface-special-cover-has-an-exact-dihedral-cyclic-layer-matrix-and-three-primary-homology-register.md) by an elementary argument with strictly broader geometric hypotheses; that specific earlier matrix theorem has additional special-presentation conclusions not asserted here. Homology of dihedral branched covers has substantial classical literature, including Chumillas–Montesinos, Math. Ann. 280 (1988), 483–500, and Davis, *The homology of irregular dihedral branched covers of \(S^3\)*, Math. Ann. 301 (1995), 519–528, [author primary paper pp.519–521](https://jfdavis.pages.iu.edu/papers/d_dihedral.pdf#page=1), concerning the homology of the irregular quotient. No claim of general bibliographic novelty is made.

## 1. Actual closure, actual twofold branch and exact integral sign action

The connected simple degree-three cover has transitive monodromy on three letters, and its branch meridional transpositions generate a subgroup containing a transposition. Thus its monodromy image is \(S_3\), not \(C_3\). Complete the regular six-sheeted cover of the true link exterior by its actual transverse order-two disk-tube branch charts. This is the actual connected oriented closed \(X\) carrying its genuine deck \(S_3\)-action. Every nontrivial isotropy subgroup is an actual order-two reflection stabilizer along an inverse branch circle: the longitudinal monodromy commutes with the local meridian transposition, hence lies in the centralizer of that transposition in \(S_3\), and the local completion introduces only the order-two isotropy. Consequently the rotation subgroup is free, so \(f\) is indeed a connected ordinary threefold covering. Quotienting by that subgroup leaves the sign character of \(S_3\); each meridian is odd, hence \(Y\to S^3\) is the actual ordinary double branched link cover. Quotienting by the chosen reflection subgroup restores the original irregular degree-three covering including its original completed branch charts. These are the usual actual regular/irregular closure identifications, as in Davis loc. cit., §1 pp.520–521, or Cahn–Kjuchukova, *Linking Numbers in Three-Manifolds*, Discrete Comput. Geom. 66 (2021), §2.1, [authors' primary article](https://pmc.ncbi.nlm.nih.gov/articles/PMC8550321/).

The quotient map \(q:X\to Q\) is an actual oriented degree-two branched cover with ordinary codimension-two branch link \(D\) in the actual \(Q\), namely the genuine singleton-sheet branch elevations of \(L\). The actual other double-sheet ramified elevations of \(L\) have no new ramification under \(q\): their stabilizers have already been absorbed by the original transposition in the threefold cover. The fixed circles of the chosen \(\tau\) project homeomorphically onto the actual components of \(D\). We prove the sign assertion integrally, rather than applying an ordinary covering transfer across a branch set.

For an arbitrary closed oriented pair with this genuine double-branch map, define the homological Umkehr
\[
 q^!:H_1(Q;\mathbb Z)\longrightarrow H_1(X;\mathbb Z),\qquad
       q^!=\operatorname{PD}_X^{-1}q^*\operatorname{PD}_Q,
\]
using integral Poincaré duality on the actual closed manifolds. It agrees with the ordinary covering transfer on classes represented in the branch-free complement: represent the class by a finite sum of oriented loops there, perturb to a disjoint smooth embedded oriented one-cycle, and use its integral oriented normal Thom classes in actual disjoint tubular charts. Over these charts the map \(q\) is an honest orientation-preserving local homeomorphism, so the Thom classes pull back to the Thom classes of the full actual inverse one-cycle. This gives the asserted equality by naturality of their extensions to the closed manifolds, including classes of finite order. If a class \(a\in H_1(X;\mathbb Z)\) is represented by loops off the fixed circles, its actual projected cycles avoid the branch link. On these actual complements the usual ordinary transfer of \(q_*a\) is the sum of the original cycle and its \(\tau\)-translate; perturbations downstairs can be lifted and do not alter the classes. Thus on the **closed** actual groups
\[
                     q^!q_*=1+\tau_*.
\]
This argument uses integral Thom classes of actual embedded one-cycles, not just rational invariant homology.

There is also a direct exterior check not requiring a branched-transfer extension theorem. Remove small genuine branch tubes upstairs and downstairs. The inclusion of the upper complement onto the closed \(X\) is surjective on \(H_1\) by general position for actual loops. The lower complement has integral \(H_1\) freely generated by the genuine component meridians, by the integral relative sequence and excision for the actual link in \(Q\), since \(H_1(Q)=H_2(Q)=0\). Ordinary unbranched transfer in the complement sends every lower meridian to its actual once-around upper meridian (which covers it twice); each transferred meridian dies in \(H_1(X)\) by its actual filled disk. The ordinary norm identity on these complements therefore also gives \(1+\tau_*=0\) on the whole closed integral \(A\).

Since \(H_1(Q)=0\), either proof shows \(\tau_*=-1\) on \(A\). The true group relation \(\tau\sigma\tau^{-1}=\sigma^{-1}\) becomes \(\sigma_*=\sigma_*^{-1}\), because the scalar \(-1\) commutes with every abelian-group automorphism, and \(\sigma_*^3=1\) forces \(\sigma_*=1\). Thus the entire \(S_3\)-action on \(A\) is exactly its sign action, even on torsion.

## 2. Exact integral inclusion under the free threefold covering

Use the actual ordinary covering sequence
\[
    1\longrightarrow K=\pi_1(X)\longrightarrow G=\pi_1(Y)
             \xrightarrow{\chi}C_3\longrightarrow1.
\]
The conjugation action of \(G\) on \(K/[K,K]=A\) is the just-proved trivial rotation action (with possibly the inverse deck convention, also trivial). The quotient \(G/[K,K]\) is therefore a central extension of a cyclic group by the abelian group \(A\), hence is abelian: choose one actual lift of the cyclic generator and note that every element is a product of a power of that lift with an element of the central kernel. Since the reverse inclusion \([K,K]\subset [G,G]\) is automatic, this proves \([G,G]=[K,K]\). Abelianization now gives the exact stated injection and quotient. In particular, it is precisely the genuine \(f_*\) and its actual covering character, not an abstract group-order equality. The index three proves equal ranks, and the image of \(A\) contains every primary torsion component of \(B\) of order prime to three, so the induced actual maps on those components are isomorphisms.

For the ordinary orientation-preserving degree-three covering \(f\), use its integral ordinary transfer \(f^!\) (equivalently the homological Umkehr by Poincaré duality); it satisfies \(f^!f_*=\sum_{j=0}^2\sigma_*^j=3\) on \(A\). For clarity, the torsion linking adjunction on these actual oriented closed manifolds is
\[
            \ell_X(f^!b,a')=\ell_Y(b,f_*a').
\]
Indeed define the torsion linking functional of \(b\) by taking a \(\mathbb Q/\mathbb Z\)-valued degree-one Bockstein preimage of its integral Poincaré dual in degree two, and evaluate it on a torsion one-cycle. Such evaluation is independent of the preimage because the change comes from a rational cohomology class and vanishes on torsion. Bockstein and evaluation are natural under the actual map \(f\), and the definition of \(f^!\) identifies the pulled-back dual with the dual of \(f^!b\). This gives the identity with the same orientation convention on both actual manifolds. Substituting \(b=f_*a\) proves the stated threefold scaling on all torsion. Only the genuine ordinary covering is used for this last transfer identity; the branched map has already been handled by loops and actual meridional disk capping. \(\square\)
