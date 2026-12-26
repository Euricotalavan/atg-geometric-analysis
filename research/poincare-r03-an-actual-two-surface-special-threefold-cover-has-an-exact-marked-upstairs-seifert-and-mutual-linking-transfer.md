# An actual two-surface special threefold cover has an exact marked upstairs Seifert and mutual-linking transfer

**R589 — true linking in the fixed integral homology sphere source, not merely a lower matrix.** Supply any actual connected two-connected-surface special simple threefold cover \(Q\to P=S^3_{\rm known}\), with actual closed oriented integral homology sphere \(Q\), whose two actual disjoint connected orientable splitting surfaces \(F_A,F_B\) have distinct transposition labels and arbitrary nonempty boundaries. Give their true core-cycle bases in \(P\), their oriented normal sides, and their true positive push-off Seifert matrices \(M_A,M_B\). Let \(L\) be their genuine signed cross-linking matrix, and write
\[
 A=M_A+M_A^{\mathsf T},\quad B=M_B+M_B^{\mathsf T},\qquad
 C=\begin{pmatrix}A&L\\L^{\mathsf T}&B\end{pmatrix},\qquad
 C^{-1}=\begin{pmatrix}P_A&U\\U^{\mathsf T}&P_B\end{pmatrix}.
\]
The actual coupled matrix \(C\) is unimodular by the true reflected special-cover cut theorem, so all its inverse blocks are integral. The actual singleton copies \(F_A^\uparrow,F_B^\uparrow\subset Q\) are unchanged degree-one copies of the respective true lower splitting surfaces, in their genuine singleton thickenings. Their disjoint actual boundary union is the full singleton pseudobranch of the supplied cover. Transport the actual core cycles and the given oriented normal sides by those actual singleton identifications. Then their **actual** upstairs positive-push-off matrices and actual cross-linking matrix, in those same transported bases and measured by integer linking in the actual oriented \(Q\), are exactly
\[
 \boxed{
 \begin{aligned}
 \widehat M_A&=M_A-LP_B L^{\mathsf T},\\
 \widehat M_B&=M_B-L^{\mathsf T}P_A L,\\
 \widehat L&=-L U^{\mathsf T}L.
 \end{aligned}}                                                  \tag{1}
\]
These formulas concern actual embedded surface cycles and their signed linkings, not just presentations equivalent by arbitrary basis changes. They do not infer parallelism or disk-bounding of the true lifted boundaries from this algebra.

## 1. The genuine marked complement of the two singleton surfaces

Use the [actual special-cover cut and coupled integral matrix theorem, §§1–2](poincare-r03-every-actual-integral-homology-sphere-has-a-two-surface-special-cover-cut-and-an-exact-symmetric-coupled-seifert-matrix.md). Choose the genuine product thickenings \(H_A,H_B\) of the two surfaces in \(P\), with the slight extension beyond their actual boundary curves and physical outer boundaries. Their common exterior is \(X=P-\operatorname{int}(H_A\cup H_B)\). The supplied \(Q\) is the genuine three-bank assembly of the two different slit labels: there are three actual copies of \(X\) with two genuine reflected boundary products joining them in a path. The two actual path ends have their respective unchanged singleton caps: one cap of type \(A\) and one of type \(B\). The actual singleton surfaces in those caps are \(F_A^\uparrow,F_B^\uparrow\); the actual degree-one covering maps on the caps provide their marked homeomorphisms to the given lower \(H_A,H_B\). In particular the real positive normal side of each singleton surface is the transported genuine original normal side. Deleting the interiors of those two actual singleton thickenings from \(Q\) leaves the true three-\(X\) path with its remaining two genuine reflected products; it has one actual \(A\)-boundary at one end, and one actual \(B\)-boundary at the other.

Index the three genuine exterior copies by \(0,1,2\) from the actual missing singleton \(A\)-cap to the missing singleton \(B\)-cap. The connecting boundary labels are \(B\) from copy \(0\) to copy \(1\), and \(A\) from copy \(1\) to copy \(2\). In each copy use the exact original integral meridian bases \(x_{A,j},x_{B,j}\), in vector form indexed by the actual core-cycle bases. These are the true lower linking-functional coordinates on \(H_1(X;\mathbb Z)\) used in that previous cut theorem. The core push-off/meridian basis on every actual boundary, and the genuine reflected maps, retain their exact supplied physical markings. The genuine meridian relations are
\[
          x_{B,1}=-x_{B,0},\qquad x_{A,2}=-x_{A,1}.
\]
Define the two genuine end boundary-meridian vectors \(z_A=x_{A,0}\), \(z_B=x_{B,2}\), and keep the two remaining inner meridian vectors \(b=x_{B,0}\), \(\nu=x_{A,1}\). The \(z_A,z_B\) are the actual marked meridian classes on the true boundaries where the original unchanged singleton caps have just been removed.

The actual ordinary Mayer–Vietoris relations on the reflected push-offs now read, in the indicated vector coordinates,
\[
  \begin{pmatrix} B&-L^{\mathsf T}\\-L&A\end{pmatrix}
   \binom{b}{\nu}
       =\binom{-L^{\mathsf T}z_A}{L z_B}.                          \tag{2}
\]
For specificity, along the true \(B\)-edge the positive-side \(B\)-push-offs in copy \(0\) and reflected negative-side push-offs in copy \(1\) have respective own blocks \(M_B,M_B^{\mathsf T}\), and actual cross linking to \(x_{A,0},x_{A,1}\) unchanged by the push direction. Taking their signed difference with \(x_{B,1}=-b\) gives \(B b+L^{\mathsf T} z_A-L^{\mathsf T}\nu=0\). Along the genuine \(A\)-edge the same calculation with own blocks \(M_A,M_A^{\mathsf T}\) and \(x_{A,2}=-\nu\) gives \(A\nu-L b-L z_B=0\). These are all the remaining actual boundary-basis relations; no pairing of two independently chosen ambient exteriors is used. The incidence graph of these connected three pieces is a path, so the actual zeroth-homology part of Mayer–Vietoris adds no graph generator.

The matrix on the left of (2) is just \(C\) with its two block axes swapped and one sign reversed, hence is integrally invertible. Its actual inverse in these coordinates is
\[
                 \begin{pmatrix}
                    P_B&-U^{\mathsf T}\\-U&P_A
                  \end{pmatrix}.
\]
Therefore the following identities hold in the actual ordinary \(H_1\) of this genuine common upstairs exterior:
\[
         b=-P_B L^{\mathsf T}z_A-U^{\mathsf T}L z_B,\qquad
         \nu=U L^{\mathsf T}z_A+P_A L z_B.                          \tag{3}
\]
Integral elimination leaves \(z_A,z_B\) as a free basis of that actual group, with no hidden index.

Crucially these two free coordinate bases are the true **upstairs linking-functional dual bases**, not just any free algebraic coordinates. In each unchanged singleton cap the original chosen meridian classes bound the original actual (possibly integral-combination) disk chains of the corresponding genuine handlebody, whose signed intersections with the chosen oriented core-cycle basis are the dual integral coordinates. Their actual transported disk chains in \(Q\) have the same signed local intersections with the transported actual core cycles, because the singleton homeomorphisms preserve the ambient orientation and the indicated genuine product marks. They miss all actual cycles of the other cap, since the two singleton caps are disjoint. Integer linking in an actual integral homology sphere is measured by these ordinary oriented bounding-chain intersections. Thus the linking of any real exterior cycle with the actual core cycles of these two caps is read in the corresponding \(z_A,z_B\) coordinates with the same signs, by the just-proved free basis identification. This justifies using the physical markings of (3) to compute actual upstairs linkings even without a prior sphere recognition of \(Q\).

## 2. True signed positive and mutual pairing values upstairs

Write \(c_{A,j}^\uparrow,c_{B,k}^\uparrow\) for the actual transported core-cycle bases. The actual positive push-off of \(c_{A,j}^\uparrow\) through its untouched singleton cap, expressed on its true outer boundary in the end exterior copy \(0\), has genuine original coordinates
\[
  [(c_{A,j}^\uparrow)^+]
     =\sum_k(M_A)_{kj}\,z_{A,k}+\sum_\ell L_{j\ell}\, b_\ell .
\]
Substitute the actual relation (3). The coefficient of \(z_{A,k}\) is exactly the \((k,j)\) entry of \(M_A-LP_B L^{\mathsf T}\), using symmetry of the actual inverse block \(P_B\). The coefficient of \(z_{B,k}\), equivalently the true linking with the other singleton core cycle \(c_{B,k}^\uparrow\), is the \((j,k)\) entry of \(-LU^{\mathsf T}L\). A push-off from the actual \(A\)-surface changes no linking with the genuine disjoint \(B\)-surface, so this mixed value is the actual cross-linking of the two original transported core cycles themselves.

Similarly the actual positive push-off of \(c_{B,j}^\uparrow\), read at its true boundary in copy \(2\), has exact original coordinates
\[
 [(c_{B,j}^\uparrow)^+]
    =\sum_k(M_B)_{kj}\,z_{B,k}-\sum_\ell L_{\ell j}\,\nu_\ell .
\]
Use (3) again. Its own \(z_B\) coordinates give exactly \(M_B-L^{\mathsf T}P_A L\) in the indicated column convention, and its cross pairing is the transpose of \(-LU^{\mathsf T}L\), in accord with oriented integer linking symmetry. This proves all formulas (1) in the genuine specified bases. No operation has altered either actual singleton cap or its core cycles.

As a consistency identity, put \(S=\operatorname{diag}(A,B)\) and \(K=\begin{psmallmatrix}0&L\\L^{\mathsf T}&0\end{psmallmatrix}\). The actual uppercase symmetrized Seifert pairings \(\widehat A,\widehat B\) on each singleton surface and the actual mixed linking of (1) satisfy
\[
 \begin{pmatrix}\widehat A&2\widehat L\\2\widehat L^{\mathsf T}&\widehat B\end{pmatrix}
      =S-2K C^{-1}K
      =(S+2K) C^{-1}(S-K).
\]
Indeed \(C=S+K\), and expansion of the last expression gives \(C-K-2K C^{-1}K=S-2K C^{-1}K\). Both \(C^{-1}\) and \(S-K\) are integral unimodular, the latter by a sign change on one entire block of \(C\). This is an integral identity consistent with the earlier actual ordinary double regular-closure homology register. The actual value statement above is stronger than just this equivalence of presentation matrices.

## 3. Actual annulus framing and individual boundary linking

If the actual first slit is an annulus, write \(A=[a]\), \(d=\det B\), \(D=\det C=\pm1\). The inverse cofactor entry is \(P_A=Dd\), and the actual block equations from \(CC^{-1}=I\) give
\[
                     aDd+L U^{\mathsf T}=1,\qquad aU+LP_B=0 .
\]
Consequently the true upstairs annulus framing and companion symmetrization and cross-linking specialize to
\[
 \boxed{
 \widehat a=a(3-2Dad),\qquad
 \widehat B=B-2D d L^{\mathsf T}L,\qquad
 \widehat L=(Dad-1)L .
 }                                                               \tag{4}
\]
Here \(\widehat a/2\) is the actual upstairs self-linking of the chosen oriented annulus core with its true parallel-framing push-off; if instead its two boundary curves are oriented by the opposite surface-boundary directions, their mutual signed linking differs by the corresponding orientation sign. The matrix \(\widehat B\) agrees with the independently derived [actual annular seam cap matrix](poincare-r03-an-actual-annular-special-cover-seam-cap-has-an-exact-integral-homology-matrix-and-a-three-primary-invariance-obstruction.md) for the genuine double branch retaining only the actual companion boundary link.

Moreover \(a\) is even. Nonsingularity of the actual alternating mod-two coupled form forces its full size even, so the size of \(B\) here is odd. Its own even symmetric matrix therefore has even determinant \(d\) (including zero). The integer scaling factor \(Dad-1\) in (4) is thus congruent to \(-1\) modulo four and cannot vanish. In particular in the true contact-three two-unlink pullback row, [the actual companion-boundary register](poincare-r03-an-actual-three-contact-unlink-disk-forces-the-companion-to-have-two-boundaries-and-odd-annulus-core-linking.md) gives two true companion boundary curves with odd signed linking with the actual lower annulus core in \(P\). Apply (4) to their true homology vectors on the actual companion surface. It proves that each has odd signed linking also with the **actual upstairs** annulus core in \(Q\), and specifies the exact signed multiplier in the transported orientation. This transfers actual lower linking to actual upstairs linking only in the stated physical special-cover construction; it neither supplies a low-contact pullback row nor changes the link to a pair of parallel components merely from this arithmetic. \(\square\)