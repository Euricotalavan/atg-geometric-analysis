# One entire finite normal roster and many pairs via a finite spline-product model

**Theorem.** Prescribe any finite nonempty roster of distinct real offsets t_1<…<t_n over one common foot in the Fermi coordinates of curvature −1 H³. Over each of any finite number m of other feet prescribe one offset or two distinct offsets, with no sign, symmetry or magnitude restrictions. There are actual distinct feet in the original H² plane for which the entire prescribed finite H³ metric fits exactly in one actual priced product of finitely many real hyperbolic planes and a real Hilbert space. The feet can be taken at the same sufficiently large radius, on explicit distinct rays. For n≥3 the projected normal roster is a true product geodesic at one common subunit speed; all its exact affine dependencies are imposed, not replaced by a full-rank perturbation. The model has a changed base projection, possibly several negative curvatures, but the original H³ distances are not rescaled. Each model plane is a rescaling of an admitted H²; the reviewed R187 repeated flat-bank-factor theorem with an isotropic spare reserve then gives one genuine compatible price on this finite product times Hilbert over one fixed field.

The n≤2 case is already covered by the separate [two-per-foot construction](R189-nonperturbative-finite-hyperbolic-offset-menus.md). Assume n≥3 and m≥1 below (one target normal alone is just a true line).

## 1. Strict smooth spline interpolation of the target growth

Set A(t)=log cosh t. At the finite central t_i, interpolate A by the continuous piecewise-linear spline, with breakpoints τ_l=t_{l+1}, 1≤l≤n−2. Its slopes are strictly increasing and lie in (−1,1), since A′=tanh and A′′>0. Write the interpolation in the basis 1,t, |t−τ_l|. Each absolute-value coefficient is half the corresponding strictly positive slope jump. The sum of those coefficients plus the absolute value of the affine slope equals the largest absolute slope of the spline, and is strictly below 1.

Now replace each |t−τ_l| by the analytic soft hinge g_l(t)=log cosh(k(t−τ_l))/k, for one large finite k>0. The finite evaluation matrix of 1,t,|t−τ_l| at the central knots is invertible: the piecewise-linear spline with those knots is uniquely determined by its endpoint and knot values. The soft matrix converges entrywise to it. Thus for k sufficiently large the exact linear interpolation coefficients of 1,t,g_l exist, all hinge coefficients remain strictly positive, and their sum plus the absolute affine slope still lies strictly below 1. Separate the affine slope γ into two strictly positive coefficients with signs + and −, using γ=γ_+−γ_− and γ_++γ_− arbitrarily close to |γ|, still leaving coefficient sum below 1. Relabel all resulting p=n positive coefficients c_l (n−2 hinges plus two linear terms), and let S=Σ_l c_l∈(0,1). Denote the constant term by b.

Put ω_l=√(c_l/S) and ν_l=√(S c_l), so Σω_l²=1 and Σν_l²=S²<1. For a hinge define model curvature −κ_l² by κ_l=k/ν_l, and define its response f_l(t)=ν_l g_l(t)=κ_l^−1 log cosh(κ_lν_l(t−τ_l)). For the two linear terms take any fixed κ_l>0 (e.g. 1) and f_l(t)=±ν_l t. The exact identity at every central label is
                  Σ_l ω_l f_l(t_i) = A(t_i)−b.              (1)
These are real model responses: for a hinge the central projection is a true line perpendicular to a radial direction, with signed line parameter ν_l(t−τ_l); for a linear factor it is the actual radial line parameter ±ν_l t. The central track in the product has constant speed S, so its required remaining squared distances are exactly v(t_i−t_j)², where v=1−S²>0.

## 2. Hyperbolic geometry, radial coordinates and angular balancing

In the true curvature −1 base choose ray 0 for the central foot and distinct other rays j=1,…,m with cot(θ_j/2)=U_j=L^j, L>2, from central angle 0. All target feet lie at radius R on their rays. For model factor l choose angles with cot(θ_{l,j}/2)=U_j^{η_l}, where η_l>0 are fixed to satisfy Σ_l ω_l η_l/κ_l=1 (e.g. η_l=κ_l/(Σ_k ω_k)); the central model ray still has angle 0. Put
 c_ij=2 log sin(|θ_i−θ_j|/2),
 c_{l,ij}=2 log sin(|θ_{l,i}−θ_{l,j}|/2).
Choose fixed radial shifts β_l with Σ_l ω_l β_l=b, e.g. β_l=bω_l. Model factor l has its nominal central point on ray 0 at physical radius Rω_l+β_l. Each central projected geodesic is as in §1 starting there. Project an outside mark of offset s over foot j to the model-factor-l ray j at physical radius
                Rω_l+ω_l A(s)+d_l,
where d∈ℝ^p is chosen separately for each outside mark (but all choices serve one joint metric). All these radii are genuine positive lengths for large R and bounded d.

Let r'_l(t,s) be the actual projected distance and D(t,s) the actual H³ distance between a central and an outside label. Uniformly for d in any fixed compact trial set, and at the finitely many offset values,
 D(t,s)=2R+c_0j+A(t)+A(s)+O(exp(−2R)),
 r'_l(t,s)=2Rω_l+ω_l A(s)+β_l+c_{l,0j}/κ_l+d_l+f_l(t)+O(exp(−μR))    (2)
for some fixed μ>0. Here and below one can shrink μ to serve all factors and the true geometry. Proof: in curvature −κ² use the true hyperboloid with dimensionless radii κ r. For radial ray points physical radii u,v, cosh(κ distance)=sin²(θ/2)cosh(κ(u+v))+(1−sin²(θ/2))cosh(κ(u−v)). u−v remains bounded in each factor and u+v=2Rω_l+O(1). For a transverse central model arm, use its exact hyperboloid vector cosh(κν(t−τ)) times the radial point plus sinh(κν(t−τ)) times the actual radial-transverse unit tangent. The second inner product against an outside ray point has size O(exp(κRω_l)), versus order exp(2κRω_l) for the first, yielding precisely the log cosh response after dividing by κ. For the linear central arm use the radial formula directly. In the true H³ geometry cosh D=cosh t cosh s cosh r_0j−sinh t sinh s, yielding its stated simultaneous expansion. Taking arcosh differs from log(2·) by O(input^−2) for the uniformly large input. No model feature is substituted for an actual geodesic distance.

## 3. Solve every affine dependency exactly by one finite-dimensional root per outside mark

Let W⊂ℝ^n be the central coefficient space Σ_i h_i=Σ_i h_i t_i=0, of dimension n−2. With the known within-fibre residual v(t_i−t_l)², a necessary affine-null equation for any outside residual column C(·,s) is
                Σ_i h_i C(t_i,s)=v Σ_i h_i t_i²  for all h∈W.       (3)
We will enforce it exactly for each outside mark. Put B_{l,j}=β_l+c_{l,0j}/κ_l, Y_l=ω_l A(s)+B_{l,j}+d_l, and H(t)=c_0j+A(s)+A(t). Write C=D²−Σ_l (r'_l)². By (1)–(2),
 C(t,s)=4R Δ + H(t)² − Σ_l (Y_l+f_l(t))² + O(R exp(−μR)),
 Δ=c_0j+b−Σ_l ω_l(B_{l,j}+d_l).                             (4)
Fix any K>0 and impose the exact linear level Δ=K. The conditions remaining after inserting (4) into (3) converge uniformly on compact d-sets to affine linear equations in d:
 Σ_i h_i[H(t_i)²−Σ_l f_l(t_i)²] −2Σ_l Y_l Σ_i h_i f_l(t_i)=v Σ_i h_i t_i².
They are independent of s after simplification. Indeed the terms quadratic in A(s) multiply Σh=0, and the linear terms in A(s) leave 2A(s) Σ_i h_i(A(t_i)−Σω_l f_l(t_i))=2b A(s)Σ h_i=0.

The linear map d↦(h↦Σ_l d_l Σ_i h_i f_l(t_i)) onto W* is surjective because the soft hinge evaluation vectors, modulo the affine functions of t, form a basis. This surjectivity still holds on the weighted-zero hyperplane Σ_l ω_l d_l=0: the coordinate vector of either pure linear factor belongs to the first map's kernel and has strictly positive weight, so it can adjust that scalar sum. Therefore there is one fixed solution d_j^0 to the limiting equations and the level Δ=K for each foot, independent of s, and an (n−2)-dimensional fixed subspace V of weighted-zero shifts on which the dependency map is invertible. Restrict each finite-R equation for a mark to d=d_j^0+z, z∈V. In a basis of W its residual is Tz+e_R(z), with T invertible and sup_{||z||≤1}||e_R(z)||=O(R exp(−μR)) by the uniform genuine geometry. The map z↦−T^−1 e_R(z) is continuous and sends a closed ball of radius C R exp(−μR) into itself for some fixed C and all large R. Brouwer's finite-dimensional fixed-point theorem gives an exact root z in that ball. This proves (3) and Δ=K simultaneously at every outside label, using disjoint finite parameter choices, with
                         d_j(s,R)=d_j^0+O(R exp(−μR)).
The price is not selected until after all these compatible positions and the common joint Gram are established.

## 4. Coupled residual positivity and its necessary exact nullspace

For any cross-foot pair the leading residual is 4R G_ij. At 0–j, G_0j=K. For distinct i,j>0 put G_ij=c_ij−Σ_l ω_l(c_{l,ij}/κ_l+d^0_{l,i}+d^0_{l,j}). The weighted level condition in (4), the radial shift Σω_l β_l=b, and the exact angular identity
 sin(|θ_i−θ_j|/2)/(sin(θ_i/2) sin(θ_j/2))=|U_i−U_j|
give
 G_ij=2K+ξ_ij,
 ξ_ij=2log(1−z)−2Σ_l (ω_l/κ_l) log(1−z^{η_l}),
 z=min(U_i,U_j)/max(U_i,U_j)≤L^−1.
The coefficients of log max(U_i,U_j) cancel because Σω_lη_l/κ_l=1. Choose L large enough that m max|ξ_ij|<K, possible by the explicit bound 2|log(1−L^−1)|+2Σ_l(ω_l/κ_l)|log(1−L^−η_l)|→0. Fix it before choosing R.

For clarity, after the leading 4R G_ij, the cross-foot bounded residual has a limit **additive in the two individual offsets up to a foot-pair constant**, plus o(1) uniformly. For a 0–j pair this follows from (4): quadratic powers in A(s) cancel by Σω²=1, and the mixed term is 2A(s)(A(t)−Σω f_l(t))=2b A(s). All other terms are either only in t, only in s, or constant for the feet. For i,j>0 use the same radial formula with both projected radii shifted by ω_l[A(t)+A(s)]. Again the quadratic in A(t)+A(s) cancels by Σω²=1. The exact root changes d_j−d_j^0 create only O(R² exp(−μR)) error in these expansions and preserve the fixed levels. Within an outside two-label foot, its limiting residual is (s−s′)²−(A(s)−A(s′))²>0 since Σω²=1 and |A′|<1. The central within-foot residual is exactly v(t_i−t_j)².

Extend W by zeros on outside labels. The exact central residual and the root equations (3) imply that for every h∈W the vector Ch is a multiple of the all-ones vector, so W is an exact bilinear null in the total-zero-sum space. On its orthogonal quotient, decompose coefficients into group-constant entries with masses q_i and separate internal zero sums. The 4R leading offgroup form acts only on q, and Σq=0 yields
 Σ_{i≠j}G_ij q_i q_j
 =−2K Σ_{j>0}q_j²+Σ_{i≠j>0}ξ_ij q_i q_j
 ≤−K Σ_{j>0}q_j² .
This controls the whole group-constant subspace because q_0²≤mΣ_{j>0}q_j². On internal coefficients all offgroup limiting terms vanish by additivity and zero sums. The limiting central quadratic is −2v(Σ_i h_i t_i)², whose only internal null is W; the genuine positive within-pair distances give strict negativity on every other internal direction. The mixed group/internal form is uniformly bounded (the leading 4R matrix has zero mixed entries on these subspaces). Thus for large R completing the square against the strictly negative O(R) group block and the strictly negative O(1) internal block proves CND on the entire zero-sum space, with precisely the already imposed W null when the nonempty blocks are as stated. This is a simultaneous finite matrix assertion, not pairwise perturbation without controlling the central rank degeneracy.

Center C at one menu anchor to get a positive semidefinite real Gram. Its finite Hilbert realization contributes exactly the required residual squared distances, and the product of the already admitted hyperbolic plane factors and this Hilbert factor realizes the entire appointed H³ menu in one price. All noncentral feet are distinct and at the same actual target radius R; for m≥2 their base set with the central foot is noncollinear. No multiple long fibres beyond the one arbitrary finite central fibre, dense leaf, full H³, or unchanged arbitrary base-coordinate assertion is made.
