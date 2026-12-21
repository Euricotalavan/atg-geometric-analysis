# R121 — All fifteen distances of the hyperbolic six-mark diagonal

Take the center \(O\), the four signed unit marks on two perpendicular geodesics of the curvature-\(-1\) hyperbolic plane, and the radius-\(1/4\) mark on the positive angle bisector. **All fifteen distances** on these six marks are realized at one scale in one tensor spectral point under the planar pricing and same-field hypotheses used below. The diagonal is not on either of the original two axes. The construction concerns the finite metric table, not realization of its entire hyperbolic triangle or all radii.

The key change is to attach the **negative Y arm last**, not to attach the diagonal to an already complete cross. In the new fold, one triangular controller offers three different supporting lines. There is still only one joint mixed price selection.

## Five exact marks from a pure Euclidean plane

Use the [14-of-15 calculation](R118-fourteen-of-fifteen-diagonal-distances.md) at \(r=1/4\), but do not include the nominal old negative Y gate. In the old plane retain
\[
 O,\quad (\pm t,0),\quad (0,u),\quad Q=(q_x,q_y).
\]
Here \(t\) is an exact scalar root in \((.7910005881,.7910005882)\), \(u\) is determined by \(t+u-\sqrt{t^2+u^2}=k\), \(k=2-\operatorname{arcosh}(\cosh^2 1)\), and \(|Q|=\rho\). The coordinates \(Q\) satisfy the exact positive-branch diagonal identities to both X gates and the positive Y gate. The eventual point tails of lengths \(1-t,1-t,1-u,r-\rho\) give the four corresponding target terminals. At this stage the five old markings are core sites in a genuinely priced Euclidean plane; defer the tails.

## An explicit triangle for the five new wires

Take new Y gate radius \(s=.99\). Write \(H_-\) for its terminal's required distance to the diagonal terminal, and \(\delta=H_--1-(r-\rho)\). The target mixed core distances from new gate to \(X_+\) and \(Q\) are \(d_X=s+t-k\) and \(d_Q=s+\delta\).

Find \(V=(-p,-q)\) as the selected intersection of the circles centered at \((t,0)\) and \(Q\), of radii \(d_X,d_Q\). In the oriented frame along \(Q-(t,0)\), choose the positive perpendicular branch. The directed check proves \(p,q>0,\ q<s\), and gives \(V\approx(-.04686193,-.98660630)\). Set
\[
 d=\frac{s^2-p^2-q^2}{2(s-q)},\quad
 m=\frac{p}{s+q-2d},\quad
 A=(0,-d),\quad Z=(0,s-2d).
\]
The actual new site is folded to \(Z\) in the old coordinates. Let the controller in the common plane be
\[
 K=\operatorname{conv}\{ A,\ (\tfrac14,-d-\tfrac m4),\
                         (-\tfrac14,-d-\tfrac m4)\}.
\]

The line through \(A\) with slope \(-m\) is the perpendicular bisector of \(Z,V\): the formula for \(d\) gives equal radii about \(A\), and \(Z-V\) is parallel to \((m,1)\). The whole controller lies below this line; \(Z,(t,0),Q\) are strictly on the exterior side. The actual segments from \(V\) to \((t,0)\) and \(Q\) meet the right edge of \(K\) at first coordinates respectively in \((.21334338,.21334467)\) and \((.01504641,.01504671)\). Thus reflection both proves the lower bound for every path through \(K\) and exhibits equality for these two wires. The left edge gives the result for \(X_-\) by reflection across the vertical axis. Finally the horizontal support through \(A\) reflects \(Z\) to \((0,-s)\). Both chords to \(O\) and \((0,u)\) meet this support at \(A\in K\), giving the center distance \(s\) and the opposite-axis distance \(s+u\).

## One price, then tails

Under the Euclidean pricing hypotheses of [Chessa, version 4, Theorem 23 and Corollary 28](https://hexagonmath.org/2612.02196v4), use the three vertices of \(K\) as one finite controller for the two genuine Euclidean planes. The joint mixed product permits all five wires from the same new gate at once and preserves the pure old plane prices. The five exact distances above are through the convex hull of that controller; they are not separate minima drawn from incompatible price points. Now use [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21) for the five point-attached tails at their respective gates, including the new tail \(1-s=.01\). Each step preserves the previous local prices and adds exactly the tail length to wires that reach its new endpoint. Restrict to the six final labels. The ten old distances and the five new ones give the claimed table.

The [standalone directed Q54 replay](../experiments/check-r121-six-point-hyperbolic-diagonal.mjs) verifies the scalar root bracket, real circle branch, strict exterior signs, positive tails and genuine relative-interior crossings. An [independent replay](../experiments/check-r121-six-point-independent.mjs) verifies both side faces and all five optical paths, with shortest real arm above \(.32524\). The length equalities follow from the formulas and actual incidences, not a numerical residual tolerance. Since the defining bracket signs and these inequalities are strict across the bracket, continuity also gives a nonquantified open neighborhood of \(r=1/4\), with a separately selected spectrum at each radius.

This does not contradict the [single-portal diagonal obstruction](R120-single-portal-center-detour-obstruction.md): that theorem keeps the four old axis arms in one clipped plane and makes the diagonal the newly folded site. Here the diagonal belongs to the original priced plane and the newly folded site is \(Y_-\). Nor is this a complete Lean formalization or an alternative proof of Poincaré.
