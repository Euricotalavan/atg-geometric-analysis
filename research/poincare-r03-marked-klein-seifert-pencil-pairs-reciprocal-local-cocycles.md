# The Seifert pencil pairs reciprocal local cocycles in a genuine Klein accessory

This is an algebraic strengthening of the [native genus-one Alexander-arc argument](poincare-r03-native-nonfibered-klein-chart-alexander-arcs-detect-two-sided-marked-fillings.md), not a construction of a higher-genus native chart. Assume the same genuine geometric hypotheses **are already available**: \(E=N\cup W\) is an integral homology solid torus with actual old pair \((\lambda,\ell)\); the two half-cores are \(u,vu^{-1}\) in \(W=\langle u,v\rangle\), with \(a=u^2\) the same based letter of \(N\), \(\ell=u^2(vu^{-1})^2\), and \(\lambda=xu^{-1}\) for a degree-zero \(x\). The actual \(\ell\)-cap gives the same \(X\cup_T U\) with twisted Klein side, and \(X=N[\ell]\) is an actual knot exterior in an integral homology sphere. Assume its actual connected oriented Seifert surface \(Q\) of genus \(g\ge1\) has rim \(v\), and an actual symplectic generator system of \(Q\) lifts to loops in \(N\) with \(v\) their based product of commutators (or its consistent orientation inverse). Thus the commutator word is known before capping, not conjecturally inferred from the Seifert matrix. Also retain the actual primitive phase sending \(u\) to 1 and \(a\) to 2. No fibering is assumed. For this lemma the degree of \(\Delta_X\) need not be \(2g\).

## 1. A symplectic pairing for the possibly singular Seifert pencil

Let \(V\) be the integral Seifert matrix of the actual \(Q\) in a homology basis, so \(J=V-V^{\mathsf T}\) is the unimodular intersection matrix in the matching sign convention. Let \(\eta\ne \pm1\) be a simple root of \(\det(V^{\mathsf T}-zV)\). This is the true \(X\) Alexander polynomial up to a unit. Reciprocity makes \(\eta^{-1}\) another simple root. Choose nonzero vectors
\[
 (V^{\mathsf T}-\eta V)w=0,\qquad
 (V^{\mathsf T}-\eta^{-1}V)w'=0.
\]
Orient the order of the two true lid maps so those are the twisted equations; switching that order merely exchanges \(\eta,\eta^{-1}\). In the same physical lid's cohomology coordinates put \(p=Vw,\ q=Vw'\). Then
\[
                            p^{\mathsf T}J^{-1} q\ne0 .
\]

Indeed \(A=J^{-1}V\) exists even when \(V\) is singular, and
\[
 A^{\mathsf T}J+JA=V-V^{\mathsf T}=J.
\]
The two equations give \(Aw=\alpha w,\ Aw'=(1-\alpha)w'\), where \(\alpha=(1-\eta)^{-1}\). The exact determinant identity
\[
 \det(V^{\mathsf T}-zV)
  =\det J\,(1-z)^{2g}\det\bigl(A-(1-z)^{-1}I\bigr)
\]
near \(z=\eta,\eta^{-1}\) shows that these two eigenvalues have algebraic multiplicity one, since the indicated coordinate change has nonzero derivative. As \(w^{\mathsf T}J\) is a nonzero left eigenvector at \(1-\alpha\), it annihilates the generalized eigenspaces at all other eigenvalues. It cannot also annihilate the simple \(1-\alpha\) eigenline, so \(w^{\mathsf T}Jw'\ne0\). Now \(p=Jw/(1-\eta)\) and \(q=Jw'/(1-\eta^{-1})\). Substituting gives \(p^{\mathsf T}J^{-1}q=-w^{\mathsf T}Jw'/((1-\eta)(1-\eta^{-1}))\), as required. Both \(p,q\) are indeed nonzero with no rank assumption on \(V\). Under a simultaneous basis change the expression \(p^{\mathsf T}J^{-1}q\) is unchanged; in an ordered symplectic basis it is, up to the overall sign convention, the actual oriented surface cup pairing.

## 2. Local consequence under these genuine hypotheses

If a simple root \(\eta\) is positive real or on the unit circle, choose \(M^4=\eta\); \(\eta\ne\pm1\) here. The integral-cover Mayer–Vietoris proof and the old-\(\ell\) cap argument from the genus-one note are unchanged in any genus: the \(Q\) lift bounds the true \(v\), and the genuine \(X(a)\) marking has degree two in the full cover. Thus \(\Delta_E(s)=\Delta_X(s^2)\) and the abelian parameter \(M^2\) is a simple root for the actual \(E\). The same primary HPS slice gives the two reciprocal nonzero off-diagonal cocycles. They descend through \(N\to X\) because the first derivative on the genuine \(\ell\) is zero (the actual \(v\) is a product of commutators of identity-initialized page loops). As before, normalize each cocycle to vanish on \(u\); it is then zero on \(W\), and a coboundary on \(X\) would be zero by its vanishing on the shared \(a\) with nontrivial weight. This proves nonzero restrictions on \(X\). For the cut along \(Q\), the \(H^0\) difference \(1-\eta\) (respectively \(1-\eta^{-1}\)) is invertible. The two restricted classes therefore come from nonzero vectors in the corresponding Seifert pencils on the actual cut exterior. Alexander duality identifies its \(H_1\) with the linking-dual lattice, and its two actual lid maps are \(V,V^{\mathsf T}\) in the respective cohomology orientation. Thus §1 supplies the nonzero cup pairing on the same genuine page, in the very directions of the upper and lower slice derivatives.

Expanding the actual product of commutators defining \(v\), its diagonal quadratic term is (up to the common orientation choice) that cup pairing times \(\operatorname{diag}(1,-1)\): each commutator contributes \(p_{a_i}q_{b_i}-p_{b_i}q_{a_i}\) in a symplectic generator system, and at the abelian point there are no linear terms in any commutator. Consequently the true \(\ell=(u^2 v u^{-2})(u v u^{-1})\) has nonzero second-order peripheral eigenlog. In the positive-root case the two real HPS arcs reverse its leading sign. In the unit-circle case the one actual real \(\mathrm{SU}(1,1)\) arc has nonzero angular quadratic term, and the two continuous global deck shifts of \(\lambda\) across zero give opposite slopes. The exact slope-lift and continuity proof in the genus-one argument now yields a local two-sided interval of genuine nontrivial lifted representations of the actual fillings for this chart as well. There is no numerical radius, no claim for a particular original meridian outside it, and no claim that a higher-genus chart or an eligible simple root is forced.
