# R90 — The thirteen-point hyperbolic cross

**Result.** At radii \(1,2,3\) on two perpendicular geodesics in curvature-\(-1\) hyperbolic space, one scaled spectral point realizes the center and both signed arms of each axis: all 13 sites and all 78 pairwise distances. The proof uses the same geometric tensor-price inputs and admitted finite prime fields as R88. It is a fixed finite configuration, not a spectral embedding of the whole hyperbolic plane, and has not been fully verified in Lean.

## 1. Start with a differently priced six-site configuration

Use the two pages and finite-controller construction of [R88](R88-off-spine-six-mark-price.md), with the exact decimal replacements
\[
 U=.16064385722042063,\quad V=.9775828890241682,\quad
 t_X=1.853160025135148,\quad t_Y=1.2445453758677467 .
\]
Use ellipse angles \(256.5^\circ,70.5^\circ,124.5^\circ\), in the R88 focus frames and reflection branch. Denote the five vertices of the R88 controller by \(A,B,E_1,E_2,E_3\); call its convex hull \(K_1\). The actual old origin is off the common spine as in R88. In the registered coordinates of the unfolded chart, denote the new \(Y_2\) by \(C\).

The interval replay below verifies the five R88 detours and obtuse initial angle. The phrase “registered coordinates” specifies physical positions for folding, not equality of labels from different pages. When two positions collide only designated shared labels are identified.

## 2. Route one long distance through two controlled gates

Set \(W=C+(\cos348^\circ,\sin348^\circ)\) in the registered coordinates. It will represent \(Y_3\) on a new page. Take \(P_2,P_3\) on the distance-sum ellipses of \((X_2,W)\) and \((X_3,W)\) at respective levels \(h_{23},h_{33}\), at focus-frame angles \(95.25^\circ,84.75^\circ\).

It remains to supply the \(X_1\)–\(W\) wire, because \(X_1\) is not in this current page. Reflect the original folded \(X_1\) across the line of the \(E_1E_3\) edge of \(K_1\) to get \(Q\). Set \(v=(\cos174^\circ,\sin174^\circ)\) and
\[
 \rho=\frac{h_{13}^2-|W-Q|^2}
 {2(h_{13}+(W-Q)\cdot v)},\qquad P_1=W+\rho v.
\]
Then \(|Q-P_1|+|P_1-W|=h_{13}\); the exact interval \(0<\rho<h_{13}\) confirms the sign in taking a square root. The line from \(Q\) to \(P_1\) crosses the relative interior of \([E_1,E_3]\) at \(Z\). The old \(X_1\) and \(P_1\) lie on the outside of this supporting line. For each \(S\in K_1\) the comparison \(|X_1-S|\ge |Q-S|\) holds, with equality at \(Z\); also \(Q,Z,P_1\) occur in that order. Thus
\[
 \min_{S\in K_1} (|X_1-S|+|S-P_1|)=|Q-P_1|.
\]
Add \(Z\) as a free shared label in the first controller (its hull is unchanged), add \(P_1\) in the new cap, and prescribe this distance as one extra mixed wire in the first relative price selection. The two pure page distances via \(Z\) and the exact total make the actual \(P_1\to X_1\) geodesic initially follow the segment \(P_1\to Z\) in the retained cap.

## 3. Attach the last positive tip

Use \(K_2=\operatorname{conv}(C,P_1,P_2,P_3)\) as shared planar controller for another relative price selection. There are four mixed wires to prescribe:

- \(X_2\) and \(X_3\) to the new \(W\), at their exact elliptical detours through \(P_2,P_3\).
- One short wire across \(C\), between a probe \(\varepsilon=.005\) back toward \(B\) along the existing \(Y\) axis, and a probe the same distance toward the new \(W\). The support inequality ensures exact route through \(C\).
- One short wire across \(P_1\), between a probe the same distance back toward \(Z\) in the current page, and a probe toward the new \(W\). The support inequality ensures exact route through \(P_1\).

Include the physical placements for the second fold already in the first retained cap's finite label list, and include the physical placements for the first fold in the original host. Include the short probes and \(Z\) in these lists as appropriate. In the first cap also include the vertices of a nondegenerate Euclidean polygon enclosing all those second-stage physical placements in its interior. Its folded vertices fit in the old book after choosing the book large enough. Keeping their full prices gives the required genuine priced planar chart by Zhou’s canonical hull theorem. The finite construction assumes no unbounded planar chart in the selected spectrum. Then each relative selection preserves the actual full old prices on the needed labels and all selected detours jointly. The planar wire-product bound is applied only in the appropriate folded Euclidean chart and its homogeneous comparison, as in R88. The relative extraction is the finite form proved in [R81](R81-nine-mark-spectral-cross.md) using Chessa v4; it is not an application of the planar Corollary 28 to the full old book.

The exact \(2\varepsilon\) short wires certify local geodesicity across \(C\) and \(P_1\). In the resulting CAT(0) hull, \(O\to C\to W\) is therefore the continued \(Y\) geodesic, of length 3; \(X_1\to P_1\to W\) is also geodesic, of length \(|Q-P_1|+\rho=h_{13}\). The other two mixed distances to \(W\) were priced directly. This makes all 21 distances among the seven positive-quadrant sites exact.

The [directed rational checker](../experiments/check-r90-thirteen-marks.mjs) verifies both portal placements and all strict support inequalities. The lower margins are above .00563 in the first selection and above .00009 in the second; independent interval replays give a second margin above .0001296. The reflective crossing is strictly interior on the ray and edge; the code also checks the probe lengths and the sign of the initial angle. The lengths of the two short guard wires are exact by the geometric support inequalities, not by a tolerance in the checker.

## 4. Restore the negative arms

The actual first \(X,Y\) germs at \(O\) are in the retained third page of the original book, with direction dot product \(UV-\sqrt{1-U^2}\sqrt{1-V^2}<-.05\). The later guard equalities preserve those same initial geodesics, so this is the true obtuse origin angle of the seven-site configuration. In particular \(X_3\) has nearest point \(O\) on \([O,Y_3]\), by the CAT(0) hinge comparison.

Use the [one-site free copy](https://hexagonmath.org/pdf/2612.04680v1#page=13) of \(X_3\) across \([O,Y_3]\), exactly as in [R81b](R81b-planar-quadrant-proof.md). The new outer point and the old one have mutual distance 6 and midpoint \(O\). The matched priced convex hull of the selected endpoint and the shared seam transports \(X_1,X_2\) to the negative arm as the unique corresponding arclength positions. The unchanged \(Y_3\) distance profile on the new \(X\) diameter is even and convex, so its nearest point is \(O\). Copy \(Y_3\) across that entire diameter. The corresponding priced hull transports \(Y_1,Y_2\), leaving all \(X\) labels fixed this time. Both copies retain each preceding price system on its old chosen labels and use the matching canonical hull for the needed transported fraction marks; neither requires copying an arbitrary full ambient page.

The resulting one price point has all four three-mark arms and the common origin. Reflections in the construction match the signed-wires symmetry of the hyperbolic target, so its 78 distances are all the prescribed ones. This does not establish three freely variable radii, more radial levels, or any new result on the Poincaré conjecture.

## Lean-checked subresult

The [Lean 4.19 + Mathlib reflection file](https://github.com/Euricotalavan/atg-geometric-analysis/blob/2c7ba60b8a632d5ac8cad66fb708d8f42a10061a/lean-analysis/R90Reflection.lean) formalizes three statements: reflecting across the edge cannot increase distance to a point on the other side, distances agree on the edge, and the edge contact minimizes the detour when the straight-contact and triangle-inequality hypotheses hold. The [CI and axiom audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50761599623/job/156642087870) passed; each declaration uses only `propext`, `Classical.choice`, and `Quot.sound`. These declarations do not formalize the numerical inputs, prove the triangle/collinearity hypotheses for this construction, or verify the spectral selection and copies.
