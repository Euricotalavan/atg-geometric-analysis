# R81b: Nine marks from a planar positive quadrant

This is a shorter proof of [R81](R81-nine-mark-spectral-cross.md). It starts with five points, so it does not need the priced three- or four-page books or multi-label selection in an arbitrary nonplanar host. With the same cited geometric inputs, it works over **every finite field**, including prime powers.

Let \(L,J,H,c,t,\lambda,q\) be as in R81. In one priced Euclidean plane choose unit vectors \(x,y\) with \(x\cdot y=-c\). Mark \(O=0,\ X_1=x,\ Y_1=y,\ A=tx,\ B=ty\). The base \(AB\) has length \(tL\). On the second Euclidean page use the trapezoid of R81: its outward legs have length \(\lambda\) and angle \(\arccos q\) with the extensions of \(AB\); its far corners \(U,V\) satisfy \(|U-V|=H\). Use the same geometric Euclidean functional on both pages, with the cap folded back if necessary. Euclidean prices exist over every field ([Zhou, Theorem 3.15(3)](https://arxiv.org/pdf/2611.38525v3#page=55)); if the chosen Euclidean realization is not position-homogeneous, the tangent-minorant construction in R79 gives a homogeneous Euclidean functional. In this argument there is no need to retain a prescribed older nonplanar price.

## Price the positive quadrant

Apply [Chessa v4, Theorem 23 and Corollary 28](https://hexagonmath.org/pdf/2612.02196v4#page=26) with the two base endpoints as controller. Both page prices survive, and each mixed distance is the Euclidean detour through the segment \(AB\), all in the same physical price. In particular, for \(P\in\{O,X_1,Y_1\}\), the detour to \(U\) is minimized at \(A\). To see this, move the seam coordinate inward from \(A\). The derivative of the detour cost is \(q-\cos\theta\), where \(\theta\) is the angle between \(AP\) and the inward base direction. For \(P=O,X_1\), this cosine is \(L/2\); for \(P=Y_1\) it is \(L(t+1)/(2(t+J-2))\). Both are strictly below \(q\) by the exact [R81 angle check](../experiments/check-r81-trapezoid.mjs). Since the detour cost is convex along the base, \(A\) is the minimizer. By interchanging the axes, the detour to \(V\) is minimized at \(B\).

Thus the mixed distances from \(O,X_1,Y_1\) to \(U\) are \(2,1,J\), and to \(V\) are \(2,J,1\). The two corners are at distance \(H\) within their page, while \(d(X_1,Y_1)=L\) within the old plane. In particular \(O,A,U\) and \(O,B,V\) are actual geodesics. We now have the five prescribed positive-quadrant marks, with \(U=X_{+2}\), \(V=Y_{+2}\).

## Copy just two outer endpoints, one at a time

Use the following one-site consequence of [Chessa, Hidden permutations and free copies, Theorem 1, Proposition 7 and Lemma 11](https://hexagonmath.org/pdf/2612.04680v1#page=13). For an existing site \(P\) and a controlled segment \(I\), one can extend the *whole* old finite price system by \(P'\) so that the full prices on \(I\)'s endpoint labels and \(P'\) agree with those on the endpoints and \(P\), and \(d(P,P')=2d(P,I)\). Interior shared labels are free over the endpoints. By [Zhou, Theorem 3.15(2)](https://arxiv.org/pdf/2611.38525v3#page=55), equality of those page prices identifies the priced closed geodesic hulls, including every intermediate point on the relevant marked geodesics.

1. Use \(P=U\), \(I=[O,V]\). The angle from \(OU\) to \(OV\) is the original \(\arccos(-c)>\pi/2\), since both paths have their initial segments on the old plane. CAT(0) comparison gives \(d(U,Y_r)^2\ge4+r^2+4cr>4\) for every \(Y_r\ne O\) on \(I\). Thus \(d(U,I)=2\). The copy \(U'\) has \(d(U,U')=4\) and \(d(O,U')=2\), so \(O\) is the midpoint of the full \(X\) diameter. The inner point \(X_{-1}\) at radius 1 along the copied ray has all the appropriate distances to \(O,V,Y_1\), by equality of the priced hulls. This yields seven exact marks: both signed \(X\) rays and the positive \(Y\) ray.
2. Use \(P=V\), \(I=[U',U]\). The preceding hull isometry fixes \(V\) and \(O\) and exchanges the two \(X\) half-segments. Therefore \(d(V,X_r)\) is even in the signed arclength \(r\) on \(I\). This distance is convex along \(I\), so it is minimized at \(O\), at distance 2. The copy \(V'\) has \(d(V,V')=4\) with midpoint \(O\); on its half-ray take \(Y_{-1}\) at radius 1. The copied hull preserves all the distances from the \(Y\) ray to the entire \(X\) diameter, including its two inner marks.

The final point has the 20 axial distances and all 16 mixed distances \(L,J,H\), so all 36 match. Both copies preserved the old full prices in the corresponding step; this is not a collection of pairwise prices. The radii are \(1,2\); the proof does not price \(\mathbb H^2\), and its spectral parts use the cited preprint results, not a full Lean formalization.

## One explicit normalization

In the first selection the physical width is the old triangle semiperimeter plus the cap semiperimeter minus the base length:
\[
 (t+tL/2)+(tL+H+2\lambda)/2-tL=2+H/2.
\]
Removing the two base gates or adjoining axial fractions does not change the full width: those sites are in the geodesic convex hull of retained sites. In the first one-site copy, the page consisting of the shared \(Y\) segment and \(U\) has that same width (the two inner marks are axial fractions). With the seam width 2, the selected full width is \(2(2+H/2)-2=2+H\). The shared \(X\) diameter at the second copy has width 4, and the page consisting of that diameter with \(V\) has width \(2+H\). Thus the final width is \(2(2+H)-4=2H\). In normalized terms the distance of a binary wire is \(2H\log_2\phi(E_2)\), with one \(\phi\) for all 36 wires.
