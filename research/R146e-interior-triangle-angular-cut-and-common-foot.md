# R146e: strict interior-triangle angular cut and all-altitude two-anchor bound

Metric geometry only. The resulting obstruction applies to a common Lorentz-distance ratio with perpendicular foot in the closed anchor segment. It does not determine general $N(4)$ or exclude outside-foot configurations.

## Interior-triangle cut

Let $A,B,Q$ be a noncollinear triangle in curvature $-1$ hyperbolic space, and $P$ a point strictly inside it. Consider a map of these four marked sites to a Euclidean plane preserving the five distances $AB,AP,BP,AQ,BQ$ exactly. Write $d=d_{\mathbb H}(P,Q)$ and $e=|\bar P-\bar Q|$. If $AP\le AQ$ and $BP\le BQ$, then
$$
 e>d .
$$
More generally $e\le d$ is impossible whenever
$$
 ed \ \ge\ \max(AP^2-AQ^2,\ BP^2-BQ^2).
$$

Here are details. In the hyperbolic tangent plane at $P$, the three unsigned angles between the rays to $A,B,Q$ sum to $2\pi$. Indeed a containing closed tangent semicircle would put all three vertices in the corresponding closed hyperbolic half-plane through $P$, impossible because $P$ is interior. The three consecutive angles around the circle are therefore all less than $\pi$, and each is the unsigned pair angle. For any three Euclidean rays the unsigned pair angles sum to at most $2\pi$.

All three H angle comparisons used here are strict. For completeness, with positive legs $a,b$ and included nondegenerate angle $\theta$, the squared Euclidean opposite length $a^2+b^2-2ab\cos\theta$ is a strict convex combination of $(a-b)^2,(a+b)^2$. The strictly convex function $v\mapsto\cosh\sqrt v$ then makes that Euclidean opposite shorter than the hyperbolic opposite at the same angle, by the hyperbolic cosine law. Consequently, with all three side lengths fixed, the Euclidean comparison angle exceeds the hyperbolic angle.

Apply this directly to $APB$. For $APQ$, put $a=AP,\ c=AQ$. The Euclidean cosine at the $P$ vertex with sides $a,e,c$ minus the Euclidean comparison cosine with sides $a,d,c$ is
$$
 \frac{e-d}{2a}\left(1-\frac{a^2-c^2}{ed}\right).
$$
If $e\le d$ and $ed\ge a^2-c^2$, this is nonpositive, so the Euclidean angle at $P$ is at least the Euclidean comparison angle and hence strictly greater than its H counterpart. The same holds for $BPQ$. The three Euclidean pair angles would sum to more than $2\pi$, a contradiction. The case $e=0$ cannot occur: it would force exact equality of both anchor distances between the two distinct H sites $P,Q$, which lie on the same side of $AB$; two hyperbolic anchor circles have at most one intersection on that side (obtain the time and axial coordinates by the hyperboloid equations, then the remaining sign is prescribed). This proves both formulations.

In a literal Euclidean book, any same-page base $A,B$ admits exactly the required anchor-star-preserving 1-Lipschitz fold: fix their half-page, and fold every other page into the opposite half-plane. The distances to $A,B$ are the two-page unfolding distances; for arbitrary pairs of marked sites, the fold need not be isometric (a height sum can become a height difference), but it is nonexpanding. Thus a book cannot realize such an interior and simultaneously dominated $P$, even when $P,Q$ are in distinct pages and the four sites do not occupy a single flat. If $AQ,BQ\ge AB$, every $P$ in the H triangle satisfies $AP\le AQ,BP\le BQ$ by convexity of distance to each anchor. This is therefore a purely structural geometry exclusion, beyond two-page occupancy.

**Lorentz screening without a presumed solved embedding.** Given candidate distances, take the 3-by-3 matrix $G_{ij}=\cosh d(i,j)$, $i,j\in\{A,B,Q\}$, and $c_i=\cosh d(i,P)$. If this anchor triangle is nondegenerate and $G^{-1}c$ has three strictly positive components, any actual H realization would put $P$ in its strict interior: using Lorentz signature $(+,-,-)$, the three future hyperboloid lifts of $A,B,Q$ are linearly independent and $G^{-1}c$ are the coefficients expressing the lift of $P$. Dividing by its positive time coordinate yields positive Klein barycentric weights. Combined with the angular cut and the actual folded planar distance $e$, this supplies a necessary signed interior check for a book candidate. It is not by itself a sufficient finite H-embedding criterion.

## All-altitude common-ratio bound for an interior or endpoint perpendicular foot

Let $AB=2r>0$. In H Fermi coordinates put $A,B$ at axial positions $-r,r$. A site of axial foot $s$ and signed perpendicular distance $v$ satisfies
$$
 \frac{\cosh d(A,P)}{\cosh d(B,P)}
 =\frac{\cosh(s+r)}{\cosh(s-r)}.
$$
This ratio strictly increases with $s$; its closed-anchor-segment range is $[\operatorname{sech}(2r),\cosh(2r)]$. A common ratio in this range therefore puts all such marks on a **single** H perpendicular through a foot on the closed base. In any 1-Lipschitz Euclidean map preserving these two anchor stars, there can be at most two distinct such additional marks; no bound on their altitudes is required.

If the foot is strictly interior, two marks $P,Q$ on the same signed perpendicular ray, $P$ nearer and $Q$ farther, would have $P$ strictly interior to triangle $ABQ$. Their distances to the anchors increase strictly with perpendicular altitude (hyperbolic Fermi cosine law), so the angular cut applies. Thus there is at most one per sign. The genuine foot itself, if marked, excludes all other such marks: its exact anchor distances force its Euclidean image to the corresponding division point on $[\bar A,\bar B]$, and strict chord comparison makes the Euclidean distance from any other point to that image strictly longer than its H distance.

If the foot is an anchor, say $A$, two additional same-sign marks $P,Q$ have $AP+PQ=AQ$. Preserving the two anchor wires and not expanding $PQ$ forces the Euclidean $\bar P$ to be exactly the matching interior division point of $[\bar A,\bar Q]$. Then strict H chord comparison to off-line $B$ contradicts the preserved $BP$. This gives the same at-most-two statement at endpoints (the foot itself is already an anchor).

## Sharpness and exact endpoint page refinement

* At every foot strictly inside $AB$, the bound of two is attained in a single flat: use the prescribed opposite hyperbolic ray construction of [R138](R138-interior-comparison-quartets.md), with its fixed foot and any chosen $Q$ above it. Its IVT constructs a second mark on the opposite perpendicular side with all six distances matching in one Euclidean plane, which can be placed in one Euclidean half-page by translation.
* At the endpoint $A$, if $A$ is positive-height in the base page, the bound improves to **one** in a book. Two opposite-sign marks would place $A$ on their physical book geodesic by triangle equality. A positive-height $A$ on that geodesic belongs to an endpoint page, so all four marks lie in at most two pages, with a collinear triple and $B$ off-line. Strict chord comparison forbids this. The same-flat argument also gives the upper bound one if both anchors are on the spine. One is attainable as a three-site comparison triangle.
* At the endpoint $A$ on the spine with the other anchor $B$ positive-height, two can occur only in two distinct other pages (else a collinear triple and off-line $B$ again share a flat). This is sharp when at least three pages are available. With base length $L$, take two hyperbolic perpendicular marks of equal altitude $v>0$, one on each sign. Put $A=(0,0)$ on the book spine, put the two marks at coordinates $(0,v)$ on distinct other pages, and put $B=(\sqrt{L^2-h_B^2},h_B)$ in a third page, where
$$
 h_B=\frac{\operatorname{arcosh}(\cosh L\cosh v)^2-L^2-v^2}{2v}\in(0,L).
$$
The strict lower and upper bounds follow from the strict H right hinge and triangle inequality. The distance formula immediately matches all six H wires.
* The closed-anchor-segment restriction is essential. For an outside foot, the general noncollinear book line cap permits up to four on a single H line. [R134](R134-six-hyperbolic-marks-direct-priced-book.md) attains four in a common perpendicular at an outside foot: take its two same-page stations on one positive axis as anchors; their perpendicular through the origin is the four-mark tower, and the origin is outside the anchor segment. Thus a universal two-bound at outside feet would be false.

The result also yields a robust approximate diagnostic: if the anchor lengths stay bounded away from zero, target anchor distances are bounded, and three marks stay pairwise separated by a fixed positive distance, no sequence of anchor-star-preserving book folds can have all three ratios converge to the same ratio whose limiting foot is in the closed anchor segment. Normalize the H and folded E anchor positions and use compactness of the bounded labeled tuples; the limit would violate the exact result. No explicit uniform error or unrestricted capacity is asserted.

The angular argument, endpoint cases, and the sharp positive and negative controls were independently reviewed. This is not a Lean result or an unrestricted capacity theorem.
