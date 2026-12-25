# The actual retained derivative perfect kernel is infinitely generated and obstructs factoring fibered covers

Supply the [actual retained derivative ribbon-plus trace](poincare-r03-the-retained-boundary-link-derivative-is-an-actual-ribbon-plus-cobordism-to-the-genus-two-cap.md) in its stipulated nonstandard original. Keep the actual known-sphere nontrivial knot zero surgery \(X=S^3_{\rm known,0}(a)\), the specified cross knot \(z\subset X\), and the actual map
\[
             G=\pi_1(X)\longrightarrow P=\pi_1(\widehat H),\qquad
             N=\langle\!\langle z\rangle\!\rangle\ne1,\qquad N=[N,N].
\]
Then the actual \(N\) is infinitely generated. Moreover no connected finite cover of the actual \(X\) factoring through this marked \(P\) has a fibration over a circle or an RFRS fundamental group. This includes every cover in every finite tower of actual regular solvable-deck covers starting at \(X\). Any connected finite cover of this \(X\) which is fibered or has an RFRS fundamental group must have a nonsolvable finite monodromy image on its real sheets, detecting the specified \(z\); at least one component of the actual preimage of \(z\) must have covering degree greater than one over \(z\).

No existence of such a cover, and no fibered-knot or virtual-fibering theorem about an arbitrary unknown original, is asserted.

## 1. The actual kernel cover cannot have a compact core

The preceding actual plus computation gives \(N\) perfect and nontrivial; the genuine \(\widehat H\) has \(H_1(\widehat H;\mathbb Z)=\mathbb Z\), so \(P\) is infinite. The connected actual \(N\)-cover \(X_N\) therefore has infinitely many sheets and is noncompact. Since \(a\) is a true nontrivial knot in the known sphere, Gabai's irreducibility of its preferred-zero filling applies to \(X\). Irreducibility passes to all covers of an orientable irreducible 3-manifold by the classical covering sphere theorem, including an infinite cover: see [Meeks--Simon--Yau, *Embedded minimal surfaces, exotic spheres, and manifolds with positive Ricci curvature*, Theorem 3](https://math.jhu.edu/~js/Math748/meeks-simon-yau.pdf#page=28), or the classical proof in [Hatcher, Theorem 3.15, printed p.73](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=74). This statement does not use sphere recognition from a simply connected group alone.

If \(N\) were finitely generated, Scott's compact core theorem would give a genuine connected compact codimension-zero submanifold \(Q\subset X_N\) with inclusion an isomorphism of fundamental groups. See [Scott (1973), *Compact Submanifolds of 3-Manifolds*, JLMS 7, 246--250](https://doi.org/10.1112/jlms/s2-7.2.246), explicitly restated by Scott with Harris in the opening of [*The Uniqueness of Compact Cores for 3-Manifolds* (1996), p.139](https://msp.org/pjm/1996/172-1/pjm-v172-n1-p07-s.pdf#page=2). As \(X_N\) is connected noncompact without boundary, \(Q\) has nonempty boundary. Perfectness gives \(H_1(Q;\mathbb Q)=0\). The half-lives/half-dies equality for the homology of the boundary of the actual compact orientable \(Q\) gives \(b_1(\partial Q)=0\), so **each real boundary component is a sphere**.

By irreducibility each of those actual spheres bounds a true ball in \(X_N\). If one such ball is on the \(Q\)-side, the connected interior of \(Q\) lies inside that ball, so the inclusion of \(\pi_1(Q)\) into \(X_N\) is trivial, a contradiction. Otherwise every such ball lies on the exterior side, disjoint from \(\operatorname{int}Q\). These outside balls have disjoint interiors (each is the component on its outside side, and an additional boundary sphere of \(Q\) cannot lie in its interior). Attach all these actual balls. The result is a compact embedded boundaryless codimension-zero submanifold in the connected \(X_N\), both open and closed, which contradicts noncompactness. Thus \(N\) is not finitely generated.

In fact the identical core argument excludes a nontrivial finitely generated perfect subgroup of infinite index in the genuine \(G\). A perfect finite-index subgroup is impossible here as well because its image in the infinite cyclic abelianization of \(G\) would have finite index and hence be nonzero.

## 2. The actual factoring covers and their necessary sheet monodromy

Let \(X_H\to X\) be any actual connected finite cover, with \(H< G\) its based subgroup. Factoring through the marked \(P\)-cover means precisely \(N\subset H\), equivalently \(H\) is the preimage of a finite-index subgroup of \(P\). This equivalence includes nonregular covers; its condition is independent of the basing choice because \(N\) is normal.

For a factoring cover, every map from \(H\) to an abelian group kills \(N\). If this actual closed orientable \(X_H\) fibers over a circle, take the connected fiber character (if a bundle description has disconnected fiber, first pass to its connected-fiber description over a circle). The group of its real surface fiber is the kernel of \(H\to\mathbb Z\) from the bundle exact sequence. It contains \(N\). A subgroup of a closed orientable surface group is the group of its actual connected covering surface; the compact and noncompact surface classifications imply that a nontrivial such group has nonzero integral abelianization. Thus it cannot be the nontrivial perfect \(N\).

For RFRS use exactly [Agol, *Criteria for virtual fibering* (2008), Definition 2.1](https://arxiv.org/pdf/0707.4522#page=2): a descending finite-index filtration with trivial intersection such that each next subgroup contains the kernel of the map from its predecessor to rational homology. If \(N\subset H\), inductively \(N\) is a subgroup of every term, since the real \(N=[N,N]\) is killed by every abelian quotient of that term. The intersection is therefore nontrivial. This uses only the definition, not any virtual-fibering or geometrization theorem.

If a connected factoring cover is followed by a regular solvable-deck cover, its deck map kills \(N\) by perfectness. Thus its descendant cover still contains \(N\), and induction gives the asserted obstruction for arbitrary finite towers of such real covers.

Finally let \(X_H\) be a finite cover which is fibered or has an RFRS group. Its real finite sheet action gives a finite quotient
\[
        G\longrightarrow Q_{\rm mon}\subset\operatorname{Sym}(G/H),
        \qquad \ker=\operatorname{core}_G(H).
\]
If the specified \(z\) were killed, its entire actual normal closure \(N\) would lie in this kernel and hence in \(H\), making \(X_H\) a factoring cover, already excluded. Therefore the real monodromy of \(z\) is nonidentity. The image of \(N\) in \(Q_{\rm mon}\) is then a nontrivial perfect normal subgroup, so the monodromy image is nonsolvable. A circuit around the actual embedded \(z\) permutes the sheets according to this very monodromy; the orbit lengths are the covering degrees of the actual lifted circles in its preimage. A nonidentity permutation has a nontrivial orbit and thus an actual lifted circle of degree greater than one. This is a necessary test on supplied covers, not an assertion that nonsolvable sheet monodromy makes them fibered or RFRS.