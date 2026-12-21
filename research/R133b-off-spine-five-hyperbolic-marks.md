# R133 supplement: Five non-Euclidean hyperbolic marks in a three-page book

There is a five-mark subset of the curvature \(-1\) hyperbolic plane that embeds isometrically in the genuine three-page Euclidean book, without point tails or auxiliary folds. Its hyperbolic origin is in a page interior, unlike [the spine-origin construction in R133](R133-five-hyperbolic-marks-in-priced-book.md). It is not isometric to a subset of any real Hilbert space. This is a standalone finite positive configuration, not a fifth mark appended to the frozen symmetric four-mark benchmark or a tenth mark appended to the nine-cross project.

Let \(O\) denote the hyperbolic origin. The two short marks \(Q_\pm\) have radius \(a=3/10\) and signed bearings \(\pm\alpha\) from the vertical, with \(\cos\alpha=9/10\). The two longer marks \(P_\pm\) have radius \(b=2\) and signed bearings \(\pm\beta\). The value of \(c=\cos\beta\) will be chosen below. In formulas,
\[
 \mathcal H(r,s,c)
 = \operatorname{arcosh}(\cosh r\cosh s-c\sinh r\sinh s).
\]
Write
\[
 u=\tfrac12 d(Q_+,Q_-),\quad
 w=\tfrac12 d(P_+,P_-),\quad
 L=d(Q_+,P_+),\quad M=d(Q_+,P_-)
\]
for the respective hyperbolic lengths. Their angular cosines are \(2\cos^2\alpha-1,\ 2c^2-1,\ \cos\alpha\,c+\sin\alpha\sqrt{1-c^2},\ \cos\alpha\,c-\sin\alpha\sqrt{1-c^2}\).

The book consists of three upper Euclidean half-planes with one common horizontal spine. Use the placements
\[
 \text{page A: }O=(0,h),\quad Q_\pm=(\pm u,q),\qquad
 \text{page B: }P_+=(v,p),\qquad \text{page C: }P_-=(-v,p).
\]
Across different pages the squared distance is horizontal difference squared plus the squared **sum** of the nonnegative heights, by unfolding the two half-planes. On a single page use ordinary Euclidean distances.

Define
\[
 v=\frac{M^2-L^2}{4u},\qquad
 p=\sqrt{w^2-v^2},\qquad
 q=\sqrt{L^2-(u-v)^2}-p,\qquad
 h=\sqrt{b^2-v^2}-p.
\]
These identities give \(d(Q_+,Q_-)=2u\), \(d(P_+,P_-)=2w\), both \(OP_\pm=b\), both same-sign cross lengths \(L\), and both opposite-sign cross lengths \(M\). Thus eight wires already follow from these algebraic formulas. The two remaining wires, from \(O\) to \(Q_\pm\), both require the single equation
\[
 E(c)=u^2+(q-h)^2-a^2=0.
\]
On the whole interval \(c\in[-.885,-.88]\), outward Q54 arithmetic verifies all radicals and strict placement inequalities: \(u>.1323,\ v>.802,\ h>.778,\ q>1.048,\ p>.988,\ w-v>.458\). At the endpoints it gives
\[
 E(-.885)> .00004651,\qquad E(-.88)<-.00005739.
\]
Continuity and the intermediate value theorem supply an exact root. The formulas above establish the exact wires at that root; the interval replay establishes the strict signs, not equality from numerical residuals. See [the directed interval checker](../experiments/atg-r133-five-real-three-page-hyperbolic-q54.mjs).

For the non-Hilbert claim, the three marks \(O,Q_+,Q_-\) now form a noncollinear Euclidean triangle; indeed \(u>0\) and \(|q-h|=\sqrt{a^2-u^2}>0\). Their three distances to either \(P\) determine its orthogonal projection to the anchor plane by subtracting squared distances. The resulting projections are \((v,-p)\), \((-v,-p)\), respectively (as seen by the actual separate unfoldings). These points already realize all their distances to the anchors, so in any Hilbert realization the orthogonal components vanish. But the two projected points would be \(2v\) apart, and the actual distance is \(2w>2v\). Contradiction.

By restricting the [genuine three-page price system](R132-compatible-three-page-price-tangent.md) to these marks, all five labels are consequently priced together over the same admissible field. This uses that genuine book construction, not a general theorem saying that arbitrary CAT(0) metrics are spectrally realizable.
