# All common-foot normal rows do not force compact-side detours

**Metric countercontrol.** For any \(\ell>0\), there is a proper CAT(0) space \(Z\) containing two genuine complete convex Euclidean planes \(P_1,P_2\) whose exact intersection is a straight compact segment \(I=[o,o']\) of length \(\ell\). Every mixed pair with the same Euclidean nearest point on \(I\) has its exact detour through that point in \(Z\), including all endpoint polar-cone directions, arbitrary lengths, and all interior perpendiculars. Nevertheless one strict endpoint minimizing pair is shorter than its intrinsic gluing distance through \(I\). This is not a spectral counterexample: it disproves a metric inference from precisely these normal tests and pure rows, even if all such rows were selected simultaneously.

## 1. Actual gluing and its full CAT(0) link audit

Start with the two planes identified just on \(I\), with their common inward unit direction \(w\) at \(o\). Choose a ray \(a\) in \(P_1\) making smaller angle \(\alpha=\pi/3\) to \(w\), and a ray \(b\) in \(P_2\) making smaller angle \(\beta=5\pi/6\) to \(w\). Choose either side in each distinct page. Let \(a_2,b_2\) be the marked length-two points on the two rays. Add one closed flat Euclidean triangle, with apex \(o\), two length-two sides, and included angle \(\gamma=5\pi/6\); identify those two sides by arclength with \([o,a_2]\) and \([o,b_2]\). The unused base is free boundary. Use the intrinsic piecewise Euclidean length metric, with no other identifications.

At \(o\) the link consists of two length-\(2\pi\) circles identified at \(w\), and the new interval edge of length \(\gamma\) between their marked \(a,b\) points. A simple cycle without the new edge is one of the original circles. A simple cycle using that edge completes it by a path from \(a\) to \(b\) through \(w\), of length at least \(\alpha+\beta\). Thus its length is at least \(\alpha+\beta+\gamma=2\pi\). Other local links:
* In the interior of \(I\), two circles identify only at the two antipodal line directions, so each simple cycle has length at least \(2\pi\).
* At \(o'\), the two circles identify at only the one direction back into \(I\).
* In the open interior of either attached triangle side, one circle has a length-\(\pi\) interval appended between its antipodal directions, so a new cycle has length exactly \(2\pi\). At \(a_2,b_2\), the added triangle corner instead contributes a dangling interval attached at the direction toward \(o\).
* Otherwise there is just a genuine flat or a flat boundary chart.

These are the complete local models: the attached rays are not collinear with I and lie in distinct planes, so no other intersections of gluing sides occur. Around any marked stratum, choose the Euclidean radii in its incident pieces small enough to miss every gluing stratum not incident there. Distances from the center in its incident pieces agree along the local identifications; leaving this union of radius-r cones costs at least r starting from the center. Hence these local models describe the actual intrinsic metric topology and in particular distinguish every point of the quotient. The local metric link criterion gives local CAT(0). For a standard reference see Bridson–Haefliger II.5.2 and II.5.4, with the two-dimensional metric-graph links as in [McCammond, *Biautomaticity and piecewise Euclidean 2-complexes*, §3](https://web.math.ucsb.edu/~mccammon/current/rena/BiautoPE2complexes.pdf#page=3).

The Euclidean radius from \(o\) in every piece agrees under all identifications and is globally 1-Lipschitz. Closed bounded balls are therefore closed subsets of images of compact truncated pieces, proving properness and completeness. Radial contraction toward \(o\) simultaneously in all pieces respects the glued intervals, maps the finite triangle into itself, and is globally Lipschitz at each contraction factor by length comparison in the pieces. It is a continuous contraction. Cartan–Hadamard therefore gives that \(Z\) is CAT(0).

No pure-plane distance is lost. At \(o\), a path trying to shorten an arc in the first circle by leaving it must use the new edge and return through \(w\), or the reverse, since the other circle is otherwise attached at only \(w\). Such a detour between \(a\) and \(w\) has length at least \(\gamma+\beta\ge\alpha\), so replacing it by the shorter pure arc never increases length. The second circle similarly uses \(\gamma+\alpha\ge\beta\). At all other links an outside route between two directions of the same circle either returns to the same direction or travels along one appended arc of length at least \(\pi\) between antipodes. Thus straight segments in either plane are local geodesics in \(Z\) even through the gluing strata. They are actual global geodesics; both planes are isometric and convex. Their set intersection is exactly \(I\) by the specified quotient, not enlarged by metric identifications.

## 2. Every normal test, and a strict endpoint shortcut

For a common-foot pair in the pure planes, if the shared foot is interior to \(I\), both nontrivial outgoing rays are perpendicular to the shared line. The unchanged interior link puts them at angle \(\pi\), as a path between the two circle normals must use an identified tangent direction and costs \(\pi/2+\pi/2\). At \(o'\), both rays have angle at least \(\pi/2\) to its one inward direction and hence again link distance at least \(\pi\). At \(o\) both rays have angle at least \(\pi/2\) to \(w\). A link path not using the new edge then costs at least \(\pi\). A simple path using the new edge costs at least
\[
             (\pi/2-\alpha)+\gamma=\pi.
\]
Indeed its portion in the first circle from a polar direction \(u\) to \(a\), if it enters the new edge on the first-circle side, has length at least \(\pi/2-\alpha\) by the triangle inequality to \(w\). If the edge is entered from the second-circle side, the terminal portion from \(a\) to \(w\) in the first circle is necessary to get back to the second circle, and the initial route from \(u\) to the edge must first reach \(w\). Thus this orientation already costs at least \(\pi/2+\gamma\). All other contributions are nonnegative. The metric graph shortest path is simple; no other cases occur. By the local CAT(0) cone model, link length at least \(\pi\) means Alexandrov angle exactly \(\pi\). Hence the two-piece route through the common foot is a genuine global geodesic for every such pair. If either point is its foot, this is already a pure row.

Now take \(x=a(1)\) and \(y=b(1)\). Parameterize the segment \(I\) by inward arclength \(s\ge0\) at \(o\). The convex native folded objective \(d_{P_1}(x,I(s))+d_{P_2}(I(s),y)\) has strict positive inward derivative
\[
                    -\cos\alpha-\cos\beta=(\sqrt3-1)/2>0
\]
at \(s=0\), hence attains its minimum exactly at \(o\), of value \(2\). But the included Euclidean triangle has the genuine chord joining these unit points of length
\[
                   2\sin(\gamma/2)=2\sin(5\pi/12)<2 .
\]
Its open part is in the flat triangle interior, so the chord is an actual geodesic in \(Z\) (an upper bound alone already proves the shortcut). This leaves every polar row intact but defeats the strict nonpolar endpoint detour.

If desired take \(Z\times_2 E\) for any real Hilbert space, with the two genuine planes thickened by the common factor and with exact intersection \(I\times E\). For pairs with a common scalar nearest point on I, the entire thick gluing metric still agrees by the displayed scalar data and Minkowski factor allocation; a fortiori every literal common-foot normal pair remains exact. The shortened pair survives at equal E coordinate. This remains a metric-only obstruction, not a failure of an arbitrary spectral compact-side selector using additional nonnormal tests.


**Review status.** Independent analytic review passed for all quotient links, properness, pure convexity, common-foot angle tests and the strict endpoint shortcut. Not Lean-formalized; no spectral failure is claimed.
