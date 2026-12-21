# Unequal radii and nonmirror directions: an exact seven-point configuration

## Result

Take the unit cross \(O,X_\pm,Y_\pm\) along perpendicular geodesics in curvature \(-1\) hyperbolic plane. Add two positive-\(Y\)-side marks \(D_R,D_L\), with
\[
 (r_R,\cos\phi_R)=(.198,.706),\qquad (r_L,\cos\phi_L)=(.202,-.708),
 \qquad 0<\phi_R,\phi_L<\pi .
\]
These are unequal radii and genuinely nonmirror directions. The construction below realizes their 21 distances in one common-scale spectral point, under the same planar pricing and same-field hypotheses as [R123](R123-seven-marks-two-off-axis-directions.md). It generalizes the two-fold R123 geometry with asymmetric trapezoids, not a third off-axis mark.

## Common old gates and one scalar equation

Use \(L=\operatorname{arcosh}(\cosh^2 1)\), \(k=2-L\). Put \(\sigma_R=1,\sigma_L=-1\), \(c_R=.706,c_L=.708\), \(s_i=\sqrt{1-c_i^2}\), and
\[
 H_\pm(r,w)=\operatorname{arcosh}(\cosh1\cosh r\mp w\sinh1\sinh r).
\]
For each \(i=R,L\) define \(b_{i,\pm}=1+r_i-H_\pm(r_i,c_i)\) and \(b_{i,Y\pm}=1+r_i-H_\pm(r_i,s_i)\). Let \(B_i=b_{i,+}+b_{i,-}\), \(C_i=b_{i,+}^2+b_{i,-}^2\). For common \(X\)-cap \(t\) put
\[
 \rho_i=\frac{tB_i-C_i/2}{2t-B_i},\qquad
 x_i=\rho_i-b_{i,-}-\frac{\rho_i b_{i,-}}t+\frac{b_{i,-}^2}{2t},
 \qquad y_i=\sqrt{\rho_i^2-x_i^2},\qquad \ell_i=r_i-\rho_i.
\]
The old planar labels are \(O\), \(X_\pm^0=(\pm t,0)\), \(Q_i=(\sigma_i x_i,y_i)\). Let
\[
 H_{RL}=\operatorname{arcosh}\Big(\cosh r_R\cosh r_L-
    \sinh r_R\sinh r_L(s_Rs_L-c_Rc_L)\Big).
\]
Choose an exact zero of
\[
 \sqrt{(x_R+x_L)^2+(y_R-y_L)^2}+\ell_R+\ell_L-H_{RL}
\]
in \(t\in(.76577234055,.76577234058)\). The interval certificate gives strictly negative and positive endpoint values, respectively, and positive denominators and radicands throughout the closed bracket. All later strict inequalities are certified uniformly on this same bracket, so uniqueness is not required. The tails \(\ell_R,\ell_L\) are respectively larger than \(.00001335194\) and \(.00000975038\). As in R123, the choice of \(\rho_i,x_i\) matches the \(X\)-to-\(D_i\) wires with tails; \(t+\rho_i-b_{i,\pm}>0\) validates unsquaring. The scalar equation matches the \(D_R D_L\) wire. Thus these five old physical labels make the ten old distances exact.

## Two trapezoidal controllers, no symmetry assumption

Use local \(y\)-coordinate \(+y\) for the lower fold and reversed \(y\) for the upper one. The folded-tip radial lengths are \(\tau_+=.96,\tau_-=.99\), corresponding horizontal depths \(d_+=.735,d_-=.590\), and both trapezoids have extra depth \(h=.025\). Below, fix one fold and abbreviate \(\tau,d\). Write \(A=(0,-d)\), \(Z=(0,\tau-2d)\) in its local frame. For each flank switch \(x\) to \(\sigma_i x\) to express it in positive horizontal coordinates. In these coordinates the two old foci are \(F=(t,0)\) and \(Q=(x_i,\mp y_i)\), with \(-y_i\) for the upper fold and \(+y_i\) for the lower fold. Their targets are
\[
 D_X=\tau+t-k,\qquad D_Q=\tau+\rho_i-b_{i,Y\pm}.
\]
As in R123, the oriented two-circle intersection with these foci and radii chooses \(V_i=(-p_i,-q_i)\): for \(u=(Q-F)/|Q-F|\) take \(F+\beta u+\sqrt{D_X^2-\beta^2}Ru\), with \(R\) the counterclockwise quarter-turn and \(\beta=(D_X^2-D_Q^2+|Q-F|^2)/(2|Q-F|)\). The checker proves \(p_i>0\), \(\tau>q_i>0\), and
\[
 d_i^*=\frac{\tau^2-p_i^2-q_i^2}{2(\tau-q_i)}>d.
\]
The actual supporting side in positive local horizontal coordinates is
\[
 y+d=-m_i(x-b_i),\quad
 m_i=\frac{p_i}{\tau+q_i-2d},\qquad
 b_i=\frac{(\tau-q_i)(d_i^*-d)}{p_i}>0 .
\]
This is the **perpendicular bisector** of \(V_i,Z\). The tangent \((1,-m_i)\) is perpendicular to \(V_i-Z\); the formula for \(b_i\) makes the distances from \((b_i,-d)\) to \(V_i,Z\) equal. Returning to common local \(x\) determines the two side lines independently. Define the actual controller by
\[
 -d-h\le y\le -d,\qquad
 m_i(\sigma_i x-b_i)+y+d\le0 \quad(i=R,L).
\]
At depth \(a\in[0,h]\) its horizontal interval is
\([-b_L-a/m_L,\ b_R+a/m_R]\). This is a genuine convex trapezoid with nonzero top and bottom widths; \(A\) lies strictly inside its top edge. No independent wall fibers are implicitly identified. Its whole vertex set is in the same old Euclidean plane.

For each flank, the interval certificate finds \(Z,F,Q\) strictly exterior to the appropriate side line and \(V_i\) strictly interior. Both chords from \(V_i\) to the old foci cross that side at verified positive depths strictly less than \(h\); the crossed face points are therefore inside the actual finite side, not just its supporting line. Numerically enclosed depths for all eight chords lie in \((.0009916468,.0105188262)\), and all top intercept magnitudes exceed \(.000197613\). On a supporting halfplane, replacing \(Z\) by its reflected focus lowers distances from every point of the controller; the triangle inequality then gives a lower bound by the straight virtual chord. Each actual crossing attains this lower bound. All four old \(X,Q\) detours in each fold are thereby exact. The top line separately reflects \(Z\) to \((0,-\tau)\), and is crossed at the actual point \(A\) for both \(O\) and \(A\) itself. This yields exact \(O\)- and \(A\)-to-copy distances \(\tau\) and \(\tau-d\).

## One spectral extension and the final axial wire

As in R123, start with one genuine priced Euclidean chart containing all old planar labels, both trapezoids’ vertices and both folded sites, and predeclare their apex points. Apply the planar joint selection and then the full relative selection as detailed in [R123](R123-seven-marks-two-off-axis-directions.md#one-price-witness-not-two-separate-choices). For the first joint selection protect the planar host; for the second protect the entire first finite realization, including its new copied label. Each controlled tuple uses only points of the original retained Euclidean chart and its own six old targets \(O,X_\pm^0,Q_R,Q_L,A\). This uses preserved full prices, not a comparison of independent pairwise tables.

The selected new labels \(W_\pm\) satisfy
\(d(W_\pm,O)=\tau_\pm=d(W_\pm,A_\pm)+d(A_\pm,O)\).
Consequently their geodesics from \(O\) initially follow the two retained planar germs \(OA_\pm\), which are opposite. In the common CAT(0) realization, concatenation through \(O\) is geodesic, so \(d(W_+,W_-)=\tau_++\tau_-\). Finally, apply the Grenfell point-gluing result to the six positive tails \(1-t\) twice, \(\ell_R,\ell_L\), and \(1-\tau_+,1-\tau_-\). The final \(Y_+Y_-\) wire is exactly \(2\); the other ten wires incident to \(Y_\pm\) were obtained in the two separate stages of this same realization, and the ten old distances are untouched.

The exact outward checker [`atg-r124-asymmetric-two-off-axis-q54.mjs`](../experiments/atg-r124-asymmetric-two-off-axis-q54.mjs) verifies the intermediate-value bracket, tail positivity, circle branches, top-face intercepts, and all finite-edge incidences. A [second exact fixture](../experiments/atg-r124-asymmetric-two-independent-q54.mjs), with \((r,\cos\phi)=(.199,.709),(.201,-.705)\), uses a different finite bottom cut and tests both opposite vertices against each wall. The metric equalities follow algebraically; Q54 is not a Lean verification.
