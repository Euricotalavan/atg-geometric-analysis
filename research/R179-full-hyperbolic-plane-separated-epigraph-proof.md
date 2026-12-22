# Full hyperbolic plane from alternating separated epigraphs

**Theorem.** Fix one finite prime field and one admitted full geometric planar price in the scope of [Chessa v4, §5.1 and Theorem 23](https://hexagonmath.org/pdf/2612.02196v4). The whole hyperbolic plane of curvature −1 has a compatible spectral price over this field. More precisely, every finite subset can be jointly approximated to arbitrarily small absolute metric error in a single, common-scale compatible priced space, and the pointed limit and completion give an isometric copy of the whole plane. No invariance of a selected character under hyperbolic isometries is asserted.

## 1. Finite priced angular sector

Fix a radial bound R>0, an angular width 0<Θ<π, an integer N≥1, and δ=Θ/N. Let ε>0, and write g(r)=ε+sinh r on [0,R]. Use N+1 actual Euclidean planes P₀,…,P_N, each carrying the same registered planar price. Between P_{i−1} and P_i use the convex controller, in their shared chart coordinates,

    K_i = { (r,y) : 0≤r≤R, δ g(r)/2 ≤ (−1)^i y ≤ M },

where M>δg(R)/2 is fixed for this chain. Each K_i is compact and convex, of positive diameter, and consecutive K_i are disjoint even on their boundaries, because g≥ε. The point with polar coordinates (a,jδ) is represented by (a,0) on P_j. These rails are genuinely contained in the pure planes; in particular a marked rail point is not on a seam. Distinct copies of radius zero need not coincide prior to the limit.

Apply the [relative separated-chain construction, R145b](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R145b-recursive-priced-planar-banks-and-separated-seams.md) to these actual controllers. For j<k it gives the exact distance between (a,0) in P_j and (b,0) in P_k as a **single joint** min of the sum of Euclidean legs, with one contact in each K_{j+1},…,K_k. All these distances coexist in the same price. There is no reflection or rotation of the planar price in this construction: alternating refers to which side of the registered chart contains each actual convex set.

Fix the radial coordinates r_i of the contacts. Either end leg has absolute vertical difference equal to the corresponding contact's height magnitude. Interior legs join opposite signs and have vertical difference equal to the sum of the neighboring magnitudes. Thus simultaneous replacement by the lower admissible magnitudes cannot increase any leg. All contact radii already live in [0,R]. Set angular nodes at the two rail angles and the intermediate half-angles (i−1/2)δ. For a leg let Δ>0 be its angular length (δ on interior legs and δ/2 at the ends); write v for its radial increment, and G for the mean of g at its two contact radii on an interior leg, or g at its sole contact radius on an end leg. The exact selected distance D is therefore

    D = min_{r_{j+1},…,r_k∈[0,R]} Σ_legs sqrt(v²+(Δ G)²).     (1)

Continuity on a compact product gives attainment. When j=k the distance is exactly |a−b| in the actual plane.

## 2. Quantitative uniform comparison with the hyperbolic sector

Let h be the target hyperbolic distance of the two rail labels; L=cosh R is a Lipschitz constant of g. On any one leg, for every radial value between its endpoints, the difference between g and G in (1) is at most L|v|. Affinely interpolate the minimizing radii in the angular variable. The polar curve has hyperbolic length given by integrating the norm of (r',sinh r), also through r=0 by the smooth polar map and piecewise integration. Since g≥sinh r and the Euclidean norm is 1-Lipschitz in its nonnegative vertical component, each leg's integral is at most the discrete leg length plus Δ L|v|. Use Δ≤δ and Σ|v|≤D to obtain

    h ≤ (1+δ L)D.                                           (2)

For the other direction, if a,b>0 and j<k, the angular difference lies in (0,π). In the Klein disk centered at the polar origin, the actual connecting geodesic is a straight chord that stays in the positive cone between the endpoint rays and avoids the origin. Its angular derivative along the chord has the sign of the constant nonzero determinant of its position and the chord direction. Thus its angle sweeps strictly monotonically and its radius is a smooth function r of angle. Its radius stays ≤R: the Klein radius is the Euclidean norm along the chord and is ≤ the larger endpoint Klein radius, while hyperbolic radius increases with Klein radius. Sample the chord at the intermediate angular nodes. On each leg

    |G − sinh r(θ)| ≤ ε + L∫_leg |r'|,

since the Leg's G is a mean or one endpoint value of g. The vector integral inequality gives sqrt(v²+(∫ sinh r)²)≤ the hyperbolic length of the leg. Comparing vertical components now bounds the trial discrete length by h+εΣΔ+LΣΔ∫|r'|. As ΣΔ≤Θ, Δ≤δ and ∫|r'|≤h, this proves

    D ≤ (1+δ L)h+Θε.                                        (3)

When at least one radius is zero, take every contact radius equal to zero. Summing the end and inner legs gives D≤a+b+Θε=h+Θε, so (3) holds there as well. The same-rail case holds exactly. Since h≤2R, (2) and (3) prove, uniformly for every pair on every rail,

    |D−h| ≤ 2R cosh(R) δ + Θε.                               (4)

No regularity or uniqueness of optimizing contacts is needed. In particular strictly separated seams, not a local angle or optical assertion, give exact finite formula (1).

## 3. An arbitrary finite menu and a single limit price

A finite hyperbolic menu lies strictly in some geodesic half-plane. Indeed, in any Klein disk choose a line of the form x=x_* with max_menu x <x_*<1, and take an auxiliary polar origin on the corresponding geodesic. A hyperbolic isometry sending that origin to the Klein center turns the half-plane into an open semicircle of directions. A finite subset therein has angular spread strictly smaller than π. Choose a surrounding angular interval [0,Θ] after orienting the chart, and a common finite R for all its target radii.

Round each angle to one of jδ, retaining its radius. Each rounding moves its target by at most δ sinh R, by a polar circle arc. Jointly price the resulting finite menu using (1), and take ε=δ. By (4) and the triangle inequality in H², the error on each original pair is at most

    [2R cosh R + Θ + 2 sinh R] δ → 0.

A menu may have coarse representative coincidences; for a fixed finite set of distinct labels these disappear once the error is smaller than its minimum separation. The auxiliary origin need not be a named target at all. No old character is required to be retained between these different menu choices.

For the limit, enumerate nested finite menus in a countable dense subset of H², all containing the same named target basepoint, and choose each error ≤1/n. Base each priced host at that target's representative. For each fixed label its distance to the basepoint is eventually bounded, and any finite number of labels eventually occur together in each host. On a nonprincipal pointed ultralimit, all these target distances are exact. The price itself passes to the same limit by [Euclidean geometry in the asymptotic spectrum, §2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) or [R143b](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R143b-finite-approximation-to-spectral-completion.md). Each fixed nonzero tensor price is transport-bounded on bounded placements; the same estimate makes it independent of representatives and compatible when parties merge. For positive-diameter finite supports the normalization scale stays bounded and bounded away from zero; the normalized spectral axioms therefore survive the ultralimit. The zero tensor and singleton normalization are treated separately as in §2.3. Metric completion with simultaneous prices gives the whole H². This is joint closure of actual compatible places, not compactness of distance tables alone.

## 4. Source and normalization audit

1. **Fixed planar input.** [Chessa v4](https://hexagonmath.org/pdf/2612.02196v4) §5.1, pp. 10–11 formulates its observability ingredients for one geometric planar input price in arbitrary Euclidean coordinates; it does not assume invariance of that price under rotating points in the chart. Theorem 23, p. 18 keeps that input fixed and treats an arbitrary finite controller S of positive diameter and an arbitrary finite product of mixed wires. The common permutation and all listed dimensions are selected jointly. The abstract parties may be distinguished even when folded coordinates coincide (§6.1). Corollary 28, p. 26 gives the two-page absolute construction; it does not by itself retain an arbitrary earlier nonplanar priced host.
2. **Relative rather than fresh selection.** Use the [R81 relative finite selector](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R81-nine-mark-spectral-cross.md#relative-selection-with-a-common-index-and-finite-pages). It uses [Chessa v1, Lemmas 9–11](https://hexagonmath.org/pdf/2612.04680v1) for the common-index relative selection and v4 Theorem 23 for its full mixed family. The second page folds into an actual pure plane in the already priced host. The controller labels and all mixed folded factors are there, so Theorem 23 uses precisely the input planar price, regardless of other old sites. The mixed tensors and old arbitrary tensors coexist in one selected character. Page-selection indices are repeated across each respective page, shared controller coordinates read the common permutation, and the old index is visible at all old parties; these operations are unchanged by using several new slots jointly. If W denotes physical diagonal width, the auxiliary selecting scale is W(old)+W(folded page)−W(S)>0. It can vary between stages but restriction recovers the whole old physical price and the new pure physical price, not just the wire table.
3. **Compact full controllers and any finite number of them.** R145b passes from finite controllers sampled in K to the actual compact convex K by directed fixed-field limit; include every old finite set and every finite price test in the directed family and base at a shared point with bounded distances. Uniform density in compact K gives convergence of the adjacent detour minima, and exact old and new pure restrictions survive §2.3. Iterate with the most recently born actual pure plane as input. Positive diameter at each controller guarantees the requisite finite S; strict separation on the previous plane guarantees a nonzero previous-to-next contact leg in each multi-seam minimizer. The adjacent exact path and old prefix agree along its interior, so their concatenation is geodesic by CAT(0) local-to-global; thus no unregistered cross shortcut invalidates (1). The angular proof uses this only for finite chains. It makes no inference that arbitrary preselected spectral characters or arbitrary convex price spaces can be amalgamated. 
