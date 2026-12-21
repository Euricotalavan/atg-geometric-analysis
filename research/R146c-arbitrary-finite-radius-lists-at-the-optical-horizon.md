# R146c: arbitrary finite radius lists at the optical horizon

**Theorem (eventual geometry and mixed prices only).** Fix any finite list $0<a_1<\cdots<a_N<\infty$ and a fixed field admitted by the planar pricing inputs used in R145. Using $N+1$ planar banks and $N$ alternating separated convex seams, there is one compatible price containing a straight positive Y tail $\{Y_t:t\ge T\}$ and terminals $F_j$ such that
$$
 d(Y_s,Y_t)=|s-t|,\qquad d(Y_t,F_j)=h(a_j,t)=\operatorname{arcosh}(\cosh a_j\cosh t)
$$
for all $s,t\ge T$, $j=1,\ldots,N$. The proposed $F_j$ lie on different physical banks. This construction gives **no** claim that their mutual distances are $a_j-a_i$, that $d(Y_0,F_j)=a_j$, or that the omitted Y window can be added with those exact profiles. Its value is an analytic elimination of any **eventual tail** obstruction for increasing finite radii; compact intervals and genuine axial calibration remain separate.

## 1. Horizon recurrence and monotonicity

Register all successive charts in common Euclidean coordinates. Write $k=\tanh r$, $c_r=\log\cosh r$ for a target radius $r$, and put
$$
 \tau=1/(1+t),\quad u=e^{-2t},\quad w=e^{-t},\quad \xi=x-t.
$$
A physical incoming ray directed to the left has horizon form
$$
 y/w=\varepsilon G(\chi-\xi),\quad G>0,\quad \varepsilon\in\{1,-1\}.
 \tag{1}
$$
Initially $Y_t=(t,0)$, $G=2k,\chi=0,\varepsilon=1$; its true unit direction is $(-h_t,\sqrt{1-h_t^2})$. Indeed the positive perpendicular component divided by $w$ tends to $2k$. An old optical contact graph of the same sign has asymptotic $y/w=\varepsilon A e^{-\xi}$, $A>0$. At its near intersection with (1) write $v=\chi-\xi$, so
$$
 v e^{-v}=(A/G)e^{-\chi}.
 \tag{2}
$$
The near solution is the smaller one. For $0<v<1/2$ the signed normalized inward incidence is $G(1-v)>0$. Reflection across the graph tangent changes the vertical component from $\varepsilon G$ to $-\varepsilon G(1-2v)$; equivalently it replaces the ray data by
$$
  G_{\rm out}=G(1-2v),\qquad
  \chi_{\rm out}=\chi-v-\frac{v}{1-2v},\qquad
  \varepsilon_{\rm out}=-\varepsilon.
 \tag{3}
$$
The location of the new intercept follows by evaluating both rays at $\xi=\chi-v$, $y/w=\varepsilon Gv$. Notice that $\chi_{\rm out}$ is strictly to the left of that hit.

To calibrate each new seam, consider the normalized excess $\mathcal C(\xi)$ of all prefix arms over their leftward horizontal displacements at the horizon. In a straight arm of unit velocity with vertical component $\varepsilon w G+o(w)$, a horizontal run $\ell+o(1)$ contributes $G^2\ell/2$ to the prefix excess divided by $u$. Along the current ray,
$$
 \mathcal C(\xi)=k^2-\frac{G^2}{4}+\frac{G^2}{2}(\chi-\xi).
 \tag{4}
$$
Initially this is $-2k^2\xi$, as required by a ray of coefficient $2k$ starting at $\xi=0$. At a reflection hit $v$, the value is $k^2-G^2(1-2v)/4$. Substituting (3) into the right side of (4) at the same hit gives that same value, so (4) survives each reflection. The terminal at $(-c_r,0)$ is a horizontal distance asymptotic to $t$ from the final contact, so its last long Euclidean arm contributes zero to the horizon excess divided by $u$. Since $h(r,t)=t+c_r+k^2u+O(u^2)$, the terminal contact is at $\xi=\chi-\tfrac12$, $y/w=\varepsilon G/2$. The new old-bank graph coefficient at this design radius $r=a_j$ is consequently
$$
 A_j=\frac{G_j(a_j)}{2}\exp\!\left(\chi_j(a_j)-\frac12\right).
 \tag{5}
$$

The recursion works for **every** strict ascending finite list. Viewed as functions of the target $k$ beyond the old radii, $G$ is strictly increasing and $\chi$ is nondecreasing, initially trivially. Once a bank is calibrated for its own radius by (5), its right side in (2) is $\frac12 e^{-1/2}$ at that radius, and strictly decreases at any larger radius. Thus the incoming branch has a unique near $0<v<1/2$ for every larger target, and $v$ decreases strictly with it. Formula (3) makes $G_{\rm out}$ strictly increasing and $\chi_{\rm out}$ strictly increasing, proving induction. At the first bank the ray starts at $\xi=\chi=0$; subsequent rays start strictly to the right of their new intercept by (3). Hence each hit at $\xi=\chi-v$ is strictly forward in its physical ray, and all horizon middle arms have positive length. The newly calibrated last contact is also strictly forward.

## 2. From the horizon to actual exact large-t contacts

Inductively represent the old bank's actual calibrated contact at parameter $s$ as
$$
 p_j(s)=(s+\Xi_j(\tau_s,u_s),\,\varepsilon_j e^{-s}Y_j(\tau_s,u_s)),
 \quad \tau_s=(1+s)^{-1},\quad u_s=e^{-2s},
 \tag{6}
$$
with $\Xi_j,Y_j$ real analytic near $(0,0)$, $Y_j(0,0)>0$, and values $\Xi_j^0=\chi_j(a_j)-1/2,\ Y_j^0=G_j(a_j)/2$. This implies the horizon graph coefficient $A_j=e^{\Xi_j^0}Y_j^0$, as in (5). Existing rays and hits are represented by an analytic horizontal offset $\xi$, normalized height $\eta=y/w$, and unit direction $(-\sqrt{1-uE^2},wE)$ with analytic $E$ near $(0,0)$. The true initial direction has these properties by the same closed hyperbolic expressions as in R144j; the square root is the negative horizontal branch.

For a new actual incidence with (6), put $s=t+\delta$. Replace $\tau_s$ by $\tau/(1+\tau\delta)$ and $u_s$ by $ue^{-2\delta}$, and divide the height difference by $w$. The result is a real analytic scalar equation in $(\tau,u,\delta)$ at each finite horizon shift. At the near root the derivative relative to $\delta$ is $\varepsilon G(1-v)\ne0$, with $v<1/2$, because the abscissa shift has derivative 1 at the horizon. The implicit function theorem gives the single real analytic branch locally. Its horizontal travel is strictly forward by the horizon inequalities. The true physical graph slope divided by $w$ is analytic: differentiating (6) uses $\tau_s'=-\tau_s^2,\ u_s'=-2u_s$, and its horizontal derivative tends to 1. Exact tangent reflection (and the true incoming normal sign) therefore gives the next ray of the claimed form. At sufficiently large physical $t$ these incidences are *forward and inward* with respect to the old graph tangent; all earlier points of the same incident ray are strictly outside that actual support. This identifies first entries into the convex hull of the retained old tail, not arbitrary later intersections. Each needed old parameter $s=t+\delta$ is in its already valid tail when $t$ is increased sufficiently.

For the new final ellipse, let $q=(t+\xi,w\eta)$ be the last already computed hit (initially $q=Y_t$ if there is no old bank), $e=(e_x,wE)$ the continued ray direction, and $\ell_i$ its prior true arm lengths. The prefix normalized excess is the analytic quantity
$$
 \mathcal C=\sum_i \ell_i\frac{E_i^2}{1-e_{ix}},
 \qquad \sum_i\ell_i=-\xi+u\mathcal C.
$$
Here the identity uses $1+e_{ix}=uE_i^2/(1-e_{ix})$ and telescoping of the horizontal displacements. Its horizon value is (4) at $q$. Write $H=h(r,t)=t+c_r+u\Delta_*$ where $\Delta_*$ is analytic in $u$ with $\Delta_*(0)=k^2$. Put
$$
 \mathcal B=\Delta_*-\mathcal C,\quad
 D=H-\sum_i\ell_i,\quad d_x=t+c_r+\xi,\quad
 A_x=\tau d_x=1+\tau(c_r+\xi-1),\quad A_D=A_x+\tau u\mathcal B.
$$
The actual contact $p=q+\rho e$ satisfies the unsquared equation $|p-(-c_r,0)|=D-\rho$ with the stable exact formula
$$
 \rho=\frac{\mathcal B(A_D+A_x)-\tau\eta^2}
 {2[\tau\mathcal B+A_x E^2/(1-e_x)+\tau\eta E]}.
 \tag{7}
$$
It comes from squaring and dividing numerator and denominator by $u/\tau$. The denominator in square brackets tends to $G^2/2>0$, and $\mathcal B$ at the horizon is the positive remaining excess in (4). For the first bank it equals $k^2$. After an old hit (2), with incoming $G_{\rm in}$ and reflected $G$, it equals $G_{\rm in}G/4>0$. Thus $\rho$ is analytic positive, tends to $1/2$ for a first bank or to $1/[2(1-2v)]$ for a later last reflection, reaches exactly $\xi=\chi-1/2,\ y/w=\varepsilon G/2$ at the horizon, and $D-\rho>0$ for all sufficiently large physical $t$. This proves (6) for the next calibrated bank.

## 3. True mutual supporting tails and pricing

A contact of form (6) has $x'\to1$ and $d[(dy/dt)/(dx/dt)]/dt$ divided by $w$ tending to $\varepsilon_jY_j^0$: differentiate using $\tau'=-\tau^2,\ u'=-2u$. Therefore it is a genuinely strictly convex lower graph if $\varepsilon_j=1$, or strictly concave upper graph if $\varepsilon_j=-1$, beyond some finite threshold. The norm-sum gradient for the final real ellipse has the proper inward vertical sign: its positive multiple $q-F_j+De$ has vertical component divided by $tw$ tending to $\varepsilon_jG>0$ in the signed orientation. This gradient is perpendicular to the actual contact derivative: differentiating the full exact route cancels each earlier tangent term by reflection, and the initial direction gives the target terminal derivative. Explicitly $D'=-q'\cdot e$, and differentiating the unsquared final arm then gives $(q-F_j+De)\cdot p'=0$. Thus the real final optical gradient supports the **entire retained tail** against every other contact, not just a local sampled neighborhood.

Take $K_j$ to be the closed convex hull of that bank's actual tail from a sufficiently large cutoff. Each is wholly on its strict side of the common horizontal axis: its fixed-sign graph lies above its lower convex graph bound or below its upper concave graph bound, with nonzero height at every finite coordinate. The relevant epigraph/hypograph on the closed abscissa half-line is closed convex, so its hull cannot introduce a finite axis point. Neighboring signs are opposite. They are genuinely disjoint consecutive convex seams in the shared middle charts. Choose a final $T$ so all earlier real hit parameters along every one of the finitely many desired target paths lie in their retained tails.

Apply the independently checked [R145 separated-bank pricing theorem](R145b-recursive-priced-planar-banks-and-separated-seams.md) (or its finite tagged guards plus compatible completion). Each actual reflected old ray provides two true arms on the same exterior side of its actual old tangent before/after reflection; the tangent supports the actual controller, and gives the exact minimizing adjacent detour. The last norm-sum has the exact supporting gradient just established. Hence the ordered optical routes give all the specified mixed lengths in the same priced chain. No criterion claims that the tail-only controllers are in the right place to produce the hyperbolic axial distances among the new terminals.

## 4. Where dense radii are and are not permitted

For any fixed preceding bank, as a new radius decreases to that bank's design radius from above the next $v$ tends to $1/2$, and $1-2v$ vanishes linearly in $k-k_{\rm old}$ (differentiate (2), using strict $G'>0$ and nonnegative $\chi'$ in the target variable; these derivatives are analytic away from earlier design radii). Thus $G_{\rm out}$ tends to zero and the next terminal horizon radius $\rho\sim1/[2(1-2v)]$ diverges; $\chi_{\rm out}\to-\infty$. The IFT tail neighborhoods are not uniform across accumulating radii. This is a precise degeneracy, not an exclusion of a compact-window branch.

An exact arbitrary-$N$ signed cross with these radii and complete Y still requires compact optical feasibility all the way to the same axial origin (or genuine alternative finite guards), and correct ordering/lengths of the axial paths. The horizon theorem supplies those eventual contacts, not a join to a proposed compact branch without its oriented first-entry and uniform supports. Price compatibility causes no further obstruction once the disjoint-bank geometry and its actual lengths hold: the whole earlier priced host can be retained in a successive attachment with unchanged old seams. For a genuinely cofinal X approach, use lists whose positive radii are dense on every finite window and tend down to zero (not merely more integer radii), and guarantee the whole joint metric or a vanishing error budget on each window. A frozen optical origin with a positive initial X run in the old Y plane cannot serve that purpose; see the separate protected-origin criterion.

The signed reflection recurrence, prefix-excess invariant, analytic compactification and pricing step were independently checked. This is a mixed-tail result, without axial calibration.
