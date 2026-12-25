# The actual charge-two comparator has a marked generalized dihedral quotient from its double cover

Keep the [actual charge-two and rank-two comparator](poincare-r03-an-actual-charge-two-knot-instanton-minimal-outward-branch-is-rationally-fibred.md). Thus the true exterior \(X\) is the genus-\(g\ge1\) surface bundle proved there; its sole actual torus has preferred slope \(\lambda_X=\partial F\), its actual filling on \(f\) is \(L\) with \(H_1(L)=C_2\), and the attachment core represents the nonzero class. Let \(L_2\to L\) be the genuine connected double cover selected by this abelianization. Then
\[
  A:=H_1(L_2;\mathbb Z)\ \text{is finite of order }2g+1,\qquad
  \text{the actual deck involution acts on }A\text{ by }-I.
\]
In particular the actual group of this **comparator** surjects onto \(A\rtimes_{-1} C_2\), and onto the ordinary dihedral group \(D_{2p}\) for each prime \(p\mid 2g+1\). If its group happens to be finite, its order is divisible by \(2(2g+1)\). In every case its group is noncyclic and the comparator is not a lens space. There is no group inference about the original manifold that supplied the branch.

## 1. The marked double cover of the actual filling

Orient the bundle character \(\phi\) so \(\phi(f)=2\); the actual preferred longitude satisfies \(\phi(\lambda_X)=0\). The map \(H_1(X)\to H_1(L)=C_2\) is precisely reduction of this primitive bundle character. Hence the actual preimage \(X_2\) of \(X\) is the connected pullback bundle over the double cover of the base, with monodromy \(h^2\) for the genuine original monodromy \(h\). The actual torus remains connected because \(\phi\) on \(\partial X\) is onto. Its cover lattice is
\[
      \ker\bigl(\phi\bmod2:H_1(\partial X)\to C_2\bigr)
                                  =\langle f,\lambda_X\rangle
\]
by the marked degree and the index-two determinant. In particular a real lift \(\widetilde f\) of the attaching meridian maps once onto \(f\), is primitive on the covered torus, and has **degree one** under its actual bundle character \(\phi_2\), since \(\phi\circ\pi_*=2\phi_2\).

The covered attached solid torus is connected because its actual core has nonzero class in \(H_1(L)\); the ordinary double cover of this solid torus wraps along the core and not along its meridian. Consequently the true \(L_2\) is the actual filling of \(X_2\) on \(\widetilde f\). The two parallel lifts of the downstairs meridian give the same slope upstairs. This specifies the true filling, not just an algebraically compatible boundary curve.

## 2. The true torsion, deck action, and quotient

Put \(H=h_*:H_1(F;\mathbb Z)\to H_1(F;\mathbb Z)\). The bundle homology exact sequence gives
\[
  0\longrightarrow \operatorname{coker}(I-H^2)
      \longrightarrow H_1(X_2;\mathbb Z)
      \xrightarrow{\phi_2}\mathbb Z\longrightarrow0.
\]
Since \(H_1(X)=\mathbb Z\), the corresponding sequence for \(h\) makes \(I-H\) unimodular. Thus \((I-H^2)H_1(F)=(I+H)H_1(F)\), and the displayed cokernel is finite of order
\[
     |\det(I+H)|=|\Delta_X(-1)|=2g+1
\]
by the actual Alexander polynomial, using the monodromy determinant. The torsion subgroup in \(H_1(X_2)\) maps isomorphically to \(H_1(L_2)\) because the true meridional relation \([\widetilde f]\) has degree one, independently of its possible torsion coordinate. This isomorphism is deck equivariant, since it is induced by actual inclusion and the deck map extends over the filled tube. On the displayed cokernel the deck action is \(H\), or \(H^{-1}\) under the opposite return convention, by following a single old fibre return in the pullback mapping torus. Both act by \(-I\) on \(\operatorname{coker}(I+H)\).

With \(G=\pi_1(L)\), let \(K=\ker(G\to C_2)\), the actual cover subgroup. Then \(G/[K,K]\) is an extension of \(C_2\) by \(A=K_{\rm ab}\). A lift of the nonidentity class conjugates \(A\) by the negative identity and has square in \(A\). That square is fixed under conjugation by the lift itself, so is zero in the odd-order \(A\). Thus \(G/[K,K]\cong A\rtimes_{-1} C_2\), with the \(C_2\) quotient being precisely the original meridional-cover character of the comparator. For any stated \(p\), a quotient \(A\to C_p\) exists and respects inversion, giving the genuine \(D_{2p}\) quotient. No assertion that \(A\) itself is cyclic is needed.
