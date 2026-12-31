# R838 — The full genuine prime-power square-cover Alexander register over all p-primary coefficients is exactly the model triangle surface deck module

This strengthens the exact R838 inertia-only theorem
 [prime-power inertia module](poincare-r03-seat3-R838-every-actual-prime-power-square-branched-comparison-has-an-exact-modular-inertia-alexander-register-and-a-universal-sharp-thurston-norm-floor.md).
Keep precisely its actual closed branch comparisons A_d of Y=Q#SP, deck G=(Z/d)^2, d=p^r, real physical colours of I,C independent and K diagonal, each physical branch component primitive under ψ. The primitive pullback ψ_A defines the true connected cyclic cover Ã_d, with time shift t commuting with G. This proof uses the direct actual full G cover of the cyclic cover of Y, not separate intermediate double quotients. It applies to any of the actual unrestricted-minimum e≥2 charts for every prime power d≥2. It does not require a common disk or any claim about rational-link slice geometry.

**Statement.** Fix any integer k≥1 and write R_k=Z/p^k, S_k=R_k[G]=R_k[a,b]/(a^d−1,b^d−1), where a,b are the actual deck generators from the two coordinate-colour branches, chosen signs so the third branch meridian has value ab or its inverse (use its orientation making it ab). Define x=a−1, y=b−1 and genuine cyclic group-ring norms
       N_a=Σ_{i=0}^{d−1}a^i, N_b=Σ_{i=0}^{d−1}b^i, N_ab=Σ_{i=0}^{d−1}(ab)^i.
Put T_k=S_k/(N_a,N_b). The polynomial
       P=a (N_ab−N_b)/(a−1)
is defined by exact first dividing in the ordinary polynomial ring Z[a,b] (the numerator is divisible by a−1), then reducing to T_k. Then the full marked G-module is
               H1(Ã_d;R_k) ≅ T_k/(P).
This is precisely the G-module of H1 of the genuine connected degree-d² branched cover of a sphere with three order-d marked points of those same colours (use inverse orientation at the third point for the product relation). In particular it is FREE over R_k of rank N=(d−1)(d−2). The actual time shift acts by multiplication by a unit on this cyclic S_k-module. Mod p its actual d-th power is the identity, and over R_k its actual d p^{k−1}-th power is the identity. Consequently the actual finite UNBRANCHED cyclic time cover A_{d,n} of A_d of degree n divisible by d p^{k−1} has
              H1(A_{d,n};R_k) ≅ R_k^{1+N}.
The actual integral cyclic module H1(Ã_d;Z) has no p-primary torsion, and its dimension over Q is at least N (possibly larger). In particular no equality of the full integral Λ-module with the sphere model is asserted, nor any claim that t is the identity itself.

## 1. The three actual line complement, lifted graph comparison over R_k

The true cyclic cover of Y is the integer chain of punctured actual Q pieces along the lifted ordinary SP spheres, with H0=H2=Z and all other positive H_i zero. Each of the three actual branch curves has time ±1, so its inverse image in this cyclic cover is exactly one proper line, coherently oriented from one end of that chain to the other. Denote the actual line exterior by X. The same normal-tube excision as in the preceding paper gives H2(Ytilde,X;Z)=Z³ and the chain sphere maps to the diagonal vector (up to orienting each line coherently), with relative other groups zero. Thus
 H1(X;Z)=Z³/Z(1,1,1)=Z², H2(X;Z)=0,
and all other positive homology vanishes. In particular choose two actual oriented meridian loops μ_I,μ_C as a basis of H1(X;Z) and choose their signs so their deck values are a,b and the third actual μ_K maps to ab after orienting that meridian as necessary. This is possible by the actual diagonal colour and the signed sum relation. The genuine time shift fixes all three line labels and their projection orientations, so it acts as identity on H0 and H1(X).

Drill the actual branch lines upstairs, obtaining ordinary connected regular G-cover X' of X (the meridian colours generate the full G). Map a wedge of two circles to X by the two actual based meridians just chosen. This is an integral homology equivalence, hence an R_k homology equivalence, and its induced ordinary G-cover has precisely the two generator colour values a,b. This lifted graph map is likewise an R_k homology equivalence, including its S_k-equivariance, as follows. The finite commutative ring S_k has nilpotent maximal ideal J=(p,x,y): mod p it is F_p[x,y]/(x^d,y^d) since d is a prime power, so a finite power of J lies in pS_k and a further finite power is zero. Its quotient by J is F_p. The mapping cone of the lifted cellular map has free S_k chain modules (ordinary CW lifts, no assumption about the fundamental group of X). Its reduction mod J is the acyclic mapping cone of the base graph map with F_p coefficients. Each successive J^i/J^{i+1} filtration quotient of the cone is its mod-J cone tensored with the k-vector space J^i/J^{i+1} (here the residue field is F_p; freeness of the lifted chain modules is the reason this holds). Every such quotient is acyclic; induction over this finite filtration proves the entire cone acyclic. This works equally for infinite CW structures with ordinary finite-support chains. We thus have an actual S_k-linear identification of H1(X') with the cycle space of this regular cover of the two-circle graph.

## 2. The two coordinate-colour branch fillings and exact cyclic module

In the lifted graph the boundary C1=S_k²→C0=S_k sends its two edge generators to x,y. Let K0=ker[x,y]. The elementary identities
              ann(x)=N_a S_k,   ann(y)=N_b S_k
hold integrally over any R_k: for example in the free coefficient group-ring basis over R_k[b]/(b^d−1), multiplication by a−1 annihilates exactly the vectors whose d coefficients along the a-cycle are all equal. The same identity holds after reducing the other variable by N_b, because the a group-ring coordinate is still freely based over that quotient coefficient ring.

The cycle space K0 is generated by
       u=(-y,x), v=(N_a,0), w=(0,N_b).
Indeed if xA+yB=0, reduction mod x makes B a multiple of N_b in the coefficient b group-ring; write B=x f+N_b g. The relation then gives x(A+y f)=0, so A=−y f+N_a h. This proves the claimed syzygy without dividing by any integer.

Each actual coordinate-colour branch line is meridionally covered with order d in actual X'. Its upstairs genuine meridian disk fills the d-fold actual meridian path, one such loop for every coset of its cyclic inertia subgroup. In the graph the μ_I branch relations kill exactly the whole S_k submodule generated by (N_a,0), and μ_C exactly that generated by (0,N_b); the true graph map takes these edge-orbit transfer paths to the actual lifted meridians. The genuine normal tube relative filling sequence introduces exactly these degree-one relations and no others, as in the inertia-only theorem. First quotient K0 by these two submodules. It is cyclic on u, with annihilator precisely (N_a,N_b). One inclusion follows from x N_a=y N_b=0, as
 N_a u=(−yN_a,0), N_b u=(0,xN_b).
Conversely if f u lies in the span of v,w, then x f∈N_b S_k by its second coordinate. Reduce mod N_b and use the same free a-group-ring annihilator computation above: f lies in (N_a,N_b). Therefore the quotient is exactly T_k u.

## 3. The remaining genuine meridian can differ from the model path without changing the filled module

The real third meridian μ_K is not assumed to be the product of the two meridians in π1(X). Only its actual colour is ab (orient it accordingly). Lift it as a genuine path from the basepoint of X' to its ab-translate. The genuine lifted reference path μ_I μ_C has the same endpoints, and their difference as singular chains is a cycle. Via the actual lifted graph homology isomorphism, identify its cycle class with some z∈K0. The d-fold closed lift of μ_K differs in H1(X') from the d-fold reference path by N_ab z: sum the paths translated by (ab)^i for i=0,...,d−1, which is precisely the actual closed lifted meridian. All of its other marked coset meridians are G-translates of this same path. Consequently after the first two branch fillings their relation is the S_k-span of
              N_ab (1,a) + N_ab f u
for some f∈T_k (the image of z in the cyclic quotient is f u). The vector (1,a) is the genuine graph path for the word ab; not itself a cycle until multiplied by N_ab. No claim of free fundamental group or isotopy of the actual meridian to this word is used.

Let P in the statement be the integral divided polynomial, so xP=a(N_ab−N_b) identically. Also in S_k,
       −yP=N_ab−N_a.
For verification, multiply the first identity by y and use (ab−1)N_ab=(ab)^d−1, yN_b=b^d−1. In the ordinary polynomial ring
 xyP=(ab)^d−1−x N_ab−a(b^d−1)
     =x[(N_a−1)b^d+1−N_ab].
Cancel that polynomial x BEFORE reducing to the group ring, then use b^d=1. This yields the stated identity without cancellation of a zero divisor in S_k. Thus P u=(N_ab−N_a,aN_ab−aN_b), and the class of N_ab(1,a) in T_k u is exactly P u (the missing two vectors are killed by v,w). In T_k itself N_ab=a^{-1} xP by the first identity. Hence the true third-meridian relation is
                P(1+a^{-1}x f) u.
The factor in parentheses is a unit: x belongs to the nilpotent ideal J, so a finite geometric series in −a^{-1}x f is its inverse. This is the reason the prime-power and p-primary coefficient restriction is essential. Therefore the actual relation ideal is exactly the same (P) as for the reference path. The actual three branch tube relative filling sequence now gives H1(Ã_d;R_k)=T_k/(P). This is the full marked G-module, not simply separate restrictions to each distinguished inertia.

To see it is R_k-free of rank N, use the literal classical branched sphere model: take a known sphere with three marked points, ordinary complement a twice-holed disk with π1 free on two meridians, the third given by the inverse of their product. The genuine regular covering with those two independent generator colours extends by the three actual order-d branch disks. It is connected and orientable, with Riemann–Hurwitz
 χ=2d²−3d(d−1)=d(3−d).
Its genuine H1 over R_k is free of rank 2−χ=(d−1)(d−2). The preceding graph computations with the actual reference third meridian (f=0) identify that same H1 as T_k/(P). This proves the asserted module isomorphism, with no topological recognition of Ã_d as a product or of its actual branch cover as a sphere fibre.

## 4. Actual time action and the finite time tower

The true time shift t commutes with G and acts on H1(Ã_d;R_k) by an S_k-linear automorphism. Since this is a cyclic quotient of the commutative ring S_k, the automorphism is multiplication by a unit of that quotient. Reduce mod p. On the ordinary lifted cellular complex of X' the chain map t−1 acts trivially on the homology of its augmentation quotient (the actual line exterior X, where time fixes all three meridian labels and orientations by §1). It thus acts nilpotently on H1(X';F_p) by the finite augmentation filtration, exactly as in §4 of the inertia-only theorem (now use powers of the two-generator nilpotent ideal). It acts nilpotently also on the actual branch-filled quotient. For d≥3 the cyclic quotient is nonzero with residue F_p, so the unit by which t multiplies has augmentation 1, and t−1 is represented by an element of the ideal (x,y) in F_p[x,y]/(x^d,y^d). By the Frobenius d-th power identity in characteristic p with d=p^r, any element of that ideal has d-th power zero. Thus t^d=1 on H1(Ã_d;F_p). At d=2 the module is zero and the assertion is automatic.

For general k, reduction of H1(Ã_d;R_k) to H1(Ã_d;F_p) is precisely reduction of the free R_k module: this follows from UCT with H0(Ã_d;R_k)=R_k, or directly the coefficient exact homology sequence. Therefore t^d is congruent to the identity mod p as an automorphism of that free module, so equals I+pB for some endomorphism B. Iterated p-th powers of I+pB give congruence to identity mod p^{j+1} at the j-th iteration by the ordinary binomial expansion; this uses only the single matrix B and works also for p=2. Hence t^{d p^{k−1}}=1 over R_k.

The genuine finite time covering A_{d,n} is the quotient Ã_d by t^n (ordinary unbranched, not a further branch filling). Its cellular chain sequence is the ordinary exact cyclic quotient sequence (t^n−1 on the free integral cyclic chain modules). The corresponding homology exact sequence over R_k is
 0→coker(t^n−1:H1(Ã_d;R_k)→H1(Ã_d;R_k))→H1(A_{d,n};R_k)
      →ker(t^n−1:H0(Ã_d;R_k)→H0(Ã_d;R_k))→0.
The last module is R_k and the sequence splits as R_k-modules because it is free. If n is divisible by the proved time exponent, the first term is the entire free rank-N module. This gives the exact stated time-cover free rank 1+N. In particular this also gives exact mod-p ordinary Betti numbers for these actual marked time covers. No uniform integral free homology beyond this coefficient assertion is inferred.

## 5. Integral cyclic p-primary torsion vanishes; rational dimension lower only

Let L=H1(Ã_d;Z). It is a finitely generated Z[t,t^{-1}]-module from the actual compact CW cyclic chain complex (the Laurent ring is Noetherian). Ordinary UCT and H0=Z give L/p^k L≅H1(Ã_d;R_k) free over R_k of rank N for every k. Let D be the p-primary torsion subgroup of L. It is a Laurent submodule; its ascending union of submodules killed by p^j stabilizes by Noetherianity, so some p^m kills all D. If v∈D, for any k>m its image in the free R_k quotient is killed by p^m, and therefore belongs to p^{k−m}(L/p^k L). Thus v∈p^{k−m}L (the extra p^k L terms are included). Write v=p^{k−m}w. Since p^m v=0, w is itself p-primary torsion, hence killed by p^m. Choose k≥2m; then v=0. This proves D=0. It does not rule out prime-to-p torsion nor p-divisible non-torsion parts.

Lift an F_p basis of L/pL to N real integral elements of L. They are linearly independent over Q after rationalizing: any rational dependence clears denominators to an integral combination which is torsion, and divide the coefficient vector by its gcd to obtain a primitive integral combination still torsion. All torsion of L has order prime to p, so any such torsion element lies in pL. Reduction gives a nontrivial relation among the chosen basis elements (a primitive coefficient vector has at least one coefficient not divisible by p), contradiction. Thus dim_Q(L⊗Q)≥N, but equality is not claimed because there may be p-invertible summands invisible in every R_k. The norm floor from the preceding theorem remains valid; this exact richer module is a geometric-topological calibration of the genuine full branch tower, not a forcing of a common dual disk.

No general PC recognition.
