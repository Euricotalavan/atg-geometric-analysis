# Six contacts on three rims with disk regions

Consider an actual pure planar bundle $X$ on $b\ge4$ rims with pseudo-Anosov punctured return. Use primitive full fillings whose time degrees are all nonzero. In the closed manifold $P\#Y$ take a separating summand sphere meeting just three filling cores, twice each. All other cores lie in the punctured $P$. Assume the six-punctured sphere is incompressible in $X$ and
$$
                         H_1(Y;\mathbb Z)\ne 0 .
$$
Replace the $b-3$ spare fillings by **their actual page caps**. Assume this replaces the punctured $P$ by an actual ball $B$, keeping the sphere and the punctured $Y$ (called $C$) fixed. Inside $B$ are the $b-3$ inverse sections $J$ with the marks for recovering $P$ upon adjoining an empty ball. The pages now are pairs of pants. Write $m_i>0$ for the absolute time degrees of the true meridians on the three remaining rims.

**Theorem.** Use saddle position as below. Suppose there are only arcs on each regular page and these cut the capped pair of pants into disks. Then $P$ admits a pure rational planar filling with at most $b-1$ rims. Unless the degrees in increasing order are $(1,1,2)$ the bound is $b-2$.

In particular this case is impossible in the [R829 minimum](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat2-R829_every_actual_planar_filling_containing_a_fixed_nonstandard_simply_connected_prime_has_a_reduced_hyperbolic_rational_chart_even_with_arbitrary_passive_factors.md) whenever $P$ contains the marked prime. No secondary extremum or specified order of the spectator is needed. This applies also when the cap manifold is $S^2\times S^1$. The disk hypothesis is on **all** regular levels in one saddle position. The proof constructs a new bundle for the actual marked link by [band completion](band-completions-in-a-ball-with-marked-sections.md). It does not require extending the old time over an extra true slope.

## 1. Degree and event bounds

Use [Thurston's general position theorem, Theorem 4 and remark](https://people.math.harvard.edu/~ctm/home/text/others/thurston/norm/norm.pdf#page=9) in the old bundle with transverse meridians. There are no centers or circle tangencies. The latter removal uses the closed transversal of the bundle. See the [boundary details](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f2817a2ca77f367431fb58a19318978fe35ba998/research/poincare-r03-seat2-R844_the_actual_saturated_ball_sphere_and_private_torus_admit_a_genuine_arc_only_morse_isotope_by_thurstons_boundary_general_position.md). We can straighten the ordered parallel families to linear meridians and take distinct saddle times. Every regular arc is essential in the **old** page. Its ends have opposite signs on the oriented punctured sphere and hence are on distinct boundary circles there. A parallelism into a rim would make the two peripheral elements based along this arc commute in a torus in $X$, contradicting injection of the six-punctured sphere group. There are four saddles by Euler characteristic. By the level hypothesis these are all two-arc switches, with four endpoint incidences apiece.

Use the [two-turn obstruction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/723299180ae43dfe9b98749c26e59d21a5cf7601/research/arc-periods-and-weighted-saddles.md) on each physical boundary circle of the punctured sphere. Between consecutive incidences at an endpoint following that circle, an unchanged essential arc cannot last two full turns. At exact equality use the outgoing and incoming smoothings at the saddle, which have disjoint representatives, including when the tracked endpoints differ. Each of the two physical circles of degree $m_i$ therefore has at least $\lfloor m_i/2\rfloor+1$ incidences. In particular
$$
           \sum_{i=1}^3 \lfloor m_i/2\rfloor\le5 .
$$

Use the interval exteriors on $B$ and $C$. There is one physical interval per label on each side, each contributing $m_i$ slots, by cutting its torus between the two meridians. Write $N=\sum_i m_i$. There are $N$ sphere arcs. The number of disks on the two sides satisfies
$$
     n_B+n_C=N-1,\qquad 1\le n_C\le\lfloor N/2\rfloor .
$$
The equality is by cutting the pair of pants. No disk on $C$ can have just one slot, since its single arc would be inessential even before the caps. At each event one side joins two disks and the other splits a disk. Thus $n_B$ varies, with two increases and two decreases. At a maximum,
$$
                   n_B\ge \lceil N/2\rceil .
$$
In particular $N=3$ is impossible.

## 2. Integral tests on actual disks

Orient all meridians by increasing time and coorient disks likewise. On either side the exterior is a genus-three handlebody by the disk products and saddle blocks. For every disk use its **row** $u$ of three slot counts, the intersection numbers with the physical meridians. Use the rows at all the regular stages together. Disk classes on the edges of the product graph generate cohomology, as the edges outside a spanning tree already give a coedge basis.

On $C$ the absolute gcd of the three-row determinants is the order of $H_1(Y)$, writing zero for infinite order. Indeed, restoring the interval tubes kills the meridians on first homology, as each tube meets the exterior in one annulus. The coedge basis evaluated on the three meridians is the transpose of the resulting presentation matrix. The order cannot be one.

On $B$ the meridians are an integral basis, because tube restoration gives a ball. The rows span rank three. Moreover **any** independent subset of rows must give a surjection onto the corresponding number of coordinates. Represent them by disjoint disks, taking separate regular times as needed. Cutting on them leaves a connected manifold by independence, so each has a dual loop crossing just that disk once. Thus every row is primitive, two independent rows have two-row minors with gcd one and every nonzero determinant has absolute value one.

A marked section has an integral coefficient vector $w$ in the meridian basis on $B$. Its intersections give
$$
                m\cdot w=1,\qquad u\cdot w\in\{0,1\}
                  \quad\text{for every row on } B .
$$
Here $m=(m_1,m_2,m_3)$, the row sum at one level. Since at least one section exists, $\gcd(m)=1$. A singleton disk (one slot) on $B$ must meet some section by old arc essentiality. If two singleton disks had the same label at the same time, each section through one would also have to meet the other. Even over the entire movie at most two labels can occur on singletons. Otherwise all section vectors are nonnegative, and the first equation and required occupancy force all three degrees to be one.

These are necessary tests. In the search, once the inside rows have full rank, solve the three basis equations for all eight zero-one right hand sides, keeping every vector meeting the other conditions. For each singleton row require that at least one possible vector meets it. We impose no assumption that arbitrary surviving vectors can be realized simultaneously.

## 3. Exact search

Run the [standard-library checker](check_three_rim_disks.py) from the repository root.

```sh
python3 research/check_three_rim_disks.py --show
```

Here are details to reproduce the enumeration, including the conventions for both sides.

* Sort $m$ and use consecutive names starting at zero for each rim's block of $B$ slots. In oriented rim order let $\tau$ be successor within a block. Write $\pi(x)$ for the slot whose start receives the arc from the end of slot $x$. The $B$ disks are the cycles of $\pi$. The complementary slot just after $x$ goes to the start of $\tau(x)$, so the $C$ disks have the cycles of $\pi^{-1}\tau$ with slot labels those of $x$. This gives both sets of rows. Reject outside fixed points and the wrong disk sum. Require every label to be incident to an arc to a different label. This is necessary since the graph on the three rims must be connected for disk regions, by collapsing the rims to vertices on the capped sphere.
* Start at a maximum of $n_B$. If $s\le2$ singleton cycles occur, then the sum of lengths in excess of two on all nonsingleton cycles is $N-2n_B+s\le2$. Independently rotate names on the rims to put each singleton first on its rim. Recursively take the least remaining name, make a cycle of length two through four with every ordered choice of other remaining entries, and repeat. Stop a branch if even two-cycles on the remaining names cannot attain the required lower bound. Test §2 and keep a lexicographic representative under independent rotations. These rotations commute with all the possible returns below.
* In moving names each saddle swaps two images of $\pi$. Use all unordered pairs $x,y$. Reject levels failing the same tests, going above the initial maximum or too low to regain it. Accumulate rows from the successive levels, testing independence minors throughout and possible section vectors once rank is three. After four steps require that rank. A full turn sends each slot to the initial position named by a rotation $R$ on its block, a single cycle by primitivity of the true meridian. Try every such choice. The needed last permutation is $R^{-1}\pi_0 R$. One switch changes only two images. Reject if the number of disagreeing images exceeds twice the number of remaining saddles.
* For each of the two endpoint types record events by slot. The marked ends are $x,y$ and the marked starts are $\pi(x),\pi(y)$ at the switch. A sheet without any event must have events in both its preceding and following sheets, indexed by $R^{-1}$ and $R$. In the standard one-turn coordinates the first event on the following sheet must be strictly earlier than the last on the preceding sheet. Otherwise the gap is at least two turns. This implements the strict test of §1. Finally discard the trivial outside quotient of §2.

There are 55 sorted triples in the degree bound, 49 after the gcd test. Omit $(1,1,1)$ as above. The checker generates 160 initial permutations. Sixteen completed walks passing the other filters have trivial outside quotient. The rest give the following counts, without quotienting by cyclic changes of the initial time.

| Degrees | Outside order (0 for infinite) | Walks | Selected disks |
|:---|---:|---:|---:|
| $(1,1,2)$ | 0 | 8 | 2 |
| $(1,1,3)$ | 0 | 8 | 3 |
| $(1,2,2)$ | 3 | 4 | 3 |
| $(1,2,3)$ | 2 | 4 | 3 |
| $(1,2,3)$ | 0 | 4 | 3 |
| $(1,3,5)$ | 0 | 4 | 3 |

## 4. From a record to marked surgery

The checker requires a certificate for **every** remaining walk, failing immediately if none is found. Try each of the four choices of cutting time. Advancing the cut one step moves the old first switch to the end with its names changed by $R^{-1}$. Take the number of disks in the table, requiring all disks of the level when selecting two. Test independence, occurrence of all three labels, and intersection exactly one with **every** possible section vector of §2. In particular these checks apply to the actual link with its multiplicities.

Write $S$ for the union of the chosen cycles in the new initial permutation $\pi_0$. Index a vertex of the band completion graphs by the slot just before its sphere arc. From vertex $x$ there is an edge to $\pi_0(x)$ labeled by the physical interval of $\pi_0(x)$.

* For a merger, $x,y$ belong to different cycles before the switch. For each of them follow its slot end backward. If it is not in $S$, apply $R^{-1}$ repeatedly until reaching $S$. Add the input edge between these vertices.
* At a split follow the starts of the two target slots forward. First take $R(\pi(x)),R(\pi(y))$, and apply $R$ again whenever the slot reached is unselected. If $v$ is the first selected slot, the foot at its start has vertex $\pi_0^{-1}(v)$. This gives the output edge.

Each iteration terminates since every block meets $S$. The checker tests connectivity and folds the two labeled graphs as in the band theorem. For example, one order-two record at $(1,2,3)$ uses $R=(1\,2)(3\,4\,5)$ in cycle notation. Its initial cycles are $(0\,1\,3),(2\,5),(4)$ and the successive switches are
$$
                      (0,4),\quad(1,3),\quad(0,5),\quad(1,5).
$$
Select all three initial disks. The two input pairs are $(0,4),(0,5)$ and the two output pairs are $(4,3),(3,2)$. In the input graph the single identified vertex $0=4=5$ has incoming edges of the same third label at $4,5$, identifying $2$ with $4$. Continuing the folds gives all vertices, and the output test works as well.

By band completion we can now recover the actual marked $J$ on a disk or an annulus book in the sphere formed from $B$ and an empty ball. Drilling its components adds $b-3$ rims. The given slopes recover $P$, proving the theorem.
