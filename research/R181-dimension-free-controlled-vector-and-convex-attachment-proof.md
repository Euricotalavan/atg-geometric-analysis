# Dimension-free controlled vectors and convex Euclidean attachment

Scope: finite Euclidean dimension, one fixed finite prime field, genuine compatible spectral tensor prices in physical units. This proves the dimension-free replacement for the geometric hypothesis O2 in Chessa v4 and records the dimension checks for the consequent twist and relative attachment. It does not realize H³. “Price” below means the full compatible tensor price, not a collection of pair distances or an averaged character. A binary diagonal price is normalized so that the width of two points is their distance.

Primary inputs: [Chessa v4 §§5.1, 6, esp. pp. 10–11, 18–26](https://hexagonmath.org/pdf/2612.02196v4); [OpenAI controlled-vector realization, §16.4, source lines 7478–7559](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7478-L7559), only this geometric subsection; [OpenAI Euclidean geometry, §5, copying and mean width](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/ew.tex); and [OpenAI all-dimensional convex Euclidean patch formula, source lines 182–225](https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/build/prices.tex#L182-L225), only the patch formula proof. The held full-dimensional price can be obtained from the Euclidean-flat source and homogenized by its flat rescaling result. No rotational invariance of that full price is assumed.

## 1. Price fitting reduces O2 to a geometric width statement

Let E be an entire Euclidean d-flat with genuine admissible price J, n a unit vector, S a finite positive-diameter set in the closed halfspace n·s ≤ 0 with 0 ∈ S, and a=n. Define M as the supremum of
\[
\frac{J(\sum_{c=1}^{m}e_c^{\otimes S}\otimes v_c@a)-W(S)\log m}{\log D}
\]
over integers m≥1, D≥2 and nonzero displayed tensors with v_c in the D-dimensional local vector space. A shared vector can be locally selected at 0 then carried to a by a wire: M≤1. Constant nonzero v_c give M≥0.

Here is the dimension-neutral reduction in the cited §16.4 Claim. On each finite B⊂E containing S∪{a}, add new label o. Prescribe all old J values, upper W(S)log 2 for the binary diagonal on S∪{o}, and upper M log 2 for a wire o-a. Old binary wires and the o-a wire connect all labels, so their nonnegative normalized spectral logs cannot vanish simultaneously. In the simultaneous-bounds criterion, for any powered restriction of an old lower product L^k from C full ordinary summands of U^k, only the upper diagonal and wire on o are new factors. Aggregate their dimensions as m,d′, allowing either to be 1. Each summand contracts at o, creating an old controlled-vector family of dimensions m^k,(d′)^k. If d′=1 this is a restriction of the diagonal. With u the sum of its prescribed upper costs, each nonzero summand now has old value ≤ku and summing costs at most W(B)log C extra. Divide the resulting kJ(L)≤ku+W(B)log C by k and let k→∞. This verifies the criterion.

For the fitted mean, monotonicity of the diagonal and its upper bound give W_F(o|S)=0 almost surely. Equality for all old values and full old direct sums with the unit gives almost-sure proportionality log F|_B=λ_F J_B on the positive-width part, by strict Jensen on x↦log(1+e^x) after weighting by the old width. The zero old-width part vanishes on old nonzero tensors. Countability over the fixed finite field gives a single full-measure event, and ∫λ_F=1. There is a member with λ_F>0 and d_F(o,a)≤Mλ_F, since the mean distance is ≤M and all distances are nonnegative. Rescale by 1/λ_F. Take a pointed spectral ultralimit of these actual prices over finite B, based at a, and its complete CAT(0) spectral extension. They retain the full old E prices and give an actual o with
\[
 W(o|S)=0,\qquad d(o,a)\le M.
\]
This reduction uses no dimension-specific geometry.

## 2. A genuine flat slab from the tangent distances

Let E be a full d-dimensional isometric Euclidean flat in a complete CAT(0) space. It is convex because its straight segments are actual geodesics. Suppose a point Z has, for all x∈E,
\[
 d(Z,x)^2=|x-p|^2+h^2
\]
for some p∈E and h≥0. For h=0, Z=p. For h>0, the union of the segments [x,Z] (x∈E) is isometric to E×[0,h) together with (p,h), using ordinary Euclidean coordinates. Here are details so no splitting or ambient smoothness is assumed.

At any x∈E and y∈E distinct from x, first variation of the exact function d(Z,·) along [x,y] gives the Euclidean comparison angle at x in triangle (x,y,Z). The [CAT(0) flat-triangle lemma, BH II.2.9](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf) makes that triangle Euclidean. Thus any designated point of [x,Z] has exactly its modeled Euclidean distances to all y∈E and to Z. Between two such designated points, apply CAT(0) convexity of squared distance along the first segment [x,Z], with the other designated point as observer. All right-hand inputs are the already known Euclidean values, so this bounds the actual distance from above by the modeled distance. For the lower bound, when their modeled heights differ, extend their line to hit the base E; their difference of distances from that base point equals their modeled separation, since both heights are nonnegative. At equal heights, send a base point to infinity along the line of their horizontal difference and pass to the limit in the reverse triangle inequality. If their modeled positions coincide the upper bound is zero. This proves the claim and also makes the union a convex Euclidean patch; completeness gives the whole closed slab if desired.

The patch mean-width theorem quoted above applies to every finite-dimensional convex Euclidean patch in a spectral space, not only entire ambient flats or triangles. In particular it applies in affine dimension at most d+1 to any finite collection of the slab points. For clarity, the primary proof uses the flat mean-width law after blowing up about a relative interior point, then bounds each outward-vertex incremental derivative by submodularity and the Gaussian support integral, and sums over the almost-surely unique exposed vertex. Its argument does not assume a product price on the slab.

## 3. Padded probes in dimension d

Write ρ(x)=d(o,x) for x∈E. Suppose at a differentiability point A with n·A>0 and ρ(A)>0 we had ∂_nρ(A)<0. Put w=−∇ρ(A), so |w|≤1 and w·n>0. Choose an orthonormal horizontal frame e_1,…,e_(d−1), and let
\[
 B_\delta=A+\delta\{0,\pm e_1,\ldots,\pm e_{d-1}\},
 \qquad C_\delta=A+\delta\lambda n .
\]
For d=1 use the one-point set Bδ={A}. A direction u in E in which Cδ beats the support of Bδ must satisfy u_n>0 and max_j|u_j|<λu_n, so |u_horizontal|≤λ√(d−1)u_n. The whole old S lies strictly below A in the n direction and is finite. With one sufficiently small fixed λ>0, A beats all of S in every such direction: for each s, u·(A−s) ≥ [n·(A−s)−λ√(d−1)|(A−s)_horizontal|]u_n>0. This is why a single horizontal segment is not a sufficient probe in d>2. In the Gaussian support formula, S therefore makes no change to the incremental width of Cδ over Bδ:
\[
 W(C_\delta|B_\delta,S)=W(C_\delta|B_\delta).
\]

Fix τ>0 and let Zδ be distance δτ along the actual segment from A to o, for δ sufficiently small. Adjoining o to S∪Bδ costs zero by submodularity on the intersecting sets S and S∪Bδ. Adjoining any point of [A,o] to this enlarged set then costs zero by joint price convexity (each endpoint copy is free), followed by discarding o. Thus W(Zδ|Bδ,S)=0, and also W(Zδ|Bδ,S,Cδ)=0 by submodularity. The preceding equality and monotonicity of marginal widths when enlarging the base give the squeeze
\[
 W(C_\delta|B_\delta)=W(C_\delta|B_\delta,Z_\delta).
\]

Take a pointed spectral ultralimit as δ→0 with all distances and physical prices multiplied by 1/δ. The flat E reappears isometrically, with x corresponding to A+δx. First variation gives the cosine of the actual angle at A between direction toward o and direction x/|x| as w·x/|x|. By the CAT(0) definition of Alexandrov angle, the comparison cosines for the two positions at distances δτ and δ|x| converge to it. Consequently in the rescaled limit
\[
 d(Z,x)^2=|x-\tau w|^2+\tau^2(1-|w|^2).
\]
Widths of the finite, bounded rescaled probes converge as well: this is a limit of genuine prices, and points at zero limit distance are identified using relocation continuity. The old S need not survive in the bounded tangent because we eliminated it from the last equality before scaling.

Apply §2 to get a genuine convex Euclidean patch (or E itself when |w|=1). Use the patch mean-width theorem. In the supporting direction n within its Euclidean coordinates, the support of B is 0, the value of C is λ>0, and the value of Z is τw·n>0. Hence the incremental support from C strictly decreases upon adding Z at this direction and throughout an open positive-measure set of directions; it never increases at other directions. This contradicts W(C|B)=W(C|B,Z). In d=1 and no extra slab dimension the positive direction itself has positive spherical measure.

By Rademacher and Fubini, ρ thus has nonnegative derivative almost everywhere on almost every upward vertical line within the open upper halfspace; every such restriction is absolutely continuous, and continuity extends monotonicity to all upward lines and the boundary. The possible single zero point of ρ is irrelevant. CAT(0) squared-distance convexity along [0,a] gives for 0<t<1
\[
 \rho(0)^2\le\rho(ta)^2
 \le (1-t)\rho(0)^2+t\rho(a)^2-t(1-t).
\]
Thus ρ(a)^2≥ρ(0)^2+1 by t↓0. Section 1 gives M≥1, finishing O2. At an arbitrary external point p use its actual nearest projection to conv S as free added shared label, orient n along the displacement, and change physical units. For complete homogeneous source J this is exactly Chessa Remark 13; alternatively the proof above applies after scaling the actual price, without assuming invariance under rotating the placement.

## 4. Replay audit for the product and attachment

1. O5 is the all-spectral-space copying/common-label inequality of the Euclidean geometry source, not another planar assumption for this proof. It uses diagonal increments and telescopes to finitely many new copies. O1 is the algebraic twist list argument and overhead subtraction based on Reveal; grouping permutations, restrictions, same-page factors and Fekete are unchanged in dimension d. See Chessa pp. 10–11 and the cited OpenAI §16.6 proof. O3 follows from the same coincident-wire argument as Chessa Lemma 27 (on a single repeated wire), using the just-proved O2 and O5. See item 3 below. O4 is not extended and is not used by Theorem 23 or its selector proof, as stated at the start of Chessa §6.
2. Chessa Lemmas 24–26 (§6.1–6.4) use finite party partitions, Reveal, the exact scale of full direct sums, simultaneous upper/lower fitting, and joint spectral convexity. On finite folded sets B₁,B₂ sharing S, the full abstract width scale for the direct sum remains α=W(B₁)+W(B₂)−W(S), and the physical source scale is W(B₁∪B₂)>0, with α≥W(B₁∪B₂) by submodularity. Colliding factors outside S remain separate slots. No argument integrates over a planar angle or uses isotropy. Select one positive-weight actual price by old price proportionality and simultaneous prescribed upper-wire values as in the source, not a mean for distinct wires.
3. Chessa Lemma 27 (prescribing products of wires between the two copies of external points) uses the controlled-vector family at each external point, joint independent words, and the same permutation group action on lanes. Each nearest foot is copied for free, thanks to the convex-hull diagonal law. Treat the genuine relative price version the same way on every new-fold control and all pure placements: data outside the working flat are spectator old factors, not additional controlled points in a dimension-free O2 instance. The source witness costs 2d(p,H)log D with each repetition; binary to arbitrary dimensions is by comparison of powers.
4. In Chessa §6.6, the supporting line at minimizing contact p becomes a supporting hyperplane with normal proportional to the sum of unit arms (unless the direct segment already meets H, handled separately). Displacing all hyperplanes outward by the same ε and shifting each endpoint by ε times its own normal preserves its true arm directions and puts all old hull points on the inner side. For distinct unit normals i,j the point displaced at contact i lies strictly inside the j-th displaced halfspace since n_i·n_j<1. Equal support normals have the same support level. A sufficiently short reflected arm therefore has its orthogonal foot q in every displaced halfspace. Adjoin the finitely many feet, plus the short actual chord points for through-hull segments, to one enlarged finite controller. The remaining midpoint identity is |X−(2q−a)|=r+λs and hence dimension-neutral; joint convexity of prices then forces all the lower wire values simultaneously up to 2ε. Sending ε↓0 gives the product identity for the original controller. This is the substantive geometric step after O2. It recognizes actual projection feet, not arbitrary projected virtual points traded across charts.
5. Consequently Corollary 28's finite common pricing and cofinal extension work for two d-flats with the second price the prescribed folded copy of J on the first. Do not infer an arbitrary unrelated new full price or gluing along only matching partial data. For a closed convex K outside the finite-hull setting, the R145b relative argument first compiles a single finite list of actual adjacent witnesses with a positive-diameter finite subcontroller S⊂K, predeclares every folded new coordinate in the current genuine flat, lifts the old full price to its entire finite host, and applies the same selector with only the actual flat slots twisted. Cofinal finite selections and relocation continuity create a closed K without assuming an infinite lane product. Consecutive disjoint seams give positive last arms and genuine adjacent relay paths; local-to-global then prices full chain distances. A singleton can instead use the existing point-glue theorem. An attachment to an unpriced nonflat coordinate page, and an arbitrary cycle graph of overlapping attachments, are not covered.

At the level of theorem statements, one can therefore replace “plane” by “Euclidean d-flat” in the Chessa product and relative two-copy result once the admissible J on the whole d-flat is supplied. The only new nonalgebraic input required is §§2–3. The all-dimensional Euclidean source supplies a suitable J; if working with a different class of admissible abstract functionals, explicitly retain the cited spectral fitting/extension/Reveal hypotheses.

## 5. What higher-dimensional warped chaining does not show

The separated-epigraph warped-strip construction can use x in a bounded convex subset of R^(d−1) and positive f(x,t) convex in x to approximate the length metric |dx|²+f(x,t)²dt² by d-flat pages, using the same exact chord and modulus estimates. This gives a useful class of candidates after independent checking of the relative construction, but not H³. Every t-level slice is an isometric convex Euclidean (d−1)-flat: length dominates |Δx|, and the straight path at fixed t attains it. Hᵈ with d≥3 contains no isometric Euclidean 2-flat. This obstruction concerns a single such coordinate metric, not arbitrary limits or unrelated spectral constructions. A nonflat-page analogue of the twist or another genuinely jointly priced multidirectional construction is missing.
