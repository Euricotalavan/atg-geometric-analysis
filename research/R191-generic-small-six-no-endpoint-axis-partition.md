# Small generic six-point tables defeat every endpoint-axis partition compiler

Fix six distinct Euclidean tangent vectors \(p_1,\ldots,p_6\in\mathbb R^3\) with no four lying in one affine plane. At a fixed origin of curvature \(-1\) H³ take \(X_i(\epsilon)=\exp_O(\epsilon p_i)\). For all sufficiently small positive \(\epsilon\), **none** of the fifteen true geodesics through two of the six labels passes the registered R188 finite hyperbolic-book product test for the other four labels and that axis. The same finite tables already **do** have compatible prices by the separate R188 small-pattern theorem; this is a limitation of the endpoint-axis partition construction, not a spectral nonrealizability or an arbitrary-axis obstruction.

Fix a pair \(a,b\), and project the other four Euclidean positions orthogonally to the affine complement of their straight line, then use the direction from that line to the point. All four resulting normal vectors are nonzero: three collinear sites could be supplemented by a fourth in one plane. Their four unit directions in the normal plane are distinct and no two antipodal: parallel or antiparallel nonzero projections for \(r,s\) would put \(p_a,p_b,p_r,p_s\) in a common affine plane.

For four distinct pairwise nonantipodal circle directions it is impossible that **all four** three-direction subsets contain 0 in their convex hull. Indeed let \(g_1,\ldots,g_4>0\) be their cyclic gaps. Under that assumption deleting any one direction merges its two neighboring gaps into one \(\le\pi\), because the surviving directions cannot fit in an open semicircle. The four merged-gap bounds sum to \(2\sum g_i=4\pi\), so all four are equalities. This makes alternate directions antipodal, a contradiction. One triple therefore lies in an open semicircle. Order it there, with two consecutive positive gaps \(a_0,b_0\) with \(a_0+b_0<\pi\). Its true normal half-squared chord coordinates \(v(\theta)=\sin^2(\theta/2)\) then violate the triangle inequality strictly:
\[
 v(a_0+b_0)-v(a_0)-v(b_0)
 =2\sin(a_0/2)\sin(b_0/2)\cos((a_0+b_0)/2)>0 .
\]

This Euclidean directional obstruction persists for the moving **actual** hyperbolic endpoint axis. In the hyperboloid coordinates about O,
\(X_i(\epsilon)=(1,0)+\epsilon(0,p_i)+O(\epsilon^2)\).
Let \(U_\epsilon=X_a(\epsilon)\) and take the spacelike unit tangent \(T_\epsilon\) at \(U_\epsilon\) to \(X_b(\epsilon)\). Precisely
\(T_\epsilon=(X_b-\cosh d_{ab}\,X_a)/\sinh d_{ab}\);
the local hyperbolic metric gives \(d_{ab}/\epsilon\to\|p_b-p_a\|\), so
\(T_\epsilon\to (0,e_{ab})\) with \(e_{ab}=(p_b-p_a)/\|p_b-p_a\|\).
The literal common normal projection of \(X_i\) to the Lorentz orthogonal complement of that axis is
\[
 X_i+\langle X_i,U_\epsilon\rangle_JU_\epsilon-\langle X_i,T_\epsilon\rangle_JT_\epsilon
 =\epsilon(0,P_{e_{ab}^\perp}(p_i-p_a))+o(\epsilon).
\]
For the expansion, \(X_i+\langle X_i,U_\epsilon\rangle_JU_\epsilon=\epsilon(0,p_i-p_a)+O(\epsilon^2)\); its pairing with \(T_\epsilon\) is the same as that of \(X_i\). Their unit normal directions, i.e. the projected vectors divided by their true positive Lorentz lengths, converge to the four directions used above. The actual Fermi radii and differences of feet vanish with \(\epsilon\), by the distance/fixed-axis projection bounds from their common point \(X_a\); hence \(A_{ij}\to1\), \(B_{ij}\to0\) in the R188 normalized book rows. Using their integral form
\[
 W_{ij}=\frac{\int_0^{v_{ij}} F'(A_{ij}+B_{ij}t)\,dt}
              {\int_0^1 F'(A_{ij}+B_{ij}t)\,dt},
 \qquad F(u)=(\operatorname{arcosh}u)^2,
\]
and \(F'(1)=2>0\), the \(W_{ij}\)'s converge to the obstructing Euclidean \(v_{ij}\)'s. The strict violated triangle inequality for this pair's chosen triple persists. Every partition separation table and its convex hull satisfies each such inequality, so this particular endpoint-axis test fails. There are only fifteen pairs; take the minimum of their positive cutoff scales.

The obstruction concerns the **registered** R188 book formula once the actual axis is one of the table's endpoint geodesics. It says nothing against other metrics for the factors, an unrelated auxiliary geodesic, or independent constructions, and is consistent with the exact open six-site family at other scales and normal configurations.


**Review status.** Independent analytic review passed on the proof and exact construction scope; not Lean-formalized.
