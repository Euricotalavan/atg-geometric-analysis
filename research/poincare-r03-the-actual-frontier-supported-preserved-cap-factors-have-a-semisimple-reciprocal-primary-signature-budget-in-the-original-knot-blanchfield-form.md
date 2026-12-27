# The actual frontier-supported preserved-cap factors have a semisimple reciprocal-primary signature budget in the original knot Blanchfield form

**R653 — a residue-form obstruction at an actual fixed lower knot, not a claimed normalization of its Alexander form.** Retain the genuine fixed lower knot exterior, actual isolated short preserved-cap banks with mutually disjoint compact closures, actual local cuff generators and character, their actual frontier pushoffs in the original lower ordinary and cyclic banks, and the marked simultaneous rational Alexander injection and isotropy proved in [the actual rational Blanchfield isotropy theorem](poincare-r03-actual-frontier-supported-preserved-cap-alexander-torsion-is-blanchfield-isotropic-and-its-reciprocal-square-factor-divides-the-original-knot-polynomial.md) @20:53:26.503084Z. In particular these are the actual, not arbitrary abstract, submodules of the original knot Alexander module. No other geometric hypotheses are imposed and no geometrical occurrence of a cap follows from the algebra below.

Put
\[
R=\mathbb Q[t,t^{-1}],\qquad E=\mathbb Q(t)/R,\quad \overline t=t^{-1},
\qquad A=H_1(\widetilde X_K;\mathbb Q).
\]
Use the sesquilinear convention linear in the first variable and conjugate-linear in the second for the usual nonsingular Hermitian rational Blanchfield pairing \(\mathcal B:A\times A\to E\). Let \(U=\bigoplus_i U_i\hookrightarrow A\) be the genuine injected sum of the local cap modules, so \(\mathcal B(U,U)=0\) by the cited actual frontier theorem, and write \(f=\prod_i f_i\) for its Laurent-module order (up to a unit of \(R\)), where \(f_i\) is the actual corresponding cap determinant.

Let \(\pi\in R\) be a nonunit irreducible element which is reciprocal up to a Laurent unit, \(\bar\pi R=\pi R\). Suppose the actual primary module \(A_\pi\) is killed by \(\pi\) itself:
\[
\pi A_\pi=0.
\tag{1}
\]
Thus this is a **semisimplicity hypothesis on the actual global primary module**, not on its characteristic polynomial alone. In particular arbitrary multiplicity of \(\pi\) in \(\Delta_K\) is allowed, provided the elementary divisors in this primary part all have exponent one.

There is a canonical nondegenerate twisted Hermitian residue form \(\beta_\pi\) on the finite-dimensional vector space \(A_\pi\) over \(k_\pi=R/\pi R\). Its actual subspace \(U_\pi\) is totally isotropic. If \(\omega\in\mathbb C\) is a root of \(\pi\) on the complex unit circle, then at the corresponding embedding of \(k_\pi\) into \(\mathbb C\) one may multiply the residue form by a nonzero scalar to obtain a nondegenerate ordinary Hermitian form of signature \((r_\omega,s_\omega)\). For either of the two possible choices of its overall sign, the conclusion is the same:
\[
\boxed{\qquad
\sum_i \nu_\pi(f_i)\ \le\ \min(r_\omega,s_\omega)
\quad\text{at every such root }\omega .
\qquad}
\tag{2}
\]
Here the signature is a signature of the actual fixed global Blanchfield residue form, not an assigned form on an abstract local cap presentation. In particular, if that actual residue form is definite at even one unit-circle root, \(\pi\) divides none of the cap orders, even when its exponent in the global knot Alexander polynomial is greater than one.

## 1. The intrinsic nondegenerate residue form

Finite generation and torsion of the actual global knot Alexander module over the Laurent polynomial PID give its primary direct decomposition. For \(\pi\) as above, \(A_\pi\) is orthogonal to all the other primary summands. Indeed if \(\pi^e a=0\) and \(\psi^d b=0\) for two irreducibles, sesquilinearity gives
\[
  \pi^e \mathcal B(a,b)=0,\qquad \bar\psi^{\,d}\mathcal B(a,b)=0 .
\]
When \(\psi\) is not associate to \(\pi\), reciprocity of \(\pi\) implies \(\bar\psi\) is likewise not associate to \(\pi\). These two annihilators are relatively prime in \(R\); Bezout gives \(\mathcal B(a,b)=0\) even in the quotient module \(E\). Therefore the actual restriction to \(A_\pi\) has zero radical: an element perpendicular to all of \(A_\pi\) is perpendicular to every primary summand and hence to all of \(A\), and vanishes by global nonsingularity.

By (1) the values of this restricted form lie in \(E[\pi]=\{e\in E:\pi e=0\}\). There is a linear identification of this module with the field \(k_\pi\):
\[
E[\pi]\xrightarrow{\;\sim\;}R/\pi R,\qquad
h/\pi+R\longmapsto h+\pi R .
\tag{3}
\]
Indeed any element of \(E[\pi]\) has a rational representative \(g\) with \(\pi g\in R\), and changing the representative adds a multiple of \(\pi\) to this numerator. Multiplication by \(R\) is compatible, and the displayed map is onto with zero kernel. Define \(\beta_\pi(a,b)\) by applying (3) to \(\mathcal B(a,b)\).

Since \(\bar\pi R=\pi R\), the field \(k_\pi\) carries the induced involution \(z\mapsto\bar z\). The form \(\beta_\pi\) is linear in the first and conjugate-linear in the second variable over \(k_\pi\), by the actual sesquilinearity of \(\mathcal B\) and the linear identification (3). Put
\[
\eta=\pi/\bar\pi+\pi R\in k_\pi^\times.
\]
This is a well-defined nonzero class of a Laurent unit, and \(\eta\bar\eta=1\). The exact Hermitian identity inherited from the original form is
\[
        \beta_\pi(b,a)=\eta\,\overline{\beta_\pi(a,b)}.
\tag{4}
\]
In fact if \(\mathcal B(a,b)=h/\pi+R\), its conjugate has representative \(\bar h/\bar\pi\), so its numerator in (3) is \((\pi/\bar\pi)\bar h\). Thus (4) accounts explicitly for the choice of irreducible representative; there is no assumption that a Laurent-polynomial representative \(\pi\) itself is fixed by involution.

The zero radical of the original primary restriction and the injectivity of (3) give the zero radical of \(\beta_\pi\). Since \(A_\pi\) has finite dimension over \(k_\pi\), this is precisely nondegeneracy of its sesquilinear matrix. The actual isotropy \(\mathcal B(U,U)=0\) gives \(\beta_\pi(U_\pi,U_\pi)=0\), where \(U_\pi=U\cap A_\pi\). These subspaces are actual embedded primary summands: the primary splitting of the finite torsion submodule \(U\) agrees with its intersections with the global primary summands, because the polynomial primary projections on \(A\) restrict to the \(R\)-submodule \(U\).

The semisimplicity of \(A_\pi\) forces \(U_\pi\) to be semisimple as well, so
\[
  \dim_{k_\pi} U_\pi=\nu_\pi(\operatorname{ord}_R U)
                  =\sum_i \nu_\pi(f_i).
\tag{5}
\]
For the first equality, a basis of the vector space \(U_\pi\) gives a Laurent-module decomposition into copies of \(R/\pi R\), each contributing one \(\pi\) to the order. For the second, the actual simultaneous injection identifies \(U\) with the direct sum of the local modules, whose orders multiply over the Laurent PID. Thus (5) counts actual local elementary multiplicities, not only a count of formal determinant expressions.

## 2. Passage to a unit-circle root and the sharp linear bound

A complex root \(\omega\) of the irreducible Laurent element \(\pi\) is nonzero and algebraic. Evaluation at \(\omega\) is a field embedding \(\iota_\omega:k_\pi\hookrightarrow\mathbb C\): a Laurent denominator in the quotient is invertible precisely when nonzero mod \(\pi\), and therefore does not vanish at \(\omega\). On the unit circle this embedding intertwines the involutions, since the coefficients are rational and
\[
\iota_\omega(\bar t)=\omega^{-1}=\overline{\omega}.
\]
The nonzero element \(\iota_\omega(\eta)\) has absolute value one. Choose a complex scalar \(c\ne0\) with \(c\,\iota_\omega(\eta)=\bar c\); for example choose \(c=e^{-i\theta/2}\) if \(\iota_\omega(\eta)=e^{i\theta}\). Extend the vector space by this embedding:
\[
   V_\omega=\mathbb C\otimes_{k_\pi,\iota_\omega} A_\pi,\qquad
   W_\omega=\mathbb C\otimes_{k_\pi,\iota_\omega} U_\pi .
\]
The scalar extension of \(c\,\beta_\pi\), defined by its matrix in any \(k_\pi\)-basis and the compatible involutions, is an ordinary Hermitian form on \(V_\omega\). This follows directly from (4):
\(c\,\iota_\omega(\eta)\overline{\iota_\omega(\beta_\pi(a,b))}
=\overline{c\,\iota_\omega(\beta_\pi(a,b))}\).
It is nondegenerate because the determinant of the residue matrix was nonzero in the field, and the embedding preserves nonzero elements. Its signature has positive and negative ranks \(r_\omega,s_\omega\). Replacing \(c\) by another such scalar multiplies the form by a nonzero real number, so the unordered pair of ranks (and its minimum) is independent of this ambiguity. Replacing \(\pi\) by a Laurent-unit associate changes (3) only by an invertible scalar in the residue field, and hermitization again changes only by a nonzero real multiple; the same unordered ranks result.

The genuine subspace \(W_\omega\) is totally isotropic. Extension of fields preserves its dimension, and its scalar-extended form vanishes because the original \(\beta_\pi\) vanishes on every pair from \(U_\pi\). Diagonalize the actual Hermitian form into its positive and negative orthogonal subspaces. The projection of a totally isotropic subspace to the positive subspace is injective: a vector in its kernel belongs to the negative definite subspace, so a nonzero such vector would have strictly negative squared norm, incompatible with its isotropy. Similarly projection to the negative subspace is injective. Consequently
\[
\dim_\mathbb C W_\omega\le \min(r_\omega,s_\omega).
\]
Together with (5) this proves (2).

## 3. Scope and exact gain over the order-only obstruction

The global reciprocal-square-factor theorem alone bounds this sum by half the total primary dimension for a reciprocal prime. The actual semisimple residue condition permits the sharper signature bound, which may vanish even at an arbitrarily high primary multiplicity. The same intrinsic residue construction over \(k_\pi\) shows that if the twisted residue form itself has no nonzero isotropic vector, no cap order has the factor \(\pi\), irrespective of whether it possesses a unit-circle root.

These are necessary tests on actual supplied marked isolated-cap submodules in the original knot. They do not assert that an arbitrary prescribed residue form can be realized by varying the lower presentation, that there is a normalization making every actual primary form definite or semisimple, or that any arithmetic compatible candidate is geometrically realized. No non-semisimple primary part is covered by (2) without an additional argument about its higher filtration. No conclusion about recognition of an arbitrary source follows from this note. \(\square\)
