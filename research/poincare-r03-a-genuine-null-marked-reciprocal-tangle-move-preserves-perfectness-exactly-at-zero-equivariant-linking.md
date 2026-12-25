# A genuine null-marked reciprocal tangle move preserves perfectness exactly at zero equivariant linking

Supply an actual circle-free marked top-cell tangle exterior \(W\) in the known domain ball, with its exact rose epimorphism \(q:\pi_1(W)\twoheadrightarrow F_g\). Retain a genuine dual-surface hierarchy and its actual group-ring incidence matrix as in the [square kernel module theorem](poincare-r03-the-actual-dual-surface-hierarchy-gives-a-square-group-ring-kernel-module-and-finite-cover-homology.md). Assume \(K=\ker q\) is perfect (possibly trivial). Supply a genuine oriented zero-framed unknot \(\eta\subset\operatorname{int}W\), unknotted in the independently known whole domain sphere, for which the actual based class satisfies \(q(\eta)=1\). Use its actual positively oriented meridian \(\mu\) and its preferred zero-linking longitude \(\lambda\) in that known sphere.

For any nonzero integer \(n\), perform the genuine reciprocal filling with slope \(\mu+n\lambda\) on this actual unknot. This is the [null-marked move](poincare-r03-a-null-marked-unknot-supports-a-genuine-nonlocal-reciprocal-change-of-the-actual-top-cell-tangle.md): it preserves the known domain sphere and the full boundary mark, with an induced epimorphism \(q_n\) on the new true exterior \(W_n\). There is an exact finite-support equivariant linking element \(L\in\mathbb Z[F_g]\), defined on the actual old kernel cover, for which
\[
 L^*=L,\quad \operatorname{aug} L=0,\qquad
 H_1(\ker q_n;\mathbb Z)\ \cong\
 \mathbb Z[F_g]\big/\mathbb Z[F_g](1+nL).
\]
Here \(*\) is the integral anti-involution taking each group element to its inverse. In particular, for every \(n\ne0\),
\[
 \ker q_n\ \text{is perfect}\quad\Longleftrightarrow\quad L=0.
\]
If \(L\ne0\), then some finite regular \(q_n\)-factoring cover of the actual new \(W_n\) necessarily has extra first homology over some prime field, detectable by a terminating finite-certificate search. This is only a move test for perfectness, not a test of triviality or a proof that permitted repairs fail.

## 1. The old kernel cover has zero ordinary first and second homology

Let \(X\to W\) be the connected regular cover associated to \(K\), with deck group \(F_g\) acting on the left. In the actual dual-surface cut the vertex pieces of this cover are copies of the genuine connected cut \(V\), and edge spaces are copies of its actual proper cut surfaces, indexed by the edges of the free-group Cayley tree. In particular the integral first-homology edge-to-vertex map on direct sums is exactly the marked \(\mathcal D\) of the square module theorem. The genuine \(V\) has \(H_2(V;\mathbb Z)=0\), as established by the known-sphere complement and Alexander duality in the [dual-surface hierarchy](poincare-r03-a-circle-free-marked-top-cell-tangle-has-a-terminating-dual-surface-hierarchy-and-an-infinite-kernel-alternative.md). The proper cut surfaces have nonempty boundary, and also have zero \(H_2\).

The ordinary graph-of-spaces Mayer–Vietoris sequence for this actual tree therefore gives an injection of \(H_2(X;\mathbb Z)\) into the kernel of its edge-to-vertex map on \(H_1\), with image exactly that kernel. This can be obtained on finite subtrees and passed to the union, since ordinary compact singular chains meet only finitely many of the actual locally finite vertex and edge collars. The module theorem identifies \(H_1(X;\mathbb Z)=K/[K,K]\) with \(\operatorname{coker}\mathcal D\). By the assumed perfectness this cokernel vanishes, and that theorem's two-sided inverse argument for the square matrix gives that \(\mathcal D\) is invertible. Consequently \(H_2(X;\mathbb Z)\) also vanishes. Thus we have precisely both absolute homology vanishing statements needed below, not an assumed recognition of \(X\) as a simply connected space or an identification of its topology.

## 2. Genuine lifted tubes, their equivariant linking, and the new actual quotient

Because \(q(\eta)=1\), the true tubular neighbourhood of \(\eta\) lifts to disjoint actual solid-torus neighbourhoods indexed freely and transitively by \(F_g\), each mapping homeomorphically onto the old tube. Choose the reference lift \(\widetilde\eta\); denote its translates by \(f\widetilde\eta\). Deck transformations preserve the orientation pulled back from the actual oriented exterior. Orient all these cores and all their meridians coherently by deck translation. The family of lifted tubes is locally finite.

Write \(X^\circ\) for the closure after drilling all these actual tube interiors. It is connected: a compact path in \(X\) meets only finitely many tubes and its excursions can be replaced by paths on their connected torus boundaries. In the pair \((X,X^\circ)\), excision along the locally finite tube collars identifies \(H_2(X,X^\circ;\mathbb Z)\) with the direct sum of the meridian-disk relative groups of their solid tori. For ordinary singular homology this is a direct **sum**, not an unrestricted product: every finite chain has compact image meeting only finitely many tube collars. One may equivalently use slightly enlarged disjoint collars and exhaust the excision computation by finite collections on each compact chain. Orient the relative meridian disk to give \(+1\) intersection with its own lifted core. The exact sequence of the pair and the two vanishings proved in §1 give the boundary isomorphism
\[
  H_2(X,X^\circ;\mathbb Z)\ \xrightarrow{\;\cong\;}\ H_1(X^\circ;\mathbb Z)
       =\bigoplus_{f\in F_g}\mathbb Z[f\widetilde\mu].
\]
Thus the actual first homology of the drilled cover is the free rank-one left module over \(R=\mathbb Z[F_g]\), with generator the oriented reference meridian \(\widetilde\mu\). No other generator has been discarded.

The entire reference lifted longitude \(\widetilde\lambda\) is a loop on the reference tube. It bounds a compact integral 2-chain in \(X\), since \(H_1(X)=0\); take its boundary on the actual peripheral torus and the chain transverse to the oriented core lifts, using small interior perturbations. Its relative class in the pair just computed has coefficient
\[
 \ell(f)=\operatorname{lk}_X(\widetilde\lambda,f\widetilde\eta)
\]
at the meridian disk of the indicated actual core. Here linking means the algebraic intersection of that compact chain with the indicated oriented core. The coefficient is independent of the chain: the difference is an absolute 2-cycle in \(X\), zero in \(H_2(X)\). The usual algebraic intersection of a boundary chain with a closed curve is zero; all chains can be taken in the interior away from \(\partial X\) using a collar. Only finitely many coefficients occur by compactness and the local finiteness of the lifted cores. Define
\[
 L=\sum_{f\in F_g}\ell(f) f\in R.
\]
The actual longitude class in \(H_1(X^\circ)\) is exactly \(L\widetilde\mu\), by the boundary isomorphism. The coefficient of \(1\) is the self-linking of the genuine framed push-off in the reference lift, not an independently prescribed cone or surgery coefficient.

For \(f\ne1\), the reference longitude is joined to its core by its true push-off annulus inside its own tube, disjoint from \(f\widetilde\eta\). Hence
\(\ell(f)=\operatorname{lk}_X(\widetilde\eta,f\widetilde\eta)\).
Linking between two disjoint null-homologous oriented loops in this oriented 3-manifold is symmetric: use compact transverse bounding 2-chains for the two loops and take the boundary of their oriented one-dimensional intersection chain; the signed endpoint equality is the equality of the two boundary intersection numbers. Compactness means there are no ends at infinity. The actual orientation-preserving deck action now gives
\[
 \ell(f)=\operatorname{lk}_X(f\widetilde\eta,\widetilde\eta)
        =\operatorname{lk}_X(\widetilde\eta,f^{-1}\widetilde\eta)=\ell(f^{-1}).
\]
At \(f=1\) the symmetry condition is automatic. This proves \(L^*=L\). If the reference lift is changed to \(a\widetilde\eta\), the same expression has coefficient at \(f\) equal to the old coefficient at \(a^{-1}fa\), so \(L\) changes only by conjugation \(aLa^{-1}\); vanishing is independent of that choice.

Project the compact bounding chain of \(\widetilde\lambda\) down to \(W\) and hence into its independently known whole domain sphere. Its boundary is the actual longitude \(\lambda\) with its original orientation, because the chosen tube maps by a homeomorphism. The intersections of this projected chain with the actual \(\eta\), counted with multiplicity, are exactly the sum over the actual lifted cores of the upstairs intersections. This is a legitimate finite sum by the same compactness. In the known sphere this linking is zero, by the supplied actual preferred zero framing. Thus \(\operatorname{aug}L=\sum_f\ell(f)=0\), including the actual diagonal term.

The old homomorphism restricted to the drilled actual exterior kills both the meridian and the longitude of this marked tube: the meridian already bounds its old disk, and the longitude is a push-off of the \(q\)-null core. It therefore extends across the actual reciprocal filling. It is still onto, because the inclusion of the drilled exterior into the old exterior is onto on fundamental groups (move loops off the tube, or use van Kampen). The actual induced regular cover of the new tangle exterior is obtained by filling every reference and translated tube of \(X^\circ\) with the precisely corresponding slope, since the old peripheral action is trivial. There is no change of deck group and no branching: each lifted new filling solid torus maps homeomorphically onto the new marked solid torus.

Ordinary Mayer–Vietoris for these locally finite genuine filling solid tori now gives
\[
 H_1(\ker q_n;\mathbb Z)=H_1(X_n;\mathbb Z)
       =R\widetilde\mu\big/\big\langle f(\widetilde\mu+n\widetilde\lambda): f\in F_g\big\rangle
       \cong R/R(1+nL).
\]
In detail, the other basis element of each peripheral torus maps to a generator of the corresponding new filling solid torus's \(H_1\), which eliminates that core generator; the one killed slope imposes exactly the displayed relation. The degree-zero incidence map into the newly attached solid tori and the connected drilled space is injective (one attaching torus per distinct new solid torus), so it adds no further first-homology term. This works with ordinary finite-support chains, just as for the genuine drilled relative groups. All slopes here are \(\mu+n\lambda\) in the actual zero framing of this known unknot; reversing the overall sign of a primitive slope does not change the relation.

## 3. The one-sided integral unit test and finite witnesses

A nonzero finite-support integral element \(P\) of \(R=\mathbb Z[F_g]\) with a left inverse in \(R\) must be a monomial \(\pm f\). To see this, use the actual free group \(F_g\)'s bi-invariant total order, for example the Magnus order of [Kim–Rolfsen, Theorem 4 in §5](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/44019CA40411D7749286DAE05BA050C8/S0008414X00028509a.pdf/an-ordering-for-groups-of-pure-braids-and-fibre-type-hyperplane-arrangements.pdf#page=5). In a product of two nonzero finite-support group-ring elements the least and greatest group terms are respectively the product of the two least and the product of the two greatest terms. Each extremal term is attained uniquely: the order is invariant under both left and right multiplication, so decreasing a factor strictly decreases the product when the other factor does not increase. Its coefficient is therefore the product of two nonzero integers and cannot cancel. If the product is \(1\), then its least and greatest terms coincide, forcing each factor's support to consist of a single group element. The two integer coefficients multiply to \(1\), so they are units. This proves the one-sided assertion directly, without assuming a general unit conjecture.

Vanishing of the module \(R/R(1+nL)\) means exactly that \(1+nL\) has a left inverse. This element is self-adjoint and has augmentation \(1\). As a monomial \(\pm f\), augmentation \(1\) gives the positive coefficient, and self-adjointness gives \(f=f^{-1}\). The free group has no nonidentity element of order two (also immediate from its bi-order), so that monomial must be \(1\). Therefore vanishing is equivalent to \(nL=0\), hence to \(L=0\) for \(n\ne0\) because \(R\) is torsion-free as an abelian group. Conversely if \(L=0\) the displayed quotient is zero for every integral \(n\). The first homology of the actual kernel is its abelianization, proving the required perfectness equivalence.

If \(L\ne0\) and \(n\ne0\), this is a nonzero finitely presented integral free-group module, even without constructing new dual surfaces after the move. The elementary general finite-dimensional witness proof in [§1 of the perfectness decision theorem](poincare-r03-perfectness-of-the-actual-marked-tangle-kernel-is-decidable-by-a-finite-cover-or-an-integral-inverse.md) gives a prime \(p\) and a finite matrix image \(F_g\to L_0\) for which its reduced coinvariants are nonzero. Equivalently the scalar \(1+nL\) has nonzero cokernel in the finite regular group-ring action over \(\mathbb F_p[L_0]\). These are the actual \(q_n\)-factoring cover data. For clarity, even without building a new surface hierarchy, the group of that finite regular exterior cover is the inverse image of \(N=\ker(F_g\to L_0)\) under \(q_n\); it is an extension of the kernel by the free finite-index group \(N\). Choose arbitrary lifts of a free basis of \(N\) to split this extension. Its abelianization splits as the coinvariants of \(K_n/[K_n,K_n]\) plus \(N^{\rm ab}\): the additional commutator relations are precisely that this kernel abelianization be fixed under the chosen \(N\)-actions. Different lifts change those actions only by inner automorphisms, which vanish on the abelianization. Reducing modulo \(p\) proves that the actual cover has extra first homology beyond \(1+(g-1)|L_0|\). Enumerating primes and finite matrix tuples as in that theorem necessarily finds a finite witness here; alternatively compute the actual \(L\) from any compact bounding chain as above and use the exact vanishing test.

Nothing in this statement forces a perfect kernel to be trivial, forces the supporting unknot's equivariant linking to vanish in a prescribed repair, or obstructs a sequence of genuine marked moves that pass through nonperfect kernels. It is an exact single-move criterion under the initial actual perfectness hypothesis only.
