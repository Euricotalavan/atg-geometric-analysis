# No exact eight-site book in the paired-tall parabolic regime

**Theorem.** Fix constants \(A<\infty\) and \(M<\infty\). Consider exact eight-point curvature \(-1\) hyperbolic metrics in four Euclidean open book pages with two marks per page. There is no sequence with heights \(h_i\in[H,MH]\), \(H\to\infty\), longitude span at most \(A\sqrt H\), and **within each page** a difference of the two heights \(o(H)\). The height ratios of different pages may tend to different positive limits. Equivalently, there exist positive thresholds (depending on \(A,M\)) such that these tables are excluded at sufficiently large \(H\) when each within-page depth difference is at most the small threshold times \(H\). No within-page separation lower bound is assumed. This extends the [uniform equal-tall regime](R188-four-double-equal-tall-parabolic-regime-no-eight.md); it leaves other height and longitude escapes and unrestricted \(N(4)\) open.

## 1. Rank and differential consequences at arbitrary comparable positive heights

Normalize \(y_i=h_i/H\), and \(z_i=x_i/\sqrt H\) after one common spine translation; pass to a subsequence with all normalized coordinates convergent. Write \(w_i=(y_i,z_i)\) for the limit. Each page has the same limiting y for its two marks by hypothesis. The scaled cosh Gram limit has zero same-page blocks and positive cross-page entries
\[
 g_{ij}=\exp Q(w_i,w_j),\qquad Q((y,z),(y',z'))=\frac{(z-z')^2}{2(y+y')}.
 \tag{1}
\]
It has rank at most three. These facts follow from the exact normalization in the equal-tall theorem; its formula (1) for cross entries needs only the uniform lower and upper bounds on normalized heights. Thus for a doublet p,q, every two external sites r,s have \(g_{pr}g_{qs}=g_{ps}g_{qr}\), or equivalently \(Q(w_p,w_r)-Q(w_q,w_r)\) is independent of r.

If a page's own two marks collapse to the same \((y_i,z_i)\), there is a stronger relative condition: among all external marks r, the signed slopes
\[
 \sigma_{ir}=\frac{z_i-z_r}{y_i+y_r}
 \tag{2}
\]
take at most two distinct limiting values. To verify this without any lower bound on the collapsing widths, apply precisely the divided-row congruence argument in §§2–3 of the equal-tall theorem, with \(\ell=\|(\Delta h/H,\Delta x/\sqrt H)\|>0\). The own block entries after q→(q−p)/ℓ remain \(O(e^{-cH})\) for some \(c>0\), because the heights are at least H and the physical distance within the collapsing pair is \(o(H)\); the proof's exact \(\cosh(\Delta h)-\cosh d_{pq}\) double difference has its full \(\ell^2\) factor. The cross formula is uniformly \(C^1\) on the same compact chart, now with all y in a fixed positive compact interval rather than near 1. Therefore the relative cross log differences divided by ℓ agree across all exterior choices up to \(O(e^{-cH/2})\). Take a limiting unit pair direction \((\nu_y,\nu_z)\). The resulting equal values are
\[
 \nu_z\sigma_{ir}-\tfrac12\nu_y\sigma_{ir}^{2},
\]
by differentiating (1). Three distinct slopes would force this polynomial to be constant identically, contradictory to the unit direction. This establishes (2)'s asserted restriction even if a pair collapses superexponentially. If two slopes \(a\ne b\) actually appear, polynomial subtraction also forces \(\nu_y\ne0\) and the limiting normalized support slope \(\Delta z/\Delta y=\nu_z/\nu_y=(a+b)/2\). Every convergent unit-direction subsequence satisfies this same ratio.

For any four representatives, one from each page, the rank of their zero-diagonal positive-offdiagonal limit requires the three positive square-root matching products to form a degenerate triangle, as in the equal-tall theorem. In particular the largest such product is strictly larger than each of the two others. We use this exact Heron consequence below.

## 2. Every page must collapse in both normalized coordinates

If a page did not collapse, its two limits have the same height a but unequal longitudes. Translate their longitude midpoint to zero and write them \(p=(a,-d),q=(a,d)\) with \(d>0\). The constant cross-row ratio from §1 is
\[
 Q(p,(u,z))-Q(q,(u,z))=\frac{2dz}{u+a}.
\]
Thus every external limiting point lies on one line \(z=k(u+a)\), for some k. Both endpoints of each external page have identical limiting height by hypothesis and hence identical limiting longitude on this line. The external doublets therefore collapse.

After a common longitude reflection (and exchanging p,q if necessary) assume \(k\ge0\). From an external collapsed point i at height u, its two external slopes to p and q are \(k+d/(u+a)\) and \(k-d/(u+a)\), distinct. The slope to an external collapsed point j at height v instead equals \(k(u-v)/(u+v)\). If \(k=0\), this is zero, giving three distinct slopes, impossible. If \(k>0\), it is strictly between \(-k\) and k, so cannot equal the first slope \(k+d/(u+a)\). It must equal the second for each of the other two external groups. Since \(v\mapsto k(u-v)/(u+v)\) is strictly decreasing for fixed \(u>0\), those two external heights are equal. Apply this with each external group i; all three external groups have the same limiting point. Their mutual slope is zero, which forces \(k=d/(u+a)\), so all three points have longitude d. Then choose q and any representatives of the three external groups. All four longitudes equal d, so their cross entries in (1) are all 1 and their zero-diagonal Gram is invertible. Contradiction. Thus all four doublets fully collapse.

## 3. The four center conditions cannot occur

Write the four collapsed centers as \((y_i,z_i)\), ordered by \(z_1\le z_2\le z_3\le z_4\). If \(z_2<z_3\), vertices 2 and 3 must respectively satisfy the ties
\[
 k_{23}=k_{24},\qquad k_{13}=k_{23},\qquad
 k_{ij}=(z_j-z_i)/(y_i+y_j)\ \ (i<j).
\]
At vertex 2 its two negative slopes to 3 and 4 cannot equal the nonnegative slope to 1; similarly at vertex 3 its two positive slopes to 1 and 2 cannot equal the nonpositive slope to 4. Thus these ties follow even if the extreme pairs have tied longitudes. Put \(k>0\) for their common value. The resulting equations imply \(k_{14}=k\) too: add the differences for \(z_3-z_1\) and \(z_4-z_3=(z_4-z_2)-(z_3-z_2)\). Across the partition \(\{1,2\}/\{3,4\}\) every normalized correction is \(k^2(y_i+y_j)/2\). Meanwhile the two within-side corrections are \(k^2(y_1-y_2)^2/[2(y_1+y_2)]\) and \(k^2(y_3-y_4)^2/[2(y_3+y_4)]\), because the tied equations also give \(z_2-z_1=k(y_1-y_2)\), \(z_4-z_3=k(y_4-y_3)\). Positivity of the y makes their sum strictly less than the common sum of either cross matching. Therefore the two cross square-root matching products tie as largest, contrary to Heron.

If \(z_2=z_3\) and \(z_1<z_2<z_4\), page 2 sees a positive, zero and negative slope, again impossible. All four z equal already give the invertible offdiagonal-ones Gram. The only remaining order is a triple tied z at one end. Reflect longitude if necessary so \(z_1=z_2=z_3=z_0<z_4\). Put \(g=z_4-z_0>0\). At page 4 at most two of the three values \(g/(y_i+y_4)\), \(i=1,2,3\), may be distinct, so at least two of the three low heights coincide. Heron says the largest matching product is unique; since low-low entries in (1) are all 1, these products are exactly the square roots of the far-to-low entries. The two repeated heights must therefore be the **larger** heights, with one strictly smaller (if all equal the products would all tie). In particular choose two low pages i,j with the same limiting height \(u>0\) and longitude \(z_0\).

At each of these two pages the exterior slopes are exactly \(0\) and \(-g/(u+y_4)\). By §1 their actual normalized support slopes \(\Delta z/\Delta y\) both tend to \(-g/[2(u+y_4)]\), a finite nonzero number. This conclusion is relative to the pair's own width; even arbitrarily tiny pair lengths do not let either support direction drift. Now unfold these two pages with opposite signs of the normalized y-coordinate. Their two supporting lines converge to nonparallel lines, one through \((z_0,u)\) with that limiting slope and the other through \((z_0,-u)\) with its reflected slope. They meet at height zero. Thus for all sufficiently late members the actual normalized supporting lines intersect near height zero, **outside both closed short segments** whose heights concentrate at \(u\) and \(-u\). The scaling from physical unfolded plane to normalized \((z,y)\) is an invertible affine change, so preserves line incidence and strict convex position. Since the two support lines are nonparallel and their intersection is outside both segments, no endpoint can lie inside the triangle of the other three (that would make its support line pass through the opposite open segment). There are no three collinear because the sole line intersection is outside both segments. Hence this exact unfolded quartet is convex, contradicting strict hyperbolic diagonal comparison. This eliminates the last case.

The resulting contradiction excludes the assumed sequence. The uniform version follows by taking a hypothetical failure for each increasing height threshold and decreasing allowed within-pair height ratio. No part of the proof assumes general position of the whole eight-point target; in the final step strict noncollinearity follows from the specific unfolded geometry. The proof does not cover a pair whose two heights differ by a nonvanishing proportion of H.
