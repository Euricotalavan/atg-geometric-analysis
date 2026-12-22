# Near two longitude stations, at least three double pages coalesce in the bounded H² regime

**Exact assertion.** In an exact H² distance table in a Euclidean book using at most two literal spine longitudes, at most two pages can be complete doubles. If four different open pages are occupied, at most **one** of them can be a complete double. A complete double means two distinct marked labels on that page. The second assertion uses actual H²; the first works in every real hyperbolic dimension.

**Uniform compact consequence.** Fix \(0<h_{\min}\le H_{\max}<\infty\), \(L_{\max}<\infty\), and \(\rho>0\). There is \(\delta>0\) such that any exact H² four-double layout with heights in \([h_{\min},H_{\max}]\), longitude span at most \(L_{\max}\), and all eight longitudes in the union of two intervals of lengths at most \(\delta\), has at most one within-page pair of length at least \(\rho\). Equivalently at least three within-page pairs have length \(<\rho\). No numerical \(\delta\) is asserted.

The elementary and scalar station facts used in the proof are in the [all-scale three-longitude note](R191-three-longitude-four-double-exact-no-eight.md). They hold for a fixed subtable, irrespective of additional labels.

## 1. At most two complete doubles on two stations

Select any three hypothetical double pages. Two spanning pages would span the same only station pair and unfold to a strict convex quartet, impossible. Thus at least two pages are vertical. Vertical doubles at two different stations likewise unfold to a strict convex quartet, so these two share their station. Then no mark from a third page may be at that station. The third double can neither span (that would use the shared station) nor be vertical at the shared station or at the other station. This proves at most two complete doubles.

## 2. Four occupied pages strengthen this to at most one in H²

If two complete doubles are present, keep them and one label from each of two other occupied pages. Two spanning doubles are again impossible. If both doubles are vertical, their station must be shared. All exterior marks avoid that station, and in H² at most one exterior mark may be at any other given longitude by the shared-fiber argument in the three-longitude note. The two remaining exterior marks cannot both fit the one other station.

It remains that one complete page is vertical and the other spans. Call the vertical marks \(A_1,A_2\), their station \(x_A\), the span's mate at that station \(B_0\), and the other span mark \(B_1\), at station \(x_B\ne x_A\). The true three-label geodesic has signed coordinates \(a_1,a_2,-b_0\), where \(0<a_1<a_2\) and \(b_0>0\). Neither of the other two pages can place a mark at \(x_A\), since together with \(B_0\) it would give two different exterior pages sharing the vertical double's station. So the two marks \(P,Q\) of these other pages both lie at \(x_B\). By the scalar unique-root lemma at the true \(A_1,A_2,B_0\) line, they must have the same height, say \(h>0\): they have the same horizontal gap \(W=|x_A-x_B|>0\) from the triple, and (1) of the three-longitude note has at most one root in the depth. Their distances to both \(A\) anchors agree. In H² they are therefore distinct reflections across the anchor geodesic; they cannot be two coincidences because their actual mutual distance is \(2h>0\).

The labeled span mark \(B_1\) is equidistant from \(P,Q\) (both are different pages, same longitude and equal heights). It lies on their true perpendicular bisector, namely the \(A\) geodesic. If \(B_1\)'s height is \(b>0\), its distances to the two positive signed anchors are prescribed by the book as
\[
 d_i=\sqrt{W^2+(a_i+b)^2}>a_i,\qquad d_2>d_1.
\]
A point of coordinate \(s\) on that geodesic would satisfy \(|s-a_2|>a_2\), so either \(s<0\) or \(s>2a_2\). The latter would give \(d_2<d_1\), impossible. For \(s<0\), however, \(d_2-d_1=a_2-a_1\). The prescribed difference is strictly smaller because \(t\mapsto\sqrt{W^2+(t+b)^2}\) has derivative strictly less than 1 for finite \(t>0\). This contradiction completes the exact assertion.

## 3. Compactness with possible same-page collisions

Suppose the uniform consequence failed for widths tending to zero. Translate all book longitudes so the minimum is zero; the eight \((x,h)\) coordinates lie in the fixed compact rectangle \([0,L_{\max}]\times[h_{\min},H_{\max}]\) and their page assignments are fixed. Pass to a coordinatewise subsequential limit. The longitude set has at most two points, by taking subsequential limits of the centers of the two shrinking containing intervals (discard an empty interval or choose its center in the same compact range). At least two within-page pairs continue to have distance at least \(\rho\), after a subsequence fixing their page identities.

For each true H² realization move the first mark to a fixed origin by an isometry. Every mark then lies in a fixed compact closed ball, since the book diameter is at most \(\sqrt{L_{\max}^2+4H_{\max}^2}\). Pass to a subsequence of all eight hyperbolic points. The limiting distances agree with the continuous limiting book distances. A zero-distance coincidence can only occur inside one page: across pages every distance remains at least \(2h_{\min}\). Identify any within-page duplicates, leaving four occupied pages and at least two complete doubles. The exact assertion in §2 rules this out on at most two longitude stations. This proves the uniform consequence.

**Review status.** Independent analytic review passed on this exact metric condition and its stated scope. Not Lean-formalized.
