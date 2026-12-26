# Actual high-distance threefold bridge disks have an exponential and bridge-number lower bound on their ramified-lift contacts

Supply the actual connected simple threefold knot branched covering and b-bridge sphere S, b≥3, of [the exact true ramified-lift disk intersection register](poincare-r03-an-actual-ramified-lift-stabilization-witness-has-an-exact-downstairs-bridge-disk-intersection-register.md). Let d≥3 be the genuine bridge distance between the actual drilled tangle-bank disk sets in the curve graph of the 2b-punctured sphere. For every genuine pair of opposite downstairs bridge disks, take their actual level arcs α₋,α₊ in the simultaneous general position of that register, and the actual ramified lifted boundary circles C₋,C₊. Write k for the number of interior crossings of the two base arcs, s for their number of common branch endpoints, and N=|C₋∩C₊| for their full actual upstairs intersection count. Then

k≥2b−4,     N≥max(2b−4, ceil(2^{(d−2)/2}/4)).

All counts are for the supplied actual representatives from true bridge disks, not arbitrary unmarked isotopies upstairs. No min-distance statement for the filled upstairs splitting is made.

## 1. A genuine puncture-count obstruction

Since d≥3, the base arcs must meet: otherwise their thin two-mark neighborhood rims would be actual disjoint drilled-bank meridians as in the predecessor, giving d≤1. Thus the union graph Γ of the actual arcs, making their k transverse crossings into vertices and coalescing their s common endpoints, is connected. It has 4−s+k vertices and 2+2k edges. A sufficiently thin regular neighborhood of Γ in the sphere is connected planar, with Euler characteristic 2−s−k, and hence s+k boundary circles. Its complement consists of s+k disks: every boundary circle separates the sphere, and connectedness of the neighborhood puts the disk on its outside entirely in the complement. The neighborhood contains exactly the 4−s endpoint marks, while the complementary disks collectively contain 2b−4+s other marks.

If one complementary disk contained at least two marks, an enclosing rim just outside its boundary on the complementary side would be an essential curve in the punctured sphere, since the neighborhood side contains at least the two endpoints of either original level arc. This rim is disjoint from both actual bridge meridian rims, chosen in smaller individual thin neighborhoods of the two arcs inside the Γ-neighborhood. These are the genuine meridians of the two drilled banks proved in the predecessor. They would have a common curve-graph neighbor, against d≥3. Therefore every complementary disk contains at most one mark. Counting gives s+k≥2b−4+s, i.e. k≥2b−4. The exact predecessor contact formula gives N≥k+s≥2b−4.

## 2. Exponential dependence on actual bridge distance

Let δ₋,δ₊ denote those same actual two-mark bridge meridian rims. They can be chosen with at most 4k+2s transverse crossings. Indeed along each base arc use a sufficiently thin strip, with a small capped disk at each endpoint containing that endpoint mark. At each interior crossing of the two arcs the two strip sides of one meet the two strip sides of the other at precisely four crossings, after small transverse adjustment. At a shared endpoint take two nested round disk caps of distinct radii, with the respective thin outgoing strips along the distinct rays. The strip exiting the smaller disk crosses the larger disk boundary twice; the other strip does not meet the smaller caps or that strip off the common caps if the widths are sufficiently small. This gives two crossings there, and no others. Choose the caps and local strip widths sufficiently small at the finitely many crossings and endpoints; away from these disks the compact nonintersecting arc portions have positive separation. This exhibits actual rim representatives with the claimed count. In particular

i(δ₋,δ₊)≤4k+2s≤4N,

where i is geometric minimum intersection and the final bound uses the actual predecessor formula. The rims are in the specified true disk sets, so d≤d_C(δ₋,δ₊); their geometric intersection is nonzero because d≥3.

The standard Hempel intersection-distance inequality is stated for closed marked surfaces of complexity ξ=3g−3+m≥2 in Tang, “Projections in the curve complex arising from covering maps”, original Lemma 2.2, printed p. 215, https://msp.org/pjm/2017/291-1/pjm-v291-n1-p07-s.pdf#page=4, citing Hempel and Schleimer. Our actual sphere with 2b marks has ξ=2b−3≥3, so the exact standard edge-by-disjointness graph applies. Thus

d ≤ d_C(δ₋,δ₊) ≤ 2 log₂ i(δ₋,δ₊)+2 ≤ 2 log₂(4N)+2.

Rearrangement gives N≥2^{(d−2)/2}/4, and integrality allows the indicated ceiling. Together with Section 1 this proves the lower bound. In particular arbitrarily high genuine base bridge distance prevents a bounded actual ramified-lift contact count for *any* such actual opposite bridge-disk pair, even if the ordinary filled upstairs splitting is an actual stabilization. This is a restriction on a specific marked class of disks, not a claim that every upstairs meridian arises from this class.
