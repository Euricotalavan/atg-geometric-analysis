# R04. Two-scale extrapolation for the marked curvature estimator

This applies to the specific R03 diamond stencil, with the same marked point, tangent frame and unit normal at both scales. It is a classical extrapolation step on the ATG price expression, not a new convergence method for arbitrary point clouds. Bounded deterministic site error is measured relative to the already selected sites.

Let the local graph be C^{5,1}, with uniform chart bounds when a uniform error is claimed. With E_h denoting the estimator in [R03](R03-local-signed-curvature.md), there is a coefficient β depending on the point and frame such that
```text
E_h = H + β h² + O(h⁴).
```
Consequently, for fixed λ∈(0,1),
```text
R_h = (E_(λh) − λ² E_h)/(1−λ²) = H + O(h⁴).
```

## Proof

In scaled coordinates put zᵢ(h)=f(h dᵢ)/h with dᵢ in {±e₁,±e₂}. For h of either sign, extend z continuously at 0. Taylor expansion gives z=hq+h²t+h³r+h⁴s+O(h⁵) by the C^{5,1} assumption. The signed price difference G(z)=F(z)−F(−z) is smooth near 0 by the [exact oriented-rectangle identity](R03b-pair-switch-refinement.md), and is odd in z. Its expansion has a linear part L(z)=−(C/2)Σzᵢ, a homogeneous cubic P₃, and remainder O(‖z‖⁵).

Let P exchange opposite arms (rotation by π). Then Pq=q, Pt=−t, Pr=r, Ps=−s, and G(Pz)=G(z). The first- and third-derivative forms of G are invariant under P. Hence the h² and h⁴ terms vanish: the former is L(t), the latter is L(s) plus the cubic polarization term taking q,q,t. Also L(q)=CH by R03. Dividing by Ch yields the claimed expansion, with β=(L(r)+P₃(q))/C. The two-scale combination cancels β for the *same* point/frame; allowing unrelated frames at the two scales would not justify cancellation.

## Noise, bounds, and numerical controls

For site displacements at most η_ρ at scale ρ for both signed configurations, R03 bounds E_ρ's perturbation by 8η_ρ/(Cρ²). The combined perturbation is at most
```text
8[η_(λh)/λ² + λ² η_h] / [C h² (1−λ²)].
```
For λ=1/2 and equal η this is 136η/(3 C h²). Relative to the single-scale noise bound the constant is larger; when h may be chosen within the chart, h proportional to η^{1/6} balances the h⁴ and η/h² upper bounds, for O(η^{2/3}). This is neither a minimax rate nor a result for approximate normals. Without the smoothness needed for the expansion, the extrapolation is not certified by this argument.

Run `node experiments/check_local_curvature.mjs --richardson`. On the sphere at h=1/64, the uncorrected error was 5.0165e−5, the two-scale error −1.3957e−9. On the torus's inner equator the corresponding errors were −1.4055e−4 and +1.3974e−8. These are floating-point controls, not proof of the rate.

**Verification:** mathematical derivation independently reviewed; the numerical checker was actually run. No Lean implementation of this analytic theorem is claimed.

### Sharp sphere and frame controls

For the unit sphere, the pyramid expression in R03b gives E_h=1+αh²+γh⁴+O(h⁶), with
```text
γ = 1/8 + B‴(1)/(32C) + B⁽⁵⁾(1)/(1920C).
```
By differentiating the projected-cap integral there, B⁽⁵⁾(1)/C is a positive weighted average of −24d(d²−10d+5)/(1+d)^4 over d∈[1/2,1]; its absolute value is less than 19. Together with B‴(1)/C∈[−9/8,−1] this shows γ>0. The half-scale combination has bias −γh⁴/4+O(h⁶), so fourth order is sharp on this analytic example for the two-scale method as defined.

For a frame counterexample take f(x,y)=x⁴ at the origin. The h² coefficient of E_h is −1 in axes aligned with x,y, but −1/2 after rotating 45°. If the coarse sample uses the former frame and the fine sample the latter, the half-scale combination has h²/6+O(h⁸) rather than fourth-order error. Opposite-arm permutations alone do not change the frame-dependent coefficient; arbitrary rotations can.

[Richardson and Gaunt](https://doi.org/10.1098/rsta.1927.0008) is the classical extrapolation reference. Marked-coordinate centered height differences already achieve the same truncation orders, with a smaller elementary noise upper bound for height measurements projected along a known exact normal. No accuracy or stability advantage over that baseline follows.
