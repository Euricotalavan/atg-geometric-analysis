# R155h. A retuned shared-horizon band containing .15, releasing a required B2 membership

**Theorem.** In the same fixed finite-field scope, there is another single compatible spectral price realizing the eight fixed \(X_{\pm1},\ldots,X_{\pm4}\) and the perpendicular Y cross on
\[
 |t|\le .1,\qquad .145\le |t|\le .18,\qquad |t|\ge T
\]
for a finite \(T\). This is distinct from [R155g's](R155g-two-owner-horizons-middle-band.md) \(.16\le |t|\le .2\) band, with changed charts. **Do not take their union at one price.** It realizes in particular the formerly corridor-obstructed \(t=\pm.15\), without retaining a required R154d actual anchor membership.

## 1. Exact data and optical cover

Use the [R155g two-owner-horizon construction](R155g-two-owner-horizons-middle-band.md), its \(C^1\) continuation and a.e. interval sensitivity proof, but on \(J=[.145,.18]\) with these different literal \(K_1,K_2\) relay graphs \(b+s(x-a)+c(x-a)^2/2+u(x-a)^3/6+v(x-a)^4/24\):

| Controller | \(a\) | \(b\) | \(s\) | \(c\) | \(u\) | \(v\) |
|---|---:|---:|---:|---:|---:|---:|
| \(K_1\) | .21 | .004765439380 | −.155910380702 | .113255089781 | −.223890124696 | −2.845365058331 |
| \(K_2\) relay | −.080567689163 | −.395580524141 | .097900105105 | −.140486967678 | .230988195564 | 0 |

The \(K_3\) and \(K_4\) cubic continuations start at the exact respective \(F_2,F_3\) owner graph points and tangents at \(t=.18\). Their free \((c,u)\) pairs are \((.519948651576,-1.004166961815)\) and \((-.034265680476,-.411677448732)\). The finite-chart bridge and relative pricing chronology are otherwise as in R155. The immutable prior full cubic center contributes its actual main rightmost contacts only, not hypothetical extra memberships from its auxiliary calculations.

Exact directed checks in the [checker](../code/atg-r155-b2-release-at-fifteen-q54.mjs) (`node code/atg-r155-b2-release-at-fifteen-q54.mjs`) cover the two owner curves using 16 and 92 cells and the full band using 391 visits, 196 closed leaves, maximum depth 11. Of the later-route/cell records, 242 are inside, 337 exterior, and 9 have the honest two-case enclosure. Minimum tracked optical sign \(>.00623049\), terminal \(x'>.00846327\), correctly signed angular rate \(>.00402651\). The distinct graph-zone closest endpoint checks give normalized support \(>1.08861\cdot10^{-6}\), separated abscissas \(>.00230855\), and signed slope order \(>.00034197\), with the full old cubic center. The shared owner and continuation use a single supported, correctly bowed graph within each such zone.

## 2. Why this does not contradict the fixed R154d corridor

[R154d](R154d-r153c-frozen-endpoint-support-global-obstruction.md) retained six *half-planes* and seven *actual anchor memberships*. One required membership was \(B_2\), the old \(X_1\) terminal bridge point at \(t=.2\) from R153c on \(K_2\). Let \(q\) be the **new** actual \(X_1\) \(K_2\) terminal contact at \(t=.15\), \(N_q\) its genuine inward normal. The exact directed replay checks
\[
 \frac{N_q\cdot(B_2-q)}{|N_{q,y}|}
 \in[-.000057227279313371,\ -.000057227279297498]
 < -.00005722727.
\]
Thus the new actual supported \(K_2\) cannot contain the prior required \(B_2\) point. This is failure of an old **membership**, not a claim that an old \(B_2\) supporting line is violated. It holds at the very target \(t=.15\) of the previous impossibility, while all four new intended paths satisfy the exact shared support menu and terminal lengths. The edges used for the check are actual optical contacts, not auxiliary owner root proposals.

As in R155, convex-hull support on the joint finite physical registers gives true two-leg minima and hence the simultaneous compatible price; overlap, signed copies and fixed-field compactness give the displayed closed windows. No arbitrary spectrally preselected price is combined with the new one.


For branch consistency the directed checker tests the signed curvature on the raw fixed relay hit before any midpoint recentering. The relay's second derivative is affine, so two hypothetical admitted forward hits on that graph would have correctly signed curvature on the whole intervening interval. Along the ray the oriented graph-line difference is concave there, impossible for two distinct zeros both with positive inward derivative. At the later owner/continuation join the same argument uses the already certified monotone owner slope, the exterior signed-curvature check, and the matched continuous tangent. The cell-wise roots therefore agree when their parameter cells meet.
