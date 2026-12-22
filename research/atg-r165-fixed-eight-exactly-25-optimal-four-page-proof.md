# R165: the fixed finite R164 eight-point table has sharp maximum 25 in at most four book pages

Let the eight **fixed hyperbolic labels** be those of the independently verified R164 finite witness, with its spine counterpart numbered \(8\), at the exact root in the closed \(10^{-20}\) box of \(\texttt{atg-r164-actual-finite-star-eight-25-q54.mjs}\). Their full hyperbolic distance table, including the three originally omitted book wires, is held fixed. No Euclidean book with at most four pages can match 26 or more of the 28 labeled distances, regardless of which wires are omitted and how its labels are assigned to the shared spine or to open pages. R164 provides the matching lower bound of 25. This is **not** a universal bound across different hyperbolic tables, not a bound for books with more than four pages, and not a nonexistence theorem for other spectral geometries.

Denote the three anchor labels by \(T=\{3,5,8\}\), and the exterior set by \(F=\{1,2,4,6,7\}\). In the original R164 unfolding of page \(3,5\) with any one exterior page, the three anchors have fixed planar coordinates
\[
 Z_3=(x_3,h_3),\quad Z_5=(x_5,h_5),\quad Z_8=(50,0),
\]
and each \(r\in F\) has a fixed folded position \(Z_r=(x_r,-h_r)\). These are actual original book coordinates at the certified root. All three anchor wires and all fifteen anchor-exterior wires are exact. The anchor triangle is noncollinear; no three of the five \(Z_r\) are collinear. The latter assertion is about these Euclidean folded positions, not their hyperbolic counterparts.

## 1. All 26 masks and spine incidences, before imposing remaining geometry

For the hyperbolic table, form the Euclidean comparison \(3\times3\) Gram determinant on every quartet, using its six actual hyperbolic lengths (squared). It is nonzero on 65 of the 70 quartets, with absolute interval lower bound \(>3.9\). The only remaining candidates for planar quartets are exactly \(T\cup\{r\}\), \(r\in F\); these are in fact planar by the original unfolded construction. For the three originally mismatched distances \(17,26,47\), use the actual upper-half-plane formula and enclose \(\operatorname{arccosh}\) by rational bisection. All other lengths are exact original book lengths. These tests use the original root box, not a proposed alternate realization.

An intact quartet with nonzero determinant must occupy at least three open pages in any alternate book. This is because any two open pages and the common spine unfold isometrically into a Euclidean plane. For a proposed assignment of all eight labels to the spine or four open pages, collect the nonplanar quartets using at most two open pages. Each such quartet has six possible wires; the pair of designated omitted rows must hit all their six-wire sets. This still covers the possibility of more than 26 matches, since its actual disagreements can be padded to two designated omissions.

The exact checker enumerates all \(5^8\) page/spine maps, skipping only permutations of the positive page names by using first-appearance order. For the first violated quartet choose one of its six edges, and intersect the edge sets of all violated quartets not hit by this choice to obtain every possible second omitted edge. If there is no violated quartet both edges are unrestricted at this step. Neither this procedure nor the nonplanarity screen assumes which label is on the alternate spine. The only survivor masks are two disjoint pairs \(A,B\) among \(F\), with \(e\) its one remaining label; all 15 such masks occur in the following necessary incidence types. Each table entry separated by a comma denotes a whole open page; a named spine label is not in any open page.
\[
\begin{array}{c|c|c|r}
\text{type}&\text{spine}&\text{open pages}&\text{canonical placements with mask}\\\hline
{\rm I}&C\in T&T\setminus\{C\},\,A,\,B,\,\{e\}&45\\
{\rm II}&\emptyset&T\setminus\{C\},\,\{C,e\},\,A,\,B&45\\
{\rm III}&\emptyset&T,\,A,\,B,\,\{e\}&15\\
{\rm IV}&\emptyset&T\setminus\{C\},\,\{C\}\cup A,\,B,\,\{e\}&90
\end{array}
\]
In type IV either bad pair may share \(C\)'s page. The code checks the actual alternatives against these types for every surviving incidence-mask pair; it is not guessing a layout and then searching in it.

## 2. The split-anchor geometry excludes types II and IV

Suppose an alternate placement has two of the anchors \(P,Q\in T\) on one open page \(U\) and the third \(C\) on a different open page \(V\). Unfold these pages, draw the actual alternate spine line \(\ell\), and align the three unfolded anchors with the frozen \(Z_P,Z_Q,Z_C\) by a plane isometry. This alignment exists because the fixed, fully fed anchor triangle is Euclidean and noncollinear. Take \(U\) on one side of \(\ell\) and \(V\) on the other.

For an exterior label \(r\) in a third page, unfold that page to the \(V\)-side of \(\ell\), with folded position \(Y_r\). The feeds of \(r\) to \(P,Q\) force
\[
 Y_r=Z_r \quad\text{or}\quad Y_r=R_{PQ}Z_r ,
\]
where \(R_{PQ}\) reflects in the anchor line \(Z_PZ_Q\); these are the two-circle intersections, allowing coincidence of the two candidates. Its feed to \(C\) is a cross-page distance, so it reads
\[
 |Y_r-R_\ell Z_C|=|Z_r-Z_C|.
\]
If \(Y_r=Z_r\), this places \(Y_r\) on the perpendicular bisector of \(Z_C,R_\ell Z_C\), namely the spine \(\ell\); both \(C\) and \(r\) are genuinely in open pages, a contradiction. In the reflected case the same equality places \(Z_r\) on the perpendicular bisector of \(Z_C,R_{PQ}R_\ell Z_C\). The two centers are distinct: if they agreed, both \(\ell\) and \(Z_PZ_Q\) would be the unique bisector of \(Z_C,R_\ell Z_C\), which is impossible because \(P,Q\) belong to the open page \(U\).

Thus all exterior marks outside \(U,V\) must have their frozen \(Z_r\) on one line. There are four such marks in type II and three in type IV, contrary to the checked noncollinearity of exterior triples. This uses only their actual three anchor feeds, all of which are required under each surviving mask.

## 3. A connected product graph excludes types I and III

For the remaining types all non-spine anchors lie on a single page, and any spine anchor is on its closed boundary. Every exterior \(r\) occupies a different page from that anchor page. Fold each exterior page to the other side of the alternate spine, in the same plane, and align the anchor triangle with its original \(Z_T\). The three exact anchor feeds now force each folded point to be \(Z_r\), uniquely since the distance-squared differences to three fixed noncollinear anchors determine the two planar coordinates. Let \(h'_r>0\) denote its new distance to the spine line.

The retained rows within \(F\) are all cross-page rows, since both within-page exterior pairs are the designated omissions \(A,B\). For every retained such \(rs\), the squared-distance formula in the alternate book gives
\[
 W_{rs}:=\frac{d_{\mathbb H}(r,s)^2-|Z_r-Z_s|^2}{4}=h'_r h'_s.
\]
Indeed the actual cross-page vertical term is \((h'_r+h'_s)^2\), while the distance between the two planar folded points uses \((h'_r-h'_s)^2\). For the seven old exact cross rows
\[
 \mathcal G=\{12,14,16,24,27,46,67\},
\]
\(W_{rs}=h_rh_s\) by the original R164 placement. In contrast the original three mismatched rows have the directed strict intervals
\[
 \frac{W_{17}}{h_1h_7}\in(.0050,.0052),\qquad
 \frac{W_{26}}{h_2h_6}\in(1.08,1.081),\qquad
 \frac{W_{47}}{h_4h_7}\in(.9997,.9998).
\]
All three ratios differ from 1; the first and last intervals are disjoint.

Write \(b_r=h'_r/h_r>0\). Removing the designated matching \(A,B\) from \(\mathcal G\) leaves a connected graph: all vertices originally have degree three except vertex 7 of degree two, and a deleted matching reduces degrees by at most one. There is no isolated vertex and a disconnected component of size two would require two vertices of degree one. On five vertices these observations force connectedness. The retained edges impose \(b_rb_s=1\).

If \(14\) is not omitted, this graph is nonbipartite. Its two original triangles are \(124\) and \(146\). If both are cut by disjoint omissions not including \(14\), the omissions must be \(12,46\) or \(16,24\); in the former there remains the cycle \(1,4,2,7,6,1\), and in the latter \(1,2,7,6,4,1\). An odd cycle forces all \(b_r=1\) on this connected graph. At least one of \(17,26,47\) must be retained because they cannot all be designated omitted; its strict ratio then contradicts \(b_rb_s=1\).

If \(14\) is omitted the graph is bipartite with parts \(\{1,4,7\}\) and \(\{2,6\}\), still connected. Thus all \(b_r\) on the first part equal a common positive \(c\) and all on the second equal \(c^{-1}\). The second omitted edge is disjoint from \(14\), so \(17\) and \(47\) are both retained. Their ratios must both equal \(c^2\), contrary to their disjoint verified intervals. This excludes the last two types.

## Exact replay and scope

The standalone supplement \(\texttt{atg-r165-fixed-eight-exactly-25-optimal-four-page-q54.mjs}\) uses the same exact radius and 12 decimal centers as the R164 existence tape. It verifies the 65 Gram guards, the precise four incidence types and mask counts, nondegeneracy of the anchor triangle, the ten exterior planar triple determinants (minimum absolute lower bound \(>.0634\)), and the three product ratio intervals. The bisection for each \(\operatorname{arccosh}\) endpoint is applied to a strictly positive, monotone bracket, with outward \(\cosh\) evaluations and a final certified endpoint-width guard. The supplemental tape does not search for a new hyperbolic configuration, and the two geometric exclusions are the exact arguments above, not a numerical test for a proposed alternate layout.
