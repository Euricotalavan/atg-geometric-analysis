# R03b. Canceling the quadratic support variation

Companion to [R03](R03-local-signed-curvature.md). For the same marked five-site construction, the deterministic bias is `O(h^{1+α})` on `C^{3,α}` surface charts with `0<α≤1`, hence `O(h²)` for `C^{3,1}`. Both the sampling estimate and its pair-switch proof were independently checked by another research seat. No Lean formalization of this analytic statement has been performed. This is a rate for the stated estimator, not a novelty or priority claim.

## Second-order expansion

Write the unperturbed scaled sites as `vᵢ∈{±e₁,±e₂,e₃}`, the perturbed sites as `vᵢ+zᵢe₃` with apex perturbation `z₅=0), and `δ=maxᵢ|zᵢ|`. Set
```text
A_ij = { ξ∈S² : ξ·(v_i−v_j)=0, and ξ·v_i=ξ·v_j≥ξ·v_k for every k }.
```
With arc-length measure on these great-circle subsets,
```text
F(z)=F(0)+L(z)+Q(z)+O(δ³),
Q(z)=(1/(2π)) Σ_{i<j} (z_i−z_j)²/|v_i−v_j| · ∫_{A_ij} ξ₃² dℓ.
```
Here `L(z)=−(C/4)Σzᵢ` by the first-variation calculation in R03.

For a pair write `w=vᵢ−vⱼ`, `n=w/|w|`, `u=√(1−t²)ξ+tn`, so `dσ=dt dℓ` and `s=|w|t`. The pair's nonlinear correction about its unperturbed winner is
```text
g(s,c)=(s+c)_+−s_+−c·1_{s>0},     c=(z_i−z_j)u₃.
```
It vanishes outside `|s|≤2δ`. Approximate the nonlinear part of the price integrand by the sum over pairs of `g(s,c)·1_{ξ∈A_ij}`. On a near-tie band the projection perturbation `|u−ξ|` is `O(δ)`. Discard the union over triples of the regions where the pair is near-tied and the difference to a third site is at most `Tδ`, with fixed T exceeding the projection-error and perturbation constants. Every triple of the five fixed sites is noncollinear. The two independent great-circle constraints of a triple band therefore give area `O(δ²)` (local coordinates around the two intersections). The true and modeled nonlinear remainders are `O(δ)`, so this omission costs `O(δ³)`. Outside the bands the comparisons with the three other sites are unchanged by projection and perturbation. Thus the only contributing pair is exactly the possible top switch, and its pair correction is exact there.

Replace `c` by `c₀=(zᵢ−zⱼ)ξ₃`: the change is `O(δ²)` since g is uniformly Lipschitz in c, supported on a band of width `O(δ)). The measure is `ds dℓ/|w|`; using `∫_ℝ g(s,c₀) ds=c₀²/2` yields Q with the global normalization 1/π.

## Consequence and limits

The even term Q cancels from `F(z)−F(−z)`. The symmetric four-point graph stencil cancels the odd cubic Taylor terms; specifically `Σ zᵢ=−2hH+O(h^{2+α})` and `δ=O(h)`. Hence multiplying the price difference by `h/(Ch²)` gives `H+O(h^{1+α}+h²)`. The constants require uniform chart bounds for a uniform conclusion. No better noise term follows: at site error η with exact marking, the earlier deterministic bound `8η/(Ch²)` still applies. In the `C^{3,1}` regime this makes `h` of order `η^{1/4}` a balance of the two upper bounds, not an optimality claim.

This does not recover normals or area weights from unstructured data and does not imply a new global curvature inequality.
