# Unequal radii can give full native capacities under the aggregate crossed-width cap

Let the old genuinely priced six-star consist of three X rays of length $a>0$ and three Y rays of length $b>0$ from their common center $O$. Write $S_X$ and $S_Y$ for the corresponding tips plus $O$. Use only the projected-core diagonal profiles from [Grenfell, Theorem 1.3](https://hexagonmath.org/pdf/2612.03435v1#page=2). Impose the old aggregate width cap
\[
 \delta(X\cup Y)\le 4\sqrt{a^2+b^2}-a-b,
\]
the unpadded necessary crossed-six bound by three Euclidean diamonds. This is a cap on one old diagonal price, not a requirement to retain any mixed old diamond under a later price.

**Theorem.** One genuine old full price in this projected-core family can simultaneously have $M_{S_X}(y)=b$ for every Y tip and $M_{S_Y}(x)=a$ for every X tip, subject to the cap, if and only if
\[
 \frac{\max(a,b)}{\min(a,b)}\ge \frac{264}{23}.
\]
At equal or moderately imbalanced radii it is impossible in this family. Beyond the threshold this is a six-scalar native saturation statement, not a relative-twist compatibility theorem.

## 1. Necessity from native free intervals

The chosen closed connected projected core contains $O$: if it missed $O$ it would lie on a single arm, its minimum core width would equal its spanned length, and the old six width would be $3(a+b)>4\sqrt{a^2+b^2}-a-b$. Write $k_i$ for the retained lengths in the core (possibly zero). Its old full width is
\[
 3(a+b)-\sum_i k_i+\max_{p\in\Delta_6}4\sum_i k_i p_i(1-p_i).
\]
It is weakly decreasing in each depth, since $4p_i(1-p_i)-1\le0$.

If all three X depths are positive, the optimal X-tripod mass uses all three: with only two active coordinates its KKT threshold would be zero, contrary to positivity of the remaining depth. Hence $c_X=(\sum_{i\in X}1/k_i)^{-1}>0$. In **any** price with this width profile, every old point of depth $0\le t\le\min(c_X,k_j)$ on any Y core arm $j$ is free over the X controller. Indeed it has zero mass at the optimizing triple mass without violating first-order optimality, and the outside X span price is unchanged. If some $k_j>0$ on that side, choose $t>0$; the native free point bounds $M_{S_X}(Y_j)\le b-t<b$. The same conclusion holds with X and Y exchanged. Therefore bilateral saturation requires either one entire family to have zero depth, or at least one zero depth in each family. No claim about arbitrary old full prices with other diagonal profiles is used here.

In the second case, maximize the other four depths to get the smallest possible old width under those zeros. That core has two arms of length $a$ and two of length $b$, with all core masses active since its threshold is $ab/(a+b)$. The minimal full old width in this case is
\[
 3(a+b)-\frac{2ab}{a+b}.
\]
This strictly exceeds the aggregate crossed cap: indeed
\[
 a+b-\sqrt{a^2+b^2}=\frac{2ab}{a+b+\sqrt{a^2+b^2}}>\frac{ab}{a+b}.
\]
Thus no profile satisfying those zeros can work.

If one whole family is cut, its old outside-tail contribution is three times its radius. The other family has minimal projected-core contribution at its full depths, with uniform optimizing mass and width $8/3$ times its radius. Write $M=\max(a,b)$ and $m=\min(a,b)$. The smaller aggregate cost among these two possibilities is $3m+8M/3$, by cutting the smaller family. This does not exceed the cap precisely when, with $t=m/M$,
\[
 12(1+t-\sqrt{1+t^2})\le1.
\]
Since $t+11/12>0$, squaring the equivalent $\sqrt{1+t^2}\ge t+11/12$ reduces exactly to $t\le23/264$.

## 2. One actual compatible price attains this saturation

Take the minimum-priced full large tripod as core and attach all three small intervals at their common actual point $O$ by Grenfell's simultaneous point amalgam. The resulting old full width is $3m+8M/3$, as above.

For the small controller, projecting its three outside tips into the core gives the singleton $\{O\}$, so the exact controller projection theorem of R185 gives capacity $M$ at each large tip. In the other direction, appending any one small output tip to the large controller adds exactly the entire small length $m$ to the diagonal width in this actual point-glued price. The binary controlled family is that diagonal (baseline large-controller diagonal), hence $M_{S_{\rm large}}(x)\ge m$. The route from the actual controller point $O$ supplies the upper $m$. Thus the two directional capacity triples are saturated in the very same full price, including the equality of the aggregate cap at the threshold.

This source does not preserve the crossed mixed diamond widths: its old two-large-tip/two-small-tip width is $2M+2m$, not $2\sqrt{M^2+m^2}$. More importantly, native controlled-capacity saturation on a unit six-star—or on this imbalanced one—does not independently establish a relative common price for the crossed wires. This result locates the exact limitation of aggregate-width-only analysis for the stated old core family.
