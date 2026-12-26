# Every actual full wreath closure has an explicit all-divisor-prime first homology lower bound

**R578 — an actual fixed-circle bound which decides every defining-prime tower in degrees at least three.** Supply an actual normalized simple irregular threefold knot covering of the independently known sphere by an oriented integral homology sphere \(Q\), with genuine disk-bounding ramification \(B\), pseudobranch \(J\), actual original regular closure \(N\), and its actual three oriented inertia circles \(F_1,F_2,F_3\). Use the genuine full wreath closures \(Y_m\), \(m\ge2\), of [the actual cyclic-degree construction](poincare-r03-every-actual-cyclic-ramified-branch-of-a-normalized-threefold-cover-has-an-exact-regular-wreath-closure.md). Let
\[
 h=\gcd(m,2),\qquad k=\operatorname{lk}_N(F_i,F_j)=\operatorname{lk}_Q(B,J)/2
                  \quad(i\ne j),\qquad g=\gcd(m,2k)>0 .
\]
Here the common integer \(k\) and integral nullhomology of all three cores are the genuine marks of [the original integral inertia register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md); by convention \(g=m\) if \(k=0\). Then for **every prime divisor \(p\) of \(m\)** the actual ordinary closed \(Y_m\) satisfies
\[
                 \boxed{\quad b_1(Y_m;\mathbb F_p)
                              \ \ge\ \frac{m g}{h}-1
                              \ \ge\ m-1 .\quad}                 \tag{1}
\]
There is no restriction from the old determinant or the integer linking, and no geometry assumption. In particular for every \(m\ge3\) and **each** prime \(p\mid m\), the actual ordinary \(\pi_1(Y_m)\) has infinite pro-\(p\) completion, and the actual manifold has nested ordinary connected regular covers of unbounded \(p\)-power degree. This includes \(p=2\) in degrees \(m>2\) of two-adic valuation one with odd \(k\), not decided by the separate [exact degree-two completion theorem](poincare-r03-the-actual-degree-two-wreath-closure-has-an-exact-linking-parity-pro-two-register.md). The infinite-completion proofs in the odd-prime and degree-four notes remain independent proofs in their stated scopes. We do not infer the dimension of the full homology from its coinvariants, or a finite-group classification of arbitrary normalized sources.

## 1. The exact three physical fixed-circle counts

In the genuine full wreath construction \(Y_m\to N\) has actual pure translation group
\[
 V_m=\begin{cases}
 C_m^3,&m\ \text{odd},\\
 \{(x,y,z)\in C_m^3:x+y+z=0\bmod2\},&m\ \text{even},
 \end{cases}
 \qquad |V_m|=m^3/h .
\]
This is the actual real regular branch obtained by passing from the original order-\(2m\) meridian rotation to the ordinary regular closure of local order two. Its genuine three pointwise inertia subgroups in \(V_m\), over the actual \(F_i\), have positive generators
\[
                  v_1=(1,1,0),\quad v_2=(1,0,1),\quad
                  v_3=(0,1,1)
\]
up to reordering by the actual sheet labels. Each has order exactly \(m\). These are genuine local meridian images in the actual normal disk chart and generate \(V_m\) by the actual determinant-two calculation in the wreath theorem. Even at mixed or even degrees the **subgroups** \(\langle v_i\rangle\) have pairwise trivial intersection: for two distinct missing coordinates, equality of scalar multiples forces each scalar to be zero modulo \(m\) by comparison in the two coordinates where one of the vectors vanishes. We need no assertion of their linear independence as modules at even \(m\).

In the actual integer three-core exterior of \(N\), the original meridian lattice injects into first homology, with quotient \(H_1(N;\mathbb Z)\), by the real pair sequence and excision. Here \(H_2(N;\mathbb Z)=0\) because \(N\) is an actual oriented rational homology sphere. The true zero-self-linking longitude \(\lambda_i\) of \(F_i\) maps to zero in the old \(H_1(N;\mathbb Z)\) because that core is integrally nullhomologous. Each of its genuine meridional coefficients is the corresponding integer linking, computed by actual spanning-chain intersections; thus it is zero in its own coordinate and \(k\) in each other one. It follows under the actual abelian translation monodromy that the true peripheral image has the precise subgroup
\[
 \langle v_i,k(v_j+v_l)\rangle
       =\langle v_i,2k e_i^{\rm miss}\rangle
\]
where \(e_i^{\rm miss}\) is the single missing original standard coordinate of \(v_i\). The notation in the last subgroup means the actual translation \(2k e_i^{\rm miss}\), which belongs to the genuine even-total-sum subgroup as well when \(m\) is even; we do not identify \(e_i^{\rm miss}\) itself with an element of that subgroup in that case. The identity follows from \(v_j+v_l=v_i+2 e_i^{\rm miss}\). The two shown cyclic subgroups have trivial intersection by their distinct coordinate supports, and their orders are \(m\) and \(m/g\). Hence the true peripheral image order is \(m^2/g\).

The real connected lifted peripheral tori over each \(F_i\) are indexed by the cosets of that actual image in \(V_m\). Each completes to one genuine embedded lift core circle by the local disk-power filling. The number of circles over each \(F_i\) is consequently exactly
\[
                             n_i=\frac{m^3/h}{m^2/g}
                                    =\frac{mg}{h}.
 \tag{2}
\]
The genuinely lifted circle's longitudinal covering degree is \(m/g\), though only its count is needed. This agrees with the total count \(3mg/h\) in the full wreath theorem. The integer \(g\) is divisible by \(h\) because \(h=\gcd(m,2)\) and \(2\mid2k\), so \(n_i\ge m\). All of these statements include \(m\) a mixed composite and \(g=m\).

At any point of one of these real circles the actual point stabilizer in \(V_m\) is exactly its local order-\(m\) group \(\langle v_i\rangle\); the actual nontrivial longitudinal deck motions have no additional pointwise isotropy. Outside the three preimage core sets the action is ordinary and free. Because \(V_m\) is abelian, every actual lift circle above one \(F_i\) has precisely the same stabilizer. Fix any prime \(p\mid m\) and the actual order-\(p\) subgroup \(P_i\) of \(\langle v_i\rangle\). The genuine fixed set of this subgroup in \(Y_m\) is therefore **exactly the disjoint union of the \(n_i\) circles over that \(F_i\)**. No circle above either other \(F_j\) is fixed, by the trivial-intersection calculation, and no ordinary point is fixed. This is the actual pointwise fixed set, not the larger subgroup preserving its orbit of circles.

## 2. Actual cyclic fixed-tube comparison and the lower bound

For completeness apply the fixed-tube Smith argument of [the actual paired-link bound, §2](poincare-r03-the-actual-paired-link-abelian-branched-covers-have-a-smith-rank-bound-and-at-most-two-active-ports-when-finite.md) to this genuine single order-\(p\) subgroup \(P=P_i\). Let \(F=\operatorname{Fix}(P)\), the above \(n_i\) disjoint circles. A sufficiently small invariant union of their actual tubes \(U\) has a radial equivariant retraction onto \(F\), because the actual local rotation charts fix its cores pointwise. The action on \(Y_m-\operatorname{int}U\) and its boundary is free (every stabilizer in an order-\(p\) group is either the whole group or the identity). Relative Borel excision, with the genuine collar, identifies the relative equivariant cohomology of \((Y_m,U)\) with that of its complement pair. The free-action Borel construction of that complement pair is homotopy equivalent to its ordinary compact smooth three-dimensional quotient with boundary. Thus its relative cohomology in degrees \(>3\) is zero.

Writing the subscript \(P\) for the Borel construction and using \(k_p=\mathbb F_p\) as coefficients (distinct from the integer linking \(k\)), the relative exact sequence gives for every \(s>3\)
\[
 H^s((Y_m)_P;k_p)=H^s(U_P;k_p)
                 =H^s(F\times BP;k_p).
\]
The elementary periodic resolution of \(C_p\) over \(k_p\) has one free module in each degree, with alternating differentials given by the generator minus identity and the norm. For the trivial module these differentials vanish, so \(H^r(BP;k_p)\) has dimension one for every \(r\ge0\). By Künneth the displayed high-degree dimension is \(2n_i\).

On the other hand the ordinary Borel fibration \(Y_m\to(Y_m)_P\to BP\) has cohomology spectral sequence with \(E_2^{u,v}=H^u(P;H^v(Y_m;k_p))\), even if the genuine action on that cohomology is not trivial. For any finite-dimensional \(k_pP\)-module \(M'\), the same cyclic periodic resolution has one copy of \(M'\) in each cochain degree, hence \(\dim H^u(P;M')\le\dim M'\). Only the four rows \(0\le v\le3\) occur. It follows that in each total degree the cohomology dimension is at most the sum of the ordinary four Betti numbers of the actual \(Y_m\). This is a genuine connected closed oriented manifold by the wreath construction, so by ordinary Poincare duality the sum is \(2+2b_1(Y_m;k_p)\). Hence
\[
                       2n_i\le2+2b_1(Y_m;k_p).
\]
Substitution of (2) proves (1), without any assertion about the full \(V_m\)-module or the old determinant.

As a genuine control, the actual normalized trefoil row has \(k=\pm1\) and \(g=h\), so the fixed-circle lower bound is \(m-1\). Its [actual circle-bundle computation](poincare-r03-the-actual-normalized-trefoil-wreath-closures-have-exact-circle-bundle-genus-euler-number-and-geometry-in-every-degree.md) gives \(H_1(Y_m;\mathbb Z)=\mathbb Z^{2+m(m-3)}\oplus C_{mh}\). Thus for every \(p\mid m\) the exact mod-prime rank there is \(m(m-3)+3\), which exceeds or equals our bound by \((m-2)^2\). In particular the actual degrees two, three and four have ranks respectively \(1,3,7\), versus the lower bounds \(1,2,3\). The degree-two rank-one example and the separate degree-two parity theorem are consistent; (1) alone does not decide the degree-two infinite-completion question.

## 3. Every divisor-prime tower in the actual degrees at least three

We use the elementary free-deck implication also used in the preceding actual tower theorems. For an actual closed connected oriented three-manifold group \(J_0=\pi_1(Y)\), suppose its pro-\(p\) completion \(A\) is finite. The genuine kernel of \(J_0\to A\) is normal of finite \(p\)-power index, so by intersecting its finitely many conjugates of any normal \(p\)-power-index subgroup its pro-\(p\) topology is the fully induced one. Its completion is consequently trivial. The corresponding actual finite ordinary regular covering manifold \(Y'\to Y\) has \(H_1(Y';\mathbb F_p)=0\), and is a mod-\(p\) homology three-sphere by orientable Poincare duality. The finite \(p\)-group \(A\) acts freely on it. No rank-two elementary abelian \(p\)-subgroup can act freely on this genuine homology sphere, by the global Borel dimension formula for empty fixed sets (as checked in the preceding all-odd-divisor tower theorem, Davis Theorem 7, printed p.74 / physical p.80). A nontrivial finite \(p\)-group with no such subgroup has a unique subgroup of order \(p\) (choose a central subgroup of order \(p\); any other one would commute with it). By the classical Burnside Theorems V–VI it is cyclic at odd \(p\), and cyclic or generalized quaternion at \(p=2\). In particular its minimal number of generators is at most one or two, respectively. This gives the actual finite-pro-\(p\)-completion implication
\[
 b_1(Y;\mathbb F_p)\le
     \begin{cases}1&p\text{ odd},\\2&p=2,\end{cases}
\]
since homomorphisms to \(C_p\) are precisely the corresponding finite completion homomorphisms. This does not assume finiteness of the original discrete group.

Apply this to the actual \(Y_m\) and the bound (1). If \(m\ge3\) and \(p\mid m\) is odd, then \(m-1\ge2\), contradiction to a finite pro-\(p\) completion. If \(p=2\) divides \(m\ge3\), then \(m\ge4\), so \(m-1\ge3\), again a contradiction. This proves infinitude at **all** divisor primes in all genuine degrees \(m\ge3\). Intersect finitely many normal subgroups of bounded \(p\)-power index in the finitely generated genuine manifold group to obtain the characteristic nested tower; indices grow without bound because the completion is infinite. No assertion of source recognition or of unbounded normalized rank growth within the tower is made. \(\square\)
