# The original common-kernel coinvariant rank detects simple connectivity in every genus

For an actual closed orientable genus-\(g\ge2\) Heegaard splitting \(M=A\cup_\Sigma B\), put \(G=\pi_1(\Sigma)\), let \(K_A,K_B\) be its actual bank kernels, \(K=K_A\cap K_B\), \(H=G/K\), and \(Q=\pi_1(M)\). Let \(W_H=H_1(\Sigma_K;\mathbb Z)_H\) use the **original** full deck action. No homology-sphere hypothesis is needed for the following classification:
\[
 \begin{array}{c|c}
 \text{actual case}&W_H\\ \hline
 K_A=K_B&\mathbb Z^g\\
 |Q|<\infty&\mathbb Z^{\,|Q|(g-1)^2+2g-2}\\
 K_A\ne K_B,\ |Q|=\infty&\operatorname{rank}_{\mathbb Z}W_H=\aleph_0 .
 \end{array}
\]
In the last row no claim about integral torsion is made in general. Consequently \(\pi_1(M)=1\) if and only if \(\operatorname{rank}_{\mathbb Z}W_H=g^2-1\), for every supplied closed orientable genus-\(g\ge2\) splitting. This is not a proof of a universal rank bound, a computable test for a finite word packet, or a closed sphere recognition theorem.

## 1. The exact nilpotent comparison of the two actual bank kernels

Assume \(K_A\ne K_B\) and \(Q\) infinite. Use the actual bank groups \(F_A,F_B\) of rank \(g\) and their true quotient epimorphisms \(q_i:F_i\to Q\). Their kernels \(N_A,N_B\) are both nontrivial: if one vanishes the original two kernels are comparable, and the induced epimorphism of equal-rank free groups is an isomorphism by Hopficity. The [joint-image model](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md) realizes \(H\) by the fibre product for these very maps.

Write \(\gamma_1(D)=D\) and \(\gamma_{r+1}(D)=[D,\gamma_r(D)]\). For each bank there is a finite first depth \(r_i\) such that \(N_i\subset\gamma_{r_i}(F_i)\) but \(N_i\not\subset\gamma_{r_i+1}(F_i)\). This uses [Magnus's residual nilpotence of free groups](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/magnus.pdf): for example the Magnus expansion of a nontrivial reduced word written in successive nonzero syllables \(x_{i_1}^{a_1}\cdots x_{i_k}^{a_k}\), with adjacent labels different, has coefficient \(\prod_j a_j\ne0\) at \(X_{i_1}\cdots X_{i_k}\). A factor of degree greater than one would give adjacent equal labels, and skipping any factor would require such a factor to reach degree \(k\). Since the lower central term \(\gamma_r\) maps into series congruent to one below degree \(r\) by the commutator identity, the intersection is trivial.

The two depths coincide, intrinsically. The epimorphism \(q_i\) maps each \(\gamma_j(F_i)\) onto \(\gamma_j(Q)\). For \(j<r_i\) it therefore induces an isomorphism on the \(j\)-th lower central quotient, since \(N_i\subset\gamma_{j+1}(F_i)\). At \(j=r_i\) that quotient loses a nonzero subgroup of \(\gamma_{r_i}(F_i)/\gamma_{r_i+1}(F_i)\), which is finitely generated free abelian by [Hall's basic commutator theorem, pp. 579–581](https://doi.org/10.1090/S0002-9939-1950-0038336-7). Thus \(r_i\) is the first layer with rational rank smaller than that of the rank-\(g\) free group. This depends only on the same \(Q\) and the same \(g\). Write \(r=r_A=r_B\). The single actual group
\[
                      P=Q/\gamma_r(Q)
\]
is isomorphic via each original \(q_i\) to \(F_i/\gamma_r(F_i)\); both \(F_i\to P\) have the displayed exact kernel. If \(r=1\), \(P\) is trivial.

Choose true words \(a\in N_A\), \(b\in N_B\) surviving their respective \(\gamma_r/\gamma_{r+1}\). In the \(P\)-cover rose of either bank, the corresponding true based lifted loop is a nonzero integral graph one-cycle. Indeed the fundamental group of that cover is precisely \(\gamma_r(F_i)\), and its abelianization maps to \(\gamma_r/\gamma_{r+1}\) because \([\gamma_r,\gamma_r]\subset\gamma_{r+1}\). The selected class is nonzero there. Being nonzero in the homology of a graph is the same as having a nonzero oriented cellular one-chain in its cycle group. Neither loop is assumed to be embedded.

The group ring \(\mathbb Z[P]\) has no zero divisors for a reason visible in this actual quotient. Order the free abelian central layers \(\gamma_j(P)/\gamma_{j+1}(P)\) by any additive total orders. The sign of a nonidentity element is its sign in its first nonzero layer. For a product of two positives the shallower layer dominates, or in the same layer the positive classes add. Conjugation does not change the first nonzero class because the layers are central. Taking inverses reverses its sign. This defines a bi-invariant total order (including the trivial group case). In a product of two nonzero finite ring sums the product of the least group elements in their supports is the unique least term, by two-sided invariance, so its nonzero coefficient cannot cancel.

## 2. Nonzero real torus cycles on the original full joint cover

Let \(X_i^Q\) and \(X_i^P\) be the actual regular \(Q\)- and \(P\)-covers of the two marked roses \(R_i\). Write
\[
 Z_Q=(X_A^Q\times X_B^Q)/\operatorname{diag}Q,\qquad
 Z_P=(X_A^P\times X_B^P)/\operatorname{diag}P .
\]
The natural cover comparison \(Z_Q\to Z_P\) retains the two old rose edge labels and sends the actual relative cell address in \(Q\) to its image in \(P\). In particular, \(Z_Q\) is the original classifying two-complex for \(H\); \(Z_P\) is used only to detect a nonzero cellular projection, not instead of that original complex.

As in [the actual shifted torus construction](poincare-r03-original-common-kernel-coinvariants-detect-finiteness-without-a-virtual-cover.md), use the actual lifts of \(a,b\) to the two \(Q\)-covers. For any \(u\in Q\), their product, shifting the second lift by \(u\), gives a cellular torus two-cycle on \(Z_Q\). In the \(P\)-covers, select a positive edge label \(i\) for which the first loop's projected cellular one-chain has a nonzero coefficient vector \(A_i=\sum_x n_x x\in\mathbb Z[P]\) in the **initial vertex** labels. Select similarly \(B_j=\sum_y m_y y\ne0\) on the other. Negative traversal uses the coefficient at the initial vertex of the same positive edge with its negative sign. In \(Z_P\), two product squares with this ordered label pair are identified exactly by equality of the relative address \(x^{-1}y\). The projection of the shifted torus cycle, restricted to that ordered pair of labels, is thus exactly
\[
           \sum_{x,y}n_xm_y\, x^{-1}\bar u y
                        =A_i^*\,\bar u\,B_j\quad\text{in }\mathbb Z[P],
\]
where \(\bar u\) is the image of \(u\) and the star sends group basis elements to their inverses. The group ring domain argument shows it is nonzero for every \(u\). The original \(Z_Q\)-cycle is therefore nonzero before projection.

In \(Q\), keep the actual finite initial vertex sets \(L_A,L_B\) of the two \(Q\)-lift paths. The support of the shifted torus is contained at addresses \(x^{-1}u y\), \(x\in L_A,y\in L_B\), in \(Z_Q\). Avoid any finite set of previous addresses by omitting only the finitely many corresponding shifts \(x E y^{-1}\). With \(Q\) infinite there are infinitely many nonzero torus cycles with mutually disjoint supports in the original two-complex, and no three-cells. Thus \(H_2(H;\mathbb Z)\) has infinite rank. In the actual five-term sequence \(H_2(G;\mathbb Z)\) has rank one, so its image leaves infinite rank in the original \(W_H\), with no finite-index test. All spaces have countably many cells so the resulting rank is exactly \(\aleph_0\).

## 3. Equal kernels and exact finite-order integral rank

For equal kernels, \(H=Q\cong F_g\), and the five-term sequence identifies \(W_H\) with the kernel of the actual homology epimorphism \(\mathbb Z^{2g}\to\mathbb Z^g\), since \(H_2(F_g;\mathbb Z)=0\). This is free of rank \(g\).

Now let \(q=|Q|<\infty\). The actual subgroup \(H\) has index \(q\) in the product of the two banks. The genuine finite product-rose cover therefore gives \(\chi(H)=q(g-1)^2\), and the finite-cover rational transfer calculation in the [actual coarse-filling theorem, §2](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md) gives \(b_1(H)=2g\). The original integral epimorphism \(H_1(G;\mathbb Z)\to H_1(H;\mathbb Z)\) is consequently an isomorphism. Hence \(W_H\) is the quotient of the free abelian \(H_2(H;\mathbb Z)\) by the one image of the oriented surface class \([\Sigma]\).

Even without an original homology-sphere hypothesis, this image is primitive. The genuine \(q\)-sheeted universal cover \(\widehat M\) is a closed oriented integral homology sphere by simple connectivity and ordinary Poincaré duality alone. Its lifted Heegaard banks and level are connected: the original bank and level groups surject onto \(Q\) by van Kampen. They are actual finite covers of handlebodies and of the level; their genuine groups are \(N_A,N_B\) and the kernel of the actual level map to \(Q\). Thus the lifted level's actual joint image is \(H'=N_A\times N_B\), of index \(q\) in \(H\), by the same explicit fibre-product formula (or the lifted simply connected van Kampen calculation). The \(H'\)-cover of \(Z_Q\) pulls back along the marked map from \(\Sigma\) to the very lifted level \(\widehat\Sigma\). Homological transfer on these true coverings therefore sends the image of \([\Sigma]\) in \(H_2(H;\mathbb Z)\) to the image of \([\widehat\Sigma]\) in \(H_2(H';\mathbb Z)\): sum the lifted oriented simplices of an actual fundamental cycle in the pullback. The latter class admits an integral homomorphism evaluating one by the [actual cross-cup primitivity test](poincare-r03-original-common-kernel-coinvariants-detect-finiteness-without-a-virtual-cover.md) on this genuine homology-sphere splitting. Composing that homomorphism with transfer shows directly that the original class is primitive; no recognition of the universal cover as a sphere is used.

Finally \(b_2(H)=q(g-1)^2+2g-1\). Removing the primitive class gives the claimed free integral finite-order rank. Its value is \(g^2-1\) exactly at \(q=1\); the equal-kernel rank \(g\) is different for \(g\ge2\); and the infinite unequal-kernel rank is not finite. This proves the stated criterion without using the Poincaré conjecture or a geometric inequality forcing its left-hand side.