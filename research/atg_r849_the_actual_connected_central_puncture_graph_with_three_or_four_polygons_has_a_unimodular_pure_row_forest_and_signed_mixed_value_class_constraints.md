# R849 — Actual connected central puncture graph with three or four polygons: unimodular pure row forests and signed mixed-value restrictions

**Status:** Independently reviewed analytic/geometric proof under the stated actual hypotheses. No new Lean verification or new independent Poincaré proof claimed.

This is a genuine small-polygon signed-geometry restriction for the supplied no-singleton heavy star. It is complementary to the PR22 cut-tree contact lower bound and the new full-cap ribbon planarity. It neither declares arbitrary matrices realizable nor excludes every pure-pointed star. The old equality p=G−1 is independently eliminated entirely by the [actual cut-tree theorem](poincare-r03-seat4-R849-the-actual-star-central-contact-bound-is-strict-by-the-two-equality-cut-tree-geometries-and-the-integral-pure-row-lattice.md); the present signed constraints apply at arbitrary p when c=1 and f=3 or4.

## Actual setting and shared inputs

Use actual saturated one-section star in true irreducible simply connected nonstandard source Q, with real capped pure G+1-rim page of minimum genus G by all-slope two-group construction, actual local ball B', marked local unknot inverse J, and a real no-singleton regular base page. Actual p physical inside strands of central cuff j, every real sphere arc touches j. The original graph of ONLY central-return (j→j) arcs on the 2p true central physical punctures has c components, r edges, and f=r−2p+2c genuine near-end boundary polygons as in partner PR22 second theorem. The actual physical inside disks are binary relative to strand slots (no repetition of a physical strand within one disk). Assume c=1 and f∈{3,4}. NO actually touched noncentral unit weight: every physical noncentral strand has meridian time at least two. Where the actual central winding is used explicitly we assume it active; no inference that the center necessarily is active.

Use exact:
- Persistent PR22 head 060c255d0bf5d59677226620551eb81348ed54ca research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md blob f5a437de48f60613bf5570433fc050f99c5bb9c8 §§2–3 and central-contacts-in-a-star-of-page-arcs.md blob bd9096fd0e97bccb9a3ff1b0d286c770537952a5. Genuine pure central rows generate full integral cycle lattice of actual graph H; mixed runs in same disk lie in distinct connected H components.
- The [actual strengthened lifted one-active digon theorem, §2](poincare-r03-seat3-R848-the-actual-heavy-three-label-triangle-is-entirely-excluded-by-the-strengthened-lifted-two-edge-circuit-test-and-real-sphere-planarity.md). Every actual pair of physical puncture vertices of distinct labels, at least one active, admits no parallel sphere edges.
- True signed disk equation PR20 [free-tangle and section proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md), exact blob 675cc1f13f384163cb121aa8b47fcd088f0f6228. The physically positive oriented interval meridian basis of full inside exterior W gives [J]=Σ z_a[u_a]. Actual inside disk incidence row has sum z=1 for pointed D₀, 0 otherwise.

## 1. Exact pure row and mixed row budget

Since c=1, the PR22 directed interval graph H of components of the physical Λ has one vertex and p loops. Its true integral cycle lattice is Z^p. Thus the actual pure disk row matrix N₀ (rows from genuine disks containing ONLY central slots) generates Z^p, has rank p over all fields, and at least p actual rows. Every such disk has ≥2 slots, and its entire degree counts actual jj arcs. Since r=2p+f−2, for f=3 there are at most p pure rows; for f=4 at most p+1. The latter possibility p+1 would use all r=2p+2 arcs on pure disks of degree exactly two, i.e. every row even, contradict F₂ rank p. Thus exactly p actual pure rows, forming a p×p unimodular integer matrix (their actual row lattice equals Z^p). All are binary by the true repeat-sheet veto.

In a mixed disk every outside slot is separated from the next by at least one central slot, because every actual arc touches central j. Thus the genuine maximal central runs are in one-to-one correspondence with its outside slots. By PR22's true run-joining forest theorem distinct runs of one such disk must be in DISTINCT connected components of H; but H has just one vertex. Consequently every mixed disk has EXACTLY ONE outside slot. Write its number of central slots p_D; it is ≥1 and provides p_D−1 central-return arcs. This is actual disk geometry, not an arbitrary assumption of valence two.

Put e_p=Σ_pure(p_D−2) and e_m=Σ_mixed(p_D−1), both nonnegative. Counting ALL genuine jj arcs gives
                      e_p+e_m = f−2.
Full F₂ rank requires some odd pure row, hence e_p≥1.
- f=3: e_p=1,e_m=0. Exactly ONE pure row is a triple; all p−1 other pure rows are pairs. Every mixed disk has exactly one central and one outside slot (true full valence two).
- f=4: either e_p=1,e_m=1 (again exactly one pure triple and all other pure pairs; exactly ONE exceptional mixed disk of two central and one outside slots, all other mixed full valence two), or e_p=2,e_m=0. In the latter, one degree-four row with all other pair rows would be all-even and impossible, so precisely TWO pure triples and p−2 pure pairs; all mixed full valence two.

If the pointed disk D₀ were mixed, every pure row would have signed sum zero. Unimodularity of N₀ would force all central coefficients z_A=0. The unique outside physical interval a occurring in D₀ would then have z_a=1. Since its genuine time weight m_a≥2, it has another slot occurrence in a distinct mixed disk (each mixed disk has one outside slot). That disk is unpointed, so its signed equation, with all central coefficients zero, gives z_a=0, a contradiction. Thus D₀ is an actual pure row in all these cases, and every mixed disk has signed equation zero. This argument uses only the actual signed disk moment and the preceding row census, not any additional winding or potential premise.

## 2. Pure pair forest and exact signed values for one triple

Build a graph on the p physical central intervals with an edge for each of the actual pure pair rows. No loops, since each row binary distinct intervals. The pair rows are F₂ independent as a subset of the square unimodular N₀; their incidence rows are the actual unoriented binary edge rows over F₂. Thus this graph is a forest (any simple cycle, including parallel digon, would sum to zero mod2). If exactly t pure triples, its p−t edges give exactly t tree components, isolates included.

For the one-triple case (t=1, occurring at f=3 or f=4 first row) the graph is a TREE on all p physical central strands. Give it either bipartition sign vector η_A∈{±1}. Its p−1 pair rows generate the full integral kernel of the linear form Σ η_A x_A: this is seen by recursively subtracting the appropriate multiple of each leaf edge to eliminate that leaf's coordinate, then the final root coordinate is zero exactly when the form vanishes. The one triple row therefore has signed bipartition sum S∈{±1}, because the complete square pure-row matrix is unimodular (the quotient by the pair-row lattice is Z via that linear form).

If pointed D₀ is the triple itself, all pair rows have signed equation z_u+z_v=0. Thus z_A=t η_A with common integer t; the triple equation is tS=1, so t=±1. In particular ALL actual central coefficients are ±1.

If instead pointed D₀ is a true pair edge, deleting that edge splits the actual tree into subtrees A,B. Choose η signs so the first endpoint is +1 and second −1. All remaining pair equations homogeneous force z_x=s η_x in subtree A and z_x=t η_x in subtree B. Pointed pair gives s−t=1. Let L,M be the signed sums of η at the triple's physical vertices lying respectively in A,B (zero if absent); L+M=S=±1. The unpointed triple gives Ls+Mt=0. Therefore
                          s=M/S,        t=−L/S.
Since the three actual signs have total ±1, the possible magnitudes of {s,t} are exactly {0,1} or {1,2} (with permitted common sign choices/side interchange). This is a necessary actual signed-value profile, not a claim every placement of the triple's vertices is realizable in the actual page. The old physical pair-uniqueness/no-Berge-triangle constraints remain separate. Since the p pure disks include a triple, they use at least 2p+1 central slots; hence p m_j≥2p+1 and the actual central time weight satisfies m_j≥3.

For two pure triples (t=2) the pair forest has TWO components. When D₀ a triple, homogeneous pair equations give one signed coefficient variable per component. The actual two triple equations are a 2×2 system whose integer coefficient matrix (signed counts in each component) has determinant ±1 by the same leaf elimination lattice quotient. Thus the two magnitudes are bounded by three, and their gcd one (possibly one zero). When D₀ a pair, its removal splits one tree, producing three sign variables; the actual pointed pair fixes difference one in that split component, and the same 2×2 unimodular triple system with the resulting integral offset determines the other variables. We do not assert a smaller coefficient roster in that case here.

## 3. Genuine mixed value-class graph when all mixed disks are valence two

This applies to f=3 and the two-triple f=4 branch. Every mixed disk is genuinely unpointed and uses exactly one central interval A and one outside physical interval a, with the actual equation
                         z_a = −z_A.
Thus all initial actual mixed incidence partners of a fixed physical outside interval have the SAME indicated central signed value. Define an actual bipartite graph on the separate physical central intervals carrying a fixed integer value t and the physical noncentral intervals with z_a=−t, one edge per true mixed disk with those intervals.

If the actual central winding is ACTIVE, this graph is SIMPLE. Indeed two different such mixed disks with the same physical pair A,a have the two true page arcs respectively from A's ending puncture to a's starting puncture, and from a's ending to A's starting puncture. The same ordered physical puncture pair in the two disks gives actual parallel sphere edges between different old labels, forbidden by the exact one-active lifted circuit theorem. The same simplicity holds on the subgraph of active noncentral labels if center inactive; do not assert it for inactive-inactive pairs.

Each true outside strand in this graph has degree exactly its physical time m_i (ALL its real slots occur in mixed disks). Each true central strand A has degree exactly m_j minus its number of actual pure-disk incidences. Consequently in the active-center case for every integer t we have the exact integer value-class relation and simple adjacency degree bounds
            Σ_{A:z_A=t}(m_j−deg_pure(A)) = Σ_{a:z_a=−t} m_{i(a)},
            m_{i(a)} ≤ #{central A:z_A=t}  for each such actual outside a,
            m_j−deg_pure(A) ≤ #{outside a:z_a=−t}.
All outside weights are ≥2. Therefore if a central signed value class has only ONE physical member A, it must have ZERO mixed degree, i.e. deg_pure(A)=m_j. This is a genuine physical mixed-pair obstruction, not algebraic pairwise linking alone. In the one-triple tree case, in particular an actual leaf of the pair tree cannot occupy a singleton value class (its pure degree at most two and m_j≥3). The actual active-center equality and further value-roster restrictions may use this test separately from mere total slot count.

## 4. Exceptional mixed triple when f=4, D₀ pure triple

For f=4 one-pure-triple branch there is precisely ONE actual mixed disk with two central slots A,B and one outside a. Its actual equation is z_A+z_B+z_a=0. The outside strand has m_i≥2 real appearances, and every other mixed disk is valence two; no other exceptional disk exists. Thus it has a distinct ordinary mixed appearance giving z_a=−z_C for some central physical interval C, and hence
                            z_A+z_B=z_C.
If D₀ were the unique pure triple, §2 proved every genuine central z=±1. A sum of two such values is even, cannot equal ±1. Contradiction. Hence in the f=4 one-triple-plus-one-exceptional-mixed branch the actual pointed disk MUST be a PURE PAIR and its actual central coefficients obey the split-tree magnitudes {0,1} or {1,2}. No central active assumption is required for this particular signed obstruction (only actual outside weight≥2). No claim that all split-tree choices of A,B,C are forbidden.

These actual algebraic restrictions use the real complete PR22 integral cycle lattice, actual pure/mixed run placement and actual one-active parallel-edge veto. They do not declare an arbitrary numerical sign matrix realizable, force c=1 or f∈{3,4}, or yet exclude these branches for all p.
