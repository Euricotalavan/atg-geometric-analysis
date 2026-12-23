# One actual handlebody motion drives fixed curves and proper stages far when the first Betti number is below the genus

Let \(M=A\cup_\Sigma B\) be an actual closed orientable Heegaard splitting of genus \(g\ge2\). If \(b_1(M)<g\), there is **one** orientation-preserving homeomorphism \(\Phi\) of the actual \(A\), with pseudo-Anosov boundary map \(\phi\) and stable curve-graph length \(s>0\), with the following two properties. For every fixed essential level curve \(c\),
\[
 d(\mathcal D_B,\phi^n c)=|n|s+O_c(1).
\]
For every fixed nontrivial **proper** same-level compressionbody \(C\subsetneq A\) and each fixed nontrivial same-level compressionbody \(D\subset B\), allowing \(D=B\),
\[
 d(\mathcal D(D),\mathcal D(\Phi^n C))=|n|s+O_{C,D}(1).
\]
This moves actual curves and partial stages in a fixed original splitting, not either complete original disk set. The estimates are not asserted uniformly over varying choices of \(c,C,D\).

## 1. Exactly the homological weakening needed for the opposite bank

Use the notation and the explicitly constructed matrices of [the actual rational-homology-sphere orbit theorem](poincare-r03-one-actual-handlebody-motion-drives-all-fixed-curves-far-in-any-rational-homology-sphere-splitting.md), §1. Mayer–Vietoris now gives
\[
 b_1(M)=\dim(L_A\cap L_B).
\]
Indeed the boundary-to-banks map has that kernel and both its source and target have dimension \(2g\); the subsequent map to \(H_0(\Sigma;\mathbb Q)\) is zero because the next map into the two connected bank groups in degree zero is injective. Thus \(L_A\ne L_B\); the two subspaces need not be transverse.

For \(g\ge3\) choose in the same integral symplectic coordinates a rational column basis \(\binom{X}{Y}\) of \(L_B\). The Lagrangian identity gives \(X^T Y=Y^T X\) and the stacked matrix has column rank \(g\). Consequently
\[
 (X-iY)^*(X-iY)=X^TX+Y^TY
\]
is positive definite. In particular \(\det(X-tY)\) is a nonzero polynomial, since it does not vanish at \(t=i\). Choose an integer \(t\) with \(\det(X-tY)\ne0\); the graph of \(tI\) is transverse to \(L_B\). Conjugate the same \(\operatorname{diag}(U,U^{-T})\), for the companion \(U\) in the previous proof, by the actual integral symplectic shear of parameter \(t\). Its only nonzero proper rational invariant spaces under every positive power are the Lagrangians \(L_A,\operatorname{graph}(tI)\). The first is **not contained** in \(L_B\), by the strict Betti assumption and equal dimension; the second is transverse. Neither is symplectic.

For \(g=2\) use unchanged the explicit symplectic matrix with a single size-two Jordan block at each of the positive reciprocal eigenvalues, as proved in that same theorem. Its only proper nonzero rational invariant subspace under each power is \(L_A\). Again \(L_A\) is not contained in \(L_B\) and is not symplectic. In both genera this gives precisely the previous two obstructions: no nonzero invariant subspace contained in \(L_B\), and no nonzero proper invariant symplectic subspace. No inversion of a singular homology pairing between the two banks is used.

Realize this boundary action over the actual \(A\) by [Hirose, Theorem 1.1, printed p. 158](https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1329-20.pdf#page=3), and make the actual pseudo-Anosov \(\Phi\) by the same Torelli multiplication in §1 of the previous theorem. Its homology is the stated matrix to power \(i=1\) or \(2\). Thus its action on \(H_1(A;\mathbb Q)\) is \((U^{-T})^i\), since this is the induced action on \(H_1(\Sigma;\mathbb Q)/L_A\). Every positive power of this interior action is irreducible: the proof for \(g\ge3\) is the same reciprocal companion argument, and in genus two the two distinct reciprocal powers are Galois conjugate over their real quadratic field.

The [actual opposite extension argument](poincare-r03-one-actual-handlebody-motion-drives-all-fixed-curves-far-in-any-rational-homology-sphere-splitting.md), §2, is now unchanged. Specifically a [Biringer–Johnson–Minsky](https://arxiv.org/pdf/1011.0021#page=1) actual extension over a nontrivial subcompressionbody of \(B\) would supply the nonzero invariant kernel inside \(L_B\), or, for a zero kernel, a proper nonzero invariant symplectic space from a true compressed negative boundary component. Both are excluded, so the two measured endpoints avoid the entire \(B\)-disk closure. The former triangle argument with a fixed \(B\)-meridian and [Abrams–Schleimer](https://arxiv.org/pdf/math/0306071#page=3) therefore proves the first assertion.

## 2. The same motion for actual proper stages

If either measured endpoint belonged to the disk closure of a fixed proper \(C\subsetneq A\), apply Biringer–Johnson–Minsky to the compact irreducible nontrivial compressionbody \(C\) and its actual compressible exterior boundary \(\Sigma\). The resulting power extends over a nontrivial \(E\subset C\) with the same exterior boundary. In the actual \(A\), its compression disks cut into genuine handlebodies; \(E\) still has negative boundary since it is proper in \(A\). Any positive-genus negative component carries the homology of one real cut handlebody, a nonzero proper free factor of the actual \(A\)-homology as in [the proper-family orbit proof](poincare-r03-one-actual-handlebody-orbit-gives-linear-distance-for-every-fixed-proper-partial-family.md), §2. This subspace is invariant under a further positive power: the asserted extension can be powered to preserve that negative component, and naturality on the common surjecting positive boundary compares its induced action with that of \(\Phi\) on \(H_1(A)\). This does not assume the chosen \(\Phi\) preserves \(E\). It contradicts the irreducible interior powers proved above.

Hence for each fixed pair the union \(\mathcal D(C)\cup\mathcal D(D)\) avoids both endpoints in its measured closure. Apply the arbitrary-subset quasi-axis argument of [Abrams–Schleimer, Thm. 6.2 and Lem. 8.3](https://arxiv.org/pdf/math/0306071#page=14) exactly as in §3 of the proper-family orbit theorem to obtain the lower bound. Choice of one fixed vertex on either side, and the displacement lemma, gives the upper bound. The moving disk set is physically \(\mathcal D(\Phi^n C)\), completing the second assertion for the original level.

The strict Betti hypothesis cannot in general be dropped. For the actual double of a genus-\(g\) handlebody by the identity, the two disk sets coincide, every motion extending over \(A\) preserves this shared set, and the distance from a moved fixed curve to it is constant. This manifold has \(b_1=g\). This only gives a sharp threshold for the universal assertion, not a converse for every splitting at equality.