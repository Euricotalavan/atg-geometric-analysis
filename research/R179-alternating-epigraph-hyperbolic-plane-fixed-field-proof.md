# A compatible spectral price on the hyperbolic plane from alternating convex seams

**Proof submitted for independent audit.** Fix a field admitting the full planar input \(J_{\rm pl}\) and the relative planar selection of R145b (in particular work in the previously audited finite-prime-field regime). Then \(\mathbb H^2\), with its curvature-\(-1\) metric, has a compatible spectral price over that fixed field. The proof realizes every finite marked subset to arbitrarily small error by one jointly priced **finite** chain. No infinite geometric gluing, circular chart identification, sign reflection, or preservation of arbitrary previously chosen characters is required.

## 1. One finite actual priced chain

Fix a polar radial bound \(R>0\). Use any fixed sector aperture \(0<\Theta<\pi\) (one can take \(\Theta=\pi/2\)) and set \(\delta=\Theta/N\). Take \(N+1\) copies \(P_0,\ldots,P_N\) of the same full planar price \(J_{\rm pl}\), with **literal identical** registered \((r,y)\) coordinates. For \(1\le i\le N\) designate the shared adjacent controller to be
\[
 K_i=\{(r,y):0\le r\le R,\quad (-1)^iy\ge(\delta/2)\sinh r,\quad |y|\le H\},
 \tag{1}
\]
where \(H>(\delta/2)\sinh R\). Each is compact convex of positive diameter: \(\sinh r\) is convex on \(r\ge0\), and reflection in the horizontal axis exchanges the two signs. Adjacent controllers intersect exactly in \(O=(0,0)\). Full old prices survive inductively by [R145b Lemma 1](https://raw.githubusercontent.com/Euricotalavan/atg-geometric-analysis/main/research/R145b-recursive-priced-planar-banks-and-separated-seams.md), applied at each step to the **actual** last plane and the same \(J_{\rm pl}\). This gives, in a single compatible spectral host after finitely many extensions, the exact adjacent metric
\[
 d(x^{(i-1)},y^{(i)})=\min_{z\in K_i}
                         (|x-z|+|z-y|).
 \tag{2}
\]
This uses the admitted [Chessa v4 Thm. 23 and Cor. 28](https://hexagonmath.org/pdf/2612.02196v4#page=26) on folded slots in one actual pure plane, and the relative finite-menu and fixed-field limit in Lemma 1. No planar theorem is applied to remote already nonplanar points. The disjoint-consecutive-seam theorem is **not** invoked for (1).

Every page \(P_j\) carries its own actual radial rail \((r,0)\), \(0\le r\le R\), and their origins are the same real O through the declared shared adjacent controllers. Within each rail all distances are exactly absolute differences of radii. Think of the rail in page \(P_j\) as polar angle \(j\delta\) only for comparison with the target; this marking is not a physical coordinate rotation or any asserted isometry between arbitrary relative tensor prices.

## 2. True mixed rows from a finite Euclidean minimum

Consider a pair with radii \(a,t\) on pages \(P_p,P_q\), \(p<q\); their target angle gap is \(\theta=(q-p)\delta\le\Theta<\pi\). Minimize the sum of actual Euclidean leg lengths through the whole compact product \(K_{p+1}\times\cdots\times K_q\). Fixing all gate abscissae, the ordinates on neighboring gates have opposite signs, so each intermediate leg's vertical separation is the sum of their moduli, and each endpoint leg's vertical separation is its one gate modulus. All terms are nondecreasing in every modulus. Thus an optimal choice uses precisely \((-1)^i(\delta/2)\sinh r_i\) at each gate. It suffices to minimize in the independent real radii \(r_i\in[0,R]\).

Assign the artificial hyperbolic polar angles \(p\delta\) and \(q\delta\) to the endpoints and \((i-\tfrac12)\delta\) to gate \(i\). On an interior leg with radii \(r,s\) the actual Euclidean objective term is
\[
 L_i=\sqrt{(r-s)^2+(\delta/2)^2(\sinh r+\sinh s)^2}.
 \tag{3}
\]
On either end leg it is \(\sqrt{(r-s)^2+(\delta/2)^2\sinh^2 r_{\rm gate}}\). If there is just one gate, both legs are endpoint legs.

An optimal route that avoids zero radii is already an actual spectral geodesic. Indeed each pure leg is positive: its ordinate difference is nonzero (opposite signed gate ordinates, or one nonzero gate ordinate and a zero endpoint ordinate). By global minimality each gate is a minimizer for the two adjacent Euclidean legs with the two neighboring positions fixed. The two neighbors belong to the two correct adjacent genuine planes by their shared registrations. By (2), their two legs therefore form an **actual** geodesic. The overlapping positive legs make the entire concatenation locally geodesic, hence geodesic in the complete CAT(0) priced enlargement. This certifies its exact length even if there are other remote identifications. It does not assert the raw quotient length metric for every pair in overlapping charts. We verify positivity for the needed nonzero-radius pairs below; extremely near-O rows need only the exact O feeds.

## 3. Uniform lower and upper metric comparisons

Let \(D_i\) be the true hyperbolic polar distance for radii \(r,s\) and assigned angle gap \(\Delta_i\), with \(\Delta_i=\delta\) interior and \(\Delta_i=\delta/2\) on the ends. The hyperboloid formula and \((\cosh\sqrt z)'\ge1/2\) give
\[
 \cosh D_i=\cosh(r-s)+2\sinh r\,\sinh s\sin^2(\Delta_i/2),\qquad
 D_i^2\le(r-s)^2+\Delta_i^2\sinh r\,\sinh s .
 \tag{4}
\]
By AM–GM, \(D_i\le L_i\) on every interior leg. For an endpoint leg, if \(r_b\) is its boundary gate and \(r_e\) its endpoint, (4) gives
\[
 D_i^2-L_i^2\le(\delta/2)^2 \sinh r_b(\sinh r_e-\sinh r_b)
        \le C_R\delta^2|r_e-r_b|.
\]
For distinct radii divide by \(D_i+L_i\ge|r_e-r_b|\); for equal radii \(D_i^2-L_i^2\le0\). Thus \(L_i\ge D_i-C_R\delta^2\) on both ends, uniformly including near zero. The hyperbolic polar triangle inequality proves that every route objective is at least \(h_\theta(a,t)-O_R(\delta^2)\), where \(h_\theta\) is the target hyperbolic distance at angle \(\theta\).

For the upper bound take the true hyperbolic geodesic of these terminal points, when \(a,t>0\) and \(0<\theta<\pi\), and sample its radial coordinate at the artificial gate angles. It is a monotonic-angle polar graph: its Klein-model chord lies in the sector and meets every intervening ray once, with actual hyperbolic radius \(r(\alpha)\le\max(a,t)\) by convexity of the ball about O. Explicitly its radial Klein coordinate is
\[
 \tanh r(\alpha)=
 \frac{\sin\theta}{\sin(\theta-\alpha)/\tanh a+\sin\alpha/\tanh t},
 \qquad 0\le\alpha\le\theta ,
\]
using the angle measured from the first endpoint. It is positive and smooth for this pair. Its arc speed is \(\sqrt{r'(\alpha)^2+\sinh^2 r(\alpha)}\).

Here is a uniform error proof that does not need upper bounds on the polar derivatives. On each angular cell put \(V_i=\int_{\rm cell}|r'(\alpha)|\,d\alpha\) and \(J_i=\int_{\rm cell}\sinh r(\alpha)\,d\alpha\). The transverse component in (3), or in its endpoint version, is \(\Delta_i\) times respectively the endpoint average of \(\sinh r\), or the gate-end value \(\sinh r_b\). In both cases it differs from \(J_i\) by at most \(\Delta_i\cosh R\, V_i\), since every sampled value lies in the range of \(\sinh r\) on that cell. By the Euclidean norm triangle inequality, the sampled leg length is at most
\[
 \sqrt{(r-s)^2+J_i^2}+\delta\cosh R\,V_i.
\]
By Minkowski's integral inequality the first term is no larger than the hyperbolic geodesic's true cell length. Sum over cells, using \(\sum_i V_i\le h_\theta(a,t)\le a+t\le2R\). The product minimum is at most \(h_\theta(a,t)+2R\cosh R\,\delta\), uniformly in angles and positive endpoint radii. No per-cell curvature or station derivative bound is required.

There is \(\gamma=\gamma(R,\Theta)>0\) with \(a+t-h_\theta(a,t)\ge \gamma\min(a,t)\) throughout this sector. For \(\Theta=\pi/2\) one can get this by monotonicity from the right-angle profile. More generally let \(0<a\le t\le R\), write \(s\in[0,a]\), and \(C=\cos\Theta>-1\). It suffices by angular monotonicity to take \(\theta=\Theta\). For \(0<\Theta<\pi\) differentiate the cosine rule:
\[
 \partial_s h_\Theta(s,t)=
 \frac{\sinh s\cosh t-\cosh s\sinh t\,C}
      {\sqrt{(\sinh s\cosh t-\cosh s\sinh t\,C)^2+
                   \sinh^2 t\,(1-C^2)}}.
\]
After dividing numerator by \(\sinh t\), its absolute value is at most \(2\cosh R\) for \(s\le t\), and the remaining term in the denominator is \(1-C^2>0\). Thus this derivative is bounded above by a constant \(<1\). Integrate from \(h_\Theta(0,t)=t\). If \(\min(a,t)\ge c_{R,\Theta}\delta\) for a sufficiently large fixed constant, the upper route candidate is therefore strictly shorter than \(a+t\). A product route hitting any zero minimizing radius (whose minimal ordinate is also zero) has length at least \(a+t\) by telescoping radial lengths on the two sides. Hence the lowered-ordinate minimum has no zero radii. Section 2 certifies the actual mixed distance for such pairs. For smaller minimum radii, both the actual and target distances are in \([|a-t|,a+t]\) by their common exact O feeds. This proves uniform error \(O_{R,\Theta}(\delta)\) for the full set of requested cross-page rails, *including* near O. A pair on the same page already has exact target arclength at angle zero.

## 4. All finite hyperbolic menus and the fixed-field complete plane

For a finite set of target polar points with \(r\in[0,R]\) and \(\theta\in[0,\Theta]\), place each radius on the actual page indexed by its nearest \(j\delta\). The induced angular changes cost at most \(\sinh R\,\delta/2\) per point in the **target** metric, by the polar circular arc; thus any pairwise target error from rounding is at most \(\sinh R\,\delta\). At those rounded rail directions the preceding proof uses the contiguous subchain \(p,\ldots,q\) for every pair, in the very **same** full selected price. If distinct target angles ever round together, their correct rounded target radial difference is the pure within-page distance; for a fixed finite list all distinct angular directions are eventually distinct. One can put the actual auxiliary O in the finite menu or omit it. No approximate angular identification of prices is used.

Finally any finite subset of \(\mathbb H^2\) lies strictly to one side of some geodesic line separated from a ball containing it. For example take the perpendicular line at a point farther along a ray than that ball's radius; the line distance to the ball center then exceeds the radius. Choose the auxiliary polar O on that separated line. Every target direction is strictly inside a common open semicircle, so their finite angular span is \(<\pi\). Rotate the auxiliary polar coordinates to put this span in \([0,\Theta]\) for some \(\Theta<\pi\). Alternatively one may use just a \(\pi/2\) sector for every finite subset by target isometry: the distance from a point at radius \(D\) on its bisector to either boundary geodesic is \(\operatorname{asinh}(\sinh D\sin(\pi/4))\to\infty\), hence the sector contains arbitrarily large hyperbolic balls. These auxiliary centers and radial caps may vary between finite target menus. The marked target metric and one fixed admitted field are the only shared limit data.

By the fixed-field physical-price compactness [R143b](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4a385f873980da741f99655714b8a33358f7fb71/research/R143b-finite-approximation-to-spectral-completion.md), deduced from [Euclidean geometry §§2.2–2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=9), the simultaneous arbitrary-precision finite approximations give one compatible physical spectral price on \(\mathbb H^2\). In that argument use one fixed target point as the pointed-limit basepoint, not the auxiliary O, which is free to change or go far away. All required marked distances to that basepoint stay bounded on cofinal witness menus. Their common physical unit is the one used throughout (1)–(6); normalization is per finite support by its own positive diagonal price according to R143b. The whole-plane conclusion neither closes a cycle of physical sheets nor asks independently selected local charts to agree. The signed perpendicular cross is then a restriction of that same hyperbolic metric and full price; no separate operation is needed.