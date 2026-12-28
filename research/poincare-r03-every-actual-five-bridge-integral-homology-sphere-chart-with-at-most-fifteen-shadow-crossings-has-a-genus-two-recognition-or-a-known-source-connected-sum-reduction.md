# Every actual five-bridge integral-homology-sphere chart of at most fifteen shadow crossings has a genus-two recognition or, with disk-bounding ramification, a known-source connected-sum reduction

**R668 — complete unrestricted-marking five-extra-crossing necessary domain, and an actual small-component source reduction.** Retain a genuine connected oriented simple threefold branched covering \(p:Q\to S^3\) over its literal lower knot \(K\), with \(Q\) an integral homology sphere. Supply a genuine lower five-bridge sphere, two actual jointly trivial five-string banks and their actual ordinary transverse opposite-shadow diagram with \(c\le15\) ordinary crossings and ten real branch endpoint marks. Neither bank's actual slit graph is required to be bridgeless. No assumption that the abstract enumerated records are all planar or realizable is made.

Suppose also that the actual ramified knot \(R\subset Q\) bounds an embedded disk (in the version without this hypothesis, retain only the diagrammatic alternative below). Then \(Q\) admits a genuine Heegaard splitting of genus at most two. More precisely, one of the following applies:
1. after actual empty endpoint-bigon shadow improvements in the same projection, a true opposing upper meridian disk pair intersects exactly once, reducing the genuine genus-three splitting to genus two; or
2. in the equality case \(c=15\) there is an actual nontrivial lower connected-sum decomposition by interlacement components, and the **same** simple-threefold projection is equivalent as a branched covering to its unique transitive capped component, with actual lower bridge number at most three. All its other capped components are actual trivial branch factors. The same \(Q\) then has genus at most one, and since \(H_1(Q;\mathbb Z)=0\), it is the known \(S^3\).

In the second alternative we do **not** assert that the supplied original genus-three splitting itself visibly stabilizes; the conclusion is actual same-source projection equivalence and a new genuine smaller splitting. With the additional assumption \(\pi_1(Q)=1\), either alternative recognizes the same source as the known sphere, using the independent classical genus-two recognition [R259](https://github.com/Euricotalavan/atg-geometric-analysis/blob/de8b40a17dc1fadf9fd526b5fc4277f9de13c31f/research/R259-hyperelliptic-splitting-closure-by-traceless-instanton-and-bridge-disks.md) in the first alternative. No Poincaré theorem is used and no arbitrary source is forced to have a five-bridge, small-crossing presentation.

Without the actual disk-bounding hypothesis, the pure diagrammatic conclusion at \(c=15\) is still valid: either the direct disk-pair or true empty-bigon alternative reduces to the \(c\le14\) theorem, or the actual interlacement graph is disconnected and every actual interlacement component has at most three cyclic over-runs. We do not infer from this alone that every monocolor capped component is a genuine trivial branch factor.

## 1. Actual mandatory roster and an exact independent necessity

For \(c\le14\) use the full unrestricted-marking theorem @04:10:27.878372Z (and its sharper strict Gauss predecessor @03:02:02.601538Z). Thus restrict to \(c=15\) and suppose no directly visible one-intersection actual upper disk pair. The direct-only actual meridian-pairing theorem @02:49:26.003582Z implies that all ten adjacent opposite-shadow pairs have at least one ordinary crossing, and at least one actual nonadjacent opposite pair has odd mod-two upper intersection count. The latter pair must have at least two ordinary crossings downstairs: none gives zero, and one with odd count has exactly one upper intersection. This uses the actual upper ramified disk lift and its genuine local ordinary-square and branch-endpoint charts, not an arbitrary assignment of an upper parity bit.

Write the ten true cyclic branch endpoint positions as \(e_j\), with genuine alternating bank shadows \(a_j:e_j\to e_{j+1}\), indices mod ten. Choose a designated crossing \(x_j\) for each adjacent pair \(a_{j-1},a_j\) minimizing the number of actual ordinary crossing visits strictly within its genuine short parameter interval \(I_j\) through \(e_j\). As in @04:10:27.878372Z, the designated interlacement matrix \(D\) is a subgraph of the cyclic ten-edge graph: its edge \((j,j+1)\) has the actual reversal bit \(g_j\) recording whether the two designated visits on \(a_j\) occur in the reverse order. Nonconsecutive designated chords cannot interlace. All \(2^{10}\) masks \(g\) are used, without dihedral quotient.

The five actual remaining crossings consist of two supported on the same nonadjacent opposite-shadow pair, and three on arbitrary opposite-shadow pairs. This is a necessary overinclusive roster, not an assumption that exactly one support repeats. In particular the arbitrary three may repeat any support, including the mandatory repeated pair or adjacent pairs. Each actual visit of an extra crossing has one of three slots on its supporting shadow before, between or after its designated visits. Its \(I\)-membership mask on \(a_j\), in that order, is
\[
 2^j,\quad \begin{cases}0&g_j=0,\\2^j+2^{j+1}&g_j=1,\end{cases}
 \quad 2^{j+1},
\]
with cyclic bit index. By the true designated-minimum choice, two visits of the same extra crossing cannot both be inside any \(I_j\): if they were, its own adjacent-pair short interval through the same branch mark is strictly contained in \(I_j\), with strictly fewer actual visits. Thus its two slot masks have disjoint support. Its designated-neighbor column \(m\in\mathbb F_2^{10}\) is their XOR; an ordinary chord interlaces a designated chord exactly when one of its visits is in the designated short interval. The full option list for each of the 25 supports includes all such disjoint slot choices, deduplicating just identical masks for that same true support.

Genuine spherical mod-two intersection gives even interlacement degree for every chord and even common-neighbor count for each distinct noninterlacing pair, as proved by actual local smoothing and complementary cyclic arcs in @04:10:27.878372Z. On the designated block this implies
\[
 \Bigl.\sum_{r=1}^5 m_rm_r^{\mathsf T}\Bigr|_{\mathcal K}
    = D^2|_{\mathcal K},
 \qquad \mathcal K=\{(i,i)\}\cup\{(i,j):i\ne j,\ D_{ij}=0\}. \tag{1}
\]
Let \(C=\{i:D\text{ has isolated vertex }i\}\). If an actual designated isolated vertex has no extra neighbor, there is no actual ordinary crossing visit inside its \(I_i\): other designated chords cannot enter it and the designated minimum excludes two extra visits there. Its two literal short shadow arcs from their actual common branch mark to \(x_i\) bound a genuinely empty endpoint bigon. The sector at the original transverse crossing between these two actual rays contains neither of the two remaining rays; the associated simple Jordan disk has no further shadow image inside, since no graph part crosses its boundary, no other branch mark lies on it, and the full shadow image is connected. The actual shadow boundary-strip/ball-collar adjustment fixes the original knot and cover and reduces \(c\) by one, to the preceding unrestricted \(c\le14\) theorem. This is the exact genuine endpoint-relative bigon move from that theorem, not an arbitrary deletion of a Gauss chord. If this improvement is not available, actual even-degree parity forces
\[
          \sum_{r=1}^5(m_r)_i\ge2 \quad (i\in C). \tag{2}
\]
The inequality is ordinary integer count of distinct extra crossing labels.

## 2. Complete word expansion and actual component count

We enumerate (1)–(2) exactly. For each of the 1024 designated masks, choose the mandatory repeated nonadjacent support among the fifteen possibilities, and a nondescending pair of its possible designated-neighbor masks. Choose the three remaining extra labels as a nondescending triple of the finite named (support,mask) possibilities, including repeated equal choices. This loses no true rosters; renaming these genuinely indistinguishable labels sorts them before assigning actual slots. A single actual word might occur in different chosen mandatory pair gauges or sorting ties. Such repetition is harmless. The checker keeps the fully distinct marked choices at the next stage and deduplicates only the completely identical normalized final arc-length/word record.

The first independent implementation uses upper-triangular packed BigInt signatures \(S(m)=(mm^{\mathsf T})|_{\mathcal K}\), and a dictionary of all two-term XOR sums of named single options. For every mandatory support pair and first arbitrary option, retrieve the remaining two from the exact residual signature and impose their full nondescending order. Equation (2) is tested by separating isolated coordinates with zero or one hit among the first three masks. The second native implementation computes the full symmetric row-major \(D^2|_{\mathcal K}\), independently generates the three membership slots by explicit ordering of the designated visits, uses combinations-with-replacement, and checks the direct integer sum of all five mask bits at every isolated coordinate. Neither checker omits a reversal mask, uses a connectedness filter, or assumes a bank's slit graph marking.

For every retained named support/mask record, the actual word is then generated by placing each of the five distinct extra labels in **every** compatible pair of its three slots on the two named supporting shadows. Keep only those choices whose visit masks are disjoint and XOR to its required marked column. On each true shadow, independently use every permutation of the distinct extra neighbor labels assigned to each actual slot. The ten designated labels appear in their specified \(g\)-order. This gives the ordinal sequence of every actual crossing visit along each successive actual shadow, including all the true equal-mask possibilities omitted when listing only masks. Thus every real diagram satisfying (1)–(2) has a resulting word. No necessary constraints on a genuine chart have been relaxed into claimed realizability.

For every such word record both the actual ten shadow lengths (number of ordinary crossing visits) and the complete cyclic double-occurrence word, with the start at the marked \(e_0\). Recompute its full 15-vertex interlacement graph by actual alternating positions. Require even degree at **every** vertex and even common-neighbor count for **every** pair of distinct noninterlacing vertices, including the five extra ones. Finally rename the crossing labels in first-occurrence order exactly; deduplicate only identical ten lengths and identical renamed word. This preserves the actual lower parameter and bank bits, including the true relative positions of crossing visits on all ten shadows. No rotational or complement symmetry reduction occurs.

For such a normalized candidate the actual over-under bit at every visit is fixed by its true shadow parity. For each graph component \(B\), retain the subsequence of that cyclic bit word of just the visits of crossings in \(B\), and read its number of cyclic changes of bit, divided by two. In a genuinely realized diagram this is exactly the number \(b_B\) of maximal over-runs of the genuine capped component in the actual connected-sum peels of @03:59:30.949558Z. No inference of a plane rotation is required for this necessary calculation, and no hypothetical candidate is recognized as a true knot. The V8 checker recomputes adjacency of the normalized word and does a full component search, while the native checker derives the component profile from the complete unrenamed adjacency and actual shadow length bit assignments before deduplication. Both sort the component profile, preserving the true paired values \((|B|,b_B)\).

The full independent replay gives:
\[
\begin{array}{l|r}
\text{actual reversal masks}&1024\\
\text{mandatory repeated-support/mask pairs tested}&691200\\
\text{complete sorted named mask tuples meeting (1)}&28508000\\
\text{those also meeting (2)}&4480\\
\text{labeled complete slot and ordering words}&22340\\
\text{words with all ordinary degrees even}&10200\\
\text{words also meeting all ordinary pair necessities}&6720\\
\text{distinct ten-length/first-occurrence-word records}&2360 .
\end{array}
\]
The six exact joint component profiles (each entry is the number of crossing labels, then the number of cyclic over-runs of that component) are:
\[
\begin{array}{l|r}
(1,1),(3,1),(3,1),(4,2),(4,2)&400\\
(1,1),(4,2),(4,2),(6,2)&40\\
(3,1),(4,1),(4,2),(4,2)&320\\
(3,1),(4,2),(4,2),(4,2)&960\\
(4,2),(4,2),(7,2)&320\\
(4,2),(4,2),(7,3)&320 .
\end{array}
\]
In particular **every** full necessary candidate is disconnected and has every component \(b_B\le3\). All actual lower charts in the residual slit-marking-free branch therefore have these conclusions, regardless of actual signed intersections, actual over-arc colors or realizability of abstract rotations. The existence of these abstract tuples is emphatically not existence of actual residual charts. There is no remaining planar-rotation or integral matrix scan needed for the stated source reduction.

## 3. Exact complete reproducibility

All frozen files are under the working note directory with stem \`poincare-r03-actual-five-bridge-five-extra-crossing-unrestricted-gauss-component-register\`:

- \`-replay.js\`, @04:25:51.217141Z, 5970 bytes, complete literal V8.
- \`-independent.py\`, @04:25:53.277826Z, 5163 bytes, complete native Python.

Both exact whole runs completed successfully, using \`new Function("console",src)\` with a collecting logger for the first and ordinary \`python3\` for the second (no input files). Their complete four JSON-line outputs are byte-identical, **374744 bytes**, including all 4480 actual necessary sorted marked mask records, all 2360 distinct normalized word records, and the joint component profile. The outputs are not just equal aggregate counts. The common exact byte-for-byte archive is split into nine pieces to keep each manageable. Concatenate the literal texts in order with no added separator:
- `-matched-output-part-1.jsonl`, @04:26:03.960197Z, 42000 bytes.
- `-matched-output-part-2.jsonl`, @04:26:07.734527Z, 42000 bytes.
- `-matched-output-part-3.jsonl`, @04:26:10.106959Z, 42000 bytes.
- `-matched-output-part-4.jsonl`, @04:26:12.433994Z, 42000 bytes.
- `-matched-output-part-5.jsonl`, @04:26:14.545052Z, 42000 bytes.
- `-matched-output-part-6.jsonl`, @04:26:17.177237Z, 42000 bytes.
- `-matched-output-part-7.jsonl`, @04:26:19.468679Z, 42000 bytes.
- `-matched-output-part-8.jsonl`, @04:26:21.831864Z, 42000 bytes.
- `-matched-output-part-9.jsonl`, @04:26:24.113904Z, 38744 bytes.

The four resulting lines are respectively the two stage count objects, all sorted mask records, all sorted normalized words, and all sorted joint profile rows. At no stage is a connectedness constraint applied; the disconnection follows from the complete necessary domain rather than assuming the later actual component theorem.

## 4. Genuine connected-sum source reduction

For an actual residual chart, invoke the actual interlacement connected-sum theorem @03:59:30.949558Z. Each finite connected component of the true double-occurrence graph can be peeled from genuine capped remnants by actual separating two-point spheres: a contiguous component has a real regular neighborhood of its shadow with a genuine planar disk boundary crossing the actual lower knot twice, and the associated normal collar sphere gives literal covering pieces and trivial endpoint caps. The connected-sum/covering incidence register is not abstract diagram surgery. The actual integral homology sphere has exactly one transitive capped component, and, under the actual disk-bounding \(R\) hypothesis, all monocolor pieces are genuinely trivial branch factors by the exact two-contact theorem @03:50:32.885692Z. The real fixed-projection equivalence of @04:04:36.822937Z lifts the lower pair homeomorphisms across the actual trivial arc balls of degrees one and two and identifies this supplied branched covering with the retained unique transitive component. This is an actual equivalence of the same covering pair, possibly with changed lower chart; the chosen old slit marking need not be retained.

Assign its over-under height by the actual capped component diagram and use the actual component genus theorem @04:01:25.266867Z: \(b_B\) cyclic over-runs give a true lower \(b_B\)-bridge splitting by disjoint same-bank shadows after the actual height isotope. In the unique transitive component both actual trivial tangle banks have connected branched inverses since their punctured boundary surjects onto their true ordinary complements. The actual inverse bank is the product of the degree-three simple disk inverse and interval, with Euler characteristic \(3-b_B\); its genuine handlebody genus is \(b_B-2\). Here \(b_B\le3\), and genuine transitivity forces \(b_B\ge2\). Thus the actual original source admits a genuine genus-zero or genus-one splitting after that same-projection equivalence. Since the actual source is an integral homology sphere, the genus-one case is two known solid tori glued with meridians intersecting once in minimal position, giving the known sphere (equivalently the elementary lens-space classification). No simply-connected recognition or Poincaré theorem is needed for this second branch.

In particular a genuine fixed-projection lexicographically bridge-number then shadow-crossing-minimal chart of a supplied hypothetical nonknown simply-connected source with embedded ramified spanning disk, if it has actual bridge number five, must satisfy \(c\ge16\). No assertion that every hypothetical source has bridge number five, or that its crossing number is bounded, is made. \(\square\)
