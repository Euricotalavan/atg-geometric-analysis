# R150c. Explicit uniform widths for the three R149 detached shells

**Theorem.** Keep the R149 origin, five actual planar-controller architecture, all fourteen exact contact positions and jets at each of \(t_*\in\{1/10,1/5,9/40\}\), and the R147c asymptotic branches. The three positive shell intervals can all be retained with the **same explicit closed halfwidth \(\eta=0.0000011\)**, together with their negatives, a center neighborhood, and complete bilateral sufficiently late tails. One joint compatible physical spectral price gives the hyperbolic metric with the eight fixed \(X_{\pm1},\ldots,X_{\pm4}\), in the same fixed-field scope as R149. The finite convex support conditions for these same literal local graphs fail already at halfwidth \(0.00000115\). This last bound does not apply to changed graphs or alternative optical routes.

## 1. Whole-interval ray and slope bounds

Use [the R149 input table](R149-three-detached-Y-windows-one-four-radius-price.md) and terminal tips \(F_j=(-\log\cosh j,0)\). Every nonterminal germ is the exact quadratic through its certified shell position and tangent with the previously prescribed second derivative, including the two replaced \(K_1\) jets at each knot. No global interpolation of the auxiliary sample quadratics is assumed. Recompute the physical intersections for all \(t\in[t_*-\eta,t_*+\eta]\), on these actual local quadratics, using the inward square-root branch of R148b. The interval computation certifies positive discriminants and positive lengths, nonzero square-root denominators, strictly inward entrance and outgoing terminal lengths, the correct signed height and a strictly rightward inward normal. Unit initiating direction is the exact \((-H_j',\sqrt{1-(H_j')^2})\).

Along each branch differentiate the actual intersect-and-reflect recurrence of R148b and verify positive terminal \(p_x'\) and the alternating sign of
\[
 f''=(1+s^2)\frac{\gamma}{p_x'},\qquad
 s=-N_x/N_y,\qquad \gamma=\frac{(N\cdot e)(M+D\omega)}{|N|^2}.
\]
Here \(D,e,N,M,\omega\) are the actual final budget, incoming direction, terminal normal, \(Q'\cdot Je\), and angular velocity. The formula follows as in R148b from \(D'=-Q'\cdot e\) and \(N\cdot p'=0\). The analytic terminal graph is well-defined over the whole resulting \(x\)-interval because \(p_x'>0\). A prior relay does not need positive \(p_x'\) for its analytic root; only nonzero inward incidence is used there, and its \(f''\) is supplied by the fixed local quadratic. The band procedure bounds \(h_i=\eta \sup|p'_{i,x}|\) and \(K_i=\sup|f_i''|\) for each particular germ \(i\). A fixed origin point may be included with \(h_i=K_i=0\). The extrema used here are interval upper bounds, not derivative values at the knots.

## 2. A less lossy two-graph support bound

Within any one controller let \(\sigma=1\) for above-inward and \(-1\) for below-inward. For two distinct local germs \(f_i,f_j\), the true support margin divided by the magnitude of the normal's vertical component is
\[
 D(x,y)=\sigma[f_j(y)-f_i(x)-f_i'(x)(y-x)].
\]
Write \(x_0,y_0\) for base abscissas and \(D_0=D(x_0,y_0)\), \(d=|y_0-x_0|\), \(b=|f_j'(y_0)-f_i'(x_0)|\). The exact partial derivatives are
\[
 D_x=-\sigma f_i''(x)(y-x),
 \qquad D_y=\sigma[f_j'(y)-f_i'(x)].
\]
Move first \(x_0\to x\) and then \(y_0\to y\). Integration and the full-band bounds give
\[
 D(x,y)\ \ge\ D_0
 -K_i h_i(d+h_i/2)
 -h_j(b+K_i h_i+K_jh_j/2).
\]
This applies to **independently chosen** source and destination parameters, not only their equal-parameter diagonal. In particular the loss on close neighboring contacts carries their actual horizontal and slope gaps. Self-support along a single germ follows from strict convexity or concavity instead.

If this lower is too small, there is an exact closest-corner alternative. If every abscissa of \(i\) is below every abscissa of \(j\), and their slopes are ordered so \(\sigma(f_j'-f_i')>0\) everywhere, then \(D_x<0,D_y>0\); the support minimum is at the right end of \(i\), left end of \(j\). The reverse ordered row is analogous, using the same pair of nearest abscissas with the other support normal. The inequalities for abscissa and slope order follow from the center gaps and the interval bounds \(h_i,h_j,K_i h_i,K_j h_j\). To map the extreme abscissa to the correct \(t\)-endpoint, the code also verifies the sign of \(p_x'\) for whichever pair uses this rule. It then recomputes the true endpoint intersections directly, not by independent range arithmetic.

## 3. Exact bands, narrow frozen cutoff, and pricing

The standalone directed Q54 [checker](../experiments/check-r150c-quantitative-three-shell-intervals-q54.mjs) (`node experiments/check-r150c-quantitative-three-shell-intervals-q54.mjs`) certifies every whole-band optical sign in §1 and every ordered distinct-germ lower in §2 at the literal \(\eta=0.0000011\). Only two rows require closest-corner evaluation. Conservative exact lower bounds for normalized supports are
\[
\begin{array}{c|c}
\text{origin against shells (both directions)} & 0.000033405\\
\text{distinct germs within a shell}&8.225\cdot10^{-16}\\
\text{different shells (both directions)}&0.0000012927 .
\end{array}
\]
The interval \(x\)-separation among distinct window patches in one controller is \(>1.4735\cdot10^{-7}\), even after the two full \(h_i\) allowances. Strict origin support holds uniformly on the compact bands, so one can shrink the R147c central arcs while preserving all relevant paired supports. Shell signs and rightward normals are strict uniformly on the bands; all sufficiently late R147c tail normals support them, and conversely, by the same tangent-to-axis argument as R149. This may delay the tail cutoff.

As a separate true negative witness, at \(t_*=9/40\) take the actual first \(K_1\) contact of route \(F_4\) at \(t_*-.00000115\) and of route \(F_3\) at \(t_*+.00000115\). On the frozen local quadratics, the normalized supporting dot of the former against the latter is strictly less than \(-1.68\cdot10^{-15}\) by exact direct endpoint replay. Their tangents and both inward incidences are genuine. Thus any larger common band containing these same two required literal contacts fails the shared convex support test, irrespective of extra relays in the hull; this is not a general impossibility of a wider, reselected shell.

For each finite sample, take one hull per controller using **all** required actual contacts. Convex two-arm lower bounds and strict positive inward incidence across each actual route follow from the verified supports. Every future relay is preregistered at the appropriate pure planar input; the relative multi-slot construction of R149 prices all adjacent wires jointly. Their positive-arm overlaps give the exact full lengths by CAT(0) local-to-global, including the retained axial guards. Signed copies and fixed-field compactness are exactly those of R149. This establishes the claimed closed widths at one price. The bands do not touch; intermediate metric rows are not provided.

## 4. What geometric interpolation can and cannot give

For possible subsequent continuation, one can always join these finitely many ordered smooth strictly convex germs by a **single smooth strictly convex graph**, keeping slightly enlarged neighborhoods of all the verified compact pieces. For concave controllers negate the graphs. Indeed choose successive endpoints \((a,f_a,m_a)\), \((b,f_b,m_b)\) on the pieces facing one gap. The two strict supporting inequalities give
\[
 m_a < (f_b-f_a)/(b-a) < m_b.
\]
A curvature \(g>0\) on the gap must have total mass \(M=m_b-m_a\) and weighted first moment \(W=f_b-f_a-m_a(b-a)\) with weight \(b-x\). The displayed strict inequalities are exactly \(M>0\) and \(0<W<(b-a)M\). Start from a positive smooth curvature equal to the prescribed endpoint curvatures on tiny collars and with arbitrarily small mass elsewhere. Its two moments can be made arbitrarily small. Match the remaining mass and moment by adding positive multiples of two normalized nonnegative smooth bumps whose moments bracket the remaining ratio. Integrating twice with the left value and derivative produces the desired bridge, which matches both original graphs on the collars. Iterate over gaps, also to an eventual tail endpoint if desired. The strict cross-supports persist at a small enlargement because the pieces are compact and separated.

This smooth interpolation only connects the **physical controller graphs**. In the newly interpolated regions it does not enforce the prescribed mixed optical lengths. Furthermore a single real-analytic graph on a connected abscissa domain cannot preserve even the two open \(K_1\) quadratic patches with different second derivatives, by the identity theorem. Thus analytic interpolation of the exact frozen patches is not a route to a connected Y interval; genuine joint retuning of the contact curves or a new mechanism would still be needed.
