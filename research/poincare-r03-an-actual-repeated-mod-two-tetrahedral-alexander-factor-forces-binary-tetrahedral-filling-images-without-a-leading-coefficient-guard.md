# An actual repeated mod-two tetrahedral Alexander factor forces binary-tetrahedral filling images without a leading-coefficient guard

**R558 — genuine arbitrary integral-homology-sphere knot.** Let \(K\) be any actual knot in an oriented integral homology sphere with a genuine preferred pair \((\mu,\lambda)\) and a supplied actual Seifert surface \(F\). If its normalized Alexander polynomial satisfies
\[
              (t^2+t+1)^2\mid \Delta_K(t)\pmod2
                  \quad\text{in }\mathbb F_2[t,t^{-1}],
\]
then its actual exterior group has full binary tetrahedral image in \(SU(2)\), with \(\mu\) of order three and \(\lambda\) trivial. Consequently every actual reduced numerator-three-divisible surgery, including preferred zero, has an irreducible representation. This removes the odd-determinant guard of the [actual regular Seifert-matrix theorem](poincare-r03-an-actual-seifert-matrix-with-odd-determinant-and-repeated-mod-two-tetrahedral-factor-forces-binary-tetrahedral-filling-images.md) without postulating any change of the genuine Seifert surface or presupposing fibredness.

## 1. Actual Fitting splitting of the possibly singular Seifert pencil

Work over \(\mathbb F_2\); let \(W=H_1(F;\mathbb F_2)\). In the actual surface homology and linking-dual cut-side coordinates, the two genuine inclusions have matrices \(V,V^{\mathsf T}\), now reduced modulo two, and \(C=V+V^{\mathsf T}\) is the genuine nondegenerate alternating surface intersection form. The true cyclic Alexander module has presentation \(tV-V^{\mathsf T}\) over \(\Lambda_2=\mathbb F_2[t,t^{-1}]\). Identify its target generator space with \(W\) via multiplication by \(C^{-1}\); set \(A=C^{-1}V\). The adjoint of \(A\) for \(C\) is \(A^*=C^{-1}A^{\mathsf T}C=C^{-1}V^{\mathsf T}=I+A\). Thus the actual presentation in these target coordinates is
\[
           tA+(I+A)=I+(t+1)A,
\]
with the actual first-face marking \(u\mapsto Au\).

The operator \(R=A(I+A)\) is self-adjoint. Take an integer \(m\) large enough for stabilization of the finite-dimensional kernels and images of its powers. The Fitting splitting
\[
                        W=N\oplus U,\qquad
              N=\ker R^m,\qquad U=\operatorname{im}R^m
\]
is orthogonal: \(\langle x,R^my\rangle=\langle R^mx,y\rangle=0\) for \(x\in N\). Hence the form is nondegenerate on both summands, and both are actual subspaces of the real surface homology. They are invariant under \(A\) and \(I+A\), which commute with \(R\); on \(U\) both operators are invertible since their product is. On \(N\) the polynomial \(a^m(a+1)^m\) annihilates \(A\), so coprime polynomial primary decomposition splits \(N=N_0\oplus N_1\), with \(A\) nilpotent on \(N_0\) and \(I+A\) nilpotent on \(N_1\). This last splitting need not be orthogonal.

The pencil on \(N_0\) is \(I+(t+1)A\), invertible over \(\Lambda_2\) by its finite geometric sum. On \(N_1\), putting \(B=I+A\) nilpotent, the same pencil is \(tI+(t+1)B=t[I+(1+t^{-1})B]\), also invertible by a finite geometric sum and the Laurent unit \(t\). Therefore neither of these two actual source/target summands contributes to the cyclic module. On \(U\) the pencil is
\[
                  A_U\bigl(tI+T\bigr),\qquad
                  T=A_U^{-1}(I+A_U).
\]
It gives precisely the vector space \(U\) with deck action \(T\), since the leading and constant coefficients are invertible. More explicitly target coordinates identify by \(A_U^{-1}\), and the actual first face \(u\mapsto Au\) then maps a genuine surface class \(u\in W\) to its projection \(u_U\) along \(N\). This projection is literal in the true surface marking; it does not presume an invariant surface subsurface.

On the nondegenerate symplectic space \(U\), \(T^*=A_U(I+A_U)^{-1}=T^{-1}\), so \(T\) preserves the actual restricted surface intersection form. On \(W^*=H^1(F;\mathbb F_2)\), the true extension of \(U^*\) by zero on \(N\) therefore preserves its nondegenerate cup pairing (inverse matrix of the intersection form in the orthogonal direct sum). This is precisely how a quotient of the actual cyclic module evaluates on genuine surface loops.

Finally, determinant of the pencil on \(N_0\) is one (nilpotent upper triangular basis), and on \(N_1\) is \(t^{\dim N_1}\). On \(U\) it is the characteristic polynomial of \(T\), since \(\det A_U=1\) in \(\mathbb F_2\). So the determinant of the whole original presentation \(tV-V^{\mathsf T}\) differs from this characteristic polynomial by the Laurent unit \(t^{\dim N_1}\), using \(\det C=1\). Its genuine normalized order \(\Delta_K\) differs only by a Laurent unit as well. In particular \(Q_0=t^2+t+1\) has its very same multiplicity, at least two, on the regular action \(T\).

## 2. The actual isotropic character plane and marked lift

Apply the symplectic linear-algebra argument of the [actual repeated-factor theorem, §1](poincare-r03-an-actual-seifert-matrix-with-odd-determinant-and-repeated-mod-two-tetrahedral-factor-forces-binary-tetrahedral-filling-images.md#1-an-invariant-isotropic-plane-in-the-real-surface-cohomology) to \(U^*\) and its action \(S=T^*\). For clarity, this argument is independent of the pencil: the \(Q_0\)-primary subspace is nondegenerate because the reciprocal adjoint \(Q_0(S)^*=S^{-2}Q_0(S)\) is invertible on the complementary primary summands; its dimension is at least four. If its maximal nilpotence exponent is \(e\ge2\), the nonzero image of \(Q_0(S)^{e-1}\) on that subspace is isotropic (pairing contains \(Q_0(S)^{2e-2}=0\)) and killed by \(Q_0(S)\), so contains an invariant irreducible two-plane. In the semisimple case, either an invariant irreducible two-plane is already isotropic, or take a second such plane in the orthogonal complement; if both are nondegenerate, the diagonal graph of an equivariant isomorphism is isotropic because the nonzero two-dimensional alternating forms over \(\mathbb F_2\) are unique. This gives an invariant isotropic plane \(I\subset U^*\) with order-three action.

Its evaluation quotient \(U\to I^*\) is an actual cyclic module quotient. Extending the two actual surface functionals of \(I\) by zero on \(N\) preserves their cup-zero pairing by §1 and is exactly their evaluation on the genuine first face of the surface. Thus the [actual marked binary tetrahedral lift, §2](poincare-r03-an-actual-seifert-matrix-with-odd-determinant-and-repeated-mod-two-tetrahedral-factor-forces-binary-tetrahedral-filling-images.md#2-the-actual-binary-tetrahedral-lift-kills-the-marked-longitude) applies without its leading-coefficient assumption: the actual metabelian quotient split by \(\mu\) maps onto \(V_4\rtimes C_3=A_4\) in \(SO(3)\). The lift exists since \(H^2(\pi_1E;\mathbb F_2)\hookrightarrow H^2(E;\mathbb F_2)=0\). The genuine based surface boundary product of commutators lifts with sign \((-1)^{\langle\ell_1,\ell_2\rangle}=1\) in \(Q_8\), where \(\ell_1,\ell_2\) are precisely the just-extended actual surface classes. Hence the actual longitude is trivial, not just projectively trivial. If necessary the actual degree sign character changes the lift of \(\mu\) from order six to order three, leaving longitude. The image contains the center (a \(V_4\) half-turn lift squares to \(-1\)), hence is full \(2T\). The actual relation \(\mu^n\lambda^q=1\) is killed for every \(3\mid n\). The proof applies to the supplied true knot and surface, with no topological realization, standard-sphere or fibre assertion inferred from its Alexander polynomial.
