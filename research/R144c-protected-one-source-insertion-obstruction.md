# R144c: a protected one-source bank blocks nearby outer X insertions

**Result.** In the specific genuine one-source optical price of [R143i](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R143i-one-radius-and-complete-priced-perpendicular-line.md) with $a=1$, retain the full physical prices of the old labels $O,F=X_1,Y_{1/2}$. No CAT(0) spectral extension preserving those prices can insert an outer positive-axis $X_b$ with the three exact target distances to these labels for any $1<b\le1.06$. The obstruction uses the actual old convex hull; it is independent of how many new planes, banks, controllers, or tail pieces are allowed. It does **not** apply to a reselected old character with the same distances.

## Old priced support and a finite geodesic guard

For the [registered optical seam](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/one-source-convex-hyperbolic-seam.md), set $c=\log\cosh a$, $F=(-c,0)$, $Y_t=(t,0)$, and $H=h(a,t)$. At $t=0$, the actual optical contact is
$$
 p_0=(0,r_0),\qquad r_0=(a^2-c^2)/(2a),
$$
strictly between $O$ and $F$ on their glued geodesic. The outgoing unit direction toward $F$ in its physical page is $u=(F-p_0)/(a-r_0)$. Here each planar page is itself isometric, and the calibrated detour geodesics are true geodesics in the priced gluing.

At $t=\tfrac12$ the exact optical contact is $p_t=(t-Rh_t,R\sqrt{1-h_t^2})$, where $h_t=\partial_t h(a,t)$ and
$$
 R=\frac{H^2-(t+c)^2}{2[H-(t+c)h_t]}.
$$
Put $\ell=H-R=|F-p_t|>0$ and $k=u\cdot (F-p_t)/\ell$. For a short step $\rho\in(0,a-r_0)$, the true old axial point $P=F-\rho u$ has $d(O,P)=a-\rho,\ d(F,P)=\rho$. The admissible physical route via $p_t$ gives
$$
 d(P,Y_t)\ \le\ R+\sqrt{\ell^2-2\rho\ell k+\rho^2},\qquad
 \frac{d(F,Y_t)-d(P,Y_t)}{\rho}\ \ge\
 k_\rho:=\frac{2\ell k-\rho}{\ell+\sqrt{\ell^2-2\rho\ell k+\rho^2}}. \tag{1}
$$
No optimality is needed for the shifted source $P$. If only $O,F,Y_t$ were explicitly retained, their full prices determine their actual priced convex hull by [Zhou v3 Thm. 3.15(2)](https://arxiv.org/pdf/2611.38525v3#page=55), so the distance in (1) still persists. Alternatively retaining the fourth old mark $P$ and the four displayed distances/inequality suffices in any metric CAT(0) extension, without any claim that those four facts follow from the three original pairwise distances alone.

An exact directed Q54 evaluation for $a=1,t=\tfrac12,\rho=.001$, available as the [standalone certificate](../experiments/r144-protected-one-source-guard-q54.mjs), gives $a-r_0>.59,\ R>.36,\ell>.78$, and
$$
 k_\rho-\frac{h(1.06,\tfrac12)-h(1,\tfrac12)}{.06} > .00020.
$$
The lower bounds in the tape are $r_0>.4,\ell>.78$, while $a-r_0>.59$ also follows from its displayed $r_0$ enclosure (the tape checks $a-r_0>.59$ explicitly). Each formula uses actual directed interval operations; $\log\cosh a$ is enclosed by the positive $\operatorname{atanh}$ series with geometric tail. There is no fitting of small distance residuals.

Any proposed $N=X_b$ with true $d(O,N)=b,\ d(F,N)=b-a$ extends the same geodesic through $P,F$, by triangle equality and unique geodesics. Distance to $Y_t$ is convex on it. By (1),
$$
 d(N,Y_t)\ge H+(b-a)k_\rho .
$$
On the other hand $h(s,t)$ is convex in $s>0$, strictly so when $t>0$; differentiation gives $h_{ss}=\cosh s\cosh t\,\sinh^2t/\sinh^3h$. Hence its divided difference from $a=1$ to $b\le1.06$ is no bigger than its value at $1.06$. The forced row excess is $>.00020(b-1)$.

## Positive error floor even with approximate new axial wires

Suppose now the same old finite host is retained exactly and $d(O,N),d(F,N),d(N,Y_t)$ approximate the three target distances to within $\epsilon$, with $s=b-a>0$ fixed and $0<\epsilon<s$. Let $L=d(O,N)$ and $Q,Q_\rho$ be the points at arclengths $a,a-\rho$ on $[O,N]$. CN with $F$ and $[O,N]$ gives
$$
 d(F,Q)^2\le\frac aL[(s+\epsilon)^2-(L-a)^2]\le4s\epsilon.
$$
Then $d(P,Q_\rho)\le(1-\rho/a)d(F,Q)$ by convexity of distance from a common origin. Invoke the distance-to-$Y_t$ secant from $Q_\rho$ to $Q$ on $[O,N]$, and set $g=H+s\,k_\rho-h(b,t)$. Since $|k_\rho|\le1$,
$$
 g\le 2\epsilon+2[1+2(s+\epsilon)/\rho]\sqrt{s\epsilon}.
$$
In particular, when $g>0$, no extension with all three new errors strictly below
$$
 \min\!\left(s,\ g/4,\ \frac{g^2}{16s(1+4s/\rho)^2}\right)
$$
can retain this old host. With the concrete data one may replace $g$ by the explicit lower bound $.00020(b-1)$. No limit in which $b\to1$ with $s$ unscaled is asserted.

## Interior insertion and absolute minimal scope

In any priced CAT(0) extension that retains an old physical price of $A,B,Y$, the desired interior radial fraction $\tau/L$ lies at the canonical point $P$ of the old $[A,B]$, where $L=d(A,B)$. If a new mark $N$ realizes both endpoint distances up to $\epsilon$, applying CN at $P$ gives
$$
 d(N,P)^2\le\epsilon^2+4\epsilon\,\tau(L-\tau)/L\le\epsilon^2+L\epsilon.
$$
An old $P$-to-$Y$ gap $g>0$ from the desired wire therefore forces $\epsilon\ge g^2/(L+2g)$ when the new mixed wire must also be within $\epsilon$ (if $\epsilon\ge g$ the bound already holds). For the selected R143i optical character, $0<\tau\le r_0$ is on the actual Y page. Its positive-Y distances are $\sqrt{\tau^2+t^2}<h(\tau,t)$ at every $t>0$ (strict hyperbolic right-triangle comparison). For $r_0<\tau<a$ the interior lies strictly above the folded axis in the first Euclidean page along $p_0F$. If its entire positive-Y profile were exact it would violate R143j's necessary folded-focus formula. Thus retaining this entire fixed one-source character cannot yield a dense two-axis approximation by simply filling in its old axial segment. For the sign-doubling construction the restriction to the original positive portion can be taken unchanged on the entire old finite mesh before each limit; no conclusion is made for another spectral price realizing its same one-source distance table.


The guard, interval replay and continuation argument were independently checked. No analogous obstruction is asserted at larger radii or for a different old price.
