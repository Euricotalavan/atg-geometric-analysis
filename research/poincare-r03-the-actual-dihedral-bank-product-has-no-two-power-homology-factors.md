# The actual dihedral bank product has no two-power homology factors

In the genuine two-flip locus of [the low-rank dual-skeleton theorem](poincare-r03-a-low-rank-actual-dual-skeleton-gives-an-effective-dihedral-splitting-superlist.md), the two literal whole twisted-bundle bank flips \(r_A,r_B\) have a finite-order product in the orientation-preserving mapping class group, and the ambient original is an integral homology sphere. Write \(n\) for the order of that product. Then its integral homology action has exact order \(n\) and has no cyclotomic factor \(\Phi_{2^k}\) (including \(\Phi_1\)). In genus two, with the genuine earlier oriented-class stabilizer bound, this gives the necessary roster
\[
                                  n\in\{3,5,6,10\}.
\]
No existence of any row, recognition of a closed output, or global forcing of the dihedral locus is claimed.

## 1. The actual nonseparating mirror gives full rank modulo two

Let \(r\) be one of the two actual flips. Its fixed circle \(C\) is the genuine nonseparating sole vertical-annulus core; the quotient \(F=\Sigma/\langle r\rangle\) is the actual nonorientable one-boundary base, with \(\chi(\Sigma)=2\chi(F)\). Give its underlying surface a finite triangular cell decomposition with the literal mirror boundary \(C\) a subcomplex. Its lift to the surface has a pair of cells over each open nonmirror cell and one fixed cell over each open mirror cell: use the two true half-disk sectors at each mirror edge or vertex. All chain groups in this paragraph have coefficients in \(\mathbb F_2\). Put \(B_\bullet=C_\bullet(F,\partial F)\). For each relative cell of \(F\) the sum of its two physical lifts defines a chain inclusion \(s:B_\bullet\hookrightarrow C_\bullet(\Sigma)\): contributions to fixed cells occur twice and cancel. Together with inclusion of the actual fixed-cell complex \(C_\bullet(C)\) this gives the short exact sequence
\[
0\longrightarrow B_\bullet\oplus C_\bullet(C)
 \xrightarrow{(s,\iota)} C_\bullet(\Sigma)
 \xrightarrow{p} B_\bullet\longrightarrow0 ,
\]
where \(p\) sends either member of a copied cell pair to its relative cell and each fixed cell to zero. In particular \(s p=1+r\) as chain maps on the actual doubled cell marking.

The connecting class of the mod-two relative fundamental class in \(H_2(F,\partial F)\) has mirror component \([C]\ne0\) in \(H_1(C)\). Indeed lift its actual face chain by choosing one lift of each quotient face. At each true mirror edge the two adjacent lifted faces, one on each side, are exactly the two lifts of the single incident quotient face. Exactly one of them was chosen, so the lifted boundary has coefficient one at **every** actual mirror edge. It follows by exactness that \(H_1(s)\) is injective on the first summand: the only possible incoming relation from \(H_2(F,\partial F)\), which is one-dimensional, has nonzero mirror component. At degree zero, \(H_0(F,\partial F)=0\), while the true mirror \(H_0(C)\) maps isomorphically to \(H_0(\Sigma)\). Exactness therefore gives surjectivity of \(H_1(p)\). Thus
\[
       \operatorname{rank}_{\mathbb F_2}(1+r_*:H_1(\Sigma;\mathbb F_2)\to H_1(\Sigma;\mathbb F_2))
                       =\dim H_1(F,\partial F;\mathbb F_2)=g .
\]
The last equality uses \(\chi(F)=1-g\), \(H_0(F,\partial F)=0\) and its single mod-two relative top class. Since the actual quotient of the boundary is its bundle projection, the actual bank homology map satisfies \(q r_*=q\). Its kernel has dimension \(g\), so it is exactly this image modulo two.

## 2. The actual complementary Lagrangians detect a determinant obstruction

Use the complementary integral Lagrangians \(L_A,L_B\) in \(H_1(\Sigma;\mathbb Z)\) from the original integral homology-sphere Mayer–Vietoris isomorphism. The two boundary flips induce identity on the actual respective bank quotients, by the true bundle projection, so \(r_{A*}y-y\in L_A\) and analogously for \(B\). Each flip is anti-symplectic on the orientable surface and preserves its own Lagrangian. For \(x\in L_A\), isotropy gives \(\omega(r_{A*}x,y)=\omega(r_{A*}x,r_{A*}y)=-\omega(x,y)\) for all \(y\), hence \(r_{A*}x=-x\); the same applies to \(r_B\) on \(L_B\). Thus in the actual ordered \(L_A\oplus L_B\) coordinates
\[
 R_A=\begin{pmatrix}-I&U\\0&I\end{pmatrix},\qquad
 R_B=\begin{pmatrix}I&0\\V&-I\end{pmatrix}.
\]
By §1 the rectangular off-diagonal blocks here (both square of size \(g\)) have full rank modulo two. For \(T=R_AR_B\) the exact integer computation is
\[
 T+I=\begin{pmatrix}UV&-U\\V&0\end{pmatrix},\qquad
                  \det(T+I)=\det(U)\det(V)\equiv1\pmod2.
\]
One block-row swap and the sign in \(-U\) cancel. In particular no factor whose value at \(-1\) is even can occur in the monic characteristic polynomial of finite-order \(T\). For every power of two \(m=2^k\), \(\Phi_m(-1)\) is even or zero: the first two cases are \(-2,0\), and for \(k\ge2\) it is \(2\). This proves the cyclotomic exclusion.

The finite product mapping class is realized by an orientation-preserving isometry in the simultaneous Nielsen realization. Its order is visible on homology. Otherwise some nonidentity finite isometry power acts identically on \(H_1\), with Lefschetz number \(2-2g<0\); if it fixes a point its derivative is a nonidentity plane rotation so the fixed point is isolated of local index \(+1\), and if it fixes none its Lefschetz number is zero. Both contradict the negative value. Hence \(n\) is the least common multiple of the orders of the cyclotomic factors of \(T\).

For \(g=2\) the degree is four. The non-two-power indices of degree at most four are precisely \(3,5,6,10,12\) (use \(\varphi(m)\le4\)); the degrees for \(3,6\) are two, and for \(5,10,12\) are four. Thus either the degree-four polynomial is a single factor of indices \(5,10,12\), or is a product of two degree-two factors of indices \(3,6\), allowing repetitions. The already audited \(n\le4g+2=10\) bound excludes \(12\), giving the displayed necessary list.