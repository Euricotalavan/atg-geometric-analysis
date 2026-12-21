# R92 — Fifteen points: a fourth radius on one axis

The perpendicular hyperbolic cross with signed radii \(1,2,3,4\) on the \(X\) axis and \(1,2,3\) on the \(Y\) axis is realizable in one scaled spectral point: 15 sites, all 105 distances. The proof uses the same geometric price inputs and admitted finite prime fields as [R90](R90-thirteen-mark-cross.md). This does not add radius 4 on the \(Y\) axis and does not assume an arbitrary previously chosen full R90 price can be extended.

## A third controller, with two extra earlier wires

Use the exact geometric parameters of R90 without retuning, in its folded \(AB\)-coordinate frame. Write \(E_3\) for the third ellipse contact in \(K_1\), \(P_3\) for the \(X_3,Y_3\) ellipse contact in \(K_2\), and \(W\) for the folded coordinate of \(Y_3\). The new folded outer point is
\[
 T=X_3+(\cos184.509^\circ,\sin184.509^\circ).
\]
Its ray is bent *in the folded reference plane*; it continues the actual axial geodesic after the new page is attached.

Let \(F_1=E_3,F_2=Y_2,F_3=P_3\). The off-page portions of the desired routes are
\[
 \ell_1=|Y_1-E_3|,\qquad \ell_2=0,\qquad \ell_3=|W-P_3|.
\]
The first norm is taken in the first old page, the last in the second new page; the registries preserve these lengths. In the R90 cap coordinates choose \(Q_i\) on the ellipse with foci \((F_i,T)\) and level \(h(4,i)-\ell_i\), at focus-frame angles \(271.63^\circ,243.65^\circ,199.07^\circ\). The new shared controller is
\[
 K_3=\operatorname{conv}(X_3,Q_1,Q_2,Q_3).
\]

Before choosing the first or second price point, add two mixed prescriptions to the R90 lists. In the first selection prescribe \(Y_1\to Q_1\) via \(E_3\); in the second prescribe \(Y_3\to Q_3\) via \(P_3\). Their exact detour lengths are \(\ell_i+|F_i-Q_i|\): the gradient of each corresponding distance sum at its indicated portal strictly separates the other vertices of the earlier controller. Include in advance the finite physical placements and all probes for the third fold in the retained planar cap. As in R90, apply the joint product and relative selection to the original enlarged list for each stage, not separately to individual wires after fixing an arbitrary spectral point. This retains all the previously specified actual prices and routes in the final selected realization.

## Four direct prescriptions, three geodesic continuations

For the third relative selection prescribe \(Y_2\to T\) via \(Q_2\) and three short \(2\varepsilon\) guards with \(\varepsilon=.005\). At \(X_3\), the probes are on the old direction toward \(X_2\) and the new direction toward \(T\). At \(Q_i\) for \(i=1,3\), the old direction is toward \(F_i\), and the new direction is toward \(T\). Each pair lies in the appropriate pure chart before the fold. The supporting normals of the two ellipses, which are positive multiples of the respective mixed distance-sum gradients, give exact routing through \(Q_i\) for these guards. At \(X_3\) use the gradient for the two opposing axial probes. As in R90, only the actual folded planar chart is used to obtain the joint wire-product bound, while the full host is retained by relative selection.

The [directed interval replay](../experiments/check-r92-fifteen-marks.mjs) verifies the support inequalities in all three selections. The least dot products for the four new guards/contact support normals exceed \(.00454243,.07040038,.20521813,.00411533\). The two extra support minima from the earlier sheets exceed .00144431 and .00008340, and the shortest used probe arm exceeds .10695. The detour ellipses are nondegenerate, as checked by their strictly positive semiminors and finite normal calculations.

The short guards certify exact local geodesicity at \(X_3,Q_1,Q_3\). Therefore the old \(O\to X_3\) ray continues one unit to \(X_4\) on the new page, and each of the corresponding \(Y_i\to Q_i\) paths continues to \(X_4\). The latter lengths are
\[
 \ell_i+|F_i-Q_i|+|Q_i-T|=h(4,i)\quad (i=1,3).
\]
The \(i=2\) distance was selected directly. This yields all 28 distances among the eight positive-quadrant sites.

## Copies at unequal outer radii

The initial obtuse angle of the two positive axes is unchanged. The closest point of the \(Y\) seam to \(X_4\) is still \(O\). Copy one outer endpoint over \([O,Y_3]\), so that \(d(X_{-4},X_4)=8\); the priced canonical hull gives all four negative \(X\) sites. Distance from \(Y_3\) on this entire \(X\) diameter is even and convex, so its nearest point is \(O\). Copy just \(Y_3\) across the \(X\) diameter to obtain the other \(Y\) outer endpoint at separation 6. The same canonical-hull argument gives \(Y_{-1},Y_{-2}\). These are the single-label copies and full controller retention of R90; the unequal terminal radii change only the two separations.

Two independent exact replays checked the third-stage conditions. This result is finite and scoped to the stated radii. It is not a theorem for the full four-radius cross, nor a full Lean formalization.
