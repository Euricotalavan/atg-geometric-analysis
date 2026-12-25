# The actual isolated orientation-reversing genus-three level involution has one free bank and a paired integral quotient register

Supply an actual oriented integral homology three-sphere \(Q=A\cup_S B\), with a genuine genus-three Heegaard splitting, and a smooth orientation-reversing involution \(\tau\) preserving both genuine banks and having exactly two isolated fixed points and no fixed surface. These are the surviving actual level-action hypotheses in the [genus-three symmetry theorem](poincare-r03-a-genuine-genus-three-su2-cyclic-homology-sphere-with-an-actual-finite-orientation-preserving-level-symmetry-is-standard.md). The result below also holds without SU(2)-cyclicity. Relabel the *actual* banks if necessary.

Then \(A\) is free under the involution and both fixed points lie in the interior of \(B\). The actual quotient \(\overline A=A/\tau\) is a nonorientable genus-two handlebody. On the genuine integral bank homologies there are bases in which the involutions have matrices
\[
                   \tau_*|_{H_1(A)}=(1)\oplus
                       \begin{pmatrix}0&1\\1&0\end{pmatrix},
 \qquad
                   \tau_*|_{H_1(B)}=(-1)\oplus
                       \begin{pmatrix}0&-1\\-1&0\end{pmatrix}.
\]
The actual paired meridian lattices are related by the sign-dual rule, not just rational eigenspace dimensions.

Remove two small disjoint actual invariant fixed-point balls in \(\operatorname{int}B\), and denote the resulting bank by \(B^-\), its quotient by \(\overline B^-=B^-/\tau\), and the whole drilled quotient by \(W=(Q\setminus\bigcup\operatorname{int}D_i^3)/\tau\). These are genuine compact nonorientable manifolds, and
\[
 \begin{gathered}
     F=S/\tau\text{ is the nonorientable closed surface of genus four},\\
     \partial\overline B^-=F\sqcup\mathbb{RP}^2\sqcup\mathbb{RP}^2,
     \qquad W=\overline A\cup_F\overline B^-,\\
     H_1(\overline A;\mathbb Z)=\mathbb Z^2,\qquad
     H_1(\overline B^-;\mathbb Z)=\mathbb Z\oplus C_2\oplus C_2,\qquad
     H_1(W;\mathbb Z)=C_2 .
 \end{gathered}
\]
No standardness of the original or product structure of \(W\) follows from this register alone.

## 1. Actual fixed-point allocation and integral bank actions

The restriction of \(\tau\) to the two actual banks gives two self-maps of handlebodies. The fixed points are all in bank interiors: an isolated point on the invariant level would have derivative \(-I\) by the genuine orientation-reversing fixed-point analysis, but bank preservation forces its induced map on the normal line to have positive sign. So there is no fixed point on this level. Each real isolated fixed point has Lefschetz index \(+1\), from \(\det(I-(-I))>0\). On either actual handlebody \(V\), only \(H_0,H_1\) are nonzero, and the Lefschetz fixed-point formula with no boundary fixed points gives
\[
                \#\operatorname{Fix}(\tau|_V)=1-\operatorname{tr}
                         (\tau_*|_{H_1(V;\mathbb Q)}).
\]
The involution on a rank-three vector space has eigenvalues \(+1\) and \(-1\), so its trace is odd. The two counts are thus nonnegative even integers summing to two. Therefore exactly one is zero, the other is two.

The actual free quotient \(\overline A=A/\tau\) is a handlebody by [Costa–McCullough, *Orientation-reversing free actions on handlebodies*, §4, physical p.7](https://arxiv.org/pdf/math/0411624#page=7), which explicitly allows nonorientable quotients. It is nonorientable because its orientable connected double cover has orientation-reversing deck transformation. Euler characteristic of the actual degree-two cover gives its handlebody genus two. Write \(x,y\) for a free basis of its actual fundamental group with orientation-cover character taking \(x\) to the nontrivial element and \(y\) to zero. Such a basis is obtained from any free basis by interchanging the generators, and multiplying the second by the first if both are odd. A genuine graph-spine homotopy model of this quotient handlebody has a two-vertex ordinary double cover with two lifted \(x\)-edges connecting the vertices and a \(y\)-loop at each vertex. The genuine \(H_1(A)\) is consequently free with classes of the cycle \(x^2\) and the two lifted \(y\)-loops as basis. Orient the latter by projection to the chosen \(y\); the actual deck transformation interchanges them and preserves the class of the first whole cycle. Equivalently, Reidemeister–Schreier gives the basis \(x^2,y,xyx^{-1}\) for the actual kernel and conjugation by \(x\) acts as stated in its abelianization. This is an integral module calculation in the actual cover, not an assignment of arbitrary disk rims to these names.

Since \(Q\) is an integral homology sphere, its actual Mayer–Vietoris map \(H_1(S)\to H_1(A)\oplus H_1(B)\) is an integral isomorphism, with harmless orientation sign on one summand. Thus the kernels \(L_A,L_B\) of the two genuine inclusions are complementary primitive rank-three meridian lattices in \(H_1(S)\). Both are isotropic for the actual unimodular intersection form, as given by their handlebody disk systems, and the pairing between them is integral perfect. The action of \(\tau\) preserves each lattice and reverses the orientation of the actual surface \(S\) (ambient orientation reversed, bank normal side preserved). Therefore if \(M\) is its matrix on \(L_B\), its matrix on the intersection-dual basis of \(L_A\) is \(- (M^{-1})^{\mathsf T}\). The actual identifications \(L_B\cong H_1(A)\), \(L_A\cong H_1(B)\) carry the corresponding induced actions. Choosing the basis on \(L_B\) transported from the free-bank computation, \(M=(1)\oplus\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)\) is its own inverse transpose. This proves the displayed paired matrices in actual integral bases. No claim that these homology bases are simultaneous geometric meridian systems is needed.

## 2. The actual drilled quotient homology and genuine boundary pieces

Choose a small invariant exponential ball at each real isolated point of \(B\). On it the action is the actual linear \(-I\); its boundary antipodal sphere has quotient \(\mathbb{RP}^2\). Removing their interiors removes all fixed points. On the genuine common level the action is free and orientation reversing, so its connected quotient \(F\) is nonorientable with Euler characteristic \(\chi(S)/2=-2\), i.e. closed nonorientable genus four. Thus the asserted actual quotient boundary pieces and gluing hold.

The removal of the two actual open balls does not change the fundamental group or first homology of \(B\), nor of \(Q\), by their sphere collars and van Kampen. In particular \(H_1(B^-)=H_1(B)\) equivariantly, and the true free ordinary double cover \(B^-\to\overline B^-\) has group extension
\[
       1\longrightarrow\pi_1(B^-)\longrightarrow
             \pi_1(\overline B^-)\longrightarrow C_2\longrightarrow1 .
\]
It splits: either real \(\mathbb{RP}^2\) boundary scar has its actual two-sheeted antipodal sphere cover. The generator of its \(\pi_1=C_2\) maps to the nonzero cover character, so its inclusion in the middle group has order exactly two and gives a genuine splitting of the displayed projection. In the abelianization of a semidirect product by \(C_2\), the first factor becomes its coinvariants and the splitting gives the additional direct \(C_2\). On \(H_1(B)\), the negative singleton basis vector contributes \(C_2\) to the coinvariants, and the negatively exchanged pair contributes \(\mathbb Z\) (the relation identifies one with the negative of the other). Hence \(H_1(\overline B^-)=\mathbb Z\oplus C_2^2\). The asserted \(H_1(\overline A)\) follows directly from its actual nonorientable two-handlebody model.

The whole genuine punctured \(Q\) still has perfect fundamental group because its first integral homology remains zero. Its actual regular ordinary double cover of \(W\) gives an extension of \(C_2\) by that perfect group. In any such extension the kernel lies in the commutator subgroup of the total group, so its abelianization is exactly \(C_2\). Thus \(H_1(W)=C_2\). All statements refer to the supplied actual quotient with its genuine scars. They neither recognize it as \(\mathbb{RP}^2\times I\) nor infer a new symmetry or annulus.
