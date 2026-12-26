# An actual prime-field PSL-two deck group must act nontrivially on mod-prime first homology

## 1. The true free-cover module obstruction (R566)

Let \(V\to M\) be a genuine connected regular finite covering of closed connected oriented three-manifolds, with genuine deck group \(Q\). Suppose \(Q\) contains a subgroup \(G=\operatorname{PSL}_2(\mathbb F_p)\) for a prime \(p\ge7\). Then the actual deck action of this subgroup on \(H^1(V;\mathbb F_p)\) is nontrivial, and in particular
\[
                         \dim_{\mathbb F_p}H^1(V;\mathbb F_p)\ge3.
\]
No compact-representation, finite fundamental-group, or recognition assumptions on \(M,V\) are required.

Here is a more general exact module test. Suppose instead that \(Q\) contains \(L=U\rtimes\langle t\rangle\), where \(U=C_p=\langle u\rangle\), \(t\) has order \(m\ge3\) dividing \(p-1\), and \(tut^{-1}=u^r\) for \(r\in\mathbb F_p^\times\) of exact order \(m\). Write \(A=H^1(V;\mathbb F_p)\), \(B=H^2(V;\mathbb F_p)\), and \(N=1+u+\cdots+u^{p-1}\) on each actual module. Then at least one of the following two **actual coefficient spaces** is nonzero:
\[
\begin{split}
  &\{x\in\ker(N:A\to A)/(u-1)A:t x=r^{-1}x\},\\
  &\{y\in B^U/NB:t y=r^{-2}y\}.
\end{split}                                                     \tag{1}
\]
In particular \(L\) acts nontrivially on \(A\). These assertions constrain genuine deck modules, not arbitrary finite images of presentation words without a realized cover.

## 2. Exact group cohomology and the true three-dimensional cover filtration

All deck transformations preserve the orientation pulled back from \(M\); hence \(H^0(V;\mathbb F_p)\) and \(H^3(V;\mathbb F_p)\) are trivial lines and genuine Poincare duality identifies \(B=A^\vee\) as \(L\)-modules. The action of \(L\) on \(V\) is free. The actual quotient \(V/L\) is thus a closed oriented three-manifold. For cohomology of the genuine fibration \(V\to EL\times_L V\to BL\), the map \(EL\times_L V\to V/L\) has contractible fibre \(EL\) and is a homotopy equivalence (use actual local covering trivializations). Its cohomological Serre, or Cartan–Leray, spectral sequence is
\[
 E_2^{i,j}=H^i(L;H^j(V;\mathbb F_p))\ \Longrightarrow\
 H^{i+j}(V/L;\mathbb F_p),\qquad
 d_k:E_k^{i,j}\to E_k^{i+k,j-k+1}.
\]
The coefficient action here is the usual left action by inverse pullback of the actual deck transformations; duality above uses this same convention. For the standard free-action construction of this sequence see [Brown, *Lectures on the Cohomology of Groups*, §5.5, physical p.33](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf#page=33); the displayed cohomological version also follows directly from the genuine fibration just described.

We compute its needed coefficient terms without any stable-element theorem for the entire deck group. The cyclic resolution of \(U\) has alternating differentials \(u-1,N\) ([Brown, Example 3.2, physical p.15](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf#page=15)); for an arbitrary \(U\)-module \(D\) this yields
\[
 H^{2a}(U;D)=D^U/ND\ (a\ge1),\qquad
 H^{2a+1}(U;D)=\ker N/(u-1)D\ (a\ge0).
\]
The action of \(t\) on these cohomology groups is its action on the indicated module subquotient multiplied respectively by \(r^{-a}\) and \(r^{-a-1}\). For exact signs, let \(s\in\{1,\ldots,p-1\}\) represent \(r^{-1}\). The automorphism \(u\mapsto u^s\) has a semilinear chain map on the cyclic resolution, whose degree \(2a\) generator maps to \(s^a\), whose degree \(2a+1\) generator maps to \(s^a(1+u+\cdots+u^{s-1})\), all in the group ring over \(\mathbb F_p\). Indeed \((u-1)(1+\cdots+u^{s-1})=u^s-1\), while its product with \(N\) is \(sN\), verifying both alternating differential identities. This map preserves the augmentation in degree zero. The cohomological \(t\)-action composes a cochain with this map and then applies \(t\) to its values, precisely the inverse-conjugacy input action. On the odd quotient the polynomial \(1+\cdots+u^{s-1}\) acts as \(s\). This proves the indicated weights. As \(p\nmid m\), averaging makes invariants for \(C_m=L/U\) an exact functor on \(\mathbb F_p\)-modules. The Lyndon–Hochschild–Serre sequence for the genuine split extension therefore gives \(H^i(L;D)=H^i(U;D)^{C_m}\), with these actual weights. Equivalently this follows from the fibration \(BU\to BL\to BC_m\) with local coefficients, as all positive cohomology of \(C_m\) vanishes by averaging.

For trivial coefficients the least positive degree with nonzero cohomology of \(L\) is \(h=2m-1\): in degree \(2a\) the scalar is \(r^{-a}\), in degree \(2a+1\) it is \(r^{-a-1}\). The class in \(H^h(L;\mathbb F_p)=\mathbb F_p\) has \(h\ge5\). In the true free-cover spectral sequence it lies at \((h,0)\), has no outgoing differential, and must die because the actual quotient is three-dimensional. The only possible incoming differentials have \(k=2,3,4\) from \((h-k,k-1)\). The \(k=4\) source is already zero on page two because \(h-4\) is a strictly positive degree smaller than \(h\) and \(H^3(V;\mathbb F_p)=\mathbb F_p\). All larger \(k\) have vanishing fibre row \(j>3\). Therefore at least one of
\[
                  H^{2m-3}(L;A),\qquad H^{2m-4}(L;B)
\]
is nonzero; otherwise the class survives forever, contradicting convergence. The first has odd degree \(2(m-2)+1\) and its invariant subspace requires actual \(t\)-eigenvalue \(r^{m-1}=r^{-1}\) in the odd quotient of \(A\). The second has even degree \(2(m-2)\) and requires eigenvalue \(r^{m-2}=r^{-2}\) in the even quotient of \(B\). This is exactly (1). If the actual action on \(A\) were trivial, so would be its dual \(B\); neither condition would hold because \(m\ge3\). This proves the stronger nontrivial-action conclusion.

## 3. Actual projective deck groups in characteristic \(p\)

Inside \(G=\operatorname{PSL}_2(\mathbb F_p)\) the genuine upper-unipotent subgroup \(U\) has order \(p\) and the genuine diagonal subgroup generated by the projective image of \(\operatorname{diag}(a,a^{-1})\), with \(a\) a primitive field unit, has order \(m=(p-1)/2\). Their conjugation action is \(u(x)\mapsto u(a^2x)\). Thus \(r=a^2\) of exact order \(m\ge3\), and their actual intersection is trivial. The result above gives a nontrivial action of \(G\) on \(A\).

For completeness this nontrivial action cannot have dimension one or two, without needing a classification of modular simple representations. The upper and lower unipotents generate \(G\), by elementary row-reduction in \(\operatorname{SL}_2(\mathbb F_p)\). Each upper unipotent is a commutator of the actual diagonal element and an upper unipotent, since \(u((a^2-1)x)\) runs through the entire upper subgroup. Conjugation gives the same conclusion for the lower subgroup. Hence \(G\) is perfect. A dimension-one action is trivial. A dimension-two action has trivial determinant, so its image is in \(\operatorname{SL}_2(\mathbb F_p)\). But the projective Weyl matrix \(\left[\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right]\) has order two in \(G\). Its image in \(\operatorname{SL}_2(\mathbb F_p)\) is central: any element whose square is the identity is diagonalizable in odd characteristic and, by its determinant one, equals \(I\) or \(-I\). The Weyl conjugacy of upper and lower unipotents now makes the images of both generating subgroups lie in the same cyclic subgroup, namely the image of the upper subgroup. This makes the whole image abelian and therefore trivial by perfection, contrary to the actual action established above.

Thus the actual cover has mod-\(p\) first homology rank at least three (equivalently by the universal coefficient theorem), with nontrivial genuine module structure, not merely a nonzero homology class. This is a sharper obstruction than the earlier [actual mod-prime free-deck theorem](poincare-r03-an-actual-regular-cover-with-a-large-prime-field-psl-two-deck-subgroup-has-nonzero-mod-prime-first-homology.md) in its prime-field case. No claim that this actual cover's fundamental group is finite is made. ∎