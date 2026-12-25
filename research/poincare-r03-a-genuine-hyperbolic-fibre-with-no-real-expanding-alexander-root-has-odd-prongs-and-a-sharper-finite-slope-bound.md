# A genuine hyperbolic fibre with no real expanding Alexander root has odd prongs and a sharper finite-slope bound

## 1. Actual orientation obstruction and degeneracy-prong budget (R560)

Let \(J\) be an actual fibre knot of genus \(g\ge1\) in an oriented integral homology sphere \(Y\), with genuine hyperbolic exterior \(E\), connected once-bordered actual fibre \(F\), its actual meridian–preferred longitude marking \((\mu,\lambda)\), and monodromy freely represented by the pseudo-Anosov map \(\varphi\) on the punctured surface. Suppose that its actual Alexander polynomial has no real root of absolute value greater than one; in particular this holds if all its roots are on the unit circle. Write \(n\ge1\) for the boundary prong number, and \(n_i\ge3\) for interior singularity prong numbers.

Then the actual stable and unstable foliations have at least two odd-pronged singularities on the capped surface, counting the marked boundary point. In particular
\[
\begin{array}{ll}
 n\ {\rm odd}:&n\le4g-3,\\
 n\ {\rm even}:&n\le4g-4.
\end{array}
\]
The maximal odd value \(n=4g-3\) forces exactly one interior singularity, of three prongs, and that point is fixed by the actual pseudo-Anosov map. At maximal even value \(n=4g-4\) there are exactly two interior three-pronged singularities. If the actual punctured-surface pseudo-Anosov map has no interior fixed points, then \(n\le4g-4\), and in its maximal even case the two interior three-pronged singularities must be exchanged.

These assertions are about the actual marked fibration, with no finite old cap or Floer hypothesis. The basic orientability result has a known stronger mod-two ambient statement in Schmalian–Sivek, *Lens space surgeries on knots of small genus*, [Lemma 3.1 and its proof, physical pp.5–6](https://arxiv.org/pdf/2609.39260#page=5); their Lemma 3.2 obtains the corresponding real dilatation root in the standard-sphere case. We give the direct homological argument below for the present actual integer homology sphere and combine it with the general marked cusp persistence.

Assume all prong numbers were even. Cap the single boundary of \(F\) at the marked puncture, obtaining the closed oriented genus-\(g\) surface \(\widehat F\) with the genuine capped pseudo-Anosov map. At an even-pronged singularity the orientation double cover of the stable tangent line has trivial monodromy on a small surrounding circle (the local line rotates by an integral multiple of \(2\pi\)); thus its orientation character extends across every singularity, including the genuine capped puncture. It gives \(o\in H^1(\widehat F;\mathbb F_2)\), zero exactly when the stable foliation is orientable on its regular part. Since \(\varphi\) preserves the foliation, \(\varphi^*o=o\).

The actual bundle has \(H_1(E;\mathbb Z)=\mathbb Z\), by the genuine meridional knot-exterior homology sequence over an integral homology sphere. The mapping-torus homology sequence therefore gives
\[
 \operatorname{coker}(\varphi_*-1:H_1(F;\mathbb Z)\longrightarrow H_1(F;\mathbb Z))=0.
\]
Capping the sole boundary induces an isomorphism on \(H_1\) of the fibre. The induced matrix \(\varphi_*-1\) on \(H_1(\widehat F;\mathbb Z)\cong\mathbb Z^{2g}\) is consequently unimodular, so its dual modulo two has zero kernel. Hence \(o=0\), the stable foliation is orientable, and so is the unstable one because the oriented surface identifies orientations of their transverse directions. In this case the actual capped pseudo-Anosov map has a signed real homology eigenvalue of absolute value equal to its dilatation \(\Lambda>1\); see the Thurston statement with both signs in Lanneau–Thiffeault, [Theorem 2.2, physical p.9](https://www.numdam.org/item/10.5802/aif.2599.pdf#page=9). Concretely a signed transverse measure integrates to a nonzero real cohomology class and the return map scales it by \(\pm\Lambda\) (the other measure has reciprocal scaling). The characteristic polynomial of the genuine fibre return action is the monic ordinary Alexander polynomial, by the actual infinite cyclic cover \(F\times\mathbb R\) of the bundle. This contradicts the hypothesis.

Thus there is an odd-pronged singularity. The Euler–Poincaré prong formula of the [actual stable-lamination finite-slope theorem](poincare-r03-a-genuine-hyperbolic-fibred-knot-with-finite-meridional-cap-has-a-genus-bound-on-all-nonintegral-finite-slopes.md) gives
\[
 n-2+\sum_i(n_i-2)=4g-4.
\]
The number of odd summands is even, so at least two prong numbers are odd. If \(n\) is odd, there is at least one odd interior prong and hence \(\sum_i(n_i-2)\ge1\). If \(n\) is even, there must be at least two odd interior prongs and the sum is at least two. The displayed inequalities follow. Equality respectively forces one or two three-pronged interior singularities with no further singularities, by the exact positive interior index budget. The map preserves the singularity prong types, so a unique interior one is fixed, and in the two-point case a fixed-point-free interior map must exchange them. This also proves the stated fixed-point-free bound.

## 2. The actual finite-slope consequence, allowing arbitrary old group

Let \(\delta=a\mu+b\lambda\) be the actual primitive degeneracy slope of the suspended stable lamination, with \(a>0\). The geometric prong-orbit computation in the linked finite-slope theorem gives \(a\le n\) and in fact \(a\mid n\): the return map preserves cyclic order on the actual \(n\) ideal directions at the blown-up puncture, and hence acts by one cyclic shift with all orbits of the same length. In particular if \(a\) is even, then \(n\) is even and \(a\le4g-4\). In all cases \(a\le4g-3\). If the actual pseudo-Anosov has no interior fixed points, then \(a\le4g-4\).

For every genuine nonintegral finite-group filling \(p\mu+q\lambda\), \(q\ge2\), essential-lamination persistence gives \(|pb-aq|\le1\). This application of persistence does not require that the old meridian cap have finite group. If \(b=0\), primitivity forces \(a=1\) and the actual finite slope contradicts \(q\ge2\). Thus \(|b|\ge1\), and the real marked coefficients satisfy
\[
 |p|\le (4g-3)q+1.
\]
If there is also no interior fixed point, the stronger \(|p|\le(4g-4)q+1\) holds. If the original actual meridional cap is finite, then \(|b|\le1\) by the same persistence and \(b=\pm1\), so all nonintegral finite slopes lie on the same signed integer degeneracy row \(|p-dq|=1\), \(d=a/b\), with the sharpened bounds on \(|d|\) and \(|d|\) even as above.

The argument uses the genuine punctured-surface map, actual singularity orbit, primitive marked slope and genuine group finiteness. It neither assumes an actual \(S^3\) knot nor recognizes the old closed source from its Alexander polynomial. ∎
