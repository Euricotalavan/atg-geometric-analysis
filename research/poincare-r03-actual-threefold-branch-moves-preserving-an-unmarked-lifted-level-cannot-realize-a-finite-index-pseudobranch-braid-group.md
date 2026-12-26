# Actual threefold branch moves preserving an unmarked lifted level cannot realize a finite-index pseudobranch braid group

## 1. Exact level-only obstruction

Let p:Σ_g→S² be a genuine connected simple threefold restriction as above, with g≥2, n=2g+4 actual downstairs branch marks P and the n degree-one upstairs pseudobranch marks J. In particular this applies to supplied genus at least three residual levels. Define
```
B_J = ker(PMod(Σ_g,J) → Mod(Σ_g)),
L_0 = {f∈LMod(S²,P): the unmarked lift is isotopic to id}.
H_J = ℓ_J(L_0) ∩ B_J .
```
The partial-marking lift map ℓ_J is the genuine map of the preceding theorem, [poincare-r03-the-actual-pseudobranch-marked-threefold-heegaard-level-has-an-injective-lift-map-and-an-isometric-teichmuller-embedding.md](poincare-r03-the-actual-pseudobranch-marked-threefold-heegaard-level-has-an-injective-lift-map-and-an-isometric-teichmuller-embedding.md), proved by the actual allowed-quadratic-differential pullback.

**Theorem.** H_J has infinite index in B_J. More precisely, there is an actual subgroup A≅Z^n of B_J supported on disjoint annuli containing the marked points, for which rank(A∩H_J)≤n−3. Thus even this one commuting family of genuine point pushes has at least three independent infinite-order directions modulo its intersection with the genuine downstairs lift image. In particular arbitrary prescribed pure pseudobranch braids on one fixed lifted level cannot be realized by such branch moves, even after allowing all liftable downstairs classes that act trivially on the unmarked level.

## 2. Proof using actual independent point projections

Choose one nonseparating simple closed curve on Σ_g. Its annular neighborhood contains n parallel disjoint core curves. By an ambient homeomorphism isotopic to the identity on the unmarked surface, place the actual points j_i of J on these cores, one on each; equivalently pull this system of curves back to the given points. To see the placement exists, move the finite ordered collection of points to any prescribed distinct positions by successively following arcs avoiding the other points and extending each isotopy of a point. Take disjoint narrow annuli around the resulting curves, each containing its own j_i only.

Let b_i be the mapping class that pushes j_i once around its core, supported in its own annulus and fixed on the boundary of that annulus, with all other points stationary. This is an actual endpoint of a point-pushing isotopy and becomes the identity class after forgetting j_i. The b_i commute by their disjoint supports. For each i apply the actual forgetful homomorphism that keeps j_i alone. It sends every b_k with k≠i to the identity and sends b_i to the push along its genuine nonseparating closed loop based at j_i. By the single-point Birman exact sequence for the negative-Euler-characteristic closed surface Σ_g, this element has infinite order: its based loop has infinite order, for example by its primitive nonzero image in H1(Σ_g;Z). Therefore any relation ∏b_i^{e_i}=1 has e_i=0 independently for each i. This constructs A=⟨b_1,…,b_n⟩≅Z^n without assuming arbitrary geometric braid projections or simultaneous point-push injectivity.

By the preceding injectivity theorem, identify H_J with a subgroup of LMod(S²,P). Every element of H_J fixes all the actual J marks individually. Since the projection J→P is bijective, its inverse lift class upstairs comes from a pure downstairs class. Hence H_J embeds in PMod(S²,P).

The primary Bestvina–Bux–Margalit paper *The dimension of the Torelli group*, §6.1 [Theorem 6.3, physical and printed page 25](https://margalit.droppages.net/papers/cdi.pdf#page=25), states the single-point Birman exact sequence for χ<0 used above. Their [Corollary 6.8, physical and printed page 26](https://margalit.droppages.net/papers/cdi.pdf#page=26), gives cd(PMod(S²,n))≤n−3, obtained by iterating the same sequence from PMod(S²,3)=1. The subgroup inequality for cohomological dimension is their Fact 6.5. In particular if a free abelian subgroup of rank k embeds, cd(Z^k)=k≤n−3. Apply this to A∩H_J (a subgroup of the finitely generated free abelian A). We obtain rank(A∩H_J)≤n−3, so A/(A∩H_J) has free rank ≥3. If H_J had finite index in B_J, then A∩H_J would have finite index in A, hence rank n, a contradiction.

This obstruction concerns level mapping classes preserving the fixed degree-three branched covering and the actual marked set J, with unmarked lift restricted to the identity class. It does not identify the ambient isotopy classes of the pseudobranch knot, give a bound on all possible three-dimensional moves (which can change levels or covers), or decide surjectivity after retaining only the ramified marks. In particular it is not a no-go theorem for every possible Hilden–Montesinos–Thickstun normalization sequence.
