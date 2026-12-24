# The two actual page frames have an exact mixed holonomy determinant register

Let \(M\) be an oriented integral homology sphere, \(V=F_{h,1}\times[-1,1]\) an actual embedded product residual, \(h\ge1\), and \(X=M-\operatorname{int}V\) its true exterior. Use the two actual copies of one based symplectic free generating system \(a_1,\ldots,a_{2h}\) of the page \(F=F_{h,1}\times\{0\}\), with the actual common product access on the longitudinal side. Let
\[
                 U_{ij}=\operatorname{lk}_M(a_i^+,a_j)
\]
be its integral Seifert matrix. Select \(2h\) actual based loops from the two true page copies and form the integer matrix \(B\) of their signed rows, taking the upper rows from \(U\) and the lower rows from \(U^\mathsf T\), in the selected order. If \(\det B\ne0\), every ordered tuple of \(2h\) elements of \(G\), for \(G=SU(2)\) or \(SO(3)\), occurs as the selected holonomies of an actual based representation of \(\pi_1(X)\). The full relator-and-holonomy square word map has integer degree \(\pm\det B\). There is always at least one such selected mixed-or-single-page register. If \(\det U\ne0\), either full true page frame can be prescribed separately, with no conclusion about the other frame.

## 1. Read the genuine page rows in the same integral lattice

The oriented Mayer–Vietoris sequence of the actual \(M=X\cup V\) gives \(H_2(X;\mathbb Z)=0\) and
\[
H_1(\partial V;\mathbb Z)\ \cong\ H_1(X;\mathbb Z)\oplus H_1(V;\mathbb Z).
\]
The genuine complete meridian system of \(V\) maps to a basis of \(H_1(X;\mathbb Z)\). In fact the linking pairing \(H_1(X)\times H_1(V)\to\mathbb Z\) is unimodular: the push to \(X\) of a meridian has linking with an interior curve in \(V\) equal to its signed intersection with the actual meridian disk. Those disks detect the independent one-handle traversals. The pairing is well defined on both homology groups because a change of representative within one side is realized by a chain disjoint from the other after the indicated boundary push. Thus one may use the basis of \(H_1(X)\) dual to the actual interior page basis; the change from the actual meridian basis is integral unimodular.

In this common basis the upper page has precisely the rows \(U\). The lower row pairing is
\[
   \operatorname{lk}_M(a_i^-,a_j)
      =\operatorname{lk}_M(a_i,a_j^+)
      =\operatorname{lk}_M(a_j^+,a_i)
      =U_{ji}.
\]
For the first equality, translate the two true product depths together from the pair (lower, middle) to (middle, upper); the curves at different depths stay disjoint, even when their projections meet. The second equality is ordinary linking symmetry in the oriented integral homology sphere. Based accesses change homology by no amount, but the actual accessed loops, not free replacements by arbitrary homologous words, will be evaluated in the word map. The same genuine collar compares upper-minus-lower row by intersection of the annulus between the two copies of \(a_i\) with \(a_j\) at the middle. Hence \(U-U^\mathsf T\) is the actual unimodular surface intersection form, up to the common normal convention. The combined rows from both pages therefore span the full integral lattice: their differences already generate it. In particular some \(2h\) actual rows among them have nonzero determinant. This does not require a selected determinant to have absolute value one.

## 2. Exact based holonomies by a degree computation

Use the finite actual two-spine and tree contraction of the [native meridian-register proof](poincare-r03-an-actual-handlebody-exterior-has-a-degree-one-binary-meridian-register.md). It gives \(N\) generators, \(N-2h\) relators, and independent relator exponent rows spanning the primitive kernel of the abelianization map \(\mathbb Z^N\to H_1(X;\mathbb Z)\). Append the actual selected \(2h\) words to those relators. In any lift of the chosen integral homology basis, the square exponent matrix now has determinant \(\pm\det B\): take first the relator kernel basis and extend by these lattice lifts, then the resulting block determinant has the identity kernel block and the quotient block \(B\).

For clarity the degree calculation works in both groups, including \(SO(3)\)'s integral torsion, by using rational cohomology for the calculation of the integer degree. For either \(G\), its rational cohomology has one top generator in degree three, and multiplication pulls that generator back to the sum from the two factors (check on the two factor inclusions; there are no other degree-three summands). Inversion negates it. The pullback for each actual word is therefore its signed exponent row on the factor generators of \(G^N\). Their product is the determinant times the orientation class, since degree three is odd. Thus the square map has the asserted nonzero degree and is surjective. Taking the prescribed target to have identity in the relator slots gives an actual representation of the exterior with the exact selected tuple. The calculation is on based maps, before quotient by conjugation; it does not enlarge the target by independent conjugations. A vanishing determinant gives no converse about the image.

If \(\det U\ne0\), prescribe all upper or all lower page words by the indicated full matrix. In particular the actual waist value can be any unit quaternion: in a standard genuine symplectic free basis its word is the product of the \(h\) commutators, up to the fixed orientation, and every unit quaternion is a commutator. Indeed after conjugation take the desired value to be \(e^{i\theta}\), and use \([e^{i\theta/2},j]=e^{i\theta}\) with all other pairs trivial. This realizes full waist trace and exact \(-I\) for that actual marking in every \(h\), without a cyclicity hypothesis on the filled original. It does not match the two actual page frames, prescribe them independently at the same time, or produce a representation of the closed original.