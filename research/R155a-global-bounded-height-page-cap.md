# R155a. Global bound on represented pages in a bounded positive height interval

Fix \(0<h\le H<\infty\). Let a labelled metric table occur in a literal Euclidean book and in the curvature \(-1\) hyperbolic plane. The number of distinct open book pages that carry a label of height in \([h,H]\) is bounded by a constant depending only on \(h,H\). There is no restriction on the number of pages in the book, the longitude span, or the height profile within that fixed interval. Page selection, not the number of marks per page, is counted.

In fact, put
\[
 K=4H+\log2,\quad R=200(H/h)^3,\quad \eta=(2R+1)^{-1},
\]
\[
 L_0=\max\{1,\,2H,\,2K+3,\,4\log(1728e^{2K}/h^2)\}.
\]
Let \(T_\eta\) be the explicit six-site comparable-gap cutoff from [R154h](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a7f984253d8949a862a5f15fbe80a34eac22b8f3/research/R154h-explicit-comparable-gap-six-site-cutoff.md) for the height bounds \(h,H\). Put \(A=\max\{L_0,T_\eta\}\) and \(\delta_0=\frac12\sqrt{h\tanh h}\). One bound on the number of represented pages is
\[
 12500\left\lceil A/\delta_0\right\rceil .
\]
Its size is not meant to be sharp.

## 1. Fermi estimate at the actual middle gap

Take ordered labels on distinct pages with consecutive longitude gaps at least \(2K+3\). The book distance is \(\sqrt{(x_j-x_i)^2+(h_i+h_j)^2}\) for \(i<j\). It is between the longitude gap and that gap plus \(2H\). In an exact H² match choose a signed arclength coordinate \(s\) on the line through the two extreme labels, with \(s_1=0\) and \(s_n=D=d(1,n)\), and signed Fermi altitudes \(r_i\). For each intermediate label the triangle excess with the extremes is at most \(4H\). Right triangles show
\[
 d(1,i)\ge |s_i|+\log\cosh r_i,\qquad d(i,n)\ge |D-s_i|+\log\cosh r_i.
\]
Indeed \(\cosh(u+\log C)\le C\cosh u\) for \(u\ge0,C\ge1\). It follows that \(|r_i|\le 2H+\log2\). The triangle inequality using the perpendicular foot and the book distance estimate now give
\[
 \big||s_i|-(x_i-x_1)\big|\le K,\qquad
 \big||D-s_i|-(x_n-x_i)\big|\le K.
\]
If \(s_i\le0\), the lower bound for \(D+|s_i|\), using \(D\ge x_n-x_1\), and the upper bound for \(|D-s_i|\) yield \(x_i-x_1\le K\), impossible. The other exterior case is symmetric. Thus \(|s_i-(x_i-x_1)|\le K\), also valid at the end labels. All projections preserve order and \(s_j-s_i\ge x_j-x_i-2K\ge3\).

Write \(S=s_j-s_i\), \(B=\log\cosh r_i+\log\cosh r_j\). The exact Fermi formula is \(\cosh d(i,j)=e^B(\cosh S-\tanh r_i\tanh r_j)\). This value and \(\cosh(S+B)\) are at least \(e^{S+B}/4\) for \(S\ge3\), and differ by at most \(3e^B/2\). On this range \((\operatorname{arcosh})'(z)\le 2/z\). Consequently
\[
 |d(i,j)-(S+B)|\le12e^{-S}.
\]
For any \(i<j<k<l\) the four longitudinal and single-altitude terms cancel in the ordered mixed excess, giving
\[
 |d(i,k)+d(j,l)-d(i,l)-d(j,k)|\le48e^{2K-(x_k-x_j)}. \tag{1}
\]
The argument is the one underlying [R153d](https://github.com/Euricotalavan/atg-geometric-analysis/blob/facc84e7575a1acc66d292c563a59ca497592973/research/R153d-global-equal-height-book-page-cap.md), but only the uniform upper height bound is used here. Crucially, (1) uses the actual middle gap of the chosen rectangle, not the least gap of the whole sample.

## 2. A five-site right-lacunary obstruction

Five ordered labels on distinct pages, with their heights anywhere in \([h,H]\), cannot be an exact H² table if their longitudes after translation are
\[
 0,\ a,\ L,\ L',\ L'',\qquad a\ge L_0,\quad L\ge Ra,\quad L'\ge RL,\quad L''\ge RL'.
\]
Indeed all consecutive gaps are then at least \(L_0\), so (1) applies. Write \(\delta=h_1-h_2\) and
\[
 g(t,s)=\sqrt{t^2+s^2}-t,\qquad
 F_k=g(x_k,h_1+h_k)-g(x_k-a,h_2+h_k),\quad k=3,4,5.
\]
Split exactly as \(F_k=\delta U_k-aV_k\), where
\[
 U_k=\int_0^1\partial_sg(x_k,h_2+h_k+\theta\delta)\,d\theta,\qquad
 V_k=\int_0^1-\partial_tg(x_k-a+\theta a,h_2+h_k)\,d\theta .
\]
These formulas also hold at \(\delta=0\). At each integrand, \(x_k/2\le t\le x_k,\ 2h\le s\le2H\le x_k\). The identities
\[
 \partial_sg(t,s)=\frac{s}{\sqrt{t^2+s^2}},\qquad
 -\partial_tg(t,s)=\frac{s^2}{\sqrt{t^2+s^2}\,(\sqrt{t^2+s^2}+t)}
\]
give
\[
 \frac{h}{x_k}\le U_k\le\frac{2H}{x_k},
 \qquad \frac{h^2}{x_k^2}\le V_k\le\frac{8H^2}{x_k^2}.
\]
For \(U_k\) the integrand has \(t=x_k\); for \(V_k\) its denominator lies between \(x_k^2/2\) and \(4x_k^2\). In each consecutive comparison \(k=3,4\), since \(x_{k+1}\ge R x_k\), these imply
\[
 \frac{h}{2x_k}\le U_k-U_{k+1}\le\frac{2H}{x_k},\qquad
 \frac{h^2}{2x_k^2}\le V_k-V_{k+1}\le\frac{8H^2}{x_k^2}.
\]
Here \(R\ge4H/h\) ensures both lower bounds.

The mixed excess for \(1,2;k,k+1\) is precisely \(F_k-F_{k+1}\). By (1) and \(x_k-a\ge x_k/2\),
\[
 |F_k-F_{k+1}|\le 48e^{2K-x_k/2}\le\frac{a h^2}{4x_k^2}.
\]
For the last step, \(t^2e^{-t/4}\le64/e^2<9\) on \(t>0\), and \(x_k\ge L_0\ge4\log(1728e^{2K}/h^2)\). This gives \(48e^{2K}x_k^2e^{-x_k/2}\le h^2/4\), and \(a\ge1\). For the strict numerical bound, the positive series for \(e^2\) gives \(e^2>64/9\).

Solving the exact difference identity for \(\delta\) therefore gives
\[
 \frac{a h^2}{8H x_k}\le\delta\le\frac{18aH^2}{h x_k},\qquad k=3,4.
\]
Indeed the numerator \(\delta(U_k-U_{k+1})\) is between \(a h^2/(4x_k^2)\) and \(9aH^2/x_k^2\). The lower bound with \(k=3\) is strictly larger than the upper with \(k=4\) since \(x_4/x_3\ge R>144(H/h)^3\). The reflected left-lacunary pattern is likewise impossible. No limiting ratio or height subsequence is needed.

## 3. A bounded-depth separation tree, then pack the pages

Consider a finite set of representatives on distinct pages separated in longitude by at least \(A\). Given any subset \(S\) of at least two of them, let \(T\) be its longitude diameter and greedily partition it in half-open longitude intervals \([x,x+\eta T)\), starting each interval at the least still unassigned longitude. Call the resulting nonempty classes its children. There are at least two children because \(\eta<1\). There are at most five: otherwise take the first six interval starts, which have consecutive gaps \(\ge\eta T\), hence \(\ge\eta\) times their own span. Their span is also \(\ge A\ge T_\eta\), so R154h applies. Every child has diameter \(\le\eta T\).

This process gives a rooted tree with at most five children per node. Suppose it has a nonsingleton node at depth five, and choose two distinct longitudes \(q_1<q_2\) there. For each of its five ancestors, choose a point at an extreme longitude of that ancestor whose distance from \(q_1\) is at least \(T_{\mathrm{anc}}/2\); an endpoint of a real interval always has this property. This extreme is outside the next child on the branch since that child has diameter at most \(\eta T_{\mathrm{anc}}<T_{\mathrm{anc}}/2\). In particular all five extreme points are distinct and none lies between \(q_1,q_2\). At least three are on one side of that pair.

If they are to the right, use \(q_1\) as base. If they are to the left, reflect longitude and use \(q_2\) as base; its distances to these three extremes are at least their distances from \(q_1\). Read the selected ancestors from innermost to outermost. The first selected extreme is at distance at least \(T_{\mathrm{anc}}/2\) from the base, while \(a=q_2-q_1\le\eta T_{\mathrm{anc}}\). Similarly, for each subsequent selected ancestor, all inner extreme points and the base are within its next child of diameter at most \(\eta T_{\mathrm{anc}}\), whereas its selected extreme is at distance at least \(T_{\mathrm{anc}}/2\). Thus the three distances from the base increase by successive factors at least \(1/(2\eta)>R\), starting with distance at least \(Ra\). With \(a\ge A\ge L_0\), the two base points and these three extremes are the forbidden five-site configuration in §2. Therefore every node at depth five is a singleton. A tree of depth at most five and branching at most five has at most \(5^5=3125\) singleton leaves. This bounds the size of any such \(A\)-separated collection.

Finally select one label of height in \([h,H]\) from each represented page. Sort the representatives by longitude, allowing ties. Cover greedily by half-open windows \([x,x+A)\) starting at the least uncovered longitude. The window starts are distinct-page representatives separated by at least \(A\), so there are at most \(3125\) windows. Split each window into \(\lceil A/\delta_0\rceil\) subintervals of width at most \(\delta_0\). The [R152d narrow-strip estimate](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95960145a0af1fa9ba99d464f4c2e5fc9f7964a8/research/R152d-robust-longitude-strip-page-caps.md) excludes five distinct-page marks of heights at least \(h\) in any such subinterval. Multiplying yields the claimed global bound. If only a finite ambient book is considered, the same constant works uniformly for every number of available pages. The result does not bound representatives when \(h\downarrow0\) or \(H\uparrow\infty\), nor assert anything about spectral pricing or arbitrary non-book ambient geometries.