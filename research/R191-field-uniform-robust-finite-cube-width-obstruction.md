# A field-uniform quantitative gap for a finite cube-width obstruction

The exact compact finite CAT(0) obstruction is prior work: [GPT 6.3 Astra, A CAT(0) space with a non-Strassen finite subset, Hexagon 2612.01475v1](https://hexagonmath.org/pdf/2612.01475v1), using Goodwin and Lytchak. The refinement below is a finite quantitative transfer: with additional explicit box-stack labels, one gets a single strictly positive entrywise wire-error floor **uniform over all fields**. No varying-field compactness or stability theorem for the Euclidean patch law is used.

## Setting and actual price inequalities

Let a complete CAT(0) metric space contain an isometric solid Euclidean cube with half-edge L and center O. Suppose that all cube vertices V are obtainable in a finite ordered generation of q geodesic-interpolation labels starting from O and A₁,A₂,A₃, with d(O,A_i)≤1. Take all these labels within the closed unit ball about O, as holds for the prior graph-cone construction. Let d be the dimension and assume g=2Ld−3>0. We will give additional finitely many marked points in the solid cube and ε₀>0 such that the entire finite table has no joint wire-price realization with pairwise errors at most ε₀ over any field. Labels may be deduplicated if target locations coincide; diagnostic input and all approximate distances refer to the resulting common labeled table.

Write W for the physical-log binary diagonal price. Use just (i) segment value d(x,y), (ii) star upper bound W({p}∪S)≤∑_{x∈S}d(p,x), (iii) monotonicity and overlap submodularity W(S∪T)≤W(S)+W(T)−W(S∩T) when the intersection is nonempty, (iv) price transport error at most the sum of leg relocations, and (v) joint convexity along simultaneous actual geodesic moves in the spectral CAT(0) extension. These properties hold in the physical scale of **one** jointly compatible price, over every field: [OpenAI, Euclidean Geometry in the Asymptotic Spectrum of Tensors, Theorem 4.3, Corollary 3.4, Proposition 5.2](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf); Proposition 5.2 gives the subtraction for the full nonempty overlap, not just a singleton. Multiple slots at the same physical place can be grouped without changing the diagonal price. Approximate marked sites are always considered in this extension; a one-price finite realization is enough to obtain it.

Suppose ε≤1 is the entrywise distance error, and write E=√(7ε). For any recorded exact target interpolation z=[x,y]_u the approximate mark for z is within E of the same-fraction actual spectral geodesic point between the approximate x,y. In fact the CAT(0) squared-distance inequality for this actual geodesic point has right side
(1−u)d'(z,x)²+u d'(z,y)²−u(1−u)d'(x,y)².
Replacing d' with d gives zero. Since d≤2 and d'≤3, each squared-distance difference is at most 5ε; the weighted error is at most 25ε/4<7ε if ε>0. This also covers coincident labels. Leg transport and free addition of the actual interpolation point (convexity, copying and monotonicity) give
```
W(V) ≤ 3+3ε+qE. (1)
```
In (1) and below W of a target-labeled set means the price of the corresponding approximate marks. Each generation step uses its recorded actual parent labels, so no geometric error is propagated from earlier steps.

## A finite box-stack lower bound

Set B=L/2 and D=2^d(2√d+1). Choose an integer M ≥ max(1, 8LdD/g), then choose 0 < a ≤ min(1, B/(2M), Bg/(16LdDM)). Coordinates are centered at O. Let K_j consist of the vertices of the centered j-dimensional box with first j coordinates ±a and all others zero, including K₀={O}. For each j=1,…,d add the vertices of translates by t e_j of K_j and K_{j−1} at the needed parameters from
```
{-B, 0, B} ∪ {(2i−M−1)a : 1 ≤ i ≤ M} ∪ {(2i−M)a : 0 ≤ i ≤ M}.
```
All these vertices lie in the given cube since a+B≤L. This is one explicit finite augmentation of the prior generation diagram. Require ε≤a.

For one of these shapes in direction e_j let F(t) denote its approximate width. The star bound and the shape's target diameter ≤2a√d give 0 ≤ F(t) ≤ Da at every recorded translation. For three recorded parameters s,v,w with s=(1−u)v+uw and u∈[0,1], each corresponding vertex obeys a literal target interpolation relation. Joint convexity and transport give
```
F(s) ≤ (1−u)F(v)+uF(w)+2^dE.
```
Comparing t to the interpolation of 0 and its signed endpoint B, then comparing 0 to the interpolation of t and the other endpoint, gives, for every needed |t| ≤ Ma,
```
|F(t)−F(0)| ≤ Da |t|/B+2^{d+1}E.
```
For example, if t≥0 the reverse comparison gives F(0) ≤ [B/(B+t)] F(t) + [t/(B+t)] F(−B) + 2^d E; rearrange, use 0≤F(0) and F(-B)≤Da, and use t≤B. Set η_T = DM a²/B + 2^(d+1) E, a common bound for these stacks.

For each j the M boxes centered at t = (2i−M−1)a meet at successive common (j−1)-faces, centered at (2i−M)a. Apply overlap submodularity successively to the **vertex sets**, whose prescribed intersection includes that face; any extra intersection of approximate images only improves the bound by monotonicity. The union contains two marks with matching other coordinates and j-coordinate separation 2Ma. It follows that
```
2Ma−ε ≤ M W(K_j) − (M−1) W(K_{j−1}) + (2M−1) η_T .
```
Thus, using W(K_{j−1})≤Da and summing from 1 to d,
```
W(K_d) ≥ 2ad − d[Da/M + 2DM a²/B + 2^(d+2) E + ε/M]. (2)
```
This also handles the first stack of overlapping intervals, whose intersection is a single label.

Every target vertex of K_d lies at fraction a/L from O to the corresponding vertex of V. Comparing simultaneous radial contraction to actual geodesic moves gives
```
W(K_d) ≤ (a/L) W(V) + 2^d E. (3)
```
Here all legs coinciding at O have width 0. Combining (1)–(3) yields
```
g ≤ Ld[D/M + 2DM a/B] + C E,
C = q + 3 + Ld/(aM) + (L/a)[d·2^(d+2) + 2^d],
```
using ε≤E. The chosen M and a make the first term on the right at most g/4. Hence
```
ε₀ = min{1, a, (g/(4C))²/7} > 0
```
rules out errors ≤ε₀, since they would imply g ≤ g/2. This estimate is deliberately conservative and uses only finitely many points and price inequalities. Its quantification is uniform over physical scale, field, spectrum and choice of price.

## Application and limitations

The prior Hexagon construction already gives an exact all-fields exclusion and gives the needed solid cube in the actual compact CAT(0) target, together with a finite generation of the vertices. Add the box-stack labels in that actual cube; the new entire finite metric table then has the uniform effective error floor above. This argument on its own does not yield a floor from the smaller original table; the next section supplies the additional stable-filling step. The dimension and label bounds from this proof are large, and no optimal bound or low-dimensional counterexample is asserted.

## Explicit upgrade: original input table only

The extra box-stack labels suffice as internal *derived* points in the attempted spectral CAT(0) extension; their distances need not be furnished as input. A stable rectangle fill removes them from the hypothesis. Thus there is also a positive explicit field-uniform floor for the **smaller original table**, with a weaker constant. The preceding estimate ε₀ stays valid when the augmentation is itself given as input.

Use the CAT(0) four-point bracket

    Φ(x,u;y,v) = d(x,v)²+d(u,y)²−d(x,y)²−d(u,v)² ≤ 2d(x,u)d(y,v).

The bracket is additive under a cut in either ordered segment. For a source-independent derivation of the bound, the usual CAT(0) squared quadrilateral inequality first gives Φ ≤ a²+b², where a and b are the lengths of the two ordered segments. Split them into m, n equal subsegments and sum their mn brackets to obtain Φ ≤ (n/m)a²+(m/n)b²; choose n/m → b/a. If one segment vanishes, Φ=0. The exact flat-parallelogram argument using this bracket is recorded in [Cslib Frontier's formalized CAT(0) Toolkit, immutable source, theorems dist_sq_add_dist_sq_le and flat_parts](https://raw.githubusercontent.com/cslib-community/cslib-frontier/3d94854f2eb15385c6d24ca9e00f36be3abea1c5/CslibFrontier/Foundations/Geometry/CAT0/Toolkit.lean); we use its following quantitative variant. Let parallel sides [x,u], [y,v] of the target Euclidean rectangle have length h and the other sides length b. Suppose the corresponding six **squared** distances in an actual CAT(0) space are each within η of their target squared value. Assume the actual rectangle vertices and all its interpolants are in a set of diameter at most 4 (a radius-2 ball suffices). Put a₁=d(x,u), a₂=d(y,v), P_s=[x,u]_s, Q_t=[y,v]_t.

The full bracket defect Δ = 2a₁a₂−Φ(x,u;y,v) is nonnegative and ≤6η, since |a₁a₂−h²|≤η and the four cross squares differ by at most η apiece. The product bound follows by sandwiching a₁² and a₂² between max(0,h²−η) and h²+η. Cutting the two sides at P_s and Q_t partitions Δ as a sum of four nonnegative defects; in particular

    |Φ(x,P_s;y,Q_t)−2st h²| ≤ 8η.                           (4)

For equal fractions s=t, apply the bracket inequality a second time, now to the ordered segments [x,y] and [P_s,Q_s]. Combining it with the *one-sided* partial defect bound Φ(x,P_s;y,Q_s) ≥ 2s² a₁a₂−Δ gives

    [d(P_s,Q_s)−d(x,y)]² ≤ s²(a₁−a₂)²+Δ ≤ 8η.

Indeed this second bracket bounds d(x,Q_s)²+d(y,P_s)² by s²(a₁²+a₂²)+2d(x,y)d(P_s,Q_s). Therefore |d(P_s,Q_s)²−b²| ≤ 8√(8η)+η. From (4) the sum of d(x,Q_s)² and d(P_s,y)² is within 10η+8√(8η) of 2(b²+s²h²). Independently each of these two squares is at most b²+s²h²+(5/4)η by CAT(0) squared-distance interpolation. Subtracting the other upper bound gives, individually, an absolute error at most 12η+8√(8η). Apply this individual estimate at parameters t and s, respectively, to d(x,Q_t)² and d(P_s,y)². Equation (4) now yields the general rectangle estimate

    |d(P_s,Q_t)²−[b²+(s−t)²h²]| ≤ 33η+16√(8η).

This bound is independent of aspect ratio, with no division by the short side. When the two target parallel sides coincide as the **same labeled segment**, the protocol uses the same actual segment and the squared distance error is at most η directly.

To fill an approximate cube, successively interpolate along each of its d coordinate directions. At stage k the first k coordinates run over [−L,L] and the rest take only the two values ±L. Any two newly compared points come from parallel filling segments; their previous-stage endpoint labels either coincide as a segment or have a target Euclidean rectangle. Hence the squared error after one stage is bounded by 33η+16√(8η), or by 79√η when η≤1. This construction is on actual spectral geodesics, not on a freely appended semimetric. Only finitely many of its derived points are needed in the box-stack argument. The actual cube vertices have distance at most 2 from the original approximating O if the original table error is ≤1, and their geodesic hull remains in that radius-2 ball. Thus the diameter hypothesis is preserved. We use the derived label at the cube center for the internal stack calculation; its approximate position need not coincide with the original input label O.

Let ε₀ be the explicit floor for the augmented table derived above. For **the original input only**, the following smaller number is a valid uniform floor:

    ε_original = (1/5)·(ε₀²/79²)^(2^d) > 0.

If original table error is at most ε_original, the original cube corners have squared errors at most η₀=5ε_original. Inductively at stage k the squared error is bounded by 79^[2(1−2^(−k))] η₀^(2^(−k)). This is at most ε₀²≤1 for all k≤d, so the recurrence's use is justified. Consequently all derived cube-label distances used in the stack have error at most ε₀, since |p−q|≤√|p²−q²| for nonnegative p,q. All original generation distances have error at most ε₀ as well. The proof of (1) reads only the original input table, while the translation, stack and radial-contraction bounds read only the internally filled cube. No step reads a distance from a derived box label to an original noncube label. Both parts bound the price of the **same actual original corner labels**, in the very same spectral extension. Thus exactly the earlier contradiction applies, without requesting an augmented input table. This refinement is explicit but very far from an optimized floor.


## Compact corollary: signed sums of possibly dependent vectors

The same finite original-table result holds if V is the complete signed-sum array O+Σ ε_j u_j for a fixed list of n nonzero Euclidean vectors, and g=2Σ||u_j||−3>0. The original target table need only specify the isometric Euclidean wires between these signed sums and the stated finite ordered generation from O,A₁,A₂,A₃, with d(O,A_i)≤1 and the inherited closed unit-ball condition. No linear independence or positive angle is required. Equal sums among original labels may be deduplicated.

For the stable fill, a target parallelogram has ordered sides [x,x+H], [x+B,x+B+H]. Its bracket for the filled points is still 2st||H||². The same-fraction auxiliary squares are ||B+sH||² and ||B−sH||², whose sum is exactly 2||B||²+2s²||H||². CAT(0) separately upper-bounds each by its own model square plus 5η/4; their opposite cross terms cancel in the sum. Thus the identical constant 33η+16√(8η) controls the general squared-distance error relative to ||B+(t−s)H||². This includes collinear or degenerate target parallelograms: no inverse angle or length is used. Fill the n coefficient coordinates in order, keeping a deterministic actual location for each coefficient tuple. Distinct tuples with the same model image may remain distinct approximate internal marks. Shared faces always use the same tuples, so none of the overlap or interpolation arguments identifies unequal actual locations. Only the initial coincident input vertices are deduplicated.

For an explicit bound write l_j=||u_j||, Λ=Σl_j, D=2^n(2Λ+1), choose M≥max(1,8nD/g), and 0<α≤min(1/(4M),g/(32nDM)). Use K_j={Σ_{i≤j}±αu_i}, shift along u_j/l_j, and take the frozen j-th half-width a_j=αl_j and signed translation extrema B_j=l_j/2. All probe coefficient tuples remain in [−1,1]^n. The star bound is Dα for ε≤α and the translated-shape loss is at most 2DMα²+2^(n+1)E since Ma_j/B_j=2Mα. The j-th stack therefore gives a width increment at least 2αl_j−Dα/M−4DMα²−2^(n+2)E−ε/M. Sum over j and use simultaneous radial contraction by α to obtain

    g ≤ n[D/M+4DMα] + C E,
    C = q+3+n/(αM)+(n·2^(n+2)+2^n)/α.

Set ε* = min{1,α,(g/(4C))²/7}; the same proof excludes internal cube-coordinate wire error and original generation error both ≤ε*. The explicit original-table error floor is (ε*²/79²)^(2^n)/5, by the n-stage parallelogram repair. The width threshold 2Λ is the usual Euclidean width of this zonotope, not a dimension lower bound: linear dependencies between the u_j may reduce its dimension without changing this support-function calculation. This corollary does not by itself produce a lower-dimensional geometric witness.
