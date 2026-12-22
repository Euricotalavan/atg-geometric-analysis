# Strict full symmetric-roster Gram and exact unequal finite offsets

Use the reviewed full symmetric ±a H² leaf-pair in curvature −1 H³, with squared real Hilbert correction over the fixed H² base projection. Its two inputs are the [even inverse-Laplacian proof](R189-symmetric-double-leaf-even-kernel-and-full-pricing.md) and the [odd spherical-density proof](R189-symmetric-double-leaf-positive-odd-kernel.md). Fix **a>0** and any finite roster of distinct base positions x_1,…,x_N in H², with either or both of the signs at each position. There is a positive explicit roster-dependent radius within which **all** chosen signed offsets may be perturbed independently, preserving an exact joint compatible price on the entire finite menu over the same fixed admitted field. This includes both offsets at each same base foot. It allows finitely many distinct unequal offset levels, no matter how large but finite the base region or the roster size. It does not assert a third whole leaf, a uniform box on a dense compact base, or that distinct perturbed tuples share all tensor prices.

## 1. Strict even correction from the constant Laplacian term

Use B=cosh²a>1, the Ψ_e and W_b of the even paper. In the proof of its §3 one may separate the literal constant:
 ΔW_b = 1 + H_b ,
where H_b is bounded radial PD on the H² base. Indeed K_P+K_R=1+J+(b−1)(L_1−L_2) on H³, with the terms after 1 PD by that paper's §2. The half-sum transfer of that constant is exactly 1. The (K_P−K_R) half-difference transfer is still PD, and the other half-sum terms are PD, all as in the reviewed argument.

The radial function Φ(r)=2 log cosh(r/2) has Φ(0)=0 and Δ_H² Φ=1. Directly Φ′=tanh(r/2), Φ′′=1/(cosh r+1) and coth(r)Φ′=cosh r/(cosh r+1); the identity extends at zero. Thus W_b−Φ vanishes at zero and has bounded radial PD Laplacian H_b, so is CND by the same inverse Bochner–Godement argument already used for W_b. Integration gives
 Ψ_e − 2 log B · Φ is CND.

In complex Poincaré disk coordinates z_i of the actual distinct base positions,
 log cosh²(d(x_i,x_j)/2)
 = 2 Re log(1−z_i overline(z_j))−log(1−|z_i|²)−log(1−|z_j|²).
For real coefficients c with sum zero, this yields the exact quadratic form
 Σ_ij c_i c_j Φ(d(x_i,x_j)) = −2 Σ_{n≥1} |Σ_i c_i z_i^n|²/n.
All expansions converge at these fixed finite inside-disk points. If this vanished, the same vector has zero moments at n=0,…,N−1, hence is zero by the complex Vandermonde determinant. So Ψ_e is strictly CND on these base positions for a>0. In quantitative form, for N≥2 one may use
 m_E = 4 log B · (∏_{i<j}|z_i−z_j|)² / [(N−1)N^{2(N−1)}] >0,
so that cᵀ Ψ_e c≤−m_E ||c||² on the zero-sum subspace. To see the bound, keep terms 1,…,N−1 with 1/n≥1/(N−1), append the vanishing zero-th moment, and bound the smallest singular value of the N×N Vandermonde below by |det V|/N^{N−1} because ||V||≤N. For N=1 the even zero-sum subspace is zero.

## 2. Strict odd Gram with an explicit finite margin

The odd proof reconstructs q_B as a positive zero-frequency term plus a spherical integral with density λK(λ)/(B sinh(πλ)), where K(λ)≥L log B>0 and L=2(B−1). The genuine H³ spherical kernel φ_λ(r)=sin(λr)/(λsinh r), φ_λ(0)=1, remains PD on the base H². For distinct bases its off-diagonal terms tend to zero as λ→∞, while diagonal terms stay 1. Thus the positive-density integral gives strict PD for any nonzero finite coefficient vector.

Explicitly, for N≥2 put d_0=min_{i≠j}d(x_i,x_j)>0 and Λ=max(1,2(N−1)/sinh d_0). For every λ≥Λ, absolute off-diagonal row sums of the φ_λ matrix are ≤1/2, so its smallest eigenvalue is ≥1/2. Therefore
 λ_min(q_B) ≥ m_Q := (L log B/(2B)) ∫_Λ^{Λ+1} λ/sinh(πλ) dλ
                  ≥ (L log B/(2B)) Λ/sinh(π(Λ+1)) >0 .
For N=1 take m_Q=a², the direct common-foot value q_B(0). No Fourier-sign recalculation is used here.

## 3. Both signs at each foot and quantitative independent offset perturbation

For the p≤2N chosen signed labels use coefficients d_{iσ}, set missing coefficients to zero, and put c_i=d_{i+}+d_{i−}, e_i=d_{i+}−d_{i−}. If the coefficients of all signed labels sum to zero then Σ_i c_i=0, while ||c||²+||e||²=2||d||². By the full symmetric pair's Hilbert features, the correction D₀²(iσ,jτ)−d_H²(x_i,x_j)² has quadratic form cᵀ Ψ_e c−2 eᵀ q_B e. Consequently it is ≤−γ||d||² for
 γ = 2 min(m_E,2m_Q)>0,
with the convention γ=4m_Q for N=1 (the even coefficient necessarily vanishes). This handles exactly the potentially repeated base foot: odd features separate opposite signs, even features prevent cancellation when opposite-sign coefficients agree. It does not license two copies of the same sign at an identical base in the reference menu.

Let D_max be the largest original ambient H³ pair distance on the menu. Move each point along its actual signed Fermi normal line by at most δ. Pair distances move by ≤2δ, so each squared correction entry moves by at most 4δ(D_max+δ). For any real d the corresponding quadratic error is ≤4pδ(D_max+δ)||d||². Thus, for example,
 0<δ<min(a/2,1, γ/[8p(D_max+1)])
preserves strict CND with margin at least γ/2 on the whole zero-sum space. Define the centered real Gram from these residual distances by G_{ij}=(C_{i0}+C_{j0}−C_{ij})/2 with one chosen menu anchor. Strict CND guarantees positive definiteness on the remaining coordinates, giving a real Hilbert factor of dimension at most p−1 exactly. Product with the original metric H² base restores all desired ambient H³ pair distances, with no re-scaling. The already priced H²×Hilbert model supplies one actual compatible price for each complete perturbed tuple, not pair-wise fits. No numerical approximations are needed.

## 4. Why the full independent box must deteriorate at fine scale, even on bounded base

There is an elementary **exact** collinear obstruction to claiming a fixed positive independent box for all fine rosters. Use the true H³ Fermi two-plane over a base geodesic with coordinates (s,t) and metric dt²+cosh²t ds². Take the endpoints (−r,a),(r,a) with r>0. Their true geodesic lies in this two-plane. Its midpoint lies at base s=0 and offset
 t_m=atanh(tanh a/cosh r)<a.
For example normalize the sum of their hyperboloid vectors (cosh a cosh r, ±cosh a sinh r, sinh a); the last-to-time ratio gives this exact offset. On the first half the offset strictly decreases: throughout the chord the last-to-time ratio is constant, hence tanh t=(tanh a/cosh r) cosh s, decreasing as s increases from −r to 0. The geodesic's first integral cosh²t · s′=constant>0 then makes s′ strictly increasing on that first half. Consequently the actual first-quarter point Q has base arclength s_Q strictly smaller than −r/2. Its offset lies strictly between t_m and a.

Start with the distinct three-base roster {−r,s_Q,r}, all chosen signs positive (one may also include their negative twins). Keep both outer offsets a and move just the middle positive offset from a to the actual t_Q of Q. This fits within amplitude strictly below
 a−atanh(tanh a/cosh r) = (sinh a cosh a/2) r²+O_a(r⁴).
Yet these three true H³ marks now form a geodesic segment with the middle one at actual fraction 1/4. Every exact isometric lift to a CAT(0) product that keeps the specified H² base coordinates must project that middle mark to fraction 1/4 of the base geodesic, whose arclength would be −r/2, not s_Q. Thus this perturbation cannot be fitted by the same-base product architecture, even with a general extra CAT(0) factor. Arbitrarily short structured triples occur in any fixed positive-radius base disk. This does not conflict with the roster-specific positive bound above, nor exclude a different base map or a different spectral construction.
