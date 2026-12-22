# R166: three distinct anchor pages are necessary, and the one-extra-Gram-wall mask is rigid

Use the R165 reference data on \(T=\{3,5,8\}\) and \(F=\{1,2,4,6,7\}\): all anchor pairs and anchor-to-exterior pairs match the literal book whose spine carries \(8\), one open page carries \(3,5\), and whose exterior pages are \(\{1,7\},\{2,6\},\{4\}\). Retain the seven exact reference exterior rows
\[
 G_0=\{12,14,16,24,27,46,67\}.
\]
The fixed reference triangle \(Z_T\) is Euclidean and noncollinear. In its reference unfolding each exterior mark has the frozen planar position \(Z_r=(x_r,-h_r)\), with \(h_r>0\), and no three of these five positions are collinear. Define the exterior defects
\[
 W_{rs}=\frac{d_{\mathbb H}(r,s)^2-|Z_r-Z_s|^2}{4},\qquad r,s\in F,\ r\ne s .
\]
Assume all ten \(W_{rs}>0\), and that the other three cross values remain exceptional, i.e.
\[
 W_{17}\ne h_1h_7,\qquad W_{26}\ne h_2h_6,\qquad W_{47}\ne h_4h_7 .
\]
Both of these strict assumptions hold for the main R164 finite table and small positive R165 germ members in their audited ranges. No positive lower size for an exceptional mismatch is assumed.

**General-page conclusion with full alternate anchor feeds.** Any literal book matching at least 26 of the 28 labeled distances for this fixed table **and retaining all eighteen anchor-involving wires**, no matter how many open pages it has, must place the three anchors in **three distinct open pages**. None can lie on its spine.

**One-extra-wall incidence conclusion for at most four pages.** Assume the alternate matching places the three anchors in distinct open pages (from the full anchor-feed premise above or from an independent argument) and that among the 65 quartets not of the form \(T\cup\{r\}\) at most one has vanishing Euclidean Gram determinant. If a four-page book matches at least 26, exactly one such additional quartet \(Q\) must be planar. Then the realization has no spine labels and has four double pages: three pair one anchor with one exterior label, and the fourth holds the remaining two exterior labels. The two designated omissions are the two within-page rows of two distinct pages, and \(Q\) is the union of the other two pages. In particular \(|Q\cap T|=1\) or 2, never 0. If it is 1, both omissions are anchor–exterior mate rows; if it is 2, one is an anchor–exterior mate row and the other is the within-page row of the remaining exterior pair. These are necessary masks, not feasibility statements. In particular they each omit an anchor feed, so if all eighteen such feeds must remain, even one extra Gram wall is insufficient.

## 1. Exclude one or two open anchor pages without a page-count limit

In this section the alternate matches retain all eighteen anchor-involving wires. Designate exactly two omissions by padding among exterior pairs if needed. Three noncollinear anchor distances cannot lie on the spine alone.

**Exactly one open anchor page.** Unfold it with any exterior page and align the noncollinear anchors with their reference coordinates \(Z_T\). All exterior positions in these foldings are fixed at \(Z_r\) by the three exact anchor feeds.

For any exterior vertex lying on the spine or in the anchor page, all its book distances to \(F\) would be the frozen planar chord lengths, independent of the other endpoint's page. This would give \(W=0\) on its retained incident exterior rows, impossible since there are positive \(W\)'s and at most two omitted rows. Thus all exterior points are in different open pages from the anchors, with folds on one common side of the alternate spine. Two in the same other page cannot have a retained feed, again by \(W>0\). Consequently on each retained exterior pair the literal squared cross correction is \(4h'_rh'_s\), with \(h'_r>0\) the alternate depth of \(Z_r\). These depths are sampled from a single affine signed-distance function in this unfolded plane, with unit gradient. On the surviving edges of \(G_0\), ratios \(b_r=h'_r/h_r>0\) obey \(b_rb_s=1\).

The graph \(G_0\) after deleting at most two edges is connected, or its only separate component is the isolated label 7. In fact only 7 has original degree two; all others have degree three, and a component of two vertices would have boundary of size at least \(2+3-2=3\) before deletion. Isolating 7 consumes both edges \(27,67\), leaving a connected four-vertex graph with an odd cycle. On a connected nonbipartite graph all ratios equal 1; this applies also to the four-vertex component in the isolated case. On a connected bipartite graph each color class has a constant ratio (the two reciprocals). One color class has at least three exterior vertices. In every case at least three noncollinear exterior positions have a common positive ratio \(c\). The affine signed-distance functions \(h'\) and \(c\,h=c(-Z_y)\) agree at those positions, hence identically in the plane; both unit gradients before the scale force \(c=1\). Therefore all \(h'_r=h_r\), including any isolated exterior vertex. But at least one of the three exceptional rows \(17,26,47\) must be retained, a contradiction.

**Exactly two open anchor pages.** Choose a pair \(P,Q\) of anchors in one closed page \(U\), and the remaining anchor \(C\) open in the other page \(V\). This includes the placement with one anchor on the common spine: pair it with either open anchor. The line \(Z_PZ_Q\) cannot be the actual alternate spine \(\ell\) since at least one of \(P,Q\) is open. For every exterior \(r\) in another open page, its two feeds to \(P,Q\) place its folded point on the \(V\)-side at either \(Z_r\) or \(R_{PQ}Z_r\), with \(R_{PQ}\) reflection in the line through \(Z_P,Z_Q\). Its \(C\)-feed demands equality of the distance to \(R_\ell Z_C\) with the frozen distance \(|Z_r-Z_C|\). The first candidate would put \(Z_r\) on \(\ell\), impossible for an open exterior mark. The second forces \(Z_r\) onto the fixed bisector of \(Z_C\) and \(R_{PQ}R_\ell Z_C\). The two centers are unequal, since equality would imply both \(\ell\) and \(Z_PZ_Q\) are the unique bisector between \(Z_C\) and \(R_\ell Z_C\), as \(C\) is open in \(V\). Hence no more than two exterior labels can lie in other open pages, by the assumed triple noncollinearity.

At least three exterior labels then lie in \(U,V\) or on their common spine. Their three coordinates in that common unfolding are the unique \(Z_r\) from their anchor feeds, so every retained mutual distance would have \(W=0\). Thus all three mutual distances would have to be omitted, which is impossible.

## 2. The one-wall packing argument once the three-open-anchor conclusion applies

Assume the alternate matching places the three anchors in distinct open pages. This section is only incidence geometry and permits omitted anchor feeds. If at most one extra quartet \(Q\) outside the usual five has zero Gram determinant, then \(Q\) is the **only** allowable intact quartet in any union of at most two open pages and the spine. The five usual planar quartets each contain all three anchors, now in three different open pages. A nonzero Gram determinant forbids a Euclidean planar unfolding. In particular an intact quartet in a two-page union requires that \(Q\) exist and be that quartet.

A two-page union \(U\) including the spine cannot have size at least six. Any six labels with at most two omitted wires have at least two intact quartets: if both omitted edges are disjoint, deleting one endpoint of each gives four distinct intact quartets; if they meet, deleting their shared endpoint leaves an intact five-set; with fewer omitted edges the same lower bound holds. A size-five \(U\) needs both omitted wires inside it, since a single omitted edge leaves at least two intact quartets. If the two omissions meet in such a size-five \(U\), its unique intact quartet is obtained by deleting their shared endpoint.

Let \(s\) be the number of spine labels and \(n_1\ge n_2\ge n_3\ge n_4\ge0\) the open page occupancies, padding with zeros. Since \(n_1+n_2+s\le5\) and \(\sum n_i=8-s\), the only possible patterns are
\[
 s=0:(2,2,2,2),(3,2,2,1),\qquad s=1:(2,2,2,1).
\]
Indeed \(s\ge3\) violates the largest-pair lower bound, and \(s=2\) would force the two pair-sums equal to 3, hence four equal positive integer counts by sortedness, impossible. The \(s=0\) pattern \((3,2,2,1)\) has two distinct size-five unions from the large page and each double page. Both omissions must lie in their intersection, the three-site large page, where they meet. Deleting their shared endpoint in the two unions yields two **different** intact quartets, contradiction. The \(s=1\) pattern \((2,2,2,1)\) has three such size-five unions; their common intersection is only the single spine label, so cannot contain both omissions.

Thus \(s=0,(2,2,2,2)\). Of the six page-pair quadruples, at least five must contain an omitted wire. A cross-page omission affects only one of them, while a within-page omission affects three. The only way for two omissions to cover five of these quadruples is that they are within two different pages; their coverage overlaps in exactly one quadruple. The union of the two unaffected pages is intact and hence is \(Q\). Since three pages have one anchor each and the fourth has none, the stated anchor counts and omission types follow.

## Scope of this draft and the alternate-mask issue

The one-/two-open-page geometric exclusion in §1 uses the alternate **retention of all three anchor and fifteen anchor–exterior feeds**. The reference-table guard alone does not provide this retention for an arbitrary alternate mask on a new Gram wall or with extra pages. The conclusions above are proved with this additional mask premise; they should not be read without it. Moreover under the mask premise both designated omissions must be wholly in \(F\), so the necessary one-wall patterns in §2, which each include an anchor-mate omission, are impossible. Thus with fixed retained anchor feeds, all three exterior exceptions strict and all \(W>0\), a literal book with at most four pages still cannot achieve 26 after only one extra Gram determinant vanishes. Without the anchor-feed mask premise, §2 remains valid as a conditional **incidence theorem if the three anchors are independently known to lie in three different open pages**.

Inside the original fully guarded R165 chamber, the independent incidence classification already forces every alternate 26 mask to retain all anchor feeds (both omissions lie wholly in \(F\)), so no extra mask assumption is needed there. The R165 iff criterion describes exact cross-equality exits in that chamber: closing only \(26\) does not suffice, while closing \(17\) or \(47\) leaves an allowable disjoint exception matching. Other routes may invalidate the noncollinearity/positive-depth/reference-geometry guards, or allow new planar quartets that change mask incidence. This note does not prove that those routes exist or classify all viable alternative masks after a wall.


## 3. Exact incidence-orbit check without an alternate anchor-feed premise

The standalone \(\texttt{atg-r166-one-gram-wall-incidence-orbits.mjs}\) replays the one-wall incidence question for **arbitrary** alternate omission masks. It considers only newly admitted incidences: the new quartet must use at most two open pages and must be intact under the proposed two omissions. All other walls among the 65 still need to be hit if they unfold into two pages. It treats the five usual \(T+r\) quartets as planar; no equality of the target distances is otherwise assumed. By symmetry of the wall list the possible extra quartets split into three orbits according to \(|Q\cap T|\), so the following three representatives suffice. Counts are per **one fixed choice of \(Q\)**, up to permutations of open page names; they are not counts of geometries. In the last column a pair of digits gives how many anchor endpoints are in the two omitted rows, in increasing order.
\[
\begin{array}{c|c|c|c|c|r}
|Q\cap T|&Q&(s;\text{open sizes})&
(\#\text{open anchor pages};\ \text{anchor on spine})&
\text{omitted anchor counts}&\text{count}\\ \hline
0&1246&(0;2222)&(2;0)&12&9\\
1&1234&(0;2222)&(2;0)&01&12\\
1&1234&(0;2222)&(2;0)&02&3\\
1&1234&(0;2222)&(3;0)&11&6\\
2&1235&(1;2221)&(1;1)&01&6\\
2&1235&(0;3221)&(2;0)&01&24\\
2&1235&(0;3221)&(1;0)&01&6\\
2&1235&(0;2222)&(3;0)&01&6\\
2&1235&(0;2222)&(2;0)&00&6\\
2&1235&(0;2222)&(2;0)&01&9
\end{array}
\]
The full-anchor-feed theorem of §1 geometrically excludes the six \(00\) cases under the stated positive product and strict exception guards. It does not apply to the other rows in this table.

For the all-exterior \(Q\) orbit the nine incidences have a particularly simple form. \(Q\) splits as two double pages; the other pages are a pair of anchors and the remaining anchor mated with the single exterior label in \(F\setminus Q\). The omitted rows are exactly these last two within-page wires, one anchor–anchor and one anchor–exterior. The checker validates these label placements and omissions for each of the nine candidates (three pairings of the four labels in \(Q\), times three choices of the anchor mate). Thus a lone all-exterior Gram wall, if usable, necessarily loses both an anchor edge and an exterior feed. It is **not** proved unusable under arbitrary masks. This is why the observed sparsity of one-wall incidences must not be confused with an all-table or cross-wall nonexistence result.


## 4. A general-\(m\) capacity consequence conditional on full anchor feeds

The two geometrical arguments above also apply to any number \(n\) of exterior labels, all with their three anchor feeds retained and thus individually calibrated to frozen Euclidean folded positions. Assume the frozen anchor triangle is noncollinear, no three exterior folded positions are collinear, and all exterior \(W_{rs}>0\). Permit at most \(k\) omitted exterior pairs. The following does not use the R164 seven-edge product graph.

- If the anchors occupy one open page and its spine, and each exterior has at least one **retained exterior** partner (automatic if \(k<n-1\)), no exterior can occupy that anchor page or the spine. Every pair of exterior labels in the same open page needs its own omitted wire. For positive occupancies \(c_1,\ldots,c_r\) of their other pages, this gives
\[
 k\ge\sum_{i=1}^r\binom{c_i}{2}\ge n-r .
\]
In particular there must be at least \(n-k\) exterior pages, in addition to the anchor page. The first displayed bound is the stronger occupancy version.
- If the anchors occupy exactly two open pages, possibly also the spine, the same reflected-bisector argument allows at most two exterior labels outside their common unfolding. All the \(\binom{n-2}{2}\) pairs among a remaining \(n-2\) labels in that unfolding would need omissions, when \(n\ge3\). Hence \(\binom{n-2}{2}\le k\), regardless of the number of further pages.

These are genuine general-page necessary bounds, conditional on the preserved anchor feeds and strict folded-geometry hypotheses. They do not bound the unrestricted capacity of arbitrary hyperbolic families or address three separate open anchor pages.
