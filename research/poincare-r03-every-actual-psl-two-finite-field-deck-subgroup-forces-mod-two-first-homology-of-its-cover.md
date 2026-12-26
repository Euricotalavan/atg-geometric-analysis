# Every actual PSL-two finite-field deck subgroup forces mod-two first homology of its cover

## 1. A simultaneous-prime obstruction for an actual finite regular cover (R566)

Let \(V\to M\) be a genuine connected finite regular cover of closed connected oriented three-manifolds, and suppose the actual finite deck group contains a subgroup isomorphic to \(\operatorname{PSL}_2(\mathbb F_q)\), \(q=p^f\ge3\), with \(p\) prime. Then
\[
                             H_1(V;\mathbb F_2)\ne0.
\]
If \(p\) is odd and either \(f\ge2\) or \(p\ge7\), we moreover have \(H_1(V;\mathbb F_p)\ne0\). Thus if the actual covering manifold is a rational homology sphere, its first integral homology order is even, and is divisible by \(2p\) in these latter cases. These are constraints on a true finite regular cover, not a prohibition on the given projective group occurring as an abstract quotient of an infinite three-manifold group.

By the [actual field-coefficient free-deck obstruction](poincare-r03-an-actual-regular-cover-with-a-large-prime-field-psl-two-deck-subgroup-has-nonzero-mod-prime-first-homology.md), it suffices for the mod-two conclusion to exhibit \(C_2\times C_2\) in the actual displayed group. If \(q\) is even, \(q\ge4\); the true upper unipotents give \((C_2)^f\), containing such a subgroup.

For odd \(q\), there are \(a,b\in\mathbb F_q\) with \(a^2+b^2=-1\): the two subsets \(\{x^2:x\in\mathbb F_q\}\) and \(\{-1-y^2:y\in\mathbb F_q\}\) each have cardinality \((q+1)/2\) and must intersect. Consider the actual determinant-one matrices
\[
 J=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
 U=\begin{pmatrix}a&b\\b&-a\end{pmatrix}.
\]
Direct multiplication gives \(J^2=U^2=-I\) and \(JU=-UJ\). Neither is scalar: \(J\) plainly is not, while scalar \(U\) would force \(2a=0,\ b=0\) and \(a^2+b^2=0\), not \(-1\). They are not projectively equal, since scalar multiples commute whereas the two invertible matrices anticommute in odd characteristic. Their genuine projective images are thus distinct commuting nonidentity involutions, generating \(C_2\times C_2\). The free-cover theorem forces the stated actual mod-two first homology.

For the odd defining prime \(p\), the same free-cover theorem gives the second assertion directly from the actual upper-unipotent subgroup when \(f\ge2\), or its actual diagonal normalizer when \(f=1,\ p\ge7\). For finite integral \(H_1(V)\), passage to \(\mathbb F_\ell\) is tensor with \(\mathbb F_\ell\) by the universal coefficient theorem, and nonzero tensor forces divisibility of the finite order by \(\ell\). This proves the simultaneous-prime consequence; no defining-characteristic assertion is made for \(q=3\) or \(5\) by this argument. More generally each prime thus forced by any actual specified deck subgroup contributes its own divisor to the finite homology order. ∎