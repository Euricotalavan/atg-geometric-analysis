# Every actual connected seventeen-crossing five-bridge integral-homology-sphere chart directly stabilizes or admits a genuine fifteen-crossing shadow reduction

**R672 — complete connected \(c=17,b=5\) actual marked bridge-shadow necessity, with the one-odd-support case included.** Supply a genuine connected tame oriented simple threefold branched covering \(p:Q\to S^3\) over one literal knot in the known sphere, with \(Q\) an integral homology sphere. Supply a true five-bridge sphere, its actual jointly trivial banks and disjoint same-bank bridge-disk shadows, with exactly seventeen ordinary transverse opposite-shadow interior crossings. Assume that the full ordinary Gauss interlacement graph of its seventeen crossings is connected. Then either the genuine original genus-three upper splitting visibly stabilizes along a pair of actual opposing ramified meridian disks meeting at exactly one point, or there is a true empty ordinary interior bigon between two actual opposite-bank shadows. In the second case the genuine bank-collar shadow move along this disk lowers the ordinary crossing count to fifteen, preserving the literal branched projection \(p\), original upper splitting, and source \(Q\). Therefore the actual earlier fifteen-crossing theorem and its no-R/no-SC derivative @05:18:31.135463Z apply: \(Q\) has a genuine genus-at-most-two splitting, without a disk-bounding ramified-knot premise and without simple connectivity. Under the separate simply-connected premise, the known-sphere result [R259](https://github.com/Euricotalavan/atg-geometric-analysis/blob/de8b40a17dc1fadf9fd526b5fc4277f9de13c31f/research/R259-hyperelliptic-splitting-closure-by-traceless-instanton-and-bridge-disks.md) then recognizes this same original \(Q\) as the known sphere without invoking the Poincaré theorem.

This removes the two-nonadjacent-odd-support restriction of the exact @06:06:07.202250Z theorem. In particular the new census covers every actual chart with exactly one such support as well as every actual chart with two or more. It is not a census of the new disconnected seventeen-crossing case, nor does it force an arbitrary source to have a five-bridge seventeen-crossing chart.

## 1. Actual input domain: at least one nonadjacent odd support is forced

The genuine marked bridge theorem @02:49:26.003582Z, *An actual simple-threefold bridge chart of an integral homology sphere has a nonadjacent odd ramified meridian pair and a genuine stabilization below a bridgeless crossing bound*, proves that the actual mod-two upper ramified meridian pairing matrix has at least one genuine nonadjacent odd entry. This uses the true slit-bank homology and nondegenerate genus-three pairing of the actual integral homology sphere; the zero-nonadjacent-odd-support case is impossible independently, not excluded by the present finite search or a disk-bounding hypothesis.

If there is already a true opposing upper meridian pair with exactly one genuine transverse intersection, its original actual upper disks give the claimed stabilization. Otherwise every one of the ten adjacent lower opposite-bank shadow pairs has at least one ordinary crossing: at its actual common branch endpoint its two true ramified meridian boundaries already have precisely their one marked intersection, and zero other crossings on that support would give the excluded one-point cancellation. Moreover any nonadjacent odd entry on a given actual opposite-shadow support requires at least two ordinary lower crossings there. The actual upper ramified disk boundary intersection count at a single ordinary lower crossing is either one or two, according to the two actual ramified sheet subsets; with exactly one ordinary crossing on a nonadjacent odd support it would be one, again giving a genuine cancellation. These assertions are the same actual local meridian-chart arguments as @06:06:07.202250Z §1, but now use just one guaranteed nonadjacent odd support. No assumption about colors, actual graph bridges, or the number of additional odd supports is inserted.

Index the true alternating cyclic sequence of ten shadows by \(a_j\), \(j\in\mathbb Z/10\). For every consecutive pair \(a_{j-1},a_j\), choose a genuine designated ordinary crossing \(x_j\) minimizing the number of actual visits strictly inside its true marked-endpoint interval \(I_j\) through their common literal endpoint. These ten selected crossings are distinct; call the other seven genuine crossing labels "extra". The genuine designated interlacement graph \(D\) has the allowed cyclic edge \(j,j+1\) if and only if the two designated visits on \(a_j\) have reversed order, as previously proved in @05:01:11.481234Z §2 and @05:36:50.766371Z §1. Write the ten reversal bits as \(g\). Rotate the cyclic origin so the binary integer \(g\) is at most every cyclic rotation of itself. All 1024 values are examined and the minimum condition gives 108 values; moving the origin may exchange the two named banks but does not affect opposite-bank status or the actual eventual bigon. There is no reflection or order quotient other than this genuine cyclic gauge.

Choose one actual nonadjacent odd support and two actual ordinary crossings lying on this support. Both necessarily are extra because all ten designated supports are adjacent. There are fifteen possible nonadjacent supports (among twenty-five opposite-bank even/odd shadow pairs, ten are adjacent). The remaining five actual extra crossings may lie on arbitrary supports, with no color or odd-entry restrictions. This is an intentionally overinclusive necessary domain: even charts with two or more distinct odd supports are included, and the same mask data may be represented with different choices of the one selected support. No crossing multiplicity is lost.

Each actual extra visit on \(a_j\) is in one of the three true slots before, between, or after its two designated visits. Its actual membership mask in the marked designated intervals \(I\) is respectively
\[
 2^j,\quad g_j(2^j+2^{j+1}),\quad 2^{j+1}.
\]
If both visits of one extra crossing belonged to the same actual \(I_j\), they would be on its two adjacent shadows and give a strictly shorter true return to their common literal endpoint, in contradiction with the selected minimizing \(x_j\). Thus their membership masks are disjoint, and their XOR is exactly the column of designated-neighbor interlacement for that extra crossing. Enumerate all disjoint slot choices for every actual opposite-bank support. During the mask stage one selected-support list retains only its distinct possible mask values, and the free-mask list is the union of possible values across all supports. Every actual support/slot realization discarded from these value-only lists is restored in the complete word stage; equal mask values can represent distinct crossing labels.

## 2. Genuine Gram and enhanced local component necessities

Let \(A\) be the true ten-row seven-column binary designated-versus-extra adjacency array and \(B\) the true extra-extra block. In the actual full ordinary graph adjacency
\[
  M=\begin{pmatrix}D&A\\A^{\mathsf T}&B\end{pmatrix}
\]
all diagonal and nonedge entries of \(M^2\) vanish in \(\mathbb F_2\). This is the exact true plane immersion parity result of @05:36:50.766371Z §2 (even chord degrees and even common-neighbor count for two noninterlacing chords, proved by sphere intersection of the actual parameter-return closed curves). Consequently on the diagonal and all nonedges of \(D\),
\[
    AA^{\mathsf T}|_{\mathcal K}
       = D^2|_{\mathcal K},
   \qquad \mathcal K=\{(j,j)\}\cup\{(j,l):j\ne l,\ D_{jl}=0\}.
\tag{1}
\]
This specifies the masked XOR sum of the seven true column outer products.

For each component \(C\) of \(D\), since the full true seventeen-crossing graph is connected and there are seven extra vertices, the actual cut from that component to the extras is nonempty. Summing the even full degrees of its vertices (internal edges counted twice) shows the cut has even size and hence at least two actual edge incidences:
\[
          \sum_y |\operatorname{supp}(m_y)\cap C|\ge2.
\tag{2}
\]
This is an edge-occurrence count, not necessarily two distinct extra labels.

When \(D\) has multiple components, write \(V_C\) for the row span of that actual component in \(\mathbb F_2^7\), \(S_C\) for the set of distinct genuine extra coordinates touching it. The exact enhanced component theorem @06:02:57.550490Z proves the support surplus \(|S_C|\ge\dim V_C+1\), and the local and global cost estimates
\[
 \begin{array}{c|c|c}
 C\text{ type}&\dim V_C\text{ at least } L_C&
                |S_C|\text{ at least }I_C\\\hline
 \text{isolate}&1&2\\
 \text{length-one path}&1&3\\
 \text{length two path}&2&3\\
 \text{length three path}&3&4\\
 \text{length four path}&4&5\\
 \text{length }\ell\ge5&\ell-1&\ell
 \end{array}
 \qquad
      7=k\ge\sum_C L_C,\quad
      14=2k\ge\sum_C I_C .
\tag{3}
\]
The length-one row uses the weaker of the predecessor's good/non-good costs, and the same proved minimum support three, so it is safe without identifying which type it is. We use exactly the proven enhanced true path-2,3,4 radical costs, not a hypothesized stronger pointwise dimension or additivity. The support surplus is also the self-contained true support-saturation veto of @06:06:07.202250Z §2: equality of dimension and support would force full coordinate spanning, all other designated rows zero there by cross-component orthogonality, and then the full nonedge parity of one outside extra against every row in \(C\) forces all extra-extra edges to the same support zero, disconnecting the actual full graph. There is another designated component in that use, as required.

Thus prefilter all 108 actual cyclic gauges by the necessary sums in (3) for multiple components. For a single component \(D\) is either a path of length nine or the full ten-cycle. The exact single path rank bound \(k\ge n-2=8\) of @06:02:57.550490Z excludes the path at \(k=7\). The full cycle is retained (its known lower bound is \(k\ge n-3=7\)). For the multiple-component gauges, the code then checks each actual local row rank and each true support size, both against (3) and the strict support-saturation condition; (2) and (1) are checked for all gauges. No local support surplus is imposed on a single designated component. These genuine gates leave 45 reversal integers to examine, including the full cycle. All 108 individual prefilter rows are archived.

## 3. Independent full-domain mask meet-in-the-middle

For each of these true reversal gauges, for each one named nonadjacent support \(s\), enumerate every nondescending pair \(a,b\) of its available mask values. Enumerate every nondescending five-tuple of free mask values with repetitions; split it canonically after the first two into a nondescending pair \(u,v\) and nondescending triple \(w,x,y\), with \(v\le w\). Both codes enumerate all triples, index or sort by their exact (1) Gram signature, then for every selected-support pair and every free pair retrieve all triples with the matching residual signature. The inequality \(v\le w\) retains precisely every complete sorted five-tuple once for those mandatory pair choices; the identical values from different genuine crossing labels are retained by combinations with repetition, not subsets. The residual signature is the prescribed target XORed with both selected-support outer products and both arbitrary free-pair outer products. No previous candidate masks are supplied to either code.

The V8 implementation uses the full upper-triangular 55-bit binary mask, divided into 32 low and 23 high bits. The top two high bits select one of four maps; the remaining 21 high bits and the low 32 bits give an exact integer key \(2^{32}h+l\) within the exact 53-bit integer mantissa. Thus no approximate key collisions occur. It stores every matching nondescending mask triple and its true encoded component cut coverage. The independent native Python implementation uses a different lower-triangle row-major 55-bit index, exact unsigned 64-bit integer binary signatures, independent combinations with repetition, and a signature-sorted triple array with vectorized exact binary searches for both ends of every residual equal-key range. It checks the canonical pair/triple ordering on all hits. Both check the component occurrence cap (2) by true counts at least two; each code independently eliminates the actual supported row vectors over \(\mathbb F_2\) for (3) and the strict support surplus. In particular a component touched twice by a single real extra contributes two edge incidences for (2) but only one true coordinate for the local (3) support test.

The complete common exact first-stage archive records:
\[
\begin{array}{l|r}
 \text{cyclic-minimum reversal gauges}&108\\
 \text{retained gauges after genuine cost/incident sums}&45\\
 \text{one selected-support pair and arbitrary-mask-pair queries}&174,908,700\\
 \text{matching sorted free-five masks (1)}&190,776\\
 \text{passing the actual component cut (2)}&19,812\\
 \text{also passing every multiple-component local rank/support gate}&900 .
\end{array}
\]
All 900 records have the same reversal integer \(219\), and *no other value*, including the full cycle, retains a record. This is a computed outcome, not an assumed component pattern. Both complete raw codes contain every one of the 900 sorted selected/support-mask records, with actual support identifier \(s\).

## 4. Every true support restoration, slot order, ordinary word and rotation

For each retained record, restore all actual support-and-slot choices for all seven distinct genuine extra labels. For its two chosen-support masks restore every actual slot realization on precisely that named support. For each of the five free masks restore every actual opposite-bank support and true disjoint-slot realization. Deduplicate only the resulting exact multiset of seven physical triples (named opposite-bank support, even-shadow slot, odd-shadow slot), reindexing its seven distinct extra labels in sorted multiset order. Each occupied true slot's assigned extra labels are then permuted in all orders; if two labels share a physical triple they remain distinct and can be independently ordered at the two slots.

The exact position parity guard is not an extra filtering conjecture. In any actual Gauss word the number of intervening visits between the two visits of a chord, modulo two, is exactly the degree of that chord in the interlacement graph, because a noninterlacing chord contributes zero or two visits while an interlacing chord contributes one. Hence true even degree means opposite visit-position parities. Once the physical slot lengths are fixed, the positions of the ten designated visits are fixed, so first check their parity. Then enumerate all permutations inside each true occupied slot, pruning only the second visit of an extra when its position parity agrees with its first visit. The original graph is connected and actually satisfies all even degrees by hypothesis; this enumeration retains every genuine word. Both codes independently reconstruct the full ordinary graph of seventeen chords at every completed slot word and test every even degree, connectedness, and every full nonedge common-neighbor parity, not merely the top-left condition (1). Normalize only crossing labels by order of first occurrence; retain every genuine vector of ten ordered shadow visit counts. The full common exact counts are
\[
\begin{array}{l|r}
 \text{retained mask records}&900\\
 \text{distinct genuine support/slot multisets}&9216\\
 \text{even-position completed labeled slot words}&49198\\
 \text{full even-degree checked words}&49198\\
 \text{connected full graph}&18370\\
 \text{also all full nonedge common-neighbor parities}&1216\\
 \text{distinct complete marked ten-length/normalized word rows}&352.
\end{array}
\]
There are 42 distinct ordinary normalized crossing words among the 352 marked rows. The 42 ordinary words agree with those in the preceding U2 census, but the 352 marked rows are the results of this separate full actual one-support enumeration; no equality with the previous marked register was assumed (the previous register had 256).

At every true ordinary crossing, its two distinct transverse passages have outgoing/incoming dart pairs with opposite rays. Thus given a normalized ordinary word, its only two possible actual cyclic rotation orders at each ordinary vertex are \((o_p,o_q,i_p,i_q)\) or its reverse, where \(p<q\) are its two visits. Use indexed darts \(o_j=2j,i_j=2j+1\); true reversal sends \(o_j\) to \(i_{j+1}\) cyclically. Every actual sphere embedding supplies one of the \(2^{17}\) possible independent rotation masks. Both exact codes enumerate all these masks for every one of the 42 ordinary words, with no local sign or reflection quotient, using the true face successor obtained by reversal followed by cyclic successor. An actual connected ordinary crossing graph in the sphere has 17 vertices and 34 edges, so its ordinary face count is \(2+34-17=19\), with each connected sphere face a disk face (even if a boundary walk is nonsimple). Both checkers test that exact necessary orbit count. The V8 computes explicit permutation face walks for each rotation; the independent NumPy code labels each of the 68 darts by itself and repeatedly propagates the minimum label over a doubled successor jump window, for seven rounds covering all 68 darts. Each permutation orbit has exactly one dart whose own index is its orbit minimum, which counts all true face orbits. Thus both test every actual rotation, and in every one of the 42 ordinary words exactly two masks pass. Every such mask is compared with every one of its retained marked length vectors, giving all 704 actual marked word/rotation records.

## 5. Genuine interior-bigons and same-projection descent

The checkers retain true monogon and bigon face witnesses. The optional endpoint-monogon witness requires a true one-dart face cycle, returning across its own ordinary loop edge with two consecutive visits on different real marked shadows: that edge passes exactly one true endpoint (each actual shadow has two designated visits). None of the 704 records has such a qualifying monogon.

The genuine ordinary interior bigon witness is a two-dart face \((d,e)\) on two distinct ordinary crossing vertices, with \(e\ne\operatorname{flip}(d)\), whose actual two ordinary edges both have their two parameter visits on the same respective real marked shadow (no endpoint between the two consecutive ordinary visits). The shadows of these two edges have opposite bank parity. The cyclic origin edge uses genuinely distinct shadow labels when it crosses the final endpoint. These are precisely the actual dart witness tests of the earlier U2 theorem @06:06:07.202250Z and earlier genuine empty-bigon lowering results: two distinct ordinary edges joining the two actual distinct transverse crossing vertices, each an embedded simple subarc of its own genuine shadow with no crossing visit or mark interior, and opposite-bank shadows. Their interiors are disjoint, so together they form a genuine Jordan circle on the actual lower sphere. The two actual face sectors between its adjacent rays select the disk side with both remaining rays at either vertex pointing to the other side. No additional true strand can cross the two boundary segments without another ordinary visit; no entire connected strand can lie strictly inside without contact to this ordinary connected graph. Thus the disk is genuinely empty and mark-free, not a formal repeated-edge face walk.

Every one of the 704 true necessary marked word/rotation records has a qualifying genuine opposite-bank interior bigon, with 2272 total archived dart-pair witnesses, zero endpoint-monogon witnesses, and **zero failures**. This is a necessity result for each actual chart in the stated domain, with no assertion that every archived word is an actual colorable projection. In every actual realization one witnessed bigon gives a genuine disk isotope of one opposite-bank shadow segment across the other, removing exactly its two ordinary crossings. It fixes all actual branch endpoints and avoids other same-bank shadows as the disk is genuinely empty and the two shadows are opposite-bank. Extend the real boundary shadow change through a sufficiently short actual collar of its own trivial bank, away from the literal proper strings; the moving compact disk and segment collars avoid the actual endpoints. This carries that actual bridge disk with the isotope and preserves the simultaneous disjoint same-bank disks. The genuine opposite bank is unchanged. As in the exact old marked local descent @04:10:27.878372Z and interior-bigon application @05:18:31.135463Z §2, no lower knot or actual cover changes. Thus the same actual \(p,Q\) and original upper splitting admit an actual five-bridge chart with fifteen ordinary crossings. We do not need its Gauss graph to remain connected, since the prior no-R/no-SC result treats the actual reduced chart with its required branches.

## 6. Full lossless independent raw register

The exact immutable working stem under /agent_notes/ is `poincare-r03-actual-five-bridge-seven-extra-crossing-one-mandatory-odd-support-enhanced-component-and-marked-rotation-register`:
- `-replay.js` @06:21:35.299397Z, 9191 bytes; independent explicit upper-half Gram maps, support/rank filters, exact ordered slot recursion and explicit rotation face walks.
- `-independent.py` @06:21:35.189564Z, 9659 bytes; independent exact lower-triangular signatures, sorted equal-range binary search over all mask triples, independent physical combinations/slot permutations, vectorized all-rotation orbit minimum.
- The full common six-line stdout is **133073 bytes** including final LF; the line lengths excluding each LF are 2638, 25897, 99, 38017, 71, 66345. Concatenate these literal chunks in order with no added separators:
  - `-output-part-1.jsonl` @06:21:35.186806Z, 42000 bytes;
  - `-output-part-2.jsonl` @06:21:35.226234Z, 42000 bytes;
  - `-output-part-3.jsonl` @06:21:35.254255Z, 42000 bytes;
  - `-output-part-4.jsonl` @06:21:35.263935Z, 7073 bytes.

Each source regenerates all six lines without external input. The full independent staged executions of both complete mask and full word/rotation code agree exactly on all six lines, byte for byte. The frozen source identities and all four archive chunks have been independently read back and match the recorded execution strings exactly. The mask stage V8 took 224.111 seconds, the complete word/rotation V8 suffix 85.018 seconds. The native NumPy stages all exited zero. The genuine exhaustive sources contain no preselected mask or word domain; the only actual pruning is the proved finite necessities above.

Line 1 contains aggregate counts and all 108 individual reversal-gauge counts (last two counter cells reserved zeros, not extra gates). Line 2 holds the complete 900-row sorted list grouped by reversal gauge; each row `[s,a,b,u,v,w,x,y]` specifies the selected actual support lexicographically (even,odd), its two sorted mandatory masks and the sorted five free masks. Line 3 contains true word expansion counts and reversal histogram; line 4 contains all 352 full marked `[tenLengths,word]` rows. Line 5 summarizes the full rotation count and witness failure count, and line 6 gives the entire table of each marked row with every spherical rotation and every actual qualifying dart witness, as `[tenLengths,word,[[mask,monogonDarts,bigonDartPairs],...],failMasks]`. Every fail list and every qualifying monogon list is empty. Each of the 704 retained actual marked rotations has at least one qualifying marked bigon; all 2272 are archived literal actual dart pairs with actual marked shadow lengths. No partial run, discarded nonzero failure or external realization claim is being used.

This proves the new full supplied connected \(c=17\) chart branch, including the previously uncovered one-nonadjacent-odd-support row. The exact earlier same-source results apply only to the resulting actual fifteen-crossing chart, or to the genuine direct stabilization alternative. No general occurrence of this chart or treatment of the new disconnected seventeen-crossing case is asserted. \(\square\)
