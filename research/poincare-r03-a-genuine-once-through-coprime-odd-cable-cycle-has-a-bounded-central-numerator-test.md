# A genuine once-through coprime odd cable cycle has a bounded central numerator test

R501. Keep an actual cable-cycle preferred-zero target \(Q=E(\lambda)\) of an integral-homology-sphere knot exterior \((E,\mu,\lambda)\). Suppose the actual cone orders \(q_i\ge3\) are odd and pairwise coprime, and the true inverse core \(J\) crosses every genuine port exactly once geometrically. Let
\[
                 B=\min_{\ell\mid\prod_i q_i,\ \ell\ {\rm prime}}(\ell-1).
\]
No odd projective character kills \(J^p\) for \(0<|p|<B\) and \(3\nmid p\). In particular no odd class kills \(J\). At every genuine primitive filling of odd numerator in that range, a binary representation taking the old longitude to \(-I\) exists if and only if \(3\mid p\); the sufficient \(A_4\) construction itself works for every odd numerator divisible by three, even outside the range. Ordinary odd nonvanishing yields linearly many dense noncentral witnesses near zero. The necessity can be sharpened for an individual actual class by using its effective phase orders below, and this proof neither asserts the bound for an arbitrary inverse core nor classifies transfers at unbounded numerator.

## 1. Read just one true axial factor per actual visited block

Use the actual incoming axis normalization, true Seifert words and ordered Klein framings of the [arbitrary-order theorem](poincare-r03-an-actual-cable-cycle-of-arbitrary-orders-has-product-many-odd-characters-and-exact-instanton-rank.md#1-the-actual-matching-axes-and-a-trivial-stabilizer-without-a-density-hypothesis). In block \(i\), \(H_i\) and \(X_i\) are perpendicular coordinate half-turns, and the axial cone \(C_i\) has rotation angle \(a_i\pi/q_i\), \(a_i\equiv\beta_i\bmod2\). Write \(R_i^2=C_i\) with half that angle. The actual outgoing port motion is \(P_iR_i\) for a signed coordinate permutation \(P_i\) preserving orientation, by the genuine outgoing section relation in the [true arbitrary word framing](poincare-r03-a-genuine-mixed-cable-cycle-with-odd-maximal-dyadic-multiplicity-vetoes-every-odd-core-killer.md#1-extend-the-exact-true-port-spin-sign-to-the-odd-slots). No fibre mismatch is required here.

The actual interior arc of \(J\) in that block, completed by the chosen real access paths, gives an actual word whose projective image is \(C_i^{u_i}H_i^{v_i}X_i^{\epsilon_i}\), with \(\epsilon_i\in\{0,1\}\). This follows from the vertex generators, with \(X_i\) inverting the axial circle and \(H_i,C_i\) both axial. Thus the block word is not erased, even when the physical arc winds. The same genuine calculation as the [once-through interior absorption](poincare-r03-the-actual-once-through-core-of-an-even-order-cable-cycle-has-negative-dyadic-trace-valuation.md#1-track-the-actual-interior-words-including-non-coordinate-cone-rotations) rewrites its single passage as
\[
 P_iR_i C_i^{u_i}H_i^{v_i}X_i^{\epsilon_i}
   =P_iH_i^{v_i}X_i^{\epsilon_i}R_i^{\,(-1)^{\epsilon_i}(1+2u_i)}
\]
in \(SO(3)\). Following the actual graph direction fixes the designation of incoming/outgoing ports. With true paired basings the binary lift of the core is the cyclic product of the resulting unit-quaternion factors, up to a harmless overall sign. The coordinate factor has coefficients in \(F=\mathbb Q(\zeta_8)\). The axial factor has real sine and cosine from
\[
                    \zeta_{8q_i}^{\,a_i(-1)^{\epsilon_i}(1+2u_i)}
                    =w_i z_i,
   \qquad w_i^8=1,\quad z_i^{q_i}=1 .
\]
The equality is the unique decomposition into the coprime eighth and odd parts. Denote by \(d_i\) the actual order of the effective \(z_i\), allowing \(d_i=1\). Words absorbed into an actual block may lower \(d_i\), so these are the effective orders of this actual core and representation, not merely the topological \(q_i\)'s.

In the binary quaternion expression each axial factor is linear in \(z_i,z_i^{-1}\), with coefficients in \(F\): this is the half-angle sine and cosine written as their sum and difference with the fixed \(w_i\). Multiplication by the preceding coordinate lift introduces no dependence on any phase. Importantly the argument uses the **binary quaternion coordinates**, not the \(3\times3\) rotation matrices (whose unchanged axial entry would add an exponent zero). Since the actual core visits each block exactly once, these are all the phase factors, including the true closing seam. A self-edge and two parallel edges are allowed.

## 2. Tensor independence and the true all-low evaluation

Omit \(d_i=1\) variables. The remaining \(d_i\)'s are pairwise coprime, and odd, so
\[
 [F(\zeta_{d_1},\ldots,\zeta_{d_m}):F]
             =\frac{\varphi(8\prod_i d_i)}{\varphi(8)}
             =\prod_i\varphi(d_i).
\]
Thus the product of independent \(F\)-bases in the individual cyclotomic extensions is an \(F\)-basis in their compositum (the tensor multiplication map is onto, and the degrees give equality of dimensions). For \(k=|p|\), each imaginary coordinate of the \(k\)-fold core product is a Laurent polynomial with coefficients in \(F\) supported in exponents \(-k,-k+2,\ldots,k\) for each variable. Because \(d_i\) is odd, \(z_i^2\) is primitive of order \(d_i\). If \(k<\varphi(d_i)\), the indicated monomials in \(z_i\) are independent over \(F\): after multiplying by \(z_i^k\), they are consecutive powers \(0,\ldots,k\) of \(z_i^2\), shorter than its minimal polynomial degree. Tensor independence applies simultaneously. In particular this works at \(k=1\) even for \(d_i=3\). The hypothesis \(k<B\) guarantees it for every nontrivial effective \(d_i\); alternatively impose only these exact individual inequalities.

If the projective \(k\)-th power were the identity, its genuine binary lift would have three vanishing imaginary coordinates. Tensor independence would force each of their Laurent polynomials to vanish identically and therefore also at all \(z_i=1\). But setting all \(z_i=1\) is the genuine all-low replacement of the same based \(Q\) holonomy. Indeed replace the original cone phase by the one with axial half-frame root equal to its eighth-root part, as in the [actual odd specialization framing](poincare-r03-a-genuine-odd-prime-power-cable-cycle-has-an-exact-all-core-central-numerator-test.md#1-keep-the-actual-based-gluing-while-reducing-the-cone-angles). The argument for keeping the genuine \(P_i\) uses only the section equation, not the prime-power assumption there. The eighth-root part of the absorbed power is the same power of the eighth-root part, so this substitution also keeps the true old vertex word and same orientation in each actual passage. The resulting true representation is the unique finite \(A_4\) class. Its true \(J\) has order three because \(J\) generates the graph abelianization and hence maps onto \(A_4/V=C_3\). If \(3\nmid p\), its \(k\)-th power has nonzero imaginary quaternion coordinate. This contradicts the all-low evaluation just forced.

Projectivization of a binary filling with \(\lambda=-I\) detects just the killed \(J^p\) in an odd class on the actual \(Q\). Conversely the low odd class kills this power when \(3\mid p\); at odd \(p\) one meridional sign lift kills the actual binary slope. These are the genuine preferred-zero and primitive filling identifications in the [exact all-odd roster](poincare-r03-the-actual-marked-cable-cycle-has-an-exact-finite-odd-image-roster.md#3-transfer-of-just-these-finite-classes-at-a-true-odd-numerator). Finally actual nonzero ordinary odd rank \(2\prod q_i\) and the proved no-\(J\) condition meet precisely the hypotheses of the [true near-zero counting theorem](poincare-r03-a-nonvanishing-actual-odd-zero-target-forces-linearly-many-dense-nearby-slope-characters-without-regularity.md). It gives its dense noncentral witnesses on sufficiently near-zero actual primitive slopes, also for even numerators. No claimed obstruction concerns a completely arbitrary core that crosses a given port multiple times.
