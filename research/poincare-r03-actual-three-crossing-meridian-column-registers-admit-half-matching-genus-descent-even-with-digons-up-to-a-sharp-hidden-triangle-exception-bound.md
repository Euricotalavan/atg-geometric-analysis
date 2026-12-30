# Actual three-crossing meridian-column registers admit half-matching genus descent even with digons, up to a hidden triangle-exception bound

R764, Seat4. This strengthens the genuine directed-Brooks argument @04:21:05.782312Z4216B and the actual aggregate row-forest geometry @04:38:44.988930Z10293B. The no-digon condition can in fact be dropped in a complete three-crossing column register using an additional genuine once pivot on odd bidirected cycles. The hidden-root triangle exception is controlled by true column independence. No arbitrary-source or chart-forcing assertion.

## 1. Precise actual input and upper-count match

Supply an actual genus g Heegaard splitting of an actual closed orientable IHS Q, with genuine simultaneous complete actual H and L meridian systems. Let b H roots be unindicated, all L roots indicated, and \(r=g-b\) known H roots. Suppose there is a supplied **true geometric upper array** \(B_{a t}\in\mathbf Z_{\ge0}\) for the indicated crossing counts with each column total at most 3, and the actual signed meridian parity register is exactly B modulo two. This includes:
- an actual literal nonnegative geometric crossing array of indicated column totals at most three;
- the genuine post-forest-pivot actual upper component sums and exact parity of @04:38:44 (these need not be literal counts).

The true full signed matrix is unimodular, hence its projected known rows mod2 independent. Choose a row-saturating matching in the odd support of B. Let k be the number of this matching's pairs having \(B_{i i}=1\). These are all genuine once pairs: actual geometric count is bounded by 1 and odd. Discard the other pairs for purposes of the next certificate; an odd B diagonal of 3 is not assumed to be actual one. Define a finite simple directed graph Γ on these k distinct real once pairs, with arc \(i\to j\), \(i\ne j\), iff \(B_{i j}>0\). Every zero upper entry is an actual geometric zero. Each relevant column has at most three upper counts, of which its matched one consumes one, so every vertex has indegree at most two. Digons are allowed.

We prove a genuine sequence of at least
\[
 \max\{0,\lceil k/2\rceil-\lfloor b/2\rfloor\}
\]
actual same-source destabilizations, preserving complete disk systems throughout. The stronger detailed count is \(\sum_C\lceil|C|/2\rceil-t\), where C ranges over SCCs of Γ, and t counts those SCCs which are bidirected triangles. The entire process may change nonselected crossing counts; no general bound on them is asserted here.

## 2. Graph decomposition with the precise classical theorem

Process the SCCs of the supplied upper conflict graph in reverse topological order (sink component first). For any SCC C which has an acyclic two-coloring (each color class induces a graph with no directed cycle), a largest class has at least \(\lceil |C|/2\rceil\) chosen pairs. They are actual once pairs and their actual conflict digraph is a subgraph of the upper one. The genuine acyclic once-pivot theorem @04:28:38.136972Z6366B gives all those actual geometric destabilizations, preserving the exact actual selected-once diagonals during this process. We need address SCCs not two-colorable.

Use precisely the graph argument from @04:21:05 and Mohar's primary graph theorem: B. Mohar, *Eigenvalues and colorings of digraphs*, Linear Algebra Appl. 432 (2010), 2273–2277, DOI 10.1016/j.laa.2009.05.027, author preprint [BM09_LAA09_Mohar_EigenvaluesandColorings.pdf](https://www.sfu.ca/~mohar/Reprints/Inprint/BM09_LAA09_Mohar_EigenvaluesandColorings.pdf), §2, Lemma 2.2 and Theorem 2.3 printed pp.3–4. It classifies a k-critical digraph with every in/out-degree \(k-1\) among a directed cycle (k=2), bidirected odd cycle (k=3), or bidirected complete graph of order k. This is a graph theorem independent of the Poincaré theorem.

Indeed in any SCC not acyclic two-colorable take a minimal induced subgraph Γ₀ which is not two-colorable. It is 3-critical because every vertex deletion is two-colorable and adding the deleted vertex with a new color gives a three-coloring. Every vertex of Γ₀ has indegree and outdegree at least two: if it had at most one earlier-deleted-subgraph in-neighbor, or at most one out-neighbor, color that vertex in a color absent from those neighbors of the two-colored deletion; no monochromatic directed cycle can pass through it. Since original indegree≤2, all its indegrees are exactly two, and summing degrees forces all outdegrees exactly two. The primary theorem at k=3 makes Γ₀ a bidirected odd cycle (the bidirected complete graph K₃ is the triangle case). Moreover Γ₀ must be the WHOLE original SCC under consideration: every vertex of Γ₀ already has its two incoming arcs inside Γ₀, so no arc from a vertex outside Γ₀ can enter it. A proper nonempty induced vertex subset of a strongly connected graph cannot have this property, because an outside vertex would have a path into it. Therefore the only exceptional SCCs of Γ are bidirected odd cycles, including triangles. This argument does not require an outdegree bound on all of Γ, nor assume the other SCCs are already geometric factors.

## 3. Actual additional once pivot on a nontriangle odd SCC

Let an exceptional SCC have size \(2m+1\) with \(m\ge2\). Label its matched actual pairs cyclically \(0,1,\ldots,2m\). The original upper digraph restricted to these pairs is the bidirected cycle. Every corresponding column has B diagonal 1 and exactly two positive internal off-diagonal entries. Their sum with the diagonal is at most 3, hence both entries equal 1 and all other indicated entries in that column equal 0. By exact parity every one of these three entries is an **actual literal one**; the others are actual zeros. This argument is about the upper counts, so there is no unproved promotion of arbitrary upper bounds to geometry.

First cancel the m real diagonal once pairs with odd indices \(1,3,\ldots,2m-1\). These pair vertices are pairwise nonadjacent on the given odd cycle. There are no directed arcs between them. Thus their genuine once-pivot sequence is valid as an acyclic selection. All future same-selected entries survive as actual ones as in the genuine geometric proof. Next consider the actual retained H root \(\alpha_0\) and actual retained L root \(\beta_{2m}\) in this same SCC, which crossed literally once in the starting register (the cyclic end-to-end matched-conflict edge). The genuine nonnegative path-sum upper update through the eliminated pairs has only single-internal-vertex terms, because there were no arcs among those pairs. Its upper bound on the new actual crossing number is
\[
 1+\sum_{\substack{1\le i\le2m-1\\i\ {\rm odd}}}
 B_{0i}\,B_{i,2m}=1 .
\]
Indeed on the old cycle \(B_{0i}\) can be positive for those odd indices only at i=1, and \(B_{i,2m}\) only at i=2m−1, distinct because \(m\ge2\). The actual parity of this surviving entry remains one: each actual pivot changes the mod-two retained entry by the corresponding product of its row and column, and these products are zero as certified by the upper path register. More explicitly the selected-to-selected off-diagonal zeros preserve all the endpoint products through the sequence, so no new nonzero product can appear. Thus the true remaining actual crossing between these specific surviving disks is at most one and odd, i.e. exactly one. Use this actual off-original-matching once pair for one more true destabilization.

This yields \(m+1=\lceil (2m+1)/2\rceil\) genuine destabilizations inside this exceptional SCC. For a bidirected triangle (m=1), the same product argument fails because the two potential indices coincide; we claim only one obvious genuine diagonal once pivot, losing one against the desired ceiling. We do not replace the resulting even geometric count by a unit crossing.

## 4. Processing actual SCCs and preserving the future marks

We need ensure these actual additional operations do not spoil other planned pairs. The SCC order is chosen so that the current SCC has no upper outgoing arc to any not-yet-processed SCC. Thus every indicated H root in the current SCC is actually disjoint from every retained matched L column in all those future SCCs. This includes all H rows of the current SCC that might be used in any of the above pivots, including the special root \(\alpha_0\) in the extra off-matching pair.

The genuine nonnegative update for eliminating a true once pair \((i,j)\) has retained entry bound
\[
 M'_{p q}\le M_{p q}+M_{p j}\,M_{i q}.
\]
When q is a future SCC's matched column, the selected current root satisfies \(M_{i q}=0\). Its actual clearing strips therefore miss all such columns. Hence the future SCC rows/columns retain their literal original crossings (the direct strip clearance argument; in any case the upper entries are nonincreasing and parity unchanged), and current surviving roots' zero crossings with those future columns remain zero. This persists through the whole current sequence, including a special off-matching pivot. Actual prior processed SCCs may have kept some unmatched residual disks whose counts change; they are not selected again in this certificate. At the next SCC the original actual diagonal ones and all upper count/zero guards on its selected pairs still hold. Acyclic color-class clearance is valid even if the unselected partners or hidden disks need simultaneous genuine slides; complete systems remain actual. Thus all counted true pivots can be performed in the same actual Q.

For the nontriangle SCCs we obtain at least \(\lceil|C|/2\rceil\) pivots; for each triangle one pivot. Summing gives the stronger detailed value in §1.

## 5. True hidden-rank control of triangle exceptions

In each exceptional bidirected triangle C, all three original upper columns, restricted to the known indicated rows, are exactly the same vector: ones on the three C row names, zero elsewhere. This follows just as in §3, since the two internal arcs and matched diagonal exhaust the column total. Exact parity means their projected true signed mod-two columns are exactly this vector. Thus these three columns supply two independent linear combinations in the kernel of projection to the indicated rows (e.g. first plus second, first plus third). Different triangle SCCs use disjoint original actual column labels, so the resulting \(2t\) combinations are linearly independent in the formal column-coordinate space. Since the whole actual signed column system is independent in the full \(\mathbf F_2^g\), their actual images in the kernel of the projection remain independent. That projection kernel has dimension b. Hence the genuine number of triangle exceptional SCCs satisfies \(2t\le b\). This argument is made in the original actual supplied upper/parity register, not a possibly changed geometric projected matrix after pivots.

Combining the counts,
\[
 \text{actual destabilizations}\ \ge\sum_C\lceil |C|/2\rceil-t
 \ \ge\ \lceil k/2\rceil-\lfloor b/2\rfloor .
\]
An empty or negative lower bound may be replaced by zero. Thus
\[
 \mathrm{Hg}(Q)\le g-\max\{0,\lceil k/2\rceil-\lfloor b/2\rfloor\}.
\]
In particular for b=0 and a genuine complete literal 0/1 matrix of column totals at most three, choose any parity perfect matching: k=g, no triangle exceptions, and
\[
 \boxed{\mathrm{Hg}(Q)\le\lfloor g/2\rfloor}
\]
**even if the actual initial support has bipartite 4-cycles**. The same conclusion applies to any actual complete upper aggregated array with column totals≤3, exact parity, and a matching all of whose upper diagonals are one. No claim an arbitrary odd diagonal of three gives a once pair; these pairs may be ignored as specified. The known-only argument also works with arbitrary actual hidden winding, paying only the indicated k and the explicitly bounded triangle exceptions.

This is an actual geometric half-matching lowering theorem beyond the original digon-free Brooks bound; it neither proves standardness from arbitrary genus nor claims a global forcing of sparse actual registers. The primary additional mechanism is the surviving actual cyclic endpoint once pair in a nontriangle odd bidirected block, carefully certified by the real nonnegative path and parity update.

Independent hostile WHOLE requested.
