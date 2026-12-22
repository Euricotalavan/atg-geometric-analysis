# Aperture-guarded exterior chords must form a bipartite graph

Fix two distinct marks \(A,B\) in one open page of a Euclidean book, and reflect all other pages into a common Euclidean comparison half-plane opposite that page. Every exterior raw point has the true book distances to \(A,B\), so an exact H² realization has an anchor-relative raw-to-hyperbolic reflection sign at each exterior vertex.

Join two exterior marks \(P,Q\) by an edge if their raw chord lies on one ray issued from a point \(m\) inside \(AB\), and the farther ray length \(r_2\) satisfies
\[
 r_2\le\sqrt{12\lambda(1-\lambda)},\qquad
 \lambda=|A-m|/|A-B|.
 \tag{1}
\]
The pair must be at distinct raw locations for this edge definition. Points in the same or different exterior pages can be used. If distinct exterior labels in different pages have identical raw locations, also join them by an edge. All lengths in (1) are in curvature-\(-1\) units.

**Claim.** This graph is bipartite in any exact H² realization. In particular any odd cycle is a necessary obstruction. This is only an obstruction for the stated shape or family, not an unrestricted four-page capacity theorem.

The proof is direct. If both labels have the same raw-to-H² sign, their actual H² coordinates lie on the same reconstructed comparison ray (possibly both reflected at the anchor line). The [exact ray aperture theorem](R191-four-point-ray-aperture-and-oriented-diagonal-gate.md), §1, says their H² distance is then strictly less than their Euclidean raw ray gap under (1). But the true book distance is **at least** the raw distance: same exterior page gives equality; different exterior pages replace \((h_P-h_Q)^2\) with \((h_P+h_Q)^2\) and give a strict increase. Therefore every such edge requires opposite signs. For identical raw locations two same signs would yield equal actual H² vectors, inconsistent with the positive cross-page distance. If identical raw locations were on the supporting anchor line, their two true anchor distances would already force the same unique hyperbolic axial location, making the exact realization impossible; otherwise the binary signs are well defined. These edges also require opposite signs. This proves the bipartite criterion. Each ray-edge endpoint has strict triangles to the anchors because its ray is noncollinear with the anchor line in an open-page fold; thus no ambiguity in its sign arises on these edges.

## A literal four-page forbidden shape with six strictly interior unfolded quartets

Place the two anchor marks at \((-1,1/100)\), \((1,1/100)\) in their positive page, using horizontal spine longitude and vertical height. For the other three pages use supports \(x=s+h\) with the following rational choices:

| page | \(s\) | selected mark height | other mark height |
| --- | ---: | ---: | ---: |
| 1 | \(0\) | \(1/40\) | \(3/20\) |
| 2 | \(1/10\) | \(3/100\) | \(4/25\) |
| 3 | \(1/5\) | \(1/25\) | \(17/100\) |

Every exterior page reflected into the anchor chart has support meeting the anchor segment at \(x=s-1/100\), in its interior. In the unfolding of two exterior pages with \(s_i<s_j\), the supports meet on the positive page \(i\) at height \((s_j-s_i)/2\). This is \(1/20\) or \(1/10\), strictly in the active indicated interval on page \(i\); the other segment is strictly on the opposite side of the spine. In each of the six cases the nearer endpoint, on the page whose line hits the opposite open segment, lies strictly inside the triangle of the other three. Thus none of the six two-page quartets gives the ordinary strict-convex-position obstruction, and none is a collinear degeneration.

In the anchor unfold the three **selected** raw points are
\[
 (1/40,-1/40),\quad (13/100,-3/100),\quad (6/25,-1/25).
\]
Their three pair lines hit the horizontal anchor at \(x=-71/100,\ -143/300,\ -31/100\), respectively for pairs \(12,13,23\). All three chords are on the required ray because the anchor ordinate \(1/100\) is greater than both endpoint ordinates of each chord. The outer ray lengths are all less than \(9/10\) (even horizontal plus vertical displacement bounds give \(0.88,\ 23/30,\ 0.60\)). Every corresponding \(\lambda=(x+1)/2\) is between \(29/200\) and \(69/200\), so \(12\lambda(1-\lambda)\ge12(29/200)(171/200)>1\). Thus the three selected vertices form a triangle in the aperture graph and prevent an exact H² table. The actual witness only needs these three labels and the anchor double; the mates show that the obstruction can occur inside a four-double shape whose six pairwise unfolded quartets all pass the strict-interior comparison screen. No assertion is made that they pass every quantitative four-point matching test.

**Review status.** Independent analytic review passed on this exact metric condition and its stated scope. Not Lean-formalized.
