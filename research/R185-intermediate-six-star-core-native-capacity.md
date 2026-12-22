# A nonadditive six-star core with larger exact native capacity

**Result.** In the old unit six-star, choose the Grenfell projected-core compatible price with exactly one X-arm cut at arclength (k=11/20) and the other five arms entirely in the minimum-price core. For (S={O,X_1,X_2,X_3}) and the unit V tip in the Y triple, this single genuine price has
```
M_S(V)=31/42 > 2/3,
w_X=3−11/42,    w_Y=8/3,    w_6=73/20.
```
These widths pass the previously proved crossed-tripod necessary six-width inequalities, including (w_6<4sqrt2-2). This gives actual room beyond the simultaneous minimum capacity, without choosing the additive point-amalgam mixed scale. It does not give saturation (M=1), preserve changing mixed EPR rows, or supply a relative tripod selector.

## 1. Minimum core capacity

Let (q=X_{1,k}) be the attachment point, (S_K={O,q,X_2,X_3}) on the core, and write (a_i=(11/20,1,1)). The binary diagonal width is the actual simultaneous minimum of [Grenfell Theorem 1.1](https://hexagonmath.org/pdf/2612.03435v1#page=1). The optimized mass on these three projected tips maximizes (4sum_i a_i p_i(1-p_i)). Put
```
c=(Σ_i 1/a_i)^{-1}=11/42,       p_i=(1−c/a_i)/2.
```
All weights are positive, sum to one and solve the strictly concave optimum with derivative (4c) at every active arm. The mass on O need not be used since adding O as a diagonal site is free. If an actual point (z_t) of another arm has depth (t≤c), giving it zero mass still maximizes the enlarged mass functional: its derivative at zero is (4t), no larger than the common derivative (4c) on the active set. Thus (z_c) is a native free point for (S_K).

For any free point (z) in any old-price extension and (A=sum p_i d(z,X_i^{K})), the mass inequality with weights ((1-u)p_i) and (u) gives
```
W(S_K)(1-u)² + 4u(1-u) A ≤ W(S_K).
```
The right derivative at (u=0) yields (A≤W(S_K)/2). Since (d(V,X_i^{K})=1+a_i), one gets (d(V,z)≥1+sum p_i a_i-W(S_K)/2=1-c). The final identity follows from (a_i(1-2p_i)=c) and (sum p_i=1). The native path to (z_c) gives equality, so Chessa's controlled/free-site capacity on the minimum core is (M_{S_K}(V)=1-c).

## 2. The outer controller limb preserves this capacity

Attach the single omitted X terminal interval of length d=1−k by the **actual** [Grenfell point gluing, Theorem 10.1 and equation (10.2)](https://hexagonmath.org/pdf/2612.03435v1#page=21), preserving every chosen core price. Its width contribution on the full old controller is d. For an arbitrary old controlled family using m tags and output dimension D at V, its projection to the core is the same kind of controlled family on (S_K), while its projection to the attached interval is a two-party tensor of rank at most m at the actual cut. The point-gluing domination bound (10.2) gives old gain no larger than the core capacity times (log D), after subtracting the old baseline ((W(S_K)+d)log m).

For the reverse, start with a core controlled family near the core capacity and take its (ell)th tensor power. Split into the finitely many joint type sectors, by the multiplicities of its original shared tags. Some nonzero sector (T_	au) has
```
J_K(T_τ) ≥ ℓ J_K(T) − O(log ℓ),
N_τ≤m^ℓ,
```
using the ordinary sum bound and the polynomial number of types while the family is fixed. It is a controlled family with one new tag for each word of type τ and output dimension (D^ell); each word has a nonzero output, since the chosen sector is nonzero and its type is fixed.

This sector satisfies both grouped-support hypotheses of [Grenfell Definition 9.1 and Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=17) for the cut of that one outer old leaf versus the rest. In the grouping that moves the complement to the attachment point of the outer interval, the remaining controller copy makes the N_τ vectors on the grouped leg independent; this is bipartite full support, equivalent to a diagonal of dimension N_τ. In the grouping that moves the outer leaf to the core attachment point, its tag basis consists of all words of type τ. Independent diagonal gauges in this tag basis are symmetries via inverse gauge on another retained controller slot. Simultaneous lane permutations at **every** controller and the actual V output preserve the type-sector tensor and act transitively on that tag basis. Diagonal gauges and this transitive permutation action span the full endomorphism algebra of the grouped tag leg (over the algebraic closure, as in Definition 9.1). Physical grouping of co-located slots does not remove these symmetries or change the opposite grouped support (Theorem 10.1 discussion). Neither condition is claimed for an arbitrary unsliced controlled family.

Consequently the same selected point gluing assigns exactly
```
J_old(T_τ) = J_K(T_τ) + d log N_τ.
```
Subtracting (W(S)log N_τ=(W(S_K)+d)log N_τ) cancels the full outside-arm cost. Since (N_τ≤m^ell), dividing by (elllog D) and taking (ell→∞) recovers the core family's rate as a lower bound. Taking the supremum gives the exact claimed native capacity. This proof uses one chosen actual point-sum full price, not all realizations of the same width profile.

## 3. The six-width value and scope

Among the five full unit core tips, uniform mass gives (C=16/5). The remaining core radius (11/20) is below their KKT activation threshold (3/5), so adding this short core tip doesn't increase that minimum core width. To check directly, let q be its mass and distribute the remaining mass equally among the five unit tips; the concave expression is
```
(16/5)(1-q)^2 + 4(1+11/20)q(1-q),
```
whose derivative at q=0 is negative. Adding the actual outside width (1-11/20) gives (w_6=73/20). The pure X width is (3-c) by the same mass formula and the outer interval; the Y width is its pure minimum (8/3). Direct substitution verifies all the earlier necessary six-width inequalities in the unit crossing, including (73/20<4sqrt2-2).

This is a larger scalar **native rate** on one admissible old mixed price, not evidence that it can be saturated, that all the old six-party tensor values remain compatible with crossing, or that a full crossing selector exists. The old mixed EPR distances are still those of the star, not those of the crossing.
