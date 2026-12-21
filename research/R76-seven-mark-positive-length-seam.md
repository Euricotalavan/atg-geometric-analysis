# R76: The distinct-axis seven marks need more than point gluing

At radii \(1,2\), retain \(O,X_\pm,Y_\pm,\widehat X_+,\widehat Y_+\) in the hyperbolic cross: all four inner marks, and one positive outer mark on each axis. There is a concrete two-piece CAT(0) realization obtained by gluing along a segment of length \(3\). Each piece is genuinely priced in the field regime of [R68](R68-three-page-spectral-realization.md), and their full physical prices agree on the seam. We do **not** establish a common spectral extension of these prices. In contrast, the seven-mark metric cannot occur in a finite tree of point-glued convex Hilbert or finite-page Euclidean-book blocks.

Write \(L=H(1,1)\), \(J=H(1,2)\), \(H_*=H(2,2)\) for the three hyperbolic cross lengths, and \(c=L^2/2-1\).

## An exact positive-length seam for the metric

Take piece A from [R75](R75-offspine-six-mark-realization.md), retaining its parameters \(k,t,y\). Its segment
\[
 I=[X_-,\widehat X_+]
\]
is a geodesic line segment with coordinates \([-1,2]\), centered at \(O\). Construct piece B from a Euclidean plane with this axis as its horizontal axis near \(O\). Its new \(Y_-\) ray has direction \((-k,\sqrt{1-k^2})\), uses that direction up to radius \(t\), and then reaches radius \(1\) by a separate point tail. Keep the positive \(X\)-axis in the core up to radius \(y\), then attach its tail to reach radius \(2\). Keep the negative \(X\)-axis in the core up to radius \(z\), followed by a tail to reach radius \(1\), where \(z\in(0,1)\) is chosen below.

The two equations for \(t,y\) in R75 give
\[
 d_B(X_+,Y_-)=1-t+\sqrt{1+t^2+2kt}=L,\qquad
 d_B(\widehat X_+,Y_-)=3-t-y+\sqrt{t^2+y^2+2kty}=J.
\]
Choose \(z\) so \(2-t-z+\sqrt{t^2+z^2-2ktz}=L\). The expression strictly decreases for \(0\le z\le1\), because the derivative of the square root is strictly less than 1. At 0 it is 2; at 1 it is smaller than \(L\) by comparison with the first displayed \(t\) equation, since \(k>0\). Thus there is a unique \(z\in(0,1)\). All distances in piece B are those of a Euclidean region with independent point tails, so it has genuine compatible prices by [Grenfell's single-point theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21).

The two copies of \(I\) agree on **all physical prices**, not just their wires. The full endpoint price system is uniquely determined by matrix rank times the fixed length, and the segment hull inherits uniquely determined prices ([Zhou, Theorem 3.15(2)](https://arxiv.org/pdf/2611.38525v3#page=55)). This is not equality of arbitrary separately normalized six-site character values.

Glue the CAT(0) pieces along \(I\), a closed convex subspace ([Bridson–Haefliger, II.11.1](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf)). The distance across the seam from \(P=Y_+\) or \(\widehat Y_+\) to \(Y_-\) is the minimum on \(s\in[-1,2]\) of
\[
 d_A(P,X_s)+d_B(X_s,Y_-).
\]
Its two summands are convex in \(s\). At \(s=0\) the derivative of the first is \(-k\) for either \(P\), since both travel from \(O\) in the same initial direction (or expand the R75 formula \(\sqrt{r^2+s^2-2krs}\) at its gate, adding its constant tail if present). The derivative of the second is \(+k\) by the Euclidean placement and its constant tail. The sum is minimized at \(O\). The two cross-piece lengths are therefore \(2\) and \(3\), exactly as required on the \(Y\)-axis. Distances within each piece are unchanged. This provides all 21 distances and identifies a concrete, compatible-price seam for further work. Reshetnyak gluing establishes the metric, not a theorem merging the complete tensor prices.

### A shorter seam, and one remaining mixed inequality

The same seven-mark metric needs only the segment \([-z,y]\subset I\). Take for B the Euclidean triangle with this base and apex \(t(-k,\sqrt{1-k^2})\), together with the tail of length \(1-t\) to \(Y_-\). Keep the \(X\)-end extensions on the A side only. For an \(X\)-mark outside the seam, the cross-piece minimum reduces to its nearest endpoint on \([-z,y]\), because the distance from \(Y_-\) along the seam is 1-Lipschitz. The resulting endpoint distances are exactly the same \(L,J\) as before. For \(Y_+\) and \(\widehat Y_+\) the derivative proof is unchanged because the seam still contains \(O\) in its interior. This version uses a single tail on the added piece.

At the spectral level, return to the **length-3 seam model**, where both outer ends of the seam are already priced in piece B. It would suffice to find a single compatible extension of those two full price systems with the **one** additional lower wire bound \(d(Y_-,\widehat Y_+)\ge3\) in physical units. The common \(O\) gives the matching upper bound 3; then \(d(Y_+, \widehat Y_+)=1\) forces \(d(Y_-,Y_+)\ge2\), again with equality by routing through \(O\). An abstract joint extension without the lower bound would not suffice, since it could introduce a shorter connection between the two pieces. We have no proof of this bound at a common spectral point. In the shorter-seam formulation, distances from the new tail to the two old axial marks outside the seam would also need lower bounds unless intrinsic metric gluing is proved.

## Why even arbitrary-page blocks do not work with single-point gluing

Suppose the seven marks lie in a finite tree of convex Hilbert or finite-page book blocks joined only at points. All four signed rays start in one block \(C\): rays starting in distinct blocks through \(O\) have distance equal to the sum of their radii, whereas the graph of mixed-axis pairs is connected and \(L<2\). Distinct signed rays cannot share a positive initial segment: for mixed axes, combining a shared initial direction with the opposite ray of one of them would produce a cross-axis geodesic through \(O\) of length 2. Opposite rays on one axis already form a straight segment through \(O\). Therefore distinct exit locations on the rays lead to distinct outside branches, and lengths beyond an exit add as terminal tails when compared with any other ray. For an uncut ray call the marked radius its cap. Each positive ray must remain in \(C\) through radius \(1\) and for some distance after it. If its gate were at radius \(\le1\), the distance from the other-axis inner mark would grow by exactly 1 on extending from radius 1 to 2, whereas \(J<L+1\). Hence the two positive caps are in \((1,2]\) and the negative caps in \((0,1]\).

### Homogeneous positive kernel

If \(C\) is Hilbert, \(O\) is on a book spine, or both positive core rays lie in an unfolded pair of pages, their core mixed distances are \(\sqrt{s^2+t^2+2cst}\). The fixed \(L\) determines \(c\). Each positive outer-to-other-positive-inner distance \(J\) then gives the same unique cap \(v\), since \(2-v+\sqrt{1+v^2+2cv}\) strictly decreases. As in R74, this cap forced by \(J\) gives outer–outer distance \(4-(2-L)v>H_*\). The rational certificate in [R74's integer check](../experiments/check-r74-capped-book.mjs) verifies the strict comparison at radii 1,2.

### Off-spine positive rays entering distinct pages

The only remaining case has \(O\) at height \(h>0\) in page 0, and both positive core rays cross the spine into distinct other pages. Denote their inward tree speeds by \(U,V>0\), signed spine speeds by \(p,q\), and put \(k=pq+UV\). The negative rays move outward in page 0. The opposite-sign mixed core square is \(s^2+t^2+2kst\); the negative-negative square is \(s^2+t^2-2kst\). The positive-positive square is
\[
 s^2+t^2-2kst+4(Us-h)_+(Vt-h)_+ .
\]
These identities follow by unfolding pairs on one or two pages, with the tree heights added rather than subtracted only when both positive endpoints have entered their distinct secondary pages.

Both negative caps must equal the same \(t\): each gives opposite-sign inner distance \(L=1-t+\sqrt{1+t^2+2kt}\), strictly decreasing unless \(k=1\), which would give 2. The negative-negative distance is \(L=2-2t+t\sqrt{2-2k}\). The case \(k=-1\) would again give 2. Combining the equations yields
\[
 L^2=\frac{2(1+k)^2}{1-k},\qquad t=\frac{1-(L-1)^2}{2(L-1-k)} .
\]
In particular \(k>0\) since \(L^2>2\); the positive-positive inner distance \(L\) therefore requires that **both** positive rays have already crossed the spine by radius \(1\). Thus \(U,V>h\).

Both positive outer caps must equal \(u>1\), by the equal outer-positive-to-negative-inner lengths \(J\) and strict monotonicity of the cap cost. Put \(e=J-3+t\). Then
\[
 u=\frac{t^2-e^2}{2(e-kt)} .
\]
The two positive outer-to-other-positive-inner distances also equal \(J\); their tails \(2-u\) are equal. Subtracting the corresponding squared core lengths gives, up to sign, \(4h(u-1)(U-V)\). Consequently \(U=V\); because \(k\ne1\), the horizontal speeds must have opposite signs. The positive-inner cross length then fixes
\[
 U=V=\sqrt{(1+k)/2},\qquad h=U-\sqrt{(c+k)/2}.
\]
The forced positive outer–inner distance is
\[
 J_{\rm forced}=2-u+\sqrt{u^2+1-2ku+4(uU-h)(U-h)} .
\]
The [independent interval check](../experiments/check-r76-offspine-seven.mjs), using outward BigInt cosh bounds, gives \(0.04549<k<0.04550\) from the monotone equation for \(L^2\); propagating those brackets gives \(J_{\rm forced}>2.4873\), whereas \(J<2.4445\). This excludes the last case.

Thus the two-piece metric seam is formally outside the tested point-gluing class. Whether its compatible prices can genuinely be merged in a spectral realization, or the seven marks can be obtained by another priced construction, remains open.
