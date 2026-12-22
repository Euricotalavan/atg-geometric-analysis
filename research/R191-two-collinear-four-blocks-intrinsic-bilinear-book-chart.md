# Intrinsic bilinear reconstruction for two collinear four-blocks

**Theorem.** Let an H² target of eight distinct marks consist of two disjoint collinear blocks of four, on two distinct genuine lines, and suppose its complete table is required in four open Euclidean book double pages. Each line must use its own two pages, and their intrinsic pair partition is uniquely forced. There is an exact finite bilinear test for the chart. If the two recovered virtual spine crossing longitudes differ, the fit is unique up to book isometry. If those longitudes coincide, there are at most two fits up to book isometry; the ambiguity is the assignment of two longitudinal slope magnitudes to the two intrinsic line blocks. This is a rigidity/recognition theorem, not a claim that either branch has a realizable exact H² table.

## 1. Intrinsic coordinates and the actual page pairs

The [collinear-page segregation theorem](R191-collinear-page-segregation-in-exact-hyperbolic-books.md) forces each line to use exactly two open pages containing only that line's labels; the line-page pairs are disjoint. In the true unfolding of its two pages, the four marks are exactly collinear in the plane because their matched distances are intrinsic collinear arclength distances. The true planar line crosses the actual book spine once between its two active page segments. Thus each page pair is one of the two consecutive pairs of the four ordered sites, and the interior gap between pairs contains the crossing. This gives the unique page partition without separate pair guessing. The case where a target line crosses the other target line is allowed; these are nevertheless two disjoint named blocks.

Let \(t_1<t_2<t_3<t_4\) and \(u_1<u_2<u_3<u_4\) be true affine arclength coordinates along the two target lines, with arbitrary origins and orientations, read from their intrinsic pure distances. The actual virtual crossing points of their two independently folded book lines have coordinates \(t_0\in(t_2,t_3)\), \(u_0\in(u_2,u_3)\); denote their native spine longitudes by \(a,b\), and \(W=a-b\). Let \(k_A,k_B\) be the native longitudinal components of the two unit intrinsic line directions, and let \(m_A,m_B>0\) be the respective absolute transverse components. For the side signs \(\epsilon=\mathrm{sgn}(t-t_0)\), \(\eta=\mathrm{sgn}(u-u_0)\), which are already known from the prescribed pair orders, the actual book coordinates are
\[
 x_A(t)=a+k_A(t-t_0),\quad h_A(t)=m_A\epsilon(t-t_0), \qquad
 x_B(u)=b+k_B(u-u_0),\quad h_B(u)=m_B\eta(u-u_0),
 \quad k_i^2+m_i^2=1 .
\]
The slope zero case is a genuine vertical line in its unfolding and is allowed. A slope of longitudinal magnitude 1 is excluded by positive page heights on both sides of a spine cut.

## 2. Sixteen exact cross rows give the unknown data

For each of the four sign quadrants \((\epsilon,\eta)\in\{\pm1\}^2\), subtract \(t^2+u^2\) from the known squared cross rows at its two-by-two grid of named \((t,u)\). On that grid there is a unique bilinear polynomial \(P_{\epsilon\eta}(t,u)\) (span \(1,t,u,tu\)), because both named coordinates within each page pair are distinct.

Put \(\Delta_t=t-t_0,\ \Delta_u=u-u_0,\ p=-k_A k_B,\ q=m_A m_B>0\). A real book chart requires the four polynomials to be
\[
 \begin{aligned}
 P_{\epsilon\eta}(t,u)&=G(t,u)+2q\,\epsilon\eta\,\Delta_t\Delta_u,\\
 G(t,u)&=W^2+\Delta_t^2+\Delta_u^2-t^2-u^2
              +2W(k_A\Delta_t-k_B\Delta_u)+2p\,\Delta_t\Delta_u .
 \end{aligned} \tag{1}
\]
This follows exactly by expanding the native cross-page squared distance \((x_A-x_B)^2+(h_A+h_B)^2\); the apparent quadratic terms in G cancel to remain bilinear. In particular \(P_{++}=P_{--}=:P_+\) and \(P_{+-}=P_{-+}=:P_-\). Verify that coincidence first. Then \(P_+-P_-=4q(t-t_0)(u-u_0)\), so the coefficient of \(tu\) divided by 4 is the actual \(q>0\). The negative coefficient of u divided by \(4q\) gives \(t_0\), and the negative coefficient of t divided by \(4q\) gives \(u_0\). The constant must then be \(4q\,t_0u_0\), and both cut coordinates must lie strictly in their prescribed gaps. The signs and cuts were not preselected by the book; the signs were the fixed intrinsic page-order signs, and the cuts are uniquely recovered from these data.

Now set \(G=(P_++P_-)/2\). It determines
\[
 \begin{split}
 p&=\tfrac12\partial_t\partial_u G,\qquad
 W^2=G(t_0,u_0)+t_0^2+u_0^2,\\
 2W k_A&=\partial_tG(t_0,u_0)+2t_0,\qquad
 -2W k_B=\partial_uG(t_0,u_0)+2u_0 .
 \end{split} \tag{2}
\]
If \(W^2>0\), choose \(W>0\) by common horizontal reversal of the whole book, then (2) determines both signed longitudinal slopes exactly, including possible zero slopes. Check \(|k_i|<1\), \(m_i=\sqrt{1-k_i^2}>0\), \(p=-k_Ak_B\), and \(q=m_Am_B\). If \(W^2=0\), the last two left hand sides in (2) must vanish. The two squared longitudinal slopes then satisfy
\[
            k_A^2k_B^2=p^2,\qquad
            k_A^2+k_B^2=1+p^2-q^2 .
\]
Hence they are the two roots of one explicit quadratic, both required in \([0,1)\). The roots give at most two assignments to the **named** line blocks. Signs obey \(k_Ak_B=-p\), unique up to common reversal since both heights are positive; if one root is zero the sign of the nonzero slope is again only overall reversal, and if both vanish there is no sign freedom. An unordered distinct-root pair with all consistency conditions met gives **both actual** slope-magnitude assignments by the reconstruction below, with identical row polynomials (1). They are not congruent as labeled layouts: the difference of spine longitudes in absolute value for any two fixed labels of the named A line is \(|k_A|\,|t_i-t_j|\), different in the two assignments, and every ambient book isometry preserves this longitude gap. This is the entire conditional ambiguity.

These tests are sufficient for the *book-coordinate* part as well as necessary. Reconstruct \(a,b\) by their difference plus an arbitrary overall spine translation, then use the displayed coordinate formula of §1 with the recovered cuts and slopes. Within each true line block the specified arclength rows follow from the reconstructed straight unit line through the spine in its own two-page unfolding. All exact cross distances follow from (1). Conversely any fit gives this same data, and shared spine translation/reversal and page names are merely book isometries. The theorem starts with the true H² table; the test does not assert that any book rows constructed from arbitrary free parameters are hyperbolic.

## 3. Intrinsic consequences

Combining with [fixed-partition rigidity with at most one line block](R191-fixed-four-double-partition-rigidity-with-one-line-block.md), an exact open four-double H² table has at most 105 realizations in its four occupied pages up to ambient book isometry (unused pages are ignored): in general position, at most one per pair partition; with one line block its two pairs are forced and there are at most three partitions of the other four labels; and with two blocks both partitions are forced and the present bound is two actual layouts.

In the two-line branch every true metric automorphism preserves or exchanges the two intrinsic collinear blocks. Its action on the at most two chart realizations has trivial stabilizer by the [effective ambient symmetry theorem](R191-four-double-book-two-page-swap-symmetry-obstruction.md), since stabilizing a chart would induce a true ambient book isometry of its marked roster. Thus any nontrivial metric automorphism there is of order two and requires the two-chart \(W=0\) alternative with two distinct slope magnitudes. It must exchange the two blocks: keeping each block would preserve its labeled longitudinal slope magnitude and therefore could not exchange the two recovered charts. This is a necessary condition for symmetry of this remaining degenerate target, not an existence construction.

**Further geometric consequence.** The [symmetric planar-quartet obstruction](R191-symmetric-hyperbolic-quartet-planar-obstruction.md), §3, excludes even such a block-exchanging involution. Indeed the union of any one A page and its image B page is a noncollinear two-page quartet with a free involution, impossible in its actual Euclidean planar unfolding. Thus a realizable two-block target has trivial full metric automorphism group. This stronger statement does not remove the two conditional inequivalent assignments of the explicit coordinate test: the two layouts need not be related by a target automorphism.
