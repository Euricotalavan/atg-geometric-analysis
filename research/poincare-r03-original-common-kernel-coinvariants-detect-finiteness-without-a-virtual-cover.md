# Original common-kernel coinvariants detect finiteness without a virtual cover

Let \(M=A\cup_\Sigma B\) be a closed orientable three-manifold with an actual genus-\(g\ge2\) Heegaard splitting. Write \(G=\pi_1(\Sigma)\), let \(K\) be the intersection of the two actual handlebody kernels, and let \(H=G/K\) be the actual joint image. Put \(Q=\pi_1(M)\) and
\[
 W_H=H_1(\Sigma_K;\mathbb Z)_H
\]
for the coinvariants under the **original full deck group** of the actual common-kernel surface cover. If \(b_1(M)<g\) and \(Q\) is infinite then \(W_H\otimes\mathbb Q\) is infinite-dimensional, without passing to a finite-index subgroup of \(H\).

In particular, for any actual integral homology sphere splitting of this genus, the exact integral group is
\[
 W_H\ \cong\
 \begin{cases}
  \mathbb Z^{\,|Q|(g-1)^2+2g-2},& |Q|<\infty,\\[2mm]
  \displaystyle\bigoplus_{\mathbb N}\mathbb Z,& |Q|=\infty .
 \end{cases}
\]
Thus the original simply connected case is characterized by \(\operatorname{rank}_{\mathbb Z}W_H=g^2-1\), with **no** finite-group precondition. This is an invariant of the actual marked deck action; it neither shows that a rank bound is forced nor controls the length or simplicity of any surviving word.

## 1. Nonzero shifted torus cycles on the original joint covering

Take actual marked rose spines \(R_A,R_B\) of the two handlebodies, with fundamental groups \(F_A,F_B\), and the actual quotient epimorphisms \(q_A:F_A\to Q\), \(q_B:F_B\to Q\). By the [exact joint-image calculation, §1](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md), \(H\) is the subgroup of \(F_A\times F_B\) consisting of pairs with equal image in \(Q\). Let \(X_A,X_B\) be the genuine regular graph covers of the spines for the two kernels of \(q_A,q_B\). Then
\[
 Z=(X_A\times X_B)/\operatorname{diag}Q
\]
is precisely the original connected cover of \(R_A\times R_B\) for the actual subgroup \(H\). Its universal cover is the product of two trees, so \(H_2(Z;\mathbb Z)=H_2(H;\mathbb Z)\). This construction does not replace \(H\) by a finite-index subgroup.

The image of \(\ker q_i\) in \(H_1(R_i;\mathbb Z)\) is exactly the kernel of \(H_1(R_i;\mathbb Z)\to Q_{\rm ab}\): if a word has image in \([Q,Q]\), lift a product of commutators representing that image through the surjective \(q_i\), then multiply by the inverse of those commutators without changing its abelianization. Because \(b_1(M)<g\), there are actual words \(a\in\ker q_A,b\in\ker q_B\) with nonzero exponent vectors \(\bar a,\bar b\) in the two marked roses. For an integral homology sphere they can be chosen with any two prescribed basis exponent vectors.

Choose their actual closed cellular lifts \(\alpha,\beta\) in \(X_A,X_B\). They are allowed to be immersed, repeat edges or have nontrivial based whiskers. For each \(u\in Q\), take the cellular oriented torus map \(\alpha\times u\beta\) into \(X_A\times X_B\) and push its fundamental cycle to \(Z\). Its further projection to \(R_A\times R_B\) represents \(\bar a\otimes\bar b\) under the integral Künneth isomorphism, because the shift \(u\) is a true deck transformation covering the identity on \(R_B\). This class is nonzero. Thus the cycle in \(Z\) is nonzero even if some square contributions of its physical image cancel; no embeddedness of the quotient torus is asserted.

Keep the exact positive orientations and generator labels of the rose edges in each cover. Their initial vertices are indexed by the elements of \(Q\), with deck transformations acting by left multiplication; negative traversals are recorded with a negative coefficient on the corresponding positive edge. A product two-cell of \(Z\) is specified by its ordered pair of edge labels and the relative address \(x^{-1}y\in Q\) of its two positively based initial vertices \((x,y)\) before the diagonal quotient. Indeed left simultaneous translation preserves that address, and any two initial pairs with the same address differ by exactly a simultaneous translation. All these deck maps preserve the edge label orientations, hence the ordered product orientation.

Let \(L_A,L_B\subset Q\) be the finite sets of positively based initial vertices of the actual edges traversed by \(\alpha,\beta\). The cycle built with shift \(u\) has two-cell address support in
\[
                       \{x^{-1}u y:\ x\in L_A,\ y\in L_B\}.
\]
To avoid any prescribed finite address set \(E\), exclude only the finitely many shifts in \(\bigcup_{x\in L_A,y\in L_B} x E y^{-1}\). Since \(Q\) is infinite, iterate this choice with \(E\) containing all addresses used earlier. The resulting cycles have pairwise disjoint two-cell supports and are each nonzero. There are no three-cells in \(Z\), so they determine infinitely many independent classes in \(H_2(H;\mathbb Z)\). This works on the original \(H\)-cover even though an individual torus image may self-overlap.

The actual group five-term sequence contains
\[
 H_2(G;\mathbb Z)\longrightarrow H_2(H;\mathbb Z)
 \longrightarrow W_H\longrightarrow H_1(G;\mathbb Z)\longrightarrow H_1(H;\mathbb Z)\longrightarrow0.
\]
Here the first group has rank one, since the true closed genus-\(g\) surface is aspherical. Its image cannot remove infinitely many independent classes after tensoring with \(\mathbb Q\). This proves the stated bound on the original \(W_H\) whenever \(b_1(M)<g\) and \(Q\) is infinite. One can in addition avoid every address of a fixed finite cellular representative of the image of \([\Sigma]\) when choosing all the cycles above.

## 2. Exact integral coinvariants of an actual integral homology sphere

Assume now \(H_1(M;\mathbb Z)=0\). For each actual rose basis vector there is a kernel word with that exact exponent vector, as above. The genuine pure coordinate pairs defined by these words lie in \(H\). Thus \(H_1(H;\mathbb Z)\) maps onto \(H_1(F_A\times F_B;\mathbb Z)=\mathbb Z^{2g}\). It is itself a quotient of \(H_1(G;\mathbb Z)=\mathbb Z^{2g}\). The composite is a surjection between free abelian groups of the same finite rank, hence an isomorphism. In particular \(H_1(G;\mathbb Z)\to H_1(H;\mathbb Z)\) is an isomorphism, with no assumption on the size of \(Q\).

The image of \([\Sigma]\) in \(H_2(H;\mathbb Z)\) is primitive. In fact the actual bank cohomology lattices on \(\Sigma\) are complementary integral Lagrangians by Mayer–Vietoris for the original homology sphere, so some actual pair of integral classes, one from each bank, has cross cup evaluation one on this oriented level. These two classes are pulled back from the two original rose factors and their product restricts to an integral class on \(Z\). By naturality it evaluates to one on the image of \([\Sigma]\); therefore that image splits as an integral rank-one direct summand.

The five-term sequence now identifies \(W_H\) with the quotient by this one primitive class. As \(Z\) is a countable two-complex with no three-cells, \(H_2(H;\mathbb Z)\) is a subgroup of a countable free abelian cellular group and is free abelian. Primitive splitting makes \(W_H\) free abelian as well. For infinite \(Q\) the exact rank from §1 is countably infinite. For finite \(Q\), the true finite cover \(Z\) has Euler characteristic \(|Q|(g-1)^2\); with \(b_1(H)=2g\) it has \(b_2(H)=|Q|(g-1)^2+2g-1\). Removing the primitive class gives the displayed finite rank, agreeing with [the preceding finite-order and virtual criterion](poincare-r03-marked-homology-coinvariants-of-the-actual-common-kernel-cover-record-finite-original-order.md). In finite order the equation \(|Q|(g-1)^2+2g-2=g^2-1\) holds exactly at \(|Q|=1\), since \(g\ge2\). No homeomorphism type or unmarked cover identification is inferred.