# Sharp native capacity within projected-core six-star profiles that pass the crossing width cap

Fix the old actual unit six-star. Let (S={O,X_1,X_2,X_3}) and V be a unit tip on one of the other three arms. Consider Grenfell's projected-core width profiles
```
δ_K(A)=C(π_K A)+L(A)−L(π_K A)
```
from [Shared-label prices, Theorem 1.3](https://hexagonmath.org/pdf/2612.03435v1#page=2), over the connected closed subtrees K of the unit star. Impose only the universal target crossing cap (w_6≤4sqrt2-2) on the old six-tip diagonal. Within this family, the optimal possible native capacity is
```
k_* = 31/5−4√2,
M_max = 1 − k_*/(1+2k_*) ≈ 0.7396597023.
```
It is attained by the actual point-gluing full price with one X-core arm cut at (k_*) and the other five core arms complete. This is family-specific; it is not a width-only upper bound for all compatible old prices, and it does not solve a relative crossing selector.

## 1. Native free ray threshold

If K omitted O it would lie in a single geodesic arm, and then (C(π_K the six tips)=L(π_K the six tips)); the old full width would be 6, failing the target cap. Thus let (k_i∈[0,1]) be the six core depths from O. Their full width is
```
w_6=6−Σ_i k_i + max_{p∈Δ_6} 4Σ_i k_i p_i(1−p_i).
```
This is nonincreasing in every core depth, because the coefficient of each (k_i) inside the maximum after subtracting Σ is (4p_i(1−p_i)−1≤0). Fix one k and increase all other depths to 1. If k≤3/5, the core optimal mass uses the five unit arms uniformly, ignoring the short arm (the initial derivative when assigning it weight is (4(k−3/5)≤0) and the mass objective is concave). Therefore (w_6≥21/5-k) for these k. Since (1/2<k_*<3/5), any feasible profile has (k_i≥k_*) for every arm.

Put (H_X=sum_{i∈X}1/k_i) and (c_X=1/H_X). The optimum core X-tripod masses are ((1-c_X/k_i)/2), with positive entries (they sum to one, and constrained derivatives are all (4c_X)). Since (c_X≤1/3<k_V), the point z at height (c_X) on the actual V arm lies in K. Adding it to the projected X subset does not change its minimum core width: placing mass zero at z still satisfies the concave mass optimality inequalities, as its derivative at zero is exactly (4c_X). The projected-core formula therefore gives (W(S∪{z})=W(S)) in **every** full price with this width profile. This is an actual old native free point, hence (M_S(V)≤1-c_X).

## 2. Optimize the reciprocal core depths

Set (B=6-(4sqrt2-2)=8-4sqrt2), so (k_*=B-9/5). Let r be the number of active coordinates of the full-six core mass optimum and (H=sum_{active}1/k_i). The active weights are ((1-θ/k_i)/2), where (θ=(r-2)/H), and every inactive coordinate satisfies (k_i≤θ) by its first-order inequality. There are at least two active coordinates (placing mass on two positive arms improves over all mass at one). If (r≤4), (H≥r) gives (θ≤1/2), impossible for any inactive (k_i≥k_*>1/2). Thus r=5 or 6. The core mass expression on its optimum is (sum_{active}k_i-(r-2)^2/H), so the full old width becomes
```
w_6 = 6−Σ_inactive k_i−(r−2)²/H .
```

* If all six are active, the cap gives (H≤16/B), so (H_X≤16/B-3).
* If the lone inactive coordinate has depth k in X, the cap and inactivity give (H≤9/(B-k)) and (H≤3/k), respectively. Hence (H_X≤1/k+min(9/(B-k),3/k)-3). The switch is at (k=B/4), above (k_*). The first expression (1/k+9/(B-k)-3) is nonincreasing for (k≤B/4) by direct differentiation; the second (4/k-3) is decreasing. Thus this bound is largest at (k_*), where it equals (2+1/k_*). Its value at the switch is (16/B-3), so the all-active bound is no larger.
* If the lone inactive coordinate lies in Y, the same two bounds on H give (H_X≤H-2≤12/B-2≤16/B-3). The middle inequality maximizes the minimum of (9/(B-k)) and (3/k) by their switch at (B/4); the final one uses (B<4).

Thus (H_X≤2+1/k_*) for every admissible core profile, and the native free site in §1 yields the announced optimal upper. This upper uses only the width profile and an actual old point.

## 3. Attainment in a genuine old full price

Take one X core depth k_* and all five others equal to 1. The short coordinate is inactive since k_*<3/5; the minimum core six-width is 16/5 and the outer interval adds 1−k_*, giving the exact target cap (4sqrt2-2). The other native widths are (w_X=3-k_*/(1+2k_*)), (w_Y=8/3), so this profile also meets the additional necessary published unit crossed six-width inequalities by direct substitution.

Choose the actual full price by Grenfell point gluing of the minimum-priced core and its one outer X-arm interval. The independently checked type-sector transfer proof for the (11/20) cut applies verbatim to this positive cut depth: an optimal core controlled family sector has the transitive grouped-tag support condition across that single outer interval, whose exact width addition cancels from the adjusted rate. The core weighted mass derivative gives rate (1-k_*/(1+2k_*)), and hence so does the chosen old full price. No mixed old wire has been overwritten; its geometry is still the unit six-star.
