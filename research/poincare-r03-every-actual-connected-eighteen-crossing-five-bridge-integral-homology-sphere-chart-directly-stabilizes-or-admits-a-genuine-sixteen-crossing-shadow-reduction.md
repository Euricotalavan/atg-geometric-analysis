# Every actual connected eighteen-crossing five-bridge integral-homology-sphere chart directly stabilizes or admits a genuine sixteen-crossing shadow reduction

**R674, complete connected \(b=5,c=18\) actual necessity.** Supply an actual tame oriented transitive simple threefold branched covering \(p:Q\to S^3\) of a literal knot in the known sphere, with \(Q\) an integral homology sphere. Supply a genuine five-bridge sphere with its actual jointly trivial banks and disjoint same-bank shadows of bridge disks. There are exactly eighteen ordinary transverse opposite-bank shadow crossings, and the full ordinary Gauss interlacement graph is connected. Then either the actual original genus-three upper splitting has a genuine one-point opposing ramified meridian disk pair, or the actual original lower shadow diagram admits an empty ordinary opposite-bank interior bigon. In the latter case an actual bank-collar shadow move across the bigon reduces the number of ordinary crossings to sixteen without changing the branched map, literal knot, source, or original upper splitting. Consequently the actual source has a genuine Heegaard splitting of genus at most two, with no disk-bounding hypothesis on the ramified knot and no simple-connectivity assumption.

Combining this with the exact earlier all-through-seventeen theorem @07:07:18.128475Z and the genuine disconnected eighteen-crossing cap-factor theorem @07:14:14.446845Z yields the **same source genus-at-most-two conclusion for every actually supplied five-bridge simple-threefold IHS chart with at most eighteen ordinary crossings**, connected or disconnected. In the disconnected branch the result uses genuine cap-sums, and does not claim that the original supplied Heegaard splitting itself visibly stabilizes. No bound on crossings of an arbitrary source presentation, no arbitrary IHS sphere recognition, and no general forcing theorem are asserted. If the original source is additionally simply connected, the previously established independent genus-two recognition R259 applies to it.

## 1. Actual input domain and ten designated crossings

Use the independently dual-reviewed R665 exact integral-homology pairing theorem @02:49:26.003582Z, *An actual simple-threefold bridge chart of an integral homology sphere has a nonadjacent odd ramified meridian pair and a genuine direct bridgeless stabilization*. It guarantees at least one actual nonadjacent odd entry in the opposed ramified disk intersection matrix. It is an actual three-sheet slit-bank theorem; we neither infer parity solely from an artificial Gauss word nor assume that a general coloring gives an IHS.

If a true pair of actual opposed upper meridian disk boundaries has exactly one transverse intersection, these disks give the claimed stabilization. Work henceforth under the negation of that hypothesis. Order the ten actual lower shadows \(a_0,\ldots,a_9\) around the single literal alternating bridge knot. Consecutive shadows have one common literal branch endpoint. For each adjacent pair \(a_{j-1},a_j\) there must be an ordinary interior shadow crossing: without one their actual ramified upper meridian disk boundaries would intersect once at that endpoint. Choose a genuine designated crossing \(x_j\) of this pair minimizing the number of visits strictly inside its actual marked endpoint interval \(I_j\) through the common endpoint. The ten chosen crossings are distinct. The other eight genuine crossing labels are extra.

The nonadjacent odd intersection entry from R665 necessarily entails at least two ordinary crossings on its actual opposite-bank support. Indeed each isolated ordinary lower crossing gives either one or two actual lifted ramified meridian intersections according to the actual two-of-three sheet sets. If there were only one crossing on this nonadjacent odd support, it would lift to exactly one intersection, contrary to the current case. Since every designated support is adjacent, both these actual ordinary crossings are extra. There are twenty-five opposite-bank supports, ten adjacent and fifteen nonadjacent. We will retain every possible eight-extra multiset having at least two actual extras on a common nonadjacent support, not assume a chosen color or demand a second odd support.

The designated interlacement graph \(D\) has edge \(j,j+1\) exactly when the two designated visits on \(a_j\) occur in reversed order. This is the true endpoint-interval construction established in the R669 exact theorem @05:01:11.481234Z §2 and the R670 rank lemma @05:36:50.766371Z §1, also used in the exact complete connected seventeen-crossing theorem @06:23:44.191240Z. Write \(g_j\) for the reversal bit; all indices are cyclic mod ten. Rotate the origin so the binary integer \(g=\sum_j2^jg_j\) is the minimum of its ten cyclic rotations. There are 108 such values among the entire unquotiented 1024 binary strings. A rotation may interchange the names of the two lower banks; this preserves every geometric opposite-bank predicate, and existence of a nonconstant Fox 3-coloring is also invariant under simultaneous exchange of over and under by reflection of the known lower sphere. No extra reflection identification, no orientation quotient on individual slots, and no unverified source move is imposed.

On \(a_j\), the slots before, between, after its two designated visits have respective membership masks in the actual designated endpoint intervals
\[
             2^j,\qquad g_j(2^j+2^{j+1}),\qquad 2^{j+1}.
\]
If both visits of an extra crossing belonged to the same \(I_j\), both would lie on its two adjacent shadows and would give a strictly shorter return through the common endpoint, contradicting our actual minimizing choice of \(x_j\). Thus the two slot masks are disjoint. Their union (equivalently XOR) is the true column of designated-neighbor adjacency for this extra crossing. For each of the twenty-five actual opposite-bank supports exhaust its nine ordered slot choices and retain the choices with disjoint masks. The set \(E\) of possible mask values is the union over all actual supports and slots. Equal mask values from different crossings or different slot/support choices are not identified as physical crossings. Their full actual possibilities are restored in §4.

## 2. Exact true Gram and local rank/support necessity

Let \(A\) be the actual ten-row eight-column array of designated-extra interlacement adjacency, and \(B\) the actual extra-extra adjacency. The actual ordinary plane interlacement matrix \(M=\left(\begin{smallmatrix}D&A\\A^t&B\end{smallmatrix}\right)\) has even degrees and even common-neighbor counts on every nonedge (the genuine sphere return-curve intersections, R670 @05:36:50.766371Z §2). Over \(\mathbb F_2\), prescribing the diagonal and every nonedge of \(D\) gives the exact necessary masked Gram identity
\[
        (AA^t)_{\mathcal K}=(D^2)_{\mathcal K},
 \qquad \mathcal K=\{(i,i)\}\cup\{(i,j):i\ne j,\ D_{ij}=0\}.
\tag{1}
\]
It is a prescribed XOR of the eight true column outer products, each projected to those entries. This is not a test of sufficiency for an actual plane curve.

For each component \(C\) of \(D\), the actual full graph is connected and has extra vertices; hence the cut from \(C\) to the extras is nonempty. The full even degrees imply this cut has even size, so the sum of incidences of the eight column supports with \(C\) is at least two. This counts actual edge occurrences, not necessarily different columns.

If \(D\) has multiple components, write \(S_C\) for the set of true extra coordinate indices where some row of \(C\) is nonzero, and \(V_C\subseteq\mathbb F_2^8\) for its row span. Apply the exact enhanced component theorem @06:02:57.550490Z, used and independently reviewed in the complete connected seventeen-crossing theorem @06:23:44.191240Z §2:
\[
 \begin{array}{c|c|c}
 C& L_C\le\dim V_C & I_C\le |S_C|\\\hline
 \mathrm{isolate}&1&2\\
 \mathrm{path\ length}\ 1&1&3\\
 \mathrm{path\ length}\ 2&2&3\\
 \mathrm{path\ length}\ 3&3&4\\
 \mathrm{path\ length}\ 4&4&5\\
 \mathrm{path\ length}\ \ell\ge5&\ell-1&\ell
 \end{array}
  \qquad
  8\ge\sum_C L_C,\quad16\ge\sum_C I_C .
\tag{2}
\]
This table deliberately uses the weaker length-one rank bound and the baseline cost for all long paths. The exact support-saturation veto is \(\dim V_C<|S_C|\). For completeness, if equality held, the actual row span would contain all basis vectors in its genuine support \(S_C\); by cross-component Gram orthogonality all other designated rows would be zero on \(S_C\). For an extra vertex outside \(S_C\), all rows in \(C\) are its nonneighbors. The full actual nonedge common-neighbor parity against every row of \(C\), using the already established absence of its edges to \(C\), forces this extra vertex's adjacency vector to vanish on \(S_C\). The union \(C\cup S_C\) would then be closed under adjacency, contradicting actual full connectedness because another designated component exists. The global support budget follows because each true column touches at most two designated components, and the enhanced global rank budget is the prior proved radical-cost/orthogonality theorem, not an assumption that arbitrary orthogonal subspaces have a direct sum.

For a single component \(D\), either it is a path of length nine or the ten-cycle. The known single-path lower bound is \(k\ge n-2=8\), and the full-cycle bound is \(k\ge n-3=7\); both are retained at \(k=8\). No multi-component saturation veto is imposed on a single component.

Thus both complete codes first examine all 108 genuine gauges and apply exactly the necessary component sum gates (2) or these single-component rank bounds. This leaves 94 gauges. On each candidate multiset of masks, verify (1), the at-least-two cut incidences for every component, and, when multiple components, each true local row rank and support surplus and the individual bounds in (2).

Finally, attach to each mask value the set of possible nonadjacent opposite-bank supports realizing it via some genuine disjoint slot pair in §1. A necessary condition is that two *different coordinate columns* of the eight-mask multiset have a common possible support in that roster. This is not the assertion that their support choices are already compatible; it is the overinclusive value-level test that cannot lose the two real extras supplied by §1. Repeated mask values are counted as different coordinates. The physical support condition is enforced anew after restoring the complete support/slot choices.

## 3. Independent complete bounded-memory mask generation

Neither implementation receives a preselected candidate roster. They each generate the actual gauge, the exact mask alphabet \(E\), and all Gram targets anew. Enumerate every nondescending four-tuple from \(E\), with arbitrary repetitions. Encode the projection of its XOR of outer products to the 55 triangular entries of (1). Given each such four-tuple \(P\), retrieve every nondescending four-tuple \(Q\) with signature equal to its signature XOR the prescribed Gram target. Keep exactly those for which the largest index of \(P\) is at most the smallest index of \(Q\). Every sorted eight-multiset has exactly this canonical split at its fourth entry, including repeated values and possible zero mask; no order restriction is placed on actual future visits. Thus no admissible multiset is omitted and none is duplicated at this stage.

Native Python/NumPy implements the lower triangular 55-bit order in unsigned 64-bit words, 32-bit packed four indices, exact sorted-signature search with both equal-range boundaries, and bounded 300,000-query chunks. Independently V8 implements upper triangular order in exact low 32/high 23 unsigned words, arbitrary-base packed four indices, stable four-pass base-65536 radix sorting of three parallel typed arrays, and exact grouped high-bit intervals and binary low-bit equal-range search. The maximum alphabet size is 131, so both four-index encodings are injective; all 55 bits are exact. Both independently reconstruct (1), the cut, local rank and support, and shared possible nonadjacent-support filters. They record every actual candidate mask multiset in numeric lexicographic order and every skipped gauge, not only final totals.

The two independent complete runs have exactly identical 108-line mathematical stdout, 289,515 ASCII bytes (each line terminated by LF). Their common totals are:

| stage | exact total |
|---|---:|
| cyclic-minimum gauges | 108 |
| gauges passing pre-gates | 94 |
| sorted four-tuple queries | 457,301,767 |
| matching canonical eight-mask multisets satisfying (1) | 2,084,406 |
| at least two genuine cut incidences per component | 81,995 |
| actual local row rank/support necessity | 10,010 |
| some possible shared nonadjacent support on distinct extras | 9,719 |

The last rows are spread over 21 gauges. Native completed with exit code zero and independent V8 completed its entire unrestricted loop. The full lossless native physical output and both complete independent sources are retained below. Comparison was literal decompressed ASCII equality, not comparison only of hashes or aggregates. This is a complete exact necessity computation, not a sample or a claim that these rows are realizable.

## 4. Complete genuine support/slot and visit order restoration

For every surviving eight-mask multiset, take the product of the complete actual support/slot possibilities for each of its eight coordinates. A physical tuple is the ordered bank support and its two slot choices. Canonicalize by sorting the eight physical tuples; no equal tuple is discarded as a crossing, but identical multiset descriptions are unnecessary repetitions. The two genuine ordinary visits of each physical tuple receive a distinct actual crossing label. Enforce at least two labels on one true nonadjacent opposite-bank support. This is exactly the overinclusive actual necessity in §1, with no artificial assignment of the ramified sheets.

Within each of the thirty actual slots, independently enumerate every permutation of the labels visiting it. Preserve the two designated visits in their actual order. At every stage the absolute cyclic visit positions are determined by the slot lengths. Each crossing's two absolute visit positions must have opposite parity, since the parity of its interlacement degree is the parity of the number of visits strictly between them. This is an exact safe partial-permutation prune; designated positions can be checked first and each extra's second assigned position checks its first. Both codes independently build the full word, recheck even-degree, build the full true eighteen-vertex interlacement graph from absolute visit positions, retain full connectedness and enforce all full nonedge even common-neighbor counts.

There is one additional genuine lower-knot necessity specific to simple threefold branching: a transitive simple \(S_3\) knot monodromy gives a nonconstant Fox 3-coloring. Label the three transpositions by the three values of \(\mathbb F_3\). For each ordinary knot crossing its Wirtinger meridians satisfy the transposition conjugation rule \(2o-i-e=0\bmod3\), irrespective of the crossing sign. Every lower knot diagram has one under-visit per ordinary crossing and thus exactly eighteen cyclic under-arcs in the present scope. Use the actual alternating shadow banks to assign over/under visits and true cyclic under-arcs. Subtract the color of the last arc from every color; the homogeneous matrix on the remaining seventeen arc coordinates must have rank strictly less than seventeen for a nonconstant solution, since actual transitivity would forbid every meridian mapping to the same one transposition. Native independently builds the whole integer row array by the actual predecessor and successor under-arc positions, then drops its last coordinate and reduces mod three. V8 independently sweeps the ordered word, changes the arc coordinate at every odd-bank visit and enters the over/under row terms directly in the seventeen-coordinate array. Both compute exact modular rank. This is a necessity, not the claim of a realized chosen coloring or the integral homology sphere condition.

For each retained word canonically relabel crossing symbols in order of their first appearance, retaining the ten true shadow lengths and exact visit ordering starting at the cyclic gauge origin. Distinct marked records, not unmarked ordinary words alone, are retained. This relabeling preserves every rotation and marked face test below. No quotient of the rotations or physical bank markings is used. Every actual chart in the current no-stabilization case is represented by some record, by the sequence of actual necessary gates.

Independent complete native and V8 runs agree literally on the full two-line mathematical output, 1,044,841 ASCII bytes, including the complete 21-gauge tally and every marked record:

| stage | exact total |
|---|---:|
| retained mask multisets | 9,719 |
| distinct restored physical multisets within gauges | 1,126,332 |
| physical multisets with common nonadjacent support on at least two labels | 974,455 |
| ordered visit words after opposite-position parity | 6,465,538 |
| actual full even degrees | 6,465,538 |
| actual full graph connected | 3,371,152 |
| actual full nonedge common-neighbor parity | 184,744 |
| necessary nonconstant Fox 3-color | 111,504 |
| distinct normalized ten-length marked words | 9,155 |

The entire complete native compressed archive is retained and matches native-independent V8 mathematical bytes. These counts include all normalized words from all allowed gauges, and do not rely on the prior seventeen-crossing census.

## 5. All actual rotations and exact marked interior bigons

The exact independently dual-reviewed R674 checkerboard-band rotation theorem @07:25:44.371031Z proves the following portable necessity for a connected ordinary Gauss word of a genuine plane immersion. Let \(M\) denote its adjacency on crossing symbols. If the two visits of symbol \(i\) are at ordinary cyclic positions \(p_i<q_i\), a rotation bit \(g_i\) at the crossing chooses oriented cyclic order \((o_p,o_q,i_p,i_q)\) or its reversal. The diagonal bit \(d_i=g_i+(p_i\bmod2)\) gives the checkerboard band intersection form \(M+\operatorname{diag}d\) over \(\mathbb F_2\). Its complementary band form has diagonal \(d+1\); the two true face-state nullities force idempotence. Consequently all actual spherical rotations obey
\[
      d_i+d_j=1+(M^2)_{ij}\quad\text{on every edge }ij .
\tag{3}
\]
Together with the already tested parity of diagonal and nonedges, this is a binary affine system on the crossing labels. Connectedness implies at most two candidate complementary vectors. The proof is genuine checkerboard topology, not a guessed Gauss parity strengthening. Both candidate orientations are examined, and every candidate is explicitly tested by its ordinary face permutation; (3) is used as necessity only.

Native independently solves the full augmented binary equation matrix by exact GF2 Gaussian elimination. V8 instead propagates the edge equations by connected-graph traversal, detects inconsistent cycles, and takes both complementary assignments. Each restores the exact rotation mask using the known first visit parity. Each builds the full 72-dart face permutation of the actual ordinary shadow immersion. The outgoing dart at visit \(r\) is \(2r\) and incoming dart \(2r+1\); the edge-reversal involution takes outgoing to the incoming dart at the next true cyclic visit, and incoming to the preceding outgoing dart. At each crossing the cyclic order above gives \(\rho\), and the face permutation is \(\rho\circ\mathrm{flip}\). The graph is already connected. It has eighteen vertices and thirty-six edges, so the exact spherical face-count gate is twenty. In a true plane rotation every face is a disk of this sphere cellular embedding. This explicit traversal certifies every retained candidate rotation, independently of any sufficiency interpretation of (3).

For each of the 9,155 normalized marked words, restore all ten actual shadow lengths and their bank parity. Test each true spherical rotation for an empty endpoint monogon or an empty opposite-bank interior bigon:

* A one-dart face, with the two endpoints of its ordinary edge belonging to different marked shadows and the same crossing, is the genuine adjacent-shadow endpoint monogon. Every shadow contains its two designated visits, so its edge crosses exactly one genuine shared branch endpoint. This test is allowed but is never used by a surviving record here.
* A two-dart face with distinct ordinary edges and distinct crossing vertices is a genuine embedded empty ordinary bigon. Require that both visits of either edge belong to its one actual marked shadow and the two shadows have opposite bank parity. Thus it has no branch endpoint on its two actual boundary arcs, and no ordinary crossing or other shadow segment in its open face. Connectivity and the intervening genuine ordinary edge structure ensure this is the actual empty Jordan disk, not an abstract tangency or a cyclic word segment with omitted marks. The branch endpoints lie on the shadow arcs and no other endpoints are unaccounted for.

Both independent native and V8 complete runs literally agree on every rotation mask and every listed dart witness, not just their number. Full two-line mathematical output is 1,779,618 ASCII bytes:
| stage | exact total |
|---|---:|
| distinct ordinary words | 1,932 |
| spherical ordinary-word rotation masks | 3,110 |
| marked words | 9,155 |
| spherical rotations restored with shadow lengths | 15,628 |
| with genuine marked bigon | 15,628 |
| with marked monogon | 0 |
| unresolved marked spherical rotations | 0 |
| actual opposite-bank interior bigon face witnesses | 62,424 |

Thus no supplied actual connected eighteen-crossing chart in the no-direct-stabilization case can be free of a genuine empty opposite-bank interior bigon.

The true lower bank-collar move is precisely the marked actual interior bigon move established in @04:10:27.878372Z, and used in @05:18:31.135463Z §2 and the connected seventeen-crossing theorem @06:23:44.191240Z. Push one boundary shadow subarc through the empty disk, using a small regular collar fixing every marked foot and disjoint from the other same-bank shadows. Its actual bridge disk extends by the bank boundary collar while retaining the original literal branch string and all other bank disk intersections. The genuine move removes the two ordinary opposite-bank intersections, leaves the lower knot and actual projection \(p\) unchanged, and preserves the given upper splitting and its actual disk-bank realization. This yields a real five-bridge chart with sixteen crossings, not a hypothetical unmarked word. Apply the exact no-R/no-SC sixteen-crossing source-genus theorem @05:18:31.135463Z. Together with the direct one-point upper disk case this proves the main statement.

For the complete through-eighteen statement, retain the separate actual R673 compact theorem @07:07:18.128475Z, *Every actual five-bridge integral homology simple threefold chart through seventeen shadow crossings has a genuine genus-two source reduction without a ramified disk or simple connectivity*, and @07:14:14.446845Z, *Every actual disconnected eighteen-crossing five-bridge integral homology simple threefold chart has a genuine genus-two source reduction*. Their actual cap-factor and ordinary-double proof is independent of this connected finite census. The present theorem handles the remaining connected eighteen-crossing case only. Hence all actual charts in the claimed crossing bound have the source-genus conclusion.

## 6. Exact reproducibility archive

All six independent complete sources and all eight lossless compressed native stdout parts are listed below. All parts were fully read back after writing, concatenated within each kind in numeric order with **no inserted separator**, decoded, and compared byte-identically with the complete independent V8 mathematical stdout. Compressed native lines have three fields: decoded byte length, SHA256, and base64-encoded zlib data. The decoded JSON lines include their actual final LF. Python decoding is `zlib.decompress(base64.b64decode(line.split(' ',2)[2]))`; or the existing exact V8 DEFLATE decoder `poincare-r03-actual-ordinary-double-four-bridge-fifteen-crossing-independent-zlib-decoder.js` @07:06:44.499242Z (3046 bytes) supplies `decompressNativeLine`. Load its source with the final return declaration and join each decoded compressed line in order. The lengths of all decoded lines and SHA fields are preserved, but equality was checked on their entire literal contents.

- Mask native: run with no gauge args for all 108 gauges. V8 run with empty SELECT array and console collector.
- Word native: pass full compressed mask stdout on stdin (optionally final END line). V8 take the [g,rows] arrays of the decoded mask lines for each nonempty row list.
- Rotation native: pass full compressed word stdout on stdin, reads the last compressed line. V8 take the JSON array from second decoded word line. Run the six sources independently in their respective languages; no part is required for the first stage. The native sources use NumPy for the mask stage and standard Python thereafter. All required inputs are present.
- Native compressed totals: mask 59,477 B; word 64,733 B; rotation 164,599 B. Decoded full totals: mask 289,515 B (108 lines), word 1,044,841 B (two lines of 1,169 and 1,043,672 B), rotation 1,779,618 B (two lines of 81 and 1,779,537 B). Native and V8 complete math stdout matched every byte at all three stages.

- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-independent-native-bounded-memory-mask-replay.py` @2026-12-28T07:30:23.123344Z (4662 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-independent-v8-radix-mask-replay.js` @2026-12-28T07:30:25.056637Z (4737 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-independent-native-marked-word-fox3-replay.py` @2026-12-28T07:30:26.999830Z (5522 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-independent-v8-marked-word-fox3-replay.js` @2026-12-28T07:30:28.900773Z (4303 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-mask-archive-part-00.txt` @2026-12-28T07:30:31.347332Z (42000 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-mask-archive-part-01.txt` @2026-12-28T07:30:33.501842Z (17477 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-independent-native-gaussian-rotation-replay.py` @2026-12-28T07:38:59.411537Z (3436 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-independent-v8-bfs-rotation-replay.js` @2026-12-28T07:39:01.253968Z (2760 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-word-archive-part-00.txt` @2026-12-28T07:39:03.128952Z (42000 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-word-archive-part-01.txt` @2026-12-28T07:39:05.324117Z (22733 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-rotation-archive-part-00.txt` @2026-12-28T07:39:07.533277Z (42000 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-rotation-archive-part-01.txt` @2026-12-28T07:39:09.805501Z (42000 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-rotation-archive-part-02.txt` @2026-12-28T07:39:11.943365Z (42000 B).
- `/agent_notes/poincare-r03-actual-connected-five-bridge-eighteen-crossing-complete-native-compressed-rotation-archive-part-03.txt` @2026-12-28T07:39:14.169670Z (38599 B).

**Scope and guard.** The result is a genuine finite geometric recognition of a genus-at-most-two source splitting from an actually supplied five-bridge chart through eighteen ordinary crossings. It uses exact full-cover upper homology and actual bank geometry before the finite necessity, and true disk moves after it. It does not produce the required small-crossing lower presentation for an arbitrary IHS or arbitrary simply connected manifold. The independent general forcing problem remains open in this research route.
