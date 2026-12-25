# An actual rigid-cusp quotient of the native exterior has exact meridian monodromy and index divisibility

Assume the actual simply connected nonstandard native hyperbolic exterior hypotheses of the [flexible-cusp theorem](poincare-r03-an-actual-hyperbolic-native-exterior-over-a-nonstandard-simply-connected-original-has-no-proper-flexible-cusp-orbifold-quotient.md), and suppose its hyperbolic interior actually covers a proper orientable finite-volume hyperbolic orbifold with a rigid cusp. Let \(d\) denote the genuine covering degree. Orient the actual rectangular meridian and longitude coordinates so that their nonzero Euclidean translation vectors \(m,l\) have ratio \(\tau=l/m\) of positive imaginary part. The genuine cusp point group has order \(n=4\) (square) or \(n=3,6\) (hexagonal). Write \(a,b\) for relatively prime positive integers.

* For \(n=4\), necessarily \(\tau=i a/b\), the actual meridian has permutation order exactly \(a\) on the genuine coset fiber, \(a\ge2\), and \(4ab\mid d\).
* For \(n=3\) or \(6\), necessarily \(\tau=i\sqrt3\,a/b\), the actual meridional permutation order is exactly \(2a\), and
\[
                         \frac{2nab}{\gcd(b,3)}\mid d.
\]

These are restrictions on an actual supplied orbifold quotient, not claims of its existence.

## 1. The true coset fiber and the square case

Use \(H=\pi_1(E)<\Gamma\subset\operatorname{PSL}_2(\mathbb C)\) for the actual finite-index inclusion from the hyperbolic covering. Let \(P\) be the actual stabilizer of one lift of the unique downstairs cusp, chosen at the actual upstairs cusp. As in the [flexible-cusp argument](poincare-r03-an-actual-hyperbolic-native-exterior-over-a-nonstandard-simply-connected-original-has-no-proper-flexible-cusp-orbifold-quotient.md#1-actual-orbifold-peripheral-monodromy), \(P\) is transitive on the genuine coset fiber \(\Gamma/H\). Let \(\Lambda_P\) be its Euclidean translation lattice and let \(\Lambda_H=P\cap H\) in translation notation. The latter is a sublattice, as the actual lattice \(H\) is torsion free and a nontrivial orientation-preserving Euclidean rotation has a fixed point and finite order. Its actual basis is \((m,l)\). In particular
\[
          d=[P:P\cap H]=[P:\Lambda_P]\,[\Lambda_P:\Lambda_H]
                         =n[\Lambda_P:\Lambda_H].
\]

For a positive integer \(k\), the permutation induced by the meridional power \(\mu^k\) is the identity on every sheet if and only if \(p^{-1}\mu^kp\in H\) for every \(p\in P\), by the transitivity. These conjugates are the genuine rotated translation vectors of \(km\), under the finite point group \(P/\Lambda_P\). Thus its permutation order is exactly the smallest positive \(k\) for which all of these rotated vectors belong to \(\Lambda_H\). We do not suppose \(H\) normal.

For \(n=4\), \(\Lambda_P\) is invariant under multiplication by \(i\), and its rational translation space is \(m\mathbb Q(i)\), because \(m,im\) are linearly independent over \(\mathbb Q\). Since the native actual cusp is rectangular, \(\tau= i a/b\) for coprime positive integers \(a,b\). In the marked basis \((m,l)\), the rotated vector \(ikm=(kb/a)l\) lies in \(\Lambda_H\) exactly when \(a\mid k\). The other rotations are its negative or \(\pm km\), so no further condition occurs. This proves that the actual meridian permutation order is \(a\).

If \(a=1\) then \(\mu\) fixes every sheet; hence it belongs to the normal core of \(H\) in \(\Gamma\). The genuine simply connected meridional filling gives \(H=\langle\!\langle\mu\rangle\!\rangle_H\). Thus the cover would be regular and give \(\Gamma/H\subset\operatorname{Isom}^+(\operatorname{int}E)=1\) by the [actual native symmetry theorem, §4](poincare-r03-the-actual-hyperbolic-native-exterior-over-a-nonstandard-su2-cyclic-homology-sphere-has-odd-orientation-preserving-symmetry-order.md). This contradicts the proper quotient. Therefore \(a\ge2\).

Since \(\Lambda_P\) contains \(m,l=i(a/b)m\) and their rotations by \(i\), it contains \((m/b)\mathbb Z+(im/b)\mathbb Z\) by Bézout for \(a,b\). This lattice contains \(\Lambda_H=\mathbb Zm+\mathbb Z(i(a/b)m)\) with index \(ab\), as is seen on the two diagonal coordinates. Hence \(ab\mid[\Lambda_P:\Lambda_H]\) and \(4ab\mid d\). This divisibility does not identify the whole downstairs translation lattice with the smaller rotation-generated one.

## 2. The hexagonal case

For \(n=3,6\), the point group contains the rotation \(\zeta=-1/2+i\sqrt3/2\), and the rational translation space of \(\Lambda_P\) is \(m\mathbb Q(\sqrt{-3})\). The actual rectangular ratio is therefore \(\tau=i\sqrt3\,a/b\) for relatively prime positive \(a,b\). In the basis \((m,l)\) the vector \(\zeta km\) has coefficients
\[
                                  \left(-\frac{k}{2},\frac{kb}{2a}\right).
\]
These are both integral if and only if \(k\) is even and \(a\mid k/2\), equivalently \(2a\mid k\). The other order-three rotations are integral combinations of \(km\) and \(\zeta km\) since \(\zeta^2=-1-\zeta\). The order-six rotations add only their negatives. Thus the actual meridional permutation order is exactly \(2a\).

The genuine \(\Lambda_P\) contains the rotation-generated lattice
\[
                L=\Lambda_H+\zeta\Lambda_H
\]
(and this same \(L\) is invariant under the order-six rotations as well). In the true basis \((m,l)\), multiply all coordinate vectors by \(2ab\) to work in \(\mathbb Z^2\). The resulting generators of \(L\) are the four columns
\[
 \begin{pmatrix}
  2ab&0&-ab&-3a^2\\
  0&2ab&b^2&-ab
 \end{pmatrix}.
\]
Here the fourth column is the actual rotation of \(l\): \(\zeta l=-3a\,m/(2b)-l/2\). The six two-column determinants, up to sign, are
\[
        4a^2b^2,\quad 2ab^3,\quad 2a^2b^2,\quad
        2a^2b^2,\quad 6a^3b,\quad4a^2b^2 .
\]
Their positive gcd is \(2ab\,\gcd(2ab,b^2,3a^2)=2ab\,\gcd(b,3)\). Indeed \(\gcd(a,b)=1\) implies \(\gcd(b^2,3a^2)=1\) when \(3\nmid b\) and \(3\) when \(3\mid b\); in the latter case \(3\mid2ab\). By the determinantal index formula for a full-rank integer lattice, the index of the displayed column span in \(\mathbb Z^2\) is this gcd. The scaled original lattice is \((2ab)\mathbb Z^2\) of index \(4a^2b^2\). Consequently the exact relative index of the true rotation-generated superlattice is
\[
                         [L:\Lambda_H]
                             =\frac{4a^2b^2}{2ab\,\gcd(b,3)}
                             =\frac{2ab}{\gcd(b,3)}.
\]
As \(\Lambda_P\supset L\), this integer divides \([\Lambda_P:\Lambda_H]\); multiplying by \(n\) proves the claimed divisibility of the actual covering degree.

In both cases the computed meridional order is the exact order of its action on the actual fiber, equivalently its order in the finite permutation quotient by the normal core of \(H\). The covering itself need not be regular. No assumption of a finite action on the closed \(Q\) is made from the permutation quotient, and no conclusion about the arbitrary hidden-symmetry case is inferred beyond the stated necessary restrictions.