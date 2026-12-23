# Bounded regular square strips in a reduced strictly alternating native shadow

Keep the actual two-depth knot shadow in the genus-two reciprocal surface of the [strictly alternating checkerboard theorem, §§1–3](poincare-r03-native-strictly-alternating-even-two-level-checkerboards-and-zero-cap-parity.md). Thus \(n>0\) is even, the crossing signs strictly alternate along the genuine simple over-arc, the oriented projected homology is zero, and the given diagram has no actual empty one-edge monogon or pure opposite-sign disk bigon. The under-arc is also one genuine simple arc, with just the two physical joins between the two depths. There are at most \(72\) exceptional side occurrences, as specified below. Pairing true opposite sides through the remaining pure quadrilateral **disks** yields at most \(36\) strips in total across both directions, all with two actual exceptional ends. This is a bound on the number of strips, not on either their lengths, their pairwise intersection numbers, or the total number of crossings.

## 1. An actual exceptional incidence budget

A face rim is exceptional if its true cyclic length is not four, if it does not face an actual singleton complementary disk, or if it uses either of the two joining edges. Count an exceptional side with multiplicity in its own face boundary walk, even if two occurrences are on the same original unoriented edge. Let \(g_0\) be the ribbon neighborhood genus; \(0\le g_0\le2\). Denote the numbers of one-, two-, and three-edge face rims by \(s,t,r\), and put \(e=\sum_{d_f\ge5}(d_f-4)\), where \(d_f\) is the cyclic face length. The region and color arguments of the cited theorem give \(s+r\le2\): all odd-length faces use one of the two genuine joining edges on its even-color side. Every two-edge face is a pure opposite-sign bigon (both joins have same-sign opposite ends individually and the two joins have different signs). The reduction and the actual genus budget
\[
       \sum_{\mathcal C}(g_{\mathcal C}+|\mathcal C|-1)=2-g_0
\]
then give \(s+t\le 4-2g_0\). In this sum \(\mathcal C\) ranges over real complement components, with \(|\mathcal C|\) their respective numbers of rims: a bad singleton costs at least one genus, and a grouped component of \(d\ge2\) rims costs at least \(d-1\ge d/2\).

The ribbon has \(b=n+2-2g_0\) faces, and their side lengths sum to \(4n\). Consequently
\[
 e=3s+2t+r-8+8g_0
   \le 2(s+t)+(s+r)-8+8g_0
   \le 2+4g_0 .
\]
The nonquadrilateral side count is \(s+2t+3r+\sum_{d_f\ge5}d_f\). For \(d_f\ge5\) one has \(d_f\le5(d_f-4)\); also \(r\le2\). Hence
\[
 s+2t+3r+\sum_{d_f\ge5}d_f
          \le 2(s+t)+6+5e
          \le 24+16g_0 .
\]
There are at most \(4-2g_0\) rims of non-disk components altogether: for any component which is not a singleton disk, \(d\le2(g_{\mathcal C}+d-1)\), including \(d=1\). Thus quadrilateral non-disk rims add at most \(16-8g_0\) occurrences. A joining edge has only two sides, so the two genuine joining edges add at most four more quadrilateral rims, or sixteen occurrences. Counting overlaps only increases this bound. Total exceptional occurrences are at most \(56+8g_0\le72\).

## 2. The strips really end, even with face repetitions

Every remaining face is a true quadrilateral disk with four pure edges alternating over and under: at each actual crossing rotation adjacent germs have opposite depth type, and none of these edges changes depth. Regard these disks with their actual edge attachments, preserving occurrence labels. In one strip family pass through opposite over edges of a quadrilateral; in the other pass through opposite under edges. When one such edge is also incident to another regular quadrilateral, join the strip to its corresponding side there. Otherwise the strip ends on that actual exceptional occurrence. This gives two finite degree-at-most-two strip graphs on the regular disks; each has one transverse path across each participating disk. The construction does not resolve an exceptional rim into a fictitious square, or require face walks to have distinct vertices.

There is no cyclic component. For example a cyclic strip passing through over edges has an abstract rectangle bundle over a circle, obtained by keeping only its designated opposite-side attachments. Following any boundary component of that abstract bundle gives pure under edges in the genuine diagram (go twice around if the rectangle bundle twists). At each corner where successive rectangles attach through a pure over edge, those two under germs on a fixed side of the strip are the **opposite physical under germs** at that crossing: the true cyclic rotation has one under germ on either side of the over germ. Thus the boundary path follows the same original under arc through its own next segment, without reversing and without switching between depth arcs. The identical reasoning works along any repeated occurrence and for the analogous strip passing through under edges. Its purported closed boundary path would give a nonconstant reduced closed edge path on the single original **interval** subdivided by its visits, impossible. No embedded annulus assumption on the image of the abstract strip boundary is used.

Therefore every strip component is a finite path (including a single quadrilateral path with two unjoined ends). Its two ends use distinct exceptional side occurrences globally, since an edge-side occurrence can meet at most one regular quadrilateral on its opposite side, and its depth selects at most one strip family. The number of strips across both families is at most half the exceptional occurrence count, at most \(36\). In particular a large diagram's unbounded length is confined to these actual paths of consecutive pure quadrilateral disks, not to an unbounded number of independent exceptional connections. This does not posit a unique rectangular embedding for the interactions between the two path families.

## 3. A polynomial-size roster of signed tapes at a fixed crossing count

Index the \(n\) genuine crossing vertices now by their order \(0,\ldots,n-1\) on the actual under-arc. A through-over strip of \(l\) disks has two side paths, each of \(l\) pure under edges. In the abstract strip each side follows the actual under interval with no reversal, by §2. Choose its longitudinal direction so the first side is followed with increasing under indices. Its two sequences of vertices are therefore exactly \(a+j\) and \(b+\delta j\), for \(0\le j\le l\), with \(\delta=\pm1\). The actual \(l+1\) transverse over sides in this strip join precisely the pairs
\[
                         \{a+j,\;b+\delta j\},\qquad 0\le j\le l.
\]
This includes the real over ends at its two exceptional faces. It uses the occurrence-level strip before identifying any repeated vertices; the two side paths may have overlapping under-index intervals, and no claim of disjointness between different strips is needed. Record the strip by \((a,b,l,\delta)\).

Every over-traversal adjacency between successive crossing visits is a pure over edge. If it touches any regular disk, it occurs among the transverse sides of the corresponding through-over strip. All remaining pure over edges have exceptional faces on both sides; add each of them as an individual unordered adjacency. A strip record consumes its two distinct exceptional over-side occurrences, and an individual exceptional edge consumes its own two such occurrences. No occurrence can be used in two such records. Thus at most 36 records suffice in total, using the budget already proved (we do not need records for the through-under strips).

The union of these recorded unordered pairs is exactly, not just a subgraph of, the old over order on the under-indexed vertices. In a supplied genuine diagram it is one path with \(n\) vertices: the over arc visits each crossing once. Its choice of first endpoint reconstructs the over ordering, and a choice of the first crossing sign reconstructs the strictly alternating signs. These data specify the signed Gauss tape, independent of any choices of homeomorphism of the actual complementary components. A strip record has at most \(2n^3\) possibilities, and an individual edge at most \(n^2\). With at most 36 records and the two binary choices, there are at most \(4\sum_{j=0}^{36}(2n^3+n^2)^j=O(n^{108})\) possible tapes at fixed \(n\). This is an upper bound obtained by freely overcounting records; most such lists need not be actual over-order paths, and even a genuine tape need not realize the required placements or fillings in a reciprocal manifold. The estimate does not bound \(n\) or the length or pairwise intersection of any actual strips.