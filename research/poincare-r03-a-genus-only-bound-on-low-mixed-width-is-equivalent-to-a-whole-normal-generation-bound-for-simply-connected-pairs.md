# A genus-only bound on low mixed width is equivalent to one on whole normal generation for simply connected pairs

Fix a genus \(g\ge2\) and any family of actual oriented simply connected Heegaard outputs equipped with their original named genus-\(g\) pairs. Let \(J_{d_*}\) be the optimized rank-\(d_*=(g-1)^2+1\) mixed width, and \(J_{\mathrm{ng}}\) the optimized width of packets normally generating the whole common kernel in the original surface group. Both optimize the maximum representative length divided by the ordinary surface systole over smooth marked negatively curved metrics and their allowed finite packets. The following are equivalent:

1. \(J_{d_*}\) is uniformly bounded in this genus.
2. \(J_{\mathrm{ng}}\) is uniformly bounded in this genus.
3. The original oriented named Heegaard pairs have only finitely many simultaneous equivalence types.

In particular, for the full actual simply connected family the open genus-only upper-bound target for whole normal generation is equivalent to the same qualitative target for the smaller mixed rank. The result does not assert that either bound exists, or a computable or numerical conversion between the bounds.

## 1. Whole normal generation controls the actual mixed rank

Write \(G=\pi_1\Sigma\), let \(K\) be the intersection of the two genuine bank kernels, and write \(L_A,L_B\) for the original integral meridian lattices. Simple connectivity and the handlebody pushout identify the common quotient as \(G/K=F_g\times F_g\): the image of \(G\) in that product is subdirect and its two-factor common quotient is the actual closed group. Also \(H_1(\Sigma)=L_A\oplus L_B\) since the output is a homology sphere, so \(K\) lies in \(\gamma_2 G\). In the degree-two quotient of the surface group the mixed space is \((L_A\wedge L_B)\otimes\mathbb Q/\mathbb Q\omega\), with \(\omega\) the original surface relation. It has dimension \(g^2-1\). Every mixed basis wedge comes from the commutator of two actual based words in the opposite bank kernels with those homology vectors: each bank contains based representatives of all classes in its own meridian lattice. Conversely the degree-two class of a common-kernel word has no pure component, because either bank kills its own lattice and is injective on the opposite lattice in homology. Thus \(K\) has the full mixed image.

Conjugation by \(G\) acts trivially on \(\gamma_2G/\gamma_3G\). Consequently any packet normally generating \(K\) spans this full mixed image. This works on each unchanged marked metric, so \(J_{d_*}\le J_{\mathrm{ng}}\). If primitive packets are required, taking primitive roots does not leave \(K\) because \(G/K\) is torsion-free; the rational degree-two class is rescaled by the nonzero exponent.

## 2. Finite original pairs suffice without an effective conversion

The [actual finite-pair theorem at the two-row threshold](poincare-r03-bounded-mixed-rank-gives-finite-simply-connected-pair-types-already-at-the-two-row-threshold.md) gives implication 1 to 3.

For each actual simply connected pair, \(G/K=F_g\times F_g\) is finitely presented. It admits a finite presentation on the images of any fixed finite generating list of \(G\): add those generators with word definitions to a finite product presentation, express its old generators as words in the new list, and eliminate them by Tietze moves. Lifting the resulting finitely many relators to \(G\) gives actual words whose normal closure is \(K\). Their closed geodesic representatives on one fixed smooth negative metric have finite lengths and that metric has positive systole, so \(J_{\mathrm{ng}}<\infty\) for each pair. The quantity depends only on the simultaneous oriented named pair type: a surface diffeomorphism in the marking class of a pair equivalence transports the metrics and both kernels together. Taking the maximum over the finitely many types in 3 proves 2.

This argument takes a maximum after finiteness, not an effective enumeration of which actual one-torus fillings are simply connected. It does not use any recognition theorem for an arbitrary simply connected closed three-manifold.
