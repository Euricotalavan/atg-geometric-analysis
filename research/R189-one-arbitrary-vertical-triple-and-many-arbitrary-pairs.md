# An arbitrary true vertical triple and many arbitrary pairs, all exact

**Statement.** Prescribe any three distinct real Fermi offsets t_1<t_2<t_3 over one common foot in a curvature −1 H³ model. At each of any finite number m≥1 of additional feet prescribe either one offset or two distinct offsets, with no symmetry, size or sign requirement. There are actual positions of the m+1 feet in the base H², lying on distinct rays at one sufficiently large common radius R, for which **every** ambient H³ distance of this finite menu is realized in one actual priced hyperbolic-plane × real Hilbert product. The projected base map is changed and the model plane has curvature −κ² for a κ>1 depending on the central triple. Curvature −κ² is available by simultaneously scaling the admitted H²×Hilbert product by 1/κ (the scaled Hilbert space is Euclidean again); all final distances are nevertheless the unscaled target curvature −1 distances. In particular m=2 with both additional pairs gives seven exact points with a true collinear vertical triple. This is not a case of perturbing coincident same-sign labels in a strictly positive reference Gram.

## 1. Fit the central three Busemann growth values with one projected affine line

Write A(t)=log cosh t. We first choose κ>1, a projected line speed ν∈(0,1), a shift c and a scalar β satisfying the three exact equations
 (1/κ)log cosh(κν(t_l−c)) + β = A(t_l),       l=1,2,3.        (1)
At κ=1 the solution ν=1,c=β=0 is apparent. Set z_l=tanh t_l, and write g(z)=z atanh z, f(z)=−(1/2)log(1−z²); these are t tanh t and A(t), respectively. The Jacobian columns in (ν,c,β) at the known solution are g(z_l), −z_l, 1. They are independent because g is strictly convex on (−1,1), so its three sampled values do not lie on an affine function of z. The smooth implicit function theorem therefore gives a branch in κ. Differentiating at κ=1 and taking second divided differences yields
 ν′(1)+1 = f[z_1,z_2,z_3]/g[z_1,z_2,z_3].
This ratio lies strictly between 0 and 1: f′′=(1+z²)/(1−z²)²>0, g′′=2/(1−z²)², so g−f is also strictly convex on the interval. Thus ν′(1)<0 and for κ>1 sufficiently close to 1 the exact branch has 0<ν<1. Fix one such κ and solution. Put v=1−ν²>0.

Let w=(λ_1,−1,λ_3), where λ_1=(t_3−t_2)/(t_3−t_1), λ_3=1−λ_1. Hence Σw=Σwt_l=0. Define
 M_2=Σ w_l t_l²>0,   M_A=Σ w_l A(t_l)>0,   K=vM_2/(2M_A)>0.     (2)
Both signs follow from strict convexity. When the original three target labels project to a true line at speed ν, their desired Hilbert squared distances are exactly v(t_l−t_n)². In any Hilbert realization their coefficient vector w must be one exact affine dependence. For the cross residuals C to any other single label y the necessary compatibility equation of this dependence is
 Σ_l w_l C(t_l,y)=vM_2.                                      (3)
We impose it exactly, for every outside label simultaneously, as follows.

## 2. Actual target and model angles, and one exact IVT root per outside mark

Use target base rays labeled 0,1,…,m with ray 0 at angle zero. Write L>2 for a lacunarity parameter. For outside ray j choose cot(θ_j/2)=U_j=L^j. In the model plane choose cot(θ′_j/2)=U_j^κ, again with θ′_0=0. All rays are genuinely distinct. Denote
 c_ij=2log sin(|θ_i−θ_j|/2),  c′_ij=2log sin(|θ′_i−θ′_j|/2)
for distinct feet. These are real finite values fixed before sending R large. Set all actual target base feet at radius R.

In the model place the central projected three positions on the actual geodesic through radius R+β on ray 0 **perpendicular** to that ray, using signed geodesic parameters ν(t_l−c) along it. Project each outside mark of offset s at foot j onto model ray j at physical radius R+A(s)+δ, where δ is chosen separately for that mark. Let r′ be the projected base distance and D the actual target H³ distance. Define C=D²−r′² on the whole proposed menu. This is a squared-distance candidate for a real Hilbert correction, not yet declared positive.

For fixed offsets and compact trial intervals of δ, the exact hyperboloid formulas give, uniformly as R→∞ and for t=t_l at the central foot,
 D(t,s)=2R+c_0j+A(t)+A(s)+O(exp(−2R)),
 r′(t,s)=2R+c′_0j/κ+δ+A(t)+A(s)+O(exp(−κR)).                 (4)
For the target line use cosh D=cosh t cosh s cosh r_0j−sinh t sinh s and cosh r_0j leading (sin²(θ_j/2)/2)exp(2R). For the model, represent the curvature −κ² plane as the unit hyperboloid with distances multiplied by 1/κ. The model central point is cosh(κν(t−c)) times the radial point at R+β plus sinh(κν(t−c)) times the actual transverse unit tangent. Against the radial outside point, the radial term's Lorentz inner product has leading scale exp(κ(2R+β+A(s)+δ)); the transverse inner product is O(exp(κR)), hence contributes only relative O(exp(−κR)). Divide the logarithmic leading formula by κ, use (1), and cancel β. In both expressions arcosh versus log(2·) introduces only a faster decaying error. No limiting offsets or varying normal lines are substituted for an exact finite R choice.

Put μ=min(2,κ) and Δ=c_0j−c′_0j/κ−δ. Squaring (4) gives
 C(t,s)=4RΔ+2Δ(c_0j+A(t)+A(s))−Δ²+O(R exp(−μR)).
The left side of (3) minus its desired right side is therefore
 2M_A (Δ−K)+O(R exp(−μR)).                                  (5)
As a function of δ this is continuous and has opposite strict signs at δ_j^0±C_j R exp(−μR), with δ_j^0=c_0j−c′_0j/κ−K and any fixed C_j larger than the uniform remainder constant divided by 2M_A. Thus for all sufficiently large R, one actual real IVT root δ_j^*(s,R)=δ_j^0+O(R exp(−μR)) satisfies (3). The equation only involves this one outside projected mark and the three already fixed central projections, so all these roots coexist. This is choosing coordinates before one final Gram/price, not selecting a distinct price per root.

## 3. The exact null and strict remainder on its quotient

For an outside pair of different feet i,j, ordinary two-ray hyperboloid expansion in each plane gives D=2R+c_ij+A(t)+A(s)+O(exp(−2R)) and r′=2R+c′_ij/κ+A(t)+A(s)+δ_i^0+δ_j^0+O(R exp(−μR)). Let
 G_0j=K,
 G_ij=c_ij−c′_ij/κ−δ_i^0−δ_j^0=2K+ξ_ij  (i,j>0, i≠j).
Then for every cross-foot pair (including central/outside) the coupled entry has the uniform finite-roster expansion
 C(t,s)=4R G_ij+2G_ij(c_ij+A(t)+A(s))−G_ij²+o(1).            (6)
In particular the bounded leading remainder is additive in the two individual offsets up to constants depending only on the two feet. The perturbation δ_j^*−δ_j^0 contributes O(R² exp(−μR)) after squaring and is thus inside that o(1).

To check ξ explicitly, elementary angular half-angle algebra gives
 sin(|θ_i−θ_j|/2)/(sin(θ_i/2) sin(θ_j/2))=|U_i−U_j| .
Hence for z=min(U_i,U_j)/max(U_i,U_j)≤1/L,
 ξ_ij=2log(1−z)−(2/κ)log(1−z^κ),   |ξ_ij|≤4/L .
The latter follows since the first log is more negative than the scaled second, and −log(1−z)≤z/(1−z). Choose L large enough that 4m/L<K, now fixed before R.

Within the central foot the residual is **exactly** v(t_l−t_n)², with the prescribed speed ν on a true model geodesic. Within any outside pair of offsets s,s′ the actual target distance is |s−s′|, while the projected distance tends to |A(s)−A(s′)| on its real model ray. Its limiting squared residual is strictly positive since |A′|<1. A singleton's residual is zero. Extend the central vector w by zero over all other marks. The exact IVT rows and the true central-line residual now give
 Cw = vM_2 · 1 .
Thus w is an exact quadratic and bilinear null on the full total-zero-sum coefficient space. In particular no small numerical perturbation is used to remove a necessary collinearity dependency.

Here is the full sign check on the orthogonal complement of this null in total-zero-sum space. For any coefficients on the menu, write g_i for the sum on foot i and decompose the coefficient vector into its group-constant part (entries g_i/n_i on each foot of cardinal n_i) and its per-foot zero-sum part h. On total zero sum g_0=−Σ_{j>0}g_j. The 4R term in (6) acts only on group sums. Its normalized quadratic is
 Σ_{i≠j}G_ij g_i g_j
   = −2K Σ_{j>0}g_j² + Σ_{i≠j, i,j>0}ξ_ij g_i g_j
   ≤ −K Σ_{j>0}g_j² ,
since the ξ matrix has norm at most 4m/L<K. This is a uniform strict negative bound for group-constant vectors (g_0²≤mΣ_{j>0}g_j²). On the internal h subspace, cross-foot contributions of all non-o(1) terms in (6) vanish because of their additive form and the separate zero sums. The finite limiting same-foot quadratic is strictly negative except for the central w-line: central term is −2v(Σ_l t_l h_l)² on its sum-zero subspace, and each outside two-point block contributes a strictly negative form on its one-dimensional sum-zero subspace. Taking h perpendicular to w leaves a strict uniform negative width. Finally the mixed group/internal form is O(||g||·||h||): the O(R) term is zero on an internal coefficient vector and the residual matrix is uniformly O(1). Consequently, on w⊥ in total-zero-sum space, the quadratic is bounded by
 −cR||g||²+C||g||·||h||−c′||h||²
with fixed positive c,c′, for all sufficiently large R. Completing the square gives strict negativity away from zero. Adding the exact w null back proves C is CND on every total-zero-sum coefficient vector.

The centered finite real Gram of C is therefore positive semidefinite, and supplies a single real Hilbert correction. The corrected model product distances equal all specified H³ distances. One admitted whole product price restricts to that entire finite menu over the same field and physical scale. The central projected points intentionally differ from their original common target foot, so none of this contradicts a fixed-base product restriction on a geodesic triple. Distinct base ray points at fixed R make the target feet pairwise different; when m≥2 they cannot all be collinear because a hyperbolic circle is strictly convex. The argument guarantees any finite outside count, but only **one** three-point central foot. No dense leaf, fixed H³ neighborhood realization, or arbitrary full H³ price follows.
