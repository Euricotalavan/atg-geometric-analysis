# An explicit strict ratio gap in the actual five-crossing pentagon branch

Let \(c\) be a smooth closed geodesic on a smooth NPC closed genus-two surface, with zero original integral class and actual filling trace having precisely five transverse double points, no other multiple points, and no shared edge intervals. Write \(L\) for its length and \(\sigma\) for the ordinary systole. Then
\[
                    \frac{L}{\sigma}\ \ge\
                   \frac{10}{3}+\frac{5-\sqrt5}{192}.
\]
In particular the ratio has a uniform explicit gap over \(10/3\) across this actual supplied trace branch, not just a pointwise strict inequality. The proof does not force a curve of this trace type or assert that the bound is sharp.

## 1. The real complementary disks give linear edge-length constraints

Normalize \(\sigma=1\). By the [actual pentagon theorem](poincare-r03-five-crossing-nullhomologous-genus-two-filling-traces-are-two-actual-complementary-pentagons.md), there are two genuine disk faces with embedded five-edge boundaries. They meet at the five physical vertices, and their two complementary pentagon edge sets partition the literal trace. Label the vertices cyclically by \(\mathbb Z/5\) along one of these pentagons. Write \(e_i\) for the true length of its edge joining \(i,i+1\), and \(f_i\) for the other pentagon edge joining \(i,i+2\), with indices modulo five. Orient edge traversals as needed. The actual three-edge circuits with lengths
\[
                      e_i+e_{i+1}+f_i,\qquad
                      f_i+f_{i+2}+e_{i-1}
\]
are essential in the actual surface. Indeed each is a path in one extreme disk and a return path in the other between two distinct named vertices. Their free class is essential by the earlier Mayer–Vietoris calculation in the union of those disks and persistence through the actual third face cap.

Put \(L=10/3+\epsilon\), \(E=\sum_i e_i\), and set
\[
 a_i=e_i+e_{i+1}+f_i-1,\qquad b_i=f_i+f_{i+2}+e_{i-1}-1,\qquad
 A=\sum_i a_i,\quad B=\sum_i b_i .
\]
All \(a_i,b_i\) are nonnegative, and \(A+B=3L-10=3\epsilon\). Substituting \(f_i=1+a_i-e_i-e_{i+1}\) into the second sum gives
\[
 b_i=1+a_i+a_{i+2}-E+2e_{i-1},\qquad E=(5+2A-B)/3 .
\]
Consequently
\[
              \frac13-\frac{\epsilon}{2}\ \le\ e_i\ \le\ \frac13+\epsilon .
\]
For the lower bound use \(a_i+a_{i+2}\le A\) and \(b_i\ge0\) in the expression for \(e_{i-1}\); for the upper bound use \(b_i\le B\) and \(a_i+a_{i+2}\ge0\). In particular, if \(\epsilon\le1/6\), each \(e_i\) lies in \([1/4,1/2]\).

## 2. One actual short comparison diagonal yields definite slack

Lift the first actual pentagon disk to the smooth CAT(0) universal surface. Each of its five true geodesic edges is a minimizing segment between its lifted endpoints. Apply [Reshetnyak majorization in Lytchak–Wenger, §3.2](https://arxiv.org/pdf/1611.05261#page=8) to its lifted boundary curve: there is a planar compact convex region and a short map to the universal surface which sends its boundary arclength parametrization to that actual closed path. The region is not degenerate, since an arclength boundary circuit of a segment necessarily repeats points, whereas the lifted original pentagon boundary is embedded. Each of the five corresponding comparison boundary arcs is straight: its planar endpoint distance is at least the old lifted endpoint distance by the short map, which is the full arclength of the old geodesic edge, and is at most the same arclength of the comparison boundary arc. Thus the comparison region is a convex Euclidean pentagon with the same five registered side lengths; angles equal to \(\pi\) at collinear marks are allowed.

Some interior angle \(\theta\) of this comparison pentagon is at most \(3\pi/5\). Let the adjacent true side lengths be \(e,e'\), and let \(f\) be the length of the single edge of the *other* pentagon joining their two far actual vertices. The Euclidean comparison diagonal has length
\[
                       D=\sqrt{e^2+(e')^2-2ee'\cos\theta}.
\]
Its short image in the universal surface has the same actual lifted endpoints as the original two-edge arc. Thus after projection it is homotopic relative endpoints to that old arc: perform the endpoint-fixed path homotopy upstairs in the simply connected surface. Closing by the unchanged old \(f\)-edge gives the same true essential free class as in §1, even if the image of the comparison diagonal is not in the old embedded face. Therefore \(D+f\ge1\).

If \(\epsilon\le1/6\), then \(ee'\ge1/16\), \(e+e'\le1\), and \(\cos\theta\ge(1-\sqrt5)/4\). The particular \(a_i\) for this corner satisfies
\[
 a_i\ \ge\ e+e'-D
      =\frac{2ee'(1+\cos\theta)}{e+e'+D}
      \ \ge\ \frac{5-\sqrt5}{64}.
\]
Since \(3\epsilon=A+B\ge a_i\), this proves the asserted gap. If \(\epsilon>1/6\), the asserted bound already holds. No nonsmooth limiting face or unmarked comparison surgery is used.
