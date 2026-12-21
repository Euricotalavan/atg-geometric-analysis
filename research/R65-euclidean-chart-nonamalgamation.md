# R65: Compatible Euclidean charts without a common spectral extension

For the five labeled marks \(A,B,C_1,C_2,C_3\) of [R58](R58-five-site-test-for-three-page-book.md), all five four-element subsets have genuine Euclidean spectral price systems. They can be chosen to agree on **every** tensor on every overlap, in common physical units, and still have no simultaneous extension. In fact, three specified charts have no common extension even though each pair of those three admits one, if the uncovered wire may change.

## A full-price atlas, not just matched wire lengths

Use a single isometry-invariant Euclidean spectral price system on \(\mathbb R^3\), supplied over every field by [Euclidean geometry in the asymptotic spectrum of tensors, Theorems 1.2 and 6.1](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=28). Use its physical prices: a rank-two wire has the same numerical price as its Euclidean length. We are not comparing charts after independently dividing by their four-site diagonal prices.

For a four-set containing \(A,B\) and two tips, use the flat square with marked coordinates \((\pm1,0,0),(0,\pm1,0)\). For either remaining four-set, put the three tips at the vertices of a side-2 equilateral triangle of circumradius \(2/\sqrt3\) in the horizontal plane; put the anchor over its circumcenter at height \(\sqrt{2/3}\). Its distance to each tip is \(\sqrt2\), so every chart induces the required subtable. Any two distinct charts overlap in three labels. Their overlap placements are labeled congruent, hence the fixed Euclidean price system agrees on all tensor prices there, using trivial padded legs to restrict a chart. The same holds on smaller overlaps.

## The common extension would give two answers for one midpoint distance

If an extension existed, its ten wire prices would be exactly the five-site table. In the complete CAT(0) spectral realization, let \(o\) be the midpoint of \(AB\). For each tip, squared-distance convexity gives
\[
 d(o,C_i)^2\le \tfrac12d(A,C_i)^2+\tfrac12d(B,C_i)^2-\tfrac14d(A,B)^2=1.
\]
All tip pairs are at distance 2. The triangle inequality forces these paths through \(o\) to be minimizing, so \(o\) is the midpoint of every tip pair.

Yet the Euclidean physical prices on the tip triple, already prescribed by either tetrahedron chart, determine the complete closed convex hull of that triple up to a label-fixing isometry by [Zhou, Theorem 3.15(2)](https://arxiv.org/html/2611.38525v3#Thmtheorem3.15). In its Euclidean equilateral triangle the midpoints of \(C_1C_2\) and \(C_1C_3\) are at distance \(\tfrac12 d(C_2,C_3)=1\). In the putative extension their distance is 0. This contradiction only uses the full price data on the three tips plus the remaining prescribed wires.

## A three-chart example with all pairs extendable

Keep just the square \(AB C_1C_2\) and the two tetrahedra \(A C_1C_2C_3\), \(B C_1C_2C_3\). They still prescribe all ten wire prices and the Euclidean price system on the tips, so the same contradiction applies. Either tetrahedron can be joined to the square by a Euclidean isometry matching their common triangle in \(\mathbb R^3\). The unshared anchor and third tip remain distinct: their distances to \(C_1\) are \(\sqrt2\) and 2 respectively. To join the two tetrahedra, place their apices above and below the common tip triangle. Each resulting union inherits the same Euclidean price system, preserving both selected charts. The omitted anchor–tip or anchor–anchor wire is not required in these pairwise extensions.

The earlier scalar constraint in [R59](R59-five-site-book-excludes-cut-diversities.md) also detects this particular family: its Euclidean equilateral tip triple has shared-label price \(3\), but the five-site book requires that price to be at most \(2\sqrt2\). The midpoint proof is an independent geometric certificate, not a counterexample that passes all scalar tests.

The claim is about this compatible family of assigned charts. It does not exclude a book spectrum inducing a different, non-Euclidean tip-triple price system. In particular it does not contradict [R58](R58-five-site-test-for-three-page-book.md): specifying only the three pair-page squares never prescribes the full tip-triple data. No Lean verification is claimed.
