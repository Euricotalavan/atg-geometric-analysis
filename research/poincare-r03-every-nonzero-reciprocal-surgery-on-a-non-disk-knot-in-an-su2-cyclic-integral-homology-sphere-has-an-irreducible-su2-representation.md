# Every nonzero reciprocal surgery on a non-disk knot in an SU(2)-cyclic integral homology sphere has an irreducible SU(2) representation

Let \(Y\) be any actual closed oriented integral homology three-sphere such that every homomorphism \(\pi_1(Y)\to SU(2)\) has abelian image. Thus all of them are trivial, since \(H_1(Y;\mathbb Z)=0\); call this the SU(2)-cyclic hypothesis. Let \(K\subset Y\) be any actual smooth or PL knot **not bounding an embedded disk in \(Y\)**. Use its genuine meridian and preferred null-homologous longitude. For every integer \(n\ne0\), the actual reciprocal filling \(Y_{1/n}(K)\) admits an honest irreducible \(SU(2)\) representation. More strongly, if \(|n|\ge2\) then
\[
                    \boxed{\ \pi_1(Y_{1/n}(K))\text{ is infinite}.\ }
\]
Neither the original nor its knot exterior is required to be irreducible. The original is not assumed to be the standard sphere. This does not say that all nontrivial surgeries at arbitrary numerators have infinite group, or exclude a finite nontrivial group after coefficient \(+1\) or \(-1\).

For the actual hypothetical simply connected-original order-five Seifert residue, the [actual non-unknot theorem](poincare-r03-the-actual-order-five-transported-cone-fibre-is-not-an-unknot-and-many-reciprocal-daughters-are-not-simply-connected.md) verifies the required disk exclusion for the transported cone fibre \(f\). Therefore **every** actual reciprocal daughter \(Y_n\) with \(n\ne0\) has an honest irreducible \(SU(2)\) representation, and every actual daughter with \(|n|\ge2\) has infinite group. No exception for a possible non-injected daughter seam is needed after the non-disk input itself has been established. There is no conclusion here excluding the hypothetical original \(Y=Y_0\).

## 1. A genuine irreducible retained knot exterior, without closed sphere recognition

Put \(E=Y\setminus\operatorname{int}\nu K\), with its actual boundary torus. Use only the existence part of [Kneser's prime decomposition, Hatcher Theorem 1.5 and Proposition 1.4, physical pp.7–8](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=8) for compact orientable manifolds. A finite embedded sphere system gives an actual decomposition with a unique piece \(E'\) carrying the original torus boundary and closed factors \(Q_1,\ldots,Q_\ell\), after adding genuine cap balls on the sphere cuts. The retained piece can be chosen prime and hence irreducible because it has boundary (the orientable prime nonirreducible exception is the closed \(S^1\times S^2\)). Equivalently one can split along essential spheres until the retained torus-bearing piece is irreducible. No actual closed factor is recognized.

The actual meridian filling of \(E'\) is a closed \(Y'\) containing the same marked filled core \(K'\); the chosen sphere system lies off the attached torus. The actual connected-sum identifications commute with all fillings on that torus:
\[
             Y=Y'\#Q_1\#\cdots\#Q_\ell,\qquad
      Y_{1/n}(K)=Y'_{1/n}(K')\#Q_1\#\cdots\#Q_\ell.
\]
By homology of the sphere gluings in the first equality, every \(Y',Q_i\) is an actual integral homology sphere. The actual preferred longitude is unchanged on the torus: it was the null-homologous longitude in \(E\), and the closed \(Q_i\)'s have zero first homology, so it maps to zero also in \(H_1(E')\). The meridian remains the same attached disk boundary. These are genuine marked filled comparisons, not identifications of abstract groups.

Each fundamental group of the summands is a free factor of the corresponding actual connected-sum fundamental group by van Kampen. Any honest irreducible representation of one factor extends by the trivial homomorphisms on the others and stays irreducible. Thus \(Y'\) satisfies the same SU(2)-cyclic hypothesis; if a filled \(Y'\)-factor has an irreducible representation, so does the original filled manifold. If a filled \(Y'\)-factor has infinite group, the corresponding original filling has infinite group.

The knot \(K'\) does not bound a disk in \(Y'\). Suppose it did. The newly added known cap balls of the retained piece are disjoint from \(K'\). Make its proposed embedded disk transverse to their disjoint spherical boundaries. Any intersection consists of circles. Take an innermost intersection circle on one sphere, bounding its sphere disk with interior disjoint from the spanning disk. Replace the subdisk of the spanning disk cut off away from \(K'\) by a close normal push-off of this sphere disk on the side of its remaining collar. This is a genuine embedded disk replacement (smooth the joining circle), preserving the boundary \(K'\) and reducing the number of sphere circles. Perform it repeatedly, keeping the different spherical collars disjoint. The final embedded disk, having no sphere intersections and boundary off the added balls, is disjoint from their interiors. It lies in the actual retained component before adding these caps, which embeds back in \(Y\) with the original marked knot \(K\). This contradicts the assumed disk exclusion. This operation uses only these actual sphere cap balls and not a ball theorem in an unknown closed piece.

The knot \(K'\) is null-homologous in its actual integral homology sphere, and so has an oriented connected spanning surface. Its Seifert genus \(g>0\) because a genus-zero spanning surface would be an embedded disk just excluded. Its actual compact exterior \(E'\) is irreducible. These are exactly the topological hypotheses needed by the arbitrary-source instanton surgery theorem.

## 2. The true reciprocal filling has an irreducible SU(2) representation

Use [Baldwin–Sivek, *Stein fillings and SU(2) representations*, Corollary 4.10, arXiv:1611.05629, physical p.36](https://arxiv.org/pdf/1611.05629#page=36): a rational homology sphere of homology order at most five and framed instanton rank greater than that order has an irreducible \(SU(2)\) representation. The contrapositive at homology order one, together with the Euler characteristic one, proves that the genuine \(Y'\) is an integral instanton L-space. The actual \(1/n\) filling is again an integral homology sphere.

Suppose that \(Y'_{1/n}(K')\) admitted no irreducible \(SU(2)\) representation. The same group-only implication gives framed instanton rank one in this actual filling. Choose the orientation making its true coefficient negative, without changing ranks or genus. Apply the [direct rational genus-threshold and critical ray theorem](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md#3-direct-critical-ray-consequence-in-rank-one) to \(K'\subset Y'\). It applies to any integral instanton L-space source with positive genus irreducible knot exterior, not merely to a knot in the standard sphere. It shows
\[
                         2g-1\le\frac{1}{|n|}.
\]
Since \(g\ge1\), this forces \(|n|=1\) and \(g=1\); its exact critical implication also shows that this actual knot fibres.

For the genuine genus-one fibre, the symmetrically normalized Alexander polynomial is monic up to sign in degree one: the infinite cyclic cover is the actual fibre product with the real line, with its deck map induced by the fibre monodromy, so its order polynomial is \(\det(TI-h_*)\) up to a unit. The actual fibre is a once-punctured torus and \(h_*\) an integral automorphism of its rank-two homology. Symmetric normalization gives \(\Delta_{K'}(T)=\epsilon(T+T^{-1})+1-2\epsilon\), \(\epsilon=\pm1\); in particular \(\Delta_{K'}''(1)=2\epsilon\).

The genuine integer Casson invariants of both the source and the hypothesized SU(2)-cyclic target vanish: in the actual irreducible representation definition [Taubes, Definition 3.1, physical p.14](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-31/issue-2/Cassons-invariant-and-gauge-theory/10.4310/jdg/1214444327.pdf#page=14) there are no irreducible intersections, so the transverse count is vacuously zero. But the actual null-homologous surgery formula [Ni–Wu Proposition 3.1, physical p.10, stating the Boyer–Lines formula](https://arxiv.org/pdf/1009.4720#page=10) gives in its standard integer Casson normalization
\[
           \lambda(Y'_{1/n}(K'))=\lambda(Y')+\frac n2\Delta_{K'}''(1)
                                =n\epsilon .
\]
The lens term is zero: \(L(1,n)\) is the actual genus-one filling of the standard unknot with distance one from its meridian and thus the known \(S^3\). Orientation reversal can flip the common sign but not the nonvanishing. For \(n=\pm1\) this is nonzero, contradicting the hypothesized empty irreducible representation set. Therefore every \(n\ne0\) has an honest irreducible representation on \(Y'_{1/n}(K')\), hence on the actual original filled manifold by §1.

## 3. An actual finite-group contradiction for every \(|n|\ge2\)

For each signed filling orient the actual \(Y'\) so that its coefficient is \(-1/v\), \(v=|n|\ge2\), and set \(a=2g-1\). Use the actual bent complexes of that orientation and \(S=\sum_{-g<s<g}\dim H(A_s)\) as in the [exact finite rank-one rational cone formula](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md). The source rank is one and \(S-a\) is a nonnegative even integer. If \(S>a\), the exact formula implies
\[
               \dim I^\#(Y'_{-1/v}(K'))\ge1+v(S-a)\ge1+2v\ge5 .
\]
The actual [finite-group framed rank bound](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md) rules out a finite fundamental group.

If \(S=a\), the same exact critical formula gives an actual instanton L-space integer filling at coefficient \(-a\), and the genuine knot fibres and has the coherent chain in that chosen orientation. Thus the [exact coherent rational rank formula](poincare-r03-the-direct-rational-instanton-cone-gives-exact-large-ranks-and-the-complete-nonzero-rank-formula-in-the-l-space-ray-case.md#3-actual-coherent-chain-computation-at-every-nonzero-rational-slope) gives dimension \(va+|1-va|=2va-1\). For \(g\ge2\), one has \(a\ge3\), and this is at least eleven, contradicting finite group by the same rank bound.

In the remaining \(S=a,\ g=1\) case the actual fibred degree-one Alexander calculation of §2 applies. The SU(2)-cyclic source has \(\lambda(Y')=0\). Thus the actual \(1/n\) filling has \(|\lambda|=|n|=v\ge2\). The [abstract finite-group Casson bound](poincare-r03-an-actual-injected-opposite-lid-with-two-l-space-sides-forces-infinite-original-group-without-sphere-recognition.md#1-a-group-only-casson-bound-for-finite-integral-homology-spheres) gives \(|\lambda|\le1\) in every actual finite-group integral homology sphere, independent of geometry. This is again a contradiction.

All cases of \(v\ge2\) therefore force infinite genuine \(\pi_1(Y'_{1/n}(K'))\). The real connected-sum decomposition and its free-factor injection transfer it to the actual full filling in \(Y\). Applying to the genuine transported \(f\) gives the stated daughter result. No theorem here recognizes a finite or simply connected actual closed manifold from its group.
