# Exact fixed-disk preimage optimization by the free lifted-square word

Let \(X=R_A\times R_B\) be the product of roses carrying the marked group \(P=F_A\times F_B\). Puncture each product square at one chosen center. Consider a true embedded support disk \(D\) in a mapped surface, whose boundary avoids all centers. Keep its actual boundary map, and fix an actual lift of one boundary value to \(\widetilde X=T_A\times T_B\). All possible new disk maps use the same lift of the boundary. Give each **individual lifted square**, or each projected square color, any nonnegative cost for each sign of a center inverse point. The exact minimum and the exact set of minimal signed count vectors inside this fixed disk are effective. A useful contrast with complete erasure: genuine \(4\to2\) partial replacements may exist even though no opposite pair is initially cancellable by any connecting path at all.

## 1. The absolute lifted boundary word

The once-punctured lifted product retracts to the graph that is the 1-skeleton of \(T_A\times T_B\). Use the spanning tree containing the full \(T_A\) in each B-vertex slice and the B-tree only at the A-root. For a nonroot A-vertex \(u\) and a positive oriented B-edge \(e\), let \(t_{u,e}\) be that non-tree edge with its two tree stems. If \(u'\) is the A-parent of \(u\), then
\[
             s_{u,e}=t_{u,e}t_{u',e}^{-1},\qquad t_{\mathrm{root},e}=1
\]
is its true lifted square meridian, oriented by the child B-edge in the positive direction and based with a tree stem at the appropriate corner. Both other edges of that square are tree edges. Inverting these relations gives \(t_{u,e}=s_{u,e}s_{u',e}\cdots\) along the finite A-root path. The square meridians are therefore a free basis, not only an abelian basis or a normal generating set. The orientation may differ from the standard projected square orientation by the sign of the parent A-edge; record that sign in the weight table.

Read the actual boundary as a closed walk in this punctured-cover graph (choose a boundary start off the midpoint walls and normalize its chamber to the rose vertex). Equivalently lift the signed midpoint crossing tape; the wall collars away from square centers retract to the corresponding factor edges and the product of midpoint-free stars is contractible. Ignore tree edges and expand each non-tree generator by the displayed finite path, to obtain a literal word \(w\) in the lifted square basis. If the tape has \(L_A\) A-letters and \(L_B\) B-letters, with A-root chosen at its starting lift, the expanded length is at most \(L_A L_B\): the A-depth at every traversed B-edge is at most \(L_A\). Computation of the tree positions just uses the actual reduced free group paths.

## 2. True local maps are conjugate factorizations

Precisely the realizable signed root rosters in \(D\) are the finite factorizations
\[
                     w=\prod_{j=1}^m u_j s_j^{\epsilon_j} u_j^{-1}
\]
in the free group of individually lifted square meridians, allowing arbitrary order. One direction is the real boundary relation of a disk punctured at the inverse points: use disjoint stems to all chosen inverse disks and keep their actual lifted square labels. For the converse, place \(m\) small disjoint disks in the interior of the given support disk. Prescribe on their rims the correctly oriented local maps onto tiny circles around the specified lifted square centers. Choose actual disjoint stems from the outer rim to these inner rims. Map the stems by \(u_j\) followed by the fixed square-meridian stems. The equality above is exactly the nullity of the boundary of the polygon obtained on cutting the stems; hence extend into the punctured target, without changing any prescribed rim or outer boundary map. Now cap each little hole by the actual local inverse disk of its square and sign. This gives an actual disk map with exactly those roots and the original boundary. In the base product it is automatically homotopic to the old map rel boundary since \(\pi_2(X)=0\). For a genuine Heegaard collapse marking, replacing a support disk by this map preserves that marking, and [actual two-sided extraction](poincare-r03-square-preimage-stable-core-and-exact-local-pair-cancellation.md) §5 returns any entrywise projected improvement to actual meridian systems. There is no claim that this extraction preserves the free generator bases or gives a bounded slide path.

## 3. Exact signed Pareto table and cubic scalar dynamic program

For the scalar unsigned norm this is the familiar cancellation norm of a free word, as in [Brandenbursky–Gal–Kędra–Marcinkowski, §2](https://math.bgu.ac.il/~brandens/bgkm.pdf#page=3). Here the following signed per-lifted-square version is useful. Pair inverse letters of the literal word \(w\) by a noncrossing matching of positions. Its cost vector records each unmatched signed letter in its own lifted-square bucket. The true Pareto front consists exactly of the componentwise minimal count vectors of such matchings, or their projections if only projected colors are charged.

For the upper direction, each matching factors the word as conjugates of precisely its unmatched letters. Induct on the first position: if unmatched, take that letter and continue; if matched, write \(w=sUs^{-1}V\), whose inside \(U\) and outside \(V\) carry independent matchings, then conjugate the inside factorization by \(s\). The topological converse in §2 realizes it exactly.

For the lower direction, start from any conjugate factorization. In its expanded word, match each stem \(u_j\) with its reverse copy inside its own block, leaving just its central signed letter unmatched. When deleting two adjacent inverse letters, transfer the matching as follows. If both were unmatched, discard them. If one was unmatched and the other matched elsewhere, leave that former partner unmatched; its signed label is **exactly** the same as the unpaired deleted letter. If both were matched to different partners, join those former partners to each other: the local smoothing joining the two old arcs near their adjacent boundary endpoints produces a noncrossing inverse match. If they were paired to each other, simply remove the pair. No signed unmatched count increases. Inserting adjacent inverse letters is accomplished by matching them immediately. Free reduction to the common reduced word and inverse insertions from there transfer the count bound to the chosen literal tape. This proves integral exactness bucket by bucket, not merely a scalar equality. It does not assert that every upward-dominated roster is realizable.

For weights \(c(s)\ge0\) on signed letters, interval dynamic programming computes the minimum:
\[
 D(i,j)=\min\left\{c(s_i)+D(i+1,j),\
       \min_{\substack{i<k\le j\\s_k=s_i^{-1}}}
                \left(D(i+1,k-1)+D(k+1,j)\right)\right\},
 \qquad D(i,j)=0\quad(i>j).
\]
There are \(O(n^2)\) intervals and \(O(n)\) tests per interval for expanded tape length \(n\); the stored decisions reconstruct an actual conjugate factorization and hence a disk map. For an exact Pareto table replace addition by vector sum and at every interval retain just the finitely many undominated vectors. In particular both this program and the independent physical two-color tableau compute actual fixed-support answers; this program keeps the absolute lifted square label.

## 4. Genuine partial \(4\to2\) replacement with no cancellable starting pair

Choose three different lifted square basis letters \(x,y,z\) over the **same projected square color**. Build the actual punctured-disk map with stem data and local signed roots
\[
                 xyx^{-1},\qquad xzx^{-1},\qquad z^{-1},\qquad y^{-1}.
\]
These loops multiply to
\[
                       [x,yz]=x\cdot\big((yz)x^{-1}(yz)^{-1}\big).
\]
By §2 this yields both a disk representative with four physical roots in the same projected entry and a real replacement relative to its same physical boundary with only two roots in that entry. The minimum is two: the free word is nontrivial with zero abelianization, so neither zero nor one conjugate basis letter suffices. The comparison trades the lifted \(y,z\) slots for lifted \(x\); it is not a deckwise componentwise decrease.

Yet no pair of initial opposite roots can be erased, even with an arbitrary continuous corridor, let alone an embedded one. The image \(H\) of the initial punctured disk group is generated by the four displayed loops; its folded based graph has two vertices connected by the edge \(x\), with \(y,z\) loops at **both** vertices. This graph is already folded, has exactly those generators, and has no other edges. For a chosen pair of same-basis generator \(e^{\pm1}\), with stems \(p_1,p_2\), a valid inverse-meridian transport would conjugate one to the inverse of the other by an element \(h\in H\). This would say \(p_1^{-1}h p_2\in \langle e\rangle\) (the actual centralizer in the free group), requiring their two stem endpoints in the folded \(H\)-graph to be the same because the actual \(e\)-loop is closed there. Here the positive and negative \(y\)-roots are at different vertices, as are the positive and negative \(z\)-roots. Different lifted square labels cannot be inverse-conjugate in the basis free group. This test applies to base as well as lifted paths: the disk lifts, and the punctured-cover graph group injects into the base punctured-target group, so an inverse-conjugate equality using an actual path in the punctured disk would be the same equality upstairs.

This is a genuine fixed-support example explaining why complete disk erasure is special even though it always decomposes into embedded pair erasures. It is not an actual collapse diagram at a strong mutual one-side minimum; the maps on this disk are deliberately general representatives. The open question remains whether an initial real strong diagram with no side decrease must have some disk support of bounded or unbounded size with a certified improving partial roster.
