# Equal-tall superlinear branch: exclusion of a common three-page cluster

**Result.** In an exact four-open-page Euclidean-book realization of an eight-point curvature \(-1\) H² table, suppose every page has two marks, all heights are \(H(1+o(1))\to\infty\), and \(W/H\to\infty\) for the total longitude span \(W\). On every subsequential limiting longitude chart obtained by dividing by \(W\), there must be one wide page with endpoints at the two global extremes. The three other page centers must lie at those endpoints, with multiplicities 2 and 1. This is necessary only; the surviving layout is not asserted attainable.

More generally it is impossible for three full double pages to have combined span \(U=o(\operatorname{dist}_x(s,\mathrm{cluster}))\) and \(\operatorname{dist}_x(s,\mathrm{cluster})/H\to\infty\) for a point \(s\) in a fourth page. The other point in that remote page is unrestricted. All references to a remote point require that its page differ from the collapsing page under test; they do not require that the two chosen external points belong to different pages from *each other*.

## 1. Relative rule when one exterior gap tends to infinity

Let two marks \(p,q\) in one page collapse to the same longitude under a scale \(U\gg H\). Work in \((y,z)=(h/H,x/U)\), with a translated longitude. Assume \(r\) lies on one strict side at normalized gap \(a>0\), and \(s\) is on the same side with normalized gap tending to infinity. Their heights are \(H(1+o(1))\). Then the limiting normalized support slope of \(p,q\) exists and is
\[
 k=\Delta z/\Delta y \longrightarrow -\varepsilon a,\qquad
 \varepsilon=\operatorname{sgn}(z_r-z_p)\ \text{eventually}.
 \tag{1}
\]
Here and below a support of slope \(k\) through \((1,z_0)\) hits the reflected level \(y=-1\) at \(z_0-2k\).

For proof, use the same relative four-label minor as the superlinear macro cluster screen: set \(G_{ab}=2e^{-h_a-h_b}\cosh d_{ab}\), difference row and column \(q\) with \(p\) over \(\ell=\|(\Delta y,\Delta z)\|\), and scale the exterior rows and columns by \(G_{pr},G_{ps}\). The upper-left and cross blocks are \(O(e^{o(U)})\). For the upper-left this uses the exact single and double own-pair differences, with factors \(O((U+H)\ell)\) and \(O((U+H)^2\ell^2)\), and \(d_{pq}=o(U)\). For the cross block the log derivatives in the moving central point have size \(O(U+H)\), uniformly even when the remote longitude \(z_s\) is unbounded. Hence these assertions also hold for arbitrarily tiny \(\ell>0\).

All bottom-right entries are \(O(e^{-\gamma U})\) for some fixed \(\gamma>0\). Diagonal \(r\) has rate \(-2a\) after division by \(G_{pr}^2\); the diagonal \(s\) has rate tending to \(-\infty\). For the off-diagonal,
\[
 U^{-1}\log(G_{rs}/(G_{pr}G_{ps}))
 = 2h_p/U+(d_{rs}-d_{ps}-d_{pr})/U+o(1)\longrightarrow-2a .
\]
In this subtraction the two large distances to \(s\) differ by the signed pure longitudinal gap plus \(o(U)\): the error in approximating either by its absolute longitudinal gap is \(O(H^2/|x_s-x_\cdot|)=o(U)\). This remains true if \(r,s\) share a page. The cross distances from \(p,q\) to either are genuine different-page paths. The square determinant of the cross block, after setting the upper-left block to zero, is therefore exponentially small by rank three and the block count in each deleted monomial. Passing to logs (positive ratios inverse-bounded by \(e^{o(U)}\)) gives the relative four-term difference \(O(\ell e^{-\gamma' U})\).

For each exterior point with normalized gap \(D>0\), the cross log expands *exactly* as
\[
 UD-H(y+y')+\frac{H^2}{U}
 \frac{(y+y')^2}{\sqrt{D^2+(H/U)^2(y+y')^2}+D}
 +\log(1+e^{-2d_{\rm physical}}).
\]
Both leading terms cancel identically in the four-term difference, because both external points stay on the same side. The last term is exponentially smaller in relative \(C^1\) after division by \(H^2/U\) (its inverse is at most \(U\) eventually). The displayed middle coefficient converges in \(C^1\) to \((y+y')^2/(2D)\) for the near point, and to zero for the far point, uniformly along the small central segment. If \(\nu=(\nu_y,\nu_z)\) is any limiting unit central direction, the surviving first derivative is \(2\nu_y/a+2\varepsilon\nu_z/a^2=0\), proving (1). For two finite distinct gaps on the same side, the same calculation gives the already established harmonic slope \(-\varepsilon ab/(a+b)\).

## 2. Two-sided separated witnesses exclude two full local double pages

Consider two local double pages whose four marks have longitude span \(V\), with remote external marks on **both** sides, each at distance \(\gg\max(V,H)\) from them. Both remote marks belong to pages other than these two local pages, and may in particular be the two endpoints of one wide page elsewhere. This configuration is impossible.

First suppose \(V=O(H)\). Normalize the local coordinates by \((h/H,x/H)\). Two wide pairs are impossible by the strict convex unfolded quartet test, so pick one collapsed pair. With \(r\) any mark in the other page, let \(d=z_p^0-z_r^0\). Use the relative bounded-cluster log-minor proof with one remote \(s\) on each side in turn. The derivation of its log-minor applies to the left as well, with bottom off-diagonal log exponent \(2-d-\sqrt{4+d^2}<2\) instead of \(2+d-\sqrt{4+d^2}\), even if \(r\) and \(s\) belong to the same exterior page (the large-distance estimate is unchanged). The two respective derivative equations are
\[
 2\nu_y+(d+\sqrt{4+d^2})\nu_z=0,\qquad
 2\nu_y+(d-\sqrt{4+d^2})\nu_z=0 .
\]
Their difference forces \(\nu_z=0\) and then \(\nu_y=0\), impossible for a unit direction.

If \(V/H\to\infty\), normalize local longitudes by \(V\). Again at most one pair is wide. If both collapse, their two centers must be distinct, by the normalized span 1. Each center sees the other and a farther witness on the same side, so (1) forces the slope to be the negative signed gap, not half the negative signed gap required to hit the reflected center. Neither support can furnish the necessarily existing incidence. If one is wide \([a,b]\), the collapsed center \(t\) must be one of \(a,b\): otherwise both distinct endpoints give different constraints (1), using the remote witness in each endpoint's direction. At either endpoint the other wide endpoint gives a nonzero slope by (1) and projects the collapsed support beyond the far endpoint of \([a,b]\). The wide horizontal limiting support cannot hit the reflected collapsed center. This again contradicts necessary incidence.

Here the necessary incidence is exact: unfold a pair of different pages. A strict convex Euclidean quartet cannot have the same table in H² by strict hyperbolic diagonal comparison; a collinear triple plus off-line fourth is also impossible by strict chord comparison. The entirely collinear case has coincident supports. Otherwise the interior endpoint of a nonconvex quartet makes its supporting line hit the opposite active segment. Limits of the actual affine configurations preserve this necessary line-to-closed-segment incidence, even for ultrathin active segments, after taking subsequences of unit directions.

## 3. One-sided separated witness and three pages

Orient the remote point \(s\) to the right. Let \(U\) be the span of the six local marks and take subsequences with \(U/H\) bounded or tending to infinity. The bounded case is the previous [three-local-page exclusion](R188-four-double-equal-tall-separated-bounded-cluster-no-eight.md). In the unbounded case normalize by \(U\), so the local span is 1. Again at most one local page is wide.

If all three local pages collapse, three distinct centers are impossible: the leftmost pair sees two distinct finite gaps to the right and the same remote witness, giving incompatible slopes (1). If two pages share the left center, they receive the same nonzero slope from the right local center, and cannot hit each other. If two share the right center, the left pair's forced slope (1) cannot hit the right center, so both right pairs must point to the left with the same nonzero slope and then cannot hit each other. One shared center for all three would contradict the span 1.

If one local page is wide, with interval \([a,b]\), any collapsed center \(t<b\) sees endpoint \(b\) to the right and is forced by (1) to project beyond \(b\) at the reflected level. The wide horizontal normalized support cannot provide the reverse incidence. Therefore both collapsed centers lie at or to the right of \(b\). If distinct, the left one sees the right one and is forced by (1) to have a negative slope, so again cannot hit the wide interval to its left. If both coincide strictly to the right of \(b\), the two finite same-side gaps to \(a,b\) force the same nonzero harmonic slope, contradicting incidence between the two collapsed pages. The sole remaining limit has both collapsed centers at \(b\).

The latter two double pages now have combined span \(V=o(U)\). They have a left witness at the wide page's endpoint \(a\), distance \((b-a+o(1))U\), and the original right witness at distance \(\gg U\). Since \(U/H\to\infty\), both distances are \(\gg\max(V,H)\); Section 2 rules this out. This proves the general three-page cluster exclusion and, using the earlier superlinear macro screen, leaves precisely the stated one-wide with 2+1 endpoint distribution as a necessary layout.

## 4. The two-page repeated endpoint must itself be superlinear

The bounded-span argument strengthens even with only **two** complete local pages and **one** remote exterior point, at distance \(\gg H\) to the right. In the \(H\)-normalized chart a collapsed \(i\) facing another local site \(r\) has the slope from the near-versus-far log minor,
\[
 k_i=-\frac{2}{\sqrt{4+d^2}+d}
     =\frac{d-\sqrt{4+d^2}}2<\frac d2,\qquad d=z_i^0-z_r^0 .
\]
For two collapsed pages, each page fails to hit the reflected center of the other, since that would require slope \(d/2\). One wide page is also impossible because its two endpoints give the other (collapsed) page distinct required slopes, using strict monotonicity in \(d\). Two wide pages are already impossible by the unfolded convex-quartet criterion. Thus if two full pages have longitudes contained in an \(O(H)\) window, their exact table cannot admit even one mark in a different page at distance \(\gg H\) from that window. A left remote point is equivalent by longitude reflection.

In the only remaining macro layout in the theorem, let \(V\) be the longitude span of the four labels in the two complete double pages at the repeated extreme. Then necessarily \(V/W\to0\) but \(V/H\to\infty\): the other macro extreme supplies a remote witness; a bounded subsequence of \(V/H\) would contradict the preceding local result. This is an additional necessary hierarchy, not a sufficient construction.