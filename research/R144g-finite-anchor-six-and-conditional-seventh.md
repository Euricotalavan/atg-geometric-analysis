# R144g: retain a finite anchor double, split two other pages, then test one more page

This gives a different exact six-mark family from the regular three-center doubling: one same-page pair stays at the fixed distance $2$, and only the other two double pages are split from centers. Every four-site subconfiguration is noncollinear for sufficiently small positive splitting width; since all occupied pages are doubled and all marks are off the spine, [R143](R143-general-position-and-triangle-calibration-classification.md) then rules out any collinear triple. The same parametrization gives a concrete conditional seven-mark criterion. No solution to the additional singleton constraints is asserted.

## 1. Anchor comparison and exact single-page companions

Fix hyperbolic anchors $A=(1,0,0)$ and $B=(\cosh L,\sinh L,0)$, against planar anchors $a=(0,0),b=(L,0)$. In hyperbolic polar coordinates $r,\theta$ about $A$, set
$$
 q=d_{\mathbb H}(B,P),\quad c_\alpha=\frac{L^2+r^2-q^2}{2Lr},\quad
 F_\sigma(P)=(r\cos\alpha,\ \sigma r\sin\alpha),\quad \alpha=\arccos c_\alpha,\quad \sigma\in\{-1,+1\}.
$$
For a point off the anchor geodesic this comparison map is analytic with $0<\alpha<\pi$ and gives the exact distances to both anchors. On a fixed noncollinear polar ray, $W(r)=q^2-r^2$ is strictly convex (by the Fermi squared-distance formula). Since $c_\alpha=-(W(r)-W(0))/(2Lr)$, strict secant growth implies $\alpha_r>0$ for $r>0$.

For the polar velocity $(dr,d\theta)=(k,1)$, the squared metric error before unit normalization is $r^2(\alpha_r k+\alpha_\theta)^2-\sinh^2r$. The two null slopes
$$
 k_\pm=\frac{\pm\sinh r/r-\alpha_\theta}{\alpha_r}
$$
are real and distinct. For either slope choose unit hyperbolic $v_H(k)$ in that polar direction (or reverse its orientation). Consider its two true geodesic endpoints $P_\pm=\exp_P(\pm\epsilon v_H(k))$. The equation
$$
 \frac{|F_\sigma(P_+)-F_\sigma(P_-)|^2}{4\epsilon^2}=1
$$
extends analytically and evenly through $\epsilon=0$. At $\epsilon=0$ its error equals
$$
 \frac{r^2(\alpha_r k+\alpha_\theta)^2-\sinh^2 r}{k^2+\sinh^2 r},
$$
whose $k$-derivative at either null slope is nonzero. The implicit function theorem provides an analytic even slope $k=k(P,\epsilon)$, and an analytic unit hyperbolic direction $v_H(P,\epsilon)$, with the exact Euclidean chord length $2|\epsilon|$. Its raw planar midpoint $\bar P=\frac12(F_\sigma(P_+)+F_\sigma(P_-))$ and exact unit chord vector $v_E=(F_\sigma(P_+)-F_\sigma(P_-))/(2\epsilon)$ are analytic and even in $\epsilon$. The same independent construction is made at $Q$. Both Euclidean and hyperbolic endpoints are therefore genuinely centered and move on the respective unit speed segment in the centered distance expansions.

## 2. Choose the actual spine from the finite midpoint pair

Use $(L,P,\ell_H,\ell_E)$ as anchor, center, and two length variables, and let $u_H,u_E$ be scaled yaw variables. Set
$$
 Q=\exp_P\!\big(\ell_H R_{\epsilon u_H}v_H(P,\epsilon)\big),\qquad
 Q^\star=\bar P+\ell_E R_{\epsilon u_E}v_E(P,\epsilon),
$$
where each $R$ rotates oriented tangent directions in the actual respective plane. Apply the second null construction at $Q$, and call the raw planar midpoint $\bar Q$. The **actual book spine** is the perpendicular bisector of the distinct planar points $\bar Q,Q^\star$. Orient its unit normal $n$ from $\bar Q$ to $Q^\star$ and write the line $n\cdot x=h$. The fixed anchor pair must lie strictly on its positive side; the raw points $\bar P,\bar Q$ and any further singleton's raw comparison point must lie strictly on its negative side. These literal open inequalities are part of the seed criterion. At positive sufficiently small width they hold at all the separate endpoints by continuity.

Then move the two raw $P$-endpoints to one page and the two raw $Q$-endpoints to a different page, using the common spine and the same signed normal depths. Their mutual physical wires are Euclidean distances from raw $P$-endpoints to reflected $Q$-endpoints, because unfolding those two pages reflects the entire second pair across the actual spine. Their distances to $A,B$ are the raw comparison distances, with no second reflection. The hyperbolic and unfolded Euclidean center-to-center vectors at $P$ have exactly the assigned yaw $\epsilon u_H,\epsilon u_E$ from the respective split vectors and distances exactly $\ell_H,\ell_E$.

## 3. Four analytic equations for the six-site problem

In either geometry $m=H,E$, write $d^m_{\sigma\tau}$ for the four $P_\sigma Q_\tau$ distances. Set
$$
 M^m=\tfrac14\sum d^m_{\sigma\tau},\quad
 B_P^m=\tfrac1{4\epsilon}\sum\sigma d^m_{\sigma\tau},\quad
 B_Q^m=\tfrac1{4\epsilon}\sum\tau d^m_{\sigma\tau},\quad
 C^m=\tfrac1{4\epsilon^2}\sum\sigma\tau d^m_{\sigma\tau}.
$$
The four analytic equations are equality of $M,B_Q$ and the vanishing of $(C^E-C^H)/\epsilon$, $(B_P^E-B_P^H)/\epsilon^2$. For nonzero width this is exactly equality of all four distances by the elementary Hadamard inversion. The masses match at zero when $\ell_H=\ell_E=\ell$, and $B_Q$ is the ordinary incoming first variation at $Q$. Let $W_H,W_E$ be the signed transverse components at $Q$ of its unit splitting direction, as measured by positive rotation of the forward geodesic from $P$ to $Q$ and parallel transport. At a common solution of those two seed rows, $W_E^2=W_H^2$. Require $W_H\ne0$.

For clarity of analytic divisibility, in a neighborhood of all seed variables both $P$-velocities are tangent at $\epsilon=0$ by construction. The mixed second derivative of endpoint distance is $-vw/S_m(\ell_m)$ in transverse components, with $S_E(L)=L,S_H(L)=\sinh L$, from the transverse Jacobi field with fixed endpoints. The $P$-velocity transverse component is $-\sin(\epsilon u_m)$; the centered Hadamard mixed Taylor has no term linear in $\epsilon$ at fixed live centers and directions. Hence the divided mixed row extends and its value at zero is
$$
 \frac{u_EW_E}{\ell_E}-\frac{u_HW_H}{\sinh\ell_H}.
$$
The centered outgoing statistic $B_P^m$ has first term $-\cos(\epsilon u_m)$, and second-order term $\epsilon^2(d_{ttt}/6+d_{tss}/2)$ in local arclength endpoint shifts. At zero yaw, $d_{ttt}=0$. Along the tangent shift toward $Q$, $d_{ss}(t,0)=W_m^2 S_m'(\ell_m-t)/S_m(\ell_m-t)$, so $d_{tss}(0,0)=W_m^2/S_m(\ell_m)^2$. Thus the normalized outgoing row is analytic, with value
$$
 \frac12\left[u_E^2-u_H^2+\frac{W_E^2}{\ell_E^2}-\frac{W_H^2}{\sinh^2\ell_H}\right]
$$
at zero. The mixed and outgoing rows are solved by
$$
 u_E=\pm |W_E|/\sinh\ell,\qquad
 u_H=(\sinh\ell/\ell)(W_E/W_H)u_E .
$$
Their $2$-by-$2$ Jacobian in $(u_E,u_H)$ is nonsingular since $W_E,W_H,u_E\ne0$ and $\sinh\ell>\ell$. The mean and incoming rows at zero are independent of $u_E,u_H$.

## 4. A literal proven nonregular finite-six seed

Choose $L=2$, $P$ at polar radius $3/2$ with $(\cos\theta,\sin\theta)=(3/5,4/5)$, and raw comparison signs $\sigma_P=\sigma_Q=+1$. Use the plus null slope at $P$ with reversed orientation, and the minus slope at $Q$ with forward orientation. On the diagonal $\ell_E=\ell_H=\ell$, let the incoming residual be Euclidean minus hyperbolic cosine of the $Q$-velocity to $P$. The runner certifies a bracket
$$
 1.39915659611470<\ell<1.39915659611490
$$
with opposite endpoint signs $+5.35\cdot10^{-15}$ and $-7.41\cdot 10^{-15}$ (the displayed figures are rounded; directed signs are asserted) and derivative between $-.063835$ and $-.063833$ on the full bracket. It asserts all four strict spine distances $>.138$ and the common incoming cosine in $(.78,.79)$. Here the raw Q to reflected Q segment defining the spine has length $>.42$. The runner evaluates $\operatorname{acosh}$ by directed monotonic inversion and exact outward automatic differentiation in $\ell$.

The diagonal incoming derivative plus the mean difference $\ell_E-\ell_H$ give rank two in $(\ell_H,\ell_E)$. The two yaw rows have the separate nonzero determinant proven above. The analytic implicit function theorem therefore produces exact six-site book configurations for all sufficiently small positive $\epsilon$, with fixed anchor double $A,B$ at distance $2$. The strict gates and nonzero perturbation give positive-height distinct marks. The proof also permits local variation of $L,P$. No positive lower bound for admissible $\epsilon$ is required.

There is no four-collinear tower. A quartet containing both anchors includes a point off their line already in the limit. For a quartet containing one anchor and three companions, some companion pair has a limiting geodesic direction at $P$ or $Q$ which is not radial to that anchor: in polar coordinates about either anchor radial velocity has strictly larger Euclidean comparison norm, by the same $\alpha_r>0$ argument. Hence such a quartet cannot remain collinear along a sequence tending to zero width. For the four companions only, $Q$'s verified incoming cosine is strictly between $-1$ and $1$, so its limiting pair direction is not tangent to $PQ$ and collinearity is again impossible for small positive width.

## 5. Conditional seventh criterion, without three shrinking double pages

Place a hyperbolic singleton $D$, distinct from the anchor line and the other centers, in a fourth page, use either raw comparison sign for $D$, and enforce a strict negative-side spine gate for its raw comparison point. For each of $P,Q$, require equality of the centered mean of its two distances to $D$, and equality of their first centered difference divided by $2\epsilon$. These are four analytic rows. At zero width they are exactly two distances and two signed first variations from the old $P,Q$ centers to the marked singleton. All anchor-$D$ distances are preserved by the raw comparison construction already.

On $\ell_E=\ell_H=\ell$, the five seed rows to test are: the incoming $Q\to P$ cosine residual and these four singleton rows, in the six real variables
$$
 (L,\ r_P,\theta_P,\ \ell,\ r_D,\theta_D).
$$
All discrete comparison side signs and null branches must be declared. If the five rows have an exact common seed with a rank-five Jacobian and all stated strict gates (including $Q$'s non-tangency), then the full analytic system has rank eight in nine variables after including the mean and two yaw variables. The analytic implicit function theorem yields literal $2+2+2+1$ four-page exact hyperbolic seven-site configurations at sufficiently small positive width. The four extra equations have not been solved here. This conditional operator keeps one double separated throughout and does not presume a singleton on any fixed old six or on the all-three shrinking branch.

[Standalone directed replay](../experiments/r144-finite-anchor-six-seed-q54.mjs). Exact square-root, derivative, and strict-gate bounds were independently rechecked. No seven-site seed or Lean proof is supplied.
