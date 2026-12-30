# An actual four-tip separator with independent opposite bridge disks recognizes the marked restoration knot by a torus-collar inversion

This is a conditional recognition theorem for an actual marked source, not an arbitrary existence theorem for a separator. The original source is simply connected; no Poincaré or Geometrization recognition is used.

**Existing actual geometric input.** Public commit c6e76dc0f00b167e2915951d282cde3ba9eb3221, r792, “An actual cross-marked two-hit rectangle in the symmetric Hopf square recognizes the original source by a real dual strong inversion”, [actual cross-marked two-hit recognition](atg_r792_an_actual_cross_marked_two_hit_rectangle_in_the_symmetric_hopf_square_recognizes_the_original_source_by_a_real_dual_strong_inversion.md), file SHA 343018f7fd1cfc2a9602f13221325154558090ea, §§1–4. In particular we use its actual surgery and cancellation, not a replacement suggested by an abstract linking matrix.

## 1. Certificate and scope

Supply the entire actual symmetric Hopf-square chart of r792 with its original simply connected source Q, physical lift labels, indicated fillings and relative caps. The native lower cut bank W₀ has two old end spheres, the actual cut A strings and the two cut paths ξ₀ and η₀. Suppose an actual embedded sphere H in its interior has these properties:

* H separates the two old end spheres. It meets ξ₀ and η₀ each transversely exactly once and the actual cut A strings transversely exactly four times.
* On **each** side of H in W₀ there is an actual embedded rectangle whose opposite longitudinal edges are the corresponding subpaths of ξ₀ and η₀, and whose transverse edges lie respectively on the corresponding old end sphere and H. The entire rectangle misses the branch strings, including its transverse edges.
* The transverse edge on **each old end sphere** has the physical cross matching ξ₋ ↔ η₊ and ξ₊ ↔ η₋ of the supplied chart. This is a statement about the two specifically marked lifts, not merely their homology.

The two transverse edges on H are completely independent. They need not agree, be disjoint, or even be isotopic relative to H's four branch points.

**Theorem.** Under these geometric hypotheses the original Q is the known S³.

There is also an upper version: after the actual marked cancellation of r792, supply a four-tip sphere in the known lower quotient whose ordinary inverse is a torus meeting the genuine restoration knot twice, with a genuine bridge disk for that knot on either side. The bridge disks need not descend to any lower rectangles. This upper hypothesis also recognizes the original Q. Neither version assumes the complementary tangles rational, the ordinary banks solid tori, or the separator incompressible.

## 2. Track the actual restoration knot

Perform exactly the symmetric x fillings and cutting and capping of r792 §1. Denote the resulting ordinary double by p:N'→Y, where Y is the known S³, and denote its deck involution by h. There is an actual capped branch link in Y and the two end-capped lower paths retained from W₀. Take the two transverse arcs on the old end spheres supplied in §1 to close those paths to a lower circle O.

Its two lifted closures have the physical cross matching. One of them is the embedded knot K formed by ξ₋, the two indicated lifted old-end transverse arcs and the oppositely traversed η₊. The exact geometric cancellation of r792 §2 says that this is the genuine restoration knot in N': the actual e_y filling on y⁺ has been performed, and filling K along the marked slope undoing the x⁻ surgery produces the original Q. No other filling coefficient or lift label is chosen here. This is the same actual marked surgery used in r792, prior to invoking a strong inversion. Equivalently, in the upper version of the theorem this genuine restoration knot and its filling slope are supplied directly from that cancellation.

The capped sphere H survives literally in Y and its inverse T=p⁻¹(H) is the connected ordinary double of a sphere with four simple branch points, hence a torus. It separates N' into two actual banks, as the two sides of H in Y are known balls and each has nontrivial boundary double monodromy. The deck involution preserves the banks.

Let P₀,P₁ be the two points of K∩T. A branchclear rectangle in either lower bank lifts to two ordinary disks. Start its lift on the longitudinal ξ₋ side. The actual old-end cross mark forces the other longitudinal side to be η₊. After the old-end capping, this lifted disk is a bridge disk: its boundary consists of the arc of K on that side of T and the indicated lift α_i of the transverse edge on H. It meets T just in α_i. In particular both α_i have ends P₀ and P₁, the same two points of the **physical** K, regardless of how their interiors differ. This establishes the upper hypothesis. It does not assert the two bridge disks can be glued together along their boundary traces.

For clarity, the only preexisting input concerning K is the actual r792 marked surgery-cancellation diagram. No hypothetical substitute solid torus, change of restoration slope, or permutation of the retained lifts is used anywhere in the following lemma.

## 3. Torus collar lemma

**Lemma.** Let p:N→S³ be an actual ordinary double of a classical link in the known sphere, h its deck involution. Let T be a separating inverse torus of a four-tip lower sphere. Let J be a tame knot transverse to T at exactly two points P₀,P₁, whose proper arc in each complementary bank has a bridge disk with other boundary on T. Then there is an orientation-preserving involution of N strongly inverting J whose quotient is the original known S³. Moreover the involution is conjugate to h by a homeomorphism of N; no hypothesis on the complementary bank topology is needed.

**Proof.** Equip the four-point inverse torus with the standard elliptic coordinates
T=ℝ²/ℤ², h|T(x)=−x.
This standard identification follows from the unique connected ordinary twofold sphere cover with every one of its four meridians nontrivial; the elliptic quotient of the ordinary torus has these exact branch points. Both actual banks are preserved. Choose h-invariant product collars T×[0,3] inside the two banks, identified along their level-zero boundary T. The action throughout the collars is (x,s)↦(−x,s). For example take an invariant tubular product chart obtained from an averaged invariant metric and use the inward normal on each bank. The collars can be chosen as small as desired and then rescaled.

Let α_i be the boundary arc of an actual bridge disk in bank i. After an actual ambient isotopy of the bridge relative its endpoints, supported in that bank, its arc is
({P₀,P₁}×[0,1]) ∪ (α_i×{1})
in the indicated collar. The bridge disk gives this standard boundary-parallel position: first slide the arc along the disk into a thin collar of its actual boundary trace, then use a small product neighborhood of the trace to put its end legs normal to T. Corners may be rounded or retained piecewise smoothly. The isotopy extends ambiently fixing T, and the two slides are independent because the banks are disjoint away from T. Denote their combined ambient isotopy endpoint by B. No assumption that the α_i have disjoint or matching interiors in the abstract T is necessary; their interiors now occur on distinct sides of T.

For each α_i choose an ambient orientation-preserving isotopy F_{i,s}:T→T, 0≤s≤1, starting at the identity, so that F_{i,1}(α_i) is a short affine segment in the flat torus. Such an isotopy always exists: a tame embedded closed interval has a regular disk neighborhood, within which one can shrink it to a short subinterval by an ambient disk isotopy moving the original endpoints, then straighten it in a small coordinate disk. Equivalently use a thin disk rectangle and isotope extension for an interval. The endpoints are allowed to move. This step does not claim that arbitrarily winding arcs can be isotoped with endpoints fixed. Choose the resulting affine segment short enough to lie in a single Euclidean chart of diameter less than half the shortest lattice length.

Let v_i(s) be continuous paths in the torus satisfying
2v_i(s)=F_{i,s}(P₀)+F_{i,s}(P₁).
Multiplication by two on the torus is a covering map. Therefore such paths exist by path lifting, and we choose the same initial half v=v_0(0)=v_1(0) of P₀+P₁. Define
g_{i,s}(x)=F_{i,s}(x)−v_i(s).
These are actual orientation-preserving torus homeomorphisms depending continuously on s, with continuous inverses. They satisfy
g_{i,0}(x)=x−v,
g_{i,s}(P₁)=−g_{i,s}(P₀).
The latter identity follows from the displayed half equation; the points remain distinct.

Define an ambient homeomorphism G of N by the following level maps in each collar, leaving the level coordinate unchanged:

* for 0≤s≤1 use g_{i,s};
* for 1≤s≤2 use g_{i,2−s}, retracing the path to the common translation x↦x−v;
* for 2≤s≤3 undo that translation by x↦x−w(s), where w:[2,3]→T is any fixed continuous path from v to 0.

Use the identity outside the two collars. The two formulas agree at every transition and agree on T because both level-zero maps are the same translation. Since each level map has a continuous inverse and no map changes the level coordinate, these piecewise-defined maps form a genuine global orientation-preserving homeomorphism, not just an isotopy of the two paths. In the smooth category use paths constant near the transition levels and a smooth collar reparameterization. All constructions may also be interpreted in the tame PL category.

The original elliptic deck involution h exchanges the endpoints g_{i,s}(P₀),g_{i,s}(P₁) at every level 0≤s≤1, so it exchanges the two transformed vertical legs. On level one, g_{i,1}(α_i) is a short affine segment centered at a point of order dividing two. Indeed its original affine midpoint m_i satisfies 2m_i=F_{i,1}(P₀)+F_{i,1}(P₁) in the torus, so 2(m_i−v_i(1))=0. Hence elliptic inversion preserves the segment, swaps its ends, and fixes exactly its midpoint. Shortness guarantees it contains no second 2-torsion point. The vertical legs have no fixed points, since the transformed endpoints remain distinct, including on the common level-zero torus. Thus h preserves G(B(J)), reverses the knot orientation and has exactly two fixed points on it. One may round the corners equivariantly, which are away from the fixed midpoints: the legs and corners occur in exchanged pairs.

Pull back by G∘B. The involution j=(G∘B)⁻¹ h (G∘B) strongly inverts the actual J. It is orientation-preserving and has quotient homeomorphic to the known original S³. This is an actual global conjugacy and does not relabel J. In particular there is no requirement that the *old* h preserve J. ∎

## 4. Extend over precisely the marked filling

Apply the lemma to the actual N' and K of §2. The strong inversion of K has the standard local invariant tubular-neighborhood model of a strongly inverted knot. To see this explicitly, its two fixed points on K are the midpoint fixed points in the proof; there the ambient deck involution is rotation through π in a transverse plane to its fixed axis, and the knot crosses the axis normally. On the rest of K it exchanges the two open arcs freely. An invariant tubular product gives the standard two-strand branch ball quotient of the neighborhood; equivalently use the mapping-cylinder construction of the ordinary double of a ball over a rational two-string arc pair. The induced boundary action is elliptic and acts as −I on H₁ of the boundary torus.

Every genuine slope is therefore preserved as an unoriented slope. The usual rational-tangle filling model extends the involution across the solid torus glued with any specified primitive meridian slope. More precisely choose a rational tangle whose ordinary inverse solid torus meridian is this actual slope (a pillow meridian arc lift), then glue the pillow spheres in their marked boundary chart. The elliptic boundary action extends. This needs no change in the actual gluing slope: Dehn filling along a fixed unoriented slope determines the glued manifold relative the exterior, since the difference of choices extends over the filling solid torus. This is exactly the marked extension convention of r792 §3.

Use the actual restoration slope on K described in §2, not an arbitrary lens slope with the same homology class. The resulting filled manifold is exactly the original Q by the supplied cancellation. Its downstairs quotient is the old known S³ with a ball replaced by a rational-tangle ball along the actual boundary sphere, hence the known S³. It follows that Q is an ordinary double of a classical link in the known sphere. Applying the pre-Poincaré classical-double recognition of r792 §3 (the actual simple-connectivity hypothesis is retained, not inferred from homology) gives Q homeomorphic to S³. This is independent of the Poincaré conjecture. In particular the boundary involution and the original marked filling, not just the group or an abstract surgery matrix, have been preserved.

This proves both versions of the theorem.

## 5. Exact contact obstruction; not a forceability theorem

The r792 one-mark collar sweep gives one immediate additional necessary restriction in a hypothetical nonstandard source in the symmetric chart. A genuine rectangle with exactly one physical A contact has end pairings differing by the transposition around that one hit. Consequently exactly one end is aligned. The genuine single-mark collar sweep at that end (and only there) makes both ends cross with exactly two contacts. The old cross-marked two-contact recognition of r792 applies. The same old theorem already excludes branchclear rectangles with two cross ends, and its adjusted zero-contact handling in §§1–4 excludes aligned branchclear rectangles. All these contact moves use actual supplied rectangles and the genuine marked collars.

Thus every genuine rectangle has at least two contacts, every cross-marked rectangle at least four contacts, and there is no actual four-tip separating sphere with the independent two-bridge certificate proved here, either lower or upstairs. None of these restrictions gives a universal upper bound on contacts, existence of a two-sided bridge torus, or a general source-preserving descent. In particular it would be invalid to infer bridge disks from primitive homology alone, or to glue the two lower rectangles without matching their intermediate traces. The new torus-collar lemma is precisely what avoids the latter requirement while preserving the actual restoration knot.
