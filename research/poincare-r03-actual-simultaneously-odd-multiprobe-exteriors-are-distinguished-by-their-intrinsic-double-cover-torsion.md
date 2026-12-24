# Actual simultaneously odd multiprobe exteriors are distinguished by their intrinsic double-cover torsion

Use the genuine tree of \(r\ge2\) three-twist probes and the actual integral mixed Seifert matrix \(D_n\) of the [simultaneous odd and individually Alexander-trivial theorem](poincare-r03-simultaneously-odd-actual-multiprobes-can-all-have-trivial-individual-alexander-modules.md), in the same supplied fixed genus-\(g\ge2r\), distance-at-least-three integral homology sphere splitting. Let \(E_n\) be the compact actual link exterior, \(E_n^{(2)}\) its total meridional double cover, and \(M_n^{\mathrm{br}}\) the genuine double branched cover of the same \(M\) over this actual link. The actual exterior double character is intrinsic even without ordering or orienting its cusps. Their exact integral homologies are
\[
\begin{aligned}
 H_1(E_n^{(2)})&\cong\mathbb Z^{\,2r-1}\oplus \operatorname{coker}(D_n^{\mathsf T}+D_n),\\
 H_1(M_n^{\mathrm{br}})&\cong\mathbb Z^{\,r-1}\oplus \operatorname{coker}(D_n^{\mathsf T}+D_n).
\end{aligned}
\]
The common torsion order is odd and given by an explicit tree-eigenvalue product. It strictly increases for all sufficiently large positive \(n\). Thus both the actual exteriors and the actual closed double branched covers are pairwise nonhomeomorphic on one common tail, even unoriented. Every tail member still has the genuine simultaneous odd witness and individually trivial Alexander modules; nothing here asserts hyperbolicity for its double branched cover.

## 1. The intrinsic character and the genuine two-vertex cover calculation

Each actual cusp has primitive image \(\mathbb Z[\mu_i]\) in \(H_1(E_n)=\bigoplus_i\mathbb Z[\mu_i]\), because the genuine longitudes bound their disjoint spanning pages and the meridian coordinates are the usual integral basis in a homology sphere. In particular this character is the unique homomorphism to \(C_2\) that is nonzero on every actual cusp image. It is invariant under any exterior homeomorphism: the homeomorphism merely permutes these primitive cyclic images, and a generator's sign has no effect. Hence its true two-sheeted exterior cover and the torsion order computed there are unmarked invariants.

Cut \(E_n\) on the true disjoint pages. Its actual connected cut piece \(X\) is as in the earlier genuine tree construction. The free crossing map to the \(r\)-petal rose sends literal meridians to their branches and all preferred longitudes to the vertex. The total double cover is the actual pullback of the two-vertex rose cover \(\Gamma_2\) where each of the \(r\) colors has two oriented lifts, one in each direction between the two vertices. In the genuine graph of spaces this means two copies of \(X\) and two bicollar page edges per color. Choose the actual linking basis of \(H_1(X)\) dual to all the genuine page cycles by excision of their shaved handlebodies and relative duality. The genuine positive and negative face maps have columns \(D_n^{\mathsf T}\) and \(D_n\): move the appropriate page push through its literal face collar, and for the other sign move both linked cycles through the corresponding local normal collar, exactly as in the original multiprobe homology calculation. Each bank receives one page of each color in each direction.

Writing \(D=D_n\), the actual integral Mayer–Vietoris edge-to-vertex \(H_1\)-map is therefore, with the two vertex and two edge-direction blocks,
\[
                  \begin{pmatrix}D^{\mathsf T}&-D\\-D&D^{\mathsf T}\end{pmatrix}.
\]
This is an integral comparison, not a decomposition into two eigenspaces by dividing by two. Add the bottom row block to the top and then subtract the first column block from the second. The top blocks become \((D^{\mathsf T}-D,0)\), and the new bottom right block is \(D^{\mathsf T}+D\). The top left is the actual unimodular skew intersection form up to sign. Eliminate the bottom left integrally using its inverse. The cokernel is exactly the cokernel in the theorem. The remaining \(H_0\) kernel is the graph cycle group, free of rank \(2r-1\); the short exact sequence of first homology splits as abelian groups because that quotient is free. This proves the first formula with its actual torsion.

In the genuine cover, each actual filled meridian is \(\mu_i^2\), paired with the actual lifted longitude on the cover torus. Its graph image is the cycle given by the two successive directed edges of color \(i\): take a true based meridian meeting the corresponding proper page once and no other page. The \(r\) cycles are independent and span a primitive subgroup of the graph cycle lattice. In fact their sums, one for each disjoint pair of edge coordinates, already span a direct summand of the whole integral edge chain group, and passing to the cycle subgroup preserves primitivity. The corresponding actual \(\mu_i^2\) classes lift these cycles isomorphically, so their span meets the vertex cokernel trivially. Filling the actual \(r\) branch meridians kills precisely these classes in first homology. The remaining graph quotient is free of rank \(r-1\), giving the second displayed formula. This does not require recognizing the branch covers from the exterior alone.

## 2. The genuine tree determines the increasing odd determinant

Write \(A_\mathcal T\) for the ordinary adjacency matrix of the actual residual tree, and set \(B_n=U_n^{\mathsf T}+U_n\) for the common two-by-two symmetrized principal block. The exact marked cross blocks give
\[
 D_n^{\mathsf T}+D_n=I_r\otimes B_n+2A_\mathcal T\otimes I_2,\qquad
       \operatorname{tr} B_n=-2+4\varepsilon n=:\tau_n,\qquad
       \det B_n=-1 .
\]
The last identity also follows directly from \(\det(U+U^{\mathsf T})=4\det U-(U_{12}-U_{21})^2\), since the genuine \(U_n\) has determinant zero and skew off-diagonal entry of magnitude one. Modulo two the entire symmetric matrix is its actual unimodular skew matrix, so its determinant is odd, particularly nonzero for every integer \(n\). Hence both torsion groups have the asserted finite order.

Diagonalize the real symmetric adjacency matrix of the genuine tree. For each eigenvalue \(\lambda\) with its actual multiplicity the determinant has the factor \(\det(B_n+2\lambda I_2)=4\lambda^2+2\lambda\tau_n-1\). The exact torsion order is consequently
\[
 \boxed{\displaystyle\quad
    \left|\prod_{\lambda\in\operatorname{spec}(A_\mathcal T)}
                   (4\lambda^2+2\lambda\tau_n-1)\right| .\quad}
\]
The graph is bipartite, so conjugation of its adjacency by the diagonal part signs identifies it with its negative. Zero eigenvalues contribute only \(-1\). Each positive eigenvalue paired with its negative contributes, in absolute value, eventually
\[
                         4\lambda^2\tau_n^2-(4\lambda^2-1)^2 ,
\]
with the same multiplicity, and this is positive and strictly increasing for all sufficiently large positive \(n\). At least one positive eigenvalue occurs: the trace of \(A_\mathcal T^2\) is \(2(r-1)>0\), and the eigenvalues are real and occur in opposite pairs. Thus the whole absolute product strictly increases. For \(r=2\) it is the explicit odd integer \(\lvert9-4(-2+4\varepsilon n)^2\rvert\). The exterior character is intrinsic as in §1, while the same differing finite torsion orders distinguish the closed branch covers directly. This uses the actual mixed Seifert blocks of the same original link family, not a homological claim about arbitrary simultaneous odd representations.