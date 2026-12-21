# R151d. Retuned connected outer window through shared first contacts

**Theorem.** In the [R149](R149-three-detached-Y-windows-one-four-radius-price.md) fixed finite-field physical-price scope, the eight X marks \(X_{\pm1},\ldots,X_{\pm4}\) have one compatible perpendicular-cross price jointly with the following Y sets and their negatives:
\[
 [0,\varepsilon],\qquad
 [ .1-0.0000011,\ .1+0.0000011 ],\qquad
 [ .2-0.0000011,\ .2+0.0000011 ],\qquad
 [ .2247,\ .2253 ],\qquad [T,\infty).
\]
Here \(\varepsilon>0\) and \(T<\infty\) can be chosen afresh. All positions and supporting tangents at the three original R149 shell knots are unchanged. The first-controller graph at the largest knot is now genuinely shared by all four routes; some of their feasible contact abscissas overlap. No statement is made about Y in the gaps between intervals, nor about extension of an arbitrary previously selected full price.

## 1. Two downstream jets, with a common first graph

Keep the R150c local graphs and all routes near \(.1\) and \(.2\). At the \(.225\) shell make just the following changes to the directions of continuation:

1. All four first contacts are now on the **same** graph
   \[
   f_1(x)=.04009356-.1798194\,x+.10573485\,x^2/2.
   \]
   R149 had constructed all four exact sample points and slopes using this same auxiliary quadratic, then changed the \(F_3,F_4\) local second derivatives to \(.0915,.094825\). Restore the common second derivative \(.10573485\) instead. Each copy of the local Taylor quadratic through the old point and slope is identically \(f_1\); no approximate interpolation is used.
2. At the **distinct actual \(K_3\) incoming relay contacts** for routes to \(F_3,F_4\) retain their exact sample positions and tangents, but use local second derivatives \(+.35,+.365\), respectively, instead of \(+.44719275\). Both are convex as required for \(K_3\). All other nonterminal graphs are unchanged. Each terminal contact graph is recomputed from its actual optical prefix and exact terminal budget.

This explicitly drops the frozen \(K_3\) hypothesis of the R151 curvature-budget obstruction; it does not contradict either frozen bound. One example of overlap is the \(F_3\) first hit at the \(F_4\) sample's abscissa \(b\), at a \(t\) in \((.225002342,.225002343)\). At the fixed first contact \((b,y_b)\), the residual \(t-b-y_b\coth(3)\sinh t\) has certified opposite signs at those endpoints, with positive derivative throughout. It lies inside the new closed band, and both hits are on the same true graph, so the supporting tangent there is exactly common.

## 2. Exact interval support cover

The [checker](../code/atg-r151-retuned-outer-connected-window-q54.mjs) (`node code/atg-r151-retuned-outer-connected-window-q54.mjs`) reuses R150c's directed-Q54 whole-band intersection, reflected velocity, terminal-curvature and supporting-dot formulas. For the .225 band it covers all 256 closed cells with the exact consecutive endpoints
\[
 t_k=.225-.0003+2k(.0003)/256,\qquad 0\le k\le256.
\]
It recomputes all branches on every cell with their real forward inward signs, positive unsquared terminal legs, the correct signed height and rightward inward normal, and positive terminal graph speed with the appropriate convexity/concavity. The earlier nonterminal quadratic discriminants and denominators are strictly admissible; the analytic branches on neighboring cells are the same explicit chosen roots, not independently selected prices.

Take the maximum absolute velocity and maximum absolute graph curvature from the entire cover separately for each moving contact germ; multiply the velocity bound by the **full** halfwidth \(.0003\) for the displacement bound from its original base point. The R150c geometric loss inequality then certifies all independently varying source and destination support pairs between distinct germs; only two rows use the exact monotone closest-corner check instead. The estimates for the two retained smaller shells come from their respective full bands. The only former *distinct contact* pairs not subjected to positive cross-dot bounds are within \(.225\)'s \(K_1\) common quadratic. There, every true tangent supports every point on the same strictly convex graph, including coincident-point equality. Every support to or from the origin or another shell even at that controller is still explicitly tested.

Exact conservative normalized supporting bounds are \(>.000033405\) for origin-shell pairs, \(>1.6957\cdot10^{-13}\) for distinct germs in one shell (excluding the proved common-graph class), and \(>7.2715\cdot10^{-7}\) between different shells. These are all-parameter conditions, not checks at a finite set of Y samples.

## 3. Joint physical price and scope

Shrink the retained small R147c central arcs around their checked origin contacts using the compact strict center-shell support rows. At each actual controller, the compact local blocks have uniformly strict signed height and rightward inward normals. As in R149/R150c, sufficiently late true R147c tails therefore support the compact blocks and are supported by them, at the same physical charts; raise the cutoff if an earlier real tail relay needs it. For a finite sample of all retained Y sets, form **one hull per controller** of its actual required relay and axial contacts. All established lower supports apply to those same hulls. Each adjacent real route is supported at its designated physical seam and has strictly positive arms. The relative multi-slot planar selection of R149 selects every adjacent wire jointly in its actual old/new planar registers, retaining the earlier selected finite prices. Positive actual overlaps then make the complete unsquared lengths exact by CAT(0) local-to-global. The exact axial tape, two signed copies, and fixed-field compactness are the same as in R150c. This gives the stated simultaneous closed windows and eventual signed tails.

The enlarged outer interval is connected and its halfwidth is about \(273\) times the R150c literal outer halfwidth. It does not connect the outer interval to the center or either earlier shell. The advance is that a shared physical first graph now genuinely spans overlapping relay bands, by two downstream jet changes, while maintaining all mixed support and pricing conditions on the enlarged interval.
