# Actual simple threefold branch fibering is an invariant of the oriented marked upper axis pair

## 1. Scope

Let p:Q→S³ be a connected actual simple threefold branched cover of a classical knot K, with Q an oriented integral homology sphere. Assume both actual upper axes are individually marked: the index-two ramification R and singleton J, with orientations induced from one chosen orientation of K. Remove compatible open product tubes to obtain the true ordinary covering p:E'→E(K), with E'=Q\int N(R∪J) connected. Write ℓ_X for the integral linking character, taking value +1 on the positive meridian of X and zero on the other named meridian. This theorem does not require a disk for R, hyperbolicity, or Poincaré recognition.

**Claim.** K is fibered if and only if the primitive actual class ψ=2ℓ_R+ℓ_J on E' is fibered. In particular, two actual presentations with an orientation-preserving homeomorphism of the upper oriented marked axis pairs have lower knots that are either both fibered or both not fibered. Simultaneous reversal of the two axis orientations is allowed. A homeomorphism identifying the two named peripheral meridian characters up to simultaneous sign suffices. A mere homeomorphism of closed Q, or of the unmarked exterior, does not suffice.

## 2. Exact character and subgroup

The local ordinary meridian maps are μ_R↦μ_K² and μ_J↦μ_K in positively oriented transverse coordinates. Since Q is an IHS, H₁(E';Z) is free on the actual two meridians, by the relative homology sequence of disjoint tubes and excision. Thus p*ℓ_K=ψ exactly, with no independent longitude or framing assumption.

Choose a basepoint sheet, let G=π₁(E(K)), H=p_*π₁(E')≤G of index three, and N=kerℓ_K. The actual simple monodromy ρ:G→S₃ is surjective: simple meridians are transpositions, and the action is transitive. Its sign character is ℓ_K mod 2, since a knot group is meridionally normally generated and its abelianization is Z. In fact ρ(N)=A₃ because N=[G,G] and a surjective map carries the commutator subgroup onto the commutator subgroup. The subgroup H stabilizes one sheet, so H∩N has index three in N. More directly H∩N is the actual kernel of ψ and finite-index in N, which alone is enough for the reverse implication. ψ is surjective by the singleton meridian.

## 3. Both directions, genuine fibrations

If K fibers by a map f:E(K)→S¹ of meridional class ℓ_K, then f∘p is a locally trivial surface bundle: pull the covering back over a sufficiently small product interval of the bundle, and use elementary covering theory for product with a contractible interval. Its fibers are connected because N acts transitively on the three sheets (ρ(N)=A₃), equivalently because the induced class ψ is primitive. This is the actual upper exterior, not merely an abstract finite cover of a knot group.

Conversely suppose ψ fibers. The compact connected surface fiber of E' has finitely generated fundamental group, and the homotopy exact sequence identifies that group with H∩N. As this subgroup has finite index in N, adjoining finitely many coset representatives generates N. The classical knot exterior E(K) is irreducible independently of Poincaré recognition: every embedded sphere lies in S³ and has a ball on the side not containing the connected knot. Its group is torsion-free (for a nontrivial classical knot the exterior is aspherical by the standard irreducible incompressible-boundary Haken theory; the unknot case is the directly known solid torus). Consequently N is not Z/2. Stallings 1962, On Fibering Certain 3-Manifolds, Theorem 2, printed p. 95, now yields a genuine connected compact-surface fibration of the actual lower exterior inducing ℓ_K (up to reversing S¹). Primary theorem freshly verified at https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1 , lines 17–30, with the prescribed map construction §§2–5. The theorem explicitly assumes irreducibility to avoid Poincaré and excludes kernel Z/2; both assumptions have been independently checked on the classical lower side only.

On the single boundary torus, ℓ_K takes μ_K to 1 and the preferred longitude to 0. Thus there is one connected boundary circle of each fiber, of longitude slope. The ordinary exterior fibration is precisely the classical knot fibering condition; it extends in the standard collar model to the angular map on a tube of the binding K.

## 4. Marked invariance and genuine limitation

The two named meridian characters are determined by the oriented marked pair in the IHS. An actual pair homeomorphism as above pulls back each character individually, with common sign if both orientations reverse. Hence it preserves ψ up to sign, which preserves fibering. Applying §3 to the two actual ordinary branch presentations proves the claim.

This strengthens the negative result about axis-clear coherent annulus twists: even a completely different same-source operation preserving the actual oriented axis pair cannot fiberize a nonfibered lower knot. A construction that changes J, or changes the marked meridians (or reverses axes independently), is not excluded; disk preservation alone is not axis-pair preservation. It does not show that a hypothetical source admits a fibered presentation, nor does it imply lower knot-type uniqueness in the absence of further geometrical conditions.
