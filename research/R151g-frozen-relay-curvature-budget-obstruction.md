# R151g. A common first-graph retune needs downstream changes at the outer shell

**Obstruction.** At the \(t_*=9/40=.225\) R149 knot, preserve the actual two first-controller contacts of routes \(F_3,F_4\) with their tangent slopes. Replace the original first-controller pieces by **any common convex \(C^2\) lower graph** between these two contacts. Suppose the \(F_3\) route throughout
\[
 [.225,.225002343]
\]
is still the optical construction with prescribed starting direction \((-H_3',\sqrt{1-(H_3')^2})\), the fixed R149 \(F_3\)-relay quadratic graphs at \(K_2,K_3\), and the same terminal ellipse for actual \(F_3\) on the upper \(K_4\) controller. Here “fixed” means both actual position and curvature data, and the real inward quadratic intersections are the designated branches. It is impossible to support all those terminal contacts in one upper convex controller. In particular this local interval cannot be filled just by retuning a common first graph under those downstream hypotheses.

This is not an obstruction to changed relay banks, movable axes, different routes, changes to the two base tangents, or a general spectral realization. It is different from [R150c's](R150c-quantitative-detached-shell-widths.md) direct conflict for the *literal frozen* first jets: here all first graph jets between knots are allowed to change.

## 1. Every abscissa in the first bracket is visited

Write the original auxiliary first quadratic at \(t_*\) as
\[
 f_0(x)=.04009356-.1798194x+.10573485\,x^2/2 .
\]
The exact first knots \(A=(a,y_a)\) from \(F_3\) and \(B=(b,y_b)\) from \(F_4\), and both tangent slopes \(s_a,s_b\), were generated on \(f_0\). In particular \(b-a>0.00000242275\) and
\[
 s_b-s_a=.10573485(b-a).
\]
For any allowed first graph \(f\), convexity gives \(s_a\le f'(x)\le s_b<0\) and \(y_b\le f(x)\le y_a\) for \(a\le x\le b\). No assumption that \(f=f_0\) elsewhere is needed.

Put \(k=\tanh3\). The exact first-ray relation for route \(F_3\) at \((x,f(x))\) is
\[
 G(t,x)=t-x-f(x)\sinh t/k=0.
\]
It follows by taking the ratio of the horizontal and vertical components of the specified unit incident direction. The interval bounds imply \(G_t=1-f(x)\cosh t/k>0\) and \(G_x=-1-f'(x)\sinh t/k<0\) on the whole rectangle. Since \(G(t_*,a)=0\), at \(t=t_*\) every other abscissa has \(G(t_*,x)\le0\). At the upper endpoint \(t_+=.225002343\) the exact value \(G(t_+,b)\) is positive, so every \(x\) in the bracket has \(G(t_+,x)>0\). Thus every \(x\in[a,b]\) is reached at a unique real \(t\); the right endpoint is reached at \(t_b\in(.225002342,.225002343)\) by the verified opposite signs there. The optics are local in angle at an actual first hit: the input direction has positive dot with the graph's inward normal, so the preceding open ray is outside that normal's supporting half-plane. No other point of the controller can be encountered earlier.

## 2. A curvature budget at the terminal graph

Use outward-directed Q54 intervals for all first positions \([a,b]\times[y_b,y_a]\), slopes \([s_a,s_b]\), and parameters \([t_*,t_+]\). The checker recomputes the **actual physical** \(F_3\) rays after the first reflection and the next two inward intersections. The two fixed relay quadratics pass through the exact R149 \(F_3\) hit and tangent in \(K_2\) and \(K_3\) with second derivatives \(-.17527266,+.44719275\). All projected early and terminal incidence/arm choices are strict. On an admissible common first graph the exact first hit satisfies the verified interval restrictions, regardless of its curvature.

At a first point, let \(u=f''(x)\). Coordinates, tangent, rays, earlier arm and last terminal data are independent of \(u\) once the actual point and slope are specified. The first hit velocity is independent of \(u\) as well; its reflected angular rate is affine in \(u\), with term \(2u x_{\rm hit}'/(1+s^2)\). At any later fixed relay, with tangent slope \(s\), incoming unit vector \(e\), incoming angular rate \(\omega\), old endpoint velocity \(V\), and positive arm \(\ell\), obtain
\[
 x_{\rm hit}'=\frac{V\cdot Je+\ell\omega}{(1,s)\cdot Je},
 \qquad V_{\rm hit}=x_{\rm hit}'(1,s),
 \qquad \omega_{\rm next}=\frac{2 f_{\rm relay}''x_{\rm hit}'}{1+s^2}-\omega.
\]
Here \(J\) is positive quarter turn. Thus all propagated \(V,\omega\) remain affine in \(u\), with exact formulas and with coefficients verified on the whole independent rectangle. At the terminal, with incoming ray \(e\), earlier contact \(Q\), unfolded focus \(F_3\), length budget \(D\), and final incoming arm \(\rho\), use the real terminal normal \(N=Q-F_3+De\) and \(L=N\cdot e>0\). Put \(M=Q'\cdot Je,\ W=M+\rho\omega,\ C=M+D\omega\). As in R148b,
\[
 p_x'=-N_yW/L,\qquad \gamma=LC/|N|^2.
\]
The first formula is the terminal abscissa derivative, and the second is the tangent-angle derivative. They use stationarity of the actual reflected prefix, \(D'=-Q'\cdot e\), not arbitrary affine extensions of the old price.

For every allowed first point and tangent, the directed Q54 runner checks
\[
 W(.1)>.12656,\quad \partial_u W>10,\qquad
 C(.1)>.054709,\quad \partial_u C>14.29 .
\]
It also checks \(N_y<0\) and \(L>0\) throughout. Consequently whenever \(u\ge .1\), \(p_x'>0\) and \(\gamma>0\). That would make the upper terminal graph strictly **convex**, contrary to its required concavity: points arbitrarily near that terminal contact lie above its tangent, so its actual inward supporting normal does not support them. Nonzero \(p_x'\) is proved in the prohibited case, not assumed of candidate retunings in general.

So \(f''(x)<.1\) must hold at every interior \(x\in(a,b)\). Integrating yields \(s_b-s_a\le .1(b-a)\), contradicting the fixed actual anchors and slopes. The proof needs only two anchored first rays and the downstream \(F_3\) routes; changes to additional \(F_4\) wires cannot remove this specific conflict if the stated hypotheses are maintained.

## 3. Verified, but only local, escape direction

There is a genuine first test for which downstream data to free. At the exact base \(F_3\) route, keep the original first curvature \(.10573485\) and change **only** the \(K_3\) relay's local quadratic second derivative from \(.44719275\) to \(.35\), keeping its actual position and tangent. It remains positively curved. This changes none of the finite point/tangent or incidence data. The same Q54 tape verifies that the actual resulting terminal jet now has \(W>.07969\) and \(C<-.03649\), the correct strict signs. Thus the wrong terminal curvature at that point is not intrinsically forced by the fixed \(K_1\) data once this deep relay is free. This test is a one-point jet repair, **not** a connector or an interval price. A separate construction [R151d](R151d-retuned-outer-connected-window.md) changes both downstream jets and certifies a closed outer interval.

**Reproducibility.** The standalone exact [runner](../code/atg-r151-frozen-relay-curvature-budget-obstruction-q54.mjs) (`node code/atg-r151-frozen-relay-curvature-budget-obstruction-q54.mjs`) reproduces R149's exact anchors and verifies the full independent box, the end-parameter signs, the two affine coefficients at the written threshold, and the separate one-point repair. It uses no floating root selection.
