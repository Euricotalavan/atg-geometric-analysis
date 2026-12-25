# An actual multicomponent null-marked reciprocal line has either all perfect kernels or only finitely many

Keep the genuine marked top-cell tangle exterior \(W\), its exact rose epimorphism \(q:\pi_1(W)\twoheadrightarrow F_g\), and an initially perfect kernel \(K=\ker q\). Supply \(m\) disjoint oriented framed circles \(\eta_i\subset\operatorname{int}W\), each actually \(q\)-null. Write their genuine positive meridians and specified winding-one framed push-offs as \(\mu_i,\lambda_i\). The framing is any fixed actual integral framing; in particular it may be the actual preferred zero framing in the known domain sphere. Give the components nonzero signed integer rates \(k_i\), and let \(W_t\) be the actual filled exterior with simultaneous slopes \(\mu_i+t k_i\lambda_i\) for integer \(t\). The actual \(q\) induces an epimorphism \(q_t:\pi_1(W_t)\twoheadrightarrow F_g\). If a parameter returns the independently known standard domain sphere in the same marked boundary, it can also be regarded as a genuine top-cell tangle change. No such domain return is assumed or inferred for arbitrary simultaneous link fillings.

There is a genuine finite-support equivariant linking matrix \(\Lambda\in M_m(\mathbb Z[F_g])\) with \(\Lambda_{ij}=(\Lambda_{ji})^*\), and with its entrywise augmentation equal to the actual ordinary framed linking matrix. The exact marked kernel module is presented by
\[
 H_1(\ker q_t;\mathbb Z)\ \cong\
 \operatorname{coker}\bigl(I+tK_0\Lambda\bigr),\qquad
 K_0=\operatorname{diag}(k_i),
\]
in the row-coefficient left-module convention specified below. The following dichotomy holds, including mixed rates: either every integer \(t\) gives a perfect kernel, or there are only finitely many perfect parameters. In the second case there is one fixed finite quotient \(F_g\twoheadrightarrow L\) such that the actual corresponding regular \(q_t\)-factoring cover detects nonperfectness at all but finitely many \(t\) (with the detecting prime allowed to vary with \(t\)). In particular all sufficiently large \(|t|\) give nonperfect kernels.

If the nonzero rates have one handedness, infinitely many perfect parameters are equivalent to \(\Lambda=0\), in which case every parameter is perfect. This is an equivariant-linking condition on the genuine old kernel cover, stronger than vanishing of the ordinary linking matrix. No conclusion that a perfect kernel is trivial, or that a filled exterior is a handlebody, is asserted.

## 1. The true equivariant matrix of the simultaneously lifted link

By the [old-kernel and one-circle reciprocal theorem](poincare-r03-a-genuine-null-marked-reciprocal-tangle-move-preserves-perfectness-exactly-at-zero-equivariant-linking.md), the actual old regular kernel cover \(X\) has both \(H_1(X;\mathbb Z)=0\) and \(H_2(X;\mathbb Z)=0\). Use the same left deck action of \(F_g\); put \(R=\mathbb Z[F_g]\), and let \(*\) denote the integral involution reversing group elements and multiplication. Each genuine \(\eta_i\)-tube lifts to one freely indexed orbit of disjoint solid tori mapping homeomorphically to it, since its core is \(q\)-null. Choose the reference lift for each \(i\), and translate its meridian, core and framed longitude accordingly. The whole lifted family of tubes is disjoint and locally finite.

Drill their interiors, obtaining a connected \(X^\circ\): compact paths can detour on the finitely encountered actual torus boundaries. The relative homology calculation of the one-circle theorem works unchanged with \(m\) orbits. Excision and the two absolute vanishings give the actual boundary isomorphism from the direct sum of all oriented meridian-disk relative groups onto \(H_1(X^\circ)\). Thus the genuine reference meridians \(e_i=[\widetilde\mu_i]\) give the free left module
\[
 H_1(X^\circ;\mathbb Z)=\bigoplus_{i=1}^m R e_i.
\]
A compact oriented bounding 2-chain for each actual reference framed longitude \(\widetilde\lambda_i\) gives its precise coefficient at the \(j,f\) meridian by its intersection with \(f\widetilde\eta_j\). Define
\[
 \Lambda_{ij}=\sum_{f\in F_g}
        \operatorname{lk}_X(\widetilde\lambda_i,f\widetilde\eta_j)\, f .
\]
As in the single-component proof the coefficients are well-defined by \(H_2(X)=0\), with finite support by compactness and local finiteness, and \([\widetilde\lambda_i]=\sum_j\Lambda_{ij}e_j\). Whenever the two indicated lifted cores are distinct, the framed push-off represents its core by the actual annulus disjoint from the other tube. Symmetry of compact-chain linking and the orientation-preserving deck action therefore identify its coefficient at \(f\) with the coefficient at \(f^{-1}\) in the reversed ordered pair. The only same-core entry \(i=j,f=1\) is the genuine chosen self-frame and satisfies the symmetry automatically. Hence \(\Lambda_{ij}=(\Lambda_{ji})^*\).

Under augmentation, projecting the compact chosen bounding chain into the known old domain sphere collects exactly the actual intersections with all lifts of the other core; the projected boundary is exactly its old framed push-off. Thus the augmented entry is the ordinary pairwise linking, or the actual self-frame for \(i=j\). The matrix uses genuine reference lifts; if these are changed by \(a_i\in F_g\) respectively, its entries become \(a_i\Lambda_{ij}a_j^{-1}\), so it is conjugated by the corresponding diagonal deck-basis change. This preserves the stated symmetry and its vanishing. The new module presentation uses the same changed basis if one makes that change.

All actual peripheral groups of the drilled old \(W\) are \(q\)-trivial. Consequently the actual filled \(q_t\) exists and is onto, because one can move any original compact loop off the old tubes and the slope relations have trivial image. Its regular cover is obtained by the exact same marked filling on every lifted tube. For each \(i\) the filling slope imposes
\[
 e_i+t k_i\sum_j\Lambda_{ij}e_j=0
\]
and all its left translates. Mayer–Vietoris, eliminating each genuine new solid torus core by the other peripheral generator, gives precisely these relations and no further ones. Indeed the degree-zero incidence into the connected drilled piece and the newly attached distinct solid tori is injective. As before ordinary chains only meet finitely many lifted tubes. This proves the asserted finite presentation of \(M_t=H_1(\ker q_t;\mathbb Z)\). Explicitly, if left coefficients are written in rows, a combination of relation rows with left coefficient row \(a\) has coefficient row \(a(I+tK_0\Lambda)\); the quotient is by the left span of those relation rows. All matrix statements below use this convention.

## 2. The actual finite regular covers and the perfect-parameter dichotomy

Take any finite quotient \(\pi:F_g\twoheadrightarrow L\). In the finite regular module replace each group-ring entry by its image in \(\mathbb Z[L]\) and use the regular action on the basis of group elements: a coefficient row for \(q\in L\) is sent under right multiplication by \(b\) to the coefficient row of \(q b\). The ordinary integral matrix on \(m|L|\) row coordinates resulting from the relation \(I+tK_0\Lambda\) is
\[
 D_L(t)=I_{m|L|}+t K_L\Lambda_L,\qquad K_L=\operatorname{diag}(k_i I_{|L|}).
\]
Because the transpose of the regular matrix for right multiplication by \(b\) is the matrix for right multiplication by \(b^*\), the full \(\Lambda_L\) is a real symmetric integral matrix. The cokernel of this actual regular evaluation is exactly the coinvariant module \(\mathbb Z[L]\otimes_R M_t\), by right exactness, or by taking the original relation rows on all the indicated sheets.

To relate this to the real exterior cover, let \(N=\ker\pi\). Its preimage in \(\pi_1(W_t)\) is the actual finite regular \(q_t\)-factoring cover group. The group extension by \(N\) splits upon choosing lifts of a free basis of \(N\). Its abelianization is therefore the coinvariants of \(M_t\) under \(N\) together with \(N^{\rm ab}\), exactly as in the [single reciprocal theorem, §3](poincare-r03-a-genuine-null-marked-reciprocal-tangle-move-preserves-perfectness-exactly-at-zero-equivariant-linking.md#3-the-one-sided-integral-unit-test-and-finite-witnesses). This is the actual finite-cover homology formula even if no new dual-surface hierarchy for \(W_t\) has been chosen. Thus the integral cover homology is isomorphic as an abelian group to
\[
 \operatorname{coker}D_L(t)\ \oplus\ \mathbb Z^{1+(g-1)|L|},
\]
and the reduced cokernel over \(\mathbb F_p\) supplies precisely the extra first-homology dimension over that field.

Set \(P_L(t)=\det D_L(t)\). It is an integral polynomial with \(P_L(0)=1\). If \(M_t=0\), then its integral regular coinvariant cokernel is zero, so \(P_L(t)=1\) or \(-1\) for **every** finite \(L\). Suppose there is even one \(L\) for which \(P_L\) is nonconstant. The two equations \(P_L(t)=1\) and \(P_L(t)=-1\) have only finitely many integer roots. For every other actual parameter the genuine cover on this fixed regular sheet set has nonzero integral cokernel, so \(M_t\ne0\). At such a parameter the nonzero cokernel of the square integer matrix has nonzero reduction modulo at least one prime: if its determinant is zero it has positive rational rank as a cokernel, and otherwise the absolute determinant \(>1\) is its nontrivial order. In each case there is real extra first homology over a prime field in the above actual cover. In particular this gives one fixed regular cover degree detecting nonperfectness for all sufficiently large \(|t|\).

Otherwise, suppose that \(P_L\) is the constant polynomial \(1\) for every finite quotient \(L\). For each integer \(t\), every \(D_L(t)\) is unimodular and its reduced cokernel vanishes over all prime fields. If \(M_t\ne0\), this is impossible: the [general finite-dimensional module witness theorem, §1](poincare-r03-perfectness-of-the-actual-marked-tangle-kernel-is-decidable-by-a-finite-cover-or-an-integral-inverse.md#1-finite-dimensional-witnesses-for-a-finitely-presented-free-group-module) applies to this actual finitely presented integral free-group module. It gives a nonzero finite-dimensional prime-field module image with finite \(F_g\)-action through some quotient \(L\); the associated regular reduced coinvariant module, and hence \(\operatorname{coker}D_L(t)\) reduced over that field, must be nonzero. This contradicts unimodularity. Therefore \(M_t=0\) for every actual \(t\). These alternatives prove the full mixed-sign dichotomy. No infinite group recognition of a manifold enters the argument.

## 3. Same-handed equivariant vanishing

Suppose all nonzero \(k_i\) have the same sign. If the actual \(\Lambda\ne0\), some entry has nonempty finite support with a nonzero coefficient. Residual finiteness of the free group separates the finite list of distinct support elements in one finite quotient \(L\) (take the product of finitely many pair-separating maps), so that entry of the resulting group-ring matrix is still nonzero. The finite right regular representation sees any nonzero group-ring element in its row at the identity, and hence the real symmetric \(\Lambda_L\ne0\).

Let \(J=\operatorname{diag}(\sqrt{|k_i|}I_{|L|})\). With the common sign \(\epsilon\in\{1,-1\}\), \(K_L\Lambda_L=\epsilon J^2\Lambda_L\) is similar to the real symmetric matrix \(\epsilon J\Lambda_L J\). That symmetric matrix is nonzero, so it has at least one nonzero real eigenvalue. Its determinant polynomial \(\det(I+t\epsilon J\Lambda_L J)\) is nonconstant: in its real eigenvalue factorization the nonzero eigenvalues give a nonzero leading coefficient of positive degree. This is exactly \(P_L(t)\). Section 2 now implies there are only finitely many perfect parameters, with the actual fixed finite cover witness. Conversely \(\Lambda=0\) makes the exact original relation matrix the identity for every integer \(t\), proving perfectness at every parameter. The case of no active components is immediate.

This result may be applied to a supplied line which actually returns a known domain sphere with exact marking, but it does not assert such a return. It also does not forbid a sequence of different genuine repairs through intermediate nonperfect kernels. The conclusion concerns only the kernel abelianization of this one actual marked reciprocal family.
