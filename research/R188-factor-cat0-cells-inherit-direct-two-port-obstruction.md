# Arbitrary factor-only CAT(0) cells inherit the direct two-port obstruction

This strengthens the [direct two-port product-cell obstruction](R188-exposed-direct-two-port-cell-obstruction.md) without excluding any genuinely coupled cell or an oblique endpoint/tangent relay.

Suppose a proposed physical cell is an actual metric product \(B\times_2 Q\), where \(Q\) is any CAT(0) space. At its first and last control locations the **factor** traces lie in actual common locally Euclidean factor charts, at least for the small initial and final portions of both tested tracks. The two track gates in each such end chart are distinct in their factor coordinates. Assume each track is a genuine cell geodesic, has nonzero factor velocity in its chart at either end, and that the forward factor direction of each track strictly exposes its own first-end gate over the other gate there. Likewise its backward factor direction at the last end strictly exposes its own last-end gate there. Here the factor chart at the first end need not be the chart at the second.

There cannot be two such tracks. Their factor images \(A(t),B(t)\), \(0\le t\le1\), are genuine constant-speed Q geodesics, with possibly different speeds for the two tracks, by the literal \(\ell^2\) product metric. In the actual first chart the distance
\[
 f(t)=d_Q(A(t),B(t))
\]
has right derivative \(\langle D_0,A'(0)-B'(0)\rangle/\|D_0\|\), where \(D_0=A_0-B_0\); the derivatives include their positive parameter speeds. The two first-end exposures make this strictly positive. In the actual last chart the same Euclidean derivative computation with \(D_1=A_1-B_1\) and the **forward** terminal velocities makes the left derivative at 1 strictly negative, since it is the two backward velocities which expose the gates. But synchronous distance between two actual geodesics in a CAT(0) space is convex, so \(f'_+(0)\le f'_-(1)\). This is a contradiction. Charts at the two ends need not be compared by any common affine registration.

If all four exposure inequalities are only weak, and at least one is strict, the same contradiction follows. If all four are weak and realizable, both endpoint derivatives must be zero and the factor-distance function is constant, by convexity. This weak version does not require equal affine velocity vectors in different end charts.

In particular, inserting an arbitrary number of genuine **factor-only** convex seams, with different active factor reflectors for the two tracks, cannot bypass the obstruction when their whole cell factors as \(B\times Q\) and these remain true geodesics. One would need to remove a direct endpoint requirement, use a genuine coupled base-factor cell where factor traces do not follow such Q geodesics, or give some other mechanism. This is geometry only; it neither rejects local mixed normals nor claims any general spectral no-go.
