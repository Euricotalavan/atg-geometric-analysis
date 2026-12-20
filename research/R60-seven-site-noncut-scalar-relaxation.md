# R60: The whole central-price interval survives a seven-site scalar test

Take the three unit tips of the book in [R58](R58-five-site-test-for-three-page-book.md), the original spine endpoints \(\pm1\), and the two optimized spine probes \(\pm t\), \(t=1/\sqrt8\). The central triple has known necessary bounds \(8/3\le\delta_C\le2\sqrt2\) under genuine spectral compatibility. On these **seven sites**, every value in that interval extends to an explicit non-cut scalar assignment passing the checks listed below. It does not extend, by this argument, to a spectral point.

For a subset \(S\) containing at most two of the tips, use the Euclidean half-perimeter of its planar convex hull, with the convention that a segment has price equal to its length. These are the actual flat-page prices. For subsets containing all three tips, set
\[
 \delta_c(S)=c+\left(\sqrt2-\frac c2\right)\#(S\cap\{-1,1\}),\qquad
 8/3\le c\le2\sqrt2 .
\]
Thus the three-tip price is \(c\), and the all-seven price is \(2\sqrt2\). The cut-diversity identity would instead require \(c=3\).

## Exact finite checks

All distances and displayed prices at \(c=8/3,2\sqrt2\) lie in \(48^{-1}\mathbb Z[\sqrt2]\). In particular the near tips-to-spine distance is \(3\sqrt2/4\). The [integer verifier](../experiments/check-r60-seven-site-scalar-price-profile.mjs) checks, at each endpoint, 2,059 strict inclusions for monotonicity, 7,035 distinct intersecting subset pairs for shared-label submodularity, 48 free spine insertions, and 2,352 substitutions in the Whetstone five-site inequality, allowing repeated labels (210 substitutions have all labels distinct). Signs in \(\mathbb Z[\sqrt2]\) are computed by comparing integer squares when the signed terms oppose. The checks are linear in the prices, so the endpoint verification implies all intermediate \(c\) pass. The interpolation in this sentence concerns scalar inequalities, not interpolation of spectral points.

For the checked mass lower bound, let \(R\) be any enclosing symmetric radius for the spine marks, \(R=t\) if no far spine endpoint is present, and \(R=1\) otherwise. For a probability distribution on a set with all three tips, move its spine mass independently to the two endpoints of the enclosing spine segment using convexity in each position. For spine mass \(p\), the doubled pairwise mass functional \(2\sum_{ij}\mu_i\mu_j d(i,j)\) is at most
\[
 2R p^2+\tfrac83(1-p)^2+4\sqrt{1+R^2}\,p(1-p).
\]
This uses the equal split on the two hypothetical spine endpoints to bound the spine–spine term, and the uniform split across the tips to bound the tip–tip term. At \(R=t\) this is at most \(8/3\) by coefficientwise comparison. At \(R=1\), using \(\sqrt2<17/12\), it is at most \(8/3+p/3-p^2\le97/36<\sqrt2+4/3\), the smallest assigned price for a three-tip subset with at least one far endpoint. Sets with at most two tips have their genuine planar prices and satisfy the mass bound there. The half-tour upper bound for all three-tip subsets is at least 3 by shortcutting to the tip triangle, so the assigned price, at most \(2\sqrt2\), obeys it.

For interpolations entirely among the seven sites, the tip slots in a non-endpoint interpolation must be stationary: a geodesic from a tip to any other mark has no marked interior site. The spine slots can move along the spine. On a set containing all tips the formula agrees at the sampled spine coordinates with the convex function
\[
 c+\left(\sqrt2-\frac c2\right)\sum_{\sigma=\pm1}
 \max\left(0,\frac{\max_i(\sigma x_i)-t}{1-t}\right),
\]
where the sum is zero when there are no spine slots. This verifies convexity for those sampled spine-slot interpolations; with at most two tips the planar convex price system applies. No assertion is made about a simultaneous price assignment on all tensor slots or arbitrary additional metric configurations.

Thus the selected mixed scalar constraints cannot improve the central-price interval. What is missing is multiplicative and additive compatibility for full tensor prices, or an inequality beyond these tested constraints. No spectral existence is shown.
