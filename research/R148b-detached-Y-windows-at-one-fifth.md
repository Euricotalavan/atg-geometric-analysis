# R148b. A detached open Y window with all four fixed X magnitudes

**Theorem.** In the fixed-field and physical-price scope of [R147c](R147c-retuned-four-X-central-interval-and-bilateral-tails.md), there exist \(0<\varepsilon<1/5-\eta\), \(\eta>0\), and \(T>1/5+\eta\) such that the perpendicular hyperbolic cross with \(X_{\pm1},X_{\pm2},X_{\pm3},X_{\pm4}\) and all \(Y_t\) for
\[
 t\in[-\varepsilon,\varepsilon]\;\cup\;
 [1/5-\eta,1/5+\eta]\;\cup\;
 [-1/5-\eta,-1/5+\eta]\;\cup\;\{|t|\ge T\}
\]
has one compatible physical spectral price, with every distance exact. This is a joint reselection with the R147c central germ and analytic tail geometry. It neither preserves an arbitrary previously selected full character nor asserts any mixed distances in the remaining gaps.

## 1. Finite shell tape at the literal \(t_*=1/5\)

Use the same planar coordinates, signed controller order, axial origin and four terminal tips \(F_j=(-\log\cosh j,0)\), \(1\le j\le4\), as in R147c. Number the five controllers \(K_1,\ldots,K_5\); their inward sides alternate above, below, above, below, above. In the following numerical tape all finite decimals are exact rationals.

For the shell only, use an auxiliary quadratic at \(K_1\),
\[
 y=.03999-.17922x+\tfrac12(.10397)x^2.
\]
For terminal \(F_j\), let \(H_j(t)=\operatorname{arcosh}(\cosh(j)\cosh(t))\). Start the \(j\)-route at \(Y_t=(t,0)\) with unit direction \(e=(-H'_j,\sqrt{1-(H'_j)^2})\) and length budget \(H_j(t)\), using \(t=t_*\). The route meets \(K_1,\ldots,K_j\) at the earlier optical contacts before ending via a new terminal contact at \(K_{j+1}\). For each earlier controller intersect the incident ray with its auxiliary quadratic and reflect across the tangent. At \(K_2,K_3,K_4\) the auxiliary quadratic passes through the terminal contact already computed for the earlier source and has that contact's true tangent; its second derivative in \(x\) is respectively \(-.17946,+.45359,-.04230\). These three auxiliary quadratics therefore become available in order. They are used only to pick the finite shell data, not as global controller boundaries.

For explicit reproduction, if an auxiliary quadratic is \(f\), the old ray is \(Q+\ell e\), and \(y=f(x)\), define
\[
 d=f(Q_x)-Q_y,\qquad g=e_y-f'(Q_x)e_x,\qquad a=f''(Q_x)e_x^2.
\]
Select \(\ell=2d/(g+\sigma\sqrt{g^2-2ad})\), with \(\sigma=+1\) for above-inward and \(-1\) for below-inward. The checker verifies a nonzero denominator, positive discriminant, positive arm and strictly inward incidence. The formula solves the exact quadratic; the outgoing ray is its exact tangent reflection. Once arriving at the last earlier contact \(Q\), let \(D\) denote the remaining target length, \(v=Q-F_j\), and \(L=D+v\cdot e\). The terminal contact and its inward normal are
\[
 \rho=(D^2-|v|^2)/(2L),\qquad p=Q+\rho e,\qquad N=v+De.
\]
The checked \(\rho>0,D-\rho>0\) give the genuine unsquared equation \(\rho+|p-F_j|=D\). The gradient of this adjacent two-arm broken length, with the endpoints fixed, is \(N/(D-\rho)\); its dot with the incoming ray is positive because \(N\cdot e=L>0\).

The standalone outward-rounded Q54 [script](../experiments/check-r148b-detached-shell-at-one-fifth-q54.mjs) (`node experiments/check-r148b-detached-shell-at-one-fifth-q54.mjs`) also replays the unchanged R147c origin. The numbers of shell contacts at the five controllers are \(4,4,3,2,1\). For each shell contact \(p\) in each controller with inward normal \(N\), and that controller's origin contact \(p_0\) with inward normal \(N_0\), the script verifies
\[
 N_0\cdot(p-p_0)>0,\qquad N\cdot(p_0-p)>0.
\]
It separately verifies all ordered cross-supports \(N\cdot(p'-p)>0\) among distinct shell contacts in one controller. Those inequalities imply the contacts are distinct. Conservative lower bounds are: forward arm \(>.00655\) (including final outgoing arms), inward dots \(>.01049\), signed ordinate \(>.00643\), inward normal \(x\)-component \(>.00598\), every origin-shell support \(>.00002408\), and every distinct shell-shell support \(>1.7188\cdot10^{-12}\). No comparison of independently selected prices occurs.

## 2. Thickening a real finite tape to a detached window

At each nonterminal shell contact choose an analytic local quadratic graph with its verified value and tangent. Use the same correctly signed second derivatives as the auxiliary quadratics with exactly two exceptions: at the *distinct* \(K_1\) hits on routes \(j=3\) and \(j=4\), respectively use \(+.093\) and \(+.097\). Thus the two exceptions do not change any finite hit or tangent, and all nonterminal germs still have the correct strict graph curvature. Near \(t_*\), use these same genuinely placed earlier local graphs for the moving incident rays. The implicit intersection is analytic by strict inward incidence. Positive arms persist.

For clarity the terminal graph verification is on the actual propagated moving optical path, not the auxiliary endpoint interpolation. Write \(J\) for the positive quarter-turn. If \(V\) is the old physical ray origin's velocity, \(\omega\) the incident ray's angular rate, and a hit occurs at forward arm \(\ell\) on slope \(s\), the hit's abscissa derivative is
\[
 x_{\rm hit}'=\frac{V\cdot Je+\ell\omega}{(1,s)\cdot Je}.
\]
The next velocity is \(x_{\rm hit}'(1,s)\) and the reflected angular rate is \(2 f''x_{\rm hit}'/(1+s^2)-\omega\). These follow by differentiating the ray intersection and the ordinary tangent reflection. Initially \(V=(1,0)\) and \(\omega=\cosh j\,\cosh t\,\sinh j/\sinh^2 H_j(t)\).

Along the reflected prefix all interior derivatives of accumulated length cancel since the sum gradient at each reflection is normal and the moving hit is tangent. The starting endpoint contribution \(-e_{\rm start}\cdot (1,0)\) is \(H'_j(t)\). Hence \(D'=-Q'\cdot e\) at the last incoming ray. Put \(M=Q'\cdot Je,\ W=M+\rho\omega,\ C=M+D\omega\). Then \(N'=CJe\), \(N\cdot p'=0\), and \(p'\cdot Je=W\). The abscissa derivative and tangent-angle derivative are
\[
 p_x'=-N_yW/L,\qquad \gamma=\frac{LC}{|N|^2}.
\]
The Q54 enclosure gives \(p_x'>.2267\) for each terminal contact, with \(\gamma<-.09544,\ \gamma>.14148,\ \gamma<-.06123,\ \gamma>.02328\) in order. In particular the terminal graph is analytic, strictly concave or convex as required by its inward side. Every distinct shell contact now has its own legitimate local supporting graph, including the terminal contacts. The proof does not require those graphs to form a single analytic interpolation.

Shrink the moving-shell interval around \(t_*\) so the contacts remain in these local graphs. Within each graph, every tangent supports all its points by convexity or concavity; between distinct graphs all the verified strictly positive finite supports persist by continuity on small enough compact subarcs. The same argument with the verified two-way origin rows makes all shell arcs compatible with sufficiently small existing R147c central arcs. Their uses by earlier optical feeds are valid after shrinking the later parameter intervals, since their hits lie at the original central or shell points at the base parameter. There are only finitely many stages and branches, so the shrinking can be done jointly.

## 3. Retain far geometry and select one price

At each of the five physical controllers the central and shell compact arcs stay at a strict signed height and have strictly rightward inward normal, uniformly after shrinking. The R147c tail contacts tend to right infinity at height tending to zero, and their tangents extrapolate to height zero uniformly on the bounded central and shell domains. Thus all sufficiently late tail contacts satisfy all central and shell supports; and all central and shell contacts satisfy all sufficiently late tail supports. R147c gives the within-tail supports and positive inward optical relays. Increase \(T\) if needed so all earlier contacts for those late routes lie on retained earlier tail arcs. No metric or price is assumed in the gaps.

For any finite sample in the indicated positive sets, at each stage take the convex hull of all actual required contacts from the center, detached shell and tail, together with needed axial contacts. All verified tangents support this same hull. The positive inward incident ray through a contact lies outside that supporting half-plane at every earlier ray point, so adding other blocks' contacts does not create an earlier intersection. Each adjacent two-arm wire is genuinely minimized at its indicated contact: the gradient of the Euclidean distance sum is a positive multiple of the inward supporting normal. Convexity gives a lower bound everywhere on the hull and the two physical arms attain equality. Jointly select these adjacent wires at each stage using the relative multi-slot planar selector of R145/R147c, with every future physical relay and terminal declared in its correct pure planar chart and with the entire earlier full price retained at *that selection stage*. The concatenations are true CAT(0) geodesics since successive selected adjacent wires overlap in positive pure planar arms. This gives the lengths \(H_j(t)\) at the one physical length unit, not only the scalar adjacent inequalities. The fixed axial paths at \(t=0\) from R147c retain all their exact tip-to-tip lengths: their support inequalities are included at the very same steps and their genuine initial direction is vertical.

The R147c signed-copy construction now works on each finite sample using its actual old Y segment through all samples and the actual X interval and its marked fractions. It does not need a mixed wire at any unmarked Y radius. Its fixed-field compactness argument over cofinal finite samples extends to both signed detached closed subintervals as well as the original (possibly shrunk) central interval and eventual tails. This proves the theorem at one compatible physical price. It leaves open a common construction that connects the intervals or closes the rest of the intermediate shell.
