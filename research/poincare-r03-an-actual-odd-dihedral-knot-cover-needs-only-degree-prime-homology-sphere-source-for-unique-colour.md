# An actual odd-dihedral knot cover needs only degree-prime homology-sphere source for unique colour

**R581 — exact prime-local source hypothesis in every odd dihedral degree.** Supply a genuine connected irregular degree-\(n\) dihedral covering \(Q\to S^3\), \(n\ge3\) odd, of an actual knot in the independently known sphere, with onto \(D_{2n}\) monodromy sending true meridians to reflections and with the genuine ordinary paired degree-two disk branches and one degree-one sheet at the knot. For \(n>3\) this is not called a simple covering. Fix an odd prime \(p\mid n\) for which the actual closed oriented \(Q\) is a mod-\(p\) homology sphere. No mod-two homology-sphere condition is required. Then \(N\), the actual regular \(2n\)-fold closure, is a rational homology sphere, and for the true ordinary double branch \(W\) of the base, writing \(k=v_p(n)\), necessarily
\[
\begin{split}
   H_1(N;\mathbb Z)_{(p)}&\cong C_{p^a},\\
   H_1(W;\mathbb Z)_{(p)}&\cong C_{p^{a+k}}\qquad(a\ge0).
\end{split}
\]
Their genuine intrinsic pro-\(p\) completions equal these cyclic groups.

If the actual source hypothesis holds for all primes dividing \(n\), then there is exactly one actual irregular degree-\(n\) dihedral covering class over the supplied marked base, up to sheet relabelling. For degree three the source **mod-three homology-sphere condition alone** suffices, not integral homology zero or vanishing mod-two homology. Every supplied finite positive symmetry group of that base then lifts faithfully to the very \(Q\). If additionally \(Q\) actually is irreducible and simply connected, any positive involution fixing an ordinary point off the base knot recognizes the actual known sphere by its genuine nonfree lift. If one of the primes at which the primary conclusion holds is \(3\bmod4\), the actual base knot is chiral.

No vanishing of the source's torsion at two or at primes not dividing \(n\) is required. No primary conclusion at a prime failing the stated source homology, no vanishing of the actual even torsion of \(N\), and no general topological source recognition is asserted. This strengthens the integral-homology-sphere source assumption of [the actual all odd-dihedral degree theorem](poincare-r03-every-actual-odd-degree-dihedral-knot-homology-sphere-cover-has-a-unique-colour-and-cyclic-primary-completions.md) using [the genuine prime-local cyclic-cover theorem](poincare-r03-an-actual-cyclic-rational-homology-sphere-cover-needs-only-trivial-primary-deck-action-for-the-cyclic-completion-theorem.md).

## 1. Rational homology without a mod-two assumption

Use exactly the genuine local monodromy argument in the preceding odd-dihedral theorem. Since \(n\) is odd, every reflection has one fixed sheet, all reflection subgroups are conjugate and each is self-normalizing. The genuine preferred base longitude is the identity in the actual dihedral monodromy, because it is a rotation centralizing the true meridian reflection. Thus the actual regular closure \(N\) maps to the supplied \(Q\) as the true double branch along the single degree-one pseudobranch knot \(J\), and to \(W\) as the ordinary free cyclic degree-\(n\) covering. These real constructions do not use source integral homology.

Since the actual \(Q\) is a mod-\(p\) homology sphere at the supplied prime, it is in particular a rational homology sphere (its finitely generated integral \(H_1\) has rank zero). We show that the actual \(N\) is also a rational homology sphere. Use genuine equivariant cellular models for this smooth finite dihedral action and its real quotients: take an equivariant triangulation and barycentric subdivision so that a simplex stabilized setwise is fixed pointwise. The ordinary quotient then has the corresponding orbit cells, and on the actual reflection quotient the orbit cells are of size one on the fixed knot and size two away from it. With rational coefficients the invariant or coinvariant cellular functor of any finite group is exact by averaging; the coinvariant cellular complex identifies with the genuine quotient complex after this admissible subdivision. Indeed both have an oriented generator for each cell orbit, its differential obtained by projecting actual boundary incidences. Equivalently, the invariant and coinvariant complexes identify via averaging. This also includes the genuine fixed branch cells, without pretending that the branched quotient is an ordinary covering.

Apply this to \(N/\langle s\rangle=Q\), for the actual chosen reflection \(s\). It gives
\[
                H_1(N;\mathbb Q)^{\langle s\rangle}
                     \cong H_1(Q;\mathbb Q)=0 .
\]
The action of \(s\) squares to identity; over the rationals its only possible eigenvalues are \(+1,-1\), and its invariant subspace is zero. Hence it acts by \(-I\) on the full actual vector space \(H_1(N;\mathbb Q)\). All true dihedral reflections are conjugate, so every one has the same minus-identity action. Their products generate the rotation group \(C_n\), which therefore acts trivially on \(H_1(N;\mathbb Q)\). Now the actual quotient \(N/C_n=W\) is an ordinary free cyclic covering and the same averaging (or the ordinary rational transfer) identifies
\[
                  H_1(N;\mathbb Q)=H_1(N;\mathbb Q)^{C_n}
                                      \cong H_1(W;\mathbb Q)=0.
\]
The last equality is the usual actual ordinary double-branch rational homology of a known-sphere knot: its group order is \(|\Delta_K(-1)|\), which is odd and nonzero. Thus \(N\) is the needed actual rational homology sphere by duality, independent of any source mod-two condition. This uses the full actual dihedral action, not an incorrect claim that a general double branch of a rational homology sphere must have finite first homology.

## 2. The actual primary reflection action

Fix the given odd prime \(p\mid n\), and take the genuine cellular complexes just used over the localization ring \(\mathbb Z_{(p)}\). The order of the reflection group \(\langle s\rangle\) is two, a unit in this ring. The coinvariants of its actual admissibly subdivided cellular complex again give the genuine quotient cellular complex of \(Q\); there is one generator for each actual orbit cell, including the fixed-knot cells. Exactness of averaging, using \(1/2\), now gives
\[
       H_1(Q;\mathbb Z_{(p)})\cong H_1(N;\mathbb Z_{(p)})_{\langle s\rangle}
             \cong H_1(N;\mathbb Z_{(p)})^{\langle s\rangle}.
\]
We make no such assertion over \(\mathbb Z_{(2)}\) for this branched action.

Since the actual \(Q\) is a mod-\(p\) homology sphere and is rationally a homology sphere, its \(p\)-localized \(H_1\) vanishes. The actual \(N\) is now known to be a rational homology sphere by §1, so its localized \(H_1\) is its finite \(p\)-primary group \(T_{(p)}\). The actual projectors \((1+s)/2,(1-s)/2\) split that module into its two eigensummands. The invariant part is zero by the displayed quotient-homology equality, so the true reflection acts by \(-I\) on \(T_{(p)}\). All actual conjugate reflections do also, and hence all genuine rotations act trivially there. This proves precisely the \(p\)-local action hypothesis, regardless of their action on the other primary summands.

The actual ordinary cyclic cover \(N\to W\) of degree \(n\) therefore meets the rational and localized action hypotheses of the genuine prime-local theorem. Its two cyclic primary groups and corresponding intrinsic pro-\(p\) groups have the asserted orders. The reasoning can be repeated at every odd \(p\mid n\) for which the supplied actual \(Q\) is a mod-\(p\) homology sphere.

## 3. Genuine colour, symmetry and established chirality consequence

When the source is a mod-\(p\) homology sphere at **all** primes dividing \(n\), all the required base double-branch primary groups \(E_{(p)}\) are cyclic of order at least \(p^{v_p(n)}\). Exactly as in §2 of the actual all odd-dihedral theorem, all onto \(E\to C_n\) maps have the identical kernel and differ only by an automorphism of \(C_n\). The actual affine permutations on the \(n\) vertices realize these automorphisms as conjugacies of the true reflection monodromy, and complete compatibly across the actual local branch charts. Thus the supplied cover is unique up to sheet relabelling over that fixed marked base.

The true irregular exterior deck group is trivial because the actual sheet stabilizer is the self-normalizing reflection subgroup. All actual finite positive base symmetries consequently lift uniquely and faithfully, with their genuine branch completions and original orders. A supplied positive involution with a fixed point off the knot then has a fixed point in its actual odd-\(n\)-point ordinary fibre. If the actual \(Q\) additionally is irreducible and simply connected, the same pre-Poincaré genuine nonfree cyclic-action recognition applies. The weaker homology assumptions alone make no such topological recognition.

Finally, at any prime \(p\mid n\) for which the primary conclusion holds and \(p\equiv3\pmod4\), the genuine base knot is chiral by the established [Friedl–Miller–Powell, *Linking Forms of Amphichiral Knots*, Theorem 1.1](https://www.maths.gla.ac.uk/~mpowell/determinant-of-amphichiral-knots-june-30-2017.pdf#page=1): an amphichiral knot's actual ordinary double branch cannot have nontrivial cyclic \(p\)-primary homology for such a prime. Our new input is the proven cyclicity, not a new amphichirality obstruction. This conclusion holds under the source hypothesis at that single prime, without requiring the other primary source conditions.

Thus the degree-prime homology condition suffices, notably the mod-three condition for the actual simple threefold case. No arbitrary branched presentation or source is recognized by this arithmetic alone. \(\square\)
