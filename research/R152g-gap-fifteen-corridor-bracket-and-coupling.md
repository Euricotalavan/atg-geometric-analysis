# R152g: the gap ordinate \(t=3/20\) has four separate brackets but fails the shared one-apex model

**Result and scope.** Start with the actual [R152f retuned optical baseline](R152f-joint-retuned-optical-bridge.md) of the detached \(t=.1\) neighborhood and new \([.2,.225]\) block, with the compatible origin and sufficiently late retained arcs. Use that baseline's independently replayed arc and support certificate. It does **not** use the separate R151f cubic centre. At the single missing ordinate \(Y_{.15}\), a corridor deformation preserves the baseline and puts each individual \(H_j(.15)\) between exact upper and lower metric bounds. But **no** choice of the five selected nested one-apex deformation parameters yields all four mixed distances at once. This rules out that parameter family, not arbitrary corridor shapes, additional relays, or a full-line spectral realization.

## Literal banks and interval endpoints

Use exactly the folded planar charts, X tips \(F_j=(-\log\cosh j,0)\), and retained contacts of the R152 joint-retuned bridge script. For each bank \(i\in\{1,\ldots,5\}\) let \(A_i\) be the true rightmost geometric endpoint among the detached .1 graph classes and \(B_i\) the true leftmost endpoint among the retuned outer graph classes. “Rightmost” here is a finite comparison of exact known endpoints after using each class's strictly signed monotonic abscissa; it does not mean an unused analytic auxiliary phase. The outward Q54 replay regenerates the main physical points/tangents from the same chart coordinates, and verifies \(A_{i,x}<B_{i,x}\). The endpoint tangents genuinely support one another and have strictly correctly ordered signed slopes; this is included in the baseline calibration.

Let \(E_i\) be the intersection of their actual tangent lines, and let \(C_i\) be the point on the chord \([A_i,B_i]\) with abscissa \(E_{i,x}\). Writing the slopes as \(s_A,s_B\),
\[
 E_{i,x}=\frac{B_{i,y}-A_{i,y}+s_A A_{i,x}-s_B B_{i,x}}{s_A-s_B},\qquad
 E_{i,y}=A_{i,y}+s_A(E_{i,x}-A_{i,x}).
\]
The exact kernel verifies that \(E_{i,x}\) is strictly between the given endpoint abscissae and its height is strictly on the proper signed side. Algebraic equality puts \(E_i\) on both extremal tangent lines; no approximate zero is accepted. By convexity after reflecting even-bank ordinates, the rightmost old tangent is the strongest at every point to its right; the leftmost new tangent is the strongest at every point to its left. Therefore \(E_i\) is simultaneously on the inward side of all their old/new supports. Earlier central tangents obey the same bound by their checked baseline ordering (or shrink the optional origin neighborhood). Far tangents approach signed height zero at any fixed central abscissa. Conversely every sufficiently far retained support contact lies inward of each retained finite bridge tangent; the exceptional apexes are fixed with the correct strict signed heights and finite abscissae. Choose the late cutoff sufficiently large to preserve the old far arms as well.

For a finite sample of baseline paths, take \(K_i^0\) to be the convex hull of the sampled retained contacts together with the origin contact and all old/new physical endpoint vertices (`r.V` excluding the apex), including the vertices used by the checker for each upper witness. Define precisely
\[
 E_i(\theta)=C_i+\theta(E_i-C_i),\qquad
 K_i(\theta)=\operatorname{conv}(K_i^0\cup\{E_i(\theta)\}),\qquad 0\le\theta\le1.
\]
These sets are nested: \(C_i\in K_i^0\), and the earlier apex belongs to the segment from \(C_i\) to the later apex. All retained supports are respected for every \(\theta\). Consecutive whole controllers have opposite signed heights (on any finite realization all contacts have strict signed heights), so the adjacent overlap regions are disjoint compact convex sets. This is one specified apex per bank, not the unrestricted class of convex controllers between the same endpoint tangents.

## Exact norm bracket

For \(Y=(.15,0)\) and folded terminal \(F_j\), in the genuine sequential Euclidean gluing the distance is the infimum of the sum of \(j+2\) Euclidean leg norms over the \(j+1\) actual controller handoffs. Successive gluing does not introduce a shortcut via charts past \(F_j\), because the earlier chain is convex. If a convex controller enlarges, this infimum can only decrease. Moving the parameter \(\theta\) moves a compact hull continuously in the Hausdorff metric; moving a handoff incurs at most twice the Hausdorff displacement. Thus each resulting distance is a continuous nonincreasing function of each knob.

An exact upper certificate consists of explicit rational barycenters of true retained or apex points. An exact lower certificate uses edge covectors \(u_h\) of certified norm at most one: if \(q_0=Y,q_{j+2}=F_j\),
\[
 \sum_{h=0}^{j+1}|q_{h+1}-q_h|
 \ \ge\ u_{j+1}\cdot F_j-u_0\cdot Y+
 \sum_{i=1}^{j+1}(u_{i-1}-u_i)\cdot q_i.
\]
The norm-ball conditions are exact rational comparisons. The handoff covectors \(\ell_i=u_{i-1}-u_i\) used here have positive x-component and y-component whose sign agrees with the bank's signed height. Hence a support lower bound on a retained analytic arc is calculated using the convex scalar function \(\ell_i\cdot(x,f_i(x))\). If its exact derivative range at the appropriate end forces monotonicity, use that endpoint. Otherwise use the minimum of the maximum of its two affine tangent supports (or a weaker one-sided interval bound when an endpoint derivative encloses zero). This bounds the entire arc, not merely its endpoints. A support bound valid on an arc and all apex vertices is valid on their hull. The same linear bound excludes infinitely late points from any smaller minimum because their abscissae tend to \(+\infty\) and their ordinate term is nonnegative. Any optional tiny center neighborhood can be shrunk given the strict margins. The lower bound therefore remains valid for every finite retained family, not just the finite list used to propose the coefficients.

Q54 replay:
\[
\begin{array}{c|r|r}
j & D_j(\hbox{all minimal})-H_j(.15)\text{ exceeds}
  & H_j(.15)-D_j(\hbox{all maximal})\text{ exceeds}\\\hline
1&.00028495&.00026418\\
2&.00034159&.00024803\\
3&.00040154&.00015860\\
4&.00040150&.00014103
\end{array}
\]
Each individual target is consequently reachable along a continuous enlargement path (not generally the same point on that path). The finite adjacent-arm pricing lemma makes this geometric intermediate value result usable for a single mixed wire with the already calibrated baseline, with a fresh coherent finite selection. It does not make all four prices exact simultaneously.

## Exact obstruction to simultaneous apex tuning

The coupling comes from the first bank; no optimization or Jacobian rank conjecture is needed.
- If \(\theta_1\ge63/100\), even with \(K_2\) **minimal**, an explicit admissible X1 path is shorter than \(H_1(.15)\) by more than \(.00002628\). Increasing any relevant controller cannot undo the shortcut.
- If \(\theta_1\le63/100\), even with \(K_2,K_3,K_4\) all **maximal**, the exact normalized X3 covector bound is greater than \(H_3(.15)\) by more than \(.00003005\). Reducing any relevant controller cannot undo that lower bound.

These two inclusive cases cover every first-gate parameter. Axial fixedness and the other knobs do not affect this inference. It implies that the four individual brackets cannot be promoted into a common intrinsic chain metric by choosing these five nested apex parameters. The dual lower bound is not asserted for arbitrary spectral extensions of the pure charts. A different first-bank shape, additional independent actual relays, or a joint recalibration across the middle may behave differently.

**Reproducibility.** The [checker](../code/atg-r152-gap-fifteen-corridor-bracket-and-coupling-q54.mjs) (`node code/atg-r152-gap-fifteen-corridor-bracket-and-coupling-q54.mjs`) regenerates the exact baseline endpoints and computes both the primal rational barycenters and the dual tangent supports with outward Q54 arithmetic. The Float batch only proposed coefficients; no conclusion is accepted from numerical minimization or tolerance.
