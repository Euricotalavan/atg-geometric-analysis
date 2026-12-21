# R84 — All positive radius pairs for the nine-mark cross

**Theorem.** For every \(0<a<T\), the nine points at signed radii \(0,\pm a,\pm T\) along two perpendicular geodesics of the hyperbolic plane have a joint spectral realization of all 36 distances, with one physical scale, over every finite field under the geometric price theorems cited in [R81b](R81b-planar-quadrant-proof.md).

This joins two analytic ranges to an exact interval certificate on one compact region. It is not a realization of all these crosses in one spectral point. It is neither a theorem about more axes nor a new proof of Poincaré.

## Reduction

Use the notation of [R83](R83-all-outer-radii.md). It suffices to prove strict negativity of
\[
 \mathcal L=\frac{\Lambda-C}{1+kC}
 -\frac{k(C^2-1)}{(1+kC)^2}
 -\frac{k(2b+1)}{b^2(b+1)}
\]
for \(k\in[\tanh a,1)\). Then \(t\) is strictly concave as a function of \(K\) and the common tangent at \(T=a\) yields \(t<K/(2-\ell)\). The free-cap proof uses CAT(0) Ptolemy for the first endpoint and direct routing through the cap for the second. That proof prices both mixed distances via the same chosen trapezoid, with the exact joint planar detour formula, then copies one outer point per axis. See [R82b](R82b-near-diagonal-free-cap.md) and [R81b](R81b-planar-quadrant-proof.md).

The analytic argument in R83 already proves \(\mathcal L<0\) for \(a\ge3\).

## Small inner radii: \(0<a\le1/5\)

Write \(F_1\) for the sum of the first two terms in \(\mathcal L\). The expression for \(F_1\) is strictly decreasing in \(C\) with the other parameters held fixed: the derivative is
\[
 -\frac{1+k\Lambda}{(1+kC)^2}-\frac{2k(C+k)}{(1+kC)^3}.
\]
Since \(C=\coth E\ge1/E\), evaluate at \(1/E\). Using \(P=E-ca\) and \(\Lambda=2/P-1/(t+E)\) gives
\[
 \frac{F_1}{k}\le
 \frac{E(t-k)}{k(t+E)(E+k)^2}
 +\frac{E^2}{(E+k)^2}
 +\frac{2ca}{kP(E+k)}.                         \tag{2}
\]
The equation \(\cosh E+k\sinh E=\cosh a\) implies
\[
 a^2 \le E^2+2kE \le 2(\cosh a-1).
\]
For the first inequality, the convex function \(v\mapsto\cosh\sqrt{E^2+2vE}\) for \(v\ge0\) lies above its tangent at zero, \(\cosh E+v\sinh E\); convexity follows from its positive power series. For the second inequality, use \(\cosh E\ge1+E^2/2\), \(\sinh E\ge E\). Hence \(t-k\le kca/P\).

We also have \(c\le a^2/6\): since \(\cosh L=\cosh^2a\), compare \(\cosh\sqrt{2a^2+a^4/3}\) with \(\cosh^2a\). The former is at least \(1+a^2+a^4/3+a^6/15\); the latter's tail after the fourth power is bounded by \((2a^6/45)/(1-.16/56)<a^6/15\). Further,
\[
 \frac ak<1.014,\quad
 E\ge\log\cosh a\ge .495a^2,\quad
 \frac PE>.9326,\quad
 r:=\frac Ek<.43.
\]
Here \(k\ge\tanh a\ge a-a^3/3\), obtained by integrating \(1-\tanh^2a\ge1-a^2\). The logarithm bound uses \(\log(1+a^2/2)\ge a^2/2-a^4/8\). The bound for \(P/E\) follows by subtracting \(ca/E\). For the bound on \(r\), the upper estimate on \(E^2+2kE\) and the positive series give \(r^2+2r\le 2(\cosh a-1)/k^2\le 1.014^2/(1-.04/12)<.43^2+2(.43)\).

When \(t\ge k\) use \(t+E\ge k+E\) in the first term of (2); otherwise that term is nonpositive. Together with the bound on \(c\), this gives
\[
 \frac{F_1}{k}
 \le\frac{a^3/k^3}{6(P/E)}
       \left(\frac{1}{(1+r)^3}+\frac{2}{r(1+r)}\right)
       +\frac{r^2}{(1+r)^2}.
\]
Now \(a^3/k^3\le(a/k)r(r+2)\). Put \(s=1/(1+r)\). The last bound is at most
\[
 .182(2+3s-s^3)+(1-s)^2<.78.
\]
This polynomial decreases for \(1/1.43\le s\le1\), and the left endpoint gives the stated strict bound. On the other hand, \(1\le b\le\sqrt2\) and the decreasing function \((2b+1)/(b^2(b+1))\) is at least its value at \(\sqrt2\), which exceeds \(.79289\). Thus \(\mathcal L<0\) on the whole small-inner-radius region.

## Compact middle: \(1/5\le a\le3\)

The checker [check-r84-global-middle.mjs](../experiments/check-r84-global-middle.mjs) partitions the rational rectangle \([.2,3]\times[.19,1]\), which contains the required \(\tanh a\le k\le1\). Only cells with upper \(k\) endpoint rigorously below the lower bound for \(\tanh\) at the left \(a\) endpoint are dropped. Every remaining cell is either certified by a strictly negative upper interval endpoint for \(\mathcal L\), or subdivided into two closed subcells. The bounded-depth replay terminates with output
\[
 \texttt{73873 73446 -450626852559065371309}.
\]
These are the number of certified leaves, the number of subdivisions, and the largest upper endpoint in units of \(10^{-27}\). No cell of the physical domain is skipped.

For sharper enclosure, use that \(c\) increases with \(a\), as follows from the strictly increasing derivative of \(B(a,a)\). The defining equation of \(E\) gives monotonicity in each variable: increasing in \(a\) and decreasing in \(k\); \(\coth E\) decreases with \(E\). The checker encloses these at the appropriate corners. All remaining operations use exact directed BigInt intervals, including the integer square root. The \(\log\) series first reduces a positive endpoint by powers of two to \([1,2]\); its omitted tail is bounded by twice the first omitted term. The positive \(\cosh\) series uses the same tail multiplier on this domain, where the ratios are smaller still. All actual comparisons use integer arithmetic.

The three overlapping ranges prove the claimed finite configuration result for every positive pair. The proof and reproducible arithmetic certificate are not yet a Lean formalization.
