# Regular small scale: what the omitted-sibling obstruction uses

This companion checks the assumptions and the boundary of the both-orientations result. It concerns literal Euclidean-book distances and one curvature \(-1\) hyperbolic distance table, not spectral prices. There are eight labels in four open pages of sizes \(3,2,2,1\); the only wire not required to match joins two triple-page labels \(p,q\). The third mark in that page is \(T_0\).

## The small-scale regime

Let \(\varepsilon\to0\). Fold the exterior pages against the triple page in a single planar frame. After dividing coordinates by \(\varepsilon\), assume the following.

* The two omitted siblings have distinct limits strictly on the triple side of the limiting spine. Their normalized perpendicular distances from the spine therefore stay bounded below.
* The five exterior labels have distinct limits on the spine. Their physical depths are \(O(\varepsilon^2)\), and there exist two labels in different exterior pages whose depths divided by \(\varepsilon^2\) both stay bounded below by positive constants.
* The normalized \(T_0\) has a bounded limit. It may coincide in that limit with any other label, and it need not have positive limiting depth or a nonzero raw ordinate relative to the omitted sibling chord.

There is no rate assumption on convergence of the normalized positions or on the convergence of the spine. In particular, the hypotheses do not require the omitted hyperbolic length to have any prescribed relation to the omitted book length.

## Why changing the reference chord works

Use an exact exterior double \(A,B\) as anchors. In their current folded chord frame, write the normalized book coordinates as \(v_i=(x_i,y_i)\). In the current hyperbolic logarithm chart about \(A\) directed toward \(B\), write the normalized coordinates as \(V_i=(X_i,Y_i)\). The anchor separation in both frames is \((d,0)\), with \(d\) bounded away from zero. Every anchor feed is exact. Its book squared length differs from the ordinary folded squared length by at most \(O(\varepsilon^4)\): the only possible extra term is \(4H_iH_j\) for two exterior labels, where \(H_i,H_j=O(\varepsilon^2)\) are their physical page depths. The uniform small-distance expansion for logarithm coordinates, after division by \(\varepsilon^2\), consequently gives
\[
 |V_i|^2-|v_i|^2=O(\varepsilon^2),\qquad
 |V_i-(d,0)|^2-|v_i-(d,0)|^2=O(\varepsilon^2).
\]
Their difference implies \(X_i-x_i=O(\varepsilon^2)\), and \(Y_i^2-y_i^2=O(\varepsilon^2)\). The chord tends to the limiting spine because it joins two labels with distinct limits on that spine. Thus the normalized ordinates of \(p,q\) are nonzero and of the same sign in the book. Their absolute hyperbolic ordinates differ from their absolute book ordinates by \(O(\varepsilon^2)\). This last estimate is used only for the positively guarded siblings; no square root is taken across a vanishing ordinate.

## Opposite sibling signs in the hyperbolic chart

Reflect the hyperbolic chart so that \(P\) has the sign of \(p\). If \(Q\) has the opposite sign to \(q\), exact direct feeds from \(p\) to any other label \(i\ne q\) yield \(Y_i-y_i=O(\varepsilon^2)\): in the squared-length comparison the norm terms and the longitudinal product are already controlled, leaving the transverse term \(-2y_p(Y_i-y_i)\). The analogous \(q\) feed gives \(Y_i+y_i=O(\varepsilon^2)\). Consequently the remaining six labels have transverse ordinates \(O(\varepsilon^3)\) in physical units in both charts. This conclusion uses division by the guarded ordinates of \(p,q\), not by the actual exterior depths.

Put \(\beta_i=(X_i-x_i)/\varepsilon^2\). For any two of those six labels the difference of squared H length and squared *folded* length is
\[
 2\varepsilon^4(x_i-x_j)(\beta_i-\beta_j)+o(\varepsilon^4).
\]
The transverse Euclidean part is \(O(\varepsilon^6)\), and the curvature term is also \(o(\varepsilon^4)\), since the normalized transverse ordinates tend to zero. All five \(T_0\)-exterior wires are direct, and the exterior limits are distinct. Pass to limits of all \(\beta_i\) and of the bounded rescaled depths. A direct feed makes \(\beta_i-\beta_0\to0\) at every exterior label except possibly one \(k\) with the same limiting longitude as \(T_0\). If \(k\) has a same-page mate, its exact within wire to that mate gives the same convergence. If \(k\) is the singleton and its limiting correction differs from \(T_0\)'s, its cross to each of the other four exterior labels has a nonzero limiting longitudinal discrepancy. Each must equal a nonnegative depth product, so all four other limiting depths are strictly positive. A cross between their two intact doubles then has positive depth product and zero longitudinal discrepancy, a contradiction. Thus all exterior corrections agree in the limit. The cross between the stipulated guarded depths still requires an order-\(\varepsilon^4\) error bounded below by a positive multiple of that order, whereas its longitudinal discrepancy now vanishes.

## Same sibling signs in the hyperbolic chart

The two sibling coordinates now match their book coordinates to \(O(\varepsilon^2)\) in the scaled chart. Their lengths differ by \(O(\varepsilon^3)\), because their leading folded gap is positive. Renormalize by a positive limiting factor and pass to a subsequence, writing the widths as \(\varepsilon L\) and \(\varepsilon L+\varepsilon^3\alpha+o(\varepsilon^3)\). This is a derived scale for the omitted wire, not an assumption.

Use the omitted sibling chord as the new horizontal axis. For a limiting point \(v_i=(x_i,y_i)\) with \(y_i\ne0\), the signed coordinate expansion from its two exact feeds has normalized horizontal correction \(\varepsilon^2\delta_{i,x}\), where
\[
 \delta_{i,x}=\alpha(1-x_i/L)+L y_i^2/6,\qquad D_i=\delta_{i,x}/y_i.
\]
The limiting order-\(\varepsilon^4\) squared defect from folded length is
\[
 \det(v_i,v_j)\bigl[2(D_i-D_j)+\det(v_i,v_j)/3\bigr].
\]
The divisor \(y_i\) is used only at nonzero limiting ordinate. The limiting spine misses each omitted anchor; therefore it meets their axis in at most one point, and at least one of the two exterior doubles is regular at both endpoints. If \(\alpha=0\), that intact within-page equation has nonzero defect
\(\det(v_i,v_j)\det(v_i-(L,0),v_j-(L,0))/3\), a contradiction. Thus \(\alpha\ne0\).

No ordinate or scaled distinctness guard on \(T_0\) is needed. If its limiting ordinate in this chart were zero, its direct feed to a regular exterior label would imply \(Y_0-y_0=O(\varepsilon^2)\), since its horizontal error and squared norm discrepancy are already controlled and the transverse coefficient has a nonzero limit. Together with the horizontal estimate, this bounds its normalized correction \(\delta_0=(V_0-v_0)/\varepsilon^2\), so take a convergent subsequence. The two anchor feeds give \(x_0\delta_{0x}=0\) and \((x_0-L)(\delta_{0x}-\alpha)=0\); their respective quartic curvature contributions vanish at the axial limit. As \(\alpha\ne0\), only \(x_0=0,L\) are possible. At \(x_0=0\) the second feed gives \(\delta_{0x}=\alpha\). Compare the quartic defect of each retained \(T_0\)-to-regular-exterior feed with that of the corresponding exact first-anchor feed. Their limiting difference is \(-2v_i\cdot\delta_0\), so \(\delta_0=0\) because two distinct regular \(v_i\) on the limiting spine span the plane as vectors from the first anchor. Contradiction. At \(x_0=L\) the first feed gives \(\delta_{0x}=0\). Comparing with the second-anchor feeds instead gives \((q_0-v_i)\cdot(\delta_0-\alpha e_x)=0\) for two spanning vectors, so \(\delta_0=\alpha e_x\), again a contradiction. These comparisons subtract the current quartic expansions before passing to the limit and do not divide by a coalescence rate.

At least three of the remaining \(T_0\) tests now have nonzero determinant: at most one exterior point is axial, and at most one more lies on the radial line through the first anchor and \(T_0\). They make \(D_i\) affine along the spine at those three points. For a nonhorizontal spine, including a vertical one, \(y_i\) gives distinct affine coordinates along the line and the expression for \(D_i\) has a nonzero \(1/y_i\) coefficient. The coefficient is nonzero because \(\alpha\ne0\) and the line misses the second anchor. Multiplying by \(y_i\) gives a nonzero quadratic, so it cannot agree at three points. For a horizontal spine of ordinate \(h\ne0\), an exterior within-page equation instead gives \(\alpha=Lh^2/6\). The defect is then zero for every exterior pair, including the depth pair which strictly requires \(4H_iH_j\) at this order.

## Scope

Both sibling-sign possibilities are thereby excluded. The argument does not classify collapsed exterior longitudes, a coalescing omitted-anchor pair, a sibling approaching the limiting spine, inter-page products o(ε⁴), or a missing wire outside the triple page. It says nothing about finite configurations away from this limiting regime. Positive finite depths alone do not provide the lower bound on the rescaled depth product. In contrast, a limiting collision involving only T₀ is permitted: the proof uses its five direct feeds rather than a lower bound on its own separation.