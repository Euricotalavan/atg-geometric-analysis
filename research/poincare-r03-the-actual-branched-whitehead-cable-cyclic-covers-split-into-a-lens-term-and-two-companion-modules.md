# The actual branched Whitehead cable cyclic covers split into a lens term and two companion modules

Supply the [actual native Whitehead-pattern double branched cover](poincare-r03-the-actual-native-whitehead-satellite-double-branched-cover-has-a-marked-order-two-cable-core.md), with its two original copies \(D_0,D_1\) and actual intervening order-two cable \(P\). In the true lower marking of the [native satellite](poincare-r03-the-actual-upper-whitehead-cap-core-is-a-marked-winding-zero-satellite-with-an-exact-alexander-module.md) keep the meridian \(U\), true longitude \(\lambda=f-kU\), and orientation \(U=a_\ell^\epsilon\), \(\epsilon=\pm1\). The actual \(U\)-cap of \(D\) is the given integral homology sphere \(Y\), not a separately identified sphere. Put
\[
 \Sigma=P\cup D_0\cup D_1,\qquad
 N=|1-4\epsilon k|,\qquad
 A_D=H_1(\widetilde D_\chi;\mathbb Z),\quad
 \chi(U)=1,\quad\Lambda=\mathbb Z[t,t^{-1}].
\]
Here \(\widetilde D_\chi\) is the actual infinite cyclic cover of \(D\), with positive deck shift \(t\).

For every positive \(d\mid N\), let \(\Sigma_d\) be the connected \(d\)-sheeted cover given by the actual abelianization followed by its cyclic quotient of order \(d\). Then, as abelian groups,
\[
 H_1(\Sigma_d;\mathbb Z)\cong
 \mathbb Z/(N/d)\ \oplus\
 A_D/(t^d-1)A_D\ \oplus\
 A_D/(t^d-1)A_D .
\]
Relative to the deck generator which is \(+1\) on the actual \(U_0\), the two module summands have deck actions \(t\) and \(t^{-1}\), respectively; the cyclic lens summand has trivial deck action. The splitting records the true longitude and meridian of each lift. No assumption on the Alexander module of this actual companion, or conclusion about an unprovided branched cover, is made.

## 1. The connected covered pieces and both actual edge maps

The earlier signed calculation gives \(H_1(\Sigma)=\mathbb Z/N\) on \([f_0]\), with \([f_1]=-[f_0]\), \([U_0]=4\epsilon[f_0]\) and \([U_1]=-[U_0]\). Because \(N\) is odd, \(U_0\) generates this actual cyclic group, including its trivial case, and the two indicated meridians have opposite primitive images modulo every \(d\mid N\). Thus the preimages of \(P,D_0,D_1\) and of each indicated gluing torus are connected in \(\Sigma_d\): the sheet actions on each piece or torus contain the action of its genuine \(U_i\), hence are transitive. The resulting actual graph is still the three-vertex tree.

Write \(\widehat U_i,\widehat\lambda_i\) for the slopes on the actual cover of the \(i\)-th port projecting to \(U_i^d,\lambda_i\), respectively, where \(\lambda_i=f_i-kU_i\) in the transported boundary basis. These are a genuine integral basis of the covered torus: the full character on that torus is \(U_i\mapsto(-1)^i\) and \(\lambda_i\mapsto0\) modulo \(d\). Its lifts of \(\lambda_i\) vanish in the integral first homology of the corresponding \(D_i\)-cover. Indeed, on the actual \(D\) choose a map to \(S^1\) representing \(\chi\) whose boundary restriction is the projection along \(\lambda\) on the genuine marked torus. That restriction is achieved by homotopy extension from a true boundary collar. An oriented regular level has one actual boundary circle of slope \(\lambda\); its connected component with this boundary lifts to the infinite cyclic cover because the map is constant on it. Its actual deck translates show all peripheral longitude lifts bound there, and hence also in every finite cyclic \(D\)-cover.

To read the complementary generator, use lifted cellular chains for a finite cell decomposition of the actual \(D\). The quotient modulo \(t^d-1\) of its free infinite-cyclic chain groups is precisely the genuine \(d\)-sheeted chain complex. The long exact sequence of multiplication by \(t^d-1\) gives
\[
 0\longrightarrow A_D/(t^d-1)A_D
 \longrightarrow H_1(D^{(d)};\mathbb Z)
 \longrightarrow H_0(\widetilde D_\chi;\mathbb Z)=\mathbb Z
 \longrightarrow0 .
\]
For the boundary circle \(\widehat U\), a lifted path in the infinite cover goes from the chosen actual lift of the port basepoint to its \(t^d\)-translate. Its boundary is exactly \((t^d-1)\) times that basepoint, so the indicated connecting map sends \([\widehat U]\) to the positive generator. This splits the sequence integrally and identifies the real two edge columns on this side as exactly \(([\widehat U],0)\) in the split coordinates, with no hidden torsion part. Changing lifts of the port does not change \([\widehat U]\): every deck transformation on the connected covered boundary torus is a translation in the torus-cover coordinates and is the identity on its homology. Consequently the splitting respects the deck action. For the second copy this computation uses its native positive \(t\) from \(U_1\); the ambient deck generator acts there by the inverse shift, as declared.

## 2. The central lens calculation, direct splitting and finite quotients

On the real \(P\), cap its two ports by solid tori with actual meridians \(\lambda_i\), instead of gluing the \(D_i\). Denote the resulting marked comparison by \(L\). The actual slopes \(\lambda_i\) each cross the actual regular-fibre slope \(U_i\) once, since \((U_i,\lambda_i)\) is the full torus basis. The two actual Seifert fillings extend the fibration without any new exceptional fibres: a solid torus with that meridian and the transverse \(U_i\) direction is an ordinary fibre tube. The resulting base is a sphere with just the one old order-two cone point. Dividing this base into two disks with at most one cone in each gives a genuine union of two solid tori. Its \(H_1\) is \(\mathbb Z/N\) with the same peripheral generator, since each substitute solid torus has precisely the same marked \(H_1\) map as the \(D_i\) it replaces. This is the actual genus-at-most-one comparison \(L\), and van Kampen for the two solid tori gives \(\pi_1(L)=\mathbb Z/N\); no recognition from a general cyclic group is used.

The character on the true \(P\) factors through this \(L\) and is still surjective modulo \(d\), because it kills the real \(\lambda_i\) and carries \(U_0\) to \(1\). The actual restricted \(P\)-cover is therefore literally the same cover in the genuine connected \(L_d\to L\). In \(L_d\) its two solid-torus caps are connected, since their core directions \(U_i\) are primitive modulo \(d\); their true meridians are the very \(\widehat\lambda_i\), while \(\widehat U_i\) generates each capped piece's first homology. The covering subgroup of the actual \(\pi_1(L)\) has order \(N/d\), so \(H_1(L_d)=\mathbb Z/(N/d)\). Its deck action is trivial because conjugation in \(\pi_1(L)\) is trivial.

In both real \(d\)-covers the gluing graphs are trees, so the maps from the edge \(H_0\)'s into the vertex \(H_0\)'s are injective. In integral Mayer–Vietoris for \(\Sigma_d\) the two actual edge maps miss both companion module summands, by the real longitude zero and the chosen meridian axes just proved. After removing those two direct summands, all remaining pieces and edge maps give exactly the integral \(H_1(L_d)\) quotient. This gives the asserted integral direct sum, including when the companion module quotients themselves have torsion, and the stated actions.

For \(d=N\) this actual cover has group \(G'\), where \(G=\pi_1(\Sigma)\) and \(G'=[G,G]\). Therefore the following finite-image consequence is exact:
* If \(A_D/(t^N-1)A_D=0\), then \(G'\) is perfect and every finite solvable image of \(G\) is cyclic.
* If \(A_D/(t^N-1)A_D\ne0\), then \(G\) has a nonabelian finite metabelian image. Indeed \(H_1(G')\) is a nonzero finitely generated abelian group, since \(\Sigma_N\) is an actual finite cover of a compact manifold. Choose a prime \(p\) with \(H_1(G')/pH_1(G')\ne0\). The kernel of \(G'\to H_1(G')/pH_1(G')\) is characteristic in \(G'\), hence normal in \(G\). Its quotient of \(G\) is finite and has precisely that nontrivial abelian subgroup as its commutator subgroup, with cyclic abelianization \(\mathbb Z/N\).

These are tests on the supplied marked cover and its actual companion. In particular the first case does not assert that the companion quotient vanishes.
