# An all-annular invariant core is impossible for a full twisted window paired with Type L

Use the actual old winding-three exterior and the original marked cuff decomposition. Assume \(H_A\) is the **full** orientable twisted interval bundle over a nonorientable one-cuff surface \(F\), with \(C\) its connected horizontal orientation cover. Assume \(H_B\) has a real Type L product window with two solid-torus leaves of absolute windings \(m_1,m_2\ge2\). Suppose an actual orientable subbundle of \(H_A\) and an actual subbundle of the B window have the same two cuff-side horizontal subsurfaces \(N_0,N_1\); equivalently the two genuine interval identifications carry this literal \(N_0\) setwise to \(N_1\). Suppose the complementary common \(C'\) consists entirely of annuli. Then the actual filled group is nontrivial. Nothing is asserted when there is no common invariant orientable block or when that outside core is nonannular.

## 1. The two bridge annuli and the A deck sign

On the B side each residual base component contributes the double of that component, with its original leaf annuli joining its two copies. As in the [all-annular part of the persistent block proof](R352-persistent-type-l-block-disconnected-core-descent.md), the only possibilities are annular components with exactly one attached leaf and one new cuff, and leaf-free annuli with two new cuffs. The former give exactly two actual annuli of \(C'\) joining \(N_0\) to \(N_1\). The latter give same-phase annuli. The two original B complementary annular cores are parallel to the cores of those actual bridge annuli, since the extensions of those annuli just move their boundary collars. Denote the B primitive crossing character by \(\chi\); it equals algebraic intersection with either bridge core, with the corresponding sign.

Write \(\sigma\) for the horizontal orientation deck involution of the full A bundle. It exchanges \(N_0,N_1\) by the exact block hypothesis, and preserves their complement. After removing the orientable base subblock with those two lifts, every residual base component of \(F\) is either an annulus (its two horizontal lifts are annuli) or a Möbius band (its connected horizontal lift is an annulus). No other surface with boundary has the required Euler characteristic. Hence the two bridge annuli are either the two individual lifts of two Möbius components, each fixed by \(\sigma\), or the pair of lifts of a single orientable annulus attached with opposite phases. In the former case \(\sigma\) preserves direction along each lifted core while reversing orientation of \(C\), so \(\chi\circ\sigma_*=-\chi\). In the latter case orient the two bridge cores by the same projection direction on that base annulus. Their classes are opposite modulo the old boundary class: \(N_0\) abuts opposite ends of the base annulus in the two oppositely oriented copies, so its own induced boundary signs against their common projection direction agree. The same-phase annuli incident to \(N_0\) contribute opposite signs in pairs. The oriented boundary of \(N_0\) therefore gives the relation. The orientation reversal of \(\sigma\) and its exchange of those oriented cores now cancel, giving \(\chi\circ\sigma_*=\chi\).

## 2. Exact based phase in the full twisted side

Choose the real old cuff basepoints \(p_0,p_1\) above one base boundary point, and the A span \(\rho_A\) to be its actual fibre. On B use the true leaf comparison \(\eta_1\) through its first bridge and choose the corresponding actual old span \(\rho_B\), as in [the marked two-leaf quotient](R318-aligned-two-leaf-product-windows-projective-obstruction.md). Thus after killing the B product subgroup the B span comparison \(x_B=\rho_B\eta_1^{-1}\) maps to the genuine first cyclic generator \(X_1\), and the common \(K=\pi_1C\) maps by \(D^{\chi(k)}\) with \(D=X_1^{-1}X_2\) and \(\chi(\eta_1\eta_2^{-1})=1\). The two lid paths in \(\eta_1\) avoid the other bridge core. One may choose the old endpoints this way even if the B product fibres have different endpoints: append the same actual top cuff segment to the B span and to both B comparison paths, as in that quotient proof.

The true \(x_A=\rho_A\eta_1^{-1}\) is odd with respect to the orientation cover, so \(K\) is the index-two subgroup of the A group and \(x_A\) represents the other coset. Conjugation by it is the based form of the deck automorphism (the change of basepoint does not affect \(\chi\)). Its square in \(K\) lifts the doubled base loop of \(p(\eta_1)^{-1}\), with \(p:C\to F\); the actual lift from \(p_0\) is
\(\sigma(\eta_1^{-1})\eta_1^{-1}\).
In the invariant-sign case the first half traverses the other bridge from \(N_0\) to \(N_1\), and the second the first bridge backwards. Compute \(\chi\) by assigning signed \(+1\) to the first bridge from \(N_0\) to \(N_1\), zero to the other; this is the specified \(\chi\) convention. Thus
\[
                          \chi(x_A^2)=-1
                 \qquad\text{in the invariant-sign case.}
\]
The actual B bridge cores may be at different collar depths from their A projected parallel copies, but can be moved inside each bridge annulus without passing through either old endpoint. In the anti-invariant case \(\chi(x_A^2)=0\), since conjugation by \(x_A\) fixes \(x_A^2\) itself.

## 3. Matrices that factor through the real filling

On B use the true quotient \(C_{m_1}*C_{m_2}\). Put \(P=X_1^{-1}\), \(Q=X_2\) in determinant-one matrix notation. For any prescribed distinct-eigenvalue diagonal \(D\), the affine trace construction in the [aligned-character proof](R318-aligned-two-leaf-product-windows-projective-obstruction.md) gives exact projective cyclic orders \(m_1,m_2\) and \(PQ=D\): match the prescribed trace then diagonalize. On A send \(k\in K\) to \(D^{\chi(k)}\). To extend it to A it suffices to prescribe a matrix for \(x_A\) (projectively) with the correct conjugation and the correct square, since this is the actual index-two extension. On all sides this kills the old cuff.

In the anti-invariant case choose a generic distinct-eigenvalue \(D\), so both off-diagonal entries of \(P\) in its eigenbasis are nonzero, by the original irreducible-pair calculation. Send \(x_A\) to
\[
                          E=\begin{pmatrix}0&t\\-t^{-1}&0\end{pmatrix}.
\]
It inverts \(D\) and its square is projectively trivial, as required. The actual transverse word \(\tau=x_Ax_B^{-1}\) maps to \(EP\), whose trace is \(tP_{21}-t^{-1}P_{12}\). Set trace to \(1\) by solving the quadratic in \(t\); leading and constant coefficients are nonzero. Thus \(\tau\) has exact projective order three.

In the invariant case put \(a=2\cos(\pi/m_1)\), \(b=2\cos(\pi/m_2)\), and choose \(\lambda\ne0\) with \(\lambda+\lambda^{-1}=a+b\). If \((m_1,m_2)=(2,2)\) or \((3,3)\), the old homological triangle quotient already gives nontriviality: the full twisted \(r_A=2\) and the B gcd equals \(2\) or \(3\) respectively. In every other case \(a+b\) is neither \(0\) nor \(2\), so \(D=\operatorname{diag}(\lambda^2,\lambda^{-2})\) has distinct eigenvalues. Realize the B pair with this exact \(PQ\). Send \(x_A\) to \(E=\operatorname{diag}(\lambda^{-1},\lambda)\); it commutes with \(D\) and \(E^2=D^{-1}\), the exact square from §2. If \(p_{11},p_{22}\) are the diagonal entries of \(P\), then
\[
 p_{11}+p_{22}=a,\qquad \lambda^{-2}p_{11}+\lambda^2p_{22}=b,
 \qquad
 \operatorname{tr}(EP)=\frac{a+b}{\lambda+\lambda^{-1}}=1.
\]
The second equation is \(\operatorname{tr}(P^{-1}D)=\operatorname{tr}Q\). This again makes the genuine \(\tau\) projective order three.

The sides agree on every actual \(K\) element. Van Kampen and \(d^s\tau^{\pm3}=1\) therefore give a homomorphism of the literal filled group, nontrivial since the B cyclic generator keeps its prescribed order. There is no claim that the individual Type L windings are multiples of three or that all actual twisted/product pairings have an invariant orientable block.
