# An actual hyperbolic native exterior over a nonstandard simply connected original has no proper flexible-cusp orbifold quotient

Supply an actual irreducible nonstandard simply connected closed oriented three-manifold \(Q\), a genuine hyperbolic knot exterior \(E\subset Q\) with its actual meridian \(\mu\) and longitude \(\lambda\), and the actual free orientation-reversing native involution with peripheral action \((\mu,\lambda)\mapsto(\mu,-\lambda)\). If its complete hyperbolic interior actually covers an orientable finite-volume hyperbolic orbifold with a flexible (nonrigid) cusp, that covering is of degree one. Consequently any proper actual orientable hyperbolic orbifold quotient has a rigid cusp. In particular, if the genuinely marked cusp parameter lies in neither \(\mathbb Q(i)\) nor \(\mathbb Q(\sqrt{-3})\), the orientation-preserving commensurator of the lattice of \(E\) equals the lattice itself, and the full commensurator equals its full normalizer, which contains that lattice with index two.

## 1. Actual orbifold peripheral monodromy

Write \(H=\pi_1(E)\subset\operatorname{PSL}_2(\mathbb C)\) using the complete hyperbolic lattice, and suppose the actual orientable orbifold quotient is \(\mathbb H^3/\Gamma\), with \(H\) of finite index in \(\Gamma\). Since \(E\) has a single cusp, the quotient has exactly one cusp, and for a fixed lift of that cusp its parabolic stabilizer \(P\subset\Gamma\) satisfies \(\Gamma=PH\) (equivalently \(P\) is transitive on the cosets of \(H\)). This is the standard double-coset description: the cusps upstairs over the one downstairs cusp correspond to the \(H\)-orbits of its lifts, in bijection with the \(P\)-orbits on the coset fiber. The actual meridional element \(\mu\) in \(H\) lies in the image of this actual peripheral subgroup after we choose the lift at the cusp of \(E\).

Recall the Euclidean peripheral classification used in [Neumann–Reid, *Arithmetic of hyperbolic manifolds*, §8 and Proposition 9.1, printed pp.303,306–307](https://www.math.columbia.edu/department/neumann/preprints/nrarith.pdf#page=31). An orientable flat two-orbifold cusp group is a rank-two lattice of translations extended by a cyclic point group of order \(1,2,3,4,6\). Orders \(1,2\) are the flexible cases, with torus or \(S^2(2,2,2,2)\) cross-section; \(3,4,6\) are rigid. This follows directly because the finite linear rotation group preserves the translation lattice, so \(2\cos\theta\) is integral, restricting the finite order to that list. The translations are a rank-two lattice because the Euclidean cross-section is compact. An element with nontrivial rotation part is a rotation about a fixed point of the Euclidean plane, hence has finite order as a cusp isometry; there is no screw-translation part in two Euclidean dimensions. The genuine meridian \(\mu\) is a translation, since its manifold cusp stabilizer \(P\cap H\) is a torsion-free rank-two parabolic lattice.

In a flexible cusp every element \(p\in P\) acts on this translation by
\[
                        p^{-1}\mu p=\mu^{\pm1}.
\]
The genuine meridional filling of \(E\) is the simply connected \(Q\), so \(H=\langle\!\langle\mu\rangle\!\rangle_H\) by van Kampen. For every coset sheet \(pH\) of the actual connected cover we now have \(p^{-1}\mu p\in H\), hence the monodromy of \(\mu\) fixes that sheet. By the transitivity above, \(\mu\in\operatorname{core}_\Gamma(H)\); its actual normal generation gives \(H=\operatorname{core}_\Gamma(H)\). Therefore the actual orbifold covering is regular, and
\[
                      \Gamma/H\ \subset\ N^+(H)/H
                               =\operatorname{Isom}^+(\operatorname{int}E).
\]
The right equality is the actual normalizer description of orientation-preserving hyperbolic isometries. The [native symmetry theorem, §4](poincare-r03-the-actual-hyperbolic-native-exterior-over-a-nonstandard-su2-cyclic-homology-sphere-has-odd-orientation-preserving-symmetry-order.md) makes this group trivial. It follows that \(\Gamma=H\). This is the flexible-cusp normality argument of Neumann–Reid extended here by direct actual meridional normal generation, without assuming that the ambient \(Q\) is the known sphere. The key point added to ordinary normality is triviality of the orientable symmetry group under the supplied simply connected native hypotheses.

## 2. Actual cusp field and commensurator

The [actual native nonarithmetic theorem](poincare-r03-an-actual-hyperbolic-native-exterior-over-a-nonstandard-simply-connected-original-is-nonarithmetic.md) shows that \(H\) is nonarithmetic. Margulis' commensurator theorem, as stated for this exact Kleinian setting in [Neumann–Reid, §1, printed p.274](https://www.math.columbia.edu/department/neumann/preprints/nrarith.pdf#page=2), then makes \(C^+(H)=\operatorname{Comm}_{\operatorname{PSL}_2(\mathbb C)}(H)\) discrete, containing \(H\) with finite index. Thus it defines a genuine orientable finite-volume hyperbolic orbifold quotient \(\mathbb H^3/C^+(H)\) of this actual exterior.

If this quotient is proper, §1 forces its unique cusp to be rigid. The translation lattice \(\Lambda\subset\mathbb C\) of such a cusp is invariant under rotation by a primitive third, fourth or sixth root of unity \(\zeta\). If \(v\ne0\) belongs to \(\Lambda\), the vectors \(v,\zeta v\) are linearly independent over \(\mathbb Q\) and span the entire rational two-dimensional translation space. The actual meridian and longitude translation vectors \(m,l\) of \(E\) lie in this space, since they belong to the covering manifold's peripheral lattice. Consequently
\[
               \frac{l}{m}\in\mathbb Q(\zeta)
                    =\begin{cases}
                     \mathbb Q(i),&\operatorname{ord}\zeta=4,\\
                     \mathbb Q(\sqrt{-3}),&\operatorname{ord}\zeta=3,6.
                     \end{cases}
\]
Neither changing the horosphere nor changing the oriented complex coordinate by a common similarity affects the ratio, up to complex conjugation when the ambient orientation choice is reversed. This is the familiar rigid-cusp field restriction in [Neumann–Reid §8, printed p.303](https://www.math.columbia.edu/department/neumann/preprints/nrarith.pdf#page=31), here with the two actual marked translation vectors. By the native rectangle result the ratio is purely imaginary, so the two exceptional possibilities reduce in these coordinates to \(i\mathbb Q\) and \(i\sqrt3\,\mathbb Q\).

Outside these two fields, the quotient cannot be proper, so \(C^+(H)=H\). The full commensurator contains the full normalizer, including the genuine orientation-reversing isometric representative \(j\) from the native symmetry theorem. Multiplying any orientation-reversing commensurator element by a fixed lift of \(j\) produces an orientation-preserving commensurator element, which lies in \(H\). Thus the full commensurator is the union of \(H\) and this one normalizer coset, equal to the full normalizer and of index two over \(H\). There are no hidden symmetries under the supplementary actual cusp-field assumption.

Neither the rigidity nor the excluded cusp-field values are inferred to be impossible in general. This proof does not force the native exterior to exist, its cusp parameter to avoid the two fields, or an arbitrary orbifold quotient to have a flexible cusp.