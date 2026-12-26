# Every actual integral homology sphere two-unlink pullback has even total disk contact, and a nonstandard source needs at least eight

**Theorem.** Supply a genuine disjoint-branch Piergallini pullback of the independently known sphere by two actual connected simple threefold covers whose sources are independently known spheres and whose actual branch loci are disjoint two-component unlinks. Let the actual pullback \(Q\) be an integral homology sphere. For either of the two actual unlink factors take any **supplied genuine disjoint** pair of ordinary spanning disks \(D_1,D_2\), transverse to the entire actual other branch link, and let \(h_i\) count their true simple transverse contacts. Then each opposite threefold inverse disk surface is connected, and
\[
                 h_1+h_2\equiv0\pmod2.
\]
If \(Q\) is additionally a hypothetically nonstandard closed oriented irreducible simply connected source, every such genuine actual system satisfies
\[
          h_1,h_2\ge3,\qquad h_1+h_2\ge8 .
\]
In particular if one contact number is three then the other is odd and at least five. The genuine \(3,4\) and \(4,3\) cases are impossible. This is an actual contact parity obstruction, not a method to produce any specified low-contact disk system.

## Proof

By [the actual special-slit extraction from a two-unlink disk system](poincare-r03-every-actual-two-unlink-disk-system-induces-a-genuine-special-two-surface-threefold-cover.md), choose the coordinate opposite this disk system. Its actual degree-three simple map \(Q\to P\), with \(P\) the independently known intermediate sphere, has a true special slit presentation along the actual inverse surfaces \(F'_i=p^{-1}(D_i)\) in \(P\) of the other coordinate cover \(p:P\to S^3_{\rm known}\). Each inverse family consists of one or more actual connected oriented compact surfaces with boundary; its slit label is the original transposition for that disk. The two labels are distinct and the actual ordinary covering away from the genuine slits is trivial. The physical branch chart is part of that extraction proof, not inferred solely from the branch link.

We use the source graph calculation of [the actual general special-cover matrix theorem, §1](poincare-r03-every-actual-integral-homology-sphere-has-a-two-surface-special-cover-cut-and-an-exact-symmetric-coupled-seifert-matrix.md): if there are altogether \(k\) actual connected slit surface components, the source has three actual complementary banks connected by \(k\) true product-collar edges, each edge joining the two sheets transposed at its own slit. The actual complementary handlebody exterior in the known sphere is connected, and the same is true of each capped bank. Collapsing the actual banks and the surface directions of these collars maps the source onto this genuine connected incidence graph, inducing a surjection of fundamental groups by realizing successive edges with actual collar intervals and paths inside actual connected banks. The graph has three vertices and \(k\) edges, so its actual first Betti number is \(k-2\). Since \(H_1(Q;\mathbb Z)=0\), this forces \(k=2\). Each of the two inverse disk families is nonempty (the actual opposite closed covering is surjective), so both must be connected. This argument applies even to a standard or nonsimply-connected actual integral homology sphere; it does not require the separate nonstandard nonsplitting theorem.

For either connected actual degree-three inverse surface \(F'_i\), Riemann--Hurwitz for the true simple disk contacts gives \(\chi(F'_i)=3-h_i\). It has nonempty boundary, so its first integral homology is free of exact rank
\[
                          n_i=1-\chi(F'_i)=h_i-2.
\]
Now apply the **arbitrary boundary-count form** of the exact coupled symmetric Seifert matrix calculation in §2 of the same special-cover matrix theorem. Its proof chooses actual bases of cycles on each connected slit surface in the independently known lower sphere \(P\), with positive Seifert matrices \(M_i\) and actual mutual linking matrix \(L\) of their bases. It computes directly from the genuine reflected three-bank gluing, independently of the number of connected boundary circles of either surface, that
\[
 H_1(Q;\mathbb Z)\ \cong\
 \operatorname{coker}
 \begin{pmatrix}
 M_1+M_1^{\mathsf T}&L\\
 L^{\mathsf T}&M_2+M_2^{\mathsf T}
 \end{pmatrix}.
\]
The diagonal blocks use the genuine positive and reflected negative push-offs; the off-diagonal blocks are one copy of the actual mutual linking, not twice that linking. No restriction to a one-boundary knot slit of either surface occurs in this Mayer--Vietoris proof. The displayed actual matrix is integral symmetric with even diagonal. Its size is precisely \(n_1+n_2=h_1+h_2-4\), including \(n_i=0\) if an actual connected inverse surface is a disk. The actual integral homology sphere hypothesis makes its determinant \(\pm1\) (or the nonsingular empty matrix in the zero-size case). Modulo two it is therefore an alternating **nonsingular** bilinear form over \(\mathbb F_2\); such a form has even dimension, by successively splitting off a two-dimensional symplectic pair. Hence \(h_1+h_2-4\) and thus \(h_1+h_2\) are even.

Finally for the hypothesized nonstandard irreducible simply connected source, the [actual individual disk-contact theorem](poincare-r03-every-actual-unlink-factor-disk-of-a-nonstandard-simply-connected-prime-two-unlink-pullback-has-at-least-three-contacts.md) gives \(h_i\ge3\). A \(3,3\) actual system gives two connected genuine annular splitting surfaces in \(P\), by their exact Euler characteristics, and hence by the [actual special two-annulus recognition theorem](poincare-r03-every-actual-special-threefold-cover-with-two-disjoint-annular-splitting-surfaces-recognizes-its-simply-connected-source.md) recognizes the actual source as the known sphere. Thus the sum is greater than six and even, so at least eight. If one is three, the other must be odd and not three, hence at least five. This proves the precise assertions, without inferring the occurrence of either possible minimal row \(3,5\) or \(4,4\). \(\square\)