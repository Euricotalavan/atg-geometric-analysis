# Nonperturbative finite H³ offset menus in one H²×Hilbert source

Work in curvature −1 H³ in Fermi coordinates (x,t) around a complete geodesic H², and use the admitted already-priced H²×Hilbert construction over one fixed field. For two feet x,y at base distance r the actual hyperboloid formula is
 cosh D((x,t),(y,s))=cosh t cosh s cosh r−sinh t sinh s .
The following are finite full-wire results in the fixed curvature normalization, not extrapolations of one independently perturbed wire and not assertions about additional complete leaves.

## 1. Arbitrary symmetric magnitudes at widely separated feet, fixed projection

Prescribe any finite N≥2 and any positive magnitudes a_1,…,a_N, with no relation among them. Choose distinct unit directions at one base origin, whose minimal angular separation is θ_0>0; let x_i be their points at common base radius R. Include both actual t=±a_i over every x_i. Define M=max a_i, A_i=log cosh a_i, A_min=min A_i>0, and a_min=min a_i. For each base pair let D_s,D_c be same- and opposite-sign H³ distances (s and c refer only to signs). Use the residual even squared and odd Gram entries
 E_ij=(D_s²+D_c²)/2−r_ij²−a_i²−a_j²,
 Q_ij=(D_c²−D_s²)/4 .
At i=j, E_ii=0 and Q_ii=a_i². If E is CND and Q PD, the actual feature sum (even map with squared distances E, odd feature χ_i with Gram Q and signs ±) gives all desired H³ distances over the unchanged base x_i.

Here are explicit sufficient finite bounds. Put
 U=−2 log((2/3)sin(θ_0/2)),  r_*=2R−U,
 K=3 exp(2M)(sinh² M+cosh² M/2),
 F_0=K(8M+2)exp(−2M−1),
 C_E=4MU+6M²+F_0,
 C_Q=3 exp(2M)sinh² M .
Take R≥1, r_*≥2M+1, and impose the strict inequalities
 8R A_min > N C_E ,
 (N−1) C_Q (2+2M)exp(−r_*/2) < a_min² .
All constraints become true for a finite R and stay true for larger R. The first N C_E inequality uses the full pair entry bound, not independent per-wire parameters.

Indeed hyperbolic cosine law gives r_ij=2 arsinh(sinh R sin(θ_ij/2)), so 2R−U≤r_ij≤2R from sinh R≥exp(R)/3 at R≥1 and arsinh z≥log(2z). In the following write r=r_ij, B_ij=cosh a_i cosh a_j, V_ij=sinh a_i sinh a_j, and D0=r+log B_ij. Exactly
 cosh D_{s,c}−cosh D0 = (B_ij−B_ij^−1)exp(−r)/2 ∓ V_ij .
Since both D_{s,c}≥r−2M by the true path from one target to its foot and then to the other foot/target, the mean-value theorem has denominator sinh(min(D_{s,c},D0))≥exp(r−2M)/3 under the stated r bound. Thus |D_{s,c}−D0|≤K exp(−r). Also D_{s,c}+D0≤2r+4M by the true route upper and log cosh a≤a. Hence their squared error from D0² is ≤K(2r+4M)exp(−r)≤F_0; the last function is decreasing for r≥2M+1. Expanding the even entries shows |E_ij−4R(A_i+A_j)|≤C_E for i≠j. The leading zero-diagonal matrix has quadratic form −8R Σ A_i c_i² on Σ c_i=0, and the bounded remainder has norm ≤N C_E. Therefore E is strictly CND.

Similarly Q_ij≥0 and Q_ij≤C_Q(r+2M)exp(−r) for i≠j: the cosh arguments differ by the actual 2V_ij, divide by the same derivative lower, and multiply by (D_c+D_s)/4≤(2r+4M)/4. Now (r+2M)exp(−r)≤(2+2M)exp(−r/2), so Q is strictly diagonally dominant with positive diagonal by the second inequality. This proves positive definiteness and an exact joint Hilbert correction. N=1 is simply a true vertical two-point line. There is no small-offset or small-asymmetry hypothesis and no exact Fourier transform needed.

## 2. Large offsets at any fixed base roster: strict ratio criterion (fixed projection)

Alternatively fix any distinct actual x_1,…,x_N in H², any positive α_1,…,α_N and take a_i=L α_i with L→∞. For each fixed pair i≠j the actual expression above implies
 D_{s,c}= L(α_i+α_j) + log((cosh r_ij∓1)/2) + O(exp(−2L min α)).
This remainder is uniform over the fixed finite roster: expand cosh a_i cosh a_j as exp(a_i+a_j)/4 times (1+exp(−2a_i))(1+exp(−2a_j)), use tanh a_i=1+O(exp(−2a_i)), keep the strictly positive finite minimum of cosh r_ij−1, and use arcosh u=log(2u)+O(u^−2) for large u. Squaring gives
 E_ij=2L² α_iα_j+O(L),    Q_ij=O(L) for i≠j,
 E_ii=0,               Q_ii=L² α_i² .
The odd matrix is strictly PD for large L. For a zero-sum vector c let z_i=α_i c_i and w_i=α_i^−1. Its leading even quadratic is 2L²[(⟨1,z⟩)²−||z||²] on w⊥. The exact squared norm of the projection of 1 onto w⊥ is
 ||π_{w⊥}1||²=N−(Σ_i α_i^−1)²/(Σ_i α_i^−2).
It follows that if
 (Σ_i α_i^−1)² > (N−1) Σ_i α_i^−2,
then the even quadratic is negative with a strict uniform O(L²) leading margin on the unit zero-sum sphere (||z||≥min α ||c||), and the finite O(L) remainder cannot destroy CND. The same inherited product pricing gives all 2N labels. For example one α can be arbitrarily larger than the other equal α values.

If the displayed inequality is strictly reversed, choose z to be the nonzero projection π_{w⊥}1, rescaled if desired, giving a strictly positive leading even quadratic. Thus the fixed-base Hilbert residual cannot exist for sufficiently large L. To see that the even condition is necessary for **any** such fixed-base Hilbert correction, give the two signed labels over each x_i identical coefficients c_i/2 in the residual quadratic form; the same/opposite squared entries average to E_ij+a_i²+a_j², and the separate one-index terms drop out on zero sum. This reverse excludes only the specified fixed-base Hilbert representation, not arbitrary spectral prices. Equality is not determined by the leading term.

## 3. Arbitrary genuinely nonsymmetric finite pairs by explicit changed base projection

Prescribe arbitrary real offsets t_{i1}≠t_{i2} for each foot i (one-label blocks are also allowed). Their magnitudes and signs need not have any symmetry. As in §1 put the actual H³ base feet x_i on distinct rays at common R. For each i put A(t)=log cosh t and
 s_i²=(t_{i1}−t_{i2})²−(A(t_{i1})−A(t_{i2}))²>0,
 ℓ_i=1+s_i²/16 .
The strict sign follows from |A′|=|tanh|<1 on the fixed finite interval. For a singleton use ℓ_i=1. In the **model H² base** project each actual (x_i,t) onto the same ray i but at the *changed* radius
 R+A(t)−ℓ_i/R .
These projected radii are positive for all sufficiently large R; this is not the unchanged-base recipe of §§1–2.

Write k_ij=sin²(θ_ij/2)>0 and c_ij=log k_ij. For any u,v=R+O(1) on rays i,j with i≠j, the hyperbolic cosine law reads cosh r′=k_ij cosh(u+v)+(1−k_ij)cosh(u−v), so
 r′=u+v+c_ij+O(exp(−2R)).
For fixed prescribed roster this error is uniform: after extracting (k_ij/2)exp(u+v), both the second term and negative exponential are relative O(exp(−2R)); arcosh versus log(2·) adds O(exp(−4R)). Thus the projected length is 2R+c_ij+A(t)+A(s)−(ℓ_i+ℓ_j)/R+O(exp(−2R)). The true H³ distance is 2R+c_ij+A(t)+A(s)+O(exp(−2R)) by the same estimate for the original feet and the exact Fermi cosine (the sinh t sinh s term is fixed, while cosh r grows like exp(2R)). Hence the residual squared lengths C=D²−r′² converge for distinct-foot pairs to 4(ℓ_i+ℓ_j), because D−r′=(ℓ_i+ℓ_j)/R+O(exp(−2R)) and D+r′=4R+O(1). Within each actual foot the true H³ distance is |t_{i1}−t_{i2}|, while the projected distance is exactly |A(t_{i1})−A(t_{i2})|; their squared residual is exactly s_i² for every R.

This limiting whole squared residual is one explicit real Hilbert table. Use mutually orthogonal unit vectors e_i,f_i for each block and assign v_{i1,2}=2e_i±(s_i/2)f_i, or 2e_i for a singleton. Both norms² in the pair equal 4ℓ_i, and the within-pair distance is s_i. The feature vectors in the whole menu are linearly independent: each pair's sum/difference separate e_i/f_i, with s_i>0; singleton occupies its independent e_i. Thus the limiting squared distances are strictly CND on zero-sum coefficients. Finite entrywise convergence implies the exact finite-R residual is strictly CND for every sufficiently large R. The resulting one real Hilbert correction, with the above changed H² projection, fits the **actual full H³ pair table** of all nonsymmetric signed offsets over all the original feet. The physical metric is not rescaled, and there is no perturbative restriction on the prescribed offsets.

For clarity three distinct offsets at one actual foot are not accommodated by this particular changed projection: in the target they lie on a single true normal geodesic, so a product model would have to send their projected positions affinely in t; their radii here involve the strictly convex function log cosh t plus a common constant. This limitation concerns the displayed radial map, not arbitrary finite placements or full spectral geometric realizability. None of §§1–3 constructs a third complete H² leaf.
