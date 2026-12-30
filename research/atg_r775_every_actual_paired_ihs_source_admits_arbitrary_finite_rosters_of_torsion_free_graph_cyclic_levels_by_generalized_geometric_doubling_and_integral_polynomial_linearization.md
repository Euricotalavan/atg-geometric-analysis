# Every actual paired IHS source admits arbitrary finite rosters of torsion-free graph cyclic levels by generalized geometric doubling and integral polynomial linearization

Supply an actual oriented integral homology sphere Q with an actual paired zero-Hopf surgery model (both real colored sublinks individually physical split sums of zero-framed Hopf pairs). Use the actual arbitrary-IHS normalization and genuine paired-to-surface reflection dictionary
 poincare-r03-seat3-R773-every-integral-homology-sphere-has-an-actual-two-unknot-standard-stabilized-disk-model-via-paired-zero-hopf-surgery.md @09:07:05.043969Z19954B
and the genuine crossing-switch and even-framing physical repair lemma, §§1–3 of
 poincare-r03-seat3-R775-every-actual-paired-zero-hopf-ihs-presentation-admits-a-same-source-paired-torsion-free-and-determinant-three-signed-disk-normalization-by-geometric-repair.md @10:05:24.969431Z20867B .
The latter lemma preserves the effective blue form under actual red stabilizations/blue-over-red framed slides and permits physical repair to any chosen zero-Hopf pairing. No claim that an algebraically hyperbolic surgery matrix automatically represents a physical Hopf link is used.

**Theorem.** For ANY finitely prescribed set of positive integers S, there exists a finite sequence of actual paired stabilizations, framed Kirby slides and genuine physical repair preserving the original oriented Q, whose final actual two-color link presentation has
                         H1(Y_d;Z)=Z
for EVERY d in S, where Y_d is its genuine d-level graph cyclic covering of the ordinary double branched manifold Y (as defined by the actual two-color graph tower). One may include d=1 and d=3 automatically, giving actual graph torsion A=0 and regular graph completion W=Y_3 with H1(W)=Z. Hence the actual signed disk-bearing central connector merger again gives a determinant-three simple-threefold knot presentation of that same Q, with regular IHS and prescribed signed L=±2. The finite rosters can be arbitrarily large, with arbitrary 3-primary powers; no hypothesis of simple connectivity or zero Rokhlin invariant is used. No one fixed paired presentation is shown to work for ALL d. Old cut marks/knots, graph fibering, hyperbolicity, decreasing paired complexity and source sphere recognition are NOT asserted.

The key new arithmetic is that the paired geometric repair can realize a general symmetric integral polynomial pencil by linearization and source-preserving slides. A specially chosen generalized doubling parameter m, then a polynomial selecting all the prescribed roots of unity, eliminates torsion on the entire finite roster without promising any bounded terminating recognition of Q.

## 1. Actual forms and graph tower

Write H=[[0,1],[1,0]], R=H_a, B=H_g for the original physical red and blue blocks, with actual cross L. The actual effective blue form G=B−L^T R^{-1}L is even integral unimodular (the surgery form is even and unimodular), of order n=2g. Use
                          P(x)=B+x(G−B).
The actual graph Laurent module (infinite line cover with graph deck generator t) after eliminating the unimodular red block is coker P(2+t+t^{-1}). This is the real marked homology transfer
 poincare-r03-the-actual-infinite-cyclic-two-color-graph-cover-has-a-symmetric-alexander-pencil-and-forbids-small-positive-fiber-genus-in-paired-models.md @09:18:44.540641Z9524B .
At any finite d the actual graph tower Mayer–Vietoris theorem
 poincare-r03-seat3-R773-the-actual-two-color-splitting-surface-model-has-an-exact-cyclic-regular-tower-and-integral-sign-homology-register.md @08:50:49.800784Z12732B
gives H1(Y_d;Z)=Z⊕coker P(2+t+t^{-1}) over the finite cyclic coefficient ring Z[t,t^{-1}]/(t^d−1), interpreted as an abelian group. For clarity: the edge-to-bank map of the real cycle of central banks has blocks R,B and (1+t)L,(1+t^{-1})L^T. Eliminating the R block over that ring gives exactly the above pencil since (1+t)(1+t^{-1})=x. The extra graph free summand Z is literal and splits as an abelian group. We use this actual finite cyclic register, not just rational zeros of a Laurent determinant. If n=0, the reduced module is already zero on every graph level, and the theorem's homological statement is immediate. In that degenerate case one may add one genuine split Hopf pair of each color before the connector if required. Henceforth n>0.

## 2. Generalized geometric doubling at m=1+3^s

Let s≥1 be any integer, m=1+3^s (even). We first show that by a genuine same-source paired modification we can obtain an actual pencil P_new with P_new(m) integral even unimodular of signature zero, hence integral hyperbolic. This is the m-version of the reviewed m=4 construction.

Take D=H_g of order n. There is an integral unimodular U such that D_1=U^T D U satisfies
                          D_1≡−G^{-1} mod 3^s.
Here is a proof with the necessary lifting details. det G=(-1)^g by the even unimodular determinant sign argument in the canonical m=4 theorem (reduce in an integral symplectic lift of the alternating mod-two form, determinant calculation mod4). Since n is even, D and B_c=−G^{-1} have exactly the same determinant. They are congruent modulo 3 by odd-characteristic symmetric diagonalization and the two-dimensional relation diag(1,1)∼diag(−1,−1) over F_3. Suppose a congruence matrix U_j satisfies U_j^T D U_j=B_c+3^j E modulo 3^{j+1}, with E symmetric mod3. Multiply U_j on the right by I+3^j X, where X=−(1/2) B_c^{-1} E modulo 3. Expansion gives the error E+X^T B_c+B_c X=0 modulo3. The new congruence is correct modulo 3^{j+1}. Induct to modulus 3^s. The resulting invertible matrix over Z/3^s has determinant δ with δ²=1 since det D=det B_c unit. Only δ=±1 occurs over this odd prime-power ring: (δ−1)(δ+1) vanishes and the two factors have no common 3-divisor. This matrix lifts to GL_n(Z). Indeed over the local principal ring Z/3^s every unimodular column contains a unit entry; elementary row additions and determinant-one signed swaps successively reduce an invertible matrix to a diagonal unit matrix. If determinant one, diagonal pairs diag(u,u^{-1}) reduce by elementary matrices, using for example the identity E12(u)E21(−u^{-1})E12(u)=[[0,u],[-u^{-1},0]] and the elementary signed swap. Thus SL_n over the ring is generated by elementary matrices. Lift each elementary addition integrally; determinant −1 is handled by one sign change. This is applicable since n≥2. We have the claimed actual integral U.

Define the integral symmetric matrix
                 Z=(m D_1−(m−2)G^{-1})/[2(m−1)] .
The numerator is even since m is even. It is divisible by m−1=3^s since m≡1 and m−2≡−1 there and D_1+G^{-1}≡0. Coprimality with 2 proves integrality. Set
                 P_0=[[I,−Z],[0,I]],   H_*=[[0,I],[I,0]],
                 G_*=P_0^T diag(G,D_1) P_0.
Then the direct congruence
    P_0^{-T}(mG_*−(m−1)H_*)P_0^{-1}
      = [[mG,−(m−1)I], [−(m−1)I,m D_1−2(m−1)Z]]
      = [[mG,−(m−1)I], [−(m−1)I,(m−2)G^{-1}]]
has integral inverse
        [[−(m−2)G^{-1},−(m−1)I], [−(m−1)I,−mG]]
because (m−1)^2−m(m−2)=1 and the off-diagonal products cancel. This symmetric matrix is even: G is even, and G^{-1} is even since for any integral column v, put w=G^{-1}v integral to obtain v^T G^{-1}v=w^T Gw even. Its real Schur complement under mG is −G^{-1}/m, whose signature cancels that of mG. Thus its signature is zero. Both statements are invariant under the integral congruence.

The actual geometric realization is exactly the canonical physical m=4 repair, now with these integral slides. Add g split blue zero-Hopf pairs in known disjoint balls, obtain effective G⊕D, realize U on the new blue components, then the shear P_0 by true blue-over-blue slides. The effective form is exactly G_*. The blue framing matrix stays even though physical blue pairing can be lost temporarily. Apply the reviewed actual red repair to the physical blue pairing H_*, keeping G_* fixed. This gives a genuine paired model of the same oriented Q with B_new=H_*, effective G_new=G_*, and actual P_new(m)=mG_*−(m−1)H_* as above. Signature zero and even integral unimodularity make it congruent to the matching integral hyperbolic sum. For this last elementary lattice classification one can use the pre-Poincaré primary J. Milnor, On simply connected 4-manifolds (1958), §1 Theorems 1 and 2, printed pp.123–124, author scan at https://webhomes.maths.ed.ac.uk/~v1ranick/papers/milnor4.pdf#page=2 and #page=3. Its statement is the purely algebraic classification of indefinite integral unimodular forms by rank, index and parity; in the even index-zero case its proof explicitly gives the hyperbolic U-sum up to sign, and U is equivalent to its negative. No theorem about unknown 3- or 4-manifold recognition is used. The particular form here has positive order and zero signature, hence is indefinite (the rank-zero case was separate).

We may therefore start the remaining construction with an actual paired pencil P(x)=B+x(G−B) for which B is physical hyperbolic, G is genuine effective blue, and P(m) is known integral hyperbolic, all with exact integral marked coordinates. No new assertion about P(4) has yet been made at this intermediate stage.

## 3. General integral symmetric polynomial linearization by actual paired repair

Let f(x) be any integral polynomial with f(1)=1 and f(0) either 0 or m. We claim a genuine same-source paired modification realizes the new actual graph module with the symmetric polynomial substitution P(f(x)), up to integral invertible blocks and change of basis.

Write P(f(x))=A_0+A_1 x+...+A_e x^e, with integral symmetric A_j of the same order l (now the order of the genuine post-doubling blue form). Each A_j has even diagonal, because B and G−B are even. For j≥1 choose an integral l×l matrix T_j with T_j+T_j^T=A_j (take half the even diagonal and one copy of each strict-upper entry). Introduce columns v,z_1,...,z_e,w_1,...,w_e, each of size l, with z_0=v. Form the following quadratic expression over Z[x]:
   v^T A_0 v + sum_{j=1}^e 2v^T T_j z_j
                 + sum_{j=1}^e 2w_j^T(z_j−x z_{j−1}).
This is represented by a symmetric integral matrix S(x) LINEAR in x, with even diagonal. Its polynomial congruence to P(f(x)) plus split hyperbolic blocks is explicit. Substitute z_j=x z_{j−1}+u_j, in increasing order of j. This is a triangular integral change of variables over Z[x] with determinant 1 and polynomial inverse. Thus z_j=x^j v+sum_{h=1}^j x^{j−h}u_h. The first two terms become
   v^T P(f(x))v + sum_{h=1}^e 2v^T B_h(x)u_h,
where B_h(x)=sum_{j≥h} x^{j−h}T_j. Now substitute w'_h=w_h+B_h(x)^T v, another triangular unimodular integral change. The whole form becomes exactly
   v^T P(f(x))v + sum_{h=1}^e 2(w'_h)^T u_h .
Hence S(x) is integrally congruent over the polynomial ring to the original substituted symmetric matrix and e·l copies of H, with no denominators, no specialization exceptions. This also covers e=0 with no auxiliaries.

Specialize at x=0: S(0) is congruent to P(f(0)) plus the stated split H blocks, hence is integral hyperbolic (P(0)=B, P(m) known hyperbolic). Choose integral unimodular V with V^T S(0)V=H_{l/2+e·l} in the physical Hopf ordering. At x=1, S(1) is congruent to P(1)=G plus those same H blocks, since f(1)=1. Therefore the desired actual effective form V^T S(1)V is integrally congruent to G plus e·l hyperbolic pairs. Realize it by adding these genuine split BLUE Hopf pairs to the actual diagram, performing a genuine blue basis change by integral slides, then applying the canonical red crossing/framing repair so that the new physical blue block is exactly H_{l/2+e·l}. All actual surgery sources remain the original oriented Q. In particular the effective form remains V^T S(1)V after the last repair. The actual new physical pencil is therefore
   B_out+x(G_out−B_out)
      =V^T[S(0)+x(S(1)−S(0))]V
      =V^T S(x)V ,
with the exact congruence already proved. Invertible H blocks contribute zero cokernel in the genuine graph MV module; the polynomial change of basis remains unimodular after setting x=2+t+t^{-1} and after ANY specialization t^d=1. Thus this realizes precisely the claimed substituted graph module, including the full integral finite-level cokernel, not merely its determinant polynomial. The use of integral hyperbolicity at x=0 is only to choose the desired physical ordering; actual geometric repair, not a matrix equivalence alone, provides the link model.

## 4. A concrete integral polynomial for any finite cyclic roster

Let k≥1 be at least the largest exponent of 3 dividing any prescribed order d in S (also include 1,3). Let N≥1 be a common multiple of all prime-to-three parts of the prescribed d, with gcd(N,3)=1; their least common multiple suffices.

Define recursively the integral polynomials C_0(u)=2, C_1(u)=u, C_{j+1}(u)=u C_j(u)−C_{j−1}(u). For any nonzero scalar t they satisfy C_j(t+t^{-1})=t^j+t^{-j} by the displayed recurrence. In particular C_j(2)=2 and C_j(−2)=2(−1)^j, and for each j≥1 they are monic of degree j (the recurrence shows the highest coefficient of the first term is 1 and the second has smaller degree). Put
   R_k(x)=product_{j=1}^k ( C_{3^{j−1}}(x−2)+1 ).
Then R_k has integral coefficients, and R_k(0)=(−1)^k because all 3^{j−1} are odd; R_k(4)=3^k. Also R_k(1)=0 (the first factor is x−1). If t has exact order 3^j for 1≤j≤k and x=2+t+t^{-1}, then the j-th factor vanishes: t^{3^{j−1}} and its inverse are the two nontrivial cube roots, whose sum is −1. This uses the explicit recurrence, not an assumption about cyclotomic factorization.

Write a=−1/R_k(0)=(-1)^{k+1} ∈{±1}. Choose d_0=1 if a=1 and d_0=3 if a=−1, so d_0≡a mod4 and d_0>0. In §2 use s=k if d_0=1 and s=k+1 if d_0=3, i.e. m=1+3^k d_0=1+3^s. This was exactly the odd-prime-power modulus for which the geometric generalized doubling was proved. Define the integral polynomial
       f(x)=1+R_k(x)[a+(d_0−a)x/4] .
The bracket is integral because d_0−a is 0 or 4. Direct evaluations give f(0)=0, f(1)=1, f(4)=1+3^k d_0=m. Moreover f(2+t+t^{-1})=1 for every nontrivial 3-power root of unity of order at most 3^k.

Now set
       f_N(x)=2+C_N(x−2),      φ(x)=f(f_N(x)).
The latter is an integral polynomial. The equality f_N(2+t+t^{-1})=2+t^N+t^{-N} follows from the recursion. At x=0, f_N(0)=0 or4 according as N odd or even; thus φ(0)=0 or m precisely as required by §3. Since 3∤N, a primitive cube root t with x=1 is taken to another primitive cube root (possibly inverse), so f_N(1)=1 and φ(1)=1. Also f_N(4)=4 and φ(4)=m. Hence φ satisfies the exact genuine source-preserving linearization hypotheses of §3.

For each d in the prescribed roster and each complex root t of t^d−1, the order of t^N divides 3^k by the choice of N (its prime-to-three part divides N). If t^N=1, then φ(2+t+t^{-1})=f(4)=m. Otherwise f evaluates at a nontrivial 3-power root of the allowed order, so φ(2+t+t^{-1})=1. Therefore the substituted actual matrix P(φ(2+t+t^{-1})) on every such root is EXACTLY either P(m) or P(1)=G, both integral unimodular. In particular no issue of a nonprimitive root or additional prime-to-three component remains.

Apply the genuine geometric realization of §3 to φ. Over the finite cyclic integral coefficient ring Z[t,t^{-1}]/(t^d−1) the actual reduced presentation matrix may be regarded as an integral square matrix on the free abelian group of rank d times the matrix order. After tensoring with C the cyclic translation diagonalizes as the d distinct roots of unity (the actual group-ring regular representation). Its ordinary integer determinant is thus exactly the product of the determinants of the matrices just evaluated at those roots. Each factor is ±1, and the auxiliary H blocks and unimodular polynomial congruences likewise have unit determinant on this abelian lattice. Hence the entire actual integer square matrix is unimodular, not merely invertible over Q. Its cokernel is zero. By the genuine graph tower register §1 this proves H1(Y_d;Z)=Z independently for every d in the finite roster. The same actual final paired presentation works for all of them simultaneously.

Because k≥1 and N prime to-three, the orders 1 and 3 always satisfy this proof, giving A=0 in the actual final graph model. The independently reviewed real central connector band theorem @09:39:22.269490Z12665B and its signed-linking derivative @09:41:59.531806Z8288B now apply to that actual final physical two-unknot standard surface model: they give a same-oriented-Q simple-threefold knot merger with genuine ramification disk, either signed L=±2, and det K=3|A|=3 with actual regular IHS. This final merger is a separate real local construction; we do NOT claim it retains any of the link model's auxiliary graph towers.

## 5. Related exact polynomial and scope

For the first generalized doubling alone, the same block algebra gives a new normalized determinant polynomial
       F_new(x)=det(I−x(m−x)C),    C=(I+G D_1)/(m−1) integral.
One obtains it by congruence under P_0 of (1−x)H_*+xG_*, whose upper-left block is xG and off-diagonal block (1−x)I. Multiplying the first column block by G^{-1} then adding the second column block to it gives an identity block xI+(1−x)I. Eliminate it integrally; the residual after multiplication by G is x(m−x)C−I, interchangeable with I−x(m−x)C by a sign. Since l=n even, the normalized determinant has the indicated sign. This is also an integral polynomial-module equivalence. For m=4 it is visibly a Laurent matrix in t², and its m-level even-unimodular signature zero condition is independent of the sign of G. We did not need this alternative expression in the finite-roster proof.

If an actual G has signature zero (or is empty), the primary integral classification used in §2 gives G itself congruent to H_g. A simpler genuine blue basis change and physical repair to B=H_g then makes effective G=B and the entire actual pencil constant unimodular. This conditional case has zero infinite cyclic Alexander module and H1(Y_d)=Z at every level of a SINGLE presentation, without implying fibering or arbitrary source recognition. The theorem above does not assume that signature-zero case; it works for arbitrary actual paired IHS models of either Rokhlin parity by suitably enlarging the model for a finite prescribed roster.

The only geometric realization principles used are actual disjoint split Hopf additions, genuine integral Kirby slides, the independently reviewed physical crossing/framing repair, and the prior actual paired-to-surface and graph homology transfer. No determinant condition alone is used to assert equivalence of surgery sources. The size of the polynomial and number of actual new pairs are finite but depend on the requested roster; no compactness or convergence to a single tame link model is inferred. Independent hostile WHOLE requested, especially the prime-power congruence/lifting of U, true generalized m-block inverse and zero signature, the explicit polynomial unimodular linearization at x=0 and x=1 with real repair, and the 3-primary interpolation and INTEGRAL specialization determinant.