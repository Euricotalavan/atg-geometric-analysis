# The actual three-cusp Type-I pants give a short unit roster or a bounded near winding

Fix the **actual marked** three-cusp parent \(Z\) of the [Type-I pants chart](poincare-r03-an-actual-type-one-pants-chart-has-a-marked-three-cusp-parent-and-a-genus-one-double-probe.md). Name its real probe slopes \(u_x=c_1,u_y=\gamma,v=c_2\) at the two genuine \(A\)-cusps and the genuine \(B\)-cusp respectively. Let an admissible original restoration have slopes \(\delta_x,\delta_y,\delta_B\) with their original markings, and put
\[
              n=\Delta(\delta_x,u_x),\qquad k=\Delta(\delta_y,u_y).
\]
Here admissible means the actual old genus-two Type-I chart with the fixed parent markings, so the retained disk sets and true handle attachments are those of that chart, not just any manifold sharing this hyperbolic exterior.

On simultaneous waist-one horotori, if the original closed group is finite then either
\[
             \min(n,k)\le27
          \qquad\text{or}\qquad
             \ell_{T_B}(\delta_B)\le6.
\]
In the **unit** \(B\)-case, \(\Delta(\delta_B,v)=1\), the latter alternative restricts the genuinely marked \(\delta_B\) to at most twelve slopes of the fixed \(Z\). In particular for each fixed such marked \(Z\), the minimum \(\min(n,k)\) is bounded over all its admissible finite-group unit-\(B\) restorations. The second bound depends on the genuine partially restored geometries. It does **not** bound either winding individually or give a universal bound over varying parents in the short unit-\(B\) branch.

## 1. One actual pants gives a joint three-slope budget

Use the simultaneous waist-one horotori of the [actual Shimizu comparison, §2](poincare-r03-an-actual-far-two-cuff-heegaard-multitwist-grid-has-at-most-twenty-four-simply-connected-members.md). In each cusp normalize a lift by its actual shortest parabolic translation of length one on the height-one horosphere. In one such normalization, a different normalized lift is given by a matrix \(C\) with lower-left entry \(c\ne0\); the conjugate of that lift's shortest translation has lower-left entry \(-c^2\), so Shimizu gives \(|c|^2\ge1\). Its height-one horoball is thus disjoint in interior from the first height-one horoball. This applies to any two actual distinct lifts, not only to separately maximized neighborhoods, and allows tangency. The same compact finite-volume hyperbolic manifold \(Z\) is used for all three.

The old actual pants \(P\) has precisely one genuinely marked peripheral end on each of these tori and is essential by the three-cusp theorem. It is \(\pi_1\)-injective: after cutting along it, a noninjective copy would have a true compression disk by the relative Loop Theorem, which was excluded; the annularly collared cut graph and its injective right and left surface maps then give injection in \(Z\). In its ideal straightening distinct ideal puncture lifts have distinct ambient parabolic endpoints: a common endpoint would force two distinct peripheral cyclics to commute already in the true pants group. Straighten ideal triangles by their actual endpoints as in [Agol's pleating lemma](https://msp.org/gt/2000/4-1/gt-v4-n1-p15-p.pdf#page=6). The new intrinsic metric is complete, since a sufficiently deep genuine horosphere at each end glues its incident horocycles with zero net shear by the actual peripheral parabolic holonomy.

Apply the calibrated horodisk and Böröczky argument of [the genuine cut-page length theorem, §1](poincare-r03-the-actual-cut-pages-bound-marked-cluster-cusp-widths-and-short-windings.md) to this single measured page. Specifically, calibrate the intrinsic horocycle on one straightened edge at its ambient height-one intersection, and compare the Busemann functions with the corresponding forward unit-speed ray. Since the straightening is \(1\)-Lipschitz and isometric on that ray, the whole intrinsic horodisk maps into its actual ambient horoball. All three intrinsic cusp horodisks (and all distinct translates) have disjoint interiors. At the calibrated point and its actual peripheral translate the upper-half-space distance formula, together with \(1\)-Lipschitzness, makes each ambient Euclidean probe length at most the corresponding intrinsic horocycle length. The disjoint horodisk packing density bound \(3/\pi\), applied to the true complete pants of area \(2\pi\), now gives
\[
                 \ell_{T_x}(u_x)+\ell_{T_y}(u_y)+\ell_{T_B}(v)\le6 .
\]
These are the three actual slopes on one simultaneous choice. Each is a nonzero primitive lattice vector of length at least one. Hence each of the two \(A\)-probe lengths is at most four.

## 2. The actual restoring slopes and the fixed-parent consequence

If all three restoring slopes were longer than six on these tori, shrink the simultaneous cusp neighborhoods slightly to avoid any tangencies while keeping the three strict inequalities. The [6-theorem, Lackenby Theorem 3.1, physical p.12](https://arxiv.org/pdf/math/9808120#page=12) gives infinite group for the resulting actual closed filling. Therefore a finite original group forces one true restoring slope of length at most six. If it is \(\delta_i\) at an \(A\)-cusp, the determinant formula on that same torus gives
\[
 \Delta(\delta_i,u_i)\operatorname{area}(T_i)
      =|\det(\delta_i,u_i)|_{\rm Euclidean}
      \le \ell_{T_i}(\delta_i)\ell_{T_i}(u_i)\le24 .
\]
A flat torus of systole one has area at least \(\sqrt3/2\): use a shortest vector of length one in a basis, then reduce the other vector's parallel component to at most \(1/2\) in absolute value; its length still has lower bound one. It follows that the integer \(\Delta(\delta_i,u_i)\) is at most \(\lfloor16\sqrt3\rfloor=27\). This is the required alternative; it does not follow from merely having some short restoring slope if that slope is on the actual \(B\)-cusp instead.

With \(\Delta(\delta_B,v)=1\), fix a transverse primitive slope \(\eta\) with \(\Delta(\eta,v)=1\) and write the genuine unoriented unit slopes uniquely as \(\eta+jv\) after fixing the sign of the transverse coordinate. On \(T_B\) the perpendicular component \(h>0\) to \(v\) is fixed. The real \(j\) satisfying length at most six form, if nonempty, an interval of length \(2\sqrt{36-h^2}/\ell(v)<12\). There are at most twelve allowed integers. This list keeps the actual probe marking; no unidentified changes of longitude are introduced.

For each such short slope \(s\) on the fixed \(Z\), keep it in the next step only if it occurs in an admissible chart. The actual partially restored \(Z(s)\) has its same real retained \(A\)-compressionbody and original restored \(B\)-handlebody; both disk sets are subsets of the corresponding actual original disk sets in that chart. Thus its real relative distance is at least three, and the [actual proper-stage hyperbolization](poincare-r03-fixed-loop-packets-give-finitely-many-actual-finite-group-high-distance-heegaard-pairs.md), §1, makes this fixed two-torus parent hyperbolic. The remaining markings \(u_x,u_y\) are still the same true peripheral slopes; denote their lengths on simultaneous waist-one tori of \(Z(s)\) by \(C_x(s),C_y(s)\). A second 6-theorem application shows that one of the two actual \(A\) restorations is short there, so the same determinant inequality, now with that fixed probe length, gives
\[
               \min(n,k)\le
                 \left\lfloor4\sqrt3\max\{C_x(s),C_y(s)\}\right\rfloor .
\]
Taking the maximum of these finite bounds and \(27\) yields the fixed-marked-parent assertion. Half the proof uses one actual original short slope from finite group, not shortness of all three; and it gives no fixed numerical estimate for those new lengths in different partial exteriors.
