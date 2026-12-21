# R154d: frozen endpoint supports already obstruct the gap in the R153c full-center atlas

**Statement.** Use the actual common folded coordinate charts and finite endpoint contacts of the valid [R153c full center](R153c-sensitive-joint-center-and-bridge.md) plus redesigned \([.2,.225]\) bridge (predecessor: commit 60f46fe8b0a73ba7ecadd69778d9f7cb50c1a0dd, research/R153c-sensitive-joint-center-and-bridge.md; code/atg-r153-sensitive-joint-center-and-bridge-q54.mjs; code/atg-r152-cubic-physical-main-right-extrema-q36.mjs). Let \(K_1,K_2,K_3,\ldots\) be any compact convex controllers in a serial intrinsic Euclidean gluing of these fixed charts. Keep the labeled original bank anchors and the named inward endpoint supporting halfplanes on \(K_1,K_2\), as listed below. The shapes of \(K_1,K_2\) are otherwise unrestricted, **at every abscissa**. The third controller need only contain its specified old anchor points; no support or corridor restrictions are used on it or subsequent controllers. They still must form the indicated serial convex-gluing topology, not create a new alternate bank-to-bank attachment.

Put \(Y_t=(t,0)\), \(F_j=(-\log\cosh j,0)\), \(h_j(t)=\operatorname{arcosh}(\cosh j\cosh t)\), and let \(D_j(t)\) be the intrinsic broken-line distance through the original \(j+1\) consecutive controllers to \(F_j\). Then
\[
 D_1(3/20)\le h_1(3/20)\quad\Longrightarrow\quad D_2(3/20)<h_2(3/20).
\]
The joint metric cannot therefore be completed at the tested ordinate by wider controllers, even wholly outside the old horizontal gaps, while retaining those finite old guards. This is a fixed serial-chart obstruction, not an obstruction to changing the old guards or an arbitrary common spectral realization. The implication is reversed and uses different labels compared with the [older detached-\(.1\) corridor result](R153h-arbitrary-convex-corridor-obstruction.md). R154 uses the full cubic center's actual physical main-ray right extrema, not that detached center.

## Named inputs and geometry

The old anchors present on the first three banks are the exact origin-path contacts, the actual central rightmost contacts \(A_i\), and every \(.2/.225\) endpoint of the R153c bridge paths on that bank. Explicitly augment finite controller hulls by all these endpoints. The guard halfplanes on each of the first two banks come from the origin, \(A_i\), and the extremal endpoints of each named class of bridge curves (own terminal or shared relay curve, when present), with the literal supporting slopes in predecessor coordinates. Every halfplane is required to contain all of that bank's controller. No gate beyond the first two contributes a lower bound. The code checks finite data propagated from the actual R153c chart parameters and uses the exact Q36-enclosed \(A_i\)'s. It neither substitutes a detached shell nor needs an assertion about supports not represented by these named endpoints.

For \(Y=Y_{3/20}\), any optimal \(X_1\) route has first two physical handoffs \(p\in K_1\) and \(q\in K_2\), and length
\[
 |p-Y|+|q-p|+|F_1-q|.
\]
This follows from serial convex gluing; adding subsequent charts does not shorten the already present prefix. The two handoffs exist by compactness and no particular contact or optical branch is prescribed.

## Global dual support and exact root domain

Use the three exact rational norm-at-most-one directions \(u_0,u_1,u_2\) in the source, and \(c_1=u_0-u_1,\ c_2=u_1-u_2\). Let \(B_i\) be the true leftmost bridge contact on the \(i\)th physical bank, and \(E_i\) the intersection of the guard tangent lines at \(A_i,B_i\). Work in signed ordinate \(\widetilde y=y\) on bank 1 and \(\widetilde y=-y\) on bank 2. In this coordinate each \(c_i\) has positive coefficient of \(\widetilde y\); both guard inequalities are of the form \(\widetilde y\ge a x+b\). On the two lines the verified \(c_i\) horizontal derivative is strictly negative at the left \(A_i\) slope and strictly positive at the right \(B_i\) slope. Therefore:
\[
 c_i\cdot z\ge c_i\cdot E_i \ge m_i \quad(z\in K_i).
\]
Indeed the maximum of the two admissible signed-height lower lines forms a convex two-piece function, and the linear objective along that function is minimized exactly at their crossing. This proof is global in \(x\), even if \(E_i\) itself is disallowed by other old guards. It is stronger than clipping the completions to triangles between old abscissa endpoints.

If the \(X_1\) path is no longer than \(h_1\), the norm dual gives
\[
 c_1\cdot p\le h_1-u_2\cdot F_1+u_0\cdot Y-m_2,\qquad
 c_2\cdot q\le h_1-u_2\cdot F_1+u_0\cdot Y-m_1 .
\]
Use physical coordinates \(p=(x,A_{1,y}+s_1(x-A_{1,x})+d)\), \(q=(w,A_{2,y}+s_2(w-A_{2,x})-e)\), where the \(s_i\) are the original (unsigned-coordinate) slopes at \(A_i\). Their guard supports say \(d,e\ge0\). The necessary dual bounds and named tangent halfplanes imply
\[
 (x,d,w,e)\in[.133,.230]\times[0,.00105]\times[-.137,-.053]\times[0,.000060].
\]
The code proves both x-boundaries in each bank by exhibiting exact guard lines on which the objective derivative points strictly outward and the objective already exceeds the necessary cut at the wall. Over the allowed x intervals an exact affine inequality for the signed increment gives the remaining two bounds. These are certified consequences of geometry, not imposed search windows.

## Full cover using conditional actual handoffs

Subdivide the root rectangle into closed halves. Every accepted leaf is of one of the following forms.

1. A named old guard or a necessary \(c_i\) bound is violated throughout. Such a leaf contains no eligible \((p,q)\).
2. The exact affine norm dual for the three \(X_1\) legs is strictly longer than \(h_1\) throughout. The dual directions may depend on the leaf, but are rational, proved in the unit ball, and need not match the initial domain-enclosure dual.
3. An explicit \(X_2\) path has strict upper length less than \(h_2\) throughout. Its three handoffs are rational barycenters of the named actual anchors together with \(p\) in \(K_1\), \(q\) in \(K_2\), and named anchors alone in \(K_3\). Convexity makes them physically available in the exact same controllers that contained the hypothetical \(X_1\) handoffs. Each consecutive pair belongs to a common Euclidean layer, so its straight joining leg is available. For fixed barycentric weights, its four-leg Euclidean length is jointly convex in the four rectangle variables. The checker proves the strict upper bound at all 16 corners, therefore everywhere in the closed leaf.

The [directed Q54 runner](../code/atg-r154-r153c-frozen-endpoint-support-global-obstruction-q54.mjs) (`node code/atg-r154-r153c-frozen-endpoint-support-global-obstruction-q54.mjs`) visited 1,129 boxes with 565 accepted leaves: 216 inadmissible, 145 \(X_1\)-long, and 204 \(X_2\)-short. Maximum depth was 21. The exact minimum saved margins are respectively greater than \(4.26\cdot10^{-9}\) in the long leaves and \(1.736\cdot10^{-5}\) in the short leaves. Approximate calculations only propose directions, itineraries, and subdivisions: each accepted leaf uses outward integer comparisons, and each itinerary explicitly checks rational barycentric weights. Thus whenever an actual \(X_1\) optimum meets the target upper threshold, the leaf housing its handoffs gives a valid shorter \(X_2\) route.

**Scope of the needed retune.** Any successful continuation in this serial model must release at least one of these named first-two-bank supporting halfplanes, move a named retained anchor on the first three banks, or change a physical chart/fold or the serial-gluing topology. Merely adding independent extra real contacts, retaining endpoint supports, or changing downstream controller widths cannot fix it. It remains open whether a genuine upstream recalibration or another priced architecture gives a joint gap realization. This statement is about the intrinsic distance selected by the optical construction; it makes no lower-bound claim about arbitrary priced spaces agreeing with the pure charts.


## A smaller certificate: six halfplanes and seven anchors actually suffice

This is a finite dependency refinement of the R154 global obstruction on the R153c full-center atlas, not a new principal geometric setting. In the same literal serial folded charts, retain only the following six endpoint halfplanes on the first two controllers:

| Bank | Endpoints whose inward halfplanes are kept |
| --- | --- |
| 1 | \(A_1\), the centered \(X_4\) contact at \(t=.1\); \(B_1\), the earliest bridge contact (\(X_1\) at \(t=.2\)); the rightmost bridge contact (\(X_4\) at \(t=.225\)). |
| 2 | The fixed origin-path contact; \(A_2\), the centered \(X_4\) contact at \(t=.1\); \(B_2\), the earliest bridge contact (\(X_1\) at \(t=.2\)). |

Retain the following seven actual points as members of their respective controllers (separate membership hypotheses from supporting halfplanes):

| Bank | Required anchor memberships |
| --- | --- |
| 1 | \(A_1,B_1\), and the \(X_4\) bridge contact at \(t=.2\). |
| 2 | \(A_2,B_2\). |
| 3 | \(A_3,B_3\), where \(B_3\) is its earliest bridge point (\(X_2\) at \(t=.2\)). |

Indeed the [reduced checker](../code/atg-r154-six-guards-seven-anchors-obstruction-q54.mjs) (`node code/atg-r154-six-guards-seven-anchors-obstruction-q54.mjs`) explicitly uses only these six guards for initial enclosure and pruning. The upper-path witnesses, apart from the first two hypothetical \(X_1\) handoffs themselves, use only these seven old anchor memberships. This is checked by collecting actual nonzero-weight indices of every accepted barycenter: \([[1,2,5],[1,2],[1,2]]\) in respectively the three original endpoint arrays. The Float helper may inspect extra endpoint positions when proposing directions or itineraries, but those are not accepted witness dependencies. Each fixed-coefficient corner bound checks pure Euclidean segments connecting consecutive handoffs, which are in the same actual convex layer; the original three-controller serial path is therefore feasible. The full exact counts and margins are unchanged: 1,129 visits, 565 closed leaves, 216 support-impossible, 145 \(X_1\)-long and 204 \(X_2\)-short.

Thus a continuation retaining all six guard conditions and all seven membership conditions with no change of gluing topology cannot jointly fit \(X_1,X_2\) at \(t=.15\). Changing other contact sets alone is not enough. This is a sufficient obstruction dependency set, not a proof that every individual line or anchor is necessary. It does not exclude a retuned earlier controller moving or releasing an input in that list, a different fold, or a different compatible spectral construction.
