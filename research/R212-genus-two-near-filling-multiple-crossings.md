# Genus two, six paired filling crossings, with a multiplicity: exact reduction

**Status:** independently reviewed and exact witness code replayed. The 16 rows include actual chord routes and intersection counts. This does not claim kernel formalization or a universal bound.

**Theorem.** For a genus-two onto splitting, if the filling projection of a shortest common-kernel geodesic has six unordered paired crossings and at least one multiple site, it has a weak reducing pair or a common essential meridian. The supplement in §4 treats one ordinary six-double subclass; exact scope there.

## 1. Reduction to three actual extreme polygons

Apply the actual same-index resolution in [the one-triple analysis](R209-one-triple-near-filling-equality.md). With \(N=6\), the only possible plural cases are exactly one triple and three ordinary doubles, or two triples with no ordinary double. Indeed \(F=4-S\), \(F\ge2\) and a multiplicity of four would contribute \(S\ge3\). In the former case, the same resolution gives one common low hexagon \(L\), two high triangles \(T,H\), and one middle disk. In the latter case there are originally two adjacent index levels everywhere; each of the two triples has alternating unit jumps. Resolve both in disjoint patches into small triangles one above the original upper index. The old low disk remains \(L\), the old upper disk remains the middle disk, and the two new high triangles are \(T,H\). As proved in the one-triple note, preserving the six exterior sectors per patch preserves the original disk faces, each new crossing keeps its actual signed group label, and there is no claim that the perturbation is geodesic. In both cases the extreme polygons have embedded boundaries through their designated sites, two high closures disjoint, all intersection between same-index and opposite-index polygons exactly the designated vertices. The graph of their incidences has first rank \(6-3+1=4\), isomorphic to the surface \(H_1\) after attaching the sole middle disk.

Use the exact cyclic successors \(t,h,\ell\) along the oriented curve, with \(z=t\sqcup h\) on the six sites. The actual curve alternates a low edge with a high edge, so \(\ell z\) is a single cycle. Traversing the one middle boundary with its disk locally to the left follows each low edge forward, then a high edge backward. Thus \(\ell z^{-1}\) must also be a single cycle. At each site there are two middle corners, but the oriented two-edge traversal uses each exactly once in its correct role; a disk face has one boundary cycle, including when original graph vertices repeat.

## 2. Exact projected words and finite witness

By the [signed 12-support classification](R205-twelve-edge-signed-support-classification.md), the \((2,2)\) identity case was already resolved by opposite disks; \(3\times6\) does not surject to rank two in its size-three coordinate, and \(5\times4\), \(4\times6\) are impossible here because a rank-two basis coordinate with a repeated inverse pair and no identities cannot give an odd, three-entry triangular word. Up to transpose, the two remaining rosters are as follows, ordered by site names \(0,\ldots,5\):
\[
\begin{array}{c|l}
 A&(1,b),(a^{-1},b^{-1}),(1,d),(c^{-1},d^{-1}),(a,e),(c,e^{-1})\\
 B&(a,b),(c,d),(e,f),(c^{-1},b^{-1}),(e^{-1},d^{-1}),(a^{-1},f^{-1}).
\end{array}
\]
These are labels by *signed crossing pair*, not by the original coincident vertex. The actual recurrence \(u_{z(i)}=g_i^{-1}u_i,\ v_{\ell(i)}=g_{\ell(i)}v_i\), using separate references for \(T,H,L\), necessitates a trivial forward triangle word on \(T,H\) and a trivial reverse low word. The rank-two projections with exactly three inverse orbits have all three orbits represented in their \(T\) triangle (else an inverse pair and a forbidden identity, or a repeated signed value). Its equation expresses the third named generator, or its inverse, explicitly in the other two; those freely generate by surjectivity and Hopficity. In \(A\) the first projection already has actual basis \(a,c\). Thus literal free reduction tests all faces with no under- or over-assumption about relations. For instance if \(g_ig_jg_k=1\) with \(g_i\) the unknown, then \(g_i=(g_jg_k)^{-1}\); the cyclic version gives the same equation in any position.

For each of the two rosters, test each ordered pair of disjoint oriented triangles (each cyclic word starts at its smallest site) and each cyclic \(\ell\) starting at 0. Filter by the three free-word tests and the two single-cycle tests. To check the full small enumeration, the [companion exact ES2023 checker](R212-genus-two-near-filling-multiple-crossings-check.mjs) does just this (20 ordered 3-site choices, 2 directions each for both triangles, 120 low cycles), then produces the following witnesses. All 16 retained rows and their chosen certificates are given here; there is no numerical operation or guessed relator.

In the table, an ordered pair \(ij\) is the high chord \(i\to j\); if a list has two chords \(ij,km\), use low connectors \(j\to k,m\to i\). If it has one chord \(ij\), use the low return \(j\to i\). The first and second loop are null, respectively, in the first and second handlebody. The last column is the number of transverse intersections after the local smoothing described below.

| Roster | \(t\) | \(h\) | \(\ell\) | First loop high chord(s) | Second loop high chord(s) | \(i\) |
|---|---|---|---|---|---|---|
| A | 035 | 142 | 013254 | 35 | 05, 41 | 0 |
| A | 035 | 142 | 045231 | 35 | 03, 21 | 0 |
| A | 053 | 124 | 013254 | 35 | 03, 21 | 0 |
| A | 053 | 124 | 045231 | 35 | 05, 41 | 0 |
| A | 124 | 053 | 013254 | 14 | 24, 53 | 0 |
| A | 124 | 053 | 045231 | 14 | 12, 30 | 0 |
| A | 142 | 035 | 013254 | 14 | 12, 30 | 0 |
| A | 142 | 035 | 045231 | 14 | 24, 53 | 0 |
| B | 012 | 354 | 031425 | 01, 35 | 12, 54 | 1 |
| B | 012 | 354 | 052413 | 01, 35 | 12, 54 | 1 |
| B | 021 | 345 | 031425 | 02, 45 | 01, 43 | 1 |
| B | 021 | 345 | 052413 | 02, 45 | 01, 43 | 1 |
| B | 345 | 021 | 031425 | 34, 21 | 35, 20 | 1 |
| B | 345 | 021 | 052413 | 34, 21 | 35, 20 | 1 |
| B | 354 | 012 | 031425 | 35, 01 | 45, 21 | 1 |
| B | 354 | 012 | 052413 | 35, 01 | 45, 21 | 1 |

## 3. Chord certificate justification

All paths use literal chords of the actual extreme polygons; a homeomorphism of each oriented closed disk with a Euclidean disk lets us choose straight chords. A four-chord loop has four distinct sites, and its two low chords do not alternate (checked exactly); thus it is embedded. Its class has nonzero homology, since it uses four distinct incidence edges with coefficients \(\pm1\) in the three-vertex incidence graph, and inclusion induces an isomorphism on \(H_1\). The same is true for each two-chord loop. Starting at the reference low point \(L_i\), the high chord \(i\to j\) lifts into \(a_i^{-1}H_{\rm ref}\) or \(a_i^{-1}T_{\rm ref}\) and ends at \(a_i^{-1}a_jL_j\); low chords stay in the current low lift. Hence the product to test is \(\prod_{ij}a_i^{-1}a_j\) in traversal order. The checker computes tags with \(u=1\) at the first site in each high cycle and \(v=1\) at the first low site, and reduces this product in each native basis. The two independent high choices do not alter the products \(a_i^{-1}a_j\) within one high face.

For different arcs with no common endpoint in one disk, crossing is exactly cyclic alternation; at a common endpoint both may be kept disjoint in the open face. No listed pair uses the same chord on either face. At a shared actual site, the angular order of the two high rays is the order of their other endpoints along the forward high boundary, whereas the angular order of the two low rays is the **reverse** of their other endpoints along the forward low boundary (high lies consistently left of \(c\), low consistently right). The two occupied sectors are opposite. Thus inside a tiny site disk after cutting off the four arc ends, the two local connecting chords meet once precisely when the two other-end orders *along the forward boundaries* disagree. This construction is a homotopy preserving the two closed classes. A separate small disk for each shared site and ordinary chord counting in the face interiors give exactly the final column. By Dehn's lemma these are actual opposite compressing disks. Zero intersection weakly reduces; one gives a torus boundary which is an essential common meridian as in the linked proof.

This finite proof is only for \(g=2\); the adjacent-pair proof in the companion result treats every \(g\ge3\) with a multiple site without enumeration.


## 4. Consequence for ordinary six-double projections with exactly three face indices

The same 16-row check applies even without an original multiple site if the ordinary filling \(g=2,N=6\) projection has exactly three distinct integer face indices. There are four face disks by Euler. At each ordinary double, the unique high and low sectors and two middle sectors are exactly as before. Thus every vertex belongs to one low and one high face and every edge to an extreme, and the closures are embedded extreme polygons as above. Both extremes exist. If the doubled index were middle, both extreme successors would be single 6-cycles, each of odd sign. Their product would be even but traversal of the original one-component projected curve forces their product to be a 6-cycle of odd sign. Thus the doubled index is necessarily extreme. 

There are two faces of one extreme index and one face of each other index. Reverse orientation to arrange two high faces. The two high boundary lengths sum to six. Each high boundary has at least three vertices: a one-corner cycle in the exact high-lift recurrence would require a joint identity label, and a two-corner cycle with distinct sites \(i,j\) would require \(g_j=g_i^{-1}\) jointly. No positive label is a positive inverse of another: the actual signed intersection at an inverse label is the negative value. Corners in a given extreme really are distinct because there is one sector of that extreme per site. Thus both high faces are actual triangles, the opposite face an actual hexagon, and the middle is again one disk. The topology, projected words, and drawn chord certificate above are unchanged. This proves weak or common reduction in every ordinary genus-two three-level case with six doubles. It does not address four distinct levels.
