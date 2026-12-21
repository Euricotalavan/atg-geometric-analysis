# R153h: arbitrary convex additions inside the five fixed optical corridors cannot fit \(Y_{3/20}\)

**Result.** Use the [R152f calibrated baseline's](R152f-joint-retuned-optical-bridge.md) detached \(.1\) and retuned \([.2,.225]\) physical optical banks (not the different full-cubic center). In each of its five banks keep the baseline controller contacts and their old supporting tangent conditions. One may add **arbitrarily many** actual new points, including a whole compact curved arc, anywhere in that bank's fixed horizontal gap \([A_{i,x},B_{i,x}]\) provided all old supports are respected, the positive/negative height side is maintained, and then take the convex hull. Here \(A_i\) is the rightmost detached \(.1\) contact, and \(B_i\) the leftmost new \([.2,.225]\) contact. Outside these five corridors do not change the baseline supports or add any further controller geometry. For this entire family,
\[
 D_3(.15)\le h(3,.15)\quad\Longrightarrow\quad D_1(.15)<h(1,.15),
\]
where \(D_j\) denotes the actual intrinsic broken-line distance through the \(j+1\) active controllers to \(F_j\), and \(h(j,t)=\operatorname{arcosh}(\cosh j\cosh t)\). Thus neither arbitrary independent extra vertices nor different crossing contacts in this corridor family can solve the two tested wires together, much less all four. This is strictly stronger than the [R152g one-apex obstruction](R152g-gap-fifteen-corridor-bracket-and-coupling.md). It is not an obstruction to retuned upstream supports, new interfaces, extra points outside the controlled corridors, or arbitrary spectral extensions of the same pure charts.

This theorem uses the fixed-fold physical coordinates and true calibrated support profiles already verified for R152. For a finite realization explicitly include the origin guards and **every old endpoint contact used by the checker**, namely both endpoints of each detached \(.1\) and new \(.2/.225\) path in each bank it traverses. Take the finite baseline contact hulls with these augmentations; a lower bound below works on any subset of permitted retained arcs, whereas an upper path uses the named anchors. A small enough optional origin component and late enough tails are allowed as in the baseline. No retention of an arbitrary prior price system is asserted.

## 1. Geometric outer envelope and suffix dual

Reflect even-bank ordinates for the following one-bank description. In signed coordinates the correct-side support constraint at each \(A_i,B_i\) is above its tangent. At any fixed abscissa between the two endpoints, a point between those tangent constraints and the chord lies in
\[
 {\mathcal T}_i=\operatorname{conv}\{A_i,B_i,E_i\},
\]
with \(E_i\) their exact tangent intersection. If a permitted point is higher than the chord, its vertical projection onto the chord is already in the baseline hull and minimizes height at that abscissa. In particular, a linear functional with positive coefficient in the signed ordinate is no lower there than at the projected point. Therefore every lower bound of such a linear functional over the baseline arcs and \({\mathcal T}_i\) is valid on **all** admissible completions, including above-chord additions and their convex hulls.

Let \(Y=(.15,0)\), and an actual X3 route use \(q_1=p,q_2=q,q_3,q_4\), with endpoints \(q_0=Y,q_5=F_3\). Use the exact rational norm-at-most-one covectors \(u_0,\ldots,u_4\) in the checker. All \(c_i=u_{i-1}-u_i\) have rightward horizontal coefficient and positive coefficient in the respective signed ordinate. For each bank compute a rational lower bound \(m_i\) for \(c_i\cdot K_i\), using the endpoints of the triangle and convex scalar tangent bounds on each complete interval of old contacts. For a convex scalar graph one may use endpoint monotonicity, or the minimum of the maximum of two tangent affine lower bounds. These bounds cover entire arcs. The exact comparisons also put each origin point strictly above \(m_i\), so contact continuity permits a small component there. Far contact abscissae tend to \(+\infty\) and signed heights are positive; hence a sufficiently late cutoff keeps them above \(m_i\) as well. Since signed linear constraints pass to hulls, these lower bounds survive all permitted additions.

The suffix satisfies
\[
 \sum_{k=2}^4 |q_{k+1}-q_k|
 \ \ge\ \Gamma-u_2\cdot q,\qquad
 \Gamma=u_4\cdot F_3+m_3+m_4.
\]
The full fixed dual shows for any X3 path of length at most \(h(3,.15)\) that
\[
 c_1\cdot p\le h(3,.15)-\Gamma+u_0\cdot Y-m_2,\quad
 c_2\cdot q\le h(3,.15)-\Gamma+u_0\cdot Y-m_1 .
\]
This dual uses no guessed choice of X3 contact pattern.

## 2. Quoted domain is a consequence, not a search window

Write \(p=(x,A_{1,y}+s_1(x-A_{1,x})+d)\) and \(q=(w,A_{2,y}+s_2(w-A_{2,x})-e)\) where \(s_i\) is the actual slope at \(A_i\). Their old supporting planes imply \(d,e\ge 0\). Intersecting each necessary linear bound just displayed with the affine support inequalities from baseline points yields the rectangular enclosure
\[
 (x,d,w,e)\in[.105,.161]\times[0,.000120]\times[-.103,-.020]\times[0,.000470].
\]
The runner checks it as follows. For each of the two x-intervals it finds an actual old tangent on which the relevant \(c_i\) functional is strictly decreasing and already too large at the left wall, and another on which it is strictly increasing and already too large at the right wall. Because its signed vertical coefficient is positive, no admissible point outside can satisfy the bound. With the x-interval obtained, evaluate the exact affine expression of \(c_i\cdot p\) or \(c_i\cdot q\) in x and the signed offset; it already exceeds the necessary bound at the stated upper offset for the whole x-interval. Further pruning uses the same actual support and dual halfplanes. No domain restriction is inferred from floating samples.

## 3. Exact finite separating certificate on the whole box

Give every closed descendant box one of three accepted certificates:
1. An actual old support inequality or a necessary \(c_i\) dual inequality is violated throughout, so an eligible pair cannot be there.
2. For all \(p,q\) there, the first two leg norms plus the proved suffix lower bound exceed \(h(3,.15)\). Precisely, choose any rational \(\|v_0\|,\|v_1\|\le1\); outward affine evaluation of
\[
 \Gamma-v_0\cdot Y+(v_0-v_1)\cdot p+(v_1-u_2)\cdot q
\]
gives this lower certificate.
3. For all \(p,q\) there, an explicit X1 path is shorter than \(h(1,.15)\). It uses one rational barycenter in \(\operatorname{conv}(K_1^0\cup\{p\})\) and one in \(\operatorname{conv}(K_2^0\cup\{q\})\). The selected members of \(K_i^0\) are named actual retained endpoints. Therefore the path is available in the **same** controllers as the hypothetical X3 path. For fixed barycentric coefficients the sum of its three leg norms is convex in the four box coordinates. Checking an exact strict upper bound at all 16 corners bounds the whole closed box.

Unaccepted boxes are bisected into two closed halves, overlapping on their full shared face. The directed Q54 run visited 8,423 boxes, accepting 4,212 leaves: 1,444 inadmissibility, 913 X3-long, 1,855 X1-short. Maximum depth is 21. The minimum checked X3-long margin exceeds \(1.258\cdot10^{-7}\); the minimum checked X1-short margin exceeds \(3.66\cdot10^{-8}\). The claim follows by taking an optimal X3 path (compact controller hulls) and following the leaf containing its first two actual handoffs. All certified signs are outward exact integer interval comparisons. The Float helper proposes unit covectors, affine barycentric itineraries, and subdivision order; it cannot accept a box.

**Replay.** Run the [checker](../code/atg-r153-arbitrary-convex-corridor-obstruction-q54.mjs) (`node code/atg-r153-arbitrary-convex-corridor-obstruction-q54.mjs`), which includes the endpoint generator of the audited R152 baseline. This is a finite certificate from the corrected common baseline, not a new proof of all optical arcs and not a numeric minimizer certificate. The intrinsic negative statement applies when mixed prices are selected to give those actual convex-gluing routes. It does not impose a metric lower bound on arbitrary spectral spaces that merely agree with the named pure prices and may have extra mixed shortcuts.
