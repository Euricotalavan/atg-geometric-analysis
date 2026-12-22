# R164 stronger addendum: any matching of 25 distances in this eight-site hyperbolic table needs four book pages

Fix the single marked hyperbolic eight-point placement proved by the R164 finite-star contraction, with \(E\) labeled 8. There is no realization of even 25 of its 28 distances in a literal Euclidean book with at most three pages. The three mismatches may be anywhere; an alternative realization need not keep \(E\), or any given point, on the spine. Since R164 already constructs 25 matches on four pages, four is minimal for the 25-wire threshold **for this fixed hyperbolic table**. We do not claim that three pages can achieve 24 for this table, or rule out other hyperbolic eight tables, other metric hosts, or other spectral realizations.

## Verify the actual hyperbolic four-point obstructions

For each pair write \(d_H(i,j)\) for the distance in the certified R164 hyperbolic placement, using the same exact enclosure of the root. On the 25 originally retained wires the corresponding squared book length equals \(d_H(i,j)^2\) at the root, and it is used to enclose that exact value. This is NOT an equality assumed at other points in its variable box. On the three originally unmatched pairs \(\{1,7\},\{2,6\},\{4,7\}\), the runner instead computes the actual hyperbolic cosine
\[
 C=1+\frac{(v_i-v_j)^2+(y_i-y_j)^2}{2y_i y_j}
\]
from the finite star coordinates. It computes \(d_H(i,j)^2=(\operatorname{arcosh} C)^2\) by directed inversion on \([0,26]\). This distinction matters because formerly unmatched pairs may be among the newly retained ones.

In more detail, for the lower endpoint of \(\operatorname{arcosh}(C)\), start a binary search with lower endpoint zero and target \(C^-\). A trial updates the certified lower endpoint only if its outward upper \(\cosh\) bound is strictly below \(C^-\). For the upper endpoint, start with upper endpoint 26 and target \(C^+\); a trial updates that certified upper endpoint only if its outward lower \(\cosh\) bound is strictly above \(C^+\). Other search moves do not weaken these one-sided invariants, including a trial whose cosh interval straddles the target. The initial domain test certifies \(1<C^-\le C^+<\cosh 26\). Thus the two final endpoints enclose every inverse value even though a roundoff-straddling search trial need not narrow the true bracket on both sides. The final square is valid on this nonnegative interval.

For each four-set \(Q=\{i,j,k,l\}\), form the \(3\times3\) candidate Euclidean Gram matrix with origin \(i\):
\[
G_{uv}=\tfrac12\big(d_H(i,u)^2+d_H(i,v)^2-d_H(u,v)^2\big),\qquad
u,v\in\{j,k,l\}.
\]
Directed Q54 arithmetic proves \(|\det G|>3.93\) on 65 of the 70 quartets. They cannot be realized in a Euclidean plane, where the Gram matrix of three planar displacement vectors has rank at most two. The other five quartets are simply unused. We do not need noncollinearity or any orientation statement about them.

## All incidences and all sets of at most three omitted edges

As before, any subset with at most two occupied open pages lies isometrically in a common Euclidean plane after unfolding those pages along the spine. Hence if one of the 65 certified quartets occupies at most two open pages in a proposed book placement, at least one of its six pairs must be omitted. This implication uses no hidden chart alignment and remains valid even if alternative labels coalesce.

The standalone replay \(\texttt{atg-r164-three-pages-any-25-mask-no-go-q54.mjs}\) enumerates all \(4^8=65536\) maps of the eight labels to \(\{0,1,2,3\}\), where 0 means spine and 1–3 are named open pages. Any proposed placement into at most three pages has such a map, with no injectivity or page-usage restriction on the map. For each map, collect the certified quartets that occupy at most two open pages. A set of missed wires must hit these quartets, where hitting means omitting one of the quartet's six pairs. The complete finite recursion for a budget \(k\) is:

1. If no quartets remain, accept.
2. If some remain and \(k=0\), reject.
3. Select the first remaining quartet. Branch on each of its six pairs, deleting all quartets containing the chosen pair, and recurse with budget \(k-1\).

Indeed any successful hitting set must contain at least one of those six candidate pairs; conversely a successful recursive branch extends by its chosen pair. For each of the 65,536 maps, the recursion rejects budget 3. This rules out every choice of at most three missed wires for an at most three-page placement of the fixed R164 table. It does not use the original omitted pairs in the combinatorial part.


## Incidences also excluded by a short non-enumerative argument

All five uncertified quartets contain the same triple \(T=\{3,5,8\}\). Thus every intact quartet in any planar union must contain \(T\). Let \(M\) be any hypothetical set of at most three missed pairs on the eight labels, viewed as an omitted-edge graph; "independent" below means an intact set for \(M\).

1. A planar union cannot have seven or more labels. If it lacks \(T\), deleting one endpoint per missed edge leaves an independent four-set lacking \(T\). If it has \(\ge8\) labels and contains \(T\), first remove any \(t\in T\), then delete one endpoint per missed edge. For a union of exactly seven containing \(T\), removing each \(t\in T\) in turn leaves six labels with no independent four-set. On six labels with at most three missed edges, absence of an independent four-set requires all three edges to be disjoint: otherwise at most two vertices cover every edge. Hence all three disjoint omitted edges in the original seven must avoid each \(t\in T\), which is impossible on the four other vertices.
2. Every planar union of size six contains all three missed edges. If it lacks \(T\), the same matching argument applies. If it contains \(T\) and has at most two internal missed edges, none may touch a point of \(T\), since removing that point would leave five labels with at most one missed internal edge and hence an independent four-set lacking \(T\). Then the at most two missed edges lie among three vertices and have a one-vertex cover. Deleting that covering vertex and any one point of \(T\) still leaves an independent four-set lacking \(T\), again impossible.
3. A planar union of five labels cannot be intact: among its four-subsets at least one lacks \(T\). If exactly one edge is missed in the five-set, the two independent four-sets obtained by deleting its endpoints have intersection equal to the other three vertices; therefore those other three must be exactly \(T\).

A book with only one or two open pages is planar outright and impossible by point 1. With three open pages, denote by \(s\) the number of spine labels. A "union" below consists of the two indicated open pages and all spine labels.
* If \(s\ge3\), the largest two pages together with the spine contain at least seven labels, impossible by point 1. For \(s=2\), the only open-page partition keeping the largest union at most six is \(2+2+2\). All three unions have size six, so by point 2 all three omitted edges must lie in their intersection, namely the two-point spine. This is impossible.
* If \(s=1\), the partition is \(3+2+2\). The two size-six unions force all omissions into their intersection, the large page plus the spine. But the union of the two small pages and the spine then is an intact five-set, contradicting point 3.
* If \(s=0\) and the partition is \(4+2+2\), the two size-six unions force all omissions into the large page. The opposite small-page quartet is intact, so it must contain \(T\). At least one size-six union then lacks \(T\) and requires three disjoint omissions, impossible inside the same four-vertex page.
* The remaining case \(s=0\), partition \(3+3+2\), has two large pages \(A,B\) and small page \(C\). The size-six union \(A\cup B\) contains all three omitted edges. The size-five unions \(A\cup C\) and \(B\cup C\) each have an omitted edge, and these edges lie inside their respective large pages. One size-five union thus has exactly one omitted edge, say \(A\cup C\). By point 3 its other three labels are \(T\), including both of \(C\) and one of \(A\). Then \(B\cup C\) lacks \(T\) and has at most two omitted edges, all inside \(B\). Those edges on three vertices have a one-vertex cover, so \(B\cup C\) has a forbidden intact quartet.

These cases exhaust all allocations. The interval arithmetic determining the 65 impossible planar quartets is still needed; the exhaustive incidence replay is an independent discrete check of the same conclusion.
