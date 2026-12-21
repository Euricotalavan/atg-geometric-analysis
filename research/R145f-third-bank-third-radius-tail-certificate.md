# R145f: directed derivative certificate for the c=3 third-bank tail

This certifies the actual third optical contacts for every t≥8, and their strict mutual support as a tail. It does not certify the compact t∈[0,8] derivative rows or compatibility of a third-radius continuum by itself. The existing 39-point theorem is independent.

Use the exact R144 tail compactification τ=1/(1+t), w=e^(−t), u=w². The actual (τ,u) belongs to [0,1/9]×[0,0.000000113]; the fixed-point runner evaluates the larger closed rectangle independently, so no claimed geometry at its nonphysical corners is needed. The upper bound on u is itself checked by the directed cosh/sinh series at t=8. Old one-profile functions and stable cosine expressions are exactly those in [R144j](R144j-two-X-radii-complete-signed-Y-line.md). The b=2 and c=3 first-hit equations use the target's respective tangent slope; their unique physical roots were established by the old graph incidence monotonicity, so directed bracketing does not choose an arbitrary branch.

For each cell, write f_b(s) for the actual old b=2 second contact and s=t+ζ. Its shifted local compactification is τ_s=τ/(1+τζ), u_s=u e^(−2ζ), w_s/w=e^(−ζ). Its geodesic incidence with the c=3 first reflected ray e1 is tested using
$$
  [f_{b,y}(s)-q_{1y}]/w
    - (f_{b,x}(s)-q_{1x}) E_{1y}/e_{1x}=0,\qquad E_{1y}=e_{1y}/w.
$$
Each closed ζ bracket has directed positive left/negative right residual uniformly over the cell. After interval evaluation over the bracket the forward second leg is positive and the old K2 inward normal has strictly positive incidence. The latter implies the entire earlier ray is exterior to the actual old tangent, so the found root is the physical first hit q2, not a later intersection. Replacing a single first/second profile by a Float approximation is never used for an accepted sign.


Write $\iota=S_2 e_{1x}-E_{1y}$ for the normalized inward incidence; it is positive on every accepted real root bracket. The $\zeta$-derivative of the displayed normalized residual is $x_b'(s)(S_2-E_{1y}/e_{1x})=x_b'(s)\iota/e_{1x}$. This is negative: $x_b'>0$, and $e_{1x}<0$ since the old tangent coefficient has $0<m_a\le (\log\cosh a)/a<1$ and the reflected vector has $e_{1x}=-[(1-m_a^2)\cos\beta+2m_a\sin\beta]/(1+m_a^2)$. The signed supporting normal proves more: at an inward hit, the entire earlier ray is strictly exterior to that actual supporting half-plane. Two different forward inward hits are impossible, because the later would exclude the earlier from $K_2$. Thus any compact and tail brackets satisfying these inequalities at $t=8$ pick the same actual first entry. The nonzero derivative makes it the same analytic local branch, not just the same endpoint set.

## Old second graph derivatives and new direction

For the existing b second bank at s, denote its unscaled norm-sum normal and denominator by N_b and L_b=N_b·e_b; D_b is its last two-leg budget, ρ_b its optical radius, M_b=q'_{1b}·J e_b, and ω_b the actual angular derivative of e_b; J is positive quarter-turn. Put
$$
 L_b^*=τ_s L_b/u_s,\quad n_x=τ_sN_{bx}/u_s,\quad n_y=τ_sN_{by}/w_s,\quad
 P_b^*=(M_b+ρ_bω_b)/w_s,\quad C_b^*=τ_s(M_b+D_bω_b)/w_s.
$$
Here n_y<0 from the existing bank. The R144 identities p'_b·Je_b=M_b+ρ_bω_b, det(N_b,N'_b)=L_b(M_b+D_bω_b) give the scaled graph slope S_b=−n_x/n_y, the derivative x'_b=−n_y P_b^*/L_b^*, and tangent angular derivative
$$
 \gamma_b'/w_s=L_b^*C_b^*/(u_s n_x^2+n_y^2).
$$
At the actual hit let S2=e^(−ζ)S_b, the physical graph slope divided by w. Let M1*=q'_1·Je1/w and Ω1=ω1/w. Differentiating q2=q1+ℓ2 e1 and projecting onto Je1 gives
$$
 q'_{2x}=(M1^*+ℓ2Ω1)/(S2 e_{1x}-E_{1y});
$$
the denominator is precisely the signed first-entry normal condition divided by w. Reflected e2 has angular derivative Ω2=ω2/w=2e^(−ζ)(gamma'_b/w_s)q'_{2x}/x'_b−Ω1. Consequently M2*=q'_2·Je2/w=q'_{2x}(S2 e_{2x}-E_{2y}).

## Third ellipse and signs

Use the actual budget D3=H_c−ℓ1−ℓ2 and d_x=q_{2x}+log cosh(c). With E2x=(1+e2x)/u, E2y=e2y/w and Y2=q2y/w, the proved identity is
$$
 B3:=(D3-d_x)/u=Δ_{c*}-ℓ1 V_c-ℓ2(1+e1_x)/u.
$$
Hence ℒ=τ L3/u=τB3+(τd_x)E2x+τY2 E2y and ρ3=[B3(τD3+τd_x)−τY2²]/(2ℒ). The tape checks numerator, denominator and ρ3 positive, and τ(D3−ρ3)>0. These imply that the original (unsquared) final arm obeys |p3−Fc|=D3−ρ3.

The accepted rows include τN3y/w>0, −(M2*+ρ3Ω2)>0 and τM2*+(τD3)Ω2>0, with N3=q2−Fc+D3 e2. The cross-interface reflection cancellations in the derivative of the exact total norm-sum give N3·p3'=0. With L3>0 these three signs give p3x'>0 and increasing graph slope (det(N3,N3')=L3(M2+D3ω2)). Thus the entire tail is a strictly convex lower graph whose true inward (upward) tangent half-plane at each contact contains every other tail contact.

The exact runner [standalone directed replay](../experiments/r145-c3-third-bank-tail-8-infinity-q54.mjs) passes 1290 accepted closed τ leaves out of 2579 visits, each with the full stated u interval. All 9 tests use BigInt directed inequalities; the three curvature margins displayed to safe precision are .23938, .00009714, .18746. Remaining margins exceed 1.17419 for ρ3, .82236 for τ(D3−ρ3), 1.09523 for ℓ2, .48581 for K2 scaled first entry, .03200 for τL3/u, .96428 for q2x'. Shift ζ lies strictly between .26216 and .33259 throughout. Apparent infinity in the unscaled expressions is removed by τ and u identities before evaluation.


At the horizon $(\tau,u)=(0,0)$, the single-profile formulas extend to $R=1/2,\ Q=2k_r,\ m_{\rm scaled}=k_r,\ \gamma_{\rm scaled}=k_r,\ x'=1$. The first root satisfies $\delta+\tfrac12(k_a/k_r)e^{-\delta}=\tfrac12$, with positive derivative. For the c-bank write $m=4k_c\delta_c$ and $v\in(0,1/2)$ for the smaller incidence root of $v e^{-v}=(A_b/m)e^{-\zeta_0}$ on the forward inward branch of the second incidence equation. At the horizon $\rho_3=1/[2(1-2v)]$, and the three derivative rows reduce to $m(1-2v),\,m(1/2-v),\,m(1-2v)$. These analytic limits are separately consistent with the enclosing computation and introduce no extra geometric ray at infinity.

To extend through the compact part, independently certify the same oriented real first branch and derivative signs in [0,8]. Then the two branches agree at 8 by actual first-hit uniqueness and the positive ellipse formula, so there is one convex lower graph supporting every pair of contacts, not an independent splice of prices. The existing finite-stage chronology and signed copy steps would apply on every finite window; fixed-field physical-price closure, rather than infinite controller manipulation, would finish.

The closed interval cover and its actual incidence/derivative normalization were independently checked and replayed. The bounded portion must be supplied separately before claiming the whole continuum.
