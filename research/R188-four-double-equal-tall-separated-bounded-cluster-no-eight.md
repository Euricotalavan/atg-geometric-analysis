# Three local equal-tall double pages cannot coexist with a separated fourth page

**Scope.** There is no sequence of exact eight-point curvature \(-1\) H² distance tables realized by four open Euclidean book pages with two marks each, satisfying the following three conditions:

1. All eight heights above the same spine are \(H(1+o(1))\), with \(H\to\infty\).
2. The six longitudes of three of the pages have diameter \(O(H)\).
3. At least one mark of the fourth page is at longitudinal distance \(\gg H\) from those six, in the sense that this distance divided by \(H\) tends to infinity.

The other mark in the fourth page is unrestricted. In particular a 3+1 superlinear longitude limit from the preceding cluster screen must itself have an unbounded ratio of the three-page cluster span to \(H\). The result neither handles that remaining regime nor determines \(N(4)\).

## 1. Exact relative cosh minor

Translate the local minimum to zero, reflect the spine coordinate if necessary so the separated mark \(s\) is to the right, and set \(y=h/H,\ z=x/H\). The six local points now lie in a bounded chart with \(y\to1\); \(z_s\to+\infty\). Take convergent subsequences of their local longitudes and normalized doublet directions. Call a local page collapsed if its two limiting \(z\)'s coincide, wide otherwise.

Take any collapsed local pair \(p,q\), and any mark \(r\) on either other local page. Set \(\ell=\|(\Delta y,\Delta z)\|>0\). Normalize the hyperbolic cosh Gram by \(G_{ab}=2e^{-h_a-h_b}\cosh d_{ab}\); in H² its rank is at most three. In the four-label minor \(p,q,r,s\), replace row and column \(q\) by the differences with \(p\), divided by \(\ell\), and divide rows and columns \(r,s\) by \(G_{pr},G_{ps}\) respectively.

The top-left block has all entries \(O(e^{-2H+o(H)})\), even for arbitrary tiny \(\ell\). Indeed the two changed entries follow from
\[
 G_{pq}-G_{pp}=2e^{-2h_p}\big(e^{-(h_q-h_p)}\cosh d_{pq}-1\big),
\qquad
 G_{qq}+G_{pp}-2G_{pq}
 =4e^{-h_p-h_q}\big(\cosh(h_q-h_p)-\cosh d_{pq}\big).
\]
Here \(d_{pq}=H\ell=o(H)\). The first parenthesis is \(O(H\ell e^{2H\ell})\) by integrating its derivative along the segment from zero to the actual signed displacement. The second is \(O(H^2\ell^2 e^{H\ell})\), using \(d_{pq}^2-(h_q-h_p)^2=H^2(\Delta z)^2\) and the derivative of \(\cosh\sqrt{w}\) including its finite limit at zero.

The cross block has first row \((1,1)\) and second entries \((G_{qa}/G_{pa}-1)/\ell\), \(a=r,s\), each \(O(e^{o(H)})\). In fact each cross log has first derivatives \(O(H)\) in the central point's \((y,z)\) coordinates, even at the unbounded station \(s\): both derivatives of \(\sqrt{(z-z_a)^2+(y+y_a)^2}\) have magnitude at most 1, and \(\log\cosh\) has derivative bounded by 1.

The bottom diagonal entries are \(O(e^{-2H+o(H)})\) because cross \(G_{pa}\ge1\), as \(d_{pa}\ge h_p+h_a\). For the bottom off-diagonal, with \(d=z_p^0-z_r^0\) the limiting signed local gap, exact cross-book distances give
\[
 \frac1H\log\frac{G_{rs}}{G_{pr}G_{ps}}
 =2y_p+\frac{d_{rs}-d_{ps}-d_{pr}}H+o(1)
 \longrightarrow 2+d-\sqrt{4+d^2}<2 .
\]
Indeed \(d_{rs}/H=z_s-z_r+O(1/(z_s-z_r))\) and likewise for \(p,s\); both error estimates use only the bounded height ratios. Thus there is a fixed \(\gamma>0\) for which the entry is \(O(e^{(2-\gamma)H})\), even though it need not decay itself.

The four-label determinant is zero. If the top-left block is set to zero, the resulting determinant is the square of the cross-block determinant. Each discarded determinant monomial has equally many top-left and bottom-right factors, and the corresponding products are exponentially small since the exponent bound above is strictly below 2. Consequently the squared cross determinant is exponentially small, and the positive ratios \(G_{qa}/G_{pa}=e^{o(H)}\) give the logarithmic version
\[
 \frac{|(\log G_{qr}-\log G_{pr})-(\log G_{qs}-\log G_{ps})|}{\ell}
 =O(e^{-\gamma' H})
 \tag{1}
\]
for some \(\gamma'>0\). No lower bound on \(\ell\) is needed.

## 2. Actual support directions give the contradiction

On the whole infinitesimal segment from \(p\) to \(q\), the gradient of \(H^{-1}\log G_{\cdot,r}\), in \((y,z)\) order, converges uniformly to
\[
 \left(-1+\frac{2}{\sqrt{4+d^2}},\ \frac{d}{\sqrt{4+d^2}}\right).
\]
The same gradient for far \(s\) converges uniformly to \((-1,-1)\), by the elementary derivatives used above and \(\tanh d_{\rm physical}\to1\). Thus dividing (1) by \(H\) and writing \((\nu_y,\nu_z)\) for the unit limiting direction of the collapsed doublet gives, for **every** \(r\) in the other two local pages,
\[
 2\nu_y+(\sqrt{4+d^2}+d)\,\nu_z=0 .
\]
Both components are nonzero; the actual normalized line therefore has slope
\[
 \frac{\nu_z}{\nu_y}=-\frac{2}{\sqrt{4+d^2}+d}.
 \tag{2}
\]
The right side is strictly increasing in \(d\), since \(\sqrt{4+d^2}+d\) is strictly increasing and positive. Hence the other four labels all have one common limiting longitude.

Two local wide pages are impossible: their limiting unfolded segments, on opposite parallel levels \(y=\pm1\), give a strict convex Euclidean quartet, and convex position persists to the original unfolding (the normalization is affine). On the other hand an exact noncollinear H² quartet cannot be a convex Euclidean quartet: at the crossing point of the planar diagonals, strict negative-curvature chord comparison in the two hyperbolic triangles over one diagonal makes the other diagonal strictly shorter than its unfolded value. Therefore at least one local page collapses. By (2) its two external local pages both collapse. Applying (2) to another page shows that the three collapsed centers coincide.

At this common local center all collapsing supports have slope \(-1\) by (2) with \(d=0\). This also contradicts exactness, regardless of the widths of their actual segments. Indeed, unfold any two of these pages; if their quartet is not wholly collinear, a strict convex quartet and a collinear triple with a fourth off-line are both forbidden by the same strict chord comparison. An interior endpoint therefore exists. Its own supporting line meets the interior of the opposite active segment. If the four points are all collinear, both supporting lines already coincide and contain the opposite segment. Passing this necessary incidence to a subsequence requires at least one actual limiting support through \((1,z_0)\), in its page orientation, to contain the opposite reflected center \((-1,z_0)\). This would require slope zero, contrary to \(-1\).