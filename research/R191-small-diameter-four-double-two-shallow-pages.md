# Small-diameter book tables: an anchored parity bound forcing two shallow pages

**Theorem.** Suppose a finite curvature \(-1\) H² metric table is represented exactly in a Euclidean book, and its diameter is \(0<D\le1\). Call a mark high if its height above the spine is greater than \((\sqrt3/2)D^2\), and call a page high if it contains any high mark. Fix **any** page with two distinct marks as anchors. At most two of the other pages are high. In particular an exact four-double table has at least two whole pages whose marked heights are at most \((\sqrt3/2)D^2\). Neither an aperture condition nor a lower bound on the anchor pair distance is assumed.

The result has the same statement for any finite number of open pages. If there are at least four pages containing two marks apiece, the number of high pages is at most two: first apply the anchored statement to any doubled page, obtaining at most three high pages total, and then choose a doubled page that is not high. This is only a small-diameter necessary condition, and does not exclude exact eight-point tables with marks very close to the spine.

## 1. Anchor recovery with absolute \(O(D^3)\) error, uniform in anchor width

Choose two distinct marks \(A,B\) in the anchor page, with \(L=d(A,B)>0\). Identify each exterior page with the **same** reflected Euclidean half-plane relative to the anchor page, so the raw fold of an exterior label \(P\) has its actual distances to \(A,B\). In the resulting Euclidean plane, take coordinates based at \(A\), with first axis toward \(B\), and write its raw coordinates as \((x,y)\); \(y\) is the signed coordinate relative to the anchor **line**, not its book height. Write \(u=d(A,P)=\sqrt{x^2+y^2}\le D\).

In the exact H² representation take log-tangent coordinates at \(A\), with first axis towards the true \(B\). The log vector has radius \(u\). Put \(c=x/u\), the Euclidean comparison cosine at \(A\), and let \(k\) be the actual H² cosine there. From the global half-angle gain in the [ray aperture note](R191-four-point-ray-aperture-and-oriented-diagonal-gate.md), §1, for the adjacent sides \(L,u\),
\[
 0\le k-c\le\frac{Lu}{6}(1-c^2),\qquad
 |k^2-c^2|\le (Lu/3)(1-c^2).
\]
For a collinear comparison label these bounds hold by equality, since triangle-inequality equality forces the same hyperbolic collinearity. Choose a sign \(\sigma_P\in\{1,-1\}\) so the second log coordinate \(y_H\) has the same sign as \(\sigma_Py\) (when \(y=0\), both second coordinates are zero and either choice works). The exact inequalities give
\[
 |x_H-x|\le L y^2/6,\qquad
 |y_H-\sigma_P y|\le (Lu/3)|y|.
\]
For the latter, use the squared relative bound divided by \(y^2\) and \(|\sqrt{1+t}-1|\le |t|\) for \(t\ge-1\). Since \(L,u,|y|\le D\), the log vector differs from \((x,\sigma_Py)\) in Euclidean norm by at most \((\sqrt5/6)D^3<D^3/2\). This estimate contains no divisions by \(L\) or small angle; the apparent anchor coordinates are determined by the exact matching triangle before applying the bound.

## 2. Binary reflection signs force a low pair

Take exterior points \(P,Q\) from different pages with the same sign \(\sigma_P=\sigma_Q\). Because the same Euclidean isometry was applied to both raw coordinates, their log tangent separation is at most \(d_{\rm raw}(P,Q)+D^3\). On the tangent ball of radius \(D\), the H² exponential differential has norm at most \(\sinh D/D\), by the polar metric \(dr^2+\sinh^2r\,d\theta^2\). The segment between the two log vectors lies in that ball. For \(D\le1\),
\[
 \sinh D/D \le 1+D^2/4
\]
by its positive series (after the constant term the summed coefficients are at most \((1/6)/(1-1/20)=10/57<1/4\)). Consequently
\[
 d_H(P,Q)-d_{\rm raw}(P,Q)
 \le (1+D^2/4)(d_{\rm raw}+D^3)-d_{\rm raw}\le\tfrac32 D^3,
\]
using \(d_{\rm raw}\le D\). Both \(d_H\) and \(d_{\rm raw}\) are at most \(D\), and the exact cross-page rule gives
\[
 4h_P h_Q
 =d_{\rm book}(P,Q)^2-d_{\rm raw}(P,Q)^2
 =d_H(P,Q)^2-d_{\rm raw}(P,Q)^2
 \le3D^4. \tag{1}
\]
Here \(h_P,h_Q\) are the actual positive heights above the book spine, and both raw points were reflected into the same plane. The equality uses \((h_P+h_Q)^2-(h_P-h_Q)^2\), unaffected by our subsequent change of coordinates to the anchor line.

If three exterior pages were high, choose a high mark from each: among their binary signs two agree, violating (1). This proves the anchored statement. For four doubled pages, if all were high take any anchor. If exactly three were high take the remaining page as anchor. Both are impossible. This proves that at least two whole pages are shallow, uniformly even if their anchor pair separation is much smaller than \(D^2\).

**Scaling consequence.** In any exact four-double sequence with \(D\to0\), after passing to a fixed choice of two shallow pages, all four of their \(D\)-normalized book heights tend to zero at rate \(O(D)\). In particular a compact normalized shape family with three pages each carrying one site at a height bounded positively below cannot contain exact arbitrarily small dilations, even if within-page spans are permitted to degenerate.

## 3. Two genuine off-spine pages force cubic shallowing, without a width bound

Relative to any anchor double, suppose two marks \(P,Q\) from **different exterior pages** satisfy \(h_Ph_Q>(3/4)D^4\). They must receive opposite reflection signs by (1). Every mark \(R\) in a third exterior page shares one of those signs, hence
\[
 h_R\le \frac{3D^4}{4\min(h_P,h_Q)} .
 \tag{2}
\]
For an exact four-double layout, suppose two distinct pages each have a mark of height at least \(\kappa D\), for a fixed \(\kappa>0\). When \(D<2\kappa/\sqrt3\), these high marks have product strictly greater than \((3/4)D^4\). Anchor one of the remaining two pages and apply (2) to both marks in the other remaining page. Swapping the anchor shows that **both** remaining pages have all their heights at most \((3/(4\kappa))D^3\), even if one or both anchor pairs are extremely close. This conditional cubic conclusion does not replace the universal quadratic bound of the theorem; it requires a genuinely off-spine mark in each of two distinct pages.

**Review status.** Analytic proof checked with explicit stated scope and assumptions; not Lean-formalized.
