# A genuine cyclic-prime branched compact fibre over any genus has an exact mod-prime monodromy polynomial

**R622 — portable actual mod-prime surface register, generalizing the disk formula.** Let \(F\to S\) be a supplied connected oriented cyclic \(p\)-fold branched covering of actual compact connected surfaces with one boundary component each, for prime \(p\). All the \(b\ge1\) genuine branch values lie in the interior of \(S\), have full order \(p\), and have distinct genuine normal disk charts. Let \(h\) be the genus of \(S\). Suppose an actual positive homeomorphism \(\psi\) of \(F\) commutes with the given cyclic deck action and descends to the actual marked map \(\varphi\) of \(S\) permuting the branch values in cycles of lengths \(b_1,\ldots,b_k\). Put \(B=\psi_*\) and \(A=\varphi_*\) on respective first homologies with coefficients \(\mathbb F_p\). Then the exact characteristic polynomial is
\[
 \boxed{\quad
 \det(XI-B)=\det(XI-A)^p
 \left(\frac{\prod_{i=1}^k(X^{b_i}-1)}{X-1}\right)^{p-1}
 \quad}
\]
in \(\mathbb F_p[X]\). In particular the genuine upper homology, as a module for the specified deck generator \(t\), is
\[
 H_1(F;\mathbb F_p)\cong
 \left(\mathbb F_p[s]/s^p\right)^{2h}\oplus
 \left(\mathbb F_p[s]/s^{p-1}\right)^{b-1},
 \qquad s=t-1 .
\]
The module splitting need not be monodromy invariant. No actual occurrence of the cover or any assertion over the integers is made. This is the precise higher-genus extension of [the actual prime disk-fibre theorem](poincare-r03-a-genuine-cyclic-prime-branched-disk-fibre-with-one-branch-cycle-has-an-exact-mod-prime-monodromy-polynomial.md).

## 1. Actual punctured surface and attached branch disks

Remove disjoint small open disks about the actual branch values, with their actual unique branch-disk lifts. The resulting ordinary connected cyclic \(p\)-cover is \(F^\circ\to S^\circ\); its sign character is \(\chi:\pi_1(S^\circ)\to C_p\), written additively in \(\mathbb F_p\) using the selected deck generator. Each actual branch rim has nonzero \(\chi\). The actual descended map can be considered on the punctured surfaces obtained by deleting the branch points themselves. Their ordinary homology and covering spine identify with the disk-deleted models; no invariance of chosen small disks or of a chosen spine under the monodromy is required. The actual monodromy commutes with the chosen deck generator, hence preserves \(\chi\).

The actual \(S^\circ\) has a wedge-of-circles spine with a marked free basis of \(2h\) handle loops and \(b\) accessed branch meridians, as obtained by the usual polygon cut along a real handle-and-access system. The associated lifted cellular chain has \(C_1=R^{2h+b}\), \(C_0=R\), where \(R=\mathbb F_p[C_p]=\mathbb F_p[s]/s^p\). Its differential at a basis loop \(e_i\) is \(t^{\chi_i}-1=s q_i\) with \(q_i\in R\), where \(q_i(0)=\chi_i\). Choose one actual branch-meridian index \(b_0\), whose \(q_{b_0}\) is a unit. Replace each other chain basis element by \(d_i=e_i-q_i q_{b_0}^{-1}e_{b_0}\); these, together with \(e_{b_0}\), form a basis of \(C_1\). Thus
\[
 H_1(F^\circ;\mathbb F_p)=\ker\partial
   =\bigoplus_{i\ne b_0}R d_i\oplus
         \mathbb F_p s^{p-1}e_{b_0}.
\]
Here and below these cellular identifications use the actual covering spine and its genuine attached disks; homology maps involving the descended homeomorphism are natural maps on the surfaces, not an assumption of a cellular monodromy.

For each branch meridian \(e_i\), its actual upper disk is attached along the connected lifted rim of degree \(p\). Its attaching chain is, up to a deck translation and coherent orientation, \((1+t^{\chi_i}+\cdots+t^{(p-1)\chi_i})e_i=s^{p-1}e_i\). The equality uses that each \(\chi_i\) is nonzero. Thus capping all these genuine branch disks takes the stated kernel modulo the \(b\) indicated \(\mathbb F_p\)-classes. The \(b_0\) cap kills \(s^{p-1}e_{b_0}\), and each other branch cap kills \(s^{p-1}d_i\) after this first relation. There is no handle cap. This gives the claimed deck module \(M=H_1(F;\mathbb F_p)\), and all its powers \(s^jM\) are invariant under the actual \(B\) by genuine deck commutation.

## 2. Natural monodromy of the first and last layers

The ordinary projection of \(F^\circ\) induces a map on homology to \(H_1(S^\circ;\mathbb F_p)\). Each actual capped upper rim projects to \(p\) times its genuine lower branch meridian, hence vanishes modulo \(p\). Therefore this homology projection factors through \(M\), even though the filled surface itself need not map to the punctured base. It kills \(sM\) and, on the chosen actual covering chain, is the augmentation of coefficients \(R\to\mathbb F_p\). The images of the \(d_i\) are the vectors \(e_i-\chi_i\chi_{b_0}^{-1}e_{b_0}\), a basis of the kernel of the nonzero linear functional \(\chi:H_1(S^\circ;\mathbb F_p)\to\mathbb F_p\). The capped classes had zero augmentation. Hence this genuine map gives the natural monodromy-equivariant identification
\[
 M/sM\cong\ker\chi.
\]
The punctured base has the genuine exact sequence
\[
 0\longrightarrow\mathbb F_p^b
 \longrightarrow H_1(S^\circ;\mathbb F_p)
 \longrightarrow H_1(S;\mathbb F_p)\longrightarrow 0 .
\]
Its kernel has the actual \(b\) independent coherently oriented meridians as basis, since the original surface has a boundary component. Positivity of \(\varphi\) sends these meridians to the corresponding positive meridians in the actual permutation of branch values. Its permutation module characteristic polynomial is \(\prod_i(X^{b_i}-1)\), in any characteristic. The actual sequence with quotient \(\chi(H_1)=\mathbb F_p\) has trivial action on that one-dimensional quotient, because \(\chi\) is preserved. Thus the first quotient's characteristic polynomial is exactly
\[
 \det(XI-A)\,\frac{\prod_i(X^{b_i}-1)}{X-1}.
\]
This uses multiplicativity for genuine invariant subspaces, not complete reducibility.

For the last layer use the ordinary transfer of \(F^\circ\to S^\circ\), followed by the actual cap homology map to \(M\). At the chain level this transfer on a lower basis loop has chain \(s^{p-1}e_i\) (the sum of all its lifted edges). Its classes from the true branch meridians vanish by the actual cap relations. It therefore factors through \(H_1(S;\mathbb F_p)\). Its image is precisely \(s^{p-1}M\): the genuine handle transfers \(s^{p-1}e_i\), for the \(2h\) handles, become \(s^{p-1}d_i\) and form a basis by the displayed module; all other transfers vanish. In particular this is an isomorphism onto the last layer by the explicit basis calculation, not just from a rational transfer argument. Transfer on an ordinary finite cover is natural for a homeomorphism of the cover above its descended map, and the actual cap homology maps commute with the supplied maps. So \(s^{p-1}M\) has exactly the monodromy \(A\) under this natural identification.

## 3. Characteristic polynomial from the filtration

Every intermediate layer \(s^jM/s^{j+1}M\), \(0\le j\le p-2\), is naturally isomorphic to \(M/sM\) by multiplication by \(s^j\), because both the length-\(p\) and length-\((p-1)\) module summands survive exactly through these layers. These maps commute with \(B\). The remaining last layer \(s^{p-1}M\) has the previously identified monodromy \(A\). Multiplying the \(p-1\) identical intermediate characteristic polynomials and the one last characteristic polynomial through the true invariant filtration gives exactly the displayed formula.

The argument works for arbitrary actual preserved branch-color distribution, including \(p\) dividing some cycle lengths; it uses the deck generator and actual branched covering projection throughout, and neither semisimplicity nor any unverified simultaneous realization. In the disk case \(h=0\) the last layer is zero, recovering the earlier genuine formula. \(\square\)
