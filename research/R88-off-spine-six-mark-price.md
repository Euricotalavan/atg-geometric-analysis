# R88 — Six exact positive marks across three radial levels

At radii \(1,2,3\) on one positive ray and \(1,2\) on the other, with their common origin, one scaled spectral point can realize all 15 hyperbolic distances over every finite prime field under the price theorems cited below. This is a six-site result, not the whole positive quadrant with \(Y_3\), nor the full thirteen-site cross.

Write \(h_{rs}=\operatorname{arcosh}(\cosh r\cosh s)\). Let \(L=h_{11}, J=h_{12}, H=h_{22}\). Start with a sufficiently large scaled compact three-page Euclidean book, obtained by keeping three pages of the compatible spectral book in [R70](R70-four-page-book-spectrum.md). Any finite points below lie in its chart after taking the scale sufficiently large: the unfolding of the two selected pages contains the interior of an arbitrarily large diamond, and the third page contains \(O\) at the desired height above the spine. The restriction of the original host retains a full price on the entire finite chart, not only its distances.

## Old page and new cap

Put \(O\) on the third page at height \(k\) over spine coordinate 0. Set, with the following decimal constants treated as exact rationals,
\[
 \begin{gathered}
 U=.16686581542529166,\quad V=.9794818128126208,\quad
 t_X=1.7289542636973783,\quad t_Y=1.3294881717930547,\\
 u=\sqrt{1-U^2},\quad v=\sqrt{1-V^2},\quad
 k=(U+V-\sqrt{L^2-(u+v)^2})/2 .
 \end{gathered}
\]
The rays from \(O\) enter the unfolded \(X,Y\) flat \(P\) when they cross the spine. In flat coordinates their later points are
\[
 X_r=(ur,k-Ur),\qquad Y_r=(-vr,Vr-k).
\]
Their crossing parameters \(k/U,k/V\) are less than 1. This gives the true old distances to \(O\) on unit-speed radial geodesics, and \(d(X_1,Y_1)=L\) in \(P\). The gates in \(P\) are \(A=X_{t_X}\) and \(B=Y_{t_Y}\).

In independent new Euclidean coordinates let \(X'_2=(0,0), X'_3=(1,0)\), and set
\[
 g=(h_{23}^2-H^2-1)/(2H),\qquad
 Y'_2=H(-g,\sqrt{1-g^2}).
\]
This gives the new-page triangle distances \(1,H,h_{23}\). Put \(A'=(-(2-t_X),0)\). Choose \(B'\) from the intersection of the circles centered at \(A'\) and \(Y'_2\), of respective radii \(|A-B|\) and \(2-t_Y\). Use the branch on the positive perpendicular side of the directed line \(A'\to Y'_2\). Register \(A',B'\) to \(A,B\) with a reflection in their oriented base coordinates: horizontal components are carried forward and the perpendicular coordinate is negated. Capital letters below mean the resulting locations in the folded flat.

## Five simultaneous detours

For \(X_1,Y'_2\) and \(Y_1,X'_2\) consider the distance-sum ellipses of level \(J\); for \(Y_1,X'_3\) use level \(h_{13}\). On them choose parameters \(270^\circ,62^\circ,98^\circ\), respectively, measured in the first-to-second focus frame with the positive quarter-turn as second axis. Take \(S\) to be the five finite labels consisting of these three contacts and the two gates, and \(K=\operatorname{conv}S\).

At each contact the outward ellipse normal has strictly positive dot product with the displacements to each of the other four vertices. Thus all of \(K\) is outside each open ellipse, and each required detour has its exact target length. Two further support tests use the gradients at \(A,B\) of the axial detours \(X_1\to X'_2\) and \(Y_1\to Y'_2\). These gradients also point into the respective safe half-planes containing \(K\). Their minima therefore occur at the intended gates and have length 1.

[The integer interval certificate](../experiments/check-r88-off-spine.mjs) checks circle intersections, nondegeneracy and the 20 strict signs using directed bounds at scale \(10^{-27}\). The five minimal lower dot products exceed, respectively,
\[
 .00097981,\qquad .10334866,\qquad .00936222,\qquad .03422412,\qquad .05383078 .
\]
The checker uses Taylor bounds for the hyperbolic distances and trigonometric coordinates, with Machin's alternating series for \(\pi\). Independent replays used different interval scales and series truncations.

## Keep the old book prices while selecting the new prices

All folded labels of these five mixed-wire tests lie in the actual Euclidean flat \(P\). This is where [Chessa v4, Theorem 23](https://hexagonmath.org/pdf/2612.02196v4#page=18) applies jointly to all five wires and their repetitions. If the old flat price is not already homogeneous, take the homogeneous tangent comparison inside a sufficiently large copy of \(P\) as in [R79](R79-seven-mixed-marks-one-spectrum.md). Its lower comparison and identical controller width transfer the joint lower bound back to the original price; routing all wires through their minimizing controllers supplies the matching upper bound.

Use the relative finite selection in [R81](R81-nine-mark-spectral-cross.md), not the bare planar Corollary 28 on the old book itself. In that selection the finite old support contains \(O,X_1,Y_1,A,B\), the controller vertices, and the physical locations of the folded new labels. On the abstract new page only \(S\) is shared; at physical collisions the slots remain distinct. The old host provides the common physical functional, including its true old width. The simultaneous relative selection keeps the full restriction to this old support and both the new-page prices and the five exact wire prices in one spectral point. In particular \(O\) need not, and does not, occur in any planar mixed-wire test.

The two own-ray wire equalities put \(A\) on \([X_1,X'_2]\) and \(B\) on \([Y_1,Y'_2]\). Each of these paths shares a positive-length germ with the old radial path at its gate; the geodesic continues through the gate and then on through \(X'_3\) where applicable. CAT(0) local-to-global gives lengths \(d(O,X'_2)=d(O,Y'_2)=2\), \(d(O,X'_3)=3\), and the remaining same-ray distances. Together with the three old, three new and three mixed cross distances, this gives all 15 distances.

The fixed selected price point need not extend to a seventh positive site; not even the Euclidean directional constraints of this particular cap should be inferred from the six terminal distances alone. No full Lean verification is claimed.
