# The actual normalized threefold contact family has an exact stable-commutator-length contact lower bound

**R574 — true oriented word and exact algebraic value.** In the genuine normalized degree-three branched covering family over the independently known sphere with \(r=4n+1\), \(n\ge1\), of the [actual inertia word and unbounded contact theorem](poincare-r03-normalized-actual-threefold-covers-of-the-known-sphere-can-force-unbounded-ramified-disk-pseudobranch-contacts.md), every actual spanning disk of its real ramified preimage, made transverse to the actual pseudobranch, meets it in an even number \(a\) satisfying
\[
                  a\ \ge\ 2+2\left\lceil\frac{6n}{5}\right\rceil .
\]
Equivalently before rounding, \(a\ge2+\frac{12n}{5}=2+\frac{3(r-1)}5\). This strengthens the lower bound for this specific supplied marked family; it does not assert this minimum is attained, or that all other normalized covers of the known sphere have a corresponding lower bound.

## 1. The actual group quotient, with both oriented boundary words

Use the genuinely marked Seifert-base projection and its explicit block quotient established in §§1–2 of the [actual inertia word theorem](poincare-r03-normalized-actual-threefold-covers-of-the-known-sphere-can-force-unbounded-ramified-disk-pseudobranch-contacts.md). These give a genuine homomorphism from the actual regular closure group to
\[
               G=C_5*C_5=\langle x,y\mid x^5=y^5=1\rangle
\]
in which the three actual oriented inertia circle images are conjugates of \(w^{2n}\), where
\[
              w=x^2y^3x^{-2}y^{-3}=[x^2,y^3].
\]
The simultaneous inverse convention for the three orientations would just replace \(w\) by its inverse, which has the same stable commutator length. The actual orientation convention is fixed here to the displayed word. This uses the real phase slide and actual two circuits of the inertia loop in the base, not just a guessed class in a free product.

For any actual transverse spanning disk the [signed lift theorem, §1](poincare-r03-an-actual-simple-threefold-cover-with-hyperbolic-regular-closure-forces-at-least-four-pseudobranch-disk-contacts.md) makes its inverse image in the actual regular closure a surface with two boundary components, each projecting to the actual ramified disk rim with positive degree one. The contact number is even. At \(a=0\), its two disk lifts would have the nontrivial boundary images \(w^{2n}\), contradicting the normal form in this genuine displayed free product. At \(a>0\), the actual lifted surface is connected orientable of genus \(g=(a-2)/2\), with exactly two boundary circles and \(-\chi=2g\). Both induced oriented boundary conjugacy classes under the preceding actual homomorphism are \(w^{2n}\), not one positive and one negative.

## 2. Apply the exact free-product stable-commutator-length value

Chen–Heuer, *Spectral gap of scl in graphs of groups and 3-manifolds*, [Remark 7.5, printed p.47, physical p.47](https://lvzhouchen.github.io/papers/sclgap.pdf#page=47), gives the exact algebraic formula
\[
       \operatorname{scl}_{A*B}([u,v])=
                \frac12-\frac{1}{\min(\operatorname{ord}u,\operatorname{ord}v)}
\]
in particular for nonidentity finite-order elements \(u,v\) from the two distinct factors. The cited graph-product remark explicitly specializes to the retract onto the free product of the two nonadjacent vertex groups; here the entire graph product is exactly that free product, on two nonadjacent vertices. Both \(x^2\) and \(y^3\) have exact order five, since the two factor generators genuinely have order five. Therefore
\[
                         \operatorname{scl}_{G}(w)=\frac3{10}.
\]
Only this purely algebraic free-product result is used, not the later three-manifold geometrization applications in that paper.

For clarity the surface normalization is the one in Chen–Heuer [§1.1.2, printed pp.3–4, physical pp.3–4](https://lvzhouchen.github.io/papers/sclgap.pdf#page=4): if an orientable compact surface maps to a space with this fundamental group, with its boundary factoring through positive-degree covers of a fixed loop representing \(w\), of total degree \(d\), then
\[
                     \operatorname{scl}_{G}(w)\le\frac{-\chi^-(S)}{2d}.
\]
Here take a \(K(G,1)\) and map the actual lifted surface using the real group homomorphism in §1; this map exists by the standard CW realization of a fundamental-group homomorphism into an aspherical space. Each boundary image is freely homotopic to \(w^{2n}\) with its positive orientation. By homotoping the map on separate boundary collars, arrange both boundary maps to be exactly the indicated oriented degree-\(2n\) covering of the fixed \(w\)-loop. Therefore the actual surface is admissible with total degree \(d=4n\). It is neither a sphere nor a disk and its Euler contribution is \(2g\) (including zero for an annulus). We obtain
\[
                  \frac3{10}\le\frac{2g}{2(4n)}
                          =\frac{g}{4n}.
\]
Hence \(g\ge6n/5\). Since the genuine surface genus is an integer, \(a=2g+2\ge2+2\lceil6n/5\rceil\), as asserted. No tightness of a stable-commutator-length extremal surface in the actual branched three-manifold is inferred from this algebraic value. \(\square\)