# The actual order-three charge-five reducing cover has exactly twenty-nine free homology generators

Keep the hypotheses and the single true \(A_5\)-cover of the [actual order-three charge-five reduction](poincare-r03-a-finite-native-order-three-charge-five-cap-has-a-central-core-and-an-exact-sixty-sheeted-reducing-cover.md). Write \(M_\sigma\) for its real reducing filling and \(A=X_H^{(5)}\) for the actual connected cyclic degree-five cover of \(X_H\). Then \(A\) is a mod-five homology sphere. In particular the free rank of \(H_1(M_\sigma;\mathbb Z)\) is exactly \(29\), and its torsion is prime to \(5\). More precisely, for every prime \(\ell\ne5\),
\[
  H_1(M_\sigma;\mathbb F_5)=\mathbb F_5^{29},\qquad
  \dim_{\mathbb F_\ell}H_1(M_\sigma;\mathbb F_\ell)
       \equiv 29\pmod{12\,\operatorname{ord}_5(\ell)} .
\]
Thus the mod-two and mod-three dimensions are \(29\) modulo \(48\). No claim of existence or exclusion of the original finite cap follows just from these constraints.

## 1. The actual degree-five opposite cover is a mod-five sphere

Put \(B=\pi_1(X_H)\) and \(N=\pi_1(A)=\ker(B\to B_{\rm ab}=C_5)\), using the actual cyclic cover in that reduction. Suppose \(N\to C_5\) is a nonzero homomorphism. Its kernel \(L\) is normal in \(N\) with index five. Intersection of the conjugates \(bLb^{-1}\) for one representative of each coset of \(N\) in \(B\) gives a normal subgroup \(L_0\) of \(B\). The subgroup \(N/L_0\) embeds into the product of the five corresponding groups of order five, by the actual quotient maps, and is nonzero. Thus \(B/L_0\) is a finite \(5\)-group of order at least \(25\), with abelianization a quotient of \(B_{\rm ab}=C_5\).

A finite \(5\)-group with cyclic abelianization is cyclic: a lift of an abelianization generator belongs to no proper maximal subgroup, because every maximal subgroup of a finite \(5\)-group is normal of index five and hence is the kernel of a nontrivial map to \(C_5\). Therefore the lift itself generates the group. Apply this to \(B/L_0\); it would be cyclic of order at most five, since any cyclic quotient of \(B\) factors through \(B_{\rm ab}\). This contradicts its order. We conclude \(H^1(A;\mathbb F_5)=0\). By orientability and Poincaré duality of this actual closed connected cover, \(A\) is a mod-five homology sphere, so its integral \(H_1\) is finite of order prime to five.

## 2. The remaining field dimensions keep the true sheet multiplicities

For a prime \(\ell\ne5\), the \(C_5\)-fixed subspace of \(H^1(A;\mathbb F_\ell)\) is \(H^1(X_H;\mathbb F_\ell)=0\). Indeed use a lifted cellular decomposition of the genuine regular cover: the fixed cochains are exactly base cochains, and averaging over the five deck transformations, allowed in this characteristic, makes taking the fixed subspace exact. The action on \(H^1(A;\mathbb F_\ell)\) has minimal polynomial dividing \(T^5-1\), separable over \(\mathbb F_\ell\) with no trivial summand by this fixed-subspace calculation. Every nontrivial irreducible factor is of degree \(\operatorname{ord}_5(\ell)\): a root of such a factor is primitive fifth order and its Frobenius orbit has just that length. The dimension is therefore a multiple of \(\operatorname{ord}_5(\ell)\).

The genuine connected-sum decomposition of the fixed marked reduction is twelve copies of \(A\) and twenty-nine copies of \(S^1\times S^2\). Its degree-one homology over any stated field is the direct sum of their homologies, giving the exact mod-five group and the indicated modulus \(12\,\operatorname{ord}_5(\ell)\). Over \(\mathbb Z\), it is \(\mathbb Z^{29}\oplus H_1(A;\mathbb Z)^{12}\), giving the claimed free rank and torsion restriction.
