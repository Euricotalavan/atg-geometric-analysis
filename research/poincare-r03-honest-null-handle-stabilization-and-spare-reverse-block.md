# Honest null-handle stabilization and the finite spare block of a marked reverse

Let \(\Phi:\Gamma\to P=F_A\times F_B\) be an actual jointly onto closed oriented genus-\(g\) surface marking from a Heegaard splitting, in actual factor bases with cross cup matrix the identity. Let \(\Phi_0:\Gamma_0\to P\) be the native standard genus-\(g\) reference marking onto the same named \(P\). Their oriented classes are both \(\kappa=\sum_i[a_i]\otimes[b_i]\in H_2(P;\mathbb Z)\). Write \(K,K_0\) for their kernels, \(L,L_0\) for the actual respective abelianized kernels over \(R=\mathbb Z[P]\), and \(G=\Gamma/[K,K]\). This note adds a genuine stable geometric source for some reverses \(\Gamma_0\to G\), and a finite spare-block presentation of their actual cokernels.

## 1. Actual stable equivalence over the original fixed P

For an epimorphism of a closed surface group onto a discrete group, its **null-handle stabilization** means an actual oriented connected sum with a finite-genus surface and precomposition with the pinch retraction. Both letters of each added handle have image \(1\) in the original \(P\). This is NOT ordinary Heegaard stabilization with two enlarged free targets.

Use Zimmermann, *Surfaces and the second homology of a group*, Monatshefte für Mathematik 104 (1987), 247–253, https://doi.org/10.1007/BF01547955 (arbitrary discrete target; not merely the finite-group stable range). For clarity, the geometric proof is short. In dimensions at most two, the map from oriented bordism to integral homology of a CW space is an isomorphism (the positive oriented coefficient groups in degrees 1 and 2 vanish). Thus equality of the oriented classes gives a compact oriented three-dimensional bordism of the two marked maps to \(BP\). Join components by interior tubes over paths in \(BP\) if necessary. Take a relative Heegaard surface separating the two connected ends; each compression body is built from its end by one-handles. On its positive boundary the belt loops map to \(1\), while the handle-longitude images can be any \(P\) elements. Slide one attaching foot around a based path in the negative-boundary surface whose image is the inverse of the respective longitude. Such a path exists by the negative-boundary epimorphism. A loop word can be done as a succession of simple foot pushes avoiding the other finitely many feet. This is a homeomorphism re-marking the compression body relative to its negative boundary, sending each handle longitude to the appropriate old word times the previous longitude and preserving the killed belt; the usual handle-core path concatenation verifies the images. Each side is thereby a literal null-handle stabilization. The interiors of the two compression bodies lie on the two sides of the same middle surface, whose induced orientation from either marked end agrees under identification (use the end with the negative boundary orientation reversed). Both original genera are \(g\), so the common stabilization number \(h\) is equal. This is also the stable-equivalence argument of Dunfield–Thurston, *Finite covers of random 3-manifolds*, Theorem 6.18 proof, https://arxiv.org/pdf/math/0502567#page=40. No theorem about the topology of the supplied actual Heegaard three-manifold is needed for this auxiliary bordism.

Consequently there is an honest orientation-preserving homeomorphism \(w:\Sigma_0^{+h}\to\Sigma^{+h}\) over the marked \(P\), up to a basepoint change; choose that base path so the equality on \(\pi_1\) is exact. If the equality initially differs by a \(P\)-conjugation, choose a target base path with prescribed image by onto. One can find such a finite marked \(w\) by enumerating \(h\) and actual oriented mapping classes in their finite generators, checking equality on the marked letters by the free-factor word problems. No universal bound on \(h\) or on this search is asserted here.

## 2. The reverse and its exact ordinary homology defect

Compose \(w_*\) with the actual pinch to \(\Gamma\), then with \(\Gamma\to G\), to get \(q:\Gamma_0^{+h}\to G\). Both letters of every source spare handle map into \(K\) before passage to \(G\). Their images \(c_\alpha,d_\alpha\in L\) commute in \(G\). The images of the original \(2g\) letters therefore satisfy the original surface relation in \(G\), and define a genuine reverse \(s:\Gamma_0\to G\) over the same \(P\). This does not mean those original letters satisfy the relation in \(\Gamma\).

At group level \(q\) factors through the pinch to the wedge \(\Sigma_0\vee\bigvee_{\alpha=1}^h T_\alpha^2\): kill the independent spare handle commutators and then the original relation, already implied. Each new torus factor maps to \(BL\subset BG\) via its two commuting periods. As orientation sums under this wedge pinch, and the genuine target pinch has degree one, in \(H_2(G)\) one has
\[
     [\Sigma]=s_*[\Sigma_0]+\sum_{\alpha=1}^h[c_\alpha\wedge d_\alpha],
     \qquad
     \omega_s=-\sum_{\alpha=1}^h[c_\alpha\wedge d_\alpha]
                 \in(\Lambda^2 L)_P .
\]
The plus sign is the usual oriented torus generator with commutator word \([u_\alpha,v_\alpha]\). Simultaneous re-registration of both spare periods by a single deck element does not change their coinvariant wedge. This is a finite geometrically realized wedge roster, not an arbitrary topological lift at the original genus.

## 3. Literal stable isometry and exact free spare-block cokernels

On the common cover, all lifted connected-sum disks have disjoint attached copies of the same compact marked genus-\(h\) one-boundary spare surface. The original infinite cover minus the disks plus these copies gives the stabilized cover; capping disks orientably identifies the original cycle summand. Each spare copy has regular \(R\)-translates, its boundary is homologically zero on both sides, and every finite cycle is supported on a finite subunion. Mayer–Vietoris along the boundary circles (the underlying attachment graph is a star with one original cut cover vertex) yields an exact decomposition \(L^+=L\oplus R^{2h}\), and similarly \(L_0^+=L_0\oplus R^{2h}\). The original summand can avoid the lifted disk interiors on every compact roster. The pairing is exactly \(\mathcal F\oplus H\), where \(H\) is the unimodular skew-Hermitian form of \(h\) ordinary hyperbolic planes with the paired spare generators; original and spare cycle representatives are disjoint. Different deck-indexed spare copies are disjoint. No completion of compact classes is used.

The actual orientation-preserving lifted homeomorphism of the oriented homeomorphism is a finite-coefficient isometry
\[
 W=\begin{pmatrix}S&C\\ D&U\end{pmatrix}:
       L_0\oplus E_0\ \longrightarrow\ L\oplus E,\qquad
 E=E_0=R^{2h}.
\]
Here \(S=s_*|_{L_0}\) and \(C\)'s columns are the actual spare images \(c_\alpha,d_\alpha\); \(U\) is their actual target spare projection. The upper-left block of \(W^{-1}\) is the compact-dual pullback \(T\) of the original reverse: indeed full isometry gives \(\mathcal F_0((W^{-1})_{11}c,d_0)=\mathcal F(c,Sd_0)\) after restricting to the two original summands, and the original compact pairing has zero radical. Likewise \((W^{-1})_{22}=U^\dagger\), the genuine adjoint under the two unimodular spare forms, by restricting the same isometry identity to spare summands.

For an arbitrary invertible block map with square complementary blocks, the exact sequence is
\[
 0\longrightarrow\ker S\longrightarrow E
 \xrightarrow{\, (W^{-1})_{22}\,}E_0
 \xrightarrow{\,u\mapsto[Cu]\,}\operatorname{coker}S\longrightarrow0.
\]
The first arrow sends \(x\) to the spare component of \(W(x,0)\); a spare \(v\) is in the middle kernel exactly when \(W^{-1}(0,v)\) has zero spare component. The image of the middle map is the last kernel because \(Cu\in S(L_0)\) is exactly the condition that some \(W(x,u)\) has zero main component; the last map is onto by \(W\)'s onto property. Here both \(S,T\) are injective, as are their base changes to each field group ring, by the existing separated mixed-ideal argument. Applying the block sequence both ways proves exact honest **free square presentations**
\[
       \operatorname{coker}S\cong\operatorname{coker}(U^\dagger),
       \qquad
       \operatorname{coker}T\cong\operatorname{coker}(U),
\]
each of size \(2h\), surviving over every field group ring. In particular for these geometric reverses not just the stabilization class of the module but its exact cokernel comes from the true spare part of a homeomorphism. The specialization \(U\bmod J_{\rm mix}\) is a hyperbolic isometry: the equality on the spare block is \(H_0=C^*\mathcal F C+U^*HU\), where the first term vanishes modulo \(J_{\rm mix}\); the reduced ring is stably directly finite, so this left inverse is also a right inverse. This does not make \(U\) invertible over \(R\).

Stable equivalence and the spare-block formula do not give unstable cancellation of hyperbolic planes, a finite solution of the entire mixed reverse defect, an honest original-genus lift, or disjoint disks on the original surface. The remaining issue is what actual positioning of the two spare-handle systems can be forced without changing the original marked splitting.

## 4. One literal spare pivot can discharge the full defect (conditional)

Use genuine paired generators for the source spare modules \(E_0=E_0^a\oplus E_0^b\) and target spare modules \(E=E^a\oplus E^b\). Write \(C_a=C|_{E_0^a}\) and \(U_{aa}:E_0^a\to E^a\) for the first target projection of \(U|_{E_0^a}\). A sufficient exact test is the existence of a finite \(R\)-linear map \(V_a:E^a\to L\) such that
\[
                              C_a+V_a U_{aa}=0.
\]
In particular if \(U_{aa}\) is literally invertible over \(R\), take \(V_a=-C_aU_{aa}^{-1}\) (operators composed in the indicated order). A triangular \(U_{aa}\) with signed deck monomials on the diagonal is therefore sufficient by finite back substitution. For \(h=1\) any signed deck unit in the native \(2\times2\) matrix \(U\) can be selected using oriented swaps of the two corresponding actual spare generators. Its coefficient must be a *literal* ring unit, not just a unit modulo the mixed ideal or a scalar augmentation of absolute value one. No assertion of such a pivot for arbitrary \(w\) is made.

This is not just a linear pairing calculation. Put \(V=V_a\) on \(E^a\), zero on \(E^b\). Modify the **honest target pinch on group generators**: send every original main letter to the same original letter in \(\Gamma\), each target spare \(a_j\) to a genuine based \(K\)-word representing \(V_a(a_j)\), and each target spare \(b_j\) to \(1\). The new spare commutators vanish in \(\Gamma\) itself, as does the original surface relation in \(\Gamma\), so this gives an actual marked homomorphism \(p_V:\Gamma^{+h}\to\Gamma\) over \(P\). It does not require or assert inclusion of the original closed surface group as a subgroup of its stabilization. Geometrically it is pinching to \(\Sigma\vee\bigvee T_j^2\) and mapping each torus through its one surviving circle into the original surface. Accordingly the degree on ordinary surface classes is one, and its map on the exact common-cover direct summands is \((\mathrm{id}_L,V)\). The main part has the canonical capping map; any common-cover spare loop sends by its true path word to the chosen compact class, with the same deck registration.

Now redo §2 using \(p_Vw_*\) instead of the ordinary pinch. The new source spare classes are the columns of \(C+VU\), so the first leg of every spare torus has class \(0\) by the displayed finite test. The full wedge defect is exactly zero with no extra coefficient terms. Therefore the resulting original-genus reverse really lifts to the action-retaining \(\Gamma/\gamma_3K\), and gives all the exact class-two omitted-square lifts of the original map by the reverse-transfer theorem. This still need not make the lifted first spare **word** trivial in \(\Gamma\); only its actual abelian-kernel class has been killed. Thus no unqualified original-genus honest return to \(\Gamma\) is inferred.

One can replace the source native first-leg span by the graph of any finite skew-Hermitian-compatible change of source spare polarization, since its paired basis has the same canonical coinvariant wedge \(\sum e_j\wedge f_j\). This follows by the injectivity of the mixed/signed coordinate pairing of coinvariant wedges on the free source spare module. The *target* slots in the actual modified pinch still must come from the prescribed genuine geometric target torus pairs; an arbitrary algebraic target-polarization change would not itself prove they are actual appropriate words.
