# Actual fixed-odd-determinant one-one power families have linear hyperbolic volume

In the fixed-odd-determinant power construction (or its actual order-five auxiliary specialization), fix the old two tangles and the one genuine equivariant pseudo-Anosov \(f\), with boundary actions \(\bar f\) on the twice-punctured quotient torus and \(f\) on its closed branched double. Let \(K_j\subset S^3\) be the actual branch knot at exponent \(j\); write \(E_j\) for its compact exterior and \(X_j\) for its actual closed branched double cover. There exist \(c,C>0\) and \(j_0\), depending on these fixed data, such that for every \(j\ge j_0\)
\[
                c j\ \le\ \operatorname{Vol}(\operatorname{int}E_j)
                   \ \le\ C j .
\]
These are the same knots, not a further altered gluing or a re-chosen determinant. The result is not an estimate for the unrelated original four-sector output.

## 1. The actual cap powers carry linearly many geometric blocks

By the exact one-one hyperbolicity test already proved, \(\operatorname{int}E_j\) is complete hyperbolic of finite volume for all sufficiently large \(j\). Let \(M^+,M^-\) denote the two fixed upstairs handlebodies with their genuine boundary identifications (choose the boundary orientation as in the theorem below), so \(X_j=M^+\cup_{f^j}M^-\). These pieces are compact, orientable, irreducible, and their free fundamental groups contain no \(\mathbb Z^2\). The positive invariant projective lamination of \(f\) misses the whole closure of the marked meridian set of \(M^+\); the negative one misses the corresponding closure for \(M^-\). This is exactly the genericity condition in Namazi–Souto, *Heegaard Splittings and Pseudo-Anosov Maps*, [author preprint §5, Theorem 5.1 and its proof, physical pp. 16–18](https://www.math.stonybrook.edu/~mlyubich/Archive/Geometry/Hyperbolic%20Geometry/Namazi-Souto.pdf#page=16), with \(\lambda^+\) their stable measured foliation class. The conclusion is not being applied to an unmarked repetition on a newly chosen splitting.

Here is the lower volume estimate from the actual proof, rather than from the pinching statement alone. In the infinite cyclic hyperbolic cover of the mapping torus of \(f\) let \(\Sigma_i=\Psi^i\Sigma_0\) be the translated slices, and \(E^-_i=(-\infty,\Sigma_i]\) its nested negative ends. Proof items (1) and (2) on physical p. 17 give a single fixed hyperbolic negative wing \(N^-\), with an end embedding \(h^-:E^-_{-n_0}\to N^-\). Off a fixed compact subset this map is uniformly as close to isometric as desired on every fixed-radius embedded ball. After a fixed index shift \(j=n+n_1\) the proof glues the marked pieces of \(X_j\) using these embeddings and the deck shift. Only the one translated slice collar at the cut indexed \(-n-n_0\) is interpolated; the part of that wing outside the interpolation collar has the unchanged metric of \(N^-\). Fix one positive-volume small closed ball strictly inside one slice block. Translate it by \(\Psi\): the balls lie in pairwise disjoint block interiors. For fixed curvature tolerance, at least \(n-O(1)\) of those translates lie both on the retained side of the \(n\)-dependent collar and outside the fixed compact bad set. Their \(h^-\)-images are genuinely disjoint in the model of \(X_j\), and the \(C^0\) comparison bounds each volume below by a fixed positive constant. With tolerance \(1/2\) the resulting smooth metrics \(g_j\) therefore satisfy
\[
                 \sec(g_j)\le -1/2,\qquad
                 \operatorname{Vol}(X_j,g_j)\ge c_0 j
\]
for all sufficiently large \(j\), after reducing \(c_0>0\). No claim about a constant-curvature closed metric on \(X_j\) is needed.

## 2. A uniform straight simplex bound survives the genuine meridian fill

For clarity one can prove the needed dimension-three straightening bound directly. In the simply connected cover of a closed metric with \(\sec\le-a^2<0\), cone geodesically from the first ordered vertex, recursively, to straighten each simplex. This defines the usual face-compatible chain map homotopic to the identity by the geodesic homotopy. A nondegenerate geodesic triangle ruled by rays from its first vertex has area at most \(\pi/a^2\): the second fundamental form vanishes on the radial direction, so the Gauss equation gives intrinsic curvature \(\le-a^2\). To handle the cone vertex literally, truncate it at a small radius. In radial coordinates \(dr^2+u(r,s)^2ds^2\) the inner edge has signed geodesic-curvature integral \(-\int u_r\,ds\le0\); \(u_r\ge0\) by the radial Jacobi comparison (or \(u''\ge a^2u\) and \(u(0)=0\)). The two radial sides and the outer geodesic side have zero geodesic curvature; the two truncated corner angles are right angles. Gauss–Bonnet gives total intrinsic curvature \(-\pi\) plus the two nonnegative outer corner angles and \(\int u_r\,ds\), hence area \(\le\pi/a^2\), also in the limit. Degenerate triangles have zero area.

For the cone on such a parametrized triangle, take a ray of length \(\ell\) from its cone tip to the triangle. A perpendicular variation \(J(r)\) along this ray has \(J(0)=0\) and satisfies \((|J|)''\ge a^2 |J|\); differentiating \(u'\sinh(ar)-a u\cosh(ar)\) yields the comparison
\[
      |J(r)|\le\frac{\sinh(ar)}{\sinh(a\ell)}\,|J(\ell)|
               \le e^{-a(\ell-r)}|J(\ell)|,\qquad 0\le r\le \ell .
\]
Use this for every perpendicular terminal vector, hence for the norm of the two-dimensional exterior power of its linear transport. The radial component does not enter the three-dimensional Jacobian. Integrating the resulting factor \(e^{-2a(\ell-r)}\) in \(r\) bounds the parametrized tetrahedron volume by the base area divided by \(2a\), including self-overlap with multiplicity; degenerate cases follow by approximation. Thus each straight three-simplex has absolute volume integral at most \(\pi/(2a^3)\). Integrating the volume form over a straightened real fundamental cycle and taking the infimum of the coefficient \(\ell^1\)-norm gives
\[
                        \|X_j\|\ \ge\
                  \operatorname{Vol}(X_j,g_j)/\bigl(\pi/(2a^3)\bigr).
\]
This is the dimension-three estimate of the geodesic straightening argument for negatively curved metrics (compare Inoue–Yano, *The Gromov invariant of negatively curved manifolds*, Topology 21 (1982), 83–89).

The actual exterior of the ramification knot upstairs, \(\widehat E_j\), is the ordinary unbranched double cover of \(E_j\). Completing the upstairs branched tube is one ordinary solid-torus attachment on the actual lifted meridian, giving \(X_j\); no geometry or length hypothesis on that filling slope is needed. Indeed Thurston's [original notes, Proposition 6.5.2 and Corollary 6.5.3, physical p. 16](https://library.slmath.org/books/gt3m/PDF/6.pdf#page=16) give nonincrease of the boundary-controlled simplicial norm on gluing along tori and zero contribution for the solid torus. His [Lemma 6.5.4, physical pp. 16–17](https://library.slmath.org/books/gt3m/PDF/6.pdf#page=16) identifies both relative norms for a compact core of a finite-volume hyperbolic interior. The metric on \(\operatorname{int}\widehat E_j\) pulls back the actual downstairs one and doubles its volume. Consequently
\[
       \frac{2\operatorname{Vol}(\operatorname{int}E_j)}{v_3}
          =\|[\widehat E_j,\partial\widehat E_j]\|'
          \ \ge\ \|X_j\|
          \ \ge\ \frac{2(1/\sqrt2)^3}{\pi}\,c_0 j ,
\]
where \(v_3>0\) is the regular ideal tetrahedron volume. This proves the linear lower bound without using any hyperbolicity assertion about the closed branched fill.

## 3. A fixed actual downstairs block gives the matching upper order

Choose small puncture collars around the two branch points and a representative of the induced punctured-torus map as a homeomorphism of the compact twice-holed torus \(F\). This is obtained by a small-disk collar isotope relative to the puncture points, respecting their permutation if there is one, and the original pairs are unchanged. The compact exterior is obtained from the two fixed bridge-arc exteriors by gluing their marked \(F\) boundaries (the two actual side annuli run along the removed arc tubes). Instead of multiplying the boundary maps one can insert \(j\) actual product collars \(F\times I\), each with in- and out-markings that implement \(\bar f\); the annular sides of these collars just extend the old peripheral annuli. Composing those gluing maps gives exactly the old exterior, up to a collar homeomorphism.

Fix a finite triangulation of the marked \(F\). Triangulate one such product collar relative to its two boundary copies with that same *labelled* triangulation in the respective in/out coordinates, and similarly triangulate the two fixed arc exteriors relative to their marked copies of \(F\). Prescribed end triangulations extend: in a PL version take a common subdivision and insert the two finite subdivision collars. There are only three fixed blocks. Thus the actual compact exterior has a relative fundamental cycle of norm at most \(Aj+B\) from its genuine triangulation; its torus boundary is the actual glued peripheral annulus system. Thurston's Lemma 6.5.4 gives hyperbolic volume at most \(v_3(Aj+B)\). This establishes the upper bound with the perfectly fixed determinant and the specified one-one markings still present.
