# Finite-jet exact mesh criterion and an actual split-cluster aperture obstruction

These are two different statements. The first is a constructive sufficient bound for exact reselected grids on an **already physical** regular chart. The second shows why the current equal-hop split-lens proof cannot supply order-uniform, controlled contact charts merely by taking more lenses. Neither excludes a different common-price architecture or a degenerating contact parametrization.

## 1. Separate actual contacts without a linearization estimate

Let \(x(a,b)\) be the first-seam contact abscissa of a true regular matched chart on \([A,A+w]\times[B,B+w]\). Suppose its two partial derivatives each have constant sign and absolute value between \(\lambda>0\) and \(\Lambda\). No relation between the two signs is needed. Choose \(N\) equally spaced \(a_i\) in the horizontal interval with spacing \(w/N\). For each \(j=1,\ldots,N\) require \(b_j\) to lie in the middle half of the \(j\)-th consecutive \(w/N\) interval on the vertical rail. Write
\[
 C=3+\frac{\Lambda}{2\lambda},\qquad \eta=\frac{\lambda w}{16 C N^3}.
\]
The \(b_j\)'s may be chosen so that the \(N^2\) **true** baseline contacts differ by at least \(\eta\).

Indeed, with \(b\) restricted to its \(j\)-th interval of length \(w/(2N)\), each \(x(a_i,b)\) ranges over an interval of length at most \(\Lambda w/(2N)\). For one old column \(b_l\), its contact positions are spaced by at least \(\lambda w/N\). At most \(C\) such positions can lie within \(\eta\) of the current range (use \(\eta\le\lambda w/(4N)\)). Each old position excludes a \(b\) interval of length at most \(2\eta/\lambda\) by monotonicity and the lower slope bound. At most \(N^2 C\) intervals are excluded when choosing the new column, with total length at most \(w/(8N)<w/(2N)\). Within the new column the separation holds automatically. The resulting Y mesh is quasi-regular; no decreasing-width requirement arises here from second-order Taylor errors in the contact positions. This is a mesh-selection statement, not a separation bound for any given unshiftable grid.

## 2. Exact perturbation conditions, including margins and jet order

Fix a chart with \(K\) actual consecutive-disjoint planar seams, same admitted R145b pure-plane price on all banks and true axial guards. At each input in the rectangle, suppose parallel displacement of the first local graph by a scalar \(u\), for \(|u|\le u_0\), gives a smoothly continued stationary route in the known arcs, from the unique regular baseline branch. Denote its stationary value by \(F(a,b,u)\) and first contact by \(x(a,b,u)\); its tangential stationarity and strict inward gradients are assumed on this box of temporary local arcs. The required bounds are
\[
 \partial_u F\ge g>0,\qquad |\partial_u x|\le S \quad(S\ge1),
 \qquad \sup_{a,b}|F(a,b,0)-h(a,b)|\le E .
\]
The undisplaced first lower graph has curvature **as a graph second derivative** at least \(k>0\) on a fixed larger interval containing all these baseline contacts. Assume the baseline contacts are at least \(\zeta>0\) in abscissa from the boundary of that smooth interval. Let \(\rho>0\) be a vertical perturbation budget no larger than half the first seam's thickness there, its consecutive seam separation in ambient metric, and the available clearance at any retained true axial witness whose abscissa is in the modified interval. The last term can instead be omitted if all used axial witnesses are outside the modified interval. These are physical hypotheses about this actual host. The regularities in the fixed-order jet theorem ensure strictly positive such constants after shrinking a fixed order's local chart; there is no order-uniform claim.

Take \(\eta\) as in §1, or its minimum with \(4\zeta\), and a fixed smooth plateau bump \(\chi\) supported in \((-1,1)\) with \(\chi=1\) on \([-1/2,1/2]\). Set \(C_\chi=\max(1,\|\chi''\|_\infty)\). The following sufficient error budget permits exact mixed-grid correction:
\[
 E<g\min\left\{u_0,\rho,\frac{\eta}{8S},
                        \frac{k\eta^2}{32 C_\chi}\right\}. \tag{1}
\]
For each row, strict monotonicity of \(F\) in \(u\) gives a unique calibration with \(|u_{ij}|\le E/g\), by the intermediate and mean-value theorems. Its first contact moves by at most \(S E/g<\eta/8\). Apply all these displacements to the first graph with disjoint bumps of radius \(\eta/4\) centered at the baseline contacts. This places every calibrated first contact in its actual plateau. The new lower graph has second derivative at least \(k/2\) on its modified part; outside that part it is the old function. The upper fiber graph is unchanged, and the perturbations preserve nonempty vertical fibers, convexity, consecutive seam separation and the actual axial witnesses by the stated thickness and clearance budgets. The global support-plane verification is the one in the exact finite-grid theorem: all recomputed contacts have strictly inward actual gradients and hence minimize the joint convex length over the **entire** product of actual seams. R145b gives one compatible price, all mixed wire equalities, and the unchanged axial ones.

For a full degree-\(q\) mixed jet, write a validated box remainder as \(E\le H_q w^{q+1}\), absorbing the two-direction Taylor constants in \(H_q\). With the chart bounds just specified and the nonclipped choice of \(\eta\), the two nontrivial small-\(w\) conditions read
\[
 \begin{aligned}
 w^{q-1}
 &< \frac{g k\lambda^2}{8192\,C^2 C_\chi H_q}\,N^{-6},\\
 w^q
 &< \frac{g\lambda}{128\,C S H_q}\,N^{-3}.
 \end{aligned} \tag{2}
\]
Also require \(H_q w^{q+1}<g\min(u_0,\rho)\) and the original actual chart window. For each fixed \(q\ge2\) this gives \(w=c_q N^{-6/(q-1)}\) with \(c_q>0\) depending on the physical chart. For \(q=2\) this greedy-mesh bound is weaker than the quadratic-irrational regular-grid bound in R177, but for high fixed orders it improves the exponent and avoids the \(\varepsilon\lesssim N^{-2}\) restriction of linearized spacing. It is a **sufficient** width, not necessary or claimed optimal.

One honest hypothetical diagonal criterion is apparent from (2): if one could keep a common physical chart window with controllable margins, and \(H_q\) divided by each positive factor on the right of (2) and the \(g\min(u_0,\rho)\) budget were bounded by \(D^{q+1}\) for some fixed \(D\), then on sufficiently small fixed \(w<1/D\), \(q\) a sufficiently large constant multiple of \(\log N\) would work. One should additionally require that the clipped \(\eta\) not intervene, or count the positive arc buffer \(\zeta\) in the margin estimates. Such assumptions are not obtained from a fixed-order jet proof. The input window, as opposed to only jet coefficients at its center, is crucial.

## 3. A true geometric aperture constraint for the split-lens architecture

Here is an independent, elementary barrier that concerns actual **convex bodies**, not the arbitrary small disk radius chosen in a proof. Work in the first cap's orthonormal coordinates, with mixed contact \(P_1=0\) and first seam all in its inward support halfplane \(y\ge0\). Write \(Q=P_2\) for the next physical mixed contact and \(T=S_2\) for the next physical axial witness. The second seam contains the segment \([Q,T]\). In the same intermediate plane the two seams are disjoint. Assume
\[
 y_Q<0<y_T,\qquad \det(Q,T)>0.
\]
The line through \([Q,T]\) has equation \(x=X_*+\sigma y\), where
\[
 \sigma=\frac{x_T-x_Q}{y_T-y_Q},\qquad
 X_*=\frac{x_Qy_T-y_Qx_T}{y_T-y_Q}>0.
\]
Consequently every first-seam point \(Z=(x,y)\) with \(0\le y\le y_T\) satisfies
\[
 x-\sigma y<X_* . \tag{3}
\]
If not, \([0,Z]\) in the first seam meets that line at a height between 0 and \(y_T\), hence at a point of \([Q,T]\) in the second seam. This contradicts separated consecutive seams. In particular \(X_*\le(1+|\sigma|)|Q|\).

In the actual equal-hop, two-cluster higher-jet construction the first reflected outgoing vector points toward \(Q\), so \(y_Q<0\) by the strict first incidence. Choose tangent orientation with the orthonormal pair (tangent, inward) positively oriented. In original registered coordinates the first hop is almost rightward and \(S_2\) near the common O above the clustered contacts; hence \(\det(Q,T)>0\) in these oriented tangent coordinates too. The strict original O reserve at the first gate keeps \(y_T\) bounded below when the small tilt/split are chosen close to the original cap and \(S_2\) stays near O. The same choices keep \(|\sigma|\) bounded above. These uniform options do not require the \(S_i\)'s to stay a fixed distance apart. In a sequence of such uniformly near-original geometries, \(X_*\le C_*\epsilon\), where \(\epsilon=|Q|>0\) is the first hop. With \(K\) controllers there are \(K-2\) equal intracluster hops, and their total length is below \(J\); thus \(\epsilon<J/(K-2)\).

For the actual first contact \(Z(a,b)\), put \(\Psi(a,b)=x(a,b)-\sigma y(a,b)\). The first graph \(y=f(x)\) satisfies \(f'(0)=0\) at the cap. Exact lower-jet transfer, unchanged by later normal coefficients, gives the first-contact derivative
\[
 |\partial_a \Psi(A,B)|
 =\frac{\alpha(1-\ell\coth J)}{c_1}
 \ge \alpha(1-L\coth J)=:m_*>0,\qquad L=\tanh(J/2), \tag{4}
\]
where \(c_1\in(0,1]\) is the first incidence factor. Take the one-sided coordinate \(v=\pm(a-A)\) giving derivative \(\partial_v\Psi\ge m_*\) at zero, with \(b=B\). In any two-sided box this is an available direction. If \(Z\) stays in \(0\le y\le y_T\), \(\partial_v\Psi\ge m_*/2\) on \(0\le v\le w\), and the original cap contact is at 0, then (3) forces \(w<2X_*/m_*\le2C_*\epsilon/m_*\). More generally suppose the branch is defined and \(y\le y_T\) up to \(v_*=2X_*/m_*\). If \(|\partial_v^2\Psi|\le M\) there, then
\[
 \Psi(v_*)\ge 2X_* - 2M X_*^2/m_*^2 .
\]
Bound (3) forces \(M>m_*^2/(2X_*)\). A uniform bounded contact speed would guarantee \(y\le y_T\) on this \(O(\epsilon)\)-short interval, since \(y_T\) has a positive lower bound. Thus the same geometry with increasing \(K\) cannot keep a fixed two-sided chart with uniformly bounded physical first-contact first and second derivatives. The options are loss of width, growth of derivatives, quick escape from the aperture strip, or a geometry with different segment order/clearance. This is an actual geometric obstruction to *uniform nondegenerate control in this split-cluster branch*, not a theorem excluding fixed-width optical values, singularly compressed contacts, or a different many-controller architecture.

For the evenly split option there is also a transparent positive-margin loss before higher-order tuning: the first base curvature is \(k_1 c_1/K=O(K^{-1})\) for total first original-lens strength bounded on the near-original branch, and interior split angles of order \(1/K\) can give physical curvatures \(O(K^{-2})\). This by itself does not rule out a successful diagonal (polynomial margin losses might be acceptable under exponential approximation); it is the absence of a controlled physical window that is decisive for that proposed shortcut. No general inability to obtain a reselected family on a fixed rectangle is concluded.


## 4. Ordered axial guards themselves force the positive aperture height

The uniform lower \(y_T\) used in §3 is not merely an artifact of choosing the second guard near O. In the same uniformly near-original split geometry it follows for **any** ordered straight axial guards \(S_i\in OF\) satisfying the actual first/second seam hypotheses. This removes a possible escape involving moving both guards closer to the first tangent line while preserving that geometry.

Write \(P_1=0\), \(Q=\epsilon E\), \(\epsilon>0\), with \(E\) unit. Given the physical first support, \(y_O>0>y_F\), \(E_y<0\), and the chosen transverse orientation \(\det(O,F)>0\). For small near-original hops, \(\det(O-Q,F-Q)>0\) also holds. The folded O is above the almost-rightward hop, so \(\det(E,O)>0\). Write \(S_i=O+\tau_i(F-O)\), \(0<\tau_2<\tau_1<1\); \(S_1\) is in the first seam, hence \(y(S_1)\ge0\), and strict order then gives \(y_T=y(S_2)>0\).

Claim \(\det(E,S_2)>0\) is forced by disjointness. If \(\det(E,S_2)<0\), its affine dependence on \(\tau\) and \(\det(E,O)>0\) give \(\det(E,S_1)<0\). Thus \(Q,S_2\) are on opposite strict sides of the oriented line \(0S_1\):
\(\det(S_1,Q)>0\) whereas
\(\det(S_1,S_2)=(\tau_2-\tau_1)\det(O,F)<0\).
Conversely 0 and \(S_1\) are on opposite strict sides of the line \(QS_2\), since
\[
 \det(S_2-Q,-Q)=\det(Q,S_2)<0,\qquad
 \det(S_2-Q,S_1-Q)=(\tau_1-\tau_2)\det(O-Q,F-Q)>0 .
\]
The actual compact segments \([0,S_1]\) and \([Q,S_2]\) intersect, impossible. If \(\det(E,S_2)=0\), then \(S_2\) is a negative multiple of \(E\) because \(y_T>0>E_y\), so \([Q,S_2]\) contains 0, again impossible.

The axial line \(OF\) crosses the first supporting tangent at \(S_{\rm ax}=(x_{\rm ax},0)\), with \(x_{\rm ax}=\det(O,F)/(y_F-y_O)<0\). Put \(d_{\rm ax}=\det(E,S_{\rm ax})=-E_y x_{\rm ax}<0\). For \(T=S_2\) in the inward part of \(OF\),
\[
 0<\det(E,T)
   =d_{\rm ax}+\frac{y_T}{y_O}\bigl(\det(E,O)-d_{\rm ax}\bigr).
\]
Therefore \(y_T>y_O(-d_{\rm ax})/(\det(E,O)-d_{\rm ax})\). The right side has a strictly positive lower bound for fixed cap on a sufficiently small neighborhood of the original first reflection and O geometry, by the displayed strict signs at the limit. This argument still requires the two-controller cluster's chosen transverse orientation, preserved non-grazing reflection, and ordered **straight** folded guard crossings. It does not apply to a newly built broken O feed or a different ordering of charts.
