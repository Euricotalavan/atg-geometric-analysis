# R05. A coherent normal tilt causes a quadratic, sometimes unavoidable bias

**Analytic result for the R03 stencil, independently checked in its small-tilt bound. It is not Lean-verified.** It concerns sampling the exact surface in a coherently tilted coordinate plane, not arbitrary positional noise or an algorithm for recovering normals.

Let p=0 and write the surface x₃=f(x₁,x₂) in the nominal frame, f(0)=0, g=Df(0), B=D²f(0). The true positive normal has positive third component; its angle to the nominal normal is θ=arctan |g|. Keep the four samples at nominal tangent-plane coordinates ±h e₁, ±h e₂ and the same two apices ±h e₃ as in [R03](R03-local-signed-curvature.md). The nonzero slope obeys |g|≤g₀ for some fixed g₀<1. For Q=[−1,1]² and Cᵢ={y: |yᵢ|≥|y₃₋ᵢ|}, define
```text
K(y)=(1+|y|²)^−2,
w_i(g)=(1/π)∫_{Q∩C_i} K(y−g)dy,
C = w_1(0)+w_2(0) = (2√2/π) arctan(1/√2).
```
Then the R03 estimator at vanishing scale tends to
```text
L_g(B) = −[w_1(g) B_11 + w_2(g) B_22]/C.
```
With the averaged principal-curvature convention,
```text
H = −[tr B−gᵀBg/(1+|g|²)]/[2√(1+|g|²)].
```
The difference satisfies `|L_g(B)−H|≤(1+8/(πC))‖B‖op tan²θ`. The angular order is sharp for the fixed axes and exact samples.

## Derivation

Scale by 1/h and use F and G=F(z)−F(−z) from R03/R03b. Base heights have expansion `z=a+hb+o(h)`, where `a=(g₁,−g₁,g₂,−g₂)` and `b=(B₁₁,B₁₁,B₂₂,B₂₂)/2`. The opposite-arm permutation induced by a half-turn preserves F, maps a to −a, and fixes b. Thus G(a)=0 and DG(a)b=2 DF(a)b.

For the latter derivative, on the upper hemisphere use gnomonic x=(u₁/u₃,u₂/u₃), then y=x+g. The axis pair i wins among the base sites for y∈Cᵢ. It beats the apex only outside Q. On the lower hemisphere use x=(u₁/|u₃|,u₂/|u₃|) and y=x−g; the same pair wins on all of Cᵢ and the apex never wins. The signed surface factor u₃dσ is +K(x)dx above and −K(x)dx below. Reflect the lower integral y↦−y; the cone is invariant and its density becomes K(y−g). The outside-Q integrals cancel. A common height perturbation in pair i therefore contributes −wᵢ(g) times that perturbation. This proves the price limit after division by Ch.

The weights are even in g and have zero first derivative at zero. On ℝ² the radial Hessian eigenvalues of K are −4/(1+r²)³ and (−4+20r²)/(1+r²)^4, with absolute value at most 4. The domain Q∩Cᵢ has area 2, so Taylor's bound gives |wᵢ(g)−C/2|≤4|g|²/π. The graph formula yields |H+tr(B)/2|≤‖B‖op |g|²; combine these estimates and |g|=tan θ.

## Counterexample and interpretation

For f(x,y)=a(x+y)+bxy the four exact diamond heights agree at every h with the tilted plane f₀(x,y)=a(x+y). That plane has G identically zero by the half-turn, hence the curved graph also has a zero estimate at every admissible h. Its true curvature at zero is `b a²/(1+2a²)^{3/2}`, nonzero for ab≠0 and of order θ² at fixed b. The four-axis data cannot distinguish this pair. Rotated or additional sites would change the question.

For bounded C^{2,α} charts the exact rectangle formula of [R03b](R03b-pair-switch-refinement.md) is smooth in the base heights near a, so the same first-order Taylor argument adds an O(h^α) consistency remainder uniformly for bounded small tilt. This is separate from arbitrary site displacement, which still costs up to 8η/(Ch²) at either orientation, and from learned normals coupled to noisy locations. No new superiority claim over standard finite differences or surface-fitting methods is made.

**Smooth finite-scale version.** Use signed h temporarily and let P swap the two arms on each axis. Then z(−h)=−Pz(h), while G is invariant under P and is odd in z, so h↦G(z(h)) is odd. At h=0, zᵢ(h) extends as ∫₀¹ dᵢ·Df(thdᵢ)dt. If f is C^{3,1}, this is C^{2,1} in h, and the exact rectangle identity makes G smooth near the tilted affine heights, hence G(z(h))=h(d/dh)G(z(h))|₀+O(|h|³). This improves the finite-scale error to O(h²) about the same tilted limit. In this regularity regime the total bound with coherent tilt and additional arbitrary site errors takes the form O(θ²‖B‖op+h²)+8η/(Ch²), with uniform chart constants.

The limit and its constants also follow directly from the exact rectangle integral: write a_i=(z_{+i}+z_{−i})/2, d_i=(z_{+i}−z_{−i})/2. The upper excess is π⁻¹∫(1−max_i(|y_i+d_i|+a_i))₊K(y)dy, even in d under simultaneous reflection. The signed difference is therefore its value at (a,d) minus its value at (−a,d). At a=0 differentiating in a_i gives −2w_i(d). These two independent routes agree. The smooth oddness proof does not require assuming evenness alone implies a rate.
