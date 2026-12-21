# R108 — Twenty-one exact marks on a hyperbolic cross

Let \(h(a,b)=\operatorname{arcosh}(\cosh a\,\cosh b)\) and \(\epsilon=5\cdot10^{-8}\). On two perpendicular geodesics in the hyperbolic plane of curvature \(-1\), take the common center, the signed \(X\)-radii \(1,2,3,4,5\), and the signed \(Y\)-radii \(1,2,3,4,4+\epsilon\). All **21 marks and 210 distances** are realized in one scaled spectral point in the same admitted finite prime fields and geometric price-input scope as [R102](R102-one-axis-fifth-radius.md). This is a fresh selection. The last \(Y\)-radius is not 5.

## One last reflector for all five mixed distances

In the folded chart let \(T\) be the retuned \(Y_4\), \(U=T+\epsilon w\) the new tip, \(|w|=1\), and \(V=T+\epsilon v\) its reflected position, with \(|v|=.999611<1\). Set
\[
N=\frac{w-v}{|w-v|},\qquad c=\tfrac12 N\cdot(w+v).
\]
The line \(N\cdot(P-T)=\epsilon c\) is their perpendicular bisector. \(T\) is strictly on the inward side. All five old bank points \(p_i\) and \(U\) are strictly on its exterior side. The new physical contact \(q_i\) is the intersection of the segment **from \(V\) to \(p_i\)** with this line, not the intersection with a parallel ray through \(V\).

The older folded foci are \(F_1,F_2,F_3\) as in the R102/R104 Y chart, \(F_4=\mathcal R_2\mathcal R_3(X_4)\), and \(F_5=\mathcal R_2\mathcal R_3(P_{54})\). Here the two reflections are on the existing \(K_2\) and \(K_3\) supporting lines. The only prefix offset in these five wires is \(b_5=|X_5-P_{54}|\). Write
\[
 H_i=h(i,4)-b_i,\quad
 \delta_i=h(i,4+\epsilon)-h(i,4),\quad
 A_i=T-F_i,\quad J_i=(H_i^2-|A_i|^2)/2 .
\]
With \(J_i>0\), choose a unit direction \(u_i\) on the certified branch of
\[
 (v+B_i A_i)\cdot u_i=\delta_i/\epsilon+B_i H_i,\qquad
 B_i=\frac{\delta_i^2-\epsilon^2|v|^2}{2\epsilon J_i}.
\]
Define \(\ell_i=J_i/(H_i-A_i\cdot u_i)\) and \(p_i=T-\ell_i u_i\). Both old arms are positive, and \(\ell_i+\delta_i>0\). Squaring and using the two defining identities gives, on the positive branch,
\[
 |p_i-F_i|=H_i-\ell_i,\qquad |p_i-V|=\ell_i+\delta_i .
\]
Reflection gives \(|p_i-q_i|+|q_i-U|=|p_i-V|\) exactly. No equality is inferred from an interval containing zero. The hull of \(T,q_1,\ldots,q_5\) lies in the inward half-plane. The five mixed support normals at the \(q_i\) point inward on the **same** line, so the other contacts have exact zero support dot product, not five independently tuned small positive dots. The axial row at \(T\) is strictly positive against each \(q_i\).

## Order of the joint price selections

All finite old chart labels and short probes for later guards are declared before selection. The same relative joint planar price selection as R102 is used at each step, not one spectrum per wire.

1. In \(K_1\) record the real \(X_1\) crossing to its adjusted \(K_2\) donor on the first tangent.
2. In \(K_2\), price the paths to \(p_1,p_2,p_3\) from the old sources and to \(p_4,p_5\) from two predeclared \(K_3\) tangent points. Their \(K_2\) crossings are genuine and strictly interior. The \(p_i\) are auxiliary labels here; neither the new \(Y_4\) nor \(U\) is required yet.
3. In \(K_3\), the same tangent segment supports both new crossing guards. Their old germs point toward the actual \(K_2\) crossings, and their other germs reach \(X_4\) and \(P_{54}\), respectively. Thus the paths \(X_4\to p_4\) and \(P_{54}\to p_5\) are selected without \(Y_4\) or \(X_5\). The earlier \(X_5\) feed rows from \(Y_1,Y_2,Y_3\) retain their support.
4. In \(K_4\), keep the \(Y\)-axis to \(T\) and select both the retuned old \(Y_4\) wires and the feeder wires ending at the physical \(q_i\), using the actual preceding germs at \(p_i\). The fifth feeder uses \(P_{54}\) as its proxy. The joint support rows for the feeders are tested independently of the rows for \(T\).
5. In \(K_5\), the old paths from \(P_{54}\) to \(T,q_5\) share the same actual initial germ toward its \(K_3\) crossing. A single \(P_{54}\) guard extends both to \(X_5\); the unchanged rows give the other old \(X_5\) distances.
6. In \(K_6\), select all five \(q_i\) guards and the axial \(T\) guard, all in the true retained plane. This yields the five exact target lengths to \(U\) and extends the axial geodesic by \(\epsilon\).

The [directed Q54 replay](../experiments/check-r108-common-five-near-four.mjs) uses the actual reflected intersections and reconstructs the physical tapes. New physical arms exceed \(2.94785\cdot10^{-8}\); the last axial support exceeds \(4.1720\cdot10^{-13}\). The preceding new feeder support minimum exceeds \(2.27931\cdot10^{-8}\). These margins allow common short positive guard lengths. The checker verifies the inequalities but is not a Lean formalization of the whole construction.

## Signed marks

The initial obtuse germ at the origin is unchanged. Copy \(X_5\) across the retained positive \(Y\)-segment, then copy \(U\) across the whole signed \(X\)-diameter using evenness and convexity for its projection. The two diameters have lengths \(10\) and \(8+2\epsilon\). As in R102, canonical priced hull retention transports the intervening axial marks. There are \(55+55=110\) same-axis pairs and \(100\) cross-axis pairs. The result asserts neither a uniformly spaced five-level cross nor a realization of the full hyperbolic plane.


## Nearby radii and a larger explicit instance

For every sufficiently small \(\epsilon>0\), the construction also gives its own 21-mark spectral point. In the formulas above use \(\delta_i/\epsilon\to\partial_2 h(i,4)\) and \(B_i=\epsilon((\delta_i/\epsilon)^2-|v|^2)/(2J_i)\). Work with the scaled coordinates \((q_i-T)/\epsilon\), not the physical contacts that coalesce at \(T\). These formulas extend continuously at zero. The [zero-limit replay](../experiments/check-r108-reflector-zero-limit.mjs) certifies the strict signs at the limit, in particular earlier support above \(2.27975\cdot10^{-8}\), scaled axial support above \(8.34403\cdot10^{-6}\), and positive separation of the scaled contact positions. If \(q_i-T=\epsilon(v-a_i b_i')\) with \(b_i'=u_i+(\epsilon/\ell_i)v\), its two physical arms have lengths \((\ell_i-\epsilon a_i)|b_i'|\) and \(\epsilon a_i|b_i'|\), respectively. Both are positive for small positive \(\epsilon\), and the limiting lower bound for \(a_i\) controls the second after dividing by \(\epsilon\). The exact reflector equality is unchanged. The finite probe lengths can be chosen separately for each positive \(\epsilon\). This proves a nonquantified interval, not that every point up to a specific numerical bound has been certified.

The same formulas and fixed construction parameters also give the **explicit** fifth \(Y\)-radius \(4.00014\), independently of the nonquantified interval result. Its [physical-tape replay](../experiments/check-r109-fifth-radius-4p00014.mjs) has minimum real arm above \(8.25557\cdot10^{-5}\), prior feeder support above \(1.04429\cdot10^{-8}\), and final actual axial support above \(1.17035\cdot10^{-9}\). These are the same joint selection and two unequal copies, freshly carried out for that radius. No maximal radius is asserted.


The [centered interval replay](../experiments/check-r109-uniform-near-four.mjs) quantifies a continuous interval: it covers all \(0\le\epsilon\le10^{-4}\) with 122 accepted closed boxes. It bounds the divided difference \((h(i,4+\epsilon)-h(i,4))/\epsilon\) using a cubic Taylor remainder for \(h\), including its derivative by integrating \(u\,\partial_2^2 h(i,4+u\epsilon)\) on \([0,1]\). The centered interval derivative enclosures certify every sign on each box, not only at the sampled centers. The scaled contact separation stays above \(0.00083288\), the prior feeder support above \(1.10012\cdot10^{-9}\), and the last scaled axial support above \(8.34403\cdot10^{-6}\). Consequently every \(0<\epsilon\le10^{-4}\) has a common spectral point of its own. The zero endpoint is only the limit; at zero it would not give distinct marks. The separate \(4.00014\) example does not imply continuation of this certified interval to that radius.


The same construction parameters give the stronger uniform interval \(0<\epsilon\le0.0001487\). The [extended centered replay](../experiments/check-r109-uniform-near-four-1487.mjs) covers the corresponding closed parameter box from zero with 347 accepted subintervals. The early feeder support remains above \(1.05383\cdot10^{-9}\), the scaled axial support above \(8.34403\cdot10^{-6}\), and the scaled contacts remain separated. In contrast, at \(\epsilon=0.000149\) the [fixed-parameter crossing control](../experiments/check-r109-frozen-first-bank-overrun.mjs) places the first required reflector hit beyond its actual old bank, on the extension of the chord. The signed remainder is below \(-0.09111\) in physical arm-length coordinates. This rejects that fixed construction at the last value, not the hyperbolic target or a different selection, and it does not prove maximality of the certified interval.
