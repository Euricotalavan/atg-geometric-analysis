# Arbitrary finite normal rosters at arbitrarily many chosen feet

**Theorem.** Prescribe any finite number of nonempty finite lists of distinct real signed offsets. There are pairwise distinct feet in one curvature −1 H² plane inside curvature −1 H³ so that the resulting H³ normal-roster metric (all offsets on the actual geodesic normal to the common base plane, all pairwise ambient distances) has one compatible price. In fact one can put the feet on fixed distinct rays at one sufficiently large common radius, and isometrically realize the whole menu in a finite ℓ² product of actual real hyperbolic planes and one real Hilbert factor. The feet and the changed projected positions are chosen as part of the construction. This includes arbitrarily many long vertical fibres, not only one long fibre or multiple symmetric pairs. It is not an arbitrary-placement theorem, a cofinal construction on one fixed hyperbolic neighborhood, a complete-leaf result, or an H³ realization.

Each model plane is a rescaling of an already admitted H². The audited [R187 repeated flat-bank-product theorem](R187-product-with-flat-bank-cofinal-factor-and-spare-isotropy.md) supplies a compatible price on their actual finite product times Hilbert, over one fixed admitted field and the stated common physical normalization. In particular the independently chosen curvature of a model factor is implemented through its scaled geometric approximants inside this one cofinal product-price construction, not by averaging incompatible prices. We only need the metric lemma below.

## 1. Positive spline expansion and common model curvature schedule

Let i range over the finitely many feet, with offset list T_i={t_i1<…<t_i,n_i}, and write A(t)=log cosh t. A single foot is a true geodesic so assume at least two feet. For n_i≥3, use the positive soft-spline interpolation from the [one-fibre theorem](R189-one-arbitrary-normal-fibre-via-spline-product.md): for large k_i,
 A(t)=b_i+Σ_a c_{ia} φ_{ia}(t),     t∈T_i.
There are n_i−2 interior hinge terms φ_{ia}(t)=log cosh(k_i(t−τ_a))/k_i and two linear terms φ_{ia}(t)=±t. All c_{ia}>0 and S_i=Σ c_{ia}<1. Briefly, in the exact piecewise-linear interpolation the positive hinge coefficients are half the strictly positive slope jumps, and their sum plus the absolute affine slope is the maximum absolute secant slope, <1 since |A′|<1 at finite t. Soft-hinge evaluation matrices converge to the invertible piecewise-linear evaluation matrix. Split the affine coefficient into two opposite strictly positive coefficients with sum arbitrarily close to its absolute value. This can be done continuously in k_i, e.g. using (|γ|+ε_i±γ)/2, keeping S_i<1 and giving S_i(k_i)→S_{i,∞} in (0,1). For n_i=2 simply interpolate affinely and keep the two positive linear terms by this splitting. For n_i=1 use b_i=A(t_i1) and two equal small positive opposite terms.

Choose one large common Q>0 and for each hinge-bearing roster choose k_i with k_i=Q S_i(k_i). This is a true scalar continuous IVT: for Q large at k_i=Q S_{i,∞}/2 and k_i=2Q S_{i,∞}, k_i−Q S_i(k_i) has strict opposite signs by convergence, with all k_i already in their valid interpolation range. Fix these exact choices. Put p_i(a)=c_{ia}/S_i>0, F_i(a,t)=S_i φ_{ia}(t), and m_i(t)=E_{p_i}F_i(a,t)=A(t)−b_i. Let G_i(a,t)=F_i(a,t)−m_i(t). In particular these G_i are individually centered in their selector index a.

Let Ω=∏_i {selector indices a of roster i}, a finite product, and let p⁰=⊗_i p_i. We will use another strictly positive probability p on Ω with the same fixed individual marginals p_i. Each l∈Ω supplies one actual model hyperbolic plane. Put
 ω_l=√p_l,    κ_l=Q/ω_l,    ν_{li}=ω_l S_i .
That plane has curvature −κ_l² and the projected normal of group i in it will be a true geodesic of speed ν_{li}. Thus the model product projected normal has constant speed S_i<1, since Σ p_l=1. Its correct within-fibre residual squared distances are v_i(t−s)², v_i=1−S_i²>0. If the selector index l_i is a hinge, κ_l ν_{li}=k_i and the actual transverse Busemann-response term of this plane will be ω_l F_i(l_i,t). For a linear selector the same response comes from the actual radial-line increment ±ν_{li}t.

## 2. Actual radial placements and uniform cross asymptotics

Use an anchor ray 0 for group zero in the true base. For outside ray j set cot(θ_j/2)=U_j=L^j with L>2; θ_0=0. All actual feet on these distinct rays have common true radius R. In **every** model plane use angles cot(θ′_j/2)=U_j^Q and θ′_0=0. For different feet let c_ij=2log sin(|θ_i−θ_j|/2) and c′_ij the same expression in model angles.

For each model factor l and every group i take the nominal point on model ray i at physical radius R ω_l+ω_l z_i(l), where z_i(l) is a real bounded shift chosen below. For a hinge selector its projected normal is the genuine perpendicular line at that point, with signed parameter ν_{li}(t−τ_a); for a linear selector it is the actual radial line through the nominal point with signed parameter ±ν_{li}t. The feet/cells are all literal points in these plane factors; for large R all nominal radii, and all radial-line mark radii, are positive.

For distinct i,j, let D(t,s) be the actual target H³ distance and r′_l(t,s) each projected hyperbolic distance. Uniformly for p in a fixed small compact strictly positive neighborhood with the same marginals, and bounded z_i, one has
 D(t,s)=2R+c_ij+A(t)+A(s)+O(exp(−2R)),
 r′_l(t,s)=ω_l[2R+c′_ij/Q+z_i(l)+z_j(l)+F_i(l_i,t)+F_j(l_j,s)] + O(exp(−QR)).
For the target use the exact Fermi cosine cosh D=cosh t cosh s cosh r_ij−sinh t sinh s and the base cosine-law leading term at common radius. For each model use the unit hyperboloid with distances divided by κ_l. A nominal point has dimensionless radius QR+Q z_i(l). The mixed inner product of the two radial nominal points has leading term (sin²(θ′_diff/2)/2) exp(2QR+Q(z_i+z_j)). Substituting each actual transverse line vector multiplies that term by cosh(k_i(t−τ_a)) if the corresponding selector is a hinge, plus terms relatively O(exp(−QR)) from one or two transverse unit tangents. Substituting a linear selector instead changes the radius by ±κ_lν_{li}t. Taking arcosh via its large-positive log expansion and dividing by κ_l gives the formula. All constants are uniform on the stated finite compact parameter set (including all finite offset and angle values); no group-dependent commuting geodesics or artificial common tangent coordinates are assumed.

Define the exact candidate Hilbert squared residual C_R=D²−Σ_l(r′_l)². For distinct i,j its expansion is
 C_R(t,s)=4RΔ_ij + 2Δ_ij D₀(t,s)−Δ_ij²
          − Var_p[z_i+z_j+F_i(t)+F_j(s)] + O(R exp(−μR)),     (1)
with μ=min(2,Q)>0, D₀=c_ij+A(t)+A(s), and
 Δ_ij=c_ij−c′_ij/Q+b_i+b_j−E_p z_i−E_p z_j .
Indeed the model squares weight by ω_l²=p_l, and the mean of the bracket after 2R is D₀−Δ_ij. Within group i the exact residual is v_i(t−s)², independent of p and all z. These within-group normal marks really are collinear in the true H³, so this exact formula gives all the required affine dependencies before any limit.

Fix K>0, and impose the group shift means
 m_0^z=b_0,   m_j^z=b_j+c_0j−c′_0j/Q−K  for j>0.             (2)
Then Δ_0j=K, and Δ_ij=2K+ξ_ij for i,j>0, where
 ξ_ij=2log(1−z)−(2/Q)log(1−z^Q),  z=min(U_i,U_j)/max(U_i,U_j).
This follows by the exact stereographic identity sin(|θ_i−θ_j|/2)/(sin(θ_i/2)sin(θ_j/2))=|U_i−U_j| and its model analogue. Choose L large so that m max|ξ_ij|<K for m outside feet. Both logs uniformly tend to zero as L→∞. The means (2) will stay exact during the subsequent perturbation.

## 3. Parameterization with exactly the needed Jacobian

For each group define L_i={u:Σ_t u(t)=0} and W_i={h∈L_i:Σ_t t h(t)=0}. Write G_{i,u}(a)=Σ_t u(t)G_i(a,t). The map u↦G_{i,u} is an isomorphism from L_i to the mean-zero selector functions if n_i≥2: both dimensions are n_i−1 and injectivity holds. Indeed vanishing after centering means Σu F_i(a,t) is constant in a. The two opposite linear terms force Σt u(t)=0 and that constant itself zero. The nonzero hinge weights and invertible full evaluation matrix, together with Σu=0, then give u=0. For n_i=1, L_i and W_i are zero and there is no needed equation in that group.

Vary p only by
 p_l=p_l⁰[1+Σ_{i<j} ρ_ij(l_i,l_j)] .
The pair parameter ρ_ij has zero mean separately in each index under its fixed marginal, and is allowed on the mean-zero coordinate factors corresponding to L_i and L_j (absent for a singleton). For ρ small all p_l stay strictly positive. Each one-index marginal is exactly unchanged, and the ij marginal is exactly p_i⊗p_j times (1+ρ_ij), since every other pair term vanishes on summing its extraneous variable. Independently put
 z_j(l)=m_j^z+Σ_{i≠j} Z_{j→i}(l_i),
where each Z_{j→i} belongs to the finite span {G_{i,h}:h∈W_i}. These functions are centered under the fixed p_i. Thus E_p z_j=m_j^z **exactly**, irrespective of the pair perturbations, as required by (2).

For the exact finite residual impose the following finite list before making any price:
* For each i<j and bases of L_i,L_j, the cross block has zero form uᵀ C_R^{ij} w for every (u,w) in those bases.
* For each directed i≠j, each basis h∈W_i and one fixed reference label s_j in foot j, impose
       Σ_t h(t) C_R^{ij}(t,s_j) = v_i Σ_t h(t)t².             (3)
The second equation then holds for **every** label in foot j by the first. The exact within-foot residual already gives it for all labels in foot i. Thus (3) makes all W_i true bilinear nulls on the total-zero-sum coefficient space.

The leading 4R term in (1) vanishes from all listed equations by the zero sums. The limiting system is finite and smooth (indeed polynomial in the displayed probabilities and z variables after fixed constants). In its first block only −2 E_p[G_{i,u}G_{j,w}] survives: additive terms cancel and neither z nor unrelated probabilities enter. Because the product reference p⁰ makes the cross expectation zero, this block is exactly the linear map
 ρ_ij ↦ −2 E_{p_i⊗p_j}[ρ_ij G_{i,u}G_{j,w}] .
It is invertible onto all listed bilinear coefficients for this pair by the isomorphism onto mean-zero selector functions. It contains in particular every W_i×W_j and W_i×L_j dependency.

At ρ=0 the limiting second-block row, with its prescribed right side subtracted, is
 2Δ_ij Σ h A − Σ h(t) E_{p_i}G_i(t)² − 2 E_{p_i}[ Z_{j→i} G_{i,h}]
                   − v_i Σ h(t)t² .
The independence of the product marginals eliminates the centered terms from other coordinates, including all contributions from z_i (it has no term on its own selector coordinate). The row is independent of the chosen reference s_j. The Gram pairing Z_{j→i} with G_{i,h} is nondegenerate on that span, so there is one exact limiting choice of Z_{j→i} for each directed pair. This proves existence of a limiting zero (ρ=0,Z=Z⁰), with invertible block triangular derivative: the first diagonal blocks are the pair maps just described and the second diagonal blocks are the corresponding directed Gram maps. No dependency between distinct equations is left unaccounted for; their number equals the dimension of the chosen parameter spaces.

For completeness the exact finite-R system differs from this limiting system uniformly by O(R exp(−μR)) on a sufficiently small fixed compact parameter neighborhood of that zero, by (1). Center at the zero, let J be its invertible limiting derivative, and write F_∞(u)=Ju+O(||u||²). The map u↦u−J^−1 F_R(u) is continuous and maps a closed ball of radius C R exp(−μR) into itself for fixed sufficiently large C and then sufficiently large R. Finite-dimensional Brouwer gives a fixed point, hence **all exact finite equations** simultaneously. The entire ball remains within strictly positive probabilities, and all radial choices are actual positions. This is a joint finite coordinate solve, not separate per-pair pricing. If the parameter space is zero, all equations are absent and no root step is needed.

## 4. One strict quotient Gram and conclusion

By the exact constraints, each padded W_i is orthogonal for C_R to the entire total-zero-sum space: its residual column contraction is the same constant v_i Σ h(t)t² for every label. On the orthogonal quotient by their direct sum, decompose a total-zero-sum coefficient vector into group constants with masses q_i, and per-group internal zero-sum vectors perpendicular to W_i. The leading 4R block acts only on the masses. Because q_0=−Σ_{j>0}q_j and m max|ξ_ij|<K, its normalized form is
 −2K Σ_{j>0}q_j² + Σ_{i≠j>0}ξ_ij q_i q_j ≤ −K Σ_{j>0}q_j² .
This is a strict bound on the group-constant subspace. The internal block has zero cross-foot entries as a bilinear form by the exact first block of equations. Its same-foot forms are −2v_i(Σ_t t h_i(t))², strictly negative on each nonzero internal direction in the quotient. The group/internal block is uniformly bounded because its leading 4R contribution vanishes. The remaining group/group remainder is likewise uniformly bounded by (1). A Schur bound, or completing the square between the O(R) negative group block and the O(1) negative internal block, gives strict negativity on the quotient for all sufficiently large R. The already exact W_i nulls restore positive semidefiniteness of the centered Hilbert Gram for the full menu.

Thus the real Hilbert correction exists and exactly fits every mixed and unmixed original H³ distance. Combine it with the actual finite product of curvature −κ_l² planes in the one admitted compatible product price. The model projected normals intentionally are **not** unchanged base-foot projections. As R varies the target feet move and the finite model factors and positions can change, so this theorem does not presently provide dense approximants to any one chosen H³ neighborhood or arbitrary given set of feet.
