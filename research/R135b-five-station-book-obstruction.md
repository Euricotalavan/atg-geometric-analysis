# R135b. Five collinear stations do not fit with an off-line mark in a pure book

An unmodified Euclidean book, with any number of pages, cannot realize the metric on five distinct collinear hyperbolic marks and one mark off their line. The exact tower images lie in order on the geodesic between their extreme images. That geodesic is contained in at most two pages, so three tower labels are in one page, assigning any spine labels to either page. Unfold that page with the off-line label’s page. The squared distance to the middle of the three tower labels satisfies Euclidean chord equality, contradicting strict hyperbolic chord comparison from [R134b](R134b-sharp-three-page-book-bound.md). The claim does not include a folded book or a book with added point tails.

## An additive error bound

Take the five tower parameters \(-2,-1,0,1,2\) on a hyperbolic line, and a mark at distance \(0.1\) from the line whose perpendicular foot is the middle tower. This uses the four towers of [R134](R134-six-hyperbolic-marks-direct-priced-book.md) but adds its previously **unmarked** origin, retaining just the \(0.1\) off-line mark. The maximum absolute error of a map into any unmodified book exceeds \(\varepsilon_0=5\cdot10^{-9}\) in curvature \(-1\) units.

Suppose the maximum error is at most \(\varepsilon\le\varepsilon_0\). Write \(X_t\) for the tower images. Let \(Q_t\) be the point at fraction \((t+2)/4\) on the book geodesic from \(X_{-2}\) to \(X_2\). The CAT(0) squared-distance comparison gives \(d(X_t,Q_t)^2\le(9+9/4)\varepsilon=11.25\varepsilon\): the exact tower terms cancel, and each squared endpoint term changes by at most \(9\varepsilon\). Three of the \(Q_t\), say \(Q_a,Q_b,Q_c\), belong to the same page. In its unfolding with the off-line image, their distances to that image differ from
\[
H(t)=\operatorname{arcosh}(\cosh(0.1)\cosh t)
\]
by at most \(\varepsilon+\sqrt{11.25\varepsilon}\). Note that \(H(t)\le2.1\). Euclidean chord equality in the unfolded page then bounds the target gap
\[
(1-\lambda)H(a)^2+\lambda H(c)^2-(b-a)(c-b)-H(b)^2,\qquad
\lambda=\frac{b-a}{c-a},
\]
by twice the largest squared-distance error plus \(9\varepsilon/4\). The last term accounts for the fact that the projected tower length scale is \(d(X_{-2},X_2)/4\), not exactly one. The [outward interval checker](../experiments/check-r135b-tower-chord-gap.mjs) bounds this entire perturbation above by \(0.002069\), while all ten target gaps exceed \(0.00223\). This is a contradiction.

The error bound is not optimized. Its uniformity in the number of pages comes from projecting the nearly collinear tower onto a real book geodesic before counting pages, not from assuming the original approximate images lie on two pages.
