# The actual three- and four-crossing reordered integral relative cut pairs have a complete marked ribbon and complement roster

R628 — genuine finite lower-surface classification, prior to actual upper meridian-pocket occurrence. Let two supplied actual embedded oriented joining arcs from x to y in the genuine closed oriented genus-two lower surface have the same integral relative class and actual minimum geometric interior intersection \(n=3\) or \(4\) rel the two individually marked endpoints. Suppose their crossing order is **not** the same. Name the crossings \(1,\ldots,n\) in order along the first arc, and record the permutation in which the second arc encounters them. Normalize the first oriented crossing sign to \(+\) for reporting (for an actual negative first sign, reverse all oriented signs and the cuff-walk orientation convention in the following table; this is a description, not an isotope or a change of the actual covering). Then there is exactly one permitted n=3 signed-permutation ribbon row and six permitted n=4 rows, as listed below, with exactly eight complementary component allocations in each list (at the level of cuff partitions and genera). The statement is complete as a **necessary** actual lower ribbon-and-complement roster. It does not identify actual relative arc isotopy classes from these data, assert any upper opposite meridian-sheet occurrence, or prove that arbitrary higher crossing permutations are excluded.

## 1. Reduction of all permutations by actual cumulative heights

Use the [arbitrary-order height-compatible theorem](poincare-r03-every-actual-integral-relative-branch-cut-match-has-a-height-compatible-crossing-permutation-and-an-exact-two-genus-complement-budget.md). Each actual crossing is a directed unit step between integer heights, determined by its actual sign and the preceding cumulative signs along the first arc. The second actual order must traverse these same labelled directed height-edges from height zero, encountering each at precisely its prescribed incoming height. A sign sequence with at most one switch has a unique such trail, which is the common order. Thus for n=3, initial sign +, only \(+-+\) can reorder; its positive steps 1 and 3 have the same directed height edge \(0\to1\), while step 2 goes \(1\to0\). The only reordered trail is \((3,2,1)\).

For n=4 and first sign +, the only sequences with more than one switch are \(++-+, +-++, +-+-, +--+\). For \(++-+\), step 1 is the unique ascent \(0\to1\); steps 2,4 are the two possible ascents \(1\to2\) separated by the unique descent 3. The reordered trail is \((1,4,3,2)\). For \(+-++\), steps 1,3 are the two ascents \(0\to1\), step 2 is the descent back to zero, and step 4 is the terminal ascent \(1\to2\). Step 4 cannot be taken before the descent and second \(0\to1\) ascent have been used, since there is no outgoing directed edge at height two. The reordered trail is \((3,2,1,4)\). For \(+-+-\), positive steps 1,3 are both \(0\to1\) and negative steps 2,4 both \(1\to0\), so there are four alternating trails, three reordered: \((1,4,3,2),(3,2,1,4),(3,4,1,2)\). Finally for \(+--+\) the two genuine height excursions \(0\to1\to0\) and \(0\to-1\to0\) must each be traversed as its two distinct directed steps, and they may be interchanged; the reordered trail is \((3,4,1,2)\). This proves exhaustiveness of the signed-permutation list without relying on a sampled search.

## 2. The actual directed cuff walks

Write \(m=n+1\), use positive integers \(1,\ldots,m\) for the first arc's consecutive directed edges, and \(m+1,\ldots,2m\) for the second arc's consecutive directed edges in its own traversed order. The negative is the reverse traversal. Use the real consistently oriented cuff-walk rule: after traversing an edge, reverse its outgoing halfedge at the next vertex and take the cyclic predecessor. At a genuine crossing use the actual positive order \((a_+,b_+,a_-,b_-)\) or negative order \((a_+,b_-,a_-,b_+)\); at each labelled endpoint use its real cyclic pair. This was derived for arbitrary order in the height theorem. For each row below assign the cuff indices in the displayed order, starting at zero. The signed difference \(D=\sum A_i-\sum B_j\) has the displayed integer coefficients in these oriented cuff cycles (unique up to a common constant).

For n=3, the one row is:
\[
\begin{array}{c|c|c|c}
 B\text{ order}&\text{signs along A}&\text{actual cuff walks in order}&
 \text{coefficients}\\ \hline
 321&+-+&
 (1,8,-4,-5),\,(-1,5,-3,7),\,(2,-6,4,-8),\,(-2,-7),\,(3,6)&
 (0,-1,1,0,0).
\end{array}
\]
The genuine N has five boundaries and genus zero. Its two literal bigon cuff indices are 3 and 4.

For n=4 the six rows are labelled I--VI as follows:
\[
\begin{array}{c|c|c|c|c}
 \text{row}&B\text{ order}&\text{signs}&g_N&
 \text{cuff coefficients}\\ \hline
 I&1432&+-+-&0&(0,-1,1,0,-1,0)\\
 II&1432&++-+&0&(0,-1,1,2,1,1)\\
 III&3214&+-+-&0&(0,-1,1,0,0,-1)\\
 IV&3214&+-++&0&(0,-1,1,0,0,2)\\
 V&3412&+-+-&1&(0,-1,1,1)\\
 VI&3412&+--+&0&(0,-1,1,0,-1,-2)
\end{array}
\]
Their ordered actual cuff walks are:
* I: \((1,7,5,-10,-2,-6),(-1,6),(2,-9,4,-7),(3,9),(-3,10,-5,8),(-4,-8)\). The literal bigon cuffs are 1,3,5.
* II: \((1,7,-4,9,-2,-6),(-1,6),(2,10,-5,-7),(3,-8,5,-10),(-3,-9),(4,8)\). The literal bigon cuffs are 1,4,5.
* III: \((1,9,5,-10,-4,-6),(-1,6,-3,8),(2,-7,4,-9),(-2,-8),(3,7),(-5,10)\). The literal bigon cuffs are 3,4,5.
* IV: \((1,9,-4,-6),(-1,6,-3,8),(2,-7,4,10,-5,-9),(-2,-8),(3,7),(5,-10)\). The literal bigon cuffs are 3,4,5.
* V: \((1,9,3,7,5,-10,-2,-8,-4,-6),(-1,6,-3,10,-5,8),(2,-9),(4,-7)\). The literal bigon cuffs are 2,3.
* VI: \((1,9,3,-6),(-1,6,4,8),(2,-9),(-2,-8,5,-10),(-3,10,-5,-7),(-4,7)\). The literal bigon cuffs are 2,5.

These are genuine cuff walks derived from the actual graph rule. They can be checked by looking up each directed edge's terminal vertex in the corresponding B order and taking the cyclic predecessor of its reversed halfedge. Each listed row uses exactly once every directed edge side. Checking the coefficient combination on each positive A edge gives +1 and each positive B edge −1, hence the literal signed graph-cycle identity. Counting boundaries then gives the stated genus via \(b_N=n+2-2g_N\). For example in the important row VI, the first walk starts on A's first edge, uses the fourth positive B edge \(9\) (from crossing 1 to 2), then positive A edge 3 (from crossing 2 to 3), then reverse B edge 6 (from crossing 3 back to x); the four prescribed predecessor choices give precisely that cycle. Its p=0; the two literal bigon walks \((2,-9)\) and \((-4,7)\) have p=1 and p=−2 respectively. All other cuffs in that row have four-edge walks.

For independent auditing, the exact finite replay [actual reordered three/four crossing ribbon and complement classifier](poincare-r03-actual-three-four-crossing-reordered-branch-cut-ribbon-and-complement-replay.js) enumerates every nonidentity B permutation and every sign assignment, constructs the literal cuff walks by the physical halfedge predecessor, solves the exact integral edge coefficient equations, and independently checks equality with the genuine height-compatibility test. The replay then enumerates all grouping possibilities of §3, not just a list of cuff cycles from the final rows. It checks 40 reordered sign-permutation inputs at n=3 and 368 at n=4; the exact height/cuff-span survivors are 2 and 12 including the two global orientation conventions. All these surviving signed-permutation rows have at least one permitted complement allocation at the stated necessary level. Including only positive first sign, the final row counts are 1 and 6, and the actual complement allocation counts are 8 and 8. This finite replay is an audit of the exhaustive height argument and literal cuff/partition calculations; it does not substitute computation for the real complement constraint.

## 3. Complete genuine complement allocations

Use the exact marked complement rule of the height theorem: coefficients must be constant on all cuffs attached to each actual complementary component, and, writing \(g_C\) for total complementary genus, d for grouping cost \(b_N-k\), one has \(g_N+g_C+d=2\). Every literal two-edge bigon cuff must either attach to a positive-genus singleton or be grouped with other cuffs; otherwise an actual disk and its genuine lobe-side wedge give a removable relative or interior bigon. These are the only necessary restrictions used for the roster. For d≤2 the possible grouped components (ignoring the remaining singleton cuffs) are none, one pair, one triple, or two disjoint pairs. Each group must have equal displayed coefficients, and the total genus budget \(2-g_N-d\) is distributed among the true complement components with the stated positive-genus requirement on singleton bigon cuffs. This is a finite exhaustive partition problem with no hidden numeric bound.

For n=3, the only repeated coefficient class eligible for a grouping is \(\{0,3,4\}\), all of coefficient zero; 3,4 are the two bigon cuffs. The eight possible genuine allocations are exactly:
1. With d=0, cuffs 3 and 4 each attach to a singleton once-punctured torus, and the other three cuffs each to disks.
2. With d=1, group \(\{0,3\}\) as an annulus and give singleton 4 genus one, all others disks; or group \(\{0,4\}\) as an annulus and give singleton 3 genus one, all others disks.
3. With d=1, group \(\{3,4\}\). The one unit of genus may lie in that same grouped component (a genus-one two-boundary surface), with all others disks, or that group is an annulus and exactly one of singleton cuffs \(0,1,2\) has genus one, all others disks. These are four allocations.
4. With d=2, group all \(\{0,3,4\}\) into a genuine genus-zero three-boundary surface, and cap singleton 1 and 2 by disks.
There is no further grouping of equal coefficients available; the two single-boundary bigon disk exclusions and genus budget force precisely the above list.

For the n=4 rows the following compact list is complete. Every singleton or group not explicitly given in an entry is a singleton disk.
\[
\begin{array}{c|l}
 \text{row}&\text{non-disk actual complement components}\\ \hline
 I& \{1\}\text{ punctured torus},\,\{3,5\}\text{ annulus};
       \quad\text{or }\{1,4\},\{3,5\}\text{ annuli}\\
 II&\{1\}\text{ punctured torus},\,\{4,5\}\text{ annulus}\\
 III&\{5\}\text{ punctured torus},\,\{3,4\}\text{ annulus};
       \quad\text{or }\{1,5\},\{3,4\}\text{ annuli}\\
 IV&\{5\}\text{ punctured torus},\,\{3,4\}\text{ annulus}\\
 V&\{2,3\}\text{ annulus}\\
 VI&\{2\},\{5\}\text{ punctured tori}
\end{array}
\]
Indeed rows I--IV have three literal bigon cuffs and g_N=0. With d=0 genus two cannot accommodate three singleton bigons; with d=1 they require a grouped equal-coefficient pair of two bigon cuffs and one singleton genus-one bigon cuff (these are exactly the displayed first allocations). With d=2 the genus zero requires all three bigons grouped. The equal-coefficient table permits joining the remaining bigon to an ordinary cuff exactly in I and III, by the second displayed pair, and permits no triple of all three bigons of equal coefficient. In II and IV the remaining singleton bigon coefficient is unique, so d=2 is impossible. In V the true ribbon already has genus one, its two bigon cuffs share the same coefficient, and the remaining budget \(2-g_N=1\) forces their one annulus grouping and no complementary genus. In VI the two bigons have distinct coefficients, each unique among the cuff list, so they cannot be grouped at all. They must each carry a singleton genus-one complementary component, exhausting the budget and forcing d=0 and the other four caps to be disks. This proves each allocation analytically, as well as its exhaustion by the actual finite replay.

In particular the actual row VI has the following stronger geometric form, useful independently of arithmetic: N is the actual planar six-holed surface whose four non-bigon cuffs each bound their genuine complementary disk. Capping those four disks gives a genuine separating annulus containing the entire two-arc graph and both real marked points. Its two outside components are the actual punctured tori at cuffs 2 and 5. Their oriented annular boundary core classes are opposite, and their D coefficients differ by \(1-(-2)=3\). Thus the actual closed difference winds \(\pm3\) in that genuine annulus, notwithstanding the reordered four crossings and two sign switches. The four genuine cap disk coefficients are zero or minus one, neither equal modulo three to the shared outside coefficient \(1\equiv -2\). This extra exact marked information is retained for the subsequent upper-sheet analysis.

The roster controls actual lower signed graph types and allowable marked complementary genera; it is not a claim that the actual supplied opposite strengthened upper meridian-sheet chart realizes each of them or that higher crossing orders reduce to this finite list.