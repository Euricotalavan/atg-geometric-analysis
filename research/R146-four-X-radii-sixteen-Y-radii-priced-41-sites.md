# R146: a fourth X magnitude on the sixteen-level Y grid

**Finite claim.** Under the same fixed-field planar price input as R81, R144 and R145, there is a single physical spectral price for
$$
 \{O, X_{\pm1}, X_{\pm2}, X_{\pm3}, X_{\pm4}\}
 \ \cup\ \{Y_{\pm j/2}:1\le j\le16\}
$$
with the exact perpendicular hyperbolic cross metric. This is 41 labels and all 820 distances. It does not price a fourth magnitude against the full Y line. In fact the frozen optical branch used here cannot do that; see Section 4 and the companion all-outer obstruction.

## 1. Four genuine bank contacts

For the old stages keep the already certified analytic R144/R145 banks: the first lower graph, the second upper graph and the third lower graph. Work in the same folded planar coordinates, with folded source $F_d=(-\log\cosh d,0)$ for $d=4$. These are coordinate recipes for a fresh finite selection; we do not ask to extend an arbitrary old spectral character.

For the chosen $Y_t=(t,0)$, let $H_d(t)=\operatorname{arcosh}(\cosh d\cosh t)$. Its terminal derivative fixes the actual first $K_1$ hit $q_1$ as in R144. The reflected unit ray $e_1$ from $q_1$ takes its first inward crossing $q_2$ on the old strictly concave $K_2$ upper graph. After actual tangent reflection, the ray $e_2$ from $q_2$ takes its first inward crossing $q_3$ on the old strictly convex $K_3$ lower graph. Both reflections point left in the coordinates used here. In each solve the directed residual is “old graph height minus ray height at its abscissa,” with root signs reversed between the two graphs. The exact checker verifies both signs, positive forward arm, the appropriate inward incidence and the leftward outgoing ray. The supporting line at such an entering contact prevents an earlier hit: its backward half-ray lies strictly outside the controller half-plane. At $t=0$ all earlier hits are exactly the shared old axial hits with unchanged reflections, not numerical endpoint solves.

Write $\ell_1=|Y_t-q_1|$, $\ell_2=|q_1-q_2|$, $\ell_3=|q_2-q_3|$, and $e=e_3$ for the unit ray after the third reflection. Set $D=H_d(t)-\ell_1-\ell_2-\ell_3$, $v=q_3-F_d$, and
$$
 N=v+De,\quad L=N\cdot e,\quad
 \rho=\frac{D^2-|v|^2}{2L},\quad
 p_4=q_3+\rho e .
$$
The runner checks $L>0,\rho>0,D-\rho>0$; the last inequality picks the *unsquared* branch $|p_4-F_d|=D-\rho$. The exact gradient of $p\mapsto |q_3-p|+|p-F_d|$ at $p_4$ is $N/(D-\rho)$. Consequently the single controller $K_4=\operatorname{conv}\{p_4(t)\}$ makes every prescribed contact minimize its detour iff every prescribed gradient supports all its vertices. Sufficiency is the convex first-order inequality; necessity follows by varying toward each vertex. The normalized gradient test in the runner rescales each $N$ by the positive $1/e^{-t}$.

For the earlier controllers the true reflection at the real contact gives its exact whole-controller lower bound, not a virtual route in the spectral space. In one unfolded plane both physical endpoints lie exterior to the supporting line, and the reflection of the incoming source lies on the other side from the outgoing endpoint. For a point in the controller half-plane, reflecting the incoming source can only decrease its distance to that point. The straight reflected chord then gives a lower bound and the true reflection contact gives equality. Earlier panels remain supported after incorporating all the other prescribed points on their certified old convex or concave graphs.

## 2. Exact grid ledger

The reproducible runner is [standalone Q54 replayer](../experiments/r146-four-X-magnitudes-sixteen-Y-grid-q54.mjs). Outward fixed-point integer Q54 cosh, sinh, log and square roots enclose the true formulas. Floats and secant iterates are only root bracket proposals; accepted signs, forward arms, denominators, supports and unsquared length branch use outward endpoints. The normalized length differences use the exact deflation $1+e_x=u(e_y/e^{-t})^2/(1-e_x)$, $u=e^{-2t}$; the old profile normalization is that of R144/R145. Root brackets are certified even when an earlier real hit is an interval input, and old graph parameter endpoints are bounded by the old proved monotone parameter branch.

At $t=0,1/2,\ldots,8$, all directed fourth supports pass. Safe downward-rounded lower bounds are
$$
 \begin{array}{c|c}
 \text{normalized strict support at distinct vertices}&0.0000018113755\\
 \text{fourth-hit and final straight arms}&0.7325260\\
 \text{old middle relay lengths}&0.81209585\\
 \text{appropriately signed normalized old incidence}&0.1983136\\
 \text{axial fourth contact past old }F_3&0.26747399.
 \end{array}
$$
The axial direction after $q_3(0)$ is precisely toward the actual $F_3$ position in the third new planar chart. Its desired remaining budget for $F_4$ is $|q_3(0)-F_3|+1$; at $F_3$ the folded last leg costs only $\log\cosh4-\log\cosh3<1$. The positive ellipse choice is therefore beyond $F_3$. The wire using $F_3$ instead of $q_3(0)$ as first focus has the same contact normal and exact length 1.

## 3. One price, not independent detour realizations

Call the actual planar charts $P_0,\ldots,P_4$, with $Y$ in $P_0$ and the physical $F_j$ introduced in $P_j$. Predeclare every future *physical* relay in its appropriate actual planar chart before the corresponding relative selection. At each stage keep the whole already selected finite old price and the new pure planar chart in a single common scale. Use the established finite relative multi-slot selection when moving more than one new label; its mixed folded family always lies in the one indicated actual old planar chart.

1. Across $K_1$, retain the earlier $Y\to F_1$, $Y\to q_2$ rows for $d=2,3$, and select the additional $Y_t\to q_2(t)$ row for $d=4$, guarded by the real $q_1(t)$. All folded endpoints are in $P_0$. The actual new $P_1$ contains the forthcoming $K_2$ relays.
2. Across $K_2$, establish $F_1\to F_2$ as $F_2$ appears, select the earlier $d=2,3$ rows, and select the actual $q_1(t)\to q_3(t)$ $d=4$ feeds via $q_2(t)$. Every folded endpoint is in actual $P_1$. Introduce $F_2$ and all forthcoming $K_3$ relays in the one actual $P_2$ pure chart.
3. Across $K_3$, establish the earlier $d=3$ rows making $F_3$ exact (including $F_2\to F_3$); select $q_2(t)\to p_4(t)$ via the true $q_3(t)$. Both folded endpoints of each mixed test are in actual $P_2$. Introduce $F_3$ and all $p_4$ labels together in one pure actual $P_3$ chart. The $q_2$ labels are old sites in $P_2$, previously shared at $K_2$, not shared at $K_3$.
4. Across $K_4$, the $q_3$ (previously $K_3$-shared) and $F_3$ sites are actual old $P_3$ labels, and the $p_4$ sites are the shared $K_4$ controller. Select the one new $F_4$ with all $q_3(t)\to F_4$ detours and the $F_3\to F_4$ axis guard at $t=0$.

The overlapping exact geodesic segments $Y_t\to q_1(t)\to q_2(t)$, $q_1(t)\to q_2(t)\to q_3(t)$, $q_2(t)\to q_3(t)\to p_4(t)$ and $q_3(t)\to p_4(t)\to F_4$ certify all bends of the same concatenation. It is a local geodesic, hence a global one in the CAT(0) geometric space. Its length is $H_d(t)$. No virtual mirror appears in a priced slot. The old axial positions are preserved and the new axial guard places $F_4$ correctly. In particular near $O$ the X-axis is still actual vertical in $P_0$ and the Y-axis horizontal. The same two signed copies as in R145 apply: first copy the far X label over the positive Y segment with nearest point $O$ and transport X fractions in the canonical priced hull; then the distance of the far Y label along the full X diameter is convex and even by that hull symmetry, so its nearest point is $O$ and the second copy supplies the Y fractions. This gives all 820 required wires at one price.

## 4. A separate exact failure off this grid

Keep the *literal frozen* analytic curves and the same canonical $d=4$ ray/ellipse rule, but try to include $t=1/4$ along with the axial $t=0$ contact. Both real entering roots and both unsquared final contacts still exist. The same Q54 runner encloses the normalized dot product
$$
 N_4(0)\cdot(p_4(1/4)-p_4(0))
 \in(-0.000004533181,-0.000004532827).
$$
This is a strict *negative* directional derivative of the axial detour, up to its positive normalization $D-\rho$. Any common convex $K_4$ containing both contacts has their connecting segment, so a small displacement toward the quarter contact strictly shortens the prescribed axial detour. This rules out that frozen common controller, not any fourth X magnitude in arbitrary spectral geometry or even a jointly retuned four-bank construction.

The more general origin obstruction for every $d>3$ with these frozen first three banks is given separately in [the all-outer frozen-origin obstruction](R146b-all-outer-frozen-fourth-origin-obstruction.md). Eventual good tail curvature is compatible with the failure at the origin and does not restore a cofinal branch.

The exact signs, shared relay placements and source-based pricing lift were independently checked. This is a finite theorem, not a fourth-radius continuum.
