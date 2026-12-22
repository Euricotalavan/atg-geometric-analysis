# All coherent exterior diagrams with at most two projected double points close

Use the actual full twisted \(A_C\to F=N_{\nu,1}\), \(\nu\ge3\), coherent two-hit \(B_C\) meridian, and marked simply connected filling of [the projected-return and mod-two criterion](R347-projected-return-cut-criterion-and-one-crossing-closure.md). Suppose its two projected returns in \(F\) have four distinct endpoints and, together, at most **two** ordinary transverse double points; self-crossings are allowed. Then the original splitting weakly reduces or is stabilized by genuinely once-intersecting opposite meridians. Equivalently, in the strong branch any such actual coherent disk with a generic projected diagram must have **at least three** double points. This does not force any coherent two-hit disk to exist.

The at-most-one cases and the case of two mutual crossings were proved [by the actual cut/transfer](R347-projected-return-cut-criterion-and-one-crossing-closure.md) and [two-mutual trace](R353-two-mutual-projected-crossings-close-by-actual-mod2-gate.md), respectively. It remains only to allow self-crossings in a two-double-point roster.

## 1. Exact local tracing conventions

Use the actual endpoint labels \(0=a,1=b,2=a',3=b'\), with annular spans \(0\to2,1\to3\) and returns \(x:2\to1,y:3\to0\). Number the two transverse double points \(A,B\). After renaming \(x,y\) and \(A,B\), every roster with a self-crossing has one of the following visit sequences on \(x/y\):
\[
                AAB/B,\quad ABA/B,\quad BAA/B,\quad AA/BB,\quad
                AABB/\varnothing,\quad ABAB/\varnothing,\quad ABBA/\varnothing.
\]
Indeed one mutual and one self-crossing places the mutual visit in one of the three slots around the self visits. If both are self-crossings, they lie either on different returns, or on one return with one of the three pairings of its four visits. An empty visit sequence is still an actual proper embedded return.

Label each crossing occurrence first or second in the combined visit list \(x,y\) in that order. The first occurrence chooses the positive orientation chart at the crossing by its actual sheet, and the second occurrence is on the other sheet because the genuine \(C\)-arcs are embedded and disjoint. At a crossing \(Z\), the chart bit \(e_Z=0\) gives positive cyclic order \(0_i,1_i,0_o,1_o\), \(e_Z=1\) gives \(0_i,1_o,0_o,1_i\); here 0 and 1 denote the first and second visits, and \(i,o\) the incoming and outgoing rays on those actual paths. Left and right banks are always measured geometrically facing outward from the vertex.

The finite bank connections are:
- At a crossing the left bank of a ray joins the right bank of the next ray in its chosen cyclic order.
- Along an edge between crossings, matching occurrence sheet signs join left to right and right to left; opposite signs join left to left and right to right. In fact the lifted path stays on its actual orientation lift, while outward directions at the two endpoints are reversed along the edge.
- At a leg to an old endpoint the left bank arrives at the before interval iff the endpoint sheet and the occurrence chart sign differ (cuff 0 positive, cuff 1 negative, old boundary oriented by cuff 0). The right bank arrives at the other interval. A whole embedded return with no visits joins before to before and after to after, since it changes orientation sheets.
- Each old interval joins its two adjacent banks. The resulting circuits are all cut boundary circles, and comparing the two banks of each projected edge gives the two circles incident to that edge.

These rules include both reversed local signs at self-crossings; no planar drawing or orientability of the regular neighbourhood is assumed.

## 2. The finite rows and their geometric consequences

The next table lists, for each old cyclic order starting at 0, the four slots \(e_Ae_B=00,01,10,11\). Entries consisting of four copies of one letter are shown once. \(S\) means an edge has both banks on a single cut boundary circle which touches \(d\); \(D\) means all cut boundary circles touch \(d\), with no such edge. \(H\) is specified below.
\[
\begin{array}{c|rrrrrr}
x/y &0123&0132&0213&0231&0312&0321\\\hline
AAB/B&S&S&S&S&S&S\\
ABA/B&D&S&S&S&S&D\\
BAA/B&S&S&S&S&S&S\\
AA/BB&S&S&S&S&S&S\\
AABB/\varnothing&S&S&S&S&S&S\\
ABAB/\varnothing&S&DHHD&S&DHHD&S&S\\
ABBA/\varnothing&S&S&S&S&S&S
\end{array}
\]
[The exact finite bank replay](R353-two-projected-self-double-bank-replay.js) implements only the preceding four connections by taking connected components of a degree-two bank network. To check the \(H\) rows directly, number the old intervals \(I_0,\ldots,I_3\) successively after label 0. In each row the three circles are \(U=\{I_0,I_2\},V=\{I_1,I_3\}\), and one inner circle \(K\). Four projected edges connect \(U\) to \(V\). The two other edges connect \(K\) to \(V\) for chart signs 01, and \(K\) to \(U\) for signs 10. These are the two middle edges of the \(ABAB\) same-arc sequence skipping its middle segment. In particular no loop edge occurs and the three-circle adjacency is a path with parallel edges.

In an \(S\) slot use an actual return from a short old interval to the two banks as in §2 of the projected-return criterion. It crosses just one regular projected edge once, so the original cap/mirror produces a genuine stabilizing pair. This works for an immersed projected return because it still defines a relative mod-two one-cycle, with odd pairing against that constructed return. In a \(D\) slot all cut components touch \(d\), and \(1-\nu+2+2=5-\nu\le2\), so the general cut and checkerboard criterion applies for the stated entire range \(\nu\ge3\).

In an \(H\) slot, if either old-touching component is not a disk, the disjoint-return criterion already gives a weak pair. Otherwise each of \(U,V\) bounds its own single-boundary disk, and the remaining contour \(K\) is on a separate component as there is no other contour. Thus the actual **component** adjacency is the bipartite path just traced; mod-two relative chains may use the whole hidden component, whether or not it is a disk. This contradicts the nonzero relative class of an actual coherent disk. This proves the final roster and the claimed at-most-two theorem.
