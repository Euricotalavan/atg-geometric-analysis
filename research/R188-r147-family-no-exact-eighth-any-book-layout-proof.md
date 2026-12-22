# The exact R147 family has no eighth-site extension in any four-page book placement

For every table in the [certified three-parameter R147 family](R188-r147-three-parameter-analytic-family-proof.md), no eight-point curvature −1 hyperbolic-plane table extending it exactly (with any distinct eighth point) is isometrically realizable in at most four Euclidean book pages. No old book embedding, page labels, folding orientation, or eighth geometry is prescribed in this conclusion. More locally, a neighborhood of the original labeled R147 table in the 21 distance coordinates contains no exact seven-label subtable of an eight-point hyperbolic-plane isometry into such a book. The neighborhood result does not locate every possible different eight-site configuration and does not settle whether \(N(4)=7\) globally.

The combined directed checker is \(\texttt{scripts/r147-family-no-exact-eighth-any-book-layout-q54.mjs}\). It uses the fixed physical book model, not spectral price equalities. It certifies uniformity on the small R147 family box, then the three steps below: partition, sign chart, and continuous whole-domain eighth-point exclusion.

## 1. Any candidate forces the old page partition \(AB\,/\,P_-P_+\,/\,Q_-Q_+\,/\,D\)

An eight-site extension of this seven-table is noncollinear. It must have exactly four occupied pages, no spine marks, and two points on each open page. Indeed [the R134b five-in-two-pages lemma](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R134b-sharp-three-page-book-bound.md) and its strict collinear-triple argument exclude a pair of pages holding at least five points in a noncollinear table of this size: the five unfold into one Euclidean plane, hence are collinear; a page holding three then forces all remaining sites to their hyperbolic line. Assign any spine points to arbitrary occupied pages for this count. With four pages and eight points, any count \(\ge3\) forces another count \(\ge2\) and violates that lemma. Thus every permitted assignment would have to be \(2+2+2+2\); moving a spine point to a different page makes this impossible. Fewer occupied pages were already impossible by the same counting argument. After deleting the eighth site only \(2+2+2+1\) remains.

For each of the 35 old four-label rosters, form its three-by-three Euclidean Gram matrix based at one anchor by
\[
 G_{jk}=\tfrac12(d_{aj}^2+d_{ak}^2-d_{jk}^2).
\]
If that roster is in the union of two chosen double pages, it literally unfolds to a flat plane, so the determinant must vanish. The directed family checker finds only the three possible zeros
\[
 ABP_-P_+,\qquad ABQ_-Q_+,\qquad P_-P_+Q_-Q_+ ,
\]
and excludes every other quartet, with absolute determinant \(>.000031\) uniformly. The three surviving zeros are realized by the existing exact old construction; no numerical near-zero is needed to assume they are zero. Enumeration of all \(7\cdot15=105\) unordered two-two-two-single partitions using this necessary test leaves exactly the displayed page partition. Equivalently its singleton must be outside all three rosters, hence D, and their pairwise intersections identify the three required doubles. Therefore any eighth label must be on D's page.

## 2. The old embedding is uniquely determined up to a book isometry

Unfold each of the three non-anchor pages against the \(AB\)-page. Gauge \(A=(0,0),B=(L,0)\). The raw position of every wing label U is determined by its two anchor distances up to the sign of its nonzero comparison ordinate. For each of the \(P,Q\) doublets its same-page distance determines the product of its members' signs, and that product is positive because the witness has both ordinates positive. A common Euclidean reflection across the AB-baseline fixes the \(P\) signs positive without loss. The only alternatives are then the four combinations \((\sigma_Q,\sigma_D)\in\{\pm1\}^2\).

For any such chart, let \(x_U\) be its raw comparison coordinates. All three wings are unfolded on the opposite half-plane of the spine from the AB anchors, regardless of their ordinate signs. If \(U,V\) occupy distinct wing pages, the scalar gap
\[
 B_{UV}=d_{UV}^2-\|x_U-x_V\|^2
\]
must equal \(4h_Uh_V>0\), where \(h_U,h_V\) are the unsigned true spine depths (the squared normal difference switches to the squared sum). Use the triangle of \(P_-,Q_-,D\) to recover
\[
 h_D=\tfrac12\sqrt{B_{DP_-}B_{DQ_-}/B_{P_-Q_-}},\qquad
 h_U=B_{DU}/(4h_D)\quad (U\in\{P_-,P_+,Q_-,Q_+\}).
\]
An interval with nonpositive gap is already excluded. Otherwise a common spine's positive-to-AB unit normal \(n\) must solve the two linear equations
\[
 n\cdot(x_{P_+}-x_{P_-})=h_{P_-}-h_{P_+},\qquad
 n\cdot(x_{Q_+}-x_{Q_-})=h_{Q_-}-h_{Q_+}.
\]
The two directions are linearly independent in each needed chart, as checked by directed intervals. Its offset then follows from any of the known depths. On the whole family box the two \(\sigma_D=-1\) alternatives are excluded by nonpositive necessary gaps; the \((\sigma_Q,\sigma_D)=(-1,+1)\) alternative yields \(n\cdot n>1.2802\), impossible. The all-positive chart alone survives, and solves the same two equations as the existing exact witness spine. Thus the seven-site geometry of any candidate eight-table must be the literal R147-family book geometry, after an isometry and permutation of the pages. Hyperbolic placement of the old roster is also determined up to isometry: fix a noncollinear triple and use their Lorentz equations to identify all remaining points.

## 3. Exclude the eighth-site geometry on the whole certified box

The final part of the checker applies the [public R151e whole-domain ABD exclusion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R151e-fixed-seven-all-ABD-no-go.md) now to the uniform old family interval boxes, rather than just its published point center. All new rows must be exact. In particular the \(AE,BE,DE\) equalities determine its unique Lorentz-linear lift, and imply the strict unfolded AB/DE incidence routing used in R151e. The no-zero interval cover rules out this lift having the true unit norm and matching any two additional companion rows. The full directed replay counts are 113 and 101 small-arm cells, then 1,521 left-lower, 3,009 right-lower, and 1,377 right-upper visits; all close without an unresolved cell. These include the blown-up \(DE\downarrow0\) boundary and the normalized \(DE\to\infty\) horizon. Consequently exact agreement of all seven new rows is impossible. This step uses the exact family solutions (old rows zero), including the exact artificial depth \(d_0\) now varying in its certified interval; it does not assume accidental equalities on generic interval endpoints.

## 4. Why a neighborhood in intrinsic table coordinates is included

At the original R147 table each nonplanar Gram determinant and each wrong-sign chart exclusion just used is strict. Four pages remain necessary on nearby noncollinear seven-mark tables by the strict five-in-two-pages argument. Any four-page exact representation of such a table must be off-spine \(2+2+2+1\): a count of three forces another count of two (seven marks over four pages), and reassigning any spine mark between two double pages, or from the singleton to a double page, would produce that forbidden count. Therefore the same finite partition and sign tests exclude all but the canonical old geometry for every sufficiently close table admitting an exact book fit. The unique raw Euclidean coordinates and spine/depth solve depend continuously on the intrinsic data, because every used radius, denominator and determinant remains nonzero.

To see that this recovered geometry belongs to the R147 chart, fix the hyperbolic anchor gauge by \(A,B,P_-\) (whose determinant stays nonzero) and reconstruct the other Lorentz points continuously from their anchor coshes. Their companion midpoints, widths, and unit headings give the chart's \(L,r,\ell_H,\rho,\epsilon,t_P,t_Q,s_H\) and \(c,\lambda\) on the original nearby half-angle branches. In the planar chart \(S(m_Q)\) is the \(Q^\star\) target, whose displacement from \(m_P\) determines \(\ell_E,s_E\); the actual direction \(P\to D_H\) recovers \(\tau\) by the stated invertible correspondence between the two tangent frames. The physical spine depth is \(d_0\) and the original positive singleton circle branch persists. Thus both \(X,Y\) depend continuously on an exact nearby table and agree with the central witness at its table. These values solve the old \(F(X;Y)=0\) by the genuine wire equalities. Shrink the table neighborhood so recovered \(X\) and \(Y\) are inside the certified boxes, which are neighborhoods of the actual central solution and parameters. Uniqueness of the contraction places every such exact nearby table on the certified analytic branch. Step 3 then excludes its exact extension. Equivalently this establishes a local dimension-three stratum of seven-site fits and a uniform local failure of inserting an eighth label, not an obstruction away from that stratum.
**Replay:** `node scripts/r147-family-no-exact-eighth-any-book-layout-q54.mjs` from the repository root. Independently replayed all 105 partitions, signed charts and complete eighth-domain covers; reviewed the intrinsic chart continuity argument. The certified extension obstruction concerns the entire family and a neighborhood in the space of exact hyperbolic-plane tables, not arbitrary eight-point configurations or a formal Lean theorem.
