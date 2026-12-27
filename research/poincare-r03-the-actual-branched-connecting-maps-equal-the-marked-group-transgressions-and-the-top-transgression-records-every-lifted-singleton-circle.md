# The actual branched connecting maps equal the marked group transgressions, and the top transgression records every lifted singleton circle

**R628 — chain-level identification in the genuine hyperbolic branched tower.** Retain the actual fixed-\(q\) hyperbolic pair, its genuine surjective branch extension, and the exact module theorem as in the [actual marked transgression theorem](poincare-r03-the-actual-infinite-singleton-branch-kernel-forces-a-nonzero-marked-transgression-and-no-virtual-splitting.md) and the [actual finite intersection theorem](poincare-r03-the-actual-finite-singleton-branch-pullbacks-have-an-exact-mod-two-betti-register-with-a-marked-intersection-lower-bound-on-transgression.md). Use \(F=\mathbb F_2\), \(\Gamma=\pi_1(Q_q)\), \(N=\ker f_{q*}\), and the actual marked module \(A=\ker(P\to F)\), \(P=F[\Gamma/\langle j\rangle]\). For any finite-index \(U\le\Gamma\) write \(Q',X'\) for the actual paired ordinary covers and \(J'\) for the genuine full singleton branch inverse. There are natural identifications
\[
 H_k(Q',J';F)\cong H_{k-1}(U;A)\quad(k\ge1),
 \qquad H_k(J';F)\cong H_k(U;P).
\]
Under these identifications, the actual cellular connecting maps \(\delta_p:H_p(Q';F)\to H_{p-1}(Q',J';F)\) of the genuine pair-lift short exact sequence agree with the genuine LHS homological differentials
\[
       d^2_{p,0}:H_p(U;F)\longrightarrow H_{p-2}(U;A)
       \quad (p\ge2).
\tag{1}
\]
Moreover the ordinary relative boundary \(H_k(Q',J';F)\to H_{k-1}(J';F)\) agrees with the coefficient-inclusion map \(H_{k-1}(U;A)\to H_{k-1}(U;P)\). Thus the actual degree-three transgression is more precisely marked: its image in
\(H_1(U;P)=\bigoplus_{i=1}^b H_1(J_i;F)\)
sends the genuine lower fundamental class to the sum of the fundamental classes of **every** lifted singleton circle \(J_i\). In particular these summed branch classes vanish in \(H_1(Q';F)\) under their actual inclusions, giving \(r\le b-1\) for the branch span of the preceding theorem. The same comparison identifies its actual degree-two intersection formula with the corresponding group transgression, not just the rank of that differential. No claim is made that this determines the entire latter map from its component projection alone, or identifies arbitrary branched covers beyond this actual fixed tower.

## 1. True equivariant free chain complexes

In the actual universal-lower pullback write \(C_Q=C_*(\mathbb H^3_Q;F)\), \(C_J=C_*(\mathcal J;F)\) for the full actual universal inverse branch lines, \(K=C_*(\mathbb H^3_Q,\mathcal J;F)\), and \(M=C_*(X^\infty;F)\). Choose the actual compatible free-or-fixed branch cells proved in the kernel module theorem; the action of \(U\) on every universal-cover pulled cell is free, because it is an actual ordinary covering action with distinct copies of each open cell. Thus all four complexes consist of free left \(R=F[U]\)-modules, including \(C_J\) and the relative nonbranch cells of \(K\). There are the genuine equivariant short exact sequences
\[
 0\to C_J\to C_Q\to K\to0,\qquad
 0\to K\xrightarrow{T}M\xrightarrow{f_\#}C_Q\to0 .
\tag{2}
\]
The second is the true mod-two sum-pair map and quotient map including the single fixed cells with coefficient one. The first is the ordinary pair quotient. Both are exact degreewise, with free quotient modules. Their actual vertical homology is
\[
 H_0(C_Q)=F,\quad H_0(C_J)=P,\quad H_1(K)=A,\quad
 H_0(M)=F,\ H_1(M)=A,
\]
and zero otherwise. The module identification \(H_1(K)\to H_1(M)\) is precisely the genuine \(T_*\), and \(H_1(K)\to H_0(C_J)\) of the first ordinary long exact sequence is precisely the genuine augmentation-kernel inclusion \(A\hookrightarrow P\).

Take a free right \(R\)-resolution \(D_\bullet\to F\) of the trivial right module. For any of the four chain complexes \(C\), consider the first-quadrant double complex \(D_p\otimes_R C_q\), with horizontal differential \(d_h\), vertical \(d_v\); in characteristic two the total differential is their sum with no sign issue. Its horizontal homology first is concentrated at \(p=0\) because each \(C_q\) is free; therefore total homology is naturally the homology of the actual coinvariant cellular complex \(F\otimes_R C\). Those four complexes are exactly the cellular chains of the genuine spaces \(Q'\), \(J'\), their relative pair, and \(X'\) respectively, by ordinary covering of the true cells and preserved boundary incidences. The vertical-first spectral sequence has
\[
 E^2_{p,q}=H_p(U;H_q(C)).
\]
For \(C=K,C_J,C_Q\) it has precisely one possible nonzero row, giving the displayed natural identifications without filtration-extension ambiguity. For \(C=M\) it is the actual covering Cartan–Leray sequence, which is the LHS sequence of the true extension \(1\to N\to G_U\to U\to1\): the actual ordinary cover is a \(K(N,1)\), the quotient a \(K(G_U,1)\), and its associated homotopy fibration over \(BU\) has precisely that extension and quotient action on homology. Equivalently the double complex is the usual free-resolution model of that covering spectral sequence. The homological identification and naturality here are the standard double-complex and extension spectral sequences (Löh, *Group Cohomology*, [Theorems 3.2.10 and 3.2.12, printed pp.122–124](https://loeh.app.uni-regensburg.de/teaching/grouphom_ss19/lecture_notes.pdf)); it applies to these ordinary free cellular chains, not just finite-dimensional coefficient modules.

## 2. Explicit lifted double-complex calculation of the genuine differential

Tensor each sequence in (2) degreewise with the flat right \(D_p\). The resulting sequences of double complexes and totals are short exact. Their connecting maps identify with the actual ordinary pair and branched cellular connecting maps, by the natural horizontal collapse just described.

To verify (1) directly, fix \(p\ge2\) and \(x\in H_p(U;F)\). Represent it by a total degree-\(p\) cycle \(z\) in \(D_\bullet\otimes C_Q\), with components \(z_{p,0}, z_{p-1,1}, z_{p-2,2},\ldots\) in the indicated bidegrees. Its horizontal-degree-\(p\), vertical-degree-zero component represents \(x\) in the one-row vertical-first identification. Lift all components to \(D_\bullet\otimes M\), writing \(\widehat z\) for the resulting total chain. Its total boundary lies in the corresponding total complex for \(K\). The highest possible horizontal component of the boundary is
\[
 w=d_h\widehat z_{p,0}+d_v\widehat z_{p-1,1}
          \in D_{p-1}\otimes_R K_0 ,
\]
because the lower \(z\) was a cycle. Here there is no component of bidegree \((p,-1)\). Since \(H_0(K)=0\), the map \(d_v:K_1\to K_0\) is onto; tensoring with \(D_{p-1}\) preserves that surjectivity. Choose a correction in \(D_{p-1}\otimes_R K_1\) with vertical boundary \(w\) and add it to \(\widehat z_{p-1,1}\). This is still a lift of the original component, and in characteristic two the new \(w\) is zero. Thus
\[
 d_h\widehat z_{p,0}+d_v\widehat z_{p-1,1}=0.
\]
The largest remaining horizontal-degree component of the total boundary is now the vertical degree-one element
\[
 t=d_h\widehat z_{p-1,1}+d_v\widehat z_{p-2,2}
        \in D_{p-2}\otimes_R K_1 .
\]
It is a vertical cycle because the total boundary is a total cycle and the higher horizontal component was killed. Under the one-row identification for \(K\), the connecting image represented by this total boundary corresponds precisely to the class of \(t\) in \(H_{p-2}(U;A)\). Indeed the leading vertical-homology component at horizontal degree \(p-2\) and vertical degree one is its unique nonzero-row spectral sequence representative. The genuine inclusion \(K\to M\) identifies its vertical homology with \(H_1(M)=A\). Under that inclusion, the second term of \(t\) is a vertical boundary, so its representative is \(d_h\widehat z_{p-1,1}\). This is exactly the standard lift-and-correct definition of \(d^2_{p,0}\) in the vertical-first double complex: start with the vertical degree-zero representative \(\widehat z_{p,0}\), choose its first horizontal-boundary vertical primitive as above, then take that primitive's horizontal boundary. The leading row-zero class is \(x\) because \(H_0(M)\to H_0(C_Q)\) is the genuine isomorphism. All identifications are natural, and signs disappear over \(F\). This gives (1).

For the relative boundary of the first sequence (2), the same calculation is simpler. In total degree \(k\) of \(D_\bullet\otimes K\), a cycle can be adjusted by a total boundary to kill any component in horizontal degree \(k\), vertical degree zero, since \(H_0(K)=0\) as above. Then its leading possible component is horizontal degree \(k-1\), vertical degree one. It is a vertical cycle representing the corresponding class in \(H_{k-1}(U;A)\). Lift the actual total cycle to \(D_\bullet\otimes C_Q\); the leading possible component of its total boundary in \(D_\bullet\otimes C_J\) is now the vertical boundary of that lifted leading component, in horizontal degree \(k-1\), vertical degree zero. This is the ordinary vertical connecting \(H_1(K)\to H_0(C_J)\), which is the actual module inclusion \(A\to P\). The one-row identification for \(C_J\) therefore yields precisely its induced map in \(H_{k-1}(U;\cdot)\). This proves the claimed natural comparison of the true relative boundary with the coefficient map.

## 3. Actual top-degree intersection of sheets along the branch edges

Use a genuine compatible triangulation of \((Q',J')\) with its embedded circles as a full subcomplex, as in the already proved actual branched-cell theorem. The lower mod-two fundamental cycle is the sum of all genuine 3-simplices. Choose exactly one of the two actual lifted 3-simplices over each such simplex, giving an upper chain lifting that cycle. Each lower 2-simplex is incident to precisely two lower 3-simplices. The two boundary contributions of the chosen upper tetrahedra either agree on the same actual lower-face lift and cancel, or differ and sum to its two exchanged lifts. Thus the connecting relative 2-chain in the actual \((Q',J')\) is exactly the sum of the genuine mismatched faces. It is a relative cycle by the exact sequence (2).

At a genuine branch edge \(e\) in \(J'\), choose a point of its interior. A small transverse meridional disk there has sectors corresponding to the consecutive incident tetrahedra and radial seams corresponding to the incident faces. This is the ordinary actual transverse slice of the star of the branch edge, and its central point is the real branch. Following the chosen sheets around the disk boundary, the parity of the mismatch transitions across its radial seams is the monodromy of the genuine ordinary double around that meridian. The actual simple normal-disk square chart makes this monodromy one in \(F\); hence an odd number of the corresponding mismatched faces have \(e\) as an edge. The coefficient of \(e\) in the ordinary boundary of the relative 2-chain is precisely one. Nonbranch edges have ordinary cancellation, since the chain is a relative cycle. Consequently its actual relative boundary is the sum, with mod-two multiplicity one along every edge, of the true fundamental 1-cycles of all components of \(J'\). No global choice of the tetrahedral lift sheets affects this count. There is no orientation issue in these mod-two chains; each embedded branch circle has its nonzero mod-two fundamental class.

Under the actual comparison of §§1–2 this computation is precisely the image of \(d^2_{3,0}([Q'])\) in \(H_1(U;P)\cong H_1(J';F)\), proving the marked all-ones assertion. The actual pair sequence says that this relative boundary image is in the kernel of the inclusion to \(H_1(Q';F)\). Thus \(\sum_i[J_i]=0\), with a nonzero coefficient vector (because \(b\ge1\)); the branch span has rank at most \(b-1\). Finally apply the already proved actual surface intersection formula \(\partial\delta_2([S])=\sum_i([S]\cdot[J_i])e_i\) to the exact comparisons (1) and §2. It gives the same formula for the coefficient projection \(H_0(U;A)\to H_0(U;P)\) of the actual degree-two differential. Neither this identity nor the top-degree one identifies the remaining degree-two component lying in the kernel of that coefficient projection; in particular the exact degree-two rank need not equal the rank of the actual branch intersection matrix. \(\square\)
