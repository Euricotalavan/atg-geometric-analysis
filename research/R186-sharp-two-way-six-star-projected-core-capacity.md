# Sharp two-way native capacity in projected-core six-star prices

**Scope.** This concerns actual compatible full prices on the old **six-star**, not a price of the crossed tripod. Let the old six unit rays from $O$ be grouped into two families $X,Y$, each with three tips. Let $S_X=\{O\}\cup X$ and $S_Y=\{O\}\cup Y$. Within the projected-core diagonal profiles of [Grenfell Theorem 1.3](https://hexagonmath.org/pdf/2612.03435v1#page=2), impose only a cap
\[
 w_6=\delta(X\cup Y)\le U,\qquad 10/3\le U\le4\sqrt2-2.
\]
Write $B=6-U$. The largest possible value of the minimum of the six actual scalar controlled capacities
\[
 \{M_{S_X}(y):y\in Y\}\ \cup\ \{M_{S_Y}(x):x\in X\}
\]
is exactly
\[
 \boxed{1-B/8.} \tag{1}
\]
At the usual bare crossed width cap $U=4\sqrt2-2$, it is $1/\sqrt2$. These are genuinely jointly assigned capacities in **one old compatible full price**; simultaneous relative twisted-wire fitting between the two controller families is not claimed.

## 1. Depth and active-mass facts

The projected core must contain $O$. Otherwise it is contained in one arm, its internal minimum equals its length, and $w_6=6$. Write $k_i\in[0,1]$ for its depths on the six arms. Its full width is
\[
 w_6=6-\sum_i k_i+
 \max_{p\in\Delta_6}4\sum_i k_i p_i(1-p_i).
\]
It decreases weakly as any $k_i$ grows, since each coefficient $4p_i(1-p_i)-1$ is nonpositive. For $k_i\le3/5$, increasing all other depths to 1 gives $w_6\ge21/5-k_i$: in that comparison the short coordinate can have zero mass, with the other five equal, by the concavity and first derivative conditions of the displayed quadratic. Consequently every depth is strictly above $1/2$: for $k_i\le3/5$ the cap gives $k_i\ge B-9/5>1/2$ because $B\ge8-4\sqrt2>23/10$, and larger depths already satisfy the conclusion.

At the full optimum let $r$ be the number of positive masses, $H=\sum_{\rm active}1/k_i$, and $\theta=(r-2)/H$. The KKT equations give the active masses $(1-\theta/k_i)/2$ and all inactive depths $k_i\le\theta$. There are at least two positive masses, since two positive depths support a positive value while a single mass gives zero. If $r\le4$, then $\theta\le(r-2)/r\le1/2$, impossible with an inactive depth strictly above $1/2$. Thus $r=5$ or $6$, and substitution gives
\[
 w_6=6-\sum_{\rm inactive} k_i-(r-2)^2/H. \tag{2}
\]
These calculations depend only on the specified diagonal width profile.

## 2. Both directional capacity upper bounds and their joint optimum

Put $H_X=\sum_{i\in X}1/k_i$, $c_X=1/H_X$, and similarly $H_Y,c_Y$. All three masses of the projected X controller on its core tips are positive: $c_X\le1/3<k_i$, and the maximizing masses are $(1-c_X/k_i)/2$. The center is already a free copy over the tip labels by actual geodesic convexity. An old point at depth $c_X$ on any Y arm is in the core, and adding it with mass zero satisfies the same concave quadratic optimality equations, since its initial derivative is $4c_X$. It is therefore free over the full $S_X$ in any price with the projected-core profile; the outside X span costs are unchanged. Chessa's capacity/free extension equivalence in [Theorem 1 and Proposition 5](https://hexagonmath.org/pdf/2612.04680v1#page=4) implies $M_{S_X}(y)\le1-c_X$ at every unit Y output, and similarly $M_{S_Y}(x)\le1-c_Y$.

If all six core masses are active, (2) gives $H_X+H_Y\le16/B$, so $\min(H_X,H_Y)\le8/B$. If only one is inactive, say depth $k$ in family X, the active reciprocal sum satisfies
\[
 H\le \min\{9/(B-k),\,3/k\}\le12/B.
\]
The two first bounds come from the width cap in (2) and the inactivity condition $k\le3/H$. The last comparison switches at $k=B/4$. The unaffected family then has $H_Y\le H-2\le12/B-2<8/B$, because the other two active X depths have reciprocal at least 1 and $B>2$. Likewise if the inactive depth is in Y. This proves the upper bound (1) for all profiles in the declared range.

## 3. Attainment, including the cut arms as outputs

Cut one arm in each family to
\[
 k=\frac{1}{8/B-2}=\frac{B}{8-2B},
\]
and leave the other four at depth 1. In the stated range $2<B\le8/3$, so $1/2<k\le1$ and $k>B/4$. All six full-core masses are therefore active, since their common threshold is $B/4$. Now $H_X=H_Y=8/B$ and $w_6=U$ by (2). Choose the actual minimum-compatible price on the core and actually point-glue the two omitted intervals using Grenfell Theorems 1.1 and 10.1. This is one full price on the old six-star.

For an output at any depth $t$ in a Y core arm, the exact minimum-core capacity over the projected X controller is $(t-c_X)_+$. For $t\le c_X$ its own zero mass by the same first derivative test makes the point free. For $t\ge c_X$, let $p$ be the optimizing X-tripod mass and let $z$ be any free point in any price-preserving extension. The universally valid quadratic shared-label lower bound, differentiated from mass $p$ toward a new mass at $z$, gives $\sum_i p_i d(z,s_i)\le C(\bar S_X)/2=\sum_i p_i k_i+c_X$. But $\sum_i p_i d(t,s_i)=t+\sum_i p_i k_i$, so the triangle inequality gives $d(t,z)\ge t-c_X$. The native free point at depth $c_X$ matches this. The independently checked [point-attachment controller projection theorem](R185-intermediate-six-star-core-native-capacity.md) transfers these scalar values to the **same** full point-glued price, with the complete old $S_X$ as controller, while the output is still in the core. It does likewise for Y controlling X.

For clarity, the same values extend over an omitted **output** interval without needing an output-side sector transfer. For any fixed controller $S$, $M_S(x)$ is a convex function along any actual geodesic disjoint from the controller in question: each defining controlled-family rate is convex in its placed output leg by [EGT Proposition 3.3 and Corollary 3.4](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=16), and a supremum preserves convexity. The standard output-index transport bound is $\log D$ times distance, so $M_S$ is also 1-Lipschitz. Since $k>c_X,c_Y$, the capacity is already affine of slope 1 on a positive interval before the core cut on either output ray. Convexity forces every later secant from the cut to have slope at least 1, and Lipschitz continuity bounds it by 1. Thus it continues affinely along each cut interval. No closure or re-selection of the old full price was used at these outputs. All six scalar capacities equal (1).

## 4. Small-cap one-direction comparison and limits of the claim

For $10/3\le U<18/5$ (equivalently $B>12/5$), the one-direction maximum under the same profile cap can also be read exactly. A depth $k_i\le3/5$ would imply $w_6\ge18/5$, so all depths exceed $3/5$. Every full-core mass is active because with an inactive coordinate the threshold would be at most $3/5$. Hence $H_X\le16/B-3$, and the sharp one-direction capacity is
\[
 1-\frac{1}{16/B-3}.
\]
It is attained by cutting just one X arm to $1/(16/B-5)$, leaving the other five complete. The depth is in $(3/5,1]$, and its reciprocal choice makes the full width saturate the cap. At $U=18/5$ it is $3/5$ with zero limiting active mass on that coordinate, a compatible boundary case. Above this cap the [previous one-direction optimization](R185-sharp-native-capacity-among-six-star-core-profiles.md) applies with one inactive short arm; the two-direction optimum (1) continues unchanged. None of these aggregate caps asserts that an old native profile can retain four mixed diamond widths: every four old tips have universal shared width at least 3, versus $2\sqrt2$ in the crossed Euclidean diamond. Nor does attaining the native capacity values assume the mixed wires can be selected at those values in a later relative construction.
