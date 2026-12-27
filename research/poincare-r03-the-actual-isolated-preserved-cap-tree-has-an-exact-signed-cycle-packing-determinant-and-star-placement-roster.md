# The actual isolated preserved cap tree has an exact signed cycle-packing determinant and star placement roster

**R650 — arithmetic consequences of the actual compact slit-bank matrix, not a realization claim.** Keep the exact supplied clean isolated \(k\)-preserved-pair cap of the actual integral matrix theorem, with complete internal companions, no closed pair or physical triple there, specified exchanged exterior contact and the actual fixed-presentation width minimum. Its true dividing arcs cut the parameter cap into a rooted tree of regions. Number the \(k\) regions by their respective bordering divider on the side toward the exterior, with vertex \(0\) the region just inside the outermost divider. The actual proper dividers are mutually disjoint, so this is the true rooted region tree: every other region has one parent, the next region toward vertex \(0\). Label also each preserved companion \(b_j\) by its corresponding dividing arc. Let \(\tau(j)\) be the true region containing its entire actual singleton track. It is not assumed a permutation.

Write \(P\) for the parent matrix (\(P_{p(j),j}=1\) for nonroot \(j\), no entry in the root column), \(B_{\tau(j),j}=1\) for the companion assignment matrix, and \(D_\epsilon=\operatorname{diag}(\epsilon_j)\) for the actual cylinder orientation signs in the integral cap theorem. Form the actual directed **multigraph** on these \(k\) vertices with one parent edge \(j\to p(j)\) of weight \(-1\) for each nonroot vertex, and one companion edge \(j\to\tau(j)\) of weight \(\epsilon_j\) for every vertex. The parent and companion edge occurrences remain distinct even when their endpoints agree; companion loops at a vertex are included.

Then the exact signed determinant condition of the actual cap is equivalent to
\[
 \left|\det(I-P+B D_\epsilon)\right|=1 .
\tag{1}
\]
The determinant in (1) is the sum over all vertex-disjoint directed cycle packings in this multigraph, including the empty packing with weight one. A true directed cycle \(C\) has weight
\[
               w(C)=-\!\!\prod_{\substack{j\in C\\\text{its chosen edge is companion}}}(-\epsilon_j).
\tag{2}
\]
In particular the number of such packings must be odd. No strongly connected component can contain exactly one directed cycle counted with actual typed edges, for its determinant factor would be zero or two. In particular the actual outer divider cannot have its companion in the root region if that root is the sole vertex of its outgoing orbit.

In the special **star region tree** (all nonroot regions are literal leaves immediately inside the outer region), we obtain a complete necessary placement roster. If the root has one actual singleton companion track, then \(\tau\) must be a single permutation cycle of all \(k\) vertices and \(k\) must be even. If the root has none, its actual forward companion orbit must visit all \(k\) vertices, and on first repetition the resulting unique companion cycle must have odd length. In that row exactly one leaf region has two actual companion tracks and all other leaves have one. These are necessary mod-two roster statements; each of these star placements allows some **formal** orientation signs with determinant of absolute value one, but the actual signs are the actual covering signs, not freely assigned. The exact signed formulas below restrict them further.

## 1. From the actual subtree matrix to the directed cycle packing

Order the actual rooted vertices with their parents earlier. The true subtree incidence matrix \(S\) has \(S_{iv}=1\) when \(v\) belongs to the rooted subtree at \(i\), including \(i\). It is \(I+P+P^2+\cdots\), since in the actual tree there is exactly one upward path of the required length from any vertex to a given ancestor, or none. The sum terminates and \(S^{-1}=I-P\), \(\det S=1\).

The actual chosen subcap of divider \(i\) consists exactly of the real regions in its subtree; the actual \(b_j\) is disjoint from all dividers, hence its complete membership is determined by the one indicated \(\tau(j)\). Thus the actual matrix of the integral theorem is \(M=SB\) with the row/column convention just given. Multiplication on the left by \(S^{-1}\) and then on the right by \(D_\epsilon\) gives
\[
           S^{-1}(M+D_\epsilon)D_\epsilon=B D_\epsilon+I-P .
\]
The two extra determinants have absolute value one. This proves (1) from the exact original integral condition.

For the determinant expansion take column \(j\) to be the source of an edge, row its target. Each column of \(I-P+B D_\epsilon\) is the sum of its identity vector and the vectors from its actual parent and actual companion edge occurrences. Expand multilinearly with these occurrences kept distinct. A nonzero term selects either its identity contribution or one typed edge from each vertex, with the resulting targets a permutation of all vertices. The identity choices mark exactly the vertices omitted from a directed cycle packing; the remaining distinct-target choices must split into disjoint directed cycles, including length-one companion loops. Conversely every such cycle packing yields such a permutation term, choosing identity at every unused vertex. This proves the exact correspondence even when two typed edges have identical target, since their separate signed terms are retained until summing.

On a selected cycle of length \(d\) with \(c\) companion and \(d-c\) parent edges, the permutation sign is \((-1)^{d-1}\) and its selected weight product is \((-1)^{d-c}\prod\epsilon_j\), over the companion sources. Their product is \((-1)^{c-1}\prod\epsilon_j\), which is (2). Each cycle has a companion edge because the genuine parent edges alone are acyclic. Summing the products over disjoint cycles gives the stated determinant. Reducing modulo two gives the exact odd-packing requirement.

Order the strongly connected components of this typed graph in topological order of its condensation graph. The determinant factors over the resulting square diagonal blocks: the identity entries remain within their own components, and all other entries are the actual directed edges, hence the matrix is block triangular after the simultaneous row and column permutation. Directed cycles lie wholly in a strongly connected component. In a block with exactly one actual directed cycle (including the possibility of a singleton with one companion loop), its packing sum is precisely \(1+w(C)\), equal to zero or two. That cannot multiply to the required determinant of absolute value one. A singleton with no cycle instead has block determinant one. In particular if \(\tau(0)=0\), the root has no parent edge and no outgoing edge to another vertex. Its singleton block has the one loop and is impossible. This is a genuine signed-cycle obstruction more general than just excluding an isolated own-companion short leaf.

## 2. The genuine star cap and its actual placement possibilities

Assume the actual region tree is a star. Each nonroot leaf subcap has at least one actual preserved singleton track by the genuine no-empty-cap width-minimum veto. There are \(k\) tracks total in \(k\) regions. Thus the root has at most one. If it has one, every region has one and \(\tau\) is a genuine permutation. If the root has none, there are exactly two tracks in one leaf and one in every other leaf, so the indegrees of the companion graph are zero at the root, two at one leaf, and one at all other vertices.

In this actual star each parent edge from a nonroot vertex leads immediately to the root. It follows that the vertices reachable from the root in the parent-and-companion graph are exactly its forward companion orbit. Any companion-only directed cycle outside this orbit lies in a strongly connected component consisting just of that cycle: parent edges leave it for the root, which cannot reach back, and its companion edges stay on the cycle. No off-cycle vertex can be reached from that cycle except via the root's own orbit. The component thus has exactly one directed cycle, and §1 forbids it. Therefore every actual companion cycle must lie on the root's forward orbit.

If \(\tau\) is a permutation, its directed cycles exhaust its vertices, so the only surviving possibility is that the root's cycle visits all \(k\) vertices. If the root has indegree zero, its companion orbit begins with a true nonempty tail and ends on a cycle. The repeated vertex then has the two distinct incoming orbit edges (the last tail edge and the returning cycle edge), using up the unique actual indegree-two vertex. Every other orbit vertex uses its full indegree contribution from orbit edges. No off-orbit vertex can therefore have an edge into that orbit. A nonempty finite off-orbit set would contain another companion cycle, already forbidden. Thus in this case too the forward orbit visits all \(k\) vertices, with a genuine nonzero initial tail.

Write this exact orbit order as
\[
        v_0=0,\ v_1,\ldots,v_{k-1},\qquad
        \tau(v_j)=v_{j+1}\ (j<k-1),\quad \tau(v_{k-1})=v_l.
\]
The vertex \(v_l\) is the first repeated one, with \(l=0\) in the permutation row, \(1\le l\le k-1\) in the empty-root row. All vertices occur once in this list. Put
\[
             q_0=1,\qquad q_j=\prod_{h=0}^{j-1}(-\epsilon_{v_h})\quad(1\le j\le k).
\]
We use \(q_j\) only for these scalar sign products, not the number of pockets.

Every directed cycle containing the root is of the form following its unique companion direction to some \(v_j\), \(1\le j\le k-1\), then taking its actual parent edge back to the root, except for the companion-only cycle when \(l=0\). These parent-return cycles have weights \(-q_j\) and all contain the root. Their actual typed parallel edges are counted separately when the last companion edge also returns to the root. The only possible cycle not using a parent return is the actual companion-only cycle, with weight \(-q_k/q_l\). If \(l=0\), it contains the root and every packing is empty or contains exactly one of these \(k\) cycles. Hence
\[
              \det(I-P+B D_\epsilon)=1-\sum_{j=1}^{k}q_j .
\tag{3}
\]
If \(l>0\), the companion-only cycle avoids the root and uses the vertices \(v_l,\ldots,v_{k-1}\). It is disjoint precisely from the parent-return cycles with \(1\le j<l\). No two parent-return cycles can be packed together. Consequently the exact signed determinant is
\[
 \det(I-P+B D_\epsilon)=
       (1-q_k/q_l)\left(1-\sum_{j=1}^{l-1}q_j\right)
             -\sum_{j=l}^{k-1}q_j .
\tag{4}
\]
The empty sum is zero in the \(l=1\) row. These are genuine arithmetic formulas for the indicated actual incidence matrix; they do not claim the underlying local chart occurs.

In (3), reduction modulo two gives \(1-k\), so the actual required parity forces \(k\) even. In (4) the first factor is even and the second sum has \(k-l\) terms, so the actual required parity forces \(k-l\) odd. Conversely in each parity-admissible row there exists some formal list of signs making the displayed determinant unit: in (3) choose half of the independent sign products \(q_1,\ldots,q_k\) positive, giving sum zero; in (4) choose \(q_k=q_l\) and choose the odd number of products \(q_l,\ldots,q_{k-1}\) to sum to \(1\) or \(-1\). These choices correspond to some lists of signs because \(\epsilon_{v_h}=-q_{h+1}/q_h\). There is no inference that any of those formal signs equal the supplied geometric signs. The actual chart must satisfy the absolute-unit requirement in (3) or (4) with its actual circle-attachment orientations.

For example, at \(k=2\) the inner divider must contain the outer divider's companion. If the second companion is in the root (the swap row), the original matrix is \(\left(\begin{smallmatrix}1+\epsilon_0&1\\1&\epsilon_1\end{smallmatrix}\right)\), so the sign row \((+1,-1)\) is forbidden. If both companions are in the inner leaf, the original matrix is \(\left(\begin{smallmatrix}1+\epsilon_0&1\\1&1+\epsilon_1\end{smallmatrix}\right)\), so the sign row \((+1,+1)\) is forbidden. At \(k=3\) the root-one permutation row is impossible; the empty-root orbit must have tail length two and companion-cycle length one. These consequences preserve actual location labels and do not recognize the original source.

## 3. Exact finite arithmetic replay (not a topological census)

The accompanying independent integer replay directly builds the original \(M+D_\epsilon\) and transformed \(I-P+B D_\epsilon\), computes each integer determinant by fraction-free elimination, independently enumerates typed directed cycles and vertex-disjoint packings, and checks their determinant and parity equality. For all rooted increasing-parent arrays on \(k\le4\), every assignment map and every sign list, the exact checks give totals \(2,16,432,24576\). This is just a mathematical finite verification of the arithmetic formula, not an enumeration of realizable charts. It then independently checks every star assignment with every leaf nonempty and root at most one, with all sign lists, through \(k=6\). The exact star placement counts are \(1,3,12,60,360,2520\); every placement whose root orbit misses a vertex has even determinant for every sign list; all full-orbit formulas (3)–(4) and their parity tests agree with direct integer determinants. The numbers of star assignments permitting some formal unit sign list are \(0,2,2,18,48,480\), with the identical mod-two admissible counts, and the respective total unit-sign row counts are \(0,6,12,186,984,17760\). This does not check geometric orientation realizability.

Untouched replay source `poincare-r03-actual-nested-cap-tree-signed-determinant-cycle-packing-and-star-orbit-replay.js` (19:28:19.981533Z), exact two-line output `poincare-r03-actual-nested-cap-tree-signed-determinant-cycle-packing-and-star-orbit-replay-output.jsonl` (19:28:21.924164Z). It runs with a single supplied `console.log` collector. The proof of the formulas above is independent of this enumeration.

**Exact dependencies.** Actual cap/region location marks and actual signed primitive lattice: `poincare-r03-an-actual-isolated-clean-preserved-cap-with-no-closed-pairs-has-a-nonsingular-mod-two-subtree-and-companion-matrix.md` (19:16:13.624938Z), `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-an-integral-unimodular-signed-subtree-companion-matrix.md` (19:18:51.890020Z); actual positive-cap veto at the literal fixed-presentation minimum: `poincare-r03-an-actual-spanning-disk-width-minimum-has-pairwise-distinct-marked-peripheral-double-cosets-for-every-cuff-and-no-empty-cap-of-an-embedded-preserved-interval.md` (18:00:59.127816Z).
