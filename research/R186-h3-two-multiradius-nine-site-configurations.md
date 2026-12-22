# Two genuinely jointly priced H³ nine-site configurations with more than one radius

In curvature −1 H³ fix three perpendicular geodesic axes X,Y,Z through O. Begin with their six signed unit marks and O. Write
\[
 h(r,s)=\operatorname{arcosh}(\cosh r\cosh s),\quad L=h(1,1),\quad
 c=(L^2-2)/2,\quad a=\sqrt{1-c},\quad b=\sqrt c,\quad
 g(r,s)=\sqrt{r^2+s^2+2c rs}.
\]
Use the genuinely priced product \(P=\mathbb R^3\times_2 T_6^\infty\) from the same-fibre relative book theorem (take six full line-product copies of a Euclidean source, attach along its \(\mathbb R^3\) factor fibre, and retain one tree half-ray in each). One mark at radius r on sign ± of axis \(i\) is represented provisionally by \((\pm a r e_i,\text{depth }br)\) on the corresponding distinct base ray. This gives exact axes, and the homogeneous comparison \(g\) for different axes. At unit radius all signed core cross distances are exactly L. All subsequent spectral selections retain this one actual old source price, not only its seven wires.

## A. One additional arbitrary radius R>1 on both signs of one axis

For fixed s>0 the normalized hyperbolic excess \(k(r,s)=(h(r,s)^2-r^2-s^2)/(2rs)\) strictly increases with r. Indeed put \(A=\tanh r,\ B=\tanh h(r,s)\). Then \(h'=A/B<1\) and \(h''=(B^2-A^2)/B^3\). Differentiating \(D=(h^2-r^2-s^2)/2\) twice gives
\[
 D''=(B^2-A^2)(h-B)/B^3>0.
\]
Use \(D(0,s)=0\) to get strict increase of \(D/r\). In particular \(g(R,1)<h(R,1)\), while \(R-1+L>h(R,1)\) by \(h_r<1\). The continuous function \(t\mapsto R-t+g(t,1)\) is strictly decreasing on [1,R] since \(g_t<1\), so a unique \(t\in(1,R)\) gives
\[
 R-t+g(t,1)=h(R,1).
\]
At the two provisional points of radius t on ±X, glue separate segments of length \(R-t\) by the full-price point-gluing theorem [Grenfell Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21). Let their endpoints be the new ±X_R. The real old axial paths already run through X±1 before t, so the new tips give both axial radii and the exact opposite distance 2R (across O). Each Y±1 and Z±1 is reached at path length \(R-t+g(t,1)=h(R,1)\). All pure old distances survive. This is one exact 36-distance configuration for every R>1. It does not give two new distinct radii on the same sign by attaching separate tails: those would be different rays, contrary to the required radial equality.

## B. Two *positive* outer radius-2 marks on different axes simultaneously

This is a true extension of the two-axis R81 cap to retain a third orthogonal axis, not a claim of all three outer signs or a grid. Put \(J=h(2,1),H=h(2,2)\). Let \(t\in(1,2)\) solve \(2-t+g(t,1)=J\) as above. Let A,B be the genuine old provisional sites X+t,Y+t. Their distance is \(tL\). The old product of its entire \(\mathbb R^3\) factor and the base tree line joining the X+ and Y+ rays is a true full Euclidean 4-flat \(E\) with its actual full inherited price. It contains the segment AB and, importantly, the short initial pieces of **all** the old test geodesics used below, including those aimed at the third axis. Thus no old nonflat target is folded into a purely Euclidean coordinate that it does not actually occupy.

In a Euclidean plane within E crossing AB, use the trapezoid whose base is AB and whose endpoint legs A→U′ and B→V′ have length \(\lambda=2-t\), symmetric through the base midpoint, making angle \(\arccos q\) to their respective *outward* base extensions, where \(q=(H-tL)/(2\lambda)\). Its other side has length H. We use it as a fresh Euclidean cap registered into E. The exact [public R81 interval certificate](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/experiments/check-r81-trapezoid.mjs) uses \(c=(L^2-2)/2\) and the identical t equation. It gives \(0<q<1\) and
\[
 q > \max\left\{ \frac L2,\frac{L(t+1)}{2g(t,1)} \right\}.
\]
Specifically \(q\in(.99569,.99570)\), the second cosine in \((.99218,.99219)\), and the first in \((.75668,.75669)\). The primary new fact here is geometric transfer to the third-axis tests, not a fresh numerical optimization.

To check it, use base-line coordinate \(+bt\) at A and \(−bt\) at B. Write the inward seam direction at A as
\[
 \frac{ae_2-ae_1-2b e_{\mathrm{base}}}{L}.
\]
The old O and same-axis inner/antipodal germs at A are inward axial and give cosine \(L/2\). Toward Y+1 the old tangent is the normalized vector
\[
 ae_2-at e_1-b(t+1)e_{\mathrm{base}},
\]
with norm \(g(t,1)\) and hence inward cosine \(L(t+1)/(2g(t,1))\). For Y−1 replace \(ae_2\) by \(−ae_2\); its score decreases by \(2a^2/[L g(t,1)]\). For Z±1 replace \(ae_2\) by \(\pm ae_3\); its score decreases by \(a^2/[L g(t,1)]\). In the latter cases the written initial base velocity is correct even though the distant target is on a different base ray: the true product geodesic initially travels inward on X+ base ray before reaching the branch center, so its short initial subsegment remains in E with the stated constant base speed. At B the identical computation interchanges X,Y. This checks every old mark needed for both new legs.

Here is the relative transfer explicitly. At each base endpoint use genuine equal-small-length probes along its old target directions in E and along its new cap leg in the registered cap. For a contact moving inward along AB the derivative of the sum of the two Euclidean probe-to-contact lengths at that endpoint is \(q-\cos\theta>0\), since the cap's inward seam component is \(-q\). The convex objective is minimized at the endpoint, giving exact probe distance equal to the sum of their lengths in the Euclidean detour through AB. Apply the dimension-four Euclidean relative attachment selector (R181) to ALL these guard wires at once, with the actual old E as the common folded flat and the old product host P kept as spectator outside E; the cap pure prices are the registered copy and every old price survives. The full new page may be attached along AB, then restricted to the needed cap. Each selected short probe pair therefore gives opposite actual germs; each cap leg locally concatenates with the corresponding genuine old path through its endpoint, and CAT(0) local-to-global gives the desired actual long distance.

Thus U′ and V′ are X+2 and Y+2, continuing the old axial rays. Their distances to all old transverse unit marks, including both Z signs, are \(2-t+g(t,1)=J\). Their own-axis old distances follow from axial continuation. Their mutual distance is the pure cap width H. Together with the original seven marks all 36 wires are exact under the one retained relative price. This configuration and part A are existence statements over the admitted finite fields, hence all-field metric existence by R181 transfer. Neither includes outer Z radii or both signs on the two extended axes. A single triangle controller through all three positive old gates is not provided: in this product-tree core the three gates do not form an actual convex Euclidean triangle, despite their equal mutual lengths.
