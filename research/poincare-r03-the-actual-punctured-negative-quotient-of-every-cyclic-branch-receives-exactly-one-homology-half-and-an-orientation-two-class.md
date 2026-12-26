# The actual punctured negative quotient of every cyclic branch receives exactly one homology half and an orientation two-class

**R569 — true nonorientable quotient, including the defining prime two and Alexander-root resonance.** Under the supplied genuine smooth isolated negative knot action of the [all-degree fixed-center theorem](poincare-r03-every-actual-cyclic-branch-of-a-smooth-isolated-negative-knot-action-has-exactly-two-fixed-centers-for-each-negative-lift.md), let \(W_m\) be the actual full cyclic \(m\)-fold branch, \(m\ge1\), with its actual deck generator \(t=\delta\) and any one genuine negative lift \(T=T_j\). By the [integral resonance theorem](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md), write the actual abelian group
\[
             H_1(W_m;\mathbb Z)\cong\mathbb Z^{2r}\oplus D\oplus D
\]
with \(D\) finite (unique up to isomorphism by finite abelian primary multiplicities). Remove invariant small open balls around the two actual fixed centers of \(T\), and let \(N_T\) be the quotient of what remains by the genuine free negative involution. Then \(N_T\) is a connected compact nonorientable 3-manifold whose boundary consists of precisely two genuine projective planes. Its actual orientation double cover is \(W_m\) minus the two indicated balls, and its integral homology satisfies
\[
            H_1(N_T;\mathbb Z)\cong\mathbb Z^r\oplus D\oplus C_2,
            \qquad b_2(N_T;\mathbb Q)=r .
\]
The \(C_2\) summand can be split by a loop of either actual projective-plane boundary; it detects the genuine orientation character. The decomposition of the other homology factors is an abelian-group statement, not a canonical geometric splitting, and no arbitrary knot symmetry is inferred.

## 1. Actual quotient group and boundary splitting

Average a genuine smooth metric under the chosen negative lift \(T\). At both isolated centers its linear action is \(-I\); sufficiently small invariant exponential balls are therefore acted on by central inversion, with the actual boundary antipodal. The complement \(W_m^\circ\) of their interiors is connected. Its genuine quotient by \(T\) is smooth with boundary the two actual \(\mathbb{RP}^2\)'s, and is nonorientable because the actual covering involution reverses the orientation of the connected orientable \(W_m^\circ\). Thus \(W_m^\circ\to N_T\) is precisely its orientation cover. Filling the two spheres of \(W_m^\circ\) with the original balls induces a \(T\)-equivariant isomorphism of first homology and, after ordinary choices of base paths, an isomorphism of fundamental groups: this follows directly from the simply connected ball and sphere in the two van Kampen gluings.

The genuine extension
\[
  1\longrightarrow\pi_1(W_m^\circ)\longrightarrow\pi_1(N_T)
    \xrightarrow{\;\omega\;} C_2\longrightarrow1
\]
splits. Indeed the actual loop representing the generator of one actual boundary \(\mathbb{RP}^2\) has orientation character nontrivial: the restricted cover is its connected antipodal sphere cover. Its image in \(\pi_1(N_T)\) has order exactly two, since its square is trivial already in the boundary and its orientation character is nontrivial. This is a genuine order-two section, not an assumed group-theoretic lifting of an arbitrary involution. Conjugation by this section acts on the covering group by the actual deck action up to inner conjugation, by path lifting; on first homology the inner choice disappears. With \(L=H_1(W_m;\mathbb Z)\), the abelianization of the actual semidirect product consequently gives the exact formula
\[
             H_1(N_T;\mathbb Z)\cong L/(T-1)L\oplus C_2 .
\]
The projected orientation character is zero on the first term and identity on the chosen section. We calculate the actual coinvariants in the next two sections.

## 2. Odd-primary and rational parts

Over \(\mathbb Q\) the genuine deck action \(t\) on \(L\otimes\mathbb Q\) has eigenvalues among roots of unity and none equal to \(1,-1\), as proved from the actual Alexander order in the fixed-center theorem. The relation \(TtT^{-1}=t^{-1}\) pairs the eigenspaces; hence \(T\) has trace zero on this \(2r\)-dimensional space and its two sign eigenspaces have dimension \(r\). Thus the actual coinvariants have rational rank \(r\).

Let \(\ell\) be any odd prime and work over the localization \(\mathbb Z_{(\ell)}\) at that prime. The actual involution on \(L\otimes\mathbb Z_{(\ell)}\) splits into its \(+1,-1\) eigenspaces using \((1\pm T)/2\); the coinvariants are the positive eigenspace. On the finite \(\ell\)-primary torsion \(B_\ell\) the genuine nonsingular torsion linking form of the oriented closed \(W_m\) is anti-preserved by \(T\), whether or not \(W_m\) has positive first Betti number:
\[
                    b(Tx,Ty)=-b(x,y).
\]
Each of its sign eigenspaces \(B_\ell^\pm\) is therefore isotropic, since \(2\) is invertible on its values of \(\ell\)-power order. The direct decomposition and nonsingularity give a perfect cross-pairing between them: an element annihilating the opposite eigenspace annihilates both, and the induced injections of each finite group into the other's character dual are isomorphisms by comparing their cardinalities. Thus \(B_\ell^+\cong B_\ell^-\) as finite abelian groups. From the known exact doubled group \(L\), each one has exactly the elementary-divisor multiplicities of \(D_\ell\). This determines the odd-primary torsion of the genuine coinvariants.

## 3. Exact two-local semilinear splitting, without dividing by two

Work now with the finitely generated \(\mathbb Z_{(2)}\)-module \(M=L\otimes\mathbb Z_{(2)}\). The actual full-branch description \(L=A/(t^m-1)A\) gives a true deck automorphism \(t\) on \(M\), and the actual Alexander order \(\Delta(t)\) annihilates it, by the integral Seifert presentation. Both \(\Delta(1)\) and \(\Delta(-1)\) are odd. Dividing the Laurent polynomial \(\Delta(t)-\Delta(\pm1)\) by \(t\mp1\) in \(\mathbb Z[t,t^{-1}]\) gives an explicit polynomial inverse to \(t-1\) and to \(t+1\) as endomorphisms of \(M\), since \(\Delta(\pm1)\) are units in \(\mathbb Z_{(2)}\). It follows that \(t-t^{-1}=t^{-1}(t-1)(t+1)\) is an automorphism. The commuting endomorphism \(t+t^{-1}\) reduces modulo two to the same invertible endomorphism. Its cokernel is finitely generated over the local ring and vanishes modulo two, hence is zero by Nakayama. A surjective endomorphism of this finitely generated Noetherian module is injective (its ascending sequence of kernels of powers stabilizes); thus \(t+t^{-1}\) is also an automorphism.

In the commutative endomorphism ring generated by \(t,t^{-1}\) and these inverses define
\[
            u=\frac{t}{t+t^{-1}},\qquad
            \bar u=\frac{t^{-1}}{t+t^{-1}}.
\]
These fractions denote compositions with genuine module automorphisms, not division by a scalar zero on some root. They satisfy \(u+\bar u=1\), and \(u-\bar u\) is an automorphism. The actual negative lift conjugates \(u\) to \(\bar u\), by the genuine deck inversion relation, and \(T^2=1\).

For each \(x\in M\) put
\[
       a=\frac{uTx-\bar u x}{u-\bar u},
       \qquad b=\frac{x-Tx}{u-\bar u}.
\]
Since \(T\) exchanges \(u,\bar u\), direct substitution gives \(Ta=a,Tb=b\), and \(x=a+ub\). The representation in this form is unique: if \(a+ub=0\) with \(Ta=a,Tb=b\), applying \(T\) and subtracting gives \((u-\bar u)b=0\), hence \(b=a=0\). This gives a \(\mathbb Z_{(2)}\)-module isomorphism
\[
                   M\cong M^T\oplus M^T,
       \qquad (a,b)\longmapsto a+ub .
\]
Moreover the norm \(1+T\) induces an isomorphism \(M/(T-1)M\to M^T\). For fixed \(x\), \((1+T)(ux)=x\), proving surjectivity. For \((1+T)x=0\), the identity \((1-T)(ux)=ux+\bar ux=x\) proves that its kernel is precisely \((T-1)M\). These formulas do not divide by two and remain valid for torsion of arbitrary two-power order, for even \(m\), and at actual Alexander-root resonance.

The genuine coinvariants localized at two therefore have one half of the free rank and one half of each two-primary elementary-divisor multiplicity of \(M\). These are exactly \(r\) and those of \(D_2\). Together with the odd-primary calculation and the rational rank, the finitely generated abelian group classification gives \(L/(T-1)L\cong\mathbb Z^r\oplus D\) integrally. Substituting in the actual boundary-split formula proves the asserted \(H_1(N_T;\mathbb Z)\), including its genuine orientation \(C_2\) summand. Finally \(\chi(W_m)=0\); removing the two balls gives \(\chi(W_m^\circ)=2\), so the true free double cover has \(\chi(N_T)=1\). Since \(N_T\) is connected with nonempty boundary, its rational \(H_3\) vanishes, and \(1-r+b_2=1\), proving \(b_2=r\). No higher integral homology or standard-sphere recognition is inferred. \(\square\)
