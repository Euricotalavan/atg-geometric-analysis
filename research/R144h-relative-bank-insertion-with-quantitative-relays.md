# R144h: finite bank insertion with measurable relay errors

This is a conditional geometric/spectral insertion rule, not a theorem that the required banks or controllers always exist. In particular no old profile is frozen unless all its designated finite prices and geometric relays can actually be included in the old host.

**Inputs in one fixed field.** There is one actual finite old priced host, with a genuine Euclidean planar chart $P$ in its complete price-preserving geometric realization. Relative one-designated-site selection is available on this chart in the precise R81/R90 form: it preserves every old finite host price and the pure prices on the copied designated page, and the folded mixed-wire family has its Chessa-v4 joint planar product identity in the actual old chart, including repetitions. This is automatic under the stated Chessa planar hypotheses if all folded supports lie in one predeclared actual plane with its admissible full price and the same controller. If the chart or its homogeneous comparison is additional, its compatibility with the actual old price needs proof; a fresh Euclidean character or equality of the wire metric alone is not enough. The [R144d finite construction](R144d-two-X-radii-sixteen-Y-radii-priced-37-sites.md) provides these hypotheses concretely.

Let $S\subset P$ be predeclared finite controller labels of positive diameter, $K=\operatorname{conv}S$, and $b\in P$ the folded coordinate of the **one** copied new source $b'$. For each external old anchor $u_i$, predeclare an actual physical relay $r_i\in P$ and a contact $p_i\in K$, with $\alpha_i=d(u_i,r_i)$, $\beta_i=|r_i-p_i|>0$, $\gamma_i=|p_i-b|>0$. Include each $p_i$ if desired as an additional old shared controller label (its addition does not change $K$); otherwise its placement and pure distances follow from the canonical shared hull. The external anchors need not lie in $P$. Their previously selected geodesic wires, not virtual unfolded coordinates, determine the old feed errors
$$
 \kappa_i=\alpha_i+\beta_i-d(u_i,p_i)\ge0.
$$
Put $g_i=(p_i-r_i)/\beta_i+(p_i-b)/\gamma_i$. Suppose the one controller satisfies
$$
 g_i\cdot(v-p_i)\ge-\nu_i \quad(v\in S),\qquad \nu_i\ge0.
$$
This is a physical signed support inequality (exact at $\nu_i=0$); no condition on separate preliminary controllers replaces it.

**Output.** One relative selection gives the detour distances
$$
 d(r_i,b')=\min_{p\in K}(|r_i-p|+|p-b|)
$$
simultaneously and $d(p_i,b')=\gamma_i$. The first statement is the joint mixed-wire prescription on the real planar support; the second is pure copied-page pricing. Every old finite price survives. Convexity of the two-norm sum shows that its minimum lies between $\beta_i+\gamma_i-\nu_i$ and $\beta_i+\gamma_i$. For the external wire, if $L_i=\alpha_i+\beta_i-\kappa_i>0$, then
$$
\begin{split}
 0&\le \alpha_i+\beta_i+\gamma_i-d(u_i,b')\\
  &\le \kappa_i+2\big(1+\alpha_i/\beta_i\big)
         \Big(\nu_i+\sqrt{(\alpha_i+\beta_i)\kappa_i/2}\Big). \tag{1}
\end{split}
$$
In particular exact old feed and exact supports give the prescribed sums all in one price. To target a different distance table, add the mismatch of each prescribed sum to the right side of its error budget. For $L_i=0$ and an exact feed one would have $\beta_i=0$, already excluded; as a quantitative short-arm design hypothesis use $L_i>0$ and control the amplification $1+\alpha_i/\beta_i$.

**Proof of external passage.** First assume $u,r,p$ are in that order on one true geodesic. Write their lengths $\alpha,\beta$, the new final arm $\gamma$, and let the selected internal wire satisfy $d(r,b')\ge\beta+\gamma-\nu$. At the old point $r$ on $[u,p]$, CN gives
$$
 (\beta+\gamma-\nu)^2
 \le\frac{\beta}{\alpha+\beta}d(u,b')^2
   +\frac{\alpha}{\alpha+\beta}\gamma^2-\alpha\beta
$$
if $\nu\le\beta+\gamma$. Rearranging yields the squared deficit
$$
  (\alpha+\beta+\gamma)^2-d(u,b')^2
   \le (1+\alpha/\beta)\,[2(\beta+\gamma)\nu-\nu^2].
$$
The additive deficit is therefore $\le2(1+\alpha/\beta)\nu$, since the sum of the target length and actual distance is at least the target length. If $\nu\ge\beta+\gamma$, the same additive estimate is trivial from nonnegativity (its proposed upper bound dominates $\alpha+\beta+\gamma$). All upper bounds follow by routing through $p$. This is the quantitative form of true geodesic concatenation, and does not assert that a short guard alone forces a long wire without the old geodesic.

For an approximate old feed, take $r'$ at fraction $\alpha/(\alpha+\beta)$ on the actual $[u,p]$. CN gives
$$
 d(r,r')^2\le \frac{\alpha\beta}{(\alpha+\beta)^2}
       [(\alpha+\beta)^2-L^2]\le \frac{(\alpha+\beta)\kappa}{2}.
$$
The actual $\beta'=d(r',p)\le\beta$, the new internal lower through $r'$ loses at most $d(r,r')$, and the ratio of true segment length to true final old guard length is unchanged, $L/\beta'=(\alpha+\beta)/\beta$. Applying the preceding estimate and accounting for the originally scheduled broken length's extra $\kappa$ proves (1). No extra spectral selection on $r'$ was needed.

**Cofinal use and obstacle.** On a fixed window, one can certify relaxed mutual supports $\nu_i\to0$ and old-feed defects $\kappa_i\to0$ instead of a global exact curve, provided the right-hand side of (1) tends to zero uniformly over the selected finite mesh and the same fixed-field joint selector is available in each witness. If the guard lengths shrink, small support errors alone are insufficient: the factor $1+\alpha_i/\beta_i$ must be included. Exact data with two X radii merely allow exact or approximate signed continuation for those two; dense X approximants still require new insertions or reselection. The protected R143i neighborhood obstruction shows one cannot require arbitrarily small $\kappa,\nu$ in an outer insertion for the fixed character there, even with arbitrary new banks.

The geometric estimate and its constants are analytic; this note does not provide a finite or infinite mesh meeting the estimated error budgets.
