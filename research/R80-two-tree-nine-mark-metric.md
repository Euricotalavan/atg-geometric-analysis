# R80: A small CAT(0) model for all nine hyperbolic marks

At radii \(1,2\), the full nine-point hyperbolic cross has an exact CAT(0) model in a product of **two finite real trees and a Euclidean plane**, with four short point tails. The product makes all 36 distances exact. It does not provide a spectral price on that product. Separately, the actual R79 seven-site *price character* cannot extend to either of the two omitted marks, even if the auxiliary site labels are forgotten.

Write \(L=H(1,1)\), \(J=H(1,2)\), and \(H=H(2,2)\) for the three mixed hyperbolic distances, where \(H(r,s)=\operatorname{arcosh}(\cosh r\cosh s)\) (an unsubscripted \(H\) in the formulas means \(H(2,2)\)).

## Why the R79 price character itself must change

Let \(N\) be one negative inner point in [R79](R79-seven-mixed-marks-one-spectrum.md), \(G\) its tail gate at radius \(t<1\), and \(P\) the positive inner point of the other axis. In the canonical convex hull of the seven main sites, \(G\) is the point at distance \(t\) on \([O,N]\), and \(d(P,G)=L-1+t\). The full physical price data on the seven sites determine this hull up to an isometry fixing those sites ([Zhou, Theorem 3.15(2)](https://arxiv.org/pdf/2611.38525v3#page=55)). Thus simply omitting \(G\) from the finite list of prescribed labels does not free its distances if all seven prices are kept. An exact negative outer would place \(O,G,N,N_2\) in order on the same geodesic. Distance to \(P\) is convex along it, and already grows at slope 1 from \(t\) to 1, so its slope from 1 to 2 is at least 1. By the triangle inequality it is exactly 1. This gives \(L+1\), not \(J\). The conclusion fixes the **whole price character**; it does not fix only the 21 original wire distances.

## A different exact metric model

Choose \(1<u<2\) and \(0<\alpha<1\). The four signed rays in the core are labeled \(X_+,X_-,Y_+,Y_-\), each of length \(u\). Construct two rooted real trees. In each tree there are two disjoint trunks from the root, each of length \(A\alpha\). At the end of each trunk split into two twigs of length \(A(u-\alpha)\). The matching of rays sharing a trunk is \(X_+,Y_+\) and \(X_-,Y_-\) in the first tree, and \(X_+,Y_-\) and \(X_-,Y_+\) in the second. In the Euclidean factor send \(X_\pm\) and \(Y_\pm\) along two perpendicular axes of speed \(\sqrt{1-2A^2}\) and their indicated signs. Each ray moves at speed \(A\) in each tree. The product uses the squared sum of the three factor distances.

The center is the common start, and the four inner points are at time 1. For the opposite rays of the same axis, both tree projections run on disjoint root trunks and their Euclidean projections are opposite. Their product distance is \(s+t\); along a single ray it is \(|s-t|\). For different axes, exactly one of the two factors shares a trunk. The factor distances there and in the other tree are \(A(s+t-2\min(s,t,\alpha))\) and \(A(s+t)\), respectively. The Euclidean term for mixed axes is \((1-2A^2)(s^2+t^2)\) in squared distance. Summing and separating the cases before and after the split yields the same formula for all four sign combinations:
\[
 D(s,t)^2=s^2+t^2+4A^2(s-\alpha)_+(t-\alpha)_+.
\]
This product of trees and a plane is CAT(0). Attach an independent segment of length \(2-u\) at each cap and use its free end as the corresponding outer mark. Point attachment preserves the old metric and is CAT(0) by convex gluing.

## Choosing the parameters without a numerical fit

Put \(k=(L^2-2)/2\), \(E=J-2\), \(K=4-H\) and
\[
 b(u)=E+\frac{E^2-1}{2u},
 \qquad c(u)=1-\frac{2K}{u}+\frac{K^2}{2u^2}.
\]
After subtracting the necessary tails, mixed distances at radii \(1,1\), \(1,u\), \(u,u\) must be \(L,u+E,2u-K\). Their normalized squared cross terms are \(k,b(u),c(u)\). In the product formula these terms are a rank-one **two-by-two numerical table**, since each is \(2A^2(1-\alpha/s)(1-\alpha/t)\). Hence it suffices to choose a zero of \(k c(u)-b(u)^2\) and set
\[
 \alpha=\frac{b(u)-k}{b(u)-k/u},\qquad
 A^2=\frac{k}{2(1-\alpha)^2}.
\]
This gives the first two entries directly. The determinant equation and \(k>0\) give the third. All desired core lengths are positive, so equality of squares yields equality of distances.

The [exact interval certificate](../experiments/check-r80-two-tree-caps.mjs), runnable with `node experiments/check-r80-two-tree-caps.mjs`, uses
\[
 \begin{aligned}
 1.513374006596&<L<1.513374006597,\\
 2.444428949861&<J<2.444428949862,\\
 3.341902448189&<H<3.341902448190.
 \end{aligned}
\]
Cosh comparison certifies these rational endpoints, using the positive Taylor series through degree 32 and an upper bound on the remaining series by the first omitted term times \(1/(1-x^2/(35\cdot36))\). Interval substitution places \(k c-b^2\) strictly positive at \(u=1.74\) (between \(0.0000120182560\) and \(0.0000120182573\)) and strictly negative at \(u=1.75\) (between \(-0.0000441489776\) and \(-0.0000441489763\)). On the whole interval \([1.74,1.75]\), the formulas give \(0.5194959<\alpha<0.5367483\) and \(0.3143361<A^2<0.3381850\); the denominator defining \(\alpha\) stays positive. Thus the intermediate value theorem gives valid parameters. Approximate values are \(u=1.7421724,\ \alpha=0.5272658,\ A^2=0.3247538\); these are illustrations, not the proof.

In fact there are two distinct valid caps in this family. With \(p=(1-E^2)/2\) the determinant is the quadratic
\[
 (k-E^2)+(-2kK+2Ep)/u+(kK^2/2-p^2)/u^2.
\]
The same interval script gives opposite signs also at \(1.42\) and \(1.425\), with \(0.27<\alpha<0.30\) and \(0.13<A^2<0.16\) throughout that second interval. Since the polynomial is at most quadratic in \(1/u\), these two certified intervals already account for both real roots.

There are 20 same-axis pairs (including the center) and 16 mixed-axis pairs, the latter falling into the \(1,1\), \(1,2\), \(2,1\), \(2,2\) cases just checked. All 36 therefore match. This gives a different small metric model from the Euclidean-triangle disk in [R69](R69-polyhedral-hyperbolic-cross.md).

## One tree factor does not suffice, even for eight marks

Consider a finite tree of point-glued complete convex blocks, each a subset of a product of a Hilbert space and **one** real tree. A Hilbert block is allowed as a product with a one-point tree. Retain \(O\), every inner mark, and any three outer marks. By symmetry suppose the outer marks lie on \(X_+,X_-,Y_+\).

All initial ray portions must lie in the same block: every mixed inner distance is \(L<2\), so none of the four edges of the mixed-sign \(K_{2,2}\) can cross between distinct initial blocks through \(O\). The four rays have distinct positive initial portions. Indeed sharing a positive subsegment with a perpendicular ray would make the angle to its opposite exactly \(\pi\), giving a mixed distance 2. Thus rays exiting the core have distinct gates and their outside lengths add independently to distances crossing between them. Each of the three rays with an outer mark stays in the core strictly past radius 1. Exiting at or before 1 would make the outer-to-perpendicular-inner distance exactly \(L+1\), whereas the table requires \(J<L+1\). A ray not exiting may be assigned a cap at the outer mark itself.

In the sole tree factor the projections of the two \(X\) halves run on opposite branches of a tree geodesic, or both are constant. So the positive \(Y\) projection shares no positive tree segment with at least one \(X\) half (including the constant-speed-zero cases). For that pair the tree distance is the sum of the two projected radii, and the Hilbert projections have fixed velocities. Consequently the product mixed kernel is homogeneous of the form \(\sqrt{s^2+t^2+2kst}\), with \(k=(L^2-2)/2\) determined at the inner pair. Each of its two outer–inner comparisons independently fixes the cap \(v\) by
\[
 J=2-v+\sqrt{1+v^2+2kv}.
\]
The right-hand side strictly decreases for \(1\le v\le2\), so both caps must equal \(v=(1-E^2)/(2(E-k))\). The forced outer–outer distance is then \(4-(2-L)v\), strictly larger than \(H\) by the interval script. Hence no such capped one-tree class realizes even these eight marks. The restriction to complete convex blocks joined only at points matters; this is neither a general CAT(0) obstruction nor a spectral obstruction.

## What still needs a price theorem

Price compatibility is only needed on the **finite core cap and inner points** (with the center); priced point attachments would then add the four tails. Each tree on its own and the Euclidean plane on its own do not imply a spectral price on their \(\ell_2\) product. In particular, summing two independent physical prices does not produce the squared-sum metric. No such price theorem for this fixed core is supplied here, and no full Lean validation is claimed.
