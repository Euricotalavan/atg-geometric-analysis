# R157e. Endpoint curvature budgets for the frozen center–R156 transition

**Result and scope.** Consider the leftmost actual bridge contact at \(t=.175\) and the rightmost actual central contact at \(t=.1\) in the established R156e joint realization. At each selected bank hold both points and their actual tangent slopes fixed. No polynomial graph of degree at most twelve, convex in the required signed orientation, joins these frozen endpoint jets at either \(K_2\) or \(K_3\). Every \(C^{1,1}\) interpolant with correct convex sign requires an essential supremum of signed curvature greater than \(4.01434\) at \(K_2\), respectively \(8.53472\) at \(K_3\). Here “curvature” is the signed graph second derivative, not geometric curvature. This is not a no-go for nonpolynomial, piecewise, or jointly reselected graphs. It also does not assert that matching endpoint data realizes any of the unmarked Y wires.

## 1. Exact transition budget

For left and right positions \((x_0,y_0),(x_1,y_1)\) and slopes \(s_0,s_1\), let \(\sigma=+1\) on a lower convex bank, \(-1\) on an upper concave bank. Define
\[
 L=x_1-x_0>0,\qquad S=\sigma(s_1-s_0),\qquad
 A=\sigma(y_1-y_0-s_0L).
\]
If \(f\) is any \(C^{1,1}\) connector and \(k(u)=\sigma f''(x_0+u)\ge0\) almost everywhere, then
\[
 S=\int_0^L k(u)\,du,\qquad A=\int_0^L (L-u)k(u)\,du.
\]
The second tangent slack is \(LS-A=\int_0^L u k(u)\,du\).

More generally let \(m\le k\le M\) almost everywhere, \(0\le m<M\). Write \(E=S-mL\), \(Q=A-mL^2/2\), \(D=M-m\). The necessary and sufficient single-bank conditions are
\[
 0\le E\le LD,\qquad
 \frac{E^2}{2D}\ \le Q\le\ LE-\frac{E^2}{2D}.
\]
For necessity put \(v=k-m\); among \(0\le v\le D\) with mass \(E\), placing the interval of height \(D\) next to the right endpoint minimizes the first weighted moment, and placing it next to the left maximizes. For example, comparing with the right pulse, the differences of densities have nonnegative sign on the left of the pulse and nonpositive sign on its right; subtracting the value of the weight at the pulse edge and using zero net mass proves the claimed lower bound. For sufficiency slide the pulse of length \(E/D\) between the two ends: the weighted moment runs linearly and continuously through the stated interval. Integrating the density twice from the left endpoint gives the connector. This includes \(E=0\) or \(E=LD\) with constant densities. If \(m=M\) a constant curvature \(m\) is required, so \(S=mL\) and \(A=mL^2/2\). A strict budget with \(m=0\) may also be met with a small positive \(m\) if desired. This does not impose continuity of the second derivative, or matching its endpoint values, or any intermediate optical constraint.

In particular \(M\ge S^2/(2\min(A,LS-A))\) whenever \(S>0\) and \(0<A<LS\). The directed endpoint values give the following strict outward brackets. The right-hand route is the actual one attaining the leftmost \(x\) at \(t=.175\).

| Bank | Right-hand route | \(A/(SL)\) | Required cap lower bound \(S^2/(2\min(A,LS-A))\) |
|---|---|---:|---:|
| \(K_1\) | \(F_1\) | \((.64121625,.64121627)\) | \((.13320772,.13320774)\) |
| \(K_2\) | \(F_1\) | \((.03338878,.03338880)\) | \((4.01434179,4.01434181)\) |
| \(K_3\) | \(F_2\) | \((.02767663,.02767666)\) | \((8.53472044,8.53472422)\) |
| \(K_4\) | \(F_3\) | \((.63893,.63898)\) | \((.034808,.034813)\) |
| \(K_5\) | \(F_4\) | \((.58849,.58878)\) | \((.183275,.183397)\) |

To enter the \(M\le1\) budget at fixed \(x_0,x_1,s_0,s_1,y_0\) needs at least \(S^2/2-A\) added to the right signed ordinate. This quantity lies in \((.00001362,.00001364)\) at \(K_2\) and \((.00003595,.00003597)\) at \(K_3\). The corresponding physical displacement is down at \(K_2\), up at \(K_3\). The statement is a conditional cap test, not a requirement that a true controller have \(M\le1\). The physical endpoint data and all strict bounds are asserted by the standalone directed runner. It retains R156's exact route extrema and old main Q36 endpoint enclosures; no extrapolation of shape-only auxiliary contacts.

## 2. An elementary degree-twelve cutoff

Let \(P(x)=231x^6-315x^4+105x^2-5\). Direct rational endpoint signs show that it has one root in each of \((.23,.24)\), \((.66,.67)\), and \((.93,.933)\), and evenness gives three more in the reflected intervals. These six distinct roots exhaust its degree. Thus \(p(v)=P(2v-1)\) has six roots \(v_i\in(.0335,.9665)\). The polynomial \(P\) is orthogonal on \([-1,1]\) to degrees at most five: it is a nonzero constant multiple of the sixth derivative of \((x^2-1)^6\), so six integrations by parts apply, with no endpoint terms. The same orthogonality holds for \(p\) on \([0,1]\).

For the Lagrange basis polynomials \(b_i\) of degree five at its six roots, let \(w_i=\int_0^1 b_i\). Since \(b_i^2-b_i\) is divisible by \(p\), with quotient of degree at most four, orthogonality gives \(w_i=\int_0^1 b_i^2>0\). For any polynomial \(g\) of degree at most eleven, division by \(p\) leaves a quotient of degree at most five and a remainder of degree at most five. The quotient term integrates to zero, and interpolation of the remainder gives \(\int_0^1 g=\sum_i w_i g(v_i)\).

If the signed connector had degree at most twelve, its nonnegative rescaled curvature \(K(v)=\sigma f''(x_0+Lv)\) would have degree at most ten. Apply this rule to \(K\) and to \((1-v)K\). Because \(S>0\), the ratio
\[
 \frac{A}{SL}
 =\frac{\sum_i w_i(1-v_i)K(v_i)}{\sum_i w_i K(v_i)}
\]
is a weighted average of numbers strictly above \(.0335\). The certified upper bounds for both \(K_2\) and \(K_3\) contradict this. This argument does not require nonnegative polynomial coefficients or Bernstein coefficients. It also differs from R154's Hermite obstruction on a physically overlapping used center arc: it is a signed curvature moment obstruction between *separated* frozen endpoints.

## 3. Operational change of control, not a construction

In the examined branches the \(K_2\) leftmost bridge contact is \(F_1\)'s own terminal, reached directly after \(K_1\). The \(K_3\) one is \(F_2\)'s own terminal, and its earlier \(K_2\) contact is strictly **inside** the \(F_1\) owner. Therefore moving any of the three right horizons and their continuations alone cannot change these two endpoint data while those endpoints and the inside branch remain active and the prior \(K_1\) is unchanged. A continuation intended to lighten this budget must change \(K_1\), intentionally reselect a branch or active endpoint, or retune the old center. For a fixed left jet the differential of the lower budget slack \(A-S^2/(2M)\), with fixed cap \(M>0\), is
\[
 \sigma(dy_1-s_0\,dx_1)-(S/M)\sigma\,ds_1 .
\]
This identifies the useful signed combination for small upstream proposals; a first variation estimates sensitivity but does not certify a finite change.

Any retuned old center must be priced again within the same assembly, not merged with an arbitrary already selected spectral character. It is permissible to fix the axial jets, change higher data, and reverify the true compact center routes in a fresh finite joint selection. Retain actual prior price rows only **within** each new physical tape in the known relative planar selection; they do not give old full-character preservation across different tapes. No interval, gap-wire, or global geometry extension is asserted here.

Replay the [directed checker](../code/atg-r157-frozen-endpoint-curvature-budget-q54.mjs) with `node code/atg-r157-frozen-endpoint-curvature-budget-q54.mjs`. The quadrature proof and exact endpoint data received independent review; this is not a Lean verification.
