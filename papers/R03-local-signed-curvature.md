# R03. Signed local mean curvature from two shared-diagonal prices

**Working proposition, not a novelty claim or a Lean-verified analytic theorem.** Unlike [R02](R02-convex-curvature.md), this construction is local and depends on a marked orientation. It is not a global 3-manifold invariant or an independent proof of Poincaré.

Let `Σ⊂ℝ³` be an oriented embedded `C^{2,α}` surface, `0<α≤1`, and let `ν(p)` be the chosen unit normal. Set `H = tr(Dν)/2`. At `p` choose an orthonormal tangent frame `(e₁,e₂)`. Near `p`, write `Σ` as the graph of `f` over the tangent plane along `ν(p)`, so `f(0)=0` and `Df(0)=0`. For small `h>0`, the four base points are the surface points at tangent coordinates `(±h,0),(0,±h)`. Add one apex `p+hν(p)` to make `S₊`, or `p−hν(p)` to make `S₋`. Denote by `A(S)` the binary shared-diagonal price in the Euclidean realization of [ATG Theorem 4.2](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf). Define
```text
C = (1/π) ∫_{u∈S² : u₃ ≥ max(|u₁|,|u₂|)} u₃ dσ
  = (2√2/π) arctan(1/√2).
```
Then `(A(S₊)−A(S₋))/(Ch²) = H(p)+O(h^α)`. The error is uniform on compact surface patches with uniform graph-chart bounds, including over the tangent-frame choices. Reversing the marked normal swaps the prices and reverses the result. At `C²` regularity the remainder is `O(ω(h)+h)` for a uniform modulus `ω` of the graph Hessian. Perturbing the sites in both configurations by at most `η` changes the estimator by at most `8η/(Ch²)` at fixed `h`; this does not assert robustness to arbitrary noise as `h→0`.

## Proof

ATG's flat law and the three-dimensional Gaussian radial normalization give `A(S)=π⁻¹∫_{S²} max_{x∈S}(u·x) dσ`. Translate and rotate the configuration to put `p=0` and `ν=e₃`, then rescale by `1/h`. Let `F(z)` be the price with base heights `z=(z₁,z₂,z₃,z₄)` over the unit diamond, and apex `e₃`. Reflection gives `A(S₊)=h F(z)`, `A(S₋)=h F(−z)`, and `zᵢ=f(±heⱼ)/h`.

At flat base, the first derivative of the price as the apex moves vertically is `C`, because the apex wins precisely on the cap described above, apart from a null set. For the exact constant, project the cap to the horizontal plane: its projected area is the integral of `u₃`; on each octant sector its radial square is `1/(1+cos²θ)` for `0≤θ≤π/4`. Hence the area is `4∫₀^{π/4}(1+cos²θ)⁻¹dθ=2√2 arctan(1/√2)`.

The four base derivatives are equal by dihedral symmetry; their sum plus the apex derivative is zero by translation invariance. Each is thus `−C/4`. The error in keeping the original maximizer lies in a union of finitely many strips `|u·(vᵢ−vⱼ)|≤2‖z‖∞` for distinct unperturbed sites. Each strip has area `O(‖z‖∞)` and there the pointwise error is `O(‖z‖∞)`. This gives a quadratic total remainder, not merely differentiation under a moving tie set:
```text
F(z)−F(−z)=−(C/2) Σ zᵢ + O(‖z‖²).
```
Graph Taylor expansion gives `‖z‖=O(h)` and `Σ zᵢ=−2hH(p)+O(h^{1+α})`: at zero slope, `tr D²f=−2H` with the stated convention. Substitution proves the claim. Uniform support-function Lipschitz control gives the perturbation bound, with change at most `4η` for each price.

## Controls and comparison

The face-enumeration check uses the equivalent Euclidean polyhedral formula `A=(2π)⁻¹Σ_e ℓ_e θ_e` (exterior dihedral angle). It tests a flat graph, the outward unit sphere, the outer and inner equators of the torus with `R=1.5,r=1`, and normal reversal. Run `node experiments/check_local_curvature.mjs`. At h=1/256 the estimates were 0, 1.000003135, 0.700001545, −0.500008781 and +0.500008781, respectively. [Source](../experiments/check_local_curvature.mjs). The torus has both positive and negative test values; the global convex hull estimator of R02 cannot report this pointwise sign. Numerical agreement is only a control. It does not formalize surface regularity, and does not certify all charts.

Ordinary centered graph second differences already recover the same trace. The contribution of this note is the explicit *two shared-diagonal* representation, not priority or improved stability. Compare [Cohen-Steiner and Morvan's normal-cycle estimators](https://doi.org/10.1145/777792.777839), which address a different sampling regime, and [Li–Li §5.2](https://arxiv.org/html/2612.06212v1#S5.SS2), where a signed support reconstruction already appears with the full-trace convention. The useful next question is whether prices could avoid exact tangent/normal access or improve stability under unstructured noisy sampling; this result does neither.

**Area-weighted aggregation (conditional on separate area data).** For a compact surface partition into measurable cells of diameter at most ε, use true positive area weights wⱼ and one representative pⱼ per cell. For the estimator H_h above, `|Σ wⱼ H_h(pⱼ)−∫H dA| ≤ Area(Σ)(sup|H_h−H|+ω_H(ε))` by inserting H(pⱼ) on each cell. The same bound works for the positive part and absolute value since both maps are 1-Lipschitz. This is quadrature with independently supplied areas, not area recovery from the five-site price. For noisy sites, η=o(h²) suffices for consistency of this estimate with exact frames and supplied areas, whereas fixed η need not. A consistent approximate-normal construction would require additional error estimates.
