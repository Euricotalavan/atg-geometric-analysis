# Nonalternation in planar factor covers, and one strict eight-visit exclusion

**Status:** independently reviewed within the stated hypotheses; no general Poincaré proof or Lean formalization is asserted.

We use the actual common-kernel systole and finite signed array from the [foundational proof](R192-common-kernel-systole-and-signed-intersections.md). The results below constrain actual measured Gauss words. They do not imply that every eight-edge support is impossible or weakly reducible.

## 1. A planar chord restriction, independent of lengths

If the identity row has empty support, the projection c_A of c into the planar single-factor cover X_A is an embedded circle. Any two distinct visits to the same projected site would lift to an intersection with (1,b)c for some b≠1, and by at-most-once transversality this would be a nonzero identity-row entry. For any row label a of degree two, c_A and a c_A meet at exactly two distinct transverse points, by the same ordered-crossing lift count as in the foundation. Both are embedded, so each of the two arcs of a c_A between the crossings lies on a different side of c_A.

Suppose rows a,c are distinct and each has degree two. If their two crossing pairs strictly alternate along c_A, then a c_A and c c_A must meet on each side of c_A. To see this, take a compact genus-zero subsurface containing all three curves in its interior. After cutting along c_A, cap the old boundary components on either side. This embeds the two proper arcs there in a disk with alternating endpoints. They cannot be disjoint by the Jordan curve theorem. In particular a⁻¹c is a nonempty row. Equivalently, whenever a⁻¹c is absent from the row roster, the two corresponding crossing chords do not alternate. The same holds independently for columns. No assumption on geodesic lengths or a planar diagram enumerator enters this gate.

## 2. Application to inverse rectangles

Use the eight-edge case of an inverse pair of disjoint checkerboard rectangles with no identity vertex on either side. Choose the positive deck labels in the registration

    g1=(a,b), g2=(c,d), g3=(a⁻¹,d⁻¹), g4=(c⁻¹,b⁻¹),

with inverse negatives. Write p_i and n_i for the respective positive and negative reference visits of g_i. Assume eight distinct reference visits whenever making a claim about a cyclic order of all eight. The row chords are

    p1–n3, p2–n4, p3–n1, p4–n2,

and the column chords are

    p1–n4, p2–n3, p3–n2, p4–n1.

If among distinct row labels no ratio is in the roster, all row chords are noncrossing, and analogously for the columns. In particular this ratio condition holds if a and c freely generate a rank-two subgroup, because a reduced two-letter word in a,c cannot be a one-letter word; similarly if b,d freely generate rank two. When both families are noncrossing, each union-of-matchings four-cycle separately has its four p/n visits alternating by sign around c: if it had two positive visits consecutively in the restricted order, one of the two perfect matchings of that group would cross. This does not determine how the two groups are interleaved with each other. The more basic planar clause still applies individually in special arithmetic ratio cases.

For another independent necessary condition, choose any pivot i and the two indices j,k from the other pair ({1,2} versus {3,4}). The products g_i g_j and g_i g_k are nontrivial pure labels in opposite factors. On any chosen cut of the reference c, form X_l as the actual based surface loop from the forward c prefix to p_l and the reversed prefix from n_l, as in the [commutator gate](R194-independent-commuting-label-commutator-gate.md). Then the commutator of X_i X_j and X_i X_k lies in K and is nontrivial: commuting elements in the surface group generate a cyclic subgroup, but their pure factor images generate a noncyclic subgroup. Cyclically cancel the first X_i and last X_i⁻¹ to obtain the itinerary

    X_j X_i X_k X_j⁻¹ X_i⁻¹ X_k⁻¹.

Canceling adjacent literal c-prefix segments through each translated basepoint leaves six within-cut arcs. Their reference lengths group as the perimeters on the two triples {p_i,n_j,n_k} and {n_i,p_j,p_k} in the cut line coordinate. Each perimeter is twice its span. Each remaining arc is positive under the stated distinct visits, and the selected consecutive translates meet transversely, so the nontrivial closed loop can be rounded strictly shorter. Therefore for every cut,

    2[span(p_i,n_j,n_k)+span(n_i,p_j,p_k)] > L.

This cut condition uses no extra claim of free independence of a,c or of b,d. The rectangle's pure products suffice.

## 3. One actual cyclic word impossible for every set of positive gap lengths

Even the pass of both planar matching conditions does not certify realizability. For example, the following registered order passes both of those purely combinatorial tests but is geometrically impossible:

    p1, p3, n1, p4, n2, n4, p2, n3.

Call its eight consecutive forward gap lengths e₁,…,e₈, with sum L. In this order all row matching pairs are adjacent around the circle; the column matching chords are nested or adjacent. Now there are two genuine translated quadrilateral words

    g1 g4 g2 g3 = 1,     g1 g3 g2 g4 = 1.

Both identities follow component by component, with no commutation of a,c or b,d. In either word C_1 followed by the successive prefix translates gives four distinct supporting geodesics. The consecutive crossings use the corresponding positive entries, and the two opposite relative elements are nonidentity pure products, absent from the support because there is no identity row or column. Thus the actual opposite geodesics are disjoint. Any choice of native arcs between successive corners makes a simple quadrilateral. The selected orientation on each side can be chosen independently as either forward or backward on that native geodesic. At each corner its turn sign equals the positive I label multiplied by the signs of the two neighboring choices. In particular if there are two positive and two negative turns, the quadrilateral cannot be contractible: each turn has absolute value less than π, whereas hyperbolic disk Gauss–Bonnet requires absolute signed turn sum greater than 2π. Every such mixed-turn quadrilateral therefore has length strictly greater than L, by rounding in the nontrivial homotopy class.

For the first word take the arcs after transitions 1,4,2,3 to be forward, forward, backward, forward, respectively. The reference intervals are n1→p4, n4→p2, n2→p3 backward, and n3→p1. Their sum is

    e₂+2e₃+e₄+e₆+e₈.

For the second word take the arcs after 1,3,2,4 backward, backward, backward, forward. The intervals are n1→p3 backward, n3→p2 backward, n2→p4 backward, and n4→p1 forward. Their sum is

    e₂+e₄+e₆+2e₇+e₈.

Both choices have exactly two positive and two negative turns. But the two lengths add to 2(L−e₁−e₅)<2L, contradicting that both exceed L. This is one scope-exact native eight-edge exclusion with no numerical search in its proof. The argument does not treat coincident reference visits, shared identity-vertex rectangles, or the other cyclic words.

## 4. The abelian-factor branch of the translate-square gate

The [commuting translate-square theorem](R194-commuting-translate-square-and-guarded-reduction.md) supplies one more test on the original p_i–n_i crossing chords, distinct from the row/column matchings of §1. If b,d commute, then g1,g3 commute, as do g2,g4. Their respective products are nontrivial pure second-factor labels and hence absent from this no-identity support. Strict interleaving would force the corresponding product into the support with negative sign, so these two original chord pairs do not interleave. If a,c commute the same argument applies to (g1,g4) and (g2,g3).

If both pairs commute, there are also the two same-block label pairs (g1,g2) and (g3,g4). If one such pair interleaved, the inverse of its product would have to appear as a positive label distinct from the pair. Comparing coordinate-wise with the only two remaining positive labels forces one of a,c,b,d to be identity, a contradiction. For example (g1g2)⁻¹=g3 forces c=1, and (g1g2)⁻¹=g4 forces a=1. Thus in the fully abelian no-identity branch all four original crossing chords are pairwise nonalternating. This does not give an unguarded weak reduction. In the rank-two by rank-two branch, no pair of distinct positive labels commutes, so this square strengthening alone gives no restriction there.
