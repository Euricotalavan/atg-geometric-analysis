# R147c: four X magnitudes, a genuine central interval, and both complete far Y rays

**Theorem (fixed-field scope as in R81/R145).** There exist \(\varepsilon>0\) and finite \(T>\varepsilon\) such that the hyperbolic perpendicular cross with the eight fixed marks \(X_{\pm1},X_{\pm2},X_{\pm3},X_{\pm4}\) and
\[
 \{Y_t:t\in[-\varepsilon,\varepsilon]\cup(-\infty,-T]\cup[T,\infty)\}
\]
has one compatible physical spectral price. The X magnitudes are exactly \(1,2,3,4\). The potentially missing bounded shells are \(\varepsilon<|t|<T\); neither an explicit cutoff nor the full Y line is claimed. All selections use the same admitted finite field, physical length unit and actual planar-support construction. This genuinely changes the upstream central contact geometry and does not preserve the frozen R145 central prices.

## 1. Free physical first interface and a certified central germ

The first controller \(K_1\) has **no priced terminal**. Near its axial hit its exposed lower arc is
\[
 y=r-mx+\tfrac12 k x^2,\qquad
 r=.04,\quad m=.18,\quad k=.123888.
\]
This is a strict convex germ, with derivative of the tangent angle in \(x\) equal to \(\gamma=k/(1+m^2)=.12\) at \(x=0\). The Y axis is the actual horizontal axis in the old \(P_0\). Use five successive controllers with true unfolded planar charts \(P_0,\ldots,P_5\); the terminal \(F_j=(-\log\cosh j,0)\) in its own physical chart \(P_{j+1}\) appears only at controller \(K_{j+1}\), for \(j=1,2,3,4\). Its folded coordinate is used only in the proper incoming chart for that selection.

For each prescribed \(H_j(t)=\operatorname{arcosh}(\cosh j\cosh t)\), choose the actual incident ray from \(Y_t=(t,0)\) with unit direction \((-H_j'(t),\sqrt{1-H_j'(t)^2})\). At \(t=0\) all first hits coincide with \(Q_1=(0,r)\), and all first reflections give
\[
 e_1=\frac{(-2m,-(1-m^2))}{1+m^2}.
\]
At this origin, since \(H_j''(0)=\coth j\), the first hit's abscissa derivative is \(1-r\coth j\). Its velocity is \(V=(1-r\coth j)(1,-m)\), and the first reflected angular derivative is \(2\gamma(1-r\coth j)-\coth j\). Unlike the frozen R145 topology, there is no constraint from placing \(F_1\) immediately after this first reflection.

Build the later contact curves consecutively. For source \(F_j\), follow the actual first inward roots at the already constructed earlier curves, reflecting at the true tangents. At \(t=0\) these roots are the older axial contacts and the outgoing ray at each is directed toward the preceding actual tip. This is checked geometrically by the optical normal: at a prior terminal contact attained before its remaining arm ends, the normal is proportional to the incoming unit direction minus the unit direction toward that terminal, so reflecting incoming across its tangent gives the latter unit direction.

For clarity the origin transfer used for each genuine earlier interface, with old graph slope \(s\), graph abscissa derivative \(x'_{\rm old}>0\), old tangent angular derivative \(\gamma_{\rm old}\), incoming ray \(e\), and forward arm \(\ell\), is
\[
 x'_{\rm hit}=\frac{V\cdot Je+\ell\omega}{s e_x-e_y},\quad
 V_{\rm hit}=x'_{\rm hit}(1,s),\quad
 \omega_{\rm out}=2\gamma_{\rm old}\frac{x'_{\rm hit}}{x'_{\rm old}}-\omega.
\]
Here \(J\) is positive quarter turn and \(\omega\) is the incoming angle derivative. The first formula is the actual differentiation of \(q_{\rm hit}=q_{\rm prev}+\ell e\) against \(Je\); the second reflection formula is ordinary planar tangent reflection. Signed denominators certify actual inward entrance, and positive hit and earlier graph abscissa derivatives place the new branches on the positive-parameter sides of the old curves.

After the last prior hit \(q\), let \(D\) be the length budget after subtracting the true preceding arms, \(e\) the reflected unit ray, \(v=q-F_j\), and define
\[
 L=D+v\cdot e,\quad \rho=(D^2-|v|^2)/(2L),\quad
 p=q+\rho e,\quad N=v+De,\quad
 M=q'\cdot Je,\quad W=M+\rho\omega,\quad C=M+D\omega .
\]
The positive \(L,\rho,D-\rho\) choose the actual unsquared ellipse branch. The terminal gradient is \(N/(D-\rho)\). Reflection stationarity and the chosen \(H_j'\) at the Y endpoint give \(D'=-q'\cdot e\), so \(N'=CJe\), \(N\cdot p'=0\). In particular the graph abscissa derivative is \(-N_yW/L\) and its tangent angular derivative is \(LC/|N|^2\). Thus for an upper graph \(N_y<0,W>0,C<0\) are sufficient, and for a lower graph \(N_y>0,W<0,C>0\) are sufficient.

The [exact outward Q54 checker](../experiments/check-r147c-retuned-five-bank-origin-q54.mjs) (`node experiments/check-r147c-retuned-five-bank-origin-q54.mjs`) verifies the following origin data. Digits here are display only; every listed and required strict sign is checked with minimum certified margin exceeding \(0.00702\) across the four rows. The script also verifies prior inward incidences, ordered axes, positive entrance derivatives, all relevant positive arms, the rightward normal \(N_x>0\) and that each new axial interface is beyond the preceding X tip.
\[
\begin{array}{c|r|r|r|r|r}
\text{controller}&p_y&N_x&W&C&p_x'\\\hline
 K_2&-.40466727&.09902686&.43240022&-.09473622&.48201417\\
 K_3& .16892994&.33857350&-.19861873&.23797941&.32619172\\
 K_4&-.08665989&.00702931&.07174181&-.01220581&.39977987\\
 K_5& .02425280&.00866912&-.01878565&.06510918&.21309968
\end{array}
\]
Analytic implicit first roots extend this origin tape to some common interval \(0\le t\le\varepsilon\). More precisely, construct the four analytic contact curves in order, with previously constructed local arcs allowed somewhat larger parameter windows than later terminal \(t\). The strict hit signs ensure all used earlier parameters are nonnegative for \(t>0\), and by continuity a small final \(\varepsilon>0\) puts every such parameter in its certified local domain. Exact upper/lower curvature on these local intervals implies all supports **within** the center. The old-graph supporting line at any strictly inward hit excludes all earlier points of the ray, ensuring true first entry. This is an open sign argument with exact data at zero, not a floating extrapolation to a guessed interval.

## 2. An independent analytic far tail using the same sources and folded coordinates

At large \(t\), choose the first controller's lower contact graph from the old one-source optical curve with **auxiliary parameter** \(a_0=1/2\). Its terminal \(F_{a_0}\) is not a prescribed physical output and no mixed wires to it need be selected. This tail and the free central \(K_1\) germ will only be combined by actual support inequalities below.

Put \(u=e^{-2t}, w=e^{-t}, \tau=1/(1+t)\), and \(\xi=x-t\). For a source \(d\) with \(k_d=\tanh d\), the terminal budget \(H_d(t)\) is \(t+\log\cosh d+uE_d(u)\), with \(E_d\) analytic and \(E_d(0)=k_d^2\). On the auxiliary first curve its own parameter \(s\) satisfies \(p_{1,x}(s)-s\to-1/2\), \(p_{1,y}(s)/e^{-s}\to k_{a_0}\), and its tangent slope divided by \(e^{-s}\) tends to \(-k_{a_0}\). These are the normalized one-source formulas used in R144: the radial ellipse arm tends to \(1/2\) and the incident vertical component divided by \(e^{-s}\) tends to \(2k_{a_0}\). They extend analytically in \((\tau_s,u_s)\) by the same deflated ellipse formula below.

For \(d=1,2,3,4\), the first inward hit parameter \(s=t+\delta\) therefore has corner equation
\[
 e^{-\delta}/(1-2\delta)=k_d/k_{a_0},\qquad 0<\delta<1/2.
\]
It has a unique strict root, by monotonicity and strict ratio \(>1\). Its horizontal arm is \(1/2-\delta>0\) and the inward upward-normal incidence divided by \(w\) tends to \(2k_d-k_{a_0}e^{-\delta}>0\). It yields a regular analytic branch of actual first hits via the normalized graph-minus-ray equation. After this reflection the limiting ray is
\[
 y/w=\sigma G(\chi-\xi),\qquad \sigma=-1,\quad
 G=4k_d\delta,\quad \chi=\delta-1/(4\delta).
\]
Both \(G,\chi\) strictly increase with \(d\). At its start \(\xi=\zeta=\delta-1/2\), the horizontal excess \(h=\zeta-\chi>0\). The deflated remaining budget
\[
 B=(D-(q_x+\log\cosh d))/u
\]
has limit \(2k_d^2\delta=G^2(1/4+h/2)\). This follows by subtracting the first ray's positive excess length over its horizontal lag, asymptotically \(2k_d^2(1/2-\delta)u\), from \(H_d-t-\log\cosh d\).

Here is the induction for every later tail. Suppose a branch ray after its latest real earlier hit has the displayed normalized form with sign \(\sigma\), \(G>0\), \(h=\zeta-\chi>0\), \(B=G^2(1/4+h/2)\). In the terminal ellipse write \(d_x=q_x+\log\cosh d\), \(E_y=e_y/w\) and \(e_+=(1+e_x)/u=E_y^2/(1-e_x)\). Its positive radius can be written without small cancellation as
\[
 \rho=\frac{B(D+d_x)-(q_y/w)^2}
 {2(B+d_xe_++(q_y/w)E_y)}.
\]
Multiplying numerator and denominator by \(\tau\) makes this analytic in independently compactified \((\tau,u)\) near \((0,0)\); its denominator at the corner is \(G^2\). Therefore the terminal radius tends to \(2B/G^2=h+1/2\), so \(p_x-t\to\chi-1/2\), \(p_y/w\to\sigma G/2\). Its graph is asymptotic to
\[
 y=\sigma A e^{-x},\qquad A=(G/2)e^{\chi-1/2}>0.
\]

To feed a more distant source through this newly constructed controller, use the latter source's \(G,\chi\), both strictly larger than the values defining \(A\). Its true inward tail hit has \(\xi=\chi-v\), where
\[
 ve^{-v}=(A/G)e^{-\chi},\quad 0<v<1/2.
\]
This is the unique smaller root, strictly simple with derivative proportional to \(G(1-v)>0\) in the graph-minus-ray equation, and inward incidence has the appropriate sign. The forward horizontal arm \(h+v\) is positive. Reflecting at the actual old graph gives
\[
 \sigma'=-\sigma,\qquad G'=G(1-2v),\qquad
 \chi'=\chi-v-v/(1-2v),\qquad h'=v/(1-2v)>0 .
\]
The deflated budget loses \(G^2(h+v)/2\), hence becomes
\[
 B'=G^2(1-2v)/4=(G')^2(1/4+h'/2).
\]
One can obtain the subtraction directly from \((\ell-\text{horizontal lag})/u=(\text{height change}/w)^2/(\ell+\text{horizontal lag})\); the angular reflection formula is the ordinary line reflection with the old actual tangent. Since \(v\) strictly decreases when \(G,\chi\) increase, both \(G',\chi'\) increase for the remaining sources. This completes the finite induction through \(K_5\).

All these are genuine tail curves, not just formal asymptotic tracks: at each step write the old graph parameter as \(s=t+\Delta\); then \(u_s=u e^{-2\Delta}\), \(\tau_s=\tau/(1+\tau\Delta)\). The simple normalized corner equation gives an analytic \(\Delta(\tau,u)\) by the implicit function theorem. Each normalized coordinate, tangent, positive arm and deflated budget extends analytically by the exact formulas just used, their denominators being nonzero at the corner. Positive forward arms and inward signs persist, and the terminal remaining arm is asymptotic to \(t\). Every tail curve is \(p(t)=(t+\alpha(\tau,u),w\beta(\tau,u))\) with \(p_x'\to1,\ p_x''\to0,\ p_y''/w\to \beta(0,0)=\sigma G/2\). Here \(\tau'=-\tau^2,u'=-2u\). The lower positive graphs and upper negative graphs have strict convexity or concavity respectively on sufficiently late tails, and the exact optical normals there support them. The same property holds for the positive auxiliary \(K_1\) graph.

## 3. Center-tail supports and one price

For each controller, every center contact lies a strict positive distance on the correct side of the horizontal axis: positive ordinate for a lower graph, negative for upper. Its inward gradient has strictly positive x-component. After restricting the center to sufficiently small compact arcs (which can differ at the five controllers), these sign margins can be made uniform. Every late tail point is inside each central supporting half-plane because its abscissa tends to \(+\infty\) while its ordinate tends to zero. Conversely the tail tangents extrapolated to the bounded central abscissas tend uniformly to height zero, since their slopes are \(O(e^{-x})\); the central points are strictly on the correct inward side. This gives **all cross-supports**, no interpolation across the gap. All used old tail relay parameters tend to infinity with \(t\); choose a single sufficiently large \(T\) and nested earlier graph tails so every retained relay belongs to its actual late curve. The finite earlier support argument at each actual reflection excludes any premature hit even after center-tail convexification.

For an arbitrary finite positive sample \(t\in[0,\varepsilon]\cup[T,\infty)\), take at each controller the convex hull of its finite actual required central and far contacts. Predeclare all true physical relays and the terminal and folded coordinates in the appropriate planar hosts. For a particular target path write \(q_0=Y_t\), \(q_i\in K_i\) at its real interface, and \(q_{m+1}=F_j\) for \(m=j+1\). At stage \(i\) jointly price the wires \(q_{i-1}\to q_{i+1}\) through \(q_i\), over all relevant paths, plus the axial tip-to-tip guard when needed. Each old source \(q_{i-1}\) is a physical point of the retained old plane \(P_{i-1}\) (previously shared if \(i>1\)). Each last or future relay \(q_{i+1}\) belongs to the new actual pure planar \(P_i\) chart, with its folded support in \(P_{i-1}\). The only shared points at this selection are in the current controller: in particular an earlier guard endpoint need not be shared here. Invoke the established finite relative multi-slot selector with the common planar input, keeping the whole earlier finite price and the new pure planar price at one physical scale. Neither a virtual mirror nor the auxiliary \(F_{1/2}\) is used as a priced source. Overlapping actual geodesic pairs make the complete concatenation a CAT(0) local-to-global geodesic of length \(H_j(t)\). At \(t=0\), the exact axial guards place all four actual tips in order along one X ray; it begins in the vertical direction in \(P_0\).

The R145 two signed-copy procedure applies without requiring mixed distances in the unused Y shells. The old Y segment from \(O\) to any far upper bound \(Y_R\) is an actual pure planar straight segment. The farthest X tip projects to \(O\) on it by the certified vertical initial segment and CAT(0) hinge comparison. First copy that X tip and transport the X fractions via the canonical priced hull. The Y distance along the resulting X diameter is convex and even by the retained canonical symmetry, so its projection is \(O\); now copy \(Y_R\) and transport the sampled Y fractions. Fixed-field common-physical-price compactness over cofinal finite dense samples then supplies the stated continuum subset and a single compatible physical price. No arbitrary CAT(0) gluing, no universal k-bank theorem and no entire-line coverage are used.
