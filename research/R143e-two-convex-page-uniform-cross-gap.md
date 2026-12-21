# R143e: Two convex-glued Euclidean pages cannot approximate a hyperbolic cross

Consider **two Euclidean planes** glued along any closed convex seam $K$ containing the origin, with each positive ray completely straight in its own chart. After folding both charts into one plane, their unit vectors $u,v$ have angle $\theta\in[0,\pi]$, and the mixed distance is
$$
 D(s,t)=\min_{p\in K}\bigl(|su-p|+|tv-p|\bigr).
$$
This exact intrinsic gluing formula follows since a path must meet the seam; any extra crossings can be projected to the folded plane without reducing either of the two endpoint-to-seam lower bounds. The minimum is attained, since its objective tends to infinity with $|p|$. No semialgebraicity, finitely many contacts, or fixed complexity of $K$ is assumed.

For every $R>0$, there is a **strictly positive** worst-pair error in approximating $h$ on $[0,R]^2$ by this architecture, uniformly over both the angle and $K$. First prove that no exact match exists, using endpoint derivatives.

### Two opposite switch patterns at the diagonal

For $s=t=r\in(0,R)$ put
$$
 H=h(r,r)=2\operatorname{arsinh}(\sinh r/\sqrt2),\quad
 a=\partial_s h(r,r)=\partial_t h(r,r)=H'/2,\quad
 b=\sqrt{1-a^2}.
$$
Assume $0<\theta<\pi$. Write $C=\cos(\theta/2)$, $S=\sin(\theta/2)$, and pick folded vectors $u=(C,-S)$, $v=(C,S)$. If a minimizing $p$ is an endpoint it yields the straight folded distance $2rS$. This can happen at most at one positive radius, since $H/r$ is strictly increasing: $H(0)=0$ and $H''=2\sinh r/(2+\sinh^2r)^{3/2}>0$.

At every other diagonal radius, fix any minimizing $p$, whose norm-sum as a function of $(s,t)$ is differentiable at that pair. If the whole profile is exact, that norm-sum lies above $h(s,t)$ and touches it, hence its partial derivatives equal those of $h$. Let $r_X,r_Y>0$ be its two arm lengths, with $r_X+r_Y=H$. The unit vectors from the tips to $p$ have components
$$
 A=(-aC+\epsilon_X bS,\ aS+\epsilon_X bC),\qquad
 B=(-aC-\epsilon_Y bS,\ -aS+\epsilon_Y bC),
 \qquad \epsilon_X,\epsilon_Y\in\{\pm1\}.
$$
They must satisfy $r_X A-r_Y B=(0,2rS)$.

* If $\epsilon_X=\epsilon_Y=\epsilon$, the horizontal equation gives $aC(r_X-r_Y)=\epsilon bS H$. Substitution in the vertical equation gives $H/a=2r$, i.e. $H=rH'$, contrary to strict convexity from zero.
* If $\epsilon_Y=-\epsilon_X$, the vertical equation is $H(aS+\epsilon_XbC)=2rS$, whether or not the horizontal component vanishes. Since $H<2r$ and $a<1$, this forces $\epsilon_X=+1$ and
$$
 \cot(\theta/2)=\frac{2r/H-a}{b}. \tag{1}
$$
The right side is analytic and nonconstant on positive radii: it tends to $1$ at zero and to $+\infty$ at infinity, using $H=2r-\log 2+O(e^{-2r})$, $a\to1$ and $b=(2+\sinh^2r)^{-1/2}$. By analytic uniqueness it cannot be fixed on any open subinterval. This contradicts (1) after excluding at most the one straight-distance radius.

If $\theta=\pi$, $D(r,r)$ is at least the folded chord $2r>H$, already impossible.

### Parallel coincident folded rays

If $\theta=0$, use unequal $s,t>0$. A contact cannot equal a tip because $h(s,t)>|t-s|$. Let $a_s,a_t$ be the partial derivatives of $h$ and $b_s,b_t$ their positive complementary sines. Matching endpoint derivatives gives unit arms with x-components $-a_s,-a_t$, and opposite y-side signs are impossible since both reach the same point. Therefore $r_X b_s=r_Y b_t$. Eliminate the lengths using their sum $h$: the horizontal displacement would have to be
$$
 t-s=\frac{h}{b_s+b_t}(-b_t a_s+b_s a_t)
      =h\coth(h/2)\tanh((t-s)/2).
$$
Indeed $b_s=\sinh t/\sinh h,\ b_t=\sinh s/\sinh h$, and
$\sinh^2t\cosh s-\sinh^2s\cosh t=(\cosh t-\cosh s)(\cosh h+1)$.
The even function $q/\tanh(q/2)$ is strictly increasing in $|q|>0$, while $h>|t-s|$, contradicting this equality.

### Upgrade to a uniform approximation obstruction

In a radius-$R$ window only $K\cap \overline B(0,2R)$ matters: a route via $O$ costs at most $2R$, whereas any contact with $|p|>2R$ costs more. The nonempty compact convex subsets of the fixed ball that contain $O$ form a compact family in Hausdorff distance. Closedness follows by taking limits of convex combinations; compactness can be obtained by compactness of the distance functions on the fixed ball. Angles also lie in a compact interval. The metric formula has a uniform perturbation bound $2d_{\rm Haus}(K,K')+R|\theta-\theta'|$ after truncation and aligning the first ray. Therefore a sequence of shrinking worst-pair errors would yield an exact limiting profile, just ruled out. By the separate Lipschitz bounds on $D$ and $h$, a sufficiently fine fixed finite dyadic radius grid already witnesses a positive uniform gap in this architecture. No explicit numerical gap is asserted.

This result is independent of the existing [fixed finite semialgebraic atlas obstruction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/fixed-finite-atlas-continuum-scope.md): it allows an arbitrary convex seam and unlimited contact count, but it fixes the whole rays in the two planes. It does not exclude more charts, higher dimensional geometry, arbitrary spectral spaces, or the genuine one-source convex-seam construction. In the latter $F=(-\log C,0)$ is a single off-axis focus, not all points of a second ray through the same seam origin.


The analytic argument was independently checked. For the distinct positive direction, see [the fixed-field spectral completion criterion](R143b-finite-approximation-to-spectral-completion.md): it remains open whether less restrictive jointly priced architectures can supply its finite witnesses.

### Closed seams

The metric argument in fact needs only a nonempty closed seam containing the origin, with its two identifications related by a Euclidean isometry. The fold is 1-Lipschitz for the intrinsic gluing length metric; any cross-page path hits the closed seam, and the two straight arms give the matching upper bound. The contact minimum and its perturbation bound are unchanged. For compactness after truncation use all nonempty compact subsets of the fixed ball containing the origin, not just convex ones. Thus convexity is unnecessary for this metric obstruction. This does not claim that nonconvex seams produce CAT(0) or compatibly priced spaces.
