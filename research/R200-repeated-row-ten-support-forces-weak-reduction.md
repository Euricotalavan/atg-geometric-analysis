# a repeated side in ten-edge support forces weak reduction in every genus

**Claim.** Let \(c\) be an actual common-kernel systole using the [signed intersection framework](R192-common-kernel-systole-and-signed-intersections.md). Suppose its support has ten edges and that a row or column coordinate repeats among the five positive labels. Then there are actual disjoint compressing disks on opposite sides. This covers filling and nonfilling projections, any genus in the setup, and comparisons with ambient multiple points. It does not address the all-distinct-row-and-column ten-cycle.

## 1. The only possible tie at the isolated pure chord

By the [ten-edge classification](R200-ten-edge-support-classification-and-pure-nonalternation.md), exchange the free factors if needed and denote the positive roster
\[
 s=(a^{-1},1),\quad t=(1,b),\quad u=(a^{-1},b^{-1}),\quad
 v=(a,c),\quad w=(a,c^{-1}),
\]
where \(a\ne1\) and \(1,b,b^{-1},c,c^{-1}\) are distinct. The negative roster is their inverses. The same classification proved that the \(s\)-chord strictly interleaves no other chord: \(s\) commutes with every label, but its product with any other positive label is absent. Here a chord joins the two distinct circle parameters of one unordered crossing pair; it is an incidence marker, not a physical chord in \(\Sigma\).

We must still remove possible ties at one of the \(s\)-visits, since the no-interleaving result only forbids four distinct parameters in strict cyclic alternation. Let the lift positions of its negative and positive visits above the crossing be \(P\) and \(sP\), respectively. If there is a third visit at that very projected point, its lift position is \(hP\). Necessarily \(h\ne1,s\), and \(h\) and \(s h^{-1}\) are supported labels, since each is a true displacement between two distinct visits at that same point. Check against the whole signed roster, not just the positive labels: the only possibilities are
\[
                   h=t,\ s h^{-1}=u
            \quad\hbox{or}\quad
                   h=u,\ s h^{-1}=t .
\]
Indeed multiplying \(s\) by any admissible positive label gives no support, and among the negative labels the only successful products are \(s t^{-1}=u,\ s u^{-1}=t\). There is at most one third visit: two would give two different visit-pairs for the same supported \(t\) inverse-pair, contrary to the actual single-intersection property of fixed translates of the systole. Thus the only possible multiple point at \(s\) is a triple of precisely \(s,t,u\).

Let \(V_0,V_s,V_h\) be the three tangent vectors in the original oriented surface at this triple, pointing along the given parametrization at visits \(P,sP,hP\). The exact sign convention about positive displacements gives
\[
           \det(V_h,V_0)>0,\qquad \det(V_s,V_h)>0 .
\tag{1}
\]
The first uses \(h=t\) or \(u\), both positive; the second uses \(s h^{-1}=u\) or \(t\), both positive. In particular \(\det(V_h,V_0)\) and \(\det(V_h,V_s)\) have opposite signs. This is a true local tangent test and not a statement about abelianized labels.

## 2. Resolve the triple without losing the isolating chord

If the \(s\)-crossing is double, keep a small chart there unchanged. Otherwise choose a small chart coming from an actual universal hyperbolic lift and its straight-line Klein chart. Keep the first two graph branches fixed, so their crossing is still at the origin. Translate the third branch a tiny amount near that origin in the linear normal coordinate \(\det(V_h,x)\), and reattach it in the chart away from the original crossings. More explicitly the new straight part lies on \(\det(V_h,x)=\epsilon\), so its intersections along the \(V_0,V_s\) rays have signed parameters
\[
                  \epsilon/\det(V_h,V_0),\qquad
                  \epsilon/\det(V_h,V_s).
\]
For small enough \(|\epsilon|\) both lie in its straight part. The reattachment can be cut off smoothly in thin disjoint corridors of the original third branch outside the central subdisk, where it was disjoint from the other branches. The coordinate orientation and the signs in (1) agree because the chart orientation is chosen to agree with the surface. The two intersection parameter displacements are opposite, and switching the sign of \(\epsilon\) reverses both. At the orbit level, the \(s\) branch pair itself has not moved, and each of the other pairwise crossings is carried to the unique crossing of the same two local lift branches. Thus the deck labels do not change: the chart is an evenly covered disk and branch sheets stay the same through this homotopy.

There are two open parameter arcs cut by the fixed \(s\)-visits. The third original visit is strictly in one, call it \(J\). Its two split visits, belonging to \(t,u\), remain in \(J\). To put the other two split visits in \(J\) requires a shift along the positive parametrization at one endpoint of \(J\) and along the negative parametrization at the other; these are exactly the two opposite shift signs above. Select the corresponding sign of \(\epsilon\). Both \(t,u\) now lie wholly within \(J\).

At any remaining multiple point split branches into generic local arcs while preserving the unique transverse crossing of each originally crossing pair. This can be done by small generic affine offsets in a smaller straight-line chart, cut off on separated outer corridors, one chart per multiple point. No other compact portion of the projected curve enters these chosen mini-disks except its named local branches. Since none of their visit parameters is an \(s\)-endpoint, the perturbation preserves which open \(s\)-interval each of their visits is in. Also at generic points the original strict noninterleaving remains. Thus after this perturbation the curve is generic with exactly its original pairwise sign and label data, and **no crossing other than \(s\) connects the two \(s\)-intervals**. One of the intervals contains both \(t\)-visits. Nothing after this point applies a systolic argument to the perturbed (nongeodesic) representative.

## 3. Disjoint footprints and actual meridians

Take the closed loop obtained by following the interval between the two \(s\)-visits that does not contain \(t\), closing at its crossing. Take the other loop by following the subinterval between the two \(t\)-visits contained in the open complementary \(s\)-interval and closing at \(t\). The crossing-separation conclusion above gives disjoint projected images: there is no crossing pair with one visit on each chosen arc, and the \(t\)-arc does not touch the sole double site \(s\). In particular small corner smoothings and connected compact regular neighborhoods \(P_s,P_t\subset\Sigma\) of the loops can be taken disjoint. Other crossings within a single loop are unrestricted. Each loop has the chosen crossing's deck label up to inversion and conjugacy, by comparing the lift endpoints of its contiguous reference subarc. This remains true if the arc wraps through the reference origin, since the lifted whole curve closes. Hence the first loop is nontrivial in \(\pi_1\Sigma\) and is null in \(B\), and the second loop is nontrivial in \(\pi_1\Sigma\) and is null in \(A\).

Use the [relative Loop Theorem footprint argument](R194-short-opposite-comparators-and-ribbon-footprints.md), i.e. Stallings' version with a specified normal subgroup (see [Schultens, Theorem 4.2](https://www.math.ucdavis.edu/~jcs/pubs/notes.pdf#page=23) for the relative statement). For the \(B\) application take \(F=P_s\) and \(N=\ker(\pi_1P_s\to\pi_1\Sigma)\); the first loop lies in the kernel into \(B\) but outside \(N\). This provides a proper disk in \(B\) with boundary in \(P_s\) essential in \(\Sigma\). For \(A\), use \(F=P_t\) and \(N=\ker(\pi_1P_t\to\pi_1\Sigma)\) and the second loop. Incompressibility of the footprints is not assumed; avoiding the chosen normal subgroup is precisely what ensures the resulting disk boundaries are essential in the whole Heegaard surface. Since the two footprints are disjoint, this is weak reduction.

**Scope and failures.** No algebraic cancellation of all crossings, genus-zero restriction on footprints, or simplicity of the two lobe loops is needed. A direct planar boundary-subset route is weaker: for some orders the kernel loop in the footprint is immersed and no pair of tested simple boundary subsets gives the desired witness. The relative Loop Theorem is what removes this false obstruction. The proof makes no assertion about the all-distinct ten-cycle, larger supports, or an alternate complete Poincaré proof.