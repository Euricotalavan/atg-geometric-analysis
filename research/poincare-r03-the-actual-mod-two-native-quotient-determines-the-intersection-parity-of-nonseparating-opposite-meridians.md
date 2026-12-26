# The actual mod-two native quotient determines the intersection parity of nonseparating opposite meridians

**R563 — portable actual intersection parity, no cyclicity or occurrence assumption.** Supply an actual marked isolated orientation-reversing genus-three comparison of an oriented integral homology sphere U, with its true free level action and genuine quotient F (closed nonorientable genus four), and the marked native tube on its two-centre B-bank. Let ̅A denote the actual free A quotient and ̅B^* the genuine B quotient after deleting two small invariant inversion-centre balls. On the actual H_1(F;F_2) put

    L_A = ker(H_1(F) → H_1(̅A)),
    L_B = ker(H_1(F) → H_1(̅B^*)),
    κ = PD_F(w_1(F)).

Then L_A∩L_B=0 and the genuine nonzero κ is in L_A. For any actual nonseparating two-sided quotient meridian α of A, and actual nonseparating two-sided quotient meridian β of the marked native bank C, their real geometric intersection in F satisfies

    i_F(α,β) is even  if and only if  [α]=κ in H_1(F;F_2).

Equivalently every real noncharacteristic nonseparating quotient A-rim meets the genuine nonseparating native centre-rim e an odd number of times. If either actual rim separates, its class is zero and the intersection is even; no characteristic-rim identification is inferred in those separating cases.

## 1. Actual homology of the two compact banks and their gluing

Delete only the actual two small inversion-centre ball interiors from U, producing U^*. Its H_1(Z) is zero: deleting interior balls does not change the fundamental group, hence its abelianization is the actual one of U. The free orientation double quotient W_U of U^* is the genuine compact manifold with two RP² boundaries, and its covering group extension has perfect kernel:

    1 → π_1(U^*) → π_1(W_U) → C_2 → 1.

In particular H_1(W_U;Z)=C_2. Indeed the kernel is already its own commutator subgroup, hence lies in the commutator subgroup of the total group. Conversely the total commutator subgroup lies in the kernel because the quotient is abelian. These inclusions give equality. A split extension is also provided by either actual RP² boundary loop (its antipodal sphere lift carries the nontrivial deck character), but no identification of the topology of W_U from this group calculation is needed. Thus H_1(W_U;F_2) has dimension one.

The actual marked B quotient after the two centre balls are removed has two genuine RP² × I pieces joined by their actual connecting 1-handle, and the extra genuine quotient 1-handle, as explicitly installed in [the actual square-rim two-handle and marked collar construction](poincare-r03-the-genuine-marked-native-quotient-has-a-one-handle-klein-product-and-a-full-meridian-star.md), §1. The ball/tree simplifications there are genuine relative homeomorphisms keeping both real projective boundary collars. The connecting handle joins the two components, and the other handle is added to that connected manifold. Thus in this actual handle model

    H_1(̅B^*;F_2) ≅ F_2^3:

one mod-two projective generator from each product, and one from the extra handle. This computation concerns the actual punctured B quotient, not the free native C quotient with its Klein negative boundary; that C quotient sits inside it off the genuine two-centre tube. In particular an actual C quotient meridian disk is also a genuine proper disk in ̅B^* with the same positive rim.

For the genuine compact free A quotient, Euler multiplicativity in its actual double cover gives χ(̅A)=χ(A)/2=(1-3)/2=-1. It is connected and has nonempty boundary F, so its absolute mod-two H_3 is zero by Poincaré–Lefschetz duality. Consequently b_1(̅A;F_2)-b_2(̅A;F_2)=2, and b_1 is at least two. We determine it exactly from the actual gluing, without assuming an abstract classification of the quotient A handlebody. The true W_U=̅A∪_F̅B^* is the compact common-boundary gluing of the two genuine connected banks. Its Mayer–Vietoris sequence over F_2 has

    H_1(F) → H_1(̅A)⊕H_1(̅B^*) → H_1(W_U) → 0

because the actual H_0(F) map to the two bank H_0 groups is injective. The first domain has dimension four; the second space has dimension b_1(̅A)+3 and the last dimension one. Hence b_1(̅A)+2≤4. Combining with the Euler lower bound gives b_1(̅A)=2, b_2=0, and the first Mayer–Vietoris arrow has rank four, so is injective. This is exactly L_A∩L_B=0 for the genuine boundary maps.

Finally w_1(̅A) restricts to the actual intrinsic w_1(F), because the boundary normal collar line is trivial. The relative Poincaré–Lefschetz dual of w_1(̅A) is a class in H_2(̅A,F;F_2) whose boundary is the genuine κ=PD_F(w_1(F)). The relative homology exact sequence therefore kills κ in H_1(̅A), giving the claimed κ∈L_A. The quotient surface is genuinely nonorientable, hence κ≠0.

## 2. Exact surface pairing and the contact consequence

Use the closed nonorientable genus-four surface's true mod-two intersection form. In a physical crosscap basis its matrix is diag(1,1,1,1), each core having self-intersection one, and κ is the sum of the four basis vectors because it pairs with every class by its orientation character. In particular the even-coordinate subspace V_0=κ^⊥ is dimension three, consists of the classes of self-pairing zero, and has radical exactly the line ⟨κ⟩. Its quotient by that radical is a nondegenerate alternating two-dimensional space. Hence any totally isotropic two-dimensional subspace of V_0 contains κ: otherwise it would map isomorphically onto that quotient, where the pairing is not zero.

For the supplied nonseparating genuine two-sided quotient rim α, its mod-two class is nonzero (an actual transverse dual curve crosses it once), isotropic, and lies in L_A by projection of its genuine disk. The same is true for β with L_B, using its actual disk in the contained native bank. They are distinct linearly independent nonzero vectors because L_A∩L_B=0. Their actual geometric intersection parity is their mod-two intersection pairing. If this parity is zero, their span is a totally isotropic two-plane in V_0 and contains κ. Since κ∈L_A, neither κ=[β] nor κ=[α]+[β] is possible (either would put the nonzero [β] in L_A∩L_B). Thus κ=[α]. Conversely if [α]=κ, its intersection with the genuine two-sided β is zero mod two by the orientation character, establishing the iff. The statement that this A-rim is characteristic in the surface sense is exact: every loop in its actual complement pairs zero with its rim class κ, hence is orientation preserving, so the actual complement is orientable. In the separating cases the genuine class zero follows from the boundary of a mod-two subsurface, explaining the separate parity statement.

By [the actual full native meridian star](poincare-r03-the-genuine-marked-native-quotient-has-a-one-handle-klein-product-and-a-full-meridian-star.md), its unique nonseparating quotient meridian class is e, and every other native quotient rim separates. Thus the nonseparating C case in the theorem is specifically this marked e. In particular whenever the original splitting is also strongly irreducible, a noncharacteristic nonseparating quotient A-rim satisfies i_F(α,e)≥5. Indeed the two real disjoint exchanged lifts of each simple quotient meridian are genuine disk rims; the actual ordinary covering gives i_F(α,e)=i(a,b)+i(a,τb), each term at least two by the real strong splitting argument in [the actual weighted graph bound](poincare-r03-every-actual-opposite-rim-graph-in-the-strong-native-level-has-weighted-crossing-count-at-least-four.md). This odd integer is therefore at least five.

In the exact weight-four double-crossing roster of that prior theorem, both upstairs same-bank mate pairs are disjoint, so the actual simple projected rims are genuine quotient meridians: their real projections give essential simple nullhomotopic boundary curves in the quotient banks, and the relative Loop Theorem on an annular neighborhood of each supplies the actual embedded meridian of that class. If both projected rims are nonseparating, the C one is the true e and the A one must be characteristic by the even intersection count four. This last consequence does not classify the triple-crossing roster (one projected rim can then be immersed), nor the double-crossing cases with separating meridians, nor force any ordinary orbit or any weight-four graph to occur.