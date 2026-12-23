# An actual mixed rank threshold forces filling and finitely many whole marked banks

Fix an actual oriented genus-\(g\ge2\) integral homology sphere Heegaard level \(A\cup_\Sigma B\). Let \(L_A,L_B\) be its two actual meridional lattices and \(\omega\) its oriented surface relation bivector. For an actual finite packet \(\mathscr P\) in the genuine common kernel, let
\[
 d=\dim_{\mathbb Q}\left\langle[\gamma]_{(2)}:\gamma\in\mathscr P\right\rangle
       \subset \bigl((L_A\wedge L_B)/\mathbb Z\omega\bigr)\otimes\mathbb Q .
\]
These are its original mixed degree-two classes, independent of the based representatives. If \(d>g^2-g\), then every genuine representative union fills the original level, and **no proper actual positive-boundary compressionbody inside either bank** kills the packet. Consequently a fixed packet on a fixed marked surface has only finitely many actual ordered marked integral homology sphere Heegaard pairs in which it lies in the common kernel with \(d>g^2-g\). The ordered pair roster can be computed from the fixed supplied surface words using the effective marked compressionbody atlas; there is no decision of equality of two packet normal closures.

The threshold is sharp in two physical senses: one and the same packet of rank \(g^2-g\) misses an essential rim and is carried in the common kernel of infinitely many distinct **whole marked** standard sphere pairs. Neither direction says that a small metric packet exists on an arbitrary original.

## 1. The actual relative compressionbody degree-two obstruction

Write \(V=H_1(\Sigma;\mathbb Q)\) and regard both bank lattices rationally, so \(V=L_A\oplus L_B\) with a perfect cross symplectic pairing by the original integral homology sphere condition. By [the true mixed degree-two computation, §1](poincare-r03-degree-two-mixed-kernel-spanning-forces-actual-filling-traces.md), every packet member is in the surface commutator group and maps to the stated mixed tensor quotient of dimension \(m=g^2-1\).

Let \(C\) be an actual compressionbody with full original marked positive boundary, occurring inside \(A\) by a handlebody filling of its negative boundaries. As usual sphere components have been capped. If \(C\) is not already a handlebody, its \(s\) genuine negative closed surfaces have positive genera \(h_1,\ldots,h_s\), with \(h=\sum h_i\ge s\ge1\). The true handle attachments from these lower surfaces show
\[
 \pi_1(C)\simeq F_{g-h}*\pi_1(\Sigma_{h_1})*\cdots*\pi_1(\Sigma_{h_s}).
\]
Indeed \(s-1\) of the connecting 1-handles join the lower components, and each remaining 1-handle adds one both to the free rank and to the upper genus beyond the total lower genus \(h\). For \(C=\Sigma\times I\) this is the same formula with \(s=1,h=g\) and no extra 1-handles. Starting from the upper surface and attaching actual compressions shows that \(p:V\to V_C=H_1(C;\mathbb Q)\) is onto. The indicated free product gives \(\dim V_C=g+h\). Moreover \(D=\ker(p)\subset L_A\) because the original boundary map to \(A\) factors through this very \(C\). Therefore \(p(L_A),p(L_B)\) are complementary subspaces of dimensions \(h,g\).

The degree-two quotient of \(\pi_1(C)\) is \(\Lambda^2 V_C/S_C\), where \(S_C\) is the span of the actual relation bivectors of the \(s\) lower surface factors. This follows from their free-product presentation: modulo third commutators all commutators are central and the only degree-two relation values are the individual lower surface relations. In particular \(\dim S_C=s\) (their supports are on distinct lower factor basis summands). The old map \(\Lambda^2V/\mathbb Q\omega\to\Lambda^2V_C/S_C\) is induced by \(\Lambda^2p\), so the restriction to the genuine mixed quotient has rank at least \(gh-s\): the image before taking the target quotient is all of \(p(L_A)\wedge p(L_B)\), of dimension \(gh\). Thus if every packet member dies in \(C\), its entire mixed span lies in a subspace of dimension at most
\[
     m-gh+s\ \le\ m-h(g-1)\ \le\ g^2-g .
\]
The proof for a \(C\) in the other original bank exchanges \(A,B\). Nothing used a replacement of the original marking, a normal-generation premise, or a hypothesis about the original distance or fundamental group.

Now use the [actual finite compressionbody atlas](poincare-r03-a-finite-packet-of-surface-loops-has-a-finite-actual-compressionbody-atlas.md) on the same supplied marked packet. Any actual killing bank is a handlebody filling of an atlas row that already kills all members. For pairs satisfying the strict mixed rank threshold, the obstruction just proved forbids a row with nonempty negative boundary. Hence each actual bank itself is one of the finitely many whole-handlebody rows, with its precise original positive marking. This proves finiteness of the ordered marked pairs, not merely finiteness up to ordinary unmarked closed homeomorphism. Moreover the [effective marked atlas](poincare-r03-the-finite-marked-compressionbody-atlas-is-effectively-constructible.md) constructs the finite list. Enumerate all ordered choices of two whole rows; retain those with unimodular original homology pairing and the stated strict rational mixed rank. The two-bank free word tests and integer homology matrix test are explicit in these finite marked handlebodies. The degree-two rank is computed in the genuine marked surface presentation using the signed exponent pair values in \(\Lambda^2V/\mathbb Q\omega\). This gives an exact finite roster, with possible harmless duplicate copies of the same marked row. No mapping-class orbit matching to a separate supplied splitting is needed for this fixed-surface roster.

## 2. No essential witness can miss a packet above the threshold

If an actual essential simple rim misses a simultaneous representative union, every packet loop is carried by a component of the true cut level. Its original homology is zero, and the actual component abelianization injects into the original homology. Thus its degree-two bivector lies in the exterior square of that component's image, modulo the old surface relation. This is the same physical cut argument as in the [filling theorem, §2](poincare-r03-degree-two-mixed-kernel-spanning-forces-actual-filling-traces.md); no shortest representatives are assumed.

Put \(E=L_A\) and identify \(L_B=E^*\) by the actual cross pairing. In the contraction-operator convention for bivectors, a mixed class is represented by
\[
 T_X=\begin{pmatrix}X&0\\0&X^{\mathsf T}\end{pmatrix},\qquad X\in\operatorname{End}(E),
\]
with the genuine surface relation a scalar identity. If the witness is nonseparating, put \(b=(u,v)\ne0\) for its homology vector. The cut-level image is \(b^\perp\); a bivector carried there has contraction operator killing \(b\). Allowing the scalar representative change shows that \(b\) must be an eigenvector of \(T_X\). This gives \(Xu=\rho u\), \(vX=\rho v\) with the same scalar. In a pure case one asks that a specified vector or covector line is preserved, which has codimension \(g-1\) in the space of matrices. In a mixed case, already the condition \(Xu\in\mathbb Q u\) has codimension \(g-1\). Scalar matrices satisfy these conditions, so this lower bound on codimension remains after taking the genuine mixed quotient.

If the witness is separating, let \(P\) be the symplectic self-adjoint projection to the homology of one real cut side, along the orthogonal other side. The two sides have positive genus. A bivector carried on either side has operator preserving both subspaces, so its operator commutes with \(P\), as does every allowed scalar shift. Write
\[
 P=\begin{pmatrix} A_0&B_0\\ C_0&A_0^{\mathsf T}\end{pmatrix}.
\]
The off-diagonal blocks \(B_0,C_0\) are skew-symmetric by symplectic self-adjointness. If \(B_0\ne0\), the commuting condition implies \(XB_0-B_0X^{\mathsf T}=0\). The map \(X\mapsto XB_0-B_0X^{\mathsf T}\) has image dimension \(r(2g-r+1)/2\), where \(r=\operatorname{rank} B_0\) is even and at least two. To see this, choose paired bases in \(E,E^*\) putting \(B_0\) in an invertible skew first \(r\)-block and zero elsewhere. Then \(M=XB_0\) ranges over all matrices with last \(g-r\) columns zero; the equation is \(M+M^{\mathsf T}=0\). The symmetrized images are exactly the symmetric matrices zero on the bottom-right \((g-r)\)-square, giving the displayed dimension. It is at least \(2g-1\). If \(C_0\ne0\) the same argument applies to \(X^{\mathsf T}\). If both vanish, \(A_0\) is an idempotent of rank \(k\in\{1,\ldots,g-1\}\) since \(P\) projects to a proper positive-genus side. Its commutant has codimension \(2k(g-k)\ge2g-2\) from the two off-diagonal blocks between its image and kernel. All of these linear restrictions again contain the scalar line.

In every case, a missed essential rim puts the full mixed packet in a subspace of dimension at most \(m-(g-1)=g^2-g\), contradiction at the strict threshold. This conclusion applies to the representative union in any simultaneous placement of the original free classes.

## 3. The threshold and the failure of marked finiteness below it are genuine

Take the physical standard sphere splitting with its actual opposite torus blocks \(x_i,y_i\), with the \(x_i\) meridians in \(B\) and \(y_i\) meridians in \(A\), all based using genuine common block access stems. Keep the fixed surface packet
\[
            \mathscr P_0=\{[x_i,y_j]:\,1\le i\le g,\ 1\le j<g\}.
\]
These actual common-kernel classes give \(g(g-1)\) independent mixed elementary tensors, since the one old relation has a nonzero coordinate in the omitted \(y_g\) column. Their actual representatives use only the accessed \(x_g\) generator, not \(y_g\), in the last torus block. A parallel of \(x_g\) on the opposite side from the access stem misses the entire representative union, giving a true essential witness. Alternatively all members die already in the true marked \(A\)-compressionbody obtained by cutting on its first \(g-1\) disk rims, whose only negative surface is the actual last torus.

Keep this marked positive compressionbody and the whole named \(B\)-bank fixed. On the actual lower torus fill \(A\) by the primitive meridian \(y_g+n x_g\) for every integer \(n\), in the induced real torus basis. This is the actual standard connected sum in the first \(g-1\) blocks and a genus-one gluing on the last block with opposite meridian \(x_g\) and determinant of absolute value one. That last pair intersects once and gives \(S^3\), so all these closed pairs are genuine standard sphere splittings, without using general simply connected recognition. The original marked \(A\)-meridional lattices
\[
    \langle y_1,\ldots,y_{g-1},\,y_g+n x_g\rangle
\]
are pairwise different, distinguishing their whole marked banks. The fixed classes still die in both actual banks, and have the same mixed dimension \(g(g-1)\): the retained column generators are unchanged and \(x_g\wedge(y_g+n x_g)=x_g\wedge y_g\), so the omitted coefficient of the old relation is still nonzero. This proves sharpness for both assertions on the original marked surface.
