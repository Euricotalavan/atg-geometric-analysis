# R153c. A simultaneous full central interval and outer bridge, using sensitivity-centered optical enclosures

**Theorem.** In the same fixed finite-field physical-price scope as [R151f](R151f-cubic-closed-central-tenth.md) and [R152f](R152f-joint-retuned-optical-bridge.md), the hyperbolic perpendicular cross through the eight fixed \(X_{\pm1},\ldots,X_{\pm4}\) has a single compatible physical spectral price on
\[
 [-.1,.1]\ \cup\ [-.225,-.2]\ \cup\ [.2,.225]\ \cup\ \{|t|\ge T\}
\]
of the signed Y line, for some finite \(T\) sufficiently large. The entire R151f central geometry is used, not the detached R150 .1 window. The outer bridge is a **distinct joint reselection**, not the R152 baseline or an amalgamation of previously chosen full characters. The gaps \(.1<|t|<.2\) and between the bridge and eventual tails are not filled.

## 1. Actual old center and robust new bridge

Retain the complete R151f cubic geometry for the marked positive central interval \([0,.1]\), and the R147c eventual tails. For the bridge \([.2,.225]\), use R152f's physical topology: one common first-controller cubic, then one common relay quadratic on each of \(K_2,K_3,K_4\), in a separate physical horizontal zone from that controller's own exact terminal graph. \(K_5\) has just its own terminal graph. The actual terminal positions \(F_j=(-\log\cosh j,0)\), the axial tape and alternating inward edges are unchanged. The **new** common relay graphs have
\[
 f(x)=b+s(x-a)+c(x-a)^2/2+u(x-a)^3/6
\]
with these exact rational entries:

| \(K_i\) | \(a\) | \(b\) | \(s\) | \(c\) | \(u\) |
|---|---:|---:|---:|---:|---:|
| 1 | .21 | .004854336759 | −.156369961542 | .107107976104 | −.232494103475 |
| 2 | −.051426896535 | −.392650352268 | .094557108465 | −.172304437558 | 0 |
| 3 | −.469855075245 | .139625031922 | −.365002166238 | .371675871430 | 0 |
| 4 | −1.625244893871 | −.083455068352 | .030205431678 | −.039783371967 | 0 |

For each target \(F_j\), its initial ray is prescribed by the exact wire \(H_j(t)=\operatorname{arcosh}(\cosh j\cosh t)\): the unit direction is \((-H_j',\sqrt{1-(H_j')^2})\). Determine each physical incoming relay, reflect through its actual tangent, and apply the R148b unsquared terminal ellipse formula after the \(j\)-th earlier hit. The first cubic crossing obeys \(G(t,x)=(t-x)\tanh j/\sinh t-f_1(x)=0\). R152f's exact monotone brackets remain valid with the changed coefficients: \(G_x<0,G_t>0\) on the complete bracket rectangle, and all exact endpoint root proposals are accepted only with distinct rational opposite signs. Later inward quadratic roots are evaluated by the actual forward discriminant branch. This constructs the same analytic branch in neighboring time cells.

## 2. Certified centering in the physical states

For one branch let \(Q(t)\) be the current real relay position, \(V=Q'\), \(e(t)\) its reflected outgoing unit vector, \(\omega\) the angular rate, and \(D(t)\) the remaining length budget after its incoming arm. Exact differentiation of the current ray against \(Je\) gives
\[
 x'_{\rm hit}=\frac{V_{\rm old}\cdot Je_{\rm in}+\ell\omega_{\rm in}}
 {(1,s)\cdot Je_{\rm in}},\quad
 V=x'_{\rm hit}(1,s),\quad
 \omega=2 f''x'_{\rm hit}/(1+s^2)-\omega_{\rm in}.
\]
Here \(J\) is a positive quarter-turn and \(s\) the actual hit slope. In particular \(e'=\omega Je\). Also, the **actual** reflected-prefix stationarity gives
\[
 D'=-V\cdot e .
\]
Indeed differentiating the sum of the true previous Euclidean arms gives an initial contribution \(-e_{\rm start}\cdot Y_t'=H_j'(t)\) and an endpoint contribution \(V\cdot e_{\rm in}\). All intermediate terms are differences of unit directions dotted against tangent velocities, so vanish by reflection. Subtract the sum from \(H_j(t)\) and use \(V\cdot e_{\rm in}=V\cdot e\) at the final reflection because \(V\) is tangent.

On a closed time cell \(I\) with exact midpoint \(m\), the real center hit data are recomputed on the same analytically specified rays at the single point \(m\), with certified directed intervals. Starting with the raw interval ray intersections and reflections, intersect, componentwise, with the following mean-value enclosures:
\[
 \begin{aligned}
 Q(I)&\subset Q(m)+(I-m)V(I),\\
 e(I)&\subset e(m)+(I-m)(\omega Je)(I),\\
 D(I)&\subset D(m)-(I-m)(V\cdot e)(I).
 \end{aligned}
\]
These are interval expressions, not first-order approximations. A legitimate bound on \(V\) comes from the raw quadratic root before tightening its hit. After that tightening one can also intersect the arm with its unit-ray projection \((Q-Q_{\rm old})\cdot e_{\rm in}\) and recompute a narrower derivative. Once the raw branch's discriminants, transversality and positive arms are available, this order of operations uses only identities of already existing analytic quantities. In particular the proof does not presume positive terminal \(x'\) to derive either a midpoint inclusion or the existence of the current relay. Terminal positivity is then checked from the tightened incoming states.

At the terminal, \(p_x'=-N_y(M+\rho\omega)/L\), \(\gamma=L(M+D\omega)/|N|^2\), with \(M=Q'\cdot Je\) and \(L=N\cdot e>0\). Positive \(p_x'\) and the checked signed \(\gamma\) give the required terminal graph curvature in physical coordinates. All actual relay abscissas likewise increase on the complete interval. The standalone directed Q54 [certificate](../code/atg-r153-sensitive-joint-center-and-bridge-q54.mjs) (`node code/atg-r153-sensitive-joint-center-and-bridge-q54.mjs`) covers all \([.2,.225]\) by 93 consecutive closed adaptive leaves (185 visits, maximum depth 7). It verifies all arm, normal and curvature signs, minimum tracked optical sign \(>.00261223\), terminal \(x'>.02143\), and correctly signed terminal \(\gamma>.02183\). On the very same rational geometry, the uncentered natural trace of the first depth-7 cell encloses one final inward expression in an interval crossing zero; with centering this cell certifies all four routes, e.g. minimum certified terminal \(x'>.15387\). The complete proof is the centered interval cover, not the sampled diagnostics and not an extrapolation from the separate failed alternate candidate.

## 3. Exact full-center/bridge glue and one price

At each controller the rightmost **actual main** contact of the central cubic block is the certified \(F_4,t=.1\) point. The exact Q36 contact and inward-normal data are reproduced by the [Q36 extrema producer](../code/atg-r152-cubic-physical-main-right-extrema-q36.mjs); its exact integer interval endpoints are embedded in the Q54 checker. This uses the cubic proof's monotone physical abscissas on all actual branches; unselected nested auxiliary root evaluations used while certifying the geometry are not relays required by the finite pricing chronology. The original cubic controller curves have correct signed curvature on those ranges.

As in R152f, within each new common relay graph, its true tangent supports all its points. The own terminal graph is another correctly bowed graph. The directed Q54 endpoint checks give strict separation between the real central, terminal and relay zones, and strict ordering of signed slopes at the closest abscissas. In each possible pair of different graph zones the two strict support inequalities at those closest points imply all support inequalities between the zones by differentiating the graph support expression. This argument applies at once to the old **whole** central interval and the new bridge, not just to their endpoint distance tables. Conservative exact lower bounds across those checks (including both directions) are \(.00403317\) for horizontal separation, \(.00052743\) for signed slope order, and \(.0000063686\) for the normalized inward supporting dot. The baseline R152f bridge failed against the full central cubic at K4/K5; these are new supports of the moved charts. Signed heights and strictly rightward inward normals allow sufficiently late R147c tails to coexist by the earlier tangent-to-axis argument.

For every finite combined sample choose one hull per physical controller of the actual required contacts and axial guards, with the entire combined support menu just proved. The prescribed adjacent convex two-leg minima use real legs through real hit points; the old ray before a strict inward hit is outside that supporting half-plane. Predeclare the correct true physical future relays and apply the relative multi-slot planar selector at each layer, keeping the already selected finite full prices and the common physical length scale. The adjacent wires overlap on positive pure planar arms, so CAT(0) local-to-global gives the exact full wire lengths. The verified axial tape, two signed copies, and fixed-field compatible-price compactness are exactly those of R152f. This produces one common price on the stated closed signed intervals and both tails. No old independently selected full character, interpolation across the gaps, or unrelated completion theorem is asserted.


## Lean check of the finite prefix cancellation

The [standalone Lean sublemma](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1dc09ecf49e155f7361e0c150a6ca7b7a4e6ec39/formal-r149/OpticalPrefix.lean) formalizes equality of the incoming and outgoing tangent-velocity projections under a normal direction jump, and the resulting finite telescoping identity for \(D'\). It takes first variation of each arm as an input. The [Lean 4.19.0 CI job](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50904809485/job/157134149420) compiled both statements and reported only `propext`, `Classical.choice`, and `Quot.sound`. This does not formalize optical branch existence, interval evaluation, or spectral pricing compatibility.
