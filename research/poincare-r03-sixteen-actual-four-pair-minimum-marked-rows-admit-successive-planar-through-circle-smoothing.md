# Sixteen actual four-pair minimum marked rows admit successive planar through-circle smoothing

**R634 — exact finite recognition derivative, not a realization claim.** Retain a genuine simply connected closed source \(Q\), its actual known ramified-unknot ball \(B\) and punctured source \(C\), and the finite original fixed-projection minimum four-pair marked roster from the exact source-square, contact and bank filters. The roster has 77 original paired-tree/level diagrams, with 129 residual actual marked assignments after the previous necessary fixed-projection-minimum filters. A marked row comprises the full normalized original pairs, chamber levels, genuine sheet permutations and choices at every full through circle, actual connected bank components, actual planar face copies and their individual boundary seam occurrences. The supplied source and every marking must be genuine. No one is entitled to instantiate a formal row as a new 3-manifold.

Use the [actual successive planar through-circle smoothing theorem](poincare-r03-the-actual-marked-through-circle-smoothing-extends-to-planar-face-joins-and-has-an-exact-successive-boundary-graph-register.md), and the [portable disjoint planar tree recognition theorem](poincare-r03-every-genuine-simply-connected-spherical-punctured-source-disjoint-planar-bank-tree-with-only-known-sphere-genus-one-banks-is-a-known-ball.md). As in those results, each original genuine connected bank having one closed boundary of genus zero or one is known: genus zero gives a known ball by the actual sphere in the independent known sphere, and genus one gives an ordinary solid torus or genuine known-sphere knot exterior by its actual supplied embedding/covering and the genuine genus-one bank theorem. The latter includes the independently proved connected cyclic degree-two/three torus-chamber veto; no unknown genus-one chamber cover is silently declared known.

There are 58 residual mixed (at least one through circle) marked four-pair rows with every initial actual bank of genus at most one. **Exactly 16 of the 58 pass the supplied sufficient successive planar smoothing search.** For each passing row, if it is supplied genuinely in the simply connected source, the search certificate recognizes the actual punctured source as a known ball, and capping by its original known \(B\) recognizes \(Q\) as the known sphere. This is separate from no-through recognition: the earlier actual planar tree derivative recognizes all 47 no-through genus-at-most-one marked rows, on 23 complete original diagrams. The combined sufficient recognition register is now **63 of 129 marked rows and 27 of 77 complete original diagrams**. Four additional original diagrams have all their surviving marked assignments recognized in the combined test. The remaining 66 assignments, on 50 original diagrams, are not ruled out by this recognition theorem.

## 1. Exact marked finite search

The input is the literal concatenation of the four archived JSONL parts of the actual fixed-projection-minimum bank cofrontier roster:

* `poincare-r03-actual-fixed-projection-minimum-four-pair-bank-cofrontier-and-annular-pruning-replay-output-part-1.jsonl` (the initial 13 lines);
* the same stem with parts 2, 3, 4 (20, 23, 22 lines respectively).

The first 77 lines are exactly the marked original residual diagrams and their candidate pools; the final line gives the 77/129 totals. These are the same four input parts used by the previous portable planar-tree finite derivative.

The untouched replay is `poincare-r03-actual-successive-planar-through-circle-smoothing-four-pair-minimum-replay.js`. It takes the concatenated input as the parameter INPUT (and emits ordinary JSONL through console.log). It reconstructs the actual source boundary-graph occurrence model using the same old marked square and endpoint-sector charts, keeping the high/low copy of every internal face, every actual external piece, and every marked individual seam index. At a through germ the four ordered face rays and four actual quadrant seams are explicitly checked against the input marks. It maintains three disjoint partitions: current planar face copies, their current side-piece nodes, and actual current bank components. No seam occurrence is erased until its own through germ is chosen; every other seam is retained with its separately updated endpoints. Repeated face identifiers at later steps are rejected, even where they were formerly different.

At each step and each of the two local choices:
1. require four distinct **current** face copies; require the two opposite bank sectors to be different actual bank components, at least one genus one;
2. require the two paired circle identifications to leave positive remaining face rim counts;
3. for each joined genus-one bank test that every actual updated cofrontier component is planar, using the subgraph on internal side nodes, and that its chosen actual seam edge is a nonbridge of the complete closed boundary graph;
4. the finite update deletes exactly the four designated old through seam edges and identifies the four indicated node pairs across cutoff and joined sectors; merges the two bank labels; replaces the two pairs of faces by their genuine joined planar copies with the exact new rim counts.

By the cited actual smoothing theorem, each successful step meets the physical hypotheses of the corresponding local cut-system operation in the **same** \(C\). In particular no topological re-creation of the old target projection after smoothing is needed. The new bank is known, and the meridional marker for a later step is freshly certified on its actual cofrontier, not merely inherited as a formal statement. The replay also verifies every updated bank graph is connected with its expected genus, every current face has exactly two side nodes of the true rim size, and all old external side nodes and their incidences are preserved. These checks are independent consistency checks on the marked update, not a substitute for its topological proof.

Once all through circles have been removed, the actual disjoint proper planar cut system has the stipulated known bank types. For explicit checking the replay requires its connected dual graph to be a tree, and after deleting all actual disk interfaces checks the necessary rank relation \(\sum(b-2)=1-g_0\) in each remaining component, where \(g_0\) is the number of known ball vertices there and the sum is over its non-disk true planar interfaces, with actual rim counts \(b\). Both checks hold on all fully successful sequences in this finite run. The portable theorem therefore gives a known ball, independent of these additional checks. Failure to find a sequence is only failure of this sufficient recognition procedure; the replay never asserts impossibility.

## 2. Exact counts and archived marked witnesses

| Actual through circles in the initial row | Rows tested | Rows with a successful sequence | Local attempts | Valid updates | Complete successful sequences |
|---|---:|---:|---:|---:|---:|
| 1 | 11 | 11 | 22 | 21 | 21 |
| 2 | 29 | 3 | 96 | 46 | 24 |
| 3 | 18 | 2 | 264 | 177 | 96 |
| Total | 58 | 16 | 382 | 244 | 141 |

There were **zero** invalid updated boundary-graph states and **zero** terminal mismatches in this run. Sequence counts include different orders and choices; they are not counts of inequivalent topological realizations. Every tested row has an output record containing its original code and row, types/levels/q choices, initial node copies, genuine face copies, actual seam indices and cyclic through occurrences, exact counts and its first successful sequence (or null). The witness includes the actual opposite bank selection, individually marked meridional checks, the four erased genuine seams, face/node/bank partitions after each operation, and the final known-bank/face and disk-cut component registry. Thus one can check the literal corresponding actual cuts, not only a total number.

The exact six output parts of the replay carry respectively 10, 8, 10, 10, 10, and 11 JSONL lines (the last one includes the aggregate summary). Their basename stem is `poincare-r03-actual-successive-planar-through-circle-smoothing-four-pair-minimum-replay-output-part-` and parts 1 through 6 have suffix `.jsonl`. Concatenating them in that order recovers all 58 marked row records followed by the exact aggregate object.

Combining with the preceding exact no-through planar recognition gives:

| Register | Recognized marked assignments | Complete recognized original diagrams |
|---|---:|---:|
| Prior no-through planar trees | 47 | 23 |
| Successive planar smoothing, mixed rows alone | 16 | — |
| Combined | 63 | 27 |
| Still outside this sufficient combined recognition | 66 | 50 |

The four additional complete original codes are

    (0(0(1(1())))2(3(3(2()))))
    (0(1(2(2())))0(1(3(3()))))
    (0(0(1(2())))3(2(1(3()))))
    (0(0(1()))1(2(2())3(3())))

Here completeness of an original code means **every** still-supplied marked assignment of that code is recognized by one of these actual results, not that all formal assignments before necessary filtering were actual. This is an exact larger finite source-recognition branch under a supplied actual four-pair no-triple minimum chart. It does not show that arbitrary \(Q\) admits such a chart or that any of the remaining rows exists. \(\square\)