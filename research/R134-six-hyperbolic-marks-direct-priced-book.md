# R134. Six hyperbolic marks directly in one priced three-page book

**Theorem.** In [the genuine three-page Euclidean book price from R132](R132-compatible-three-page-price-tangent.md), there is a configuration of six marks realizing all fifteen distances of a six-point set in \(\mathbb H^2\). Every book page contains two marks strictly above its spine. No new selection or point tail is used. This six-point metric is not isometrically embeddable in a real Hilbert space.

Write hyperbolic Fermi coordinates as \((t,\eta)\), with hyperboloid representative
\[
(\cosh\eta\cosh t,\ \cosh\eta\sinh t,\ \sinh\eta).
\]
Take four tower marks \(T_{\pm j}=(0,\pm j)\), \(j=1,2\), on one hyperbolic geodesic. Take two more marks \(S_d=(d,0)\) on the perpendicular geodesic, for \(d=d_0=1/10\) and \(d=e\), where \(e\in(1/2,1)\) will be selected below. The pairwise tower distances are \(|i-j|\) for signed integer coordinates \(i,j\). The Lorentz inner product gives
\[
d_{\mathbb H}(S_d,T_{\pm j})
 = H_j(d):=\operatorname{arcosh}(\cosh d\cosh j),
\qquad
d_{\mathbb H}(S_{d_0},S_e)=e-d_0 .
\]

In the actual book, place \(T_{+1},T_{+2}\) at \((0,1),(0,2)\) in page B, and \(T_{-1},T_{-2}\) at the same two coordinates in page C. Within a page the heights subtract, and across B/C they add. This yields the six tower distances. To place \(S_d\) in page A, define
\[
W_j(d)=H_j(d)^2-j^2,\qquad
h(d)=\frac{W_2(d)-W_1(d)}{2},\qquad
a(d)=W_1(d)-2h(d),\qquad
\chi(d)=\sqrt{a(d)-h(d)^2}.
\]
The two sites \((+\chi(d),h(d))\) and \((-\chi(d),h(d))\) have the same distances to those four tower marks: their squared distances are
\[
\chi(d)^2+(h(d)+j)^2=j^2+a(d)+2j h(d)=H_j(d)^2.
\]
Use the positive sign for \(S_{d_0}\) and the negative sign for \(S_e\). This accounts for eight more distances, with only the pair of sites in page A left.

Define the squared residual for that last pair by
\[
R(e)=(\chi(d_0)+\chi(e))^2+(h(e)-h(d_0))^2-(e-d_0)^2.
\]
The standalone directed rational checker [exact interval checker](../experiments/atg-r134-six-direct-three-page-book-q54.mjs) proves these strict bounds:
- \(h(d_0)>.0038\), \(\chi(d_0)^2>.0054\);
- \(h(e)>.08737\) and \(\chi(e)^2>.11574\) on all of \([1/2,1]\), by 64 closed interval cells;
- \(R(1/2)>.04\) and \(R(1)<-.09\).

For display, the last two residuals are approximately \(0.04070776\) and \(-0.09803077\), but the strict rational signs are the assertions. The checker uses outward integer arithmetic on the \(10^{-54}\) grid, a nonnegative Taylor sum for \(\cosh\), a bound of twice its first omitted term for arguments at most 3 (subsequent term ratios are below one-half), and outward monotone inversion for \(\operatorname{arcosh}\). The interval cover checks continuity of the positive square-root branch, not just sampled positive values. By the intermediate value theorem a true \(e\in(1/2,1)\) gives \(R(e)=0\); both unsquared distances are positive. This checks the fifteenth wire. All six labels are in a finite restriction of the **same** R132 price, with two sites in each genuine page and no other price selection.

For the Hilbert obstruction, the four signed tower labels would have to lie on a single Euclidean line at coordinates \(-2,-1,1,2\): the two interior positions saturate triangle equality between the extreme labels. Put the origin at their unmarked Euclidean midpoint. A realization of \(S_{d_0}\) would be equidistant from \(T_{+1},T_{-1}\) and therefore perpendicular to the tower line at its midpoint. Its squared distance to either \(T_{\pm j}\) would be its own squared norm plus \(j^2\), forcing \(W_1(d_0)=W_2(d_0)\), contrary to \(h(d_0)>0\).

The origin \((0,0)\) of the Fermi chart and the spine origin of the actual book are not claimed as a seventh target mark. This is a six-site result in the stated prime-field book, not a statement about all hyperbolic shapes.
