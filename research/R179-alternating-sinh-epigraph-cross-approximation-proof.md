# A simpler alternating-epigraph proof of the fixed-field hyperbolic-cross approximation

**Candidate theorem (independent review requested).** Fix a field admitting the Euclidean plane price in the adjacent-attachment lemma R145b. The entire perpendicular signed hyperbolic cross admits one compatible spectral price, conditional only on that cited lemma, the R144e sign-copy reduction and the R143b fixed-field limit theorem. No arbitrary price amalgamation is assumed. The basic construction approximates the positive quadrant of the two axes, not the ambient hyperbolic plane.

## Physical finite priced chain

Fix \(\Theta=\pi/2\), \(R>0\), and \(N\ge1\), with \(\delta=\Theta/N\). Use \(N+1\) genuine copies \(P_0,\ldots,P_N\) of the *same* admissible physical Euclidean price \(J\) with identical registered coordinates \((r,y)\). Between \(P_{i-1}\) and \(P_i\), take the compact convex controller
\[
K_i=\{(r,y):0\le r\le R,\quad \delta\sinh r/2\le (-1)^i y\le H\},
\]
where \(H>\delta\sinh R/2\). Convexity follows because \(\sinh r\) is convex on \([0,R]\) and changing the sign of \(y\) is a Euclidean reflection of the *set*, not an assumption of reflection invariance of \(J\). Every \(K_i\) has positive diameter, and the origin is shared in each attachment. Use only R145b Lemma 1 recursively; this retains every old price and supplies all actual adjacent-pair detour minima in one fixed-field host. Consecutive controllers meet at O, so do not apply the separated-chain theorem.

In \(P_0\) put \(X_a=(a,0)\); in \(P_N\) put \(Y_b=(b,0)\), \(0\le a,b\le R\). Each positive axis remains a true Euclidean interval based at the shared actual O; all same-axis and O distances are exact. For \(a,b>0\), minimize
\[
M_N(a,b)=\min_{p_i\in K_i}\sum_{i=0}^N|p_i-p_{i+1}|,
\quad p_0=(a,0),\quad p_{N+1}=(b,0).
\]
This is an ordinary finite compact minimization. At fixed \(r_i\) all adjacent \(y_i\) have alternating signs, so replacing \(|y_i|\) by \(\delta\sinh r_i/2\) never increases a leg. Thus a minimizer exists on the exact lower graphs, and the reduced cost is a minimum over \(r_1,\dots,r_N\in[0,R]\). Interior legs have
\[
L_i^2=(r_i-r_{i+1})^2+\delta^2((\sinh r_i+\sinh r_{i+1})/2)^2,
\]
and the first and last legs have \((a-r_1)^2+\delta^2\sinh^2 r_1/4\) and \((b-r_N)^2+\delta^2\sinh^2 r_N/4\).

If no \(r_i=0\), every actual leg has strictly positive length. At the minimizing route every intermediate contact minimizes the two adjacent Euclidean legs over its own \(K_i\), holding its two physical neighbors fixed. These neighbors belong to the actual adjacent pure planes by their seam registrations. R145b Lemma 1 prices that two-leg minimum exactly. Neighboring such geodesics overlap on a positive actual shared pure arm, and their union in the complete CAT(0) enlargement is an actual local geodesic, hence a global geodesic. This gives the exact physical mixed distance \(M_N(a,b)\) for that menu. This is a row-specific argument; no claim that every remote distance in the entire overlapping chain equals an unguarded length infimum.

## Convergence of the reduced minimum

Let \(d_\theta(r,s)=\operatorname{arcosh}(\cosh r\cosh s-\sinh r\sinh s\cos\theta)\). Then
\(\cosh d_\theta=\cosh(r-s)+\sinh r\sinh s(1-\cos\theta)\). The derivative of \(F(z)=\operatorname{arcosh}(z)^2\) on \(z\ge1\), including its continuous value at 1, is \(2\operatorname{arcosh}(z)/\sqrt{z^2-1}\le2\). Thus
\[
d_\delta(r,s)^2\le(r-s)^2+\delta^2\sinh r\sinh s\le L_i^2.
\]
For the first half-cell the analogous bound has \(\delta^2\sinh a\sinh r_1/4\) instead. If \(a=r_1\) the cost is no smaller. Otherwise the possible squared deficit between the hyperbolic distance and the actual first leg is bounded above by \(C_R\delta^2 |a-r_1|\) by the mean-value theorem. Dividing by their sum (at least \(|a-r_1|\)) gives additive deficit at most \(C_R\delta^2\); the second half-cell is the same. Assign angular stations \(0,\delta/2,3\delta/2,\ldots,(N-\tfrac12)\delta,\Theta\). The hyperbolic triangle inequality now lower bounds *every* route cost by \(d_\Theta(a,b)-2C_R\delta^2\), including contacts of radius zero.

For the upper bound, for fixed \(a,b>0\) use the hyperbolic geodesic between these polar endpoints. It lies inside the closed polar disk of radius \(R\) by distance convexity, avoids O because \(\Theta<\pi\), and has strictly monotone angular coordinate (nonzero conserved angular momentum \(\sinh^2 r\,d\theta/ds\)). Its radius \(r(\theta)\) is smooth with bounded derivative and positive minimum on its compact angular interval. Sample this geodesic at the listed stations. Then every consecutive \(|\Delta r|=O_{a,b}(\delta)\), and both the hyperbolic segment squared length and the corresponding reduced Euclidean chord square equal \((\Delta r)^2+\theta_{\rm step}^2\sinh^2 r+O_{a,b}(\delta^3)\), by Taylor expansion of \(F\) at 1 and smoothness of \(\sinh\). Each segment has length \(\ge c_{a,b}\delta\), including half-steps. Therefore replacing each segment by the corresponding true Euclidean leg costs \(O_{a,b}(\delta^2)\); summing yields \(M_N(a,b)\le d_\Theta(a,b)+O_{a,b}(\delta)\). This and the lower bound give convergence. Uniformity is needed only over a fixed finite menu, so the maximum of finitely many constants suffices. One could obtain bounded-window uniformity by pure-axis Lipschitz after pointwise convergence, but the finite-menu theorem already suffices.

Any route with some \(r_i=0\) costs at least \(a+b\), by total variation of radii. For \(a,b>0\) and \(\Theta<\pi\), \(d_\Theta(a,b)<a+b\), and the upper bound is strictly less than \(a+b\) for large \(N\). Thus a minimizing route has all \(r_i>0\). Its actual positive arms establish the exact row pricing described above. Use one \(N\) for the whole finite list of positive mixed pairs. O rows need no route and are already exact.

## Signed extension and fixed-field limit

For every finite mesh with endpoints on \([0,A]\) and \([0,B]\), take \(R\ge\max(A,B)\) and the common finite chain above; its pure positive axis feeds are exact and its simultaneous mixed error tends to zero. R144e is the sequential two-copy sign-extension theorem on actual true intervals; its error goes to zero for fixed windows as the auxiliary mesh is refined and the positive mixed error decreases. R143b then gives a single full compatible spectral space containing the entire signed complete cross with one fixed field. Nothing requires preserving one arbitrary old spectral character across \(N\); each finite menu has a genuinely jointly selected compatible price and the fixed-field limit supplies a new one. The result is not a Poincaré proof nor a full-plane embedding.

## Review gates

Independently check (i) R145b Lemma 1's same-J attachment and repeated-price hypotheses; (ii) true positivity of all physical legs and two-leg global minimization; (iii) endpoint error estimate and the sampled polar-geodesic upper comparison; (iv) source scope of the R144e/R143b reductions. No Lean formalization is claimed.

## Extension to every finite hyperbolic-plane menu (independent review requested)

Use the same registered alternating epigraph chain, now with total sector width \(0<\Theta<\pi\), \(\delta=\Theta/N\), and the pure positive radial rail in **every** page \(P_j\), labeling it by angular coordinate \(j\delta\). For any two different pages \(P_p,P_q\), restrict the product minimization to the actual contiguous subchain \(P_p,\ldots,P_q\). Parity reversal does not change its squared chord lengths; endpoint half-steps and interior full steps still have exactly the above formulas. The local-global argument takes place inside the *same* fixed-field complete priced host, not a separate price for each subchain. If two angular labels use the same page, their distance is the exact pure radial distance.

For a given finite set \(F\subset\mathbb H^2\), pick an auxiliary O on a geodesic line strictly separating all points of \(F\) to one open half-plane; such a line exists because \(F\) is bounded (e.g. move a line along a perpendicular geodesic beyond a containing ball). Orient the angular interval of that half-plane as \((0,\pi)\). The finitely many directions to points in \(F\) are contained in a closed subinterval of width \(<\pi\). Include a sector of some positive fixed width \(\Theta<\pi\) enclosing them with positive margin, and choose \(R\) larger than their finitely many radii. Round each direction to one grid angle. Moving a mark radially at its fixed radius along the angular arc of length at most \(\sinh(R)\delta\) changes any target distance by at most \(2\sinh(R)\delta\). For a pair of distinct original directions the limiting angle separation is strictly positive and \(<\pi\); the sampled geodesic estimates above remain uniform for all sufficiently large \(N\), since the angular/radial data of that pair stay in a compact neighborhood with positive radii and angle separated from 0 and \(\pi\). (Identical original directions round identically and use the exact same-page row.) The strict no-zero comparison likewise eventually holds simultaneously for all distinct-direction pairs because the finite original gaps \(a+b-d_\theta(a,b)\) are positive. Thus the entire finite set has one simultaneously priced approximation with error tending to zero.

Apply R143b to finite subsets of a countable dense subset of the complete hyperbolic plane, using the same admitted field for all witnesses. The auxiliary O and each finite chain may be reselected; the limit criterion depends only on the physical target distances and true common prices on each finite set. This proves an isometric embedding of the full curvature-minus-one hyperbolic plane in a compatible spectral space, **under the already audited admitted-plane R145b and fixed-field limit hypotheses**. No signed-copy step is required for this stronger corollary, because the auxiliary center moves from menu to menu. It remains separate from arbitrary sign or circular gluing of individual spectral prices.

This argument may also apply to some other polar warped metrics, but no such generalization or Poincaré implication is asserted here. No formal verification or novelty literature claim is made.
