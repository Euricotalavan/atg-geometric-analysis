# R144j: full signed hyperbolic line against two independent X magnitudes

**Theorem.** In the fixed finite-field scope of the R81/R143i planar pricing and selected one-site copy inputs, one compatible physical spectral space realizes the full perpendicular signed line $\{Y_t:t\in\mathbb R\}$ together with $X_{-2},X_{-1},X_{1},X_{2}$, at their exact hyperbolic cross distances. This is simultaneous pricing for **two** X magnitudes, not for the full two-axis cross. No arbitrary spectral gluing theorem is assumed.

The preceding geometric formulas, strict support criterion, and relative pricing chronology are in [the finite two-bank price proof](R144d-two-X-radii-sixteen-Y-radii-priced-37-sites.md) and [the bounded-interval proof](R144i-two-X-radii-full-signed-Y-window.md). The latter certifies the complete $0\le t\le8$ interval. The new step is a directed enclosure for every $t\ge8$.

## Tail compactification

Put $\tau=1/(1+t)$, $w=e^{-t}$, $u=w^2$, $v=t+\delta$ for the old $K_a$ contact parameter. The actual domain satisfies $0<\tau\le1/9$, $0<u<.000000113$. Treat the two variables independently in the closed box, enlarging the physical domain and including its horizon. For the old profile replace $u$ by $u_a=u e^{-2\delta}$ and use $s=t+\delta$; for the target profile use $s=t$. We use the stable one-profile formulas of the bounded-interval note. To make every expression bounded at $\tau=0$, replace $l=s+\log\cosh r$ and $H_r$ in all ratios by
$$
 A=\tau l=1+\tau(\delta+\log\cosh r-1),\qquad
 \mathcal H=\tau H_r=A+\tau u_r\Delta_* .
$$
For the target profile set $\delta=0$. For instance $g$ is replaced by $\tau\Delta_*+A V$, $R_r=\Delta_*(2A+\tau u_r\Delta_*)/[2(\tau\Delta_*+A V)]$, and replacing $1/H_r$ by $\tau/\mathcal H$ similarly extends the turning coefficient. All functions are analytic at the horizon wherever their certified denominators are nonzero. The root bracket checks the original incidence equation after division by $w$: if $Y=q_y/w=e^{-\delta}R_a Q_a$, its residual is
$$
 Y\cos\beta_b+(\delta-R_a\cos\beta_a)Q_b .
$$
Exact opposite interval signs determine the genuine positive branch on each $\tau$ cell for all its $u$. The existence and uniqueness of the physical first hit were already established from the original support slope ratio. A floating-point estimate merely proposes bracket centers; every accepted bracket is tested by directed interval arithmetic, and the asserted root does not rely on the proposal.

For the second ellipse, put $\mathcal D=\tau D$, $\mathcal X=\tau(q_x+c_b)$, $Y=q_y/w$, $E_y=e_y/w$, $E_x=(1+e_x)/u=E_y^2/(1-e_x)$, $B=\Delta_{b*}-\ell V_b$. Then
$$
 \mathcal L=\tau L/u=\tau B+\mathcal X E_x+\tau Y E_y,\qquad
 \rho=\frac{B(\mathcal D+\mathcal X)-\tau Y^2}{2\mathcal L}.
$$
The normal and curvature conditions use $-\tau N_y/w$, $(M+\rho\omega)/w$, and $-\tau(M+D\omega)/w$ respectively. These are positive precisely when the original signs are valid for physical $t$. The closed-horizon extension is only used to enclose them.

The exact [tail runner](../experiments/r144-two-bank-global-tail-8-infinity-q54.mjs) certifies 32 closed $\tau$-leaves, with the entire $u$ interval in each. Its exact lower margins for those three signs exceed $.6172,.2278,.5292$. It also preserves positivity of both arms, the root's abscissa derivative and the scaled ellipse denominator. The brackets keep the actual first hit on the same physical branch, $0.1490<\delta<0.1679$ on the tail. Replacing $\tau=0$ by its continuous formulas makes this a genuine covering of $t\ge8$, not a finite collection of distant samples.

## Conclusion and scope

The bounded and tail certificates together give a single strictly concave upper second-contact graph with increasing abscissa for all $t\ge0$. Both proofs use the same analytic first-hit branch and the same positive unsquared ellipse solution at t=8, so the decrease of the slope is across the joint, not merely within the two subintervals. Every one of its tangent half-planes contains every contact, including the zero-radius axial guard. For any finite sample at any radius bound, include zero and the outer endpoint of the chosen window among the selected labels; then both stages of the previous price argument therefore apply with no retuning of the old analytic contact curve or the two source magnitudes. The source page contains the true first seam relay; the later fold is selected in that one priced planar host, preserving the earlier full prices. The two negative-arm copies work on each window by the retained right angle at $O$ and canonical hull propagation. Taking cofinal finite samples at one fixed admitted field and one physical unit, compactness and completion produce the asserted compatible price on the complete signed line.

The signed line is unbounded in the common physical unit; its finite subsets normalize by their own diagonal widths. We neither claim that the construction supplies any third X magnitude nor that all intermediate X-axis points have hyperbolic mixed distances. The added degree of freedom is a genuinely different second planar bank with real first-face feeds, not an evasion of the same-bank obstruction by independent prices.

Both outward interval programs, the contact geometry and the selection/completion argument were independently checked. This is not a Lean formalization of the optical inequalities.


### Stability with respect to the two magnitudes

The same conclusion persists for all $(a,b)$ in some neighborhood of $(1,2)$, using the same stated field and replacing the four fixed $X$ labels by $X_{\pm a}, X_{\pm b}$. This is a qualitative open-neighborhood statement, not a certified numerical radius.

Indeed, freeze the finite closed cover in the two replayers and the finitely many rational incidence bracket endpoints used on it. Every bracket endpoint away from $t=0$ has an exact strict sign, and the seven derivative, orientation and arm inequalities have strict lower bounds on the compact enclosures. All normalized formulas and their required positive denominators depend continuously on $(a,b)$ on these sets. Thus the simultaneous bounds persist in a sufficiently small neighborhood; at $t=0$ the root remains exactly $q(0)=p_a(0)$ for all those parameters. The earlier uniqueness and monotonicity of the intended first hit apply for $b>a>0$ and transfer the brackets to the actual branch. The axial order remains strict, and the right-angle germ and finite-to-complete price construction are unchanged. This does not allow an arbitrary prescribed second magnitude or a third magnitude.
