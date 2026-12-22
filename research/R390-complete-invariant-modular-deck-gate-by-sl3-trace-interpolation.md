# Full-twisted/Type L: full invariant modular deck obstruction and saturated character pair

Use the actual winding-three exterior with side A the full orientable twisted interval bundle and side B a Type L product window with leaf windings \(m,n\ge3\). Let \(K=\pi_1 C\) be the literal horizontal orientation subgroup on A, let \(\sigma\) be its deck involution on characters, and let \(\chi:K\to\mathbb Z\) be B's genuine primitive bridge character. If \(\chi\circ\sigma=\chi\bmod k\) for any integer \(k\ge2\), the **actual filled group has a nontrivial projective representation**, with no condition on the true square phase. Consequently if the actual filled group is trivial, the two characters \((\chi,\chi\circ\sigma)\) jointly map \(H_1(C;\mathbb Z)\) onto \(\mathbb Z^2\). The latter statement uses the previously verified modular anti-invariant gate as well. These are group obstructions, not disk transfers or an assertion that the required modular invariance is automatic.

## 1. True registration and an elementary matrix completion lemma

Use the original common comparison path \(\eta_1\) between the old cuff basepoints and close the real A/B spans as \(x_H=\rho_H\eta_1^{-1}\). Put \(e=\chi(x_A^2)\), an arbitrary true signed integer. The actual A group is the index-two extension of \(K\) by \(x_A\), with its honest conjugation and square. Killing the actual B product subgroup leaves its two cyclic leaf groups with generators \(X_1,X_2\), of orders \(m,n\). The shared \(K\) image reads \(z\mapsto(X_1^{-1}X_2)^{\chi(z)}\), and \(x_B\) reads \(X_1\); the actual old transverse word is \(x_Ax_B^{-1}\). See the [marked eigencharacter proof](R365-full-twisted-type-l-deck-eigencharacter-projective-gate.md), §1 for the actual port and path registration. The true old cuff is killed in this quotient and the filling meridian is the cube of the transverse word up to inverse once the cuff is killed.

**Matrix lemma.** For arbitrary \((u_1,u_2,u_3),(v_1,v_2,v_3)\in\mathbb C^3\), there is \(A\in\mathrm{SL}_3(\mathbb C)\) with \(\operatorname{diag}A=(u_i)\) and \(\operatorname{diag}A^{-1}=(v_i)\). For distinct \(i,j,k\) prescribe the symmetric product
\[
   p_{ij}=u_i u_j-v_k=A_{ij}A_{ji}.
\]
The two directed triangle products \(\alpha=A_{12}A_{23}A_{31}\) and \(\beta=A_{13}A_{32}A_{21}\) are prescribed as roots of the quadratic with
\[
   \alpha\beta=p_{12}p_{23}p_{13},\qquad
   \alpha+\beta=1-u_1u_2u_3+u_1p_{23}+u_2p_{13}+u_3p_{12}.
\]
If \(\alpha\ne0\), choose three nonzero entries on its directed cycle with product \(\alpha\) and divide the three \(p_{ij}\) by these entries to obtain the opposite entries. This makes the other cycle product \(\beta\) even if some \(p_{ij}=0\). Use the opposite cycle if only \(\beta\ne0\). If both vanish, some \(p_{ij}\) is zero; put **both** entries of this pair equal to zero and fill the other two pairs with the desired products. Both directed products then vanish. The determinant formula now gives \(1\), and the three diagonal cofactors are exactly the \(v_i\), proving the lemma.

## 2. Interpolate both trace rows in \(\mathrm{SL}_3\)

For \(k=2\), use the independently verified [modulo-two proof](R387-full-twisted-type-l-deck-parity-sl3-obstruction.md), which already covers both square phases. Let \(k\ge3\), choose a primitive \(k\)-th root \(\lambda\), and define
\[
 D=\operatorname{diag}(\lambda,\lambda^{-1},1),\qquad
 E=\operatorname{diag}(t,t^{-1},1),\qquad t^2=\lambda^e.
\]
Choose the sign of \(t\) so that \(1,t,t\lambda\) are distinct: \(t=t\lambda\) is impossible, and both signs could be excluded by \(t=1\) or \(t=\lambda^{-1}\) only if \(\lambda=-1\), which is not primitive of order at least three. Then \([E,D]=1\) and \(E^2=D^e\) exactly. Both matrices have determinant one and \(D\) has projective order exactly \(k\), since any scalar power of \(D\) must have scalar \(1\) by its third entry.

Seek a determinant-one \(U\) and put \(P=E^{-1}U\), \(Q=U^{-1}ED\). Then \(PQ=D\) and \(EP=U\). Define \(a_m=1+2\cos(2\pi/m)\) and \(a_n=1+2\cos(2\pi/n)\). Impose the six trace rows
\[
 \operatorname{tr}U=\operatorname{tr}U^{-1}=0,\quad
 \operatorname{tr}P=\operatorname{tr}P^{-1}=a_m,\quad
 \operatorname{tr}Q=\operatorname{tr}Q^{-1}=a_n.
\]
Three equations are on the entries \(\operatorname{diag}U\), namely traces of \(U,E^{-1}U,(ED)^{-1}U\) (the third is \(\operatorname{tr}Q^{-1}\)). Their coefficient rows are \((z^{-1},z,1)\) at \(z=1,t,t\lambda\). The other three equations are on \(\operatorname{diag}U^{-1}\), from \(U^{-1},U^{-1}E,U^{-1}ED\); their coefficient rows are \((z,z^{-1},1)\) at the same points. Both systems are invertible by multiplying each row by \(z\) and permuting columns to ordinary Vandermonde rows. The lemma realizes their unique solutions by an actual \(U\in\mathrm{SL}_3\).

For any determinant-one \(3\)-matrix \(R\), its characteristic polynomial is \(z^3-\operatorname{tr}(R)z^2+\operatorname{tr}(R^{-1})z-1\). Thus \(U\) has eigenvalues \(1,\omega,\omega^{-1}\) for \(\omega=e^{2\pi i/3}\). Likewise \(P\) has \(1,\zeta_m,\zeta_m^{-1}\) with \(\zeta_m=e^{2\pi i/m}\), and \(Q\) has the corresponding \(n\)-th roots. All three eigenvalues within each matrix are distinct because \(m,n\ge3\); in particular these are genuine finite orders, not just formal characteristic polynomials with possible Jordan blocks. Their projective orders are still \(3,m,n\), since a scalar power has eigenvalue \(1\).

Assign \(X_1=P^{-1}\), \(X_2=Q\) on B, so the image of \(z\in K\) is \(D^{\chi(z)}\). On A give \(K\) the same image and \(x_A\) the value \(E\). The assumed modular invariance is exactly the conjugation requirement, and \(E^2=D^e\) is the genuine square requirement. These suffice for the actual index-two presentation. The old transverse word now maps to \(EP=U\), whose cube is identity, and the old cuff is killed. Thus the actual filled group represents into \(\mathrm{SL}_3\) and into \(\mathrm{PSL}_3\); the latter image is nontrivial (already \(D\) or \(P\) has nontrivial projective order). This proves the invariant claim for every \(k\ge3\) without any excluded phases.

## 3. Joint saturation is forced by actual simple connectivity

The annular crossing character \(\chi\) is primitive because an actual bridge comparison crosses once; its deck transform is also primitive. If the two-character map did not surject integrally onto \(\mathbb Z^2\), by Smith normal form there would be a prime \(p\) at which its rank is below two (rank loss over \(\mathbb Q\) also gives this). Since each character is nonzero modulo every prime, there would be a unit \(c\in\mathbb F_p\) with \(\chi\circ\sigma=c\chi\bmod p\). The deck action has square identity on \(H_1(C)\), so \(c^2=1\). Invariant cases (including \(p=2\)) are excluded by §§1–2. For odd \(p\) and \(c=-1\), the actual square \(x_A^2\) is fixed by conjugation by \(x_A\), so its character \(e\) satisfies \(2e=0\bmod p\), hence \(e=0\bmod p\). The [modular anti-eigencharacter argument](R365-full-twisted-type-l-deck-eigencharacter-projective-gate.md), §2, supplies a nontrivial projective quotient in that case. Thus actual \(\pi_1(M)=1\) forces integral rank two and saturation, as stated. No claim is made when one leaf winding is two.

Independent analytic review checked degenerate triangle-product cases in matrix completion, both Vandermonde trace systems and exact finite projective orders, genuine marked A extension and B quotient, and Smith saturation via the square of the deck action. No winding-two extension or disk transfer is claimed.
