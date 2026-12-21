# R143j: unique folded focus for the whole one-source profile

Fix $a>0$, $C=\cosh a>1$, $c=\log C$, and $H(t)=\operatorname{arcosh}(C\cosh t)$ for $t\ge0$. Fold two Euclidean pages into the same plane, with $Y_t=(t,0)$ on page two and a single $F=(x,y)$ on page one. Let $K$ be any nonempty closed controller and use the detour
$$
 D(F,Y_t)=\min_{p\in K}(|F-p|+|Y_t-p|).
$$
If $D(F,Y_t)=H(t)$ for all $t\ge0$, then necessarily
$$
 F=(-\log\cosh a,0).
$$
The controller need not be convex and need not include the center. This is a metric necessity; it makes no new price claim.

## Proof of uniqueness

We have $H(t)=t+c+O(e^{-2t})$, $H'(t)=1+O(e^{-2t})$, and $1-H'(t)^2=O(e^{-2t})$. These follow directly from the hyperbolic cosine formula and its derivative (in fact $1-H'(t)^2=(C^2-1)/\sinh^2H(t)$). Also $H(t)>t+c$ for every $t$, because $\cosh(t+c)<C\cosh t$.

Since the detour is at least the folded chord, comparison of $H(t)$ with $|Y_t-F|$ at infinity first gives $c+x\ge0$. Suppose $c+x>0$. For all sufficiently large $t$ the target is strictly greater than the chord, so no minimizing contact is a tip. Fix any minimizer $p$; its differentiable norm-sum as a function of the target parameter lies above the already exact $H$ and touches it. Therefore the unit vector from $Y_t$ to $p$ must be
$$
 d_t=(-H'(t),\ \pm\sqrt{1-H'(t)^2}).
$$
Let $r=|Y_t-p|>0$. Squaring the exact remaining arm length $H-r=|Y_t+r d_t-F|$ yields
$$
 r=\frac{H(t)^2-|Y_t-F|^2}{2(H(t)+(Y_t-F)\cdot d_t)}
   =t+\frac{c^2-x^2-y^2}{2(c+x)}+o(1).
$$
Indeed the numerator is $2t(c+x)+c^2-x^2-y^2+o(1)$, and the denominator is $2(c+x)+O(t e^{-2t}+e^{-t})$, whose error remains $o(1)$ even after multiplication by $t$. This estimate is uniform in the choice of transverse sign. Consequently $p=(t,0)+r d_t$ tends to $(u,0)$ for a finite $u$, and closedness puts $(u,0)$ in $K$. Taking the limit in the arm equation gives $|F-(u,0)|=c+u$. For $t>u$, routing through that one admissible point costs $t+c$, strictly below the target, a contradiction.

Thus $c+x=0$. The squared folded-chord lower bound gives $y^2\le H(t)^2-(t+c)^2\to0$, so $y=0$, as claimed.

## Two sources cannot coexist in this architecture

If two old sources at distinct hyperbolic X radii $0<a<b$ are in the **same first Euclidean page**, their same-page distance is Euclidean. Exact profiles against the whole straight Y ray force the distance between them to be $\log\cosh b-\log\cosh a<b-a$, since $(\log\cosh)'=\tanh<1$, contradicting their target axial distance. No assumption is made that their desired hyperbolic center is a shared point of the controller, that the controller has finite complexity, or that the old page has a straight ray through the center. This complements the [exact genuinely priced one-source construction](R143i-one-radius-and-complete-priced-perpendicular-line.md).

The same proof rules out cofinal approximation in this architecture, even with the controllers and both folded sources changing on each grid. If the samples are merely in one common Euclidean page and their within-page distances converge to the Y-ray distances, align the origin and any fixed positive anchor in each folded frame. By the Euclidean cosine law each sampled axial coordinate tends to its prescribed radius and its transverse coordinate tends to zero. Thus the limiting frame is the fixed straight Y ray; we need not assume exact finite-stage collinearity. Bounded target distances to $Y_0$ bound the source coordinates by the folded-chord inequality, and imply the presence of a bounded point of each controller (take a minimizing or near-minimizing contact for one source to $Y_0$). Pass to a subsequence of the two folded sources. The distance functions of the closed controllers are now equi-Lipschitz and uniformly bounded on every bounded ball. A locally uniform diagonal subsequence gives a distance function of a nonempty closed $K$: its zero set is nonempty by the bounded contact, every bounded limit of old controller points lies in it, and each point of the zero set can be approximated by old controller points. Taking nearest points in the Euclidean plane shows that the limit function is exactly $d(\cdot,K)$. For any fixed source/target pair, upper passage for the detour uses a fixed limiting contact approximated by old points; lower passage uses an approximating minimizing contact, which is bounded because routing via the bounded controller point gives a uniform upper cost. Thus the limiting complete mixed profiles are exact, first on the dense Y union and then everywhere by Lipschitzness. The old axial distance also passes to the limit, contradiction.

This does not rule out feeds through distinct pages, a Y ray split across successively priced charts, or other intrinsic metric/spectral constructions. It identifies why the successful one-source optical seam cannot simply be re-used for two sources on its first planar bank.

The profile and compactness arguments were independently checked. This is not a formal Lean result.
