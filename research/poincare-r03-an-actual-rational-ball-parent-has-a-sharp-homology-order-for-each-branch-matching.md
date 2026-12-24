# An actual rational ball parent has a sharp homology order for each branch matching

Let \(P\) be an actual compact connected oriented rational homology handlebody, with sole boundary \(F\) of genus \(g\ge2\) and a supplied locally standard PL orientation-preserving involution with true ball quotient and hyperelliptic boundary. The actual interior branch set may have closed components. Set \(G=H_1(P;\mathbb Z)\), \(T=\operatorname{Tor}G\), \(i:H_1(F;\mathbb Z)\to G\), and
\[
 K=\ker\bigl(H_1(F;\mathbb Z)\longrightarrow G/T\bigr),\qquad
 T_0=i(K)=T\cap i\bigl(H_1(F;\mathbb Z)\bigr).
\]
For any genuine genus-\(g\) handlebody cap giving a rational homology sphere \(M\), the inclusion of \(P\) embeds \(T\) in \(H_1(M;\mathbb Z)\) and \(|H_1(M;\mathbb Z)|\) is a multiple of \(|T|\,|T_0|\).

Fix any actual opposite matching of the \(2g+2\) boundary branch points, and let \(L_{\mathrm{mat}}\subset H_1(F;\mathbb F_2)\) be its actual mod-two meridian lattice described below. Put \(s=\dim_{\mathbb F_2}(\overline K\cap L_{\mathrm{mat}})\). Among equivariant caps with ball quotient, this exact matching, and rational homology sphere output, the minimum order is
\[
                         |T|\,|T_0|\,2^s.
\]
It is attained by an actual equivariant trivial-tangle cap, and every order in this class is divisible by that number. There always exists an actual matching with \(s=0\), so the unrestricted minimum over all genuine handlebody caps is also attained equivariantly. Nothing here requires free integral homology, an absence of interior branch circles in \(P\), or any simple connectivity.

## 1. The actual boundary lattice and its integral index

Orient \(F\) as the boundary of \(P\). By Euler characteristic and the rational-handlebody hypothesis, \(H_2(P;\mathbb Q)=0\), hence \(H_2(P;\mathbb Z)=0\) by orientable Poincaré–Lefschetz duality and freeness of \(H^1(P,F;\mathbb Z)\). The exact sequence of the actual pair gives
\[
 0\longrightarrow H_2(P,F;\mathbb Z)\longrightarrow H_1(F;\mathbb Z)
       \xrightarrow{i}G\longrightarrow H_1(P,F;\mathbb Z)\longrightarrow0.
\]
The last map onto \(H_1(P,F)\) uses that \(F,P\) are connected. Duality and the universal coefficient sequence identify \(H_1(P,F;\mathbb Z)\cong H^2(P;\mathbb Z)\cong\operatorname{Ext}(G,\mathbb Z)\), of order \(|T|\). If \(J=i(H_1(F;\mathbb Z))\) and \(J_f\) is its projection to \(G/T\), then
\[
          |T|=[G:J]=|T/T_0|\,[G/T:J_f],
          \qquad\text{so}\qquad [G/T:J_f]=|T_0|.
\]
The kernel \(K\) is primitive of rank \(g\) and Lagrangian: over \(\mathbb Q\) it is the half-boundary kernel, equal to its symplectic annihilator by duality; primitiveness is the kernel of a map to a free group. Choose an integral symplectic basis \(a_i,b_i\) of \(H_1(F;\mathbb Z)\) with \(K=\langle a_i\rangle\). The projections of the \(i(b_i)\) form a basis of \(J_f\).

Let the actual cap meridian lattice \(L\) have a basis of columns \(\binom{A}{Q}\) in these coordinates. Because \(H_1(F)\) surjects on the handlebody homology, actual Mayer–Vietoris gives \(H_1(M;\mathbb Z)=G/i(L)\). This is finite precisely when \(Q\) has full rank, in which case the free projection on \(i(L)\) injects and so \(i(L)\cap T=0\). Therefore \(T\) embeds and
\[
                |H_1(M;\mathbb Z)|=|T|\,|T_0|\,|\det Q|.
\]
In particular these two torsion factors measure the actual \(P\), not a replacement surface or an unmarked auxiliary filling.

## 2. Identify every real matching and realize its exact minimum

Let \(B\subset S^2=F/\tau\) be the actual boundary branch set. The cellular transfer sequence of [the equivariant cap theorem, §1](poincare-r03-an-actual-hyperelliptic-ball-parent-has-an-equivariant-integral-homology-sphere-cap-whenever-it-has-one.md#1-the-actual-mod-two-cover-and-the-first-cap) applied to the boundary gives a surjection \(H_1(S^2,B;\mathbb F_2)\to H_1(F;\mathbb F_2)\) with one-dimensional kernel: \(H_2(F)\to H_2(S^2)\) is zero mod two by degree two, and \(H_1(S^2)=0\). Via the relative boundary map \(H_1(S^2,B)\cong \{x\in\mathbb F_2^{2g+2}:\sum x_i=0\}\), that kernel is the line of all ones. Indeed every permutation of the true marked endpoints is realized by a homeomorphism of the sphere, lifts to \(F\) by uniqueness of the punctured-sphere character, and commutes with transfer. The only nonzero vector fixed by all permutations is \(\mathbf1\). In this resulting quotient \(V=\mathbf1^\perp/\langle\mathbf1\rangle\), a pair vector \(e_i+e_j\) is the doubled actual boundary arc between those endpoints. The symplectic form is the dot product on the quotient: an interior arc crossing lifts twice, while a shared single endpoint gives one transverse crossing in the local branch coordinate \(z\mapsto z^2\) (choose distinct rays). Equal pairs have zero self-intersection and the pair vectors span; this verifies the full form.

Any genuine handlebody cap with a locally standard ball quotient has no closed branch components of its own: the same actual transfer calculation gives \(\dim H_1(H;\mathbb F_2)=g+c_H\), and a genus-\(g\) handlebody has dimension \(g\). Naturality of transfer from the actual pair \((S^2,B)\) to the actual cap ball and its branch arcs identifies the boundary-to-cap homology map with summing the two endpoint coordinates on each matched strand. In detail the target relative \(H_1\) is the reduced \(H_0\) of its branch arcs, and transfer there is an isomorphism. Thus the true kernel is the span of the pair vectors of this matching modulo \(\mathbf1\); it is precisely \(L_{\mathrm{mat}}\). This does not require that an arbitrary such cap's arcs are trivial. For the constructions here each chosen matching can be realized by genuine trivial arcs in the second ball and their cover is a handlebody, with the actual oriented equivariant boundary gluing as in the cited cap theorem. Its branch endpoint positions are physically the chosen ones.

For any equivariant cap with this matching, \(\overline L=L_{\mathrm{mat}}\). In the coordinates of §1, \(\overline Q\) therefore has nullity \(s\), so \(2^s\mid\det Q\) if the determinant is nonzero, by Smith normal form. To attain equality, change the basis of \(K\) integrally, with dual change in the \(b_i\)'s, so that the first \(s\) reduced \(a_i\)'s span \(I=\overline K\cap L_{\mathrm{mat}}\). This uses surjectivity of \(\operatorname{GL}_g(\mathbb Z)\to\operatorname{GL}_g(\mathbb F_2)\). The remaining part of \(L_{\mathrm{mat}}\) in \(I^\perp/I\) is a symmetric graph over the final \(g-s\) \(b\)-coordinates by isotropy and dimension. Lift that graph block to an integral symmetric matrix \(S_*\). Take the candidate lattice on \(F\) with basis
\[
 a_i+2 b_i \quad(1\le i\le s),\qquad
 b_j+\sum_{k>s}(S_*)_{kj}a_k\quad(s<j\le g).
\]
These columns give a primitive Lagrangian (a direct sum of primitive two-coordinate columns and an integral symmetric graph), have exactly the prescribed mod-two reduction, and have determinant \(2^s\) on the \(b\)-projection. The integral level-two symplectic comparison and actual pure braid lift in [the cap theorem, §2](poincare-r03-an-actual-hyperelliptic-ball-parent-has-an-equivariant-integral-homology-sphere-cap-whenever-it-has-one.md#2-realize-the-integral-correction-without-changing-the-branch-pairing) apply to any two primitive Lagrangians of equal reduction. Apply them to this lattice and the reference actual trivial-tangle cap: the lift commutes with the actual involution and fixes each old quotient endpoint, so the physical matching and ball quotient are unchanged. The proof of that comparison on \(F\) has no torsion-free assumption on \(H_1(P)\). This gives the sharp order for every matching, including the two extreme values of \(s\).

## 3. Some actual matching needs no extra power of two

The inverse image \(C\) of \(\overline K\) in \(\mathbf1^\perp\subset\mathbb F_2^{2g+2}\) is a self-dual subspace for the ordinary dot product: it is isotropic, has dimension \(g+1\), and contains \(\mathbf1\). Put \(m=g+1\). Choose \(m\) coordinate positions giving an information set for \(C\) (a nonsingular generator minor), and reorder them first. The actual point labels are not forgotten; only their order is changed. Write \(C=\{(x,A x):x\in\mathbb F_2^m\}\). Isotropy gives \(A^{\mathsf T}A=I\), and \(A\mathbf1=\mathbf1\). For a matching between the two ordered halves given by an \(m\)-coordinate permutation matrix \(P_*\), its pair span is \(\{(P_* y,y):y\in\mathbb F_2^m\}\). Thus its intersection with \(C\) has the dimension of \(\operatorname{Fix}(A P_*)\).

Start with any such permutation and put \(Q_*=A P_*\). If its fixed space has dimension greater than one, it contains a vector \(u\) with unequal coordinates at some \(i,j\). Put \(\ell=e_i+e_j\) and let \(S_{ij}=I+\ell\ell^{\mathsf T}\) be that transposition. Since \(Q_*\) is orthogonal,
\(\operatorname{im}(Q_*-I)=\operatorname{Fix}(Q_*)^\perp\), whereas \(Q_*\ell\) pairs nontrivially with \(u\), so it is not in that image. The equation \(Q_* S_{ij}z=z\) is
\[
                 (Q_*-I)z=(z\cdot\ell)Q_*\ell.
\]
It is equivalent to \(z\in\operatorname{Fix}(Q_*)\cap\ell^\perp\), of dimension one less. Replace \(P_*\) by \(P_*S_{ij}\) and repeat; the all-ones vector remains fixed, so the process ends with fixed space exactly \(\langle\mathbf1\rangle\). The final permutation gives an actual matching of the same true marked endpoints, and its lattice intersects \(\overline K\) trivially after quotienting by \(\mathbf1\). Therefore its \(s\) is zero and §2 gives the claimed unrestricted minimum, by an actual equivariant cap.
