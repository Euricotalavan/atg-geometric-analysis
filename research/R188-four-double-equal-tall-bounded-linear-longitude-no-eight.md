# Equal-tall four-double eight-site fits need superlinear longitude spread

**Theorem.** Fix \(A<\infty\). There are \(\eta_A>0,H_A<\infty\) such that no exact eight-point curvature \(-1\) H² table is realized by two marks on each of four open Euclidean book pages with heights in \([H,(1+\eta_A)H]\), \(H\ge H_A\), and spine-longitude span at most \(AH\). Equivalently any equal-tall exact 2222 escape, with all heights \(H(1+o(1))\), \(H\to\infty\), must have longitude span divided by H tending to infinity. It leaves those superlinear escapes, noncomparable or relatively unequal heights, and the unrestricted \(N(4)\) question open.

We already have the [full equal-tall sublinear exclusion](R188-four-double-equal-tall-sublinear-longitude-no-eight.md). It remains to rule out a subsequence with \(W/H\to w_0\in(0,\infty)\), where W is the span. Use normalized heights \(y=h/H\to1\) and longitudes \(z=(x-\min x)/H\), and pass to finite limits of all z's. Their span is \(w_0>0\).

## 1. At most one page doublet is noncollapsed at scale H

Call a doublet wide if its two limiting z's are distinct. If two pages are wide, their four points unfold after scaling into two nontrivial segments on distinct parallel Euclidean lines \(y=1\) and \(y=-1\). These four points are the vertices of a convex Euclidean quadrilateral. Its diagonal-pair distance sum is strictly larger than each opposite-side sum, by applying triangle inequalities through the diagonal intersection, with strictness for the sides.

On the other hand the scaled hyperbolic distances on this quartet must have the maximum of the three pairing sums attained at least twice. Indeed for hyperbolic points in the Poincaré disk,
\[
 \sinh(d_{ij}/2)=\frac{|x_i-x_j|}{\sqrt{(1-|x_i|^2)(1-|x_j|^2)}}.
\]
The Euclidean Ptolemy inequality therefore applies to the six \(\sinh(d_{ij}/2)\) entries, with all four vertex factors canceling, for each of the three choices of left-hand pairing. In this quartet all six scaled limiting distances are strictly positive (wide pairs and cross-page scaled heights). Taking logarithms divided by H, the products converge in exponential rate to half of the respective scaled pairing sums, and a sum of two products has the larger of their two rates. Thus a unique largest pairing sum is impossible. This contradiction proves the assertion without assuming a global convergence theorem for an asymptotic cone.

## 2. Retain a relative constraint on any collapsed doublet

Use the exact scaled Lorentz Gram \(G_{ij}=2e^{-h_i-h_j}\cosh d_{ij}\), rank at most three. For cross-page pairs let
\[
 \Psi((y,z),(y',z'))=\sqrt{(y+y')^2+(z-z')^2}-(y+y').
\]
Then
\[
 H^{-1}\log G_{ij}
 =\Psi((y_i,z_i),(y_j,z_j))+
  H^{-1}\log\!\big(1+e^{-2H(y_i+y_j+\Psi)}\big)
\]
converges in \(C^1\) on the bounded positive-height chart to \(\Psi\).

Take a collapsed pair p,q, so \(\ell=\|(\Delta y,\Delta z)\|>0\) but \(\ell\to0\); take any two fixed external labels r,s. In the normalized minor congruence-divide its r and s rows and columns by \(G_{pr}\) and \(G_{ps}\), respectively, and replace q by \((q-p)/\ell\) as a row-and-column basis operation. The top two-by-two block now has entries \(e^{-2H+o(H)}\) in absolute upper bound. Indeed \(G_{pp}=2e^{-2h_p}\), and the first difference between \(G_{pq}\) and \(G_{pp}\) is bounded by \(2e^{-2h_p}e^{|\Delta h|+d_{pq}}(|\Delta h|+d_{pq})\), where \(|\Delta h|+d_{pq}=O(H\ell)=o(H)\). The exact double difference is
\[
 G_{qq}+G_{pp}-2G_{pq}
   =4e^{-h_p-h_q}(\cosh\Delta h-\cosh d_{pq}).
\]
Since \(d_{pq}^2-(\Delta h)^2=H^2(\Delta z)^2\le H^2\ell^2\), its magnitude is \(e^{-2H+o(H)}\ell^2\) by the derivative of \(\cosh\sqrt w\). Therefore the divisions by \(\ell,\ell^2\) in the congruence lose no uniform exponential margin, regardless of how small the positive physical pair becomes.

The first cross row in this minor is \((1,1)\), the second is
\[
 \frac1\ell\left(G_{qr}/G_{pr}-1,\ G_{qs}/G_{ps}-1\right),
\]
whose absolute entries are \(e^{o(H)}\) by the cross log derivative bound \(O(H)\) and \(\ell\to0\). The diagonal bottom entries are exponentially small, while the opposite bottom entry \(T=G_{rs}/(G_{pr}G_{ps})\) may grow. Its limiting log rate is
\[
 H^{-1}\log T\ \longrightarrow\
 2+d^0_{rs}-d^0_{pr}-d^0_{ps},
\]
where \(d^0\) is the actual scaled limit distance. Crucially this rate is **strictly below 2**. The external r,s may themselves be on one page or different pages. In either case
\[
 d^0_{rs}\le\sqrt{4+(z_r-z_s)^2},\quad
 d^0_{pr}+d^0_{ps}\ge\sqrt{16+(z_r-z_s)^2}
\]
by the ordinary triangle inequality for the two vectors \((z_r-z_p,2)\), \((z_p-z_s,2)\). Their difference has a positive uniform lower bound on our bounded normalized longitudes. Thus the entire bottom block is bounded by \(e^{(2-\epsilon)H}\) for some fixed \(\epsilon>0\) at late stages.

In the determinant expansion, a term using k entries in the top two-by-two block must also use k entries in the bottom two-by-two block, by row/column counting. Every term with \(k\ge1\) is therefore \(e^{-\epsilon H+o(H)}\) or smaller, with the other cross factors only \(e^{o(H)}\). The determinant is zero. The remaining part is the square of the cross-block determinant. Consequently the difference of the two displayed ratios divided by \(\ell\) is exponentially small. Both unscaled ratios are \(e^{o(H)}\) and bounded below by \(e^{-o(H)}\), so the same exponential conclusion applies to their log difference divided by \(\ell\). This proves the relative comparison
\[
 \frac{|\log G_{qr}-\log G_{pr}-\log G_{qs}+\log G_{ps}|}{H\ell}\to0.
 \tag{2}
\]
In particular (2) is valid even if the within-page separation is arbitrarily tiny.

Take a subsequential limit \((\nu_y,\nu_z)\) of the unit normalized pair direction \((\Delta y,\Delta z)/\ell\). At the collapsed center \(y_i=1,z_i\), using (2) and the \(C^1\) cross formula, the values
\[
 \frac{2\nu_y+(z_i-z_r)\nu_z}{\sqrt{4+(z_i-z_r)^2}}-\nu_y
 \tag{3}
\]
are constant over all exterior labels r. Since \((2,d)/\sqrt{4+d^2}\) parametrizes a unit semicircle, a fixed nonzero linear functional takes a given value at no more than two such positions. Thus a collapsed page sees at most two distinct external limiting longitudes. If it sees exactly its own longitude \(z_i\) and a distinct \(z_*\), put \(d=z_i-z_*\ne0\). The equality of their two values in (3) forces \(\nu_y\ne0\) and
\[
 \frac{\nu_z}{\nu_y}=\frac{\sqrt{4+d^2}-2}{d}\ne0.
 \tag{4}
\]
This is the unique limiting normalized support slope \(\Delta z/\Delta y\), since every unit-direction subsequence gives the same ratio. No assumption about actual within-page slope before taking limits is needed.

## 3. The collapsed clusters cannot have the required unfolded incidence

If all four doublets collapse, at most two distinct center longitudes are possible: four different centers would violate §2 directly, and with exactly three centers a page at the repeated center sees three distinct exterior positions. There are at least two because the total limiting span is positive. One cluster therefore contains at least two pages.

If there is one wide pair (the only other possibility by §1), the other three pages collapse. Each such page sees the two distinct endpoints of the wide pair, so by §2 both other collapsed centers must belong to those two endpoint longitudes. Applying this to each collapsed page puts all three centers at those two values. At least two of them coincide.

In either case choose two collapsed pages at a common center \(z_i\), with another external site at one distinct longitude \(z_*\) and no further exterior longitude. For each of the chosen pair, the other's site supplies its own longitude among the external positions. Equation (4) yields the same nonzero limiting normalized support slope \(k\) for both pages. After unfolding one against the other (reflecting its normalized y-coordinate), the limiting supports are the nonparallel lines
\[
 z=z_i+k(y-1),\qquad z=z_i+k(-y-1).
\]
They meet at height zero; the limiting segments themselves are at heights \(1,-1\). Hence for all sufficiently late finite configurations their actual supporting lines intersect outside both small active segments, and no three points of the unfolded quartet are collinear. The four points must be in convex position: any interior endpoint would make its own supporting line hit the other active segment. This exact convex Euclidean quartet violates strict hyperbolic diagonal comparison. The scaling from the literal unfolded chart to \((z,y)\) is affine invertible at each stage and preserves these incidence and convexity statements.

This excludes every bounded \(W/H\) subsequence for an equal-tall escape. The uniform threshold form follows by combining the already proved sublinear exclusion with the \(W/H\to w_0>0\) contradiction: if it failed for every positive height-comparability threshold and large height floor, choose consecutive witnesses with heights at least n, ratios no more than \(1+1/n\), and \(W/H\le A\), then take a subsequential limit of that ratio. Neither possible limit survives.
