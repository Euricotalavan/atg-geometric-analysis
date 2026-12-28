# Every actual connected marked bridge-shadow Gauss chart with at least eight designated crossings has a seven-twelfths extra-crossing budget

**R671 — actual component radical and incidence support theorem at arbitrary bridge and crossing budget.** Retain the genuine marked bridge-shadow assumptions of @05:36:50.766371Z, @05:45:03.329514Z and their strict half-budget equality derivative @05:52:51.055464Z: one literal lower knot in the known sphere, genuine \(b\)-bridge sphere with the two actual disjoint same-bank shadow systems, literal alternating cyclic order of their \(n=2b\) shadows, at least one actual ordinary opposite-shadow interior crossing on every consecutive shadow pair, and connected full ordinary Gauss interlacement graph. Assume \(n\ge8\). Put \(k=c-n\), where \(c\) is the actual ordinary crossing count. Use the previous exact genuine shortest-interval designation and its actual designated cyclic graph \(D\), actual binary extra-neighbor array \(A\in M_{n,k}(\mathbb F_2)\), and ordinary Gram matrix \(G=AA^{\mathsf T}\).

Then
\[
                  \boxed{\quad k\ge \left\lceil 7n/12\right\rceil,\qquad
                        c\ge 2b+\left\lceil7b/6\right\rceil .\quad}       \tag{1}
\]
There are more precise genuine componentwise inequalities in §4. This is a universal bound for the specified **actual connected marked shadow charts**, independent of a finite enumeration or upper coloring, signed Lagrangian rank, slit-graph bridgelessness, upper ramified disk, or source simple connectivity. It does not assert that an arbitrary supplied projection falls into a connected ordinary Gauss branch, that a chart with this crossing count necessarily occurs, or that a hypothetical source is recognized.

## 1. Actual matrices, component row spaces and charged nonzero radical vectors

Recall the exact genuine construction in @05:36:50.766371Z. Each true extra crossing has two actual visits. At a visit along the actual shadow \(a_j\), before, between or after the two designated visits, short-interval membership is respectively a singleton, the empty set or a two-index adjacent joined \(D\)-pair according to whether those visits are reversed, and a singleton. The two visits' membership sets are disjoint by the actual shortest designation: if both visits lay inside \(I_j\), they would give a shorter genuine crossing interval about that same literal endpoint. Thus their XOR is the disjoint union, exactly the actual designated-neighbor mask. In particular the membership from each one visit lies in a **single** designated component if nonempty. A whole column of \(A\), corresponding to one true extra crossing, can consequently touch at most two genuine designated components, independently of how many vertices it meets within either one. Distinct actual extra crossings remain distinct columns even if their masks coincide.

The actual sphere mod-two intersection parities give every true ordinary Gauss vertex even degree and every noninterlacing pair even common-neighbor count. Thus \(G\) is block diagonal on the actual components of \(D\). Its diagonal is the actual degree parity in \(D\), its entries at nonedges agree with \(D^2\), and its adjacent entries are left arbitrary. For a proper path with \(\ell\ge2\) edges, the true Gram block has rank at least \(\ell-1\) by the already proved distance-two coefficient recurrence; for a path of one edge it has rank at least one. An isolated designated vertex has zero whole Gram row.

Let \(W\subset\mathbb F_2^k\) be the true complete \(A\)-row span, with standard nondegenerate bilinear dot product, \(\mathcal R=W\cap W^\perp\) its radical. For each genuine \(D\)-component \(C\) write \(V_C\) for the actual span of its rows and \(R_C=V_C\cap V_C^\perp\) for its own restricted radical in the coordinate space. Distinct component row spaces are mutually orthogonal by the genuine block-diagonal Gram relation, so a vector in \(R_C\) is also orthogonal to every other component's rows and therefore belongs to \(\mathcal R\). In fact \(R_C=V_C\cap\mathcal R\). As in @05:36:50.766371Z, the rank of that component block \(G_C\) is exactly \(\dim V_C-\dim R_C\), by the pullback of the restricted dot form under its surjective row map. Similarly the actual full rank satisfies
\[
                  k\ge \operatorname{rank}G+2\dim\mathcal R .
\tag{2}
\]
These forms are characteristic-two symmetric bilinear forms, not positive-definite forms. Passing to \(V_C/R_C\) gives the nondegenerate quotient of dimension \(\operatorname{rank}G_C\); each original row goes to its genuine class in that quotient.

We will select one nonzero actual vector in \(R_C\) for certain components, called a charged component in this proof only. For each charged component the selected vector belongs to the span of its own actual rows; no mixing of component rows, no new sheet data, and no independent choice of its support is made. Write \(q\) for the number of charged components (not the number of independent chosen vectors). The genuine column support restriction above implies that in the array of these \(q\) actual nonzero selected row vectors each extra coordinate has weight at most two: a nonzero coefficient of a combination of rows within a component at that coordinate requires that the extra column touched the same component. Taking sums of rows within that genuine component cannot create support at a completely untouched component. As one vector was selected per charged component, at most two selected-vector indices can have nonzero entry in that column.

The exact auxiliary incidence proof of @05:36:50.766371Z and @05:45:03.329514Z therefore applies directly. Make one actual index vertex per selected vector and one root; each actual extra column of weight two joins its two distinct index vertices, weight one joins its index to the root, and weight zero is harmless. Keep parallels. Each index vertex is nonisolated because the selected vector is nonzero. A linear relation among these chosen rows is exactly a constant on each connected auxiliary component with the root component's coefficient fixed at zero. Every root-free component has at least two index vertices, since the edges have distinct endpoints and no selected vector is zero. Thus their actual span has dimension at least \(\lceil q/2\rceil\). All belong to \(\mathcal R\); combining with (2),
\[
                     k\ge \operatorname{rank}G +2\left\lceil q/2\right\rceil
                        \ge \operatorname{rank}G+q .
\tag{3}
\]
This remains true even when selected vectors from different actual components coincide. The actual auxiliary graph computes their row-relation rank rather than presuming independence.

## 2. Exact charges and local rank costs for paths of one, two, three and four edges

For any proper path component with \(\ell\) edges, its vertices are ordered \(0,\ldots,\ell\) along its genuine actual path, with row \(u_j\in\mathbb F_2^k\) at its \(j\)-th vertex. Their actual diagonal squares are one at the endpoints and zero internally; every genuine distance-two pair has dot product one; every pair farther than two apart has dot product zero, by the actual Gram restrictions. Only immediate-edge dot products remain unspecified.

First record the exact **geometric lock test** used below. For any such true component \(C\), the union \(I_C\) of its literal designated short parameter intervals is a genuine connected closed proper arc of the actual single knot parameter circle, provided there is another designated component. Consecutive intervals overlap exactly for the reversal edge of \(D\), otherwise they are disjoint, and different true component unions are disjoint even at endpoints (distinct designated crossing visits). All the genuine designated labels in \(C\) have both actual visits in this union. If every actual extra crossing touching \(C\) has both its visits within \(I_C\), then all other actual extra labels have both visits outside \(I_C\), as any extra visit inside gives genuine membership at a constituent designated interval, never canceled by the other visit. The other designated labels also have both visits outside. Thus the set of labels of \(C\) plus all the genuine extras touching it has both visits of every member in that one proper arc, all other labels both outside. No chord across these two label sets can interlace, so the actual full graph would be disconnected. This is exactly the genuine marked lock of @05:42:11.548459Z, @05:45:03.329514Z, and @05:52:51.055464Z, using the actual parameter-interval union for any of these proper paths. In particular if every nonzero local extra-neighbor mask on \(C\) requires at least two genuine visits, rather than being realizable by a single singleton or joined adjacent pair, the lock condition holds. We will consider this paragraph only in the case of at least two genuine designated components, so that \(I_C\) is proper.

**Isolated vertex.** Select its actual nonzero row (nonzero by full connectedness) in its radical, charging the component. Assign local cost \(L_C=1\). Its Gram rank is zero, and its actual row span has dimension one.

**Length-one path.** If its Gram block has rank two, assign cost \(L_C=2\) without a charge. Otherwise its rank is one (its diagonal has two ones). The two Gram rows are equal, so the actual endpoint difference \(u_0+u_1\) lies in \(R_C\). If this real vector is nonzero, select it as a charge and assign local cost two: the actual span has dimension at least one plus that nonzero radical dimension. If it is zero, the true endpoint rows are equal and nonzero, with square one, and their actual span has dimension one. Call this a **good length-one path** and assign \(L_C=1\) without charging. The common true row has odd weight, since its dot square is one.

**Length-two path.** Its Gram rank is at least one. If the rank is at least two, assign cost two without a charge. Otherwise its rank-one Gram block has diagonal \((1,0,1)\); its endpoint Gram rows equal and middle Gram row zero. The genuine two combinations \(u_1,u_0+u_2\) lie in \(R_C\). If both vanish, every actual nonzero local extra mask has precisely the two endpoints at distance two and not the middle vertex. This cannot arise from one true visit; thus all those touching extras have both true visits in \(I_C\). The geometric lock rules this out, as already proved in @05:45:03.329514Z. Hence select one of these two nonzero genuine radical vectors as a charge and assign cost two (rank one plus one). In either length-two case the genuine local row-span dimension is at least two.

**Length-three path.** Its Gram rank is at least two. If the rank is at least three, assign cost three without a charge. Otherwise its rank is exactly two. In the genuine nondegenerate quotient \(V_C/R_C\), the two endpoint classes \(\bar u_0,\bar u_3\) are orthogonal of square one, hence span the whole two-dimensional quotient with identity dot matrix. The middle class \(\bar u_1\) has square zero and dot one with \(\bar u_3\) (distance two). Its two coordinates must therefore both be one. Likewise \(\bar u_2\) has square zero and dot one with \(\bar u_0\), so its coordinates are both one. Consequently the true combinations
\[
                   u_1+u_0+u_3,\qquad u_2+u_0+u_3
\]
belong to \(R_C\). If both vanish as real actual row vectors, every nonzero local extra mask on this component is one of \((1,1,1,0),(0,1,1,1),(1,0,0,1)\), by reading the two endpoint bits. The first two have three bits; the last consists of nonadjacent endpoints at distance three. Thus every touching extra needs both its actual visits inside the component union, contradicting the lock. This extends the genuine length-three lock of @05:52:51.055464Z to the present arbitrary radical context: only vanishing of these two actual radical combinations is assumed for the contradiction, not that the full row space is the whole coordinate space. Select one nonzero combination as a charge. Assign cost three in either case. The true local row-span dimension is at least three.

**Length-four path.** Its Gram rank is at least three. If at least four, assign cost four without a charge. Otherwise suppose rank exactly three, and work in the genuine three-dimensional nondegenerate quotient \(U=V_C/R_C\). The endpoint classes \(\bar u_0,\bar u_4\) are orthogonal of square one, so they span a nondegenerate two-dimensional coordinate plane. Its orthogonal complement inside \(U\) is one-dimensional and nondegenerate. Let \(w\) denote that line's unique nonzero vector over \(\mathbb F_2\); then \(w\cdot w=1\). Indeed if its square were zero the form on a one-dimensional nondegenerate space would be degenerate. We have a true orthonormal basis \(\bar u_0,\bar u_4,w\) of \(U\).

The class \(\bar u_1\) has dot zero with \(\bar u_4\) by path distance three; if its pairing with \(\bar u_0\) is \(\alpha\), write \(\bar u_1=\alpha\bar u_0+\epsilon w\). Its square is zero (internal degree two), hence \(\epsilon=\alpha\). Likewise \(\bar u_3=\beta\bar u_4+\beta w\) for some \(\beta\). The actual fixed distance-two pairing of \(\bar u_1\) with \(\bar u_3\) is one. In that orthonormal basis it equals \(\alpha\beta\), so \(\alpha=\beta=1\). Finally \(\bar u_2\) has dot one with both endpoints, and square zero. Its coefficient on \(w\) is therefore zero, giving \(\bar u_2=\bar u_0+\bar u_4\). Summarizing,
\[
 \bar u_1=\bar u_0+w,\quad
 \bar u_3=\bar u_4+w,\quad
 \bar u_2=\bar u_0+\bar u_4.
\]
Thus the actual combinations
\[
         r_1=u_1+u_0+u_3+u_4,\qquad r_2=u_2+u_0+u_4
\tag{4}
\]
are in \(R_C\). Suppose both actual vectors were zero. Define \(w'=u_1+u_0=u_3+u_4\) in the genuine coordinate space; then every actual extra coordinate on this component has pattern
\[
                             (a,\ a+z,\ a+b,\ b+z,\ b),
\tag{5}
\]
where \(a,b,z\) are the coordinate values of \(u_0,u_4,w'\), respectively. These are actual binary values in one physical extra column. The seven nonzero patterns, writing the five bits consecutively, are exactly
\[
       11100,\quad 00111,\quad 01010,\quad
       11011,\quad 10110,\quad 01101,\quad 10001.
\]
Indeed these come from coordinate triples \(100,010,001,110,101,011,111\), in this order. Each of five patterns has at least three bits. The remaining two, \(01010\) and \(10001\), have two nonadjacent bits, at indices \(1,3\) and \(0,4\) respectively. Thus none is a genuine single visit's membership: that was empty, one bit, or the two joined adjacent bits of a true \(D\)-edge. As before every extra touching \(C\) would have both genuine visits inside the actual connected interval union. The same genuine lock gives a contradiction. Therefore at least one of the two real vectors (4) is nonzero; choose one as a charge and assign local cost four. In the charged case the Gram rank is three and the actual local row space contains this nonzero radical, giving local row-span dimension at least four. This proves the cost in both cases without imposing any choice among the undetermined immediate-edge entries of the Gram blocks.

**Length at least five.** Assign cost \(L_C=\ell-1\) without charging, from the existing genuine banded rank bound. No geometric lock is asserted for such longer rank-minimal paths.

For every one of these actual components the assigned cost satisfies both
\[
 \operatorname{rank}G_C+
       \mathbf 1_{\{C\ {\rm charged}\}}\ \ge L_C,\qquad
                         \dim V_C\ge L_C .
\tag{6}
\]
The cost second inequality does not sum component row-span dimensions as if they were independent: a nonzero radical vector was used only for the local dimension of its own component. For the global bound we instead use the independent block Gram rank sum and the actual collective radical-vector support proof (3). Let \(L=\sum_C L_C\) over all actual designated components. Equations (3),(6) give
\[
                                  k\ge L.
\tag{7}
\]

## 3. An actual component whose whole support is spanned would be sealed by full Gauss parity

Here is a second, independent use of the actual full common-neighbor parity that strengthens the local dimension count to a genuine incidence count. Let \(C\) be any genuine designated component when there is at least one other. Write \(S_C\) for the actual set of distinct extra-crossing coordinates in which at least one of its real rows is nonzero. Its span \(V_C\) is supported in this true coordinate subspace, so \(\dim V_C\le |S_C|\). In fact
\[
                              |S_C|\ge\dim V_C+1 .
\tag{8}
\]
Suppose instead that equality of dimension and support size holds. Then \(V_C=\mathbb F_2^{S_C}\) as the entire coordinate subspace in \(\mathbb F_2^k\). Since different component rows are orthogonal by the actual Gram block-diagonal property, every genuinely other designated row is orthogonal to this coordinate subspace and has zero coordinates on \(S_C\). Thus none of the actual extra labels in \(S_C\) has any designated neighbor outside \(C\). None of the actual extra labels outside \(S_C\) has any designated neighbor in \(C\) by definition.

Let \(z\) be an arbitrary genuine extra label outside \(S_C\) and \(u\) any actual designated vertex in \(C\). They are noninterlacing. In their full actual ordinary common-neighbor parity split the genuine common neighbors into designated and extra labels. A designated common neighbor would be a true \(D\)-neighbor of \(u\) inside \(C\), but \(z\) has no designated neighbors there, so this contribution is zero. The extra common-neighbor contribution is exactly
\[
                            \sum_{y\in S_C} A_{u,y}E_{z,y}=0,
\tag{9}
\]
where \(E\) is the genuine actual extra-extra ordinary interlacement adjacency block. The equality is the even common-neighbor parity of this actual noninterlacing pair on the sphere. As \(u\) ranges over the genuine vertices of this one component, its actual rows span the full coordinate subspace on \(S_C\). Thus (9) implies \(E_{z,y}=0\) for every \(y\in S_C\). This rules out every actual extra-extra edge from \(S_C\) to the rest. No true designated edge or designated-extra one can leave \(C\cup S_C\) either, by the defining \(D\)-component and the actual orthogonality we just proved. Hence the full ordinary graph would be disconnected, since another genuine designated component exists. This contradiction proves (8), without assuming that an extra's visit supports alone control its extra-extra interlacements.

In particular the actual number of incident distinct extra labels of every such genuine component satisfies \(|S_C|\ge L_C+1\) by (6). For a good length-one path its true two equal endpoint rows have odd weight and the support is just that common row's support. Bound (8) gives at least two, so oddness strengthens it to \(|S_C|\ge3\). These are statements about the actual physical crossing labels, not counts with repeated row occurrences: each extra touching the component is counted only once in \(S_C\).

Put \(I=\sum_C |S_C|\), the actual total incidences of distinct extra labels with distinct designated components. Again the precise visit-membership restriction of §1 says that any actual extra touching at least one designated component can touch at most two. Extra labels touching no designated component are allowed but contribute zero, and there are \(k\) true extra labels in all. Thus
\[
                                  I\le2k .
\tag{10}
\]

## 4. Exact weighted component estimate and the universal seven-twelfths conclusion

Assume first that \(D\) has at least two components. The componentwise genuine inequalities just proved are \(k\ge\sum L_C\) and \(2k\ge\sum |S_C|\), with the following table. All numbers are lower bounds applying to the true actual row support and rank registers, not estimates inferred from abstract realizability.
\[
\begin{array}{c|c|c|c|c}
\text{component}&\#\text{vertices}& L_C & |S_C|\ \text{at least}
 & 4L_C+|S_C|\ \text{at least}\\\hline
\text{isolate}&1&1&2&6\\
\text{good length-one}&2&1&3&7\\
\text{other length-one}&2&2&3&11\\
\text{length two}&3&2&3&11\\
\text{length three}&4&3&4&16\\
\text{length four}&5&4&5&21\\
\text{length }\ell\ge5&\ell+1&\ell-1&\ell&5\ell-4 .
\end{array}
\]
In every row the last column is at least \(7/2\) times the true number of designated vertices: for \(\ell\ge5\) this is exactly \(5\ell-4\ge(7/2)(\ell+1)\), or \(3\ell\ge15\). The other finite rows are immediate from the displayed exact values. Summing over the actual partition into designated components and using (7),(10) proves
\[
                    6k\ \ge\ 4L+I
                           =\sum_C(4L_C+|S_C|)
                           \ \ge\ \frac72\, n .
\]
Thus \(k\ge7n/12\), giving (1) by integrality of the actual ordinary crossing count. This combines the genuine radical charge rank and actual incidence surplus; it does not separately assume that higher row span dimensions of different components add directly.

In the actual single-component case of \(D\), the spanning designated graph is either the full \(n\)-cycle or a true path of length \(n-1\) (as \(n\ge8\)). For the path the earlier direct genuine Gram recurrence already gives \(k\ge n-2\). For the full cycle all true designated rows have even norm, since genuine degree two in \(D\) and even full Gauss degree imply even extra degree. Thus their span lies in the even coordinate-sum hyperplane, of codimension one if \(k>0\). The genuine cycle recurrence gives rank \(G\ge n-4>0\), so \(k>0\), and hence \(k-1\ge \dim W\ge\operatorname{rank}G\ge n-4\). Thus \(k\ge n-3\), the actual same even-norm strengthening as in @05:52:51.055464Z. For all \(n\ge8\), both \(n-2\) and \(n-3\) are at least \(7n/12\) (the weaker comparison \(n-3\ge7n/12\) is \(5n\ge36\)). This completes the universal bound for every actual specified connected chart.

For illustration, the result gives \(k\ge6\) at \(n=10\), \(k\ge7\) at \(n=12\), and \(k\ge9\) at \(n=14\), with the stated actual hypotheses. Neither these concrete lower bounds nor the stronger component table asserts that the corresponding charts or their source reductions exist at equality. No arbitrary source recognition follows. \(\square\)
