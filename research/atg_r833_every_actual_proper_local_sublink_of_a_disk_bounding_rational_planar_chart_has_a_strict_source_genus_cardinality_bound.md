# Actual local sublinks have a strict source-genus cardinality bound

This is a new direct global consequence of the exact actual local branch page-cap theorem
 [local page cap budget](atg_r832_actual_page_caps_inside_local_branch_banks_improve_the_cyclic_genus_budget_by_the_number_of_lifted_selected_page_rims.md)
and uses all real integral branch characters supported in a given actual local bank, not just individual meridian characters.

## Statement

Let Q be an actual closed oriented integral homology sphere of positive geometric Heegaard genus G, with an actual connected planar rational filling chart X, pure b-boundary page P (one genuine rim on each actual old torus), and old actual cap cores K_j. Let φ be its primitive page character and μ_j the genuine old meridian basis, with nonzero m_j=φ(μ_j) for every j. Let S be any nonempty proper set of actual core labels lying together in a genuine embedded ball in Q, and put s=|S|. The cores outside S may cross that ball; no clearance from those components or their disks is required. No individual disk-bounding assumption on the selected cores is needed for this local statement.

Then
    **s ≤ b − G − 1.**
This is strictly stronger by one than doing the page caps in the actual local ball and using only the geometric genus of the remaining page (which gives s≤b−G). In fact the entire local rim surgery matrix A_S, with rows indexed by selected rims and columns by selected linking characters, is available for the saturation derivative separately.

In particular, if all actual cores individually bound disks and Q is the hypothetical nonstandard simply connected source in the genuine rational primitive minimum ([rational hyperbolic normal form](R829-planar-torus-banks-and-rational-primitive-hyperbolic-normal-form.md)), then G≥3 by the already established pre-PC true genus-two recognition, and at the strict genus edge b=G+3 **no actual local triple of core labels can exist**. No assertion that every pair is local.

## Proof by a real branch character, not by a formal cap matrix alone

Because Q is an actual IHS its drilled exterior has free meridian homology basis. Let e_i be the genuine meridian linking character for label i, so the integer characters supported on S form an honest primitive coordinate lattice Z^s inside H¹X. Choose ANY s−1 of the actual selected page rims λ_j. Their evaluations on these actual characters are s−1 homogeneous integer linear equations in s variables. Their common rational kernel has dimension at least one; choose any nonzero integral vector there and divide by its coefficient gcd, giving a primitive actual character χ supported on S. (For s=1 no equations are needed.) It now vanishes on at least s−1 of the actual selected genuine page rims.

The supported nonzero sublink and all selected zero-coefficient components lie in the same given real ball. Thus the actual degree-n cyclic branch cover with χ mod n is a literal n-sheet connected cover of X, extends across the old caps by the genuine branched disk models, and consists over the old ball outside of n genuine punctured copies of Q. Capping the actual lifted page rims over all selected S changes only the actual lifted pieces inside that old ball and preserves these nQ factors. This is exactly the physical support hypothesis and the genuine cap construction of the cited R832 theorem. In the resulting connected lifted page, the number of capped holes over each selected zero-evaluation rim is the full degree of the fibre cover. No assumption about lifted unselected disks or arbitrary higher-genus bank maps is used.

For completeness d, the divisor of the actual character χ on π₁P, is the gcd of the coordinate minors of χ,φ because the fibration has genuine kernel π₁P and its homology image is kerφ. Here d>0 even directly: if d=0 then the two characters are proportional over Q, impossible since φ has nonzero coordinate outside proper S while χ is nonzero and supported S. Let z=#{j∈S:χ(λ_j)=0}≥s−1. The exact asymptotic local capped-cover theorem with one active ball gives
    d G ≤ b−2−z ≤ b−2−(s−1).
Since d is a positive integer, this is G≤b−s−1, as asserted. The geometric upper bound used there is the actual Heegaard splitting of the genuinely capped connected mapping-torus fibre, not the rank of its abstract fundamental group.

The full link cannot be local in a positive-genus source with this planar chart: if all actual cores lie in a real ball, a genuine splitting sphere separates the punctured Q from their exterior and is essential in X. But a genuine surface bundle with planar page of b≥2 is irreducible (its universal cover has no nontrivial π₂, and in the bundle product model ordinary spheres bound true balls; equivalently use the classical irreducibility of compact surface bundles with non-spherical fibre). In the intended genuine hyperbolic minimum irreducibility is immediate. For b=1 the genuine disk mapping torus is a solid torus, arbitrary actual fill genus≤1; in the nonstandard simply connected case already excluded. The primary statement deliberately assumes S proper.

## Sharpened true nonuniversal nucleus

In the actual [locality minimum](poincare-r03-seat2-R832_a_true_locality_minimum_in_the_primitive_rational_planar_class_has_at_least_five_nonuniversal_twist_cores_and_all_universal_cores_adjoin_to_every_actual_local_sublink.md), U is the set of actual universal twist cores and B its complement. Every genuine local subset J of B can be adjoined to ALL of U within one actual ball. In particular this holds for every individual j∈B, since it individually bounds its own embedded disk; B is nonempty by the earlier genuine Q-bearing page-cap theorem. Apply the new bound to S=U∪{j}, a proper set because the older estimate already gives |B|≥5. Then
    |U|+1 ≤ b−G−1,
hence
    **|B| ≥ G+2.**
More generally every genuine local proper subset J of B has |J|≤|B|−G−1, using S=U∪J. If S were the full set it would contradict the genuine hyperbolic exterior as above.

At |B|=G+2, every pair of distinct actual bad labels is NONLOCAL, since a local pair could adjoin U and violate the new cardinality bound. In any genuine clasp-only disk presentation, a pair having no clasp or exactly one clasp is respectively a split unlink or Hopf pair in a genuine ball (regular neighborhood of the actual two disks meeting at most one clasp is a ball, equivalently the earlier actual leaf disk argument). Thus every bad pair must have at least two true clasp arcs. The induced bad multigraph has at least 2 binomial(|B|,2) edges, is connected, and has cycle rank at least (|B|−1)^2 = (G+1)^2. This is a geometric pair-nonlocality restriction, not merely a signed linking parity claim.

At b=G+3 this immediately gives |U|≤1. If U singleton, ALL bad pairs are nonlocal (including mixed Hopf/split-neighbour rows), strengthening the local zero-link pair obstruction. If U empty, no actual local triple exists by the first part, while some local pairs may remain. No U existence is claimed.

The selected rim constraints arise from the actual old peripheral values and enter actual physical cyclic branched comparisons, not arbitrary new topology of a lattice model. No closed Poincaré/geometrization, no arbitrary group recognition.
