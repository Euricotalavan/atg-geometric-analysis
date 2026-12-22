# R175: a reflected-focus corridor obstruction and a released axial calibration

This is a statement about the specified developed Euclidean optical itinerary, not about arbitrary \(\mathrm{CAT}(0)\) extensions, spectral characters, or hyperbolic subsets. The negative test holds without any smoothness or prescribed curvature of the new initial controller. The positive part gives a new local seed and removes the same *necessary* gate; it is not a large connected-band result.

## 1. One physically retained route forces a global half-plane

Work in the common developed coordinates and let \(F\) be a fixed folded focus. A previous true route crosses its last convex controller \(K\) at a marked \(p\), with preceding contact \(Q\). All three points have these actual coordinates in their adjacent flat charts. Suppose the two arms have positive length and the verified old distance is attained along this route. Then every \(p'\in K\) satisfies
\[
 n\cdot(p'-p)\ge0,\qquad
 n=\frac{p-Q}{|p-Q|}+\frac{p-F}{|p-F|}.
\]
Indeed, if the derivative were negative, the old path continued from the same \(Q\) through a sufficiently short point of \([p,p']\subset K\), then to \(F\), would be shorter. This argument needs the actual convex physical controller and Euclidean old legs, but not retention of any arbitrary earlier full price. For finite coherent priced realizations the same shortcut uses the point in the canonical flat convex hull; it can alternatively be included as a true finite geometric auxiliary. The optical rejection below concerns routes actually required to follow this development.

For the ordinary terminal ellipse budget, \(D=\rho+|p-F|\), \(p=Q+\rho E\) with \(\rho>0\) and unit \(E\), set \(N=Q-F+DE\). Then
\[
 n=\frac{N}{D-\rho},\qquad N\cdot (p-F)=\frac{|N|^2}{2}.
\]
For the second identity expand with \(|p-F|=D-\rho\), or compute \(N=(p-F)+(D-\rho)E\). Thus \(F\) is strictly outside the forced half-plane whenever \(N\ne0\), and its reflection in that line is exactly \(F^*=F+N\). For \(p'\in K\), \(|p'-F|\ge |p'-F^*|\).

A new candidate route from \(Y_t=(t,0)\) with any set of intervening earlier Euclidean legs in the same development, followed by a last crossing \(p'\in K\) and the straight leg to folded \(F\), therefore has length at least \(|Y_t-F^*|\). The earlier geometry need not be preserved on that new route; the bound is the triangle inequality after changing only the last focus. In particular, changing only upstream shapes or adding more *earlier legs in the same common development* cannot bypass the bound. A genuinely different itinerary with no such final handoff is not covered.

## 2. Entire verified forbidden intervals, not just sample failures

Let \(H_j(t)=\operatorname{acosh}(\cosh j\,\cosh t)\). For \(F^*=(b,c)\), write
\[
 G_j(t)=H_j(t)^2-(t-b)^2-c^2.
\]
The hyperbolic distance is impossible for the above itinerary whenever \(G_j(t)<0\). Since \(1-(H_j')^2=\sinh^2(j)/\sinh^2H_j\) and \(H_j''=\cosh H_j\,\sinh^2(j)/\sinh^3 H_j\),
\[
 G_j''(t)=\frac{2\sinh^2 j}{\sinh^2 H_j(t)}\,\bigl(H_j(t)\coth H_j(t)-1\bigr)>0 .
\]
Thus two negative endpoints certify the *entire* closed interval between them. Replay the standalone Q36 file. The original R171 and R175 first-source profiles coincide on every relevant station below the physical source cut 1.047; no R175 fourth-focus condition is needed to check the genuine F1 path at phase 1.35:
 
| Physically retained F1 route | Forbidden phases with that physical last controller/development | Strict outer bounds on endpoint gaps |
|---|---|---|
| Original axial phase 0 | [1.65, 4] | both < −.0027 |
| Original phase .60 | [1.54, 7.5] | both < −.00638 |
| Released-source phase 1.35 | [1.445, 12] | both < −.0004898 |

The first line alone means retaining the old axial real path is already too restrictive for one full regular same-itinerary positive-band solution. A first-bank retune only at large stations may improve a compact endpoint, but cannot cross every phase with that old route still fixed. Disconnected sufficiently late tails are consistent with these finite-period obstructions.

## 3. A necessary mirror lens, with a literal lens-safe new common axial jet

For a full phase family carried by a physical itinerary with a fixed reflector, put \(c_j=\log\cosh j\). Its virtual focus \((b,c)\) must lie in the convex intersected-disk lens specified by
\[
 b^2+c^2\ \le\ \inf_{t\ge0}\{H_j(t)^2-t^2+2bt\}.
\]
This is a one-variable strictly convex test. For \(b\ge 0\) the infimum is \(j^2\). For \(b<-c_j\) it is \(-\infty\). For \(b=-c_j\) it is \(c_j^2\), so \(c=0\) is necessary. For \(-c_j<b<0\) there is one finite minimizing phase, determined by \(H_j H'_j-t=-b\), because this left side increases strictly from 0 to \(c_j\). The terminal derivative limit follows from \(H_j=t+c_j+O(e^{-2t})\), \(H_j'=1+O(e^{-2t})\).

A convenient strict sufficient test for *this lens membership* only is
\[
  -c_j<b<0,\quad b^2+c^2<j^2+2b t_j,\qquad
  t_j=\frac{j^2-c_j^2}{2c_j}.
\]
Indeed \(H_j^2\ge j^2+t^2\), since \(H_j'/\tanh t=1/\tanh H_j\) and \(u/\tanh u\) is increasing; hence \(H_j H_j'\ge t\). Also \(H_j\ge t+c_j\) since \(\cosh(t+c_j)/\cosh t\le e^{c_j}=\cosh j\). The max of these lower bounds changes regime at \(t_j\); the corresponding lower bound on the infimum decreases up to \(t_j\) and increases thereafter.

Keep the same four focal coordinates \(F_j=(-\log\cosh j,0)\), but choose the actual new first source \(y=.1-.1 x+.06 x^2\) near the origin. The exact axial orbit begins with \((0,r)=(0,.1)\) and common reflected direction \(E_0=(-20/101,-99/101)\). The real successively reflected contacts have the four strict inward signs, positive screened arms, inter-axis order and strictly correctly signed owner advancement/curvature; the smallest exact Q36 zero-guard lower bound is \(.00351598794\). These are the usual unsquared ellipse and derivative checks, not a relaxed distance fit.

Ignore reflection in the initial source for the lens argument, but include each physically retained axial suffix reflector. Reflecting backwards across the later physical support lines, one at a time, replaces the final focus by a virtual center. At each line the current virtual endpoint lies on the exterior side: the positive unused old suffix unfolds along the outgoing reflected old ray at this contact, whose inward dot is negative. Its reflection lies on the corresponding incoming ray beyond the old contact. Hence the one-step distance comparisons iterate, using the legitimate side at every step, and the virtual center seen at the first source is
\[
 F_j^*=(0,.1)+(j-.1)E_0 .
\]
Its scalar \(b\) lies strictly between \(-c_j\) and 0, and the four sufficient lens reserves exceed \(.02289,.11518,.23664,.36238\), respectively. This is one physical axial calibration, not four separately adjusted virtual images. Strictness also preserves these sufficient lens reserves for the virtual centers from sufficiently nearby actual protected suffix routes, by continuity.

The strict genuine zero gates give a compact positive neighborhood of phase zero by the following actual optical induction. Start with the literal new source; recursively solve the next inward real hit on the already built analytic owner germ by transverse implicit continuation and form the actual positive unsquared terminal ellipse. Positive hit and owner velocities at zero give physically advancing positive branches, and the correct signed normal and ellipse curvature give true convex supporting graphs. One may first use two-sided analytic germs for this implicit calculation and then restrict to positive stations. For any finite positive phase menu, include every real nested hit from the earlier owner charts before selecting prices; the finite ancestry depth is three, so a sufficiently small common interval places all such hidden positive phases on the true graphs. These local optics do not require a finite numeric width to be useful as an initial topology.

An exact positive convex \(C^1\) pulse reconnects the actual first source beyond spatial .01 to \(.24e^{-1.12x}\) at 6.5: the two directed curvature moments have strict reserves \(>.541918\) and \(>.0971849\). This is a source join only, not checked intervening optics. The R164 eventual mechanism uses precisely this exponential after 6.5, with the same four focal coordinates. In common signed vertical coordinates, shrink the finite compact owner neighborhoods so their heights are bounded below by \(c>0\) and their slopes are \(\le-\mu<0\), uniformly over the five banks. The eventual stations satisfy \(x=t+O(1)\), signed height and slope \(O(e^{-t})\) (the physical source decays faster); all finite nested late shifts can be absorbed into one cutoff. Each compact tangent is eventually below every late station, with slack at least \(\mu(x_{\mathrm{late}}-x_{\mathrm{compact}})-O(1)\). Conversely the late tangent at any bounded compact abscissa has signed height \(O((1+t)e^{-t})<c\). This is the reciprocal support, not an identification of either phase atlas's prices. The pure first-graph convex reconnect also ensures that the candidate late first contact is a genuine one, since strict inward support excludes any earlier crossing even on the reconnect. For finite menus, adjacent common chart selections with real finite predecessor proxies, positive axial ordering and the literal vertical origin arm allow the two signed copies and the fixed admitted-field compactness argument of R147c/R171. This is a fresh selected price construction for some origin neighborhood and eventual tails, not retention of an earlier character or proof of the gap for the new source.

Exact replay: atg-r175-mirror-lens-corridor-obstruction-and-axial-release-q36.mjs, with the integer report atg-r175-mirror-lens-corridor-obstruction-and-axial-release-receipt.json. The reflected lower bounds apply only to actual developed paths with the indicated physically forced support; the sufficient lens inequalities certify absence of this lower-bound obstruction, not any middle/large-band existence.
