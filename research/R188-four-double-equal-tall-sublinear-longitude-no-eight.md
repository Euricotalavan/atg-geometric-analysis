# Equal-tall exact eight-site books require macroscopic longitude spread

**Theorem.** There are constants \(c>0,\eta>0,H_0<\infty\) with the following property. If an exact eight-point curvature \(-1\) H² metric is realized with two distinct sites on each of four open Euclidean book pages, and every height lies in \([H,(1+\eta)H]\) for \(H\ge H_0\), its spine-longitude span is at least \(cH\). Equivalently no exact sequence has all heights \(H(1+o(1))\), \(H\to\infty\), and longitude spread \(o(H)\). The new content beyond the [equal-tall parabolic no-eight result](R188-four-double-equal-tall-parabolic-regime-no-eight.md) is \(\sqrt H\ll W\ll H\). The proof covers arbitrarily short within-page pairs. It leaves longitudinal spreads comparable to or larger than H, unequal height-scale escapes, and global \(N(4)\) unresolved.

## 1. Superparabolic cross rows and the relative difference

Suppose such an exact sequence exists; let W be the actual longitude span. Pass to a subsequence on which \(W/\sqrt H\) is bounded or tends to infinity. The bounded case is already excluded by the equal-tall theorem. In the latter case set
\[
 y_i=h_i/H\to1,\qquad z_i=(x_i-\min_j x_j)/W\in[0,1],\qquad
 \Lambda=W^2/H\to\infty,\qquad W/H\to0 .
\]
Pass to limits of all \(z_i\); the limiting minimum and maximum are 0 and 1. The scaled cosh Gram
\[
 G_{ij}=2e^{-h_i-h_j}\cosh d_{ij}
\]
still has rank at most three, by exact diagonal congruence. For a cross-page row \(G_{ij}=e^{\delta_{ij}}+e^{-2(h_i+h_j)-\delta_{ij}}\) with
\[
 \frac{\delta_{ij}}{\Lambda}
 =\frac{(z_i-z_j)^2}
 {\sqrt{(y_i+y_j)^2+(W/H)^2(z_i-z_j)^2}+y_i+y_j}.
\]
Thus \(1\le G_{ij}\le e^{O(\Lambda)}\), and \(\log G_{ij}/\Lambda\) as a function of normalized coordinates converges uniformly in \(C^1\) on compact charts with positive heights to
\[
 Q((y,z),(y',z'))=\frac{(z-z')^2}{2(y+y')}.
 \tag{1}
\]
Indeed \(\log G=\delta+\log(1+e^{-2H(y+y')-2\delta})\); that final term and its first derivatives are exponentially small, and the rationalized denominator stays strictly positive. Same-page entries, including the diagonal, are \(O(e^{-c_0 H})\) for some \(c_0>0\), since within-page physical distances are \(o(H)\).

For p,q on one page let \(\ell=\|(\Delta y,\Delta z)\|>0\), and take any distinct external r,s. In their four-label cosh Gram apply congruence q→(q−p)/ℓ. Its first two-by-two block is uniformly \(O(e^{-c_0 H})\), even for arbitrary tiny \(\ell\): exactly as in the parabolic note, \(G_{pq}-G_{pp}=O(e^{-c_0H}\ell)\), and
\[
 G_{qq}+G_{pp}-2G_{pq}
   =4e^{-h_p-h_q}\big(\cosh (\Delta h)-\cosh d_{pq}\big)
   =O(e^{-c_0H}\ell^2).
\]
For the first estimate use \(|\Delta h|+d_{pq}\le O(H\ell)=o(H)\) and the elementary exponential first difference. For the second, use \(d_{pq}^2-(\Delta h)^2=W^2(\Delta z)^2\le H^2\ell^2\) and \((\cosh\sqrt w)' \le e^{\sqrt w}/2\). Reducing \(c_0\) absorbs those polynomial factors. All cross entries after congruence are \(e^{O(\Lambda)}\), since the first derivatives of \(G_{ij}\) are bounded by \(O(\Lambda+1)e^{O(\Lambda)}\) from (1).

Zero the first block temporarily. Its determinant becomes the square of the cross-block determinant. The original determinant was zero, and the perturbation is at most \(e^{-c_0H+O(\Lambda)}\) by the finite determinant polynomial, hence exponentially small since \(\Lambda=o(H)\). Dividing the resulting cross-product difference by the two positive original cross entries \(G_{pr},G_{ps}\ge1\), and comparing log ratios (each positive ratio is at least \(e^{-O(\Lambda)}\)), gives the uniform relative estimate
\[
 \frac{|\log G_{qs}-\log G_{ps}-\log G_{qr}+\log G_{pr}|}{\ell}
 \le e^{-c_1H}
 \tag{2}
\]
for some \(c_1>0\) at all sufficiently late stages. Thus the argument does not discard information if one pair collapses faster than any exponential in H.

Consequences of (1)–(2):
* A noncollapsed limiting pair p,q has unequal \(z_p,z_q\) (all \(y\to1\)). Dividing (2) by \(\Lambda\) and using bounded \(\ell\) gives \(Q(q,s)-Q(p,s)=Q(q,r)-Q(p,r)\) in the limit. Here \(Q=(z-z')^2/4\); hence every external center longitude is the same.
* For a collapsing pair at limit \(z_i\), take any subsequential unit limit \((\nu_y,\nu_z)\) of \((\Delta y,\Delta z)/\ell\). Apply the relative divided difference to the \(C^1\) cross functions \(\log G/\Lambda\). On each external limiting longitude \(z_r\) it gives the same value of
\[
 \nu_z\,s_{ir}-\tfrac12\nu_y\,s_{ir}^2,\qquad s_{ir}=(z_i-z_r)/2 .
\]
Thus at most two distinct external slopes occur. If exactly two slopes \(a,b\) occur, polynomial subtraction gives \(\nu_y\ne0\) and \(\nu_z/\nu_y=(a+b)/2\) in every subsequence. This is the exact limiting normalized slope of the page's supporting line, regardless of the physical pair width.

## 2. A tropical four-transversal condition

Choose one site per page. In its four-by-four Gram set the diagonal to zero: determinant changes by \(e^{-c_0H+O(\Lambda)}\), so the zero-diagonal determinant is exponentially small. If \(m_1,m_2,m_3\) are the positive square roots of the three matching products of its offdiagonal entries, this determinant is minus the Heron product for those three lengths. Each \(m_i\ge1\). If one limiting exponent \(\lim \log m_i/\Lambda\) were strictly larger than both others, its actual \(m_i\) would exceed the sum of the two others by a multiplicative factor tending to infinity, and the magnitude of the Heron product would grow rather than tend to zero. Thus the two largest limiting matching exponents must tie.

In particular a transversal with four distinct limiting longitudes is impossible: in sorted order let its three consecutive gaps be \(a,b,c>0\). The two largest sums of squared longitudinal matching separations differ by \(2ac>0\), so their \(\log m_i/\Lambda\) limits differ by \(ac/4>0\), using (1).

## 3. Rule out both possibilities for the paired limits

If every page pair collapses, count the distinct limiting page centers in longitude. There cannot be four by the transversal condition. If there are exactly three, a repeated-center page sees all three distinct exterior slopes, contradicting §1. There cannot be just one since the normalized span is 1. If there are two centers, choose two pages in the same cluster (at least one cluster has two pages). Each sees the two external slopes 0 and the same nonzero slope to the opposite cluster. Their normalized supporting slopes therefore converge to the same nonzero number, by §1.

If one pair does not collapse, its two longitudes are distinct and §1 puts all six external sites at a single longitude z. Their pages are all collapsed. Any of those pages sees the other external centers at slope 0 and the two distinct slopes to the wide pair. At most two slopes are allowed, so z equals one of the wide longitudes. These three collapsed pages then all see the same slopes 0 and one nonzero slope, and their normalized supporting slopes again converge to the same nonzero number.

In both cases choose two collapsed pages with the same center \((y,z)=(1,z_*)\) and the same nonzero limiting normalized support slope \(k=\Delta z/\Delta y\). In their genuine two-page unfolding, reflect one y-coordinate. The two supports converge to the nonparallel lines
\[
 z=z_*+k(y-1),\qquad z=z_*+k(-y-1)
\]
which meet at height zero. Thus for all sufficiently late stages the actual normalized supporting lines intersect outside both actual tiny segments, which concentrate at heights \(1,-1\). The affine normalization of the unfolded chart preserves line intersections and convex position. No three of these four unfolded marks can be collinear (the support intersection is outside both segments), and no endpoint lies in the triangle formed by the other three (its support would then hit the opposite open segment). Thus the quartet is convex in its true Euclidean unfolding, in contradiction to strict hyperbolic diagonal comparison. This excludes the superparabolic sequence.

The stated uniform constants follow by negation: otherwise choose \(H\ge n\), all height ratios \(1+1/n\) or closer, and longitude span \(<H/n\), obtaining the forbidden sequence. No explicit optimal \(c,\eta,H_0\) are asserted.
