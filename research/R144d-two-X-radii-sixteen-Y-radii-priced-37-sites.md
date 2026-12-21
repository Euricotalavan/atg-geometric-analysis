# R144d: two X magnitudes and sixteen Y magnitudes via distinct priced banks

**Theorem.** In the fixed finite-field scope of the R81/R143i planar price inputs, one physical spectral system realizes the exact signed perpendicular hyperbolic cross with X magnitudes $1,2$ and Y magnitudes $1/2,1,\ldots,8$. There are 37 labels and 666 pair distances. This is a fixed grid with a second independent X magnitude and sixteen Y magnitudes; it does not yet price a continuum with two X magnitudes.

## 1. Old one-source seam and the new first hit

Set $a=1$, $b=2$, $C_r=\cosh r$, $c_r=\log C_r$, $H_r(t)=\operatorname{arcosh}(C_r\cosh t)$. Use the published one-source convex seam for $a$. In the registered coordinates O is the second-page $Y_0=(0,0)$, $Y_t=(t,0)$, and the old first-page focus is $F_a=(-c_a,0)$. The lower convex graph of the controller is the exact contact curve $p_a(v)=(x_a(v),y_a(v))$ in the one-source seam note; its tangent is known. The other planar coordinate to be copied later is $F_b=(-c_b,0)$.

The *new* route's first contact cannot reuse the old $p_a(t)$ at positive $t$; their prescribed terminal derivatives differ. Define $q(t)=p_a(v)$ by
$$
 y_a(v)\,[\partial_tH_b(t)]+(x_a(v)-t)\sqrt{1-(\partial_tH_b(t))^2}=0,
 \qquad x_a(v)\ge x_a(t).
$$
At $t=0$ it is $p_a(0)$. For $t>0$, the slope ratio $f(x)/(t-x)$ on the old lower graph $y=f(x)$ increases strictly for $x\in[x_a(t),t)$: the numerator of its derivative is $f(x)+(t-x)f'(x)$, is positive at the old contact by its seam tangent intercept, and increases because $f$ is strictly convex. The ratio starts at $\tanh a/\sinh t$ and tends to infinity, so there is exactly one root for the larger ratio $\tanh b/\sinh t$. This is the first entrance into the lower controller boundary along the target's incoming line. The directed interval checker independently brackets these roots at every selected radius. At zero $q(0)$ is strictly above $Y_0$ on the vertical line.

Let $e(t)$ be the reflection of the unit direction $Y_t\to q(t)$ across the actual old tangent at $q(t)$. It points out of the old controller into the old source page in the folded registered picture. Put $\ell_t=|Y_t-q(t)|$, $D_t=H_b(t)-\ell_t$. The new second contact is $p(t)=q(t)+\rho_t e(t)$, where
$$
 \rho_t=\frac{D_t^2-|q(t)-F_b|^2}{2(D_t+(q(t)-F_b)\cdot e(t))}.
$$
The checker proves the numerator, denominator, $\rho_t$ and $D_t-\rho_t$ positive. Therefore the original unsquared equation is exact: $|F_b-p(t)|=D_t-\rho_t$. It verifies that $Y_t,p(t)$ are strictly outside the same actual old tangent. If $Y_t^*$ is the reflection of $Y_t$ in that tangent, then $Y_t^*,q(t),p(t)$ occur in this order on a line. For every admissible old controller point $u$, $|Y_t-u|\ge|Y_t^*-u|$; hence the old distance $Y_t\to p(t)$ has exact lower and upper witnesses via $q(t)$, of value $\ell_t+\rho_t$.

## 2. One controller for all true second hits

Set $K_2=\operatorname{conv}\{p(t):t=0,1/2,\ldots,8\}$. For each $t$ the stand-alone replay checks
$$
 n_t\cdot(p(s)-p(t))>0\quad (s\ne t),\qquad
 n_t=e(t)+\frac{p(t)-F_b}{|p(t)-F_b|}.
$$
Thus $p(t)$ minimizes the Euclidean norm-sum with actual first focus $q(t)$, not just a virtual $Y_t^*$: its gradient at $p(t)$ is exactly $n_t$, and the whole controller lies in its inward half-plane. The norm-sum for $q(t)\to F_b$ is $\rho_t+|F_b-p(t)|=D_t$.

For $t=0$, the old reflection direction is exactly the ray $q(0)\to F_a$; this follows from first variation at the original one-source contact. Explicitly put $m=c_a/a$ and $q(0)=(0,r_0)$, where $r_0=a(1-m^2)/2$. The old tangent is proportional to $(1,-m)$, so reflection of $(0,1)$ gives $(-2m,m^2-1)/(1+m^2)=(F_a-q(0))/(a-r_0)$. The checker finds $\rho_0>|q(0)-F_a|$, so the points are ordered $q(0),F_a,p(0)$. Replacing the first focus $q(0)$ by $F_a$ retains the same supporting gradient at $p(0)$. Consequently the $K_2$ wire from $F_a$ to $F_b$ has exact length $b-a$: $O\to q(0)\to F_a$ has length $a$, while the full proposed $O\to q(0)\to p(0)\to F_b$ route has length $b$.

The [stand-alone directed Q54 checker](../experiments/r144-second-X-source-sixteen-Y-grid-q54.mjs) uses finite first-root brackets, outward cosh/sinh and logarithm series, exact square roots and signed inequalities. It checks all $17\cdot16$ off-contact supports in the **one** second hull. Its minimum inward support is $>3.95839\cdot10^{-9}$, smallest second arm $>.70548$, old outside separation $>.00014113$, and $p(0)$ is beyond $F_a$ by $>.29451$ in true old axial length. These are strict support and sign certificates, not tolerances around target distances. The exact lengths come from the reflection identities and the positive unsquared branch.

## 3. Simultaneous prices and signed restoration

For the first selection, take a finite old controller containing all original $p_a(t)$ and all new $q(t)$. It is contained in the convex old seam and includes each actual minimizer, so it preserves both families of exact optical rows. Predeclare every $p(t)$, the physical $F_b$ coordinate, and all required page and controller labels in the old Euclidean source plane. Apply Chessa v4 Theorem 23 and Corollary 28 to the two Euclidean pages, preserving their pure prices and jointly pricing the old $F_a\to Y_t$ and future-feed $Y_t\to p(t)$ wires. If using a finite old support, include an enclosing flat polygon to supply the actual priced chart by canonical hull determination; equivalently use the established whole-planar host from planar selection compactness. The old $Y_t,q(t),p(t)$ are now actually collinear along their metric geodesic.

In the relative one-designated-site selection over $K_2$ (the form used in [R90](R90-thirteen-mark-cross.md), with the old full price retained), prescribe all $q(t)\to$ new $F_b$ wires and $F_a\to$ new $F_b$ together, preserving the whole old finite price. This passes the required planar-support premise: every physical endpoint $q(t),F_a,F_b$ and every shared $p(t)$ is in the same retained old Euclidean source plane. All virtual reflections were used only for optical comparisons, not as price labels. The new $q(t)\to p(t)\to F_b$ pair of segments is geodesic by exact wire equality. Concatenating with the old $Y_t\to q(t)\to p(t)$ segment gives a local geodesic at both real joints (both shared arms have positive length), hence the true CAT(0) geodesic of length $H_b(t)$. At zero this contains $F_a$, giving the exact X axis.

In the actual retained Euclidean Y page, the X ray initially follows $O\to q(0)$, a positive vertical segment, while the Y ray is horizontal. Therefore the true initial angle is precisely $\pi/2$. CAT(0) hinge comparison gives that $O$ is nearest to $F_b$ on the full $[O,Y_8]$, including unmarked fractions. Use the R81b one-site free-copy of $F_b$ over that Y segment; its opposite copy lies at distance 4 with midpoint $O$, and the full price-preserving hull correspondence copies $F_a$ and all its Y wires. Then $d(Y_8,X_s)$ is even along the resulting signed X diameter because this hull correspondence fixes $Y_8$ and exchanges the two halves. Convexity puts its minimum at $O$. One final free copy of $Y_8$ over that diameter transports all Y fractions, including the prescribed half-integer marks. All signed wires are consequently exact with one physical scale.

Only the finite list of second supports above is certified. A continuum proof needs all $p(t)$ to give one globally supported second controller on cofinal windows, or another simultaneous approximation. Neither the old one-source curve nor the closed asymptotic formula alone asserts that property.

Two independent audits checked the true old and new joints, the relative pricing and signs, and replayed the exact integer inequalities. This is a finite computer-assisted geometric proof and a source-based spectral lift, not a Lean proof.
