# At winding two every actual finite stratum-preserving middle-book action has order at most eight

**R615 — sharp actual stratum-preserving finite bound, including signed actions.** Supply the actual nonannular middle book with winding \(d=2\), and a genuine faithful smooth finite action \(K\) on it preserving the real page, solid-torus binding, and four actual attaching annuli setwise. Allow orientation-negative elements and exchanges of the two actual ports. Then
\[
                                   |K|\le8 .
\]
This order bound is attained by the genuine positive \(D_8\) action. The earlier genuine winding-two negative involution exists too; the present result does not classify which groups of order at most eight containing negative elements occur. It also does not exclude an arbitrary finite action of order sixteen **without** the stated actual stratum-preservation, or arbitrary negative diffeomorphisms at other windings.

## 1. Actual affine boundary action and the two necessary elements of an order-sixteen group

The [intrinsic signed action theorem](poincare-r03-every-actual-finite-signed-middle-book-action-injects-into-dihedral-eight-times-two-and-a-negative-binding-action-requires-winding-one-or-two.md) gives an injection \(K\to D_8\times C_2\) even without internal stratum preservation. Here the four actual unoriented intrinsic labels coincide with the real physical attaching annuli, because those were the recoverable page cuffs defined in the [intrinsic port-subgroup theorem](poincare-r03-the-two-actual-middle-book-port-subgroups-intrinsically-recover-the-page-and-its-four-typed-cuff-classes.md). The ambient orientation sign is the second factor. If \(|K|>8\), its image must be all sixteen elements of this order-sixteen group. In that case there exist a genuine positive element \(T\) of order four with actual cuff permutation \((1234)\), and a genuine negative involution \(C\) fixing all four actual labels, and they commute exactly. This is an implication of the faithful **group homomorphism**, not a statement about independently chosen noncommuting maps with those separate permutations.

Restrict these genuine maps to their invariant actual solid-torus binding, hence to its actual oriented boundary torus with four disjoint parallel annular strips. Average a smooth metric on that torus by its supplied finite boundary action. Uniformize its conformal class to the flat metric of area one. Every element is now an isometry: it preserves the original averaged metric, acts conformally or anticonformally on the Riemann surface, and hence preserves the unique flat metric of that conformal class and area. In a Euclidean universal-cover chart any such isometry is affine. We may put the lattice coordinates in the given actual integral basis \((\gamma,\tau')\) of its first homology, without requiring that these affine coordinates be orthonormal. Here, exactly as in [the actual signed lower constructions](poincare-r03-the-actual-middle-book-realizes-order-sixteen-at-winding-one-and-a-negative-involution-at-winding-two.md), replace the transverse basis vector by \(\tau'=\tau+\frac{\rho-1}{2}\gamma\) so that the same actual meridian is
\[
                                    r=\gamma+2\tau'.
\]
This changes only the basis of the lattice, not the binding or its actual filling slope. The actual annular strips in the resulting flat metric need not be geodesic or straight; none of the next arguments assumes this.

Both \(T\) and \(C\) preserve the actual circular order of the four strips on the boundary. Indeed one acts by their actual quarter-cycle, the other by the identity. In the cylinder cover corresponding to \(\langle\gamma\rangle\), disjoint lifted essential core curves are ordered by the two ends of the cylinder. A map preserving the primitive core slope and inducing sign \(+1\) on the actual transverse quotient lattice preserves those ends, and one inducing sign \(-1\) exchanges them. The latter reverses the induced cyclic order of the four distinct annuli downstairs. Hence each of \(T,C\), which induces an order-preserving permutation of four distinct positions, has sign \(+1\) on this transverse lattice. This argument uses the actual embedded parallel annular ring, independent of its curve shapes.

The positive element \(T\) has determinant \(+1\) on the binding torus, and preserves the primitive core class up to sign because it preserves the indicated annular system. With transverse sign \(+1\), its core sign is \(+1\) and its homology matrix has the form \(\left(\begin{smallmatrix}1&k\\0&1\end{smallmatrix}\right)\). Finite order forces \(k=0\). In the flat torus model \(T\) is consequently a pure affine translation by a vector \(v\) modulo its actual lattice. Because \(T^4=1\), this vector has the actual coordinates
\[
                               v=(a/4,b/4),\qquad a,b\in\mathbb Z.
\]

The negative element \(C\) has determinant \(-1\) on this same torus, so its core sign is \(-1\) and its transverse sign \(+1\) as above. Its matrix in the true basis \((\gamma,\tau')\) is \(\left(\begin{smallmatrix}-1&k\\0&1\end{smallmatrix}\right)\). It must send the genuine solid-torus meridian \(r\) to \(r\), since its transverse coefficient \(2\) remains \(2\). This gives \(-1+2k=1\), or \(k=1\). Thus its linear part is exactly
\[
                              A=\begin{pmatrix}-1&1\\0&1\end{pmatrix}
\]
in these actual affine lattice coordinates, with an undetermined genuine translation part.

## 2. The transverse translation of the actual quarter element cannot have even numerator

Suppose \(b\) were even. Then the genuine \(T^2\) boundary translation would have zero transverse coordinate modulo the integer lattice, and be a pure longitudinal translation. Use the actual cyclic cylinder cover of the binding boundary in the primitive \(\gamma\)-direction, explicitly \(\mathbb R^2/\mathbb Z(1,0)=S^1_\theta\times\mathbb R_\phi\) in the chosen affine coordinates. The map \(T^2\) has there the lift translating by \((a/2,0)\) modulo the longitudinal period. This lift has square the identity on the **whole cylinder** and preserves both of its actual ends.

Choose any embedded essential core of one of the real marked strips on the binding boundary torus. Its \(T^2\)-image lies in the opposite marked strip, because the actual permutation of \(T^2\) is \((13)(24)\). The two genuine cores are disjoint; each lifts to an embedded essential simple closed curve in the cylinder, because the core slope is exactly \(\gamma\). Take one lift of the first core and its image under the specified lift of \(T^2\); these are disjoint because the downstairs curves are disjoint. Each separates the cylinder into two components, one tending to each end, so the two curves have a strict order (one lies in the end component above the other). A homeomorphism preserving cylinder ends preserves this strict order. But the specified lift has square identity and takes the first curve to the second, thus takes the second back to the first, reversing their strict order. This contradiction uses the actual disjoint curves in the actual cylinder, not a flux calculation assuming flat straight cores.

Therefore \(b\) is odd.

## 3. Contradiction to the actual group relation

The actual boundary maps of the genuine \(C,T\) commute because the elements commute in \(K\). In the invariant flat coordinates \(T\) is translation by \(v\) and \(C\) has linear part \(A\). Their exact affine commutation forces \(Av=v\) modulo the lattice, independently of the translation part of \(C\). By the matrix and vector above, the first coordinate of \(Av-v\) is
\[
                                    \frac{-2a+b}{4}.
\]
Since \(b\) is odd, its numerator is odd and it is not an integer. This contradicts commutation on the actual torus. The required pair \(C,T\) in an order-sixteen action cannot exist. Thus \(|K|\le8\) for the stated actual stratum-preserving winding-two class, and the previously constructed genuine positive \(D_8\) attains it. The argument applies to the supplied simultaneous finite action on the true binding and its actual annular ring, and is not a claim that arbitrary signed actions preserve that ring. \(\square\)
