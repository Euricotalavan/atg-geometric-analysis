# Deck invariance modulo two alone obstructs the actual mixed filling

Use the literal winding-three exterior, with side \(A_C\) the full orientable twisted interval bundle and \(B_C\) an actual Type L product window with two leaf windings \(m,n\ge3\). Let \(K=\pi_1 C\) be the actual horizontal orientation subgroup of index two on the A side, \(\sigma\) its deck action on characters, and \(\chi:K\to\mathbb Z\) the actual B annular crossing character. If
\[
                              \chi\circ\sigma_*\equiv\chi\pmod 2,
\]
then the actual filled group has a nontrivial projective representation. In particular its fundamental group is not trivial. No assertion that this parity invariance is automatic is made.

## 1. Registered extension and the square phase

Use the [true first B leaf comparison](R318-aligned-two-leaf-product-windows-projective-obstruction.md) to choose a common \(C\)-path \(\eta_1\) between the old cuff basepoints and actual \(x_H=\rho_H\eta_1^{-1}\). The actual old transverse loop is \(\tau=x_Ax_B^{-1}\). Killing the true B product subgroup gives \(C_m*C_n\), with \(x_B\mapsto X_1\) and \(k\in K\) mapping to \((X_1^{-1}X_2)^{\chi(k)}\). The actual A group is the index-two extension of \(K\) by \(x_A\), with its genuine conjugation and based square \(x_A^2\in K\). Write \(e=\chi(x_A^2)\). The old cuff is killed by the B quotient and hence must be killed by the common A assignments.

If \(e\) is even, the assumed invariance is also anti-invariance modulo two. The already verified [modular anti-eigencharacter construction](R365-full-twisted-type-l-deck-eigencharacter-projective-gate.md), §2 with modulus two, gives the required nontrivial \(\operatorname{PSL}_2(\mathbb C)\) representation. The remainder of this note handles **odd \(e\)**.

## 2. A marked \(\operatorname{SL}_3\) representation in the odd case

Put \(D=\operatorname{diag}(-1,-1,1)\), which has exact order two. Construct \(P,Q\in\operatorname{SO}_3(\mathbb C)\) with exact orders \(m,n\) and \(PQ=D\) as follows. Use complex unit quaternions, acting by conjugation on the imaginary three-dimensional space with its standard quadratic form. The lift of \(D\) is the quaternion \(\mathbf k\). Set
\[
 s=\cos(\pi/m),\qquad z=\cos(\pi/n),\qquad
 x^2=1-s^2-z^2,\qquad q_P=s+x\mathbf i+z\mathbf k .
\]
The square root \(x\) may be complex; the quaternion norm is one. The lift \(q_Q=q_P^{-1}\mathbf k=z+x\mathbf j+s\mathbf k\) also has norm one and real scalar part \(z\). Thus their determinant-one two-dimensional quaternion matrices have eigenvalues \(e^{\pm i\pi/m}\) and \(e^{\pm i\pi/n}\), respectively: the characteristic polynomials have trace twice the indicated scalar and determinant one, and the eigenvalues are distinct. Passing to the three-dimensional conjugation action kills exactly the scalar subgroup \(\{\pm1\}\) of the norm-one quaternions, so the orders are exactly \(m,n\). The product is \(D\). Their projective orders in \(\operatorname{PSL}_3\) are the same, since a scalar in \(\operatorname{SO}_3\) must satisfy both \(\lambda^2=1\) and \(\lambda^3=1\).

Send the B generators to \(X_1=P^{-1},X_2=Q\), so the common \(K\)-image is \(D^{\chi(k)}\). On A choose the same image for \(K\) and assign \(x_A\mapsto E\), where
\[
 E=\operatorname{diag}(J,1),\qquad J=\begin{pmatrix}0&b\\ c&0\end{pmatrix},
 \qquad bc=-1.
\]
Then \(\det E=1\), \(E\) commutes with \(D\), and \(E^2=D=D^e\). The conjugation relation with \(K\) is exactly the assumed equality modulo two. Together with the genuine square these relations present the actual index-two extension (normal forms \(k\) and \(kx_A\)), so this is a representation of the actual A side, compatible on every shared \(K\) element.

In the ordinary \((\mathbf i,\mathbf j,\mathbf k)\) coordinates for the quaternion conjugation action, the two upper-block off-diagonal entries of \(P\) are
\[
                    P_{12}=-2sz,\qquad P_{21}=2sz,\qquad P_{33}=d_0=1-2x^2 .
\]
Hence
\[
 \operatorname{tr}(EP)=2sz(b-c)+d_0
     =\operatorname{tr}((EP)^{-1}).
\]
For the second equality use \(P^{-1}=P^{\mathsf T}\) and \(E^{-1}=\operatorname{diag}(-J,1)\); the transpose reverses the two skew off-diagonal contributions and the minus restores them. Both \(s,z\) are nonzero for \(m,n\ge3\). Set \(b-c=-d_0/(2sz)\), with \(bc=-1\). Substituting \(c=b+d_0/(2sz)\) yields a quadratic with constant \(1\), so a nonzero complex solution always exists.

The genuine \(\tau\) now maps to \(EP\), a determinant-one matrix with trace and inverse trace both zero; its characteristic polynomial is \(t^3-1\) and its cube is the identity. Since the true cuff is killed, the actual filling relation \(d^j\tau^{\pm3}=1\) holds. Van Kampen for the literal exterior and filling gives the representation, whose image remains nontrivial after projectivizing because \(P\) retains exact order \(m\). This proves the parity obstruction without an integral eigencharacter or any fixed value of the actual square phase.
Independent analytic review checked quaternion rotation orders and scalar kernel, the actual registered index-two extension, determinant and both trace identities, and the literal winding-three filling relation. No parity invariance is presumed in a general splitting, and the case of a leaf winding two is not covered by the odd-phase construction.
