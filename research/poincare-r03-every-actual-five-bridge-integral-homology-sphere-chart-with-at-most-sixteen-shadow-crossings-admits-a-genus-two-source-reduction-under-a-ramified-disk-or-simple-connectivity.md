# Every actual five-bridge integral-homology-sphere chart with at most sixteen shadow crossings admits a genus-two source reduction in the disk-bounding or simply-connected case

**R669 — complete unrestricted actual six-extra-crossing Gauss necessity; both slit-graph cases and genuinely capped component recognition.** Retain an actual connected, oriented, tame simple threefold branched covering \(p:Q\to S^3\) of the known lower sphere along a literal knot \(K\), with \(H_1(Q;\mathbb Z)=0\). Supply an actual five-bridge sphere for \(K\), actual jointly trivial five-string banks with their actual disjoint boundary shadow arc systems, and \(c\le16\) genuine transverse opposite-shadow interior crossings. The bridge endpoint marks are not counted as ordinary crossings. No bridgeless condition on either actual slit graph is imposed.

If the actual upper ramified knot \(R\) bounds an embedded disk, or independently if \(\pi_1(Q)=1\), the actual same \(Q\) admits a Heegaard splitting of genus at most two. In the simply-connected case, with no ramified-disk assumption, this recognizes the actual source as the known \(S^3\), by the independent classical genus-two recognition [R259 exact source](https://github.com/Euricotalavan/atg-geometric-analysis/blob/de8b40a17dc1fadf9fd526b5fc4277f9de13c31f/research/R259-hyperelliptic-splitting-closure-by-traceless-instanton-and-bridge-disks.md), not by the Poincaré theorem.

More precisely, in the actual equality case \(c=16\), either a genuine direct upper meridian disk pair stabilizes the supplied upper splitting, or a genuine empty endpoint-bigon improvement in the same projection reaches \(c\le15\), or the actual Gauss interlacement graph is disconnected and every genuine component has at most four cyclic over-runs. In this last case, under either of the respective hypotheses above, the **same supplied branched projection** is equivalent to its unique transitive actual capped lower component. It supplies a true bridge diagram with at most four bridges, hence a genuine genus-at-most-two splitting of the same source. We do **not** claim that the original supplied genus-three splitting visibly stabilizes in the connected-sum branch. Without either the ramified-disk or simply-connected hypothesis, the exact last diagrammatic alternative still holds, but we do not infer that every monocolor capped factor is trivial from homology alone.

Consequently an actual lexicographically bridge-number then shadow-crossing-minimal chart of any fixed actual simple threefold presentation of a hypothetical nonknown simply-connected source, **if** its bridge number is five, has \(c\ge17\). In particular, this is not existence of a bounded-bridge chart for an arbitrary source.

## 1. Actual marked domain, no omitted colors, no signed matrix inference

For \(c\le15\) use the exact dual-reviewed unrestricted result @04:29:38.749730Z and its independent simply-connected/no-disk derivative @04:38:02.136383Z. Thus restrict to \(c=16\) and assume no directly visible actual opposing ramified disk meridians intersect transversely exactly once upstairs.

Apply the exact direct-only actual meridian pairing theorem @02:49:26.003582Z, especially §§2–3. The five plus/minus true disk families span opposite genus-three actual Lagrangians. Their actual mod-two ramified boundary pairing matrix \(M\) has rank three, and its actual row/column support graph has no degree-one vertex by the genuine three-slit-bank cut relations. The actual endpoint pairing cycle has ten vertices and ten edges (its vertices are the ten alternating lower shadows). Since each adjacent pair gives one genuine ramified intersection at its actual common branch mark, an adjacent pair with no ordinary crossing would already give the excluded stabilizing disk pair. Thus all ten adjacent shadow pairs have at least one ordinary crossing. There is at least one nonadjacent odd entry of \(M\) (write their number \(u\ge1\)). A nonadjacent odd entry requires at least two actual ordinary crossings on that very support: if only one lower crossing occurred, its actual two ramified two-sheet subsets would differ upstairs in exactly one common sheet, giving exactly one genuine upper intersection. Same-sheet subsets give two intersections and cannot alone produce that odd count. This uses actual ordinary and branch local charts, not an unconstrained assignment of abstract color bits.

Choose ten designated actual crossings \(x_j\), one for each adjacent pair \(a_{j-1},a_j\), minimizing the number of actual ordinary visits inside the genuine short cyclic parameter interval \(I_j\) about the actual common endpoint \(e_j\). As usual \(a_j\) runs from \(e_j\) to \(e_{j+1}\), indices modulo ten. The remaining six ordinary crossings fall into one of two complete necessary marked domains.

**Domain U1, \(u=1\).** The direct-only theorem §3 proves that the full actual support graph of \(M\) consists of exactly one even cycle of length eight, a long path of seven edges from the actual endpoint cycle closed by the unique extra support, and two isolated shadow vertices (the actual one zero row and one zero column). In particular the two complementary inactive vertices lie on the other endpoint-cycle path of length three between the active path ends. The unique offcycle support therefore joins two actual opposite-bank shadows at cyclic distance three in the original endpoint cycle. Choose the starting point and direction of listing the actual cycle so these shadows are \(a_0,a_3\); this uses only rotation/reversal of its true cyclic indexing and if necessary renames the two bank symbols. It neither moves a shadow nor changes the genuine circular component over-run counts. The six actual extra crossings include two on the fixed support \((a_0,a_3)\), and four on arbitrary opposite-bank supports. The latter can themselves be on the same support, on adjacent pairs, or on any other nonadjacent pair. We do not impose any extra \(u=1\) color consistency; forgetting that information only enlarges the necessary domain.

**Domain U2, \(u\ge2\).** Select any two distinct actual nonadjacent odd supports of \(M\). Each requires two distinct actual ordinary crossings. These four are necessarily extra labels, since all ten designated labels are supported on adjacent pairs. The remaining two extra labels have arbitrary supports. In particular we need no count of the other odd entries and no signed integer constraints. For genuine computational economy only, index the cycle so that the ten reversal-bit word defined below is numerically smallest as a cyclic bit integer. Every actual such marked chart has such a cyclic origin; odd rotation may exchange the two bank names, and the sorted component over-run register is unchanged by that exchange. The two opposite-bank supports still range over all 25 pairs including every possible nonadjacent pair. No rotation equivalence is taken of extra crossing positions at a fixed selected origin, and no orientation or actual upper marking claim is made from this choice of index.

These domains jointly cover every actual no-direct-stabilization chart; in particular U1 includes the possible two graph bridges, and U2 does not need either slit graph to be bridgeless. No actual signed intersection theorem, no computational reconstruction of colors, and no planar rotation sufficiency is used.

## 2. Exact necessary Gram and genuine empty endpoint-bigon test

For both domains the designated interlacement matrix \(D\) is the subgraph of the cyclic ten-edge graph with edge \((j,j+1)\) when \(g_j=1\): on \(a_j\) the two actual designated visits occur in reversed order \(x_{j+1},x_j\). Otherwise they occur \(x_j,x_{j+1}\). This is exact because designated nonconsecutive short intervals have no overlapping shadow visits. The three possible actual slots of an extra visit on this specified \(a_j\) are before both, between, after both. Its membership bit mask in the ten actual short intervals, in that order, is
\[
             2^j,\quad g_j(2^j+2^{j+1}),\quad 2^{j+1}
\]
with cyclic bit index. Indeed \(I_j\) includes the part of \(a_j\) before \(x_j\), and \(I_{j+1}\) the part after \(x_{j+1}\). If the two visits at an extra crossing lay in the same \(I_j\), they would lie on its actual two adjacent shadows. Their own short interval through \(e_j\) would be strictly contained in the selected \(I_j\), with strictly fewer actual visits, contrary to the genuine minimal designated crossing selection. The two actual visit masks therefore have disjoint support. Their XOR \(m\in\mathbb F_2^{10}\) is the designated-neighbor column of the extra crossing: the two ordinary Gauss chords interlace exactly when one of its visits lies inside the indicated designated parameter interval. Enumerate all disjoint slot choices for each support, deduplicating only equal masks for that same named support at the mask stage.

Genuine closed plane immersed curves have even degree for every interlacement chord and even common-neighbor count for every two distinct noninterlacing chords. These are the exact spherical mod-two intersection necessities from the unrestricted \(c\le14\) theorem @04:10:27.878372Z and its preceding actual Gauss proof: smooth the two complementary real parameter arcs at the indicated chord and use parity of their actual spherical intersections; for a noninterlacing pair use their disjoint real cyclic intervals, smoothing separately, so their interlacing common visits count modulo two their transverse intersection points. In particular the top-left ten by ten block of the full ordinary chord graph square has zero entries on the diagonal and at every nonedge of \(D\). Therefore the six extra actual column masks obey
\[
  \left.\sum_{r=1}^6 m_rm_r^{\mathsf T}\right|_{\mathcal K}
           =D^2|_{\mathcal K},
       \qquad \mathcal K=\{(i,i)\}\cup\{(i,j):i\ne j,\ D_{ij}=0\}.
       \tag{1}
\]
Let \(C=\{i:D\text{ has isolated vertex }i\}\). If at any such actual vertex there are no extra neighbors, there are no crossing visits strictly inside actual \(I_i\): no designated chord enters (two designated visits there are impossible by their adjacent support), and the actual minimal designated choice forbids two visits of any extra label there. Thus its two actual short shadow arcs starting at the true common mark and ending at \(x_i\) bound a genuine empty endpoint bigon. At the crossing choose the local sector between the two respective rays of these short arcs, avoiding the two other rays. The simple shadow Jordan loop has such disk side disjoint from any other shadow image: no part can cross its boundary without a new actual visit, and the entire shadow graph is connected; the other rays leave toward its other side. The true marked endpoint-relative shadow-strip/ball-collar improvement, in the same covering, removes that ordinary crossing. This is the actual geometric empty-bigon theorem from @04:10:27.878372Z, not merely removal of a letter from a word. The result now has \(c=15\), so apply the genuine prerequisite @04:29:38.749730Z (and @04:38:02.136383Z for the simply-connected/no-disk version). If there is no such empty improvement, actual even-degree parity for each isolated \(D\)-vertex gives the ordinary integer count
\[
                        \sum_{r=1}^6(m_r)_i\ge2\quad(i\in C). \tag{2}
\]
All six distinct extra labels are counted. No condition about any candidate's interlacement component count is imposed here.

## 3. Two full independent implementations and every actual word

**U1.** For each of the 1024 masks \(g\), on the fixed mandatory support \(a_0,a_3\) (index 1 in the even-first/odd-second lex list) choose a nondescending pair of possible masks. The other four labels are a nondescending sequence of named \((\text{support},m)\) options, with repeat allowed. Sort the two pairs separately and split the sorted four into first two and last two. For each fixed mandatory pair, enumerate all possible two-option-pair signature groups and find the exact matching group for the residual XOR. Retain every actual first and second pair whose two index ranges are ordered, so every nondescending quadruple is retained, including equal indices. This enumerates all solutions of (1) in that domain exactly.

The independent V8 checker uses an upper-triangular 55-bit signature for each \(mm^{\mathsf T}|_\mathcal K\), split into an unsigned 32-bit low part and 23-bit high part. Its top two bits select one of four maps, and its remaining 21 high bits plus 32 low bits form an exact integer key \(2^{32}h+l\) with \(0\le h<2^{21},0\le l<2^{32}\); all such integers lie in the exact 53-bit Number range. Thus no XOR key collisions arise from rounding or truncation. It enforces (2) by computing which isolated coordinates require two further masks or one further mask after the first four. The native Python checker instead uses an arbitrary-precision full symmetric row-major 100-bit signature, constructs each membership slot from explicit ordering of its two actual designated visits, uses independent combinations with replacement for the pair index sequences, and tests the ordinary integer contribution of each of the six masks at every isolated coordinate. The exact matching mask roster is compared, not just aggregate counts.

**U2.** For each cyclic-minimum \(g\) of the ten-bit word (108 possibilities), independently choose two different unordered mandatory nonadjacent supports from the fifteen possibilities, and a nondescending pair of possible masks on each of them. The remaining two labels are sorted arbitrary named \((\text{support},m)\) options. Index these last pairs by all possible residual XOR signatures. For each of the two mandatory pairs retrieve every matching remaining sorted pair and impose (2). All actual choices are retained; the same actual chart may have multiple gauges due to its two chosen mandatory supports, and may have repeated options, so no disjointness of gauges is inferred. The V8 implementation packs upper triangular signatures into BigInt; the independent Python implementation uses full symmetric row-major integers and aggregates the two mandatory support-pair signature blocks independently. The ordinary integer contribution to isolated coordinates is checked directly in Python. U2 has no additional color, connectedness, or bridge-graph filter.

**Whole-word expansion in both domains.** For each retained actual named support/mask record, independently choose each extra label's actual visit slot on the two indicated actual shadows in **every** way compatible with its two disjoint membership masks and the prescribed XOR. On every shadow and in every slot permute all distinct extra labels in that slot arbitrarily. Include its actual two designated visits in the specified \(g_j\)-order. This enumerates the full ordinal sequence of visits along all ten genuine shadows. Distinct equal-mask slots are not discarded. The V8 checker uses recursive actual slot placement followed by permutations in each occupied slot. The U1 Python implementation takes full Cartesian products of its independently generated compatible slot pairs and local permutations. U2 Python instead generates every full local order of the two designated visits and all incident extra labels on each shadow, retaining the indicated true designated ordering, with direct incremental two-visit mask equations across the actual shadows. These algorithms are independent word enumerations.

For every resulting word compute its full 16-vertex interlacement graph directly from the actual alternating positions of its double-occurrence labels. Retain precisely those meeting even degree for every ordinary chord, and even common-neighbor count for every noninterlacing pair, also checking all interactions involving the six extra labels. No connectedness assumption is made on the full graph. Normalize only by replacing the crossing labels in order of first occurrence, and retain the exact ordered vector of all ten actual shadow lengths. Deduplicate only identical ten-length and identical complete normalized word records at the fixed index. This preserves every real visit's genuine bank symbol and the actual circular order. The preceding two domains are overinclusive finite necessary tests; they do not claim planarity or realizability of any abstract word.

## 4. Exact complete counts and the actual over-run register

The exact independent replays give the following table (the checks and hits count their indicated support-mask gauges, so there is no assertion of equal record multiplicities between U1 and U2):
\[
\begin{array}{l|r|r}
 &\mathrm{U1}&\mathrm{U2}\\ \hline
\text{reversal masks}&1024&108\\
\text{mandatory pair choices tested}&46080&22963500\\
\text{sorted named mask tuples satisfying (1)}&49082737&19573096\\
\text{also satisfying (2)}&20136&967\\
\text{complete labeled slot/order words}&470900&6492\\
\text{all degrees even}&127382&1830\\
\text{also every nonedge common-neighbor parity even}&49690&973\\
\text{distinct ten-length/normalized-word records}&6326&368 .
\end{array}
\]
For every normalized candidate compute the full actual component profile: for each connected component \(B\) of its ordinary interlacement graph, keep the subsequence of the actual two-bank bit word comprising just visits of labels in \(B\). The bit at a given position is the parity of the index of the actual shadow containing it, read from the ten ordered lengths. Its number of cyclic bit changes divided by two is \(b_B\), the actual cyclic over-run count if the diagram is genuinely realized. It is preserved by reversing the cyclic orientation or complementing the bank bits. The components are computed directly from each word's full graph, not from chosen support masks or actual coloring. This is the actual numerical register needed in @04:01:25.266867Z, after the genuine diagrammatic decomposition @03:59:30.949558Z. The sorted joint profiles are as follows. In each pair the first coordinate is the number of crossing labels of that component and the second is \(b_B\).

**U1: 29 profiles.**
- (1,1), (1,1), (3,1), (3,1), (4,2), (4,2): 152
- (1,1), (1,1), (4,2), (4,2), (6,2): 12
- (1,1), (3,1), (3,1), (4,2), (5,2): 72
- (1,1), (3,1), (4,1), (4,2), (4,2): 224
- (1,1), (3,1), (4,2), (4,2), (4,2): 452
- (1,1), (3,1), (4,2), (8,3): 8
- (1,1), (4,2), (4,2), (7,2): 160
- (1,1), (4,2), (4,2), (7,3): 72
- (1,1), (4,2), (5,2), (6,2): 6
- (3,1), (3,1), (3,1), (3,1), (4,1): 320
- (3,1), (3,1), (3,1), (3,1), (4,2): 464
- (3,1), (3,1), (3,1), (7,2): 448
- (3,1), (3,1), (4,1), (6,2): 48
- (3,1), (3,1), (4,2), (6,2): 964
- (3,1), (3,1), (10,3): 256
- (3,1), (4,1), (4,2), (5,2): 96
- (3,1), (4,2), (4,2), (5,1): 272
- (3,1), (4,2), (4,2), (5,2): 300
- (3,1), (4,2), (9,3): 824
- (3,1), (6,2), (7,2): 64
- (4,1), (4,1), (4,2), (4,2): 48
- (4,1), (4,2), (4,2), (4,2): 124
- (4,2), (4,2), (4,2), (4,2): 170
- (4,2), (4,2), (8,2): 432
- (4,2), (4,2), (8,3): 100
- (4,2), (5,2), (7,2): 96
- (4,2), (6,2), (6,2): 30
- (4,2), (12,4): 80
- (6,2), (10,3): 32

**U2: 9 profiles.**
- (1,1), (1,1), (3,1), (3,1), (4,2), (4,2): 12
- (1,1), (1,1), (4,2), (4,2), (6,2): 1
- (1,1), (3,1), (4,1), (4,2), (4,2): 32
- (1,1), (3,1), (4,2), (4,2), (4,2): 108
- (1,1), (4,2), (4,2), (7,2): 32
- (1,1), (4,2), (4,2), (7,3): 32
- (4,2), (4,2), (4,2), (4,2): 95
- (4,2), (4,2), (8,2): 20
- (4,2), (4,2), (8,3): 36

All 38 profile types have at least two graph components, so there is **no connected abstract necessary residual word in either complete domain**. Every actual component over-run is at most four in U1 and at most three in U2. The value four occurs only in the U1 profile \(((4,2),(12,4))\), with 80 normalized records; these records are not claimed realized. No signed upper-meridian calculation, no Gauss realizability criterion stronger than (1)–(2) and the full parity tests, and no lower or upper color realization test is needed for this conclusion.

## 5. Complete reproducibility with lossless raw archives

All frozen files are under the working note directory. For U1 use stem `poincare-r03-actual-five-bridge-six-extra-crossing-single-odd-pair-fixed-distance-three-unrestricted-gauss-component-register`:
- `-replay.js`, @04:52:17.862486Z, 6620 bytes, complete literal V8, fresh run completed 195.586 seconds.
- `-independent.py`, @04:52:20.296139Z, 5611 bytes, complete independent native Python; its full stdout, excluding separate stderr progress, matches the V8 output exactly.

The exact four-line common stdout has **709767 bytes**, including its final LF. The line lengths excluding LF are 180, 442992, 265692, 899. Line 1 contains the two stage count objects in JSON. Line 2 is the complete sorted mask roster, 20136 rows of 22 characters; decode each two-character integer in ordinary base 32 with digit alphabet `0123456789abcdefghijklmnopqrstuv` (leading zeros retained). The eleven fields of a row are \((g,a,b,s,u,t,v,h,w,z,x)\), where \(a,b\) are the mandatory fixed support's masks, and the four ordered arbitrary named options are \((s,u),(t,v),(h,w),(z,x)\), with support indices in even-first/odd-second lex order. Line 3 is the complete sorted ten-length and normalized word roster, 6326 rows of 42 lowercase hexadecimal digits: the first ten digits are the ten ordered lengths and the next 32 the first-occurrence crossing labels. All values are less than 16: each length is at most eight and each crossing label at most fifteen. This packing is fixed-width and injective, not an aggregate hash. Line 4 is the exact sorted joint profile JSON. The two full independent programs generated this same exact byte string. Concatenate the following 17 exact parts in order, adding **no separator**:
- `-packed-part-01.txt`, @04:57:31.359120Z, 42000 bytes.
- `-packed-part-02.txt`, @04:57:31.333248Z, 42000 bytes.
- `-packed-part-03.txt`, @04:57:31.257071Z, 42000 bytes.
- `-packed-part-04.txt`, @04:57:31.256313Z, 42000 bytes.
- `-packed-part-05.txt`, @04:57:33.648213Z, 42000 bytes.
- `-packed-part-06.txt`, @04:57:33.667230Z, 42000 bytes.
- `-packed-part-07.txt`, @04:57:33.752732Z, 42000 bytes.
- `-packed-part-08.txt`, @04:57:33.590569Z, 42000 bytes.
- `-packed-part-09.txt`, @04:57:36.391088Z, 42000 bytes.
- `-packed-part-10.txt`, @04:57:36.342235Z, 42000 bytes.
- `-packed-part-11.txt`, @04:57:36.450149Z, 42000 bytes.
- `-packed-part-12.txt`, @04:57:36.344027Z, 42000 bytes.
- `-packed-part-13.txt`, @04:57:38.674750Z, 42000 bytes.
- `-packed-part-14.txt`, @04:57:38.784397Z, 42000 bytes.
- `-packed-part-15.txt`, @04:57:38.650753Z, 42000 bytes.
- `-packed-part-16.txt`, @04:57:38.785585Z, 42000 bytes.
- `-packed-part-17.txt`, @04:57:41.096422Z, 37767 bytes.

For U2 use stem `poincare-r03-actual-five-bridge-six-extra-crossing-at-least-two-odd-pairs-unrestricted-gauss-component-register`:
- `-replay.js`, @04:58:01.263263Z, 5472 bytes.
- `-independent.py`, @04:58:03.333017Z, 5383 bytes.
- `-output.json`, @04:58:05.311977Z, 38002 bytes.
The V8 full replay completed in 16.794 seconds, native independent whole run exited 0; the full common JSON line including final LF is **38002 bytes**, containing counts, all 368 distinct complete normalized words, and their full joint profiles. This is not an output only of component counts. Both raw source files and the exact complete output were frozen. The concatenated 17 U1 archive parts and the U2 output were read back verbatim and matched to their exact complete native and V8 output strings. The actual two independent runs share only the explicit mathematical domain, not a list of input candidate words.

The V8 sources run by `new Function("console",src)` with a collecting logger (restore final LF). The native sources run by ordinary Python 3, no input files, redirect separate stderr for U1. Each includes its own complete necessary word generation and component reporting; no external datasets or third-party realizability library are employed. The earlier signed/rotation c16 scout is not a hypothesis or an inference of this theorem.

## 6. Genuine same-projection source reduction

The actual disconnected interlacement graph produces genuine two-point lower separating spheres and its actual connected-sum capped decomposition by @03:59:30.949558Z. That actual planar-neighborhood proof peels a contiguous component by a genuine regular-neighborhood disk whose boundary crosses the actual lower knot precisely twice; it uses the actual three-dimensional collar and simple taut span across the cap, not an abstract surgery on letters. Iteration over the actual remaining capped diagram gives all genuine capped components. In the actual upper covering the two-point lower cuts have two actual upper sphere boundaries, one degree one and one simply branched degree two, and actual closed cap pieces are the actual components of the inherited marked covers. The genuine sphere-incidence graph gives the corresponding connected-sum/free-group registers. Since \(H_1(Q;\mathbb Z)=0\), there is exactly one actual transitive capped component in this decomposition.

If actual \(R\) bounds a disk, the exact two-contact sphere theorem @03:50:32.885692Z implies the monocolor lower side is an actual trivial arc ball at every cut of the retained transitive side; the actual fixed-projection equivalence @04:04:36.822937Z then preserves the given simple cover across the true degree-one and degree-two cap balls. If instead \(\pi_1(Q)=1\), with no disk supplied, use the independently reviewed @04:38:02.136383Z, which proves all intransitive actual capped factors are trivial by the genuine free-product injection and primary Kronheimer–Mrowka traceless meridian representation theorem (Corollary 7.17, [author primary arXiv:0807.4891, p.63](https://arxiv.org/pdf/0807.4891#page=63)), together with the actual two-point bridge disk and cap extension. There is no inference from an integral homology sphere alone to an unknot or a known sphere. In either version we retain only the transitive actual capped side at every step, and its given upper source remains the same \(Q\), not a different new IHS.

The genuine cap diagram of its retained component \(B\) has at most \(b_B\le4\) actual cyclic over-runs, by §4. The exact actual bridge genus theorem @04:01:25.266867Z constructs its true lower bridge splitting by the actual height adjustment and the genuine jointly trivial banks on the two sides. The punctured bridge sphere surjects onto each actual tangle complement, so transitivity of the inherited cover implies both actual inverse banks are connected. The actual degree-three simply branched disk inverse has \(\chi=3-b_B\) and nonempty boundary; its interval product has the genuine handlebody genus \(b_B-2\). Thus the same \(Q\) admits a new true genus at most two (at most one in U2). When the source is simply connected, genus at most two recognizes the known sphere by the independent alternative R259, without a general simply-connected 3-manifold recognition theorem. In the IHS+disk U2 branch the genus-one/zero conclusion already recognizes the known sphere by elementary genus-one recognition. The U1 genus-two homology-sphere case alone does not force a known source.

Finally if the genuine fixed-projection lexicographic minimum has bridge number five, the new actual lower transitive component has at most four bridges after a same-projection equivalence, contradicting its defining first minimum. Direct stabilization in the supplied upper genus-three splitting recognizes a simply-connected source already; genuine endpoint-bigon reduction also contradicts the second minimum if it retains five lower bridges, or descends by the previous actual recognition. This yields the conditional \(c\ge17\) for such a nonknown simply-connected source. Neither the occurrence of the five-bridge hypothesis nor lower bounds on all source presentations are asserted. \(\square\)
