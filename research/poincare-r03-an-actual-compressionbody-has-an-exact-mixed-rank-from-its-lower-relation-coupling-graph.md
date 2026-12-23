# An actual compressionbody has an exact mixed rank from its lower-relation coupling graph

Fix an actual integral homology sphere Heegaard splitting \(M=A\cup_\Sigma B\) of genus \(g\ge2\). Keep a genuine compressionbody \(C\) in \(A\) with positive boundary the same marked \(\Sigma\), whose true negative boundaries are filled by actual handlebodies to give \(A\). Assume its genuine negative components have positive genera \(h_1,\ldots,h_s\), with \(s\ge1\) and \(h=\sum_i h_i\). Write \(L_A,L_B\) for the original complementary rational meridian lattices. There is an intrinsic graph on the actual negative components, defined below from their original opposite-bank homology. If it has \(c\) components, then the genuine degree-two map from the original mixed quotient to the true \(\pi_1(C)\) has rank exactly
\[
                                  gh-c .
\]
In particular, a packet killed in this actual \(C\) has mixed rank at most \(g^2-1-gh+c\). This refines [the lower bound \(gh-s\)](poincare-r03-an-actual-mixed-rank-threshold-forces-filling-and-finitely-many-whole-marked-banks.md), with equality \(gh-s\) exactly when there are no cross-component couplings. The exact kernel is also described below. If all the actual lower components are tori, the graph is precisely the graph of nonzero pairwise linking of the actual filled core link in the original \(M\). No geometric splitting of that link follows from absent edges.

## 1. The genuine reduced surface homology and its uniquely coupled blocks

Use \(V=H_1(\Sigma;\mathbb Q)\), \(p:V\to V_C=H_1(C;\mathbb Q)\), and \(D=\ker p\subset L_A\). Let \(V_-\) be the image of the direct sum of the actual lower-surface first homology in \(V_C\). Choose on each lower component the orientation of its actual filling handlebody boundary, thus agreeing with the orientation transported from the original positive level through the product pieces.

The co-core model of the actual compressionbody identifies
\[
 D^\perp/D\ \cong\ V_-=\bigoplus_{i=1}^{s} V_i
\]
symplectically, where each \(V_i\) carries the actual oriented lower surface pairing. One way to read the identification is to choose a spanning tree among the genuine 1-handles joining the lower product components. The other \(g-h\) co-core classes give the compression kernel and have actual transverse dual classes supplying the free first homology of \(C\); the tree joins lower pieces without adding first homology. Representatives of lower surface classes can be carried up in the true products off the finitely many feet. They give the original lower pairings, pair to zero with every genuine co-core, and generate the actual lower summands in \(V_C\). Together with the compression kernel these classes exhaust its orthogonal space by the dimension count. This identifies \(V_-\) by the original markings, independently of the chosen joining tree.

Let \(A_i\subset V_i\) be the meridional Lagrangian of its true filling handlebody. These classes can be carried up off the handle feet and cap by actual disks into \(A\). Hence \(A_0=p(L_A)=\bigoplus_i A_i\): their independent images have dimension \(h\), which is the dimension of \(p(L_A)\) since \(\dim D=g-h\). The space \(F=p(L_B)\) meets \(V_-\) in
\[
 B_0=p(L_B\cap D^\perp).
\]
It is a Lagrangian complement of \(A_0\) in \(V_-\): \(p\) is injective on \(L_B\), the perfect old cross pairing makes \(L_B\cap D^\perp\) have dimension \(h\), and the symplectic reduction preserves its isotropy. In the full \(V_C\), \(F\) and \(A_0\) are complementary.

Take any product lower Lagrangian complement \(B_*=\bigoplus_i B_i\) to \(A_0\) in \(V_-\), with \(B_i\subset V_i\). Pairing identifies \(B_*\) with \(A_0^*\). In this genuine decomposition \(B_0\) is the graph of a symmetric map \(S:B_*\to A_0\): if \(\widehat b=b+Sb\) and \(\widehat b'=b'+Sb'\) are its lifts, their zero symplectic intersection says exactly that the bilinear form represented by \(S\) is symmetric. Join two distinct labelled components \(i,j\) when the \(ij\) block of \(S\) is nonzero. Symmetry makes this an undirected graph. Changing \(B_*\) to any other product complement changes the graph map only by a block-diagonal symmetric translation, when both complements are identified with \(A_0^*\) by pairing. Changing the lower bases conjugates the individual cross-block pairing by invertible coordinate changes on its two indicated blocks and preserves being zero. Thus the graph is intrinsic to the old banks and the actual marked \(C\).

## 2. Exact rank and the whole linear kernel

The real group presentation of \(C\) is the free product of the \(s\) closed lower surface groups with a free group of rank \(g-h\), by the same actual 1-handle construction. Its degree-two rational quotient is therefore
\[
 \Lambda^2 V_C\big/\langle\omega_1,\ldots,\omega_s\rangle ,
\]
where \(\omega_i\) is the actual relation bivector of the indicated lower surface; the relations are independent by their real disjoint supports. Indeed the two-step nilpotent presentation has central commutators, and its only original relators are those lower surface words. The genuine original mixed image before passage to that quotient is \(A_0\wedge F\), of dimension \(gh\). An element of \(\Lambda^2 V_-\) lies in \(A_0\wedge F\) only through \(A_0\wedge (F\cap V_-)=A_0\wedge B_0\): choose a complement to \(B_0\) in \(F\) and use the direct-sum exterior basis. So the relation intersection is entirely computed in the genuinely reduced space.

Choose paired lower bases \(a_{i,k},b_{i,k}\) of \(A_i,B_i\). Up to a common surface convention the actual relations are \(\omega_i=\sum_k a_{i,k}\wedge b_{i,k}\). Write \(\widehat b_{i,k}=b_{i,k}+Sb_{i,k}\in B_0\). In
\[
 \sum_i\lambda_i\omega_i
 =\sum_{i,k}\lambda_i a_{i,k}\wedge\widehat b_{i,k}
  -\sum_{i,k}\lambda_i a_{i,k}\wedge S b_{i,k},
\]
the last sum is the complete \(A_0\wedge A_0\) part. Its part within \(A_i\wedge A_i\) is zero by symmetry of the diagonal block. For distinct \(i,j\), symmetric cross entries give opposite orientations to the same wedge \(a_{i,k}\wedge a_{j,l}\); its coefficient is the original cross-block coefficient times \(\lambda_i-\lambda_j\), up to the one common orientation sign. Since distinct block-pair wedge spaces are independent, the pure part vanishes exactly when \(\lambda_i\) is constant on each graph component. The intersection of the actual relation span with \(A_0\wedge F\) thus has dimension exactly \(c\). The old surface relation maps to the sum of the lower ones (equivalently the all-equal coefficient vector in this computation), so quotienting its original scalar line is already accounted for. This proves the asserted rank \(gh-c\).

For an exact kernel description, identify the old mixed quotient with \(\operatorname{End}(L_A)/\mathbb Q I\) by the real cross pairing \(L_B=L_A^*\), and write \(r:L_A\to A_0=L_A/D\). A mixed representative \(X\) maps before taking lower relations to the tensor corresponding to \(rX:L_A\to A_0\). For a component \(J\) of the graph, the surviving mixed lower relation \(\sum_{i\in J}\omega_i\) corresponds to the projection onto \(\bigoplus_{i\in J}A_i\) composed with \(r\): its covectors \(\widehat b_{i,k}\) are dual to the actual \(a_{i,k}\) on the reduced space and vanish on \(D\) in the old space. Therefore the kernel consists exactly of the \(X\) preserving \(D\) whose induced map on \(L_A/D\) is scalar on each one of those actual direct-sum blocks, with no interblock terms, modulo the original scalar line. For a whole untouched lower torus this gives the actual single covector-line stabilizer of the critical case, but no one-torus assumption enters the calculation.

## 3. Actual core linking when the genuine lower components are tori

If all the lower pieces are tori, their genuine filling handlebodies are solid tori \(V_i^{\mathrm{fill}}\). Let \(K_i\) be their actual oriented cores. The same \(N=C\cup_\Sigma B\) is the real exterior of this actual link in the original integral homology sphere. Its \(H_1\) is \(V_C/F\), by Mayer–Vietoris for the original positive boundary. This quotient has basis the true meridians \(\mu_i\): they are the basis of \(A_0\) coming from the actual negative meridian disks; equivalently this is the integral meridian basis of a link exterior in an integral homology sphere. On each genuine torus choose \(\lambda_i\) the preferred longitude with the oriented core direction, and orient \(\mu_i\) to link its core by \(+1\). The actual ordered pair has positive intersection on the oriented boundary of its solid torus, as required for the lower symplectic marking. The \(\lambda_i\) give a true product complement \(B_*\). In the exterior,
\[
 [\lambda_i]=\sum_{j\ne i}\operatorname{lk}_M(K_i,K_j)[\mu_j],
\]
because the coordinates of a cycle in the actual meridian basis are its linking numbers with the actual components, and each preferred longitude has own linking zero. Therefore the old \(B_0\), the kernel of this quotient restricted to \(V_-\), is the graph of the matrix with \(ij\)-entry \(-\operatorname{lk}_M(K_i,K_j)\) and zero diagonal in these true preferred bases. This gives the exact linking graph with the genuine original core labels. Vanishing of its entries is only an algebraic linking condition.
