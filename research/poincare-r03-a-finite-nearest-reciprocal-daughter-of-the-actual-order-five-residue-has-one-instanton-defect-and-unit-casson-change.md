# A finite nearest reciprocal daughter of the actual order-five residue has one instanton defect and unit Casson change

Keep the [actual order-five reciprocal family](poincare-r03-reciprocal-surgery-on-the-actual-order-five-opposite-cone-fibre-preserves-the-old-marked-comparison.md), its original integral homology sphere \(Y=Y_0\), the real transported fibre \(f\subset Y\), and the actual preferred reciprocal daughter slopes \(1/n\) on its compact exterior. Assume the original group is trivial. The [actual marked four-hit comparison](poincare-r03-the-actual-order-five-alternate-inverse-core-meets-reducing-spheres-minimally-in-four-points.md) already excludes the original being the known \(S^3\), and the [true relative genus-three and nonlocal theorem](poincare-r03-the-actual-reciprocal-family-has-a-supplied-genus-three-splitting-and-the-transported-fibre-is-nonlocal-in-the-nonspherical-branch.md) gives an irreducible compact \(f\)-exterior with incompressible boundary. In particular the Seifert genus \(g=g(f)\) is positive.

Every nonzero reciprocal daughter has an honest irreducible \(\mathrm{SU}(2)\) representation, and all daughters with \(|n|\ge2\) have infinite group, by the [portable reciprocal theorem](poincare-r03-every-nonzero-reciprocal-surgery-on-a-non-disk-knot-in-an-su2-cyclic-integral-homology-sphere-has-an-irreducible-su2-representation.md). For either remaining daughter \(n=\pm1\), a finite group now has the following further necessary conditions:
\[
\boxed{\quad
\begin{gathered}
\pi_1(Y_n)\cong2I,\qquad \dim_{\mathbb C}I^\#(Y_n)=3,\\
\left|\lambda_{\rm Cass}(Y_n)\right|=1,\qquad
\left|\tfrac12\Delta_f''(1)\right|=1,\\
S=(2g-1)+2,\qquad c_{1,1}=0 .
\end{gathered}\quad}
\]
Here \(S\) and \(c_{1,1}\) are the actual bent homology sum and unanchored component count in the [signed rank-one rational cone](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md), in the orientation in which the selected daughter is at coefficient \(-1\). The middle bent grades therefore have rank one except for exactly one grade of rank three. Every actual graph path component is anchored. This is a necessary screen, not a claim that such a daughter exists or that the remaining two slopes are excluded.

## 1. The one-defect cone for either actual nearest daughter

The simply connected original is an integral instanton L-space by the no-irreducible rank implication used in the portable reciprocal theorem. For the signed nearest daughter, reverse the orientations of both original and filled manifold if necessary, making its actual coefficient \(-1\); the knot genus, compact-exterior irreducibility and dimensions are unchanged. Write \(a=2g-1\). The exact rank-one graph formula gives
\[
\dim I^\#(Y_n)=1+(S-a)+2c_{1,1},\qquad S\ge a,
\]
where every middle bent homology has positive odd dimension and \(c_{1,1}\) is a nonnegative integer. In fact \(S=a\) is impossible for a finite selected nearest daughter. In that case the actual integer critical filling is an instanton L-space, the restoring knot really fibres and the bent chain is coherent in this orientation, by the [general threshold and actual fibering theorem](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md). If \(g=1\), the independent [genus-one actual monodromy and Casson comparator](poincare-r03-a-genus-one-fibred-knot-in-an-su2-cyclic-integral-homology-sphere-recognizes-its-actual-sphere-ambient.md), applied to the simply connected ambient, makes it the actual known \(S^3\). This contradicts the given marked four-hit comparison. If \(g\ge2\), the coherent graph formula at \(-1\) instead gives \(2a-1\ge5\), contradicting the [finite homology-sphere group framed rank bound](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md).

Thus \(S-a\ge2\), and finiteness gives exactly rank three, \(S-a=2\), and \(c_{1,1}=0\). There are exactly \(a\) middle grades, each odd rank, so the claimed unique rank-three bent grade follows. The irreducible representation from the portable reciprocal theorem excludes the trivial group. The abstract finite IHS group classification gives \(2I\) for the remaining finite option, without recognizing its actual underlying manifold.

## 2. A finite rank-three group has a unit absolute Casson count

In fact, for any actual finite-group integral homology sphere \(M\) with \(\dim I^\#(M)=3\), the ordinary unframed instanton homology \(I(M)\) and the degree-eight reduced homology \(\widehat I(M)\) obey
\[
    2\le\dim\widehat I(M)\le\dim I(M)\le2 .
\]
The last two inequalities are precisely the finite-group ordinary critical count and graded subquotient argument in the [finite rank bound](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md). The first follows from Scaduto's Theorem 1.3: the rank-three framed group makes the half-graded kernel for \(u^2-64\) have dimension one; the degree-four invertibility on \(\widehat I\) doubles its full reduced dimension. Equality throughout implies that every individual graded subquotient has the same dimension as its corresponding ordinary graded component. There are exactly two nonzero reduced dimensions, one in grade \(j\) and one in \(j+4\), each of dimension one, because the degree-four map is invertible over \(\mathbb C\). The ordinary homology has the same graded dimensions. Both degrees have the same parity.

By the ordinary, not framed, instanton Euler characteristic identity \(\chi(I(M))=2\lambda_{\rm Cass}(M)\) of Taubes (see [Donaldson's own account, physical p. 135](https://ndl.ethernet.edu.et/bitstream/123456789/24956/1/S.%20K.%20Donaldson.pdf#page=135), and the original [Casson gauge-theoretic definition](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-31/issue-2/Cassons-invariant-and-gauge-theory/10.4310/jdg/1214444327.pdf)), the same parity gives \(\lambda_{\rm Cass}(M)=\pm1\). This does not require recognizing \(M\) as a spherical manifold or imposing a direct Morse-Bott count in the framed theory.

The original \(Y\) has zero Casson invariant because its actual irreducible character set is empty. The true preferred reciprocal Casson surgery formula [Ni--Wu, Proposition 3.1, physical p. 10](https://arxiv.org/pdf/1009.4720#page=10) gives \(\lambda_{\rm Cass}(Y_n)=n\Delta_f''(1)/2\), with the Alexander polynomial normalized symmetrically to value one. Hence for \(n=\pm1\) finiteness and the rank-three restriction force the asserted absolute unit Alexander coefficient. All computations used the actual transported fibre's preferred longitude; no labelling of an arbitrary slope on the old restoring exterior is made.
