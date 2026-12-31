# One omitted root suffices for genuine near-full selected planar equality with one endpoint cycle and all negative paths contact-bearing

We construct a genuine planar two-family embedded arc arrangement with seven positive slit intervals and seven negative simple interval arcs, all fourteen physical tips forming a SINGLE alternating endpoint cycle. Select six of the positives, omit exactly the seventh. Every full negative arc has at least one ordinary selected positive-slit crossing; every such crossing is unique for its full negative arc and selected positive root, with no shared physical endpoint. Retaining all between-successive-selected-contact negative fragments and contracting the six selected positive slits gives the genuine simple embedded octahedron with k=6,e=12=3k−6 (eight triangular faces, no duplicates/digons/isolated vertices). Thus a strict graph bound cannot follow just from the physical local rules and a one-knot endpoint-cycle rule even with a near-full selected family k=b−1 and every opposite arc having some good selected contact. It remains NOT a construction with all seven roots selected, nor an actual threefold cover, coloring, source, nonbridge/all-pairs crossing-minimal chart, or Poincaré counterexample.

The starting local array is a particular explicit two-cycle row of the all-good six-root register @05:15:16, independently encoded below so this positive example does NOT depend on exhaustive enumeration, numerical counts, or even the exclusion theorem.

## 1. Exact actual starting octahedron with two endpoint cycles

Use the actual oriented octahedron as in
research/poincare-r03-seat4-R814-the-octahedral-equality-arrangement-is-a-genuine-planar-six-slit-local-countermodel-but-has-three-endpoint-cycle-components.md CURRENT @05:11:53.697938Z9898B.
Label vertices 0=A+,1=A−,2=B+,3=B−,4=C+,5=C−. Number the eight real triangular faces F0,...,F7 by the lexicographic triples
```
F0=(0,2,4), F1=(0,2,5), F2=(0,3,4), F3=(0,3,5),
F4=(1,2,4), F5=(1,2,5), F6=(1,3,4), F7=(1,3,5).
```
The oriented face order is A,B,C if the product of its coordinate signs is +1, and A,C,B otherwise. The actual counterclockwise disk edge rotations at v are respectively [2,4,3,5], [2,5,3,4], [4,0,5,1], [4,1,5,0], [0,2,1,3], [0,3,1,2]. These follow from the signed oriented sphere geometry already proved.

Use E(v,w) for the old edge port toward neighboring w on disk v, P(v,f) for a true positive slit tip in corner of face f at v, and T(v,f) for a distinct actual negative terminal port in that corner. Every T(v,f) below is unique, hence no further index necessary. Place the two P tips of each vertex and its true T ports in their corresponding face corners of the disk, in the following actual COUNTERCLOCKWISE order within that corner (empty corners have no tip or terminal port):
```
face 0: v0 [P(0,0),T(0,0)], v2 [T(2,0)], v4 [P(4,0)].
face 1: v0 [T(0,1)], v2 [P(2,1)], v5 [T(5,1),P(5,1)].
face 2: all empty.
face 3: v0 [P(0,3)], v3 [P(3,3),T(3,3)], v5 [T(5,3)].
face 4: v1 [P(1,4)], v2 [T(2,4),P(2,4)], v4 [T(4,4)].
face 5: all empty.
face 6: v1 [T(1,6)], v3 [P(3,6)], v4 [P(4,6),T(4,6)].
face 7: v1 [T(1,7),P(1,7)], v3 [T(3,7)], v5 [P(5,7)].
```
Join both physical P tips of each disk by its actual embedded positive slit. In the real face disks, connect these terminal port-to-tip pairs:
```
F0: T(0,0)→P(4,0), T(2,0)→P(0,0).
F1: T(0,1)→P(5,1), T(5,1)→P(2,1).
F3: T(3,3)→P(0,3), T(5,3)→P(3,3).
F4: T(2,4)→P(1,4), T(4,4)→P(2,4).
F6: T(1,6)→P(4,6), T(4,6)→P(3,6).
F7: T(1,7)→P(5,7), T(3,7)→P(1,7).
```
These are genuine disjoint pairs in each face disk: traverse its oriented vertex order and the reverse within each indicated disk corner, and each paired pair is adjacent on that actual four-socket cyclic face list. Draw each in its separate narrow face-boundary collar. No others are present in those faces. Retain all twelve original exterior edge strands.

On each disk orient its positive slit from its first tip in the next table to its second. Its two side lists read in that common endpoint direction are precisely R (counterclockwise) and L (clockwise), by the rotations and real corner orders above:
```
v0: tips P(0,0),P(0,3); R=[T(0,0),E(0,4),E(0,3)]; L=[E(0,2),T(0,1),E(0,5)].
v1: tips P(1,7),P(1,4); R=[E(1,3),T(1,6),E(1,4)]; L=[T(1,7),E(1,5),E(1,2)].
v2: tips P(2,1),P(2,4); R=[E(2,5),E(2,1),T(2,4)]; L=[E(2,0),T(2,0),E(2,4)].
v3: tips P(3,6),P(3,3); R=[E(3,1),T(3,7),E(3,5)]; L=[E(3,4),E(3,0),T(3,3)].
v4: tips P(4,0),P(4,6); R=[E(4,2),T(4,4),E(4,1)]; L=[E(4,0),E(4,3),T(4,6)].
v5: tips P(5,7),P(5,1); R=[E(5,1),E(5,2),T(5,1)]; L=[E(5,3),T(5,3),E(5,0)].
```
Connect corresponding side-list positions with actual disjoint inter-side cross-intervals, each crossing the positive slit once. This realizes the actual disk elementary routing and all exterior strands with no intersections among negatives.

Directly follow these actual matched paths (the vertex list records ordinary positive contacts):
```
P(0,0) → [2,1,4] → P(3,6);
P(0,3) → [3,5,1] → P(4,6);
P(1,7) → [3,0,5] → P(2,1);
P(1,4) → [2,4,0] → P(5,1);
P(2,4) → [4,3,1] → P(5,7);
P(3,3) → [5,2,0] → P(4,0).
```
The contact sign lists in these indicated directions are respectively (−,−,+), (−,−,−), (+,+,−), (+,+,+), (+,−,+), (−,+,−), using oriented positive slit then negative tangent (R→L positive, L→R negative). These paths use every actual socket/edge/terminal segment exactly once by the explicit table. They have all distinct contacts not containing either endpoint vertex, no extra negative circle, and their twelve middle fragments are exactly the original twelve edges. The literal endpoint union has one cycle on the six physical tips of positive vertices {0,3,4}, and another on the tips of {1,2,5}: follow the positive tip pairs at each vertex together with the above negative intervals. In particular the negative terminal T(0,0)→P(4,0) belongs to the first cycle, while T(0,1)→P(5,1) belongs to the second.

## 2. Actual single omitted-slit merger through one real selected contact

Take two terminal strands T(0,0) to P(4,0) in face F0 and T(0,1) to P(5,1) in face F1, which lie in the two DISTINCT actual endpoint cycles. Split each as before into a port-side stub ending at new interior point p or q and a tip-side tail ending at interior p' or q', with small removed open interval in between. Keep the other terminal strands literally unchanged.

The actual v0 disk gives a genuine clear connection between these face-terminal tail ends WITHOUT crossing any existing negative arc. In its R list, the gap between first and second ordinary sockets is the actual clear boundary interval between T(0,0) and E(0,4), lying in face F0 (see the exact real vertex corner orders). In its L list the corresponding gap is the actual clear interval between E(0,2) and T(0,1), lying in face F1. These two gaps are on opposite sides of the positive slit and bound the SAME genuine rectangular region between the first and second matched negative cross-intervals inside v0 disk. That region is an actual disk, containing the portion of the positive slit between the two successive ordinary contacts. It admits a genuine transverse path between interior points of the two gaps crossing the positive slit precisely ONCE and disjoint from all other old negative cross-intervals. This follows by using the same level-cross-interval chart, at a new intermediate level.

In each adjacent face, the selected terminal strand runs in its own narrow boundary collar and meets its true port next to our specified gap. From the free tip-side endpoint p' or q', take a short connector along a narrow neighborhood of that old terminal strand toward its port; one can bypass its new interior port-stub endpoint inside that neighborhood, staying on the side incident to the specified neighboring boundary gap, and then enter that gap. The old selected terminal was properly embedded; cutting out its short piece leaves its two disjoint boundary-to-interior stubs/tails, and their small face-side collars are clear of the other terminal. Thus this connector is genuinely disjoint from both stubs/tails except at its starting free endpoint and from all other old negative pieces. Use the actual v0 disk path between the two gaps and concatenate these real connectors with the retained tip-side tails. Round the small joins. This constructs a new genuine embedded full negative interval from P(4,0) to P(5,1), with exactly ONE ordinary selected positive crossing, at v0 between its first two old contacts. Its endpoints are on positive vertices 4 and 5, so the new selected contact at vertex0 is still good: unique and no shared physical endpoint. The new arc contributes no between-successive-selected-contact middle fragment.

The two port-side stubs at their original full negative intervals now terminate at the distinct new actual tips p,q. Insert a single new OMITTED positive slit from p to q: the sphere complement of the six pairwise disjoint embedded original positive intervals is connected, so there exists an embedded arc between these interior points avoiding all original positive slits and every old tip. It may cross the opposite negative arcs ordinarily; take it generic and transverse, avoiding all other physical tips and crossings. These ordinary contacts concern ONLY the omitted positive root, while the old selected physical negative union is unchanged apart from the described tails. This produces seven actual positive intervals and seven actual negative intervals, all fourteen tips correctly paired.

The endpoint graph has merged the two prior cycles: open each of those two cycles at its selected negative terminal segment, then connect the two old physical tips by the newly constructed negative arc and their two new stub ends p,q by the new positive slit. This is exactly one alternating cycle through both old cycles and the two new tips. No other alternating component remains. No negative circle is created: the two cut old negative paths now terminate at p and q, and their old tip-side pieces are the new simple interval joining the two old tips. All other negative intervals are unchanged.

## 3. The retained equality and strict scope

Select only the six old positive roots, leaving the new positive slit omitted. Each of the six old long negative intervals still has its exact three distinct original selected ordinary contacts, in their original order. The only changed old endpoints are now on the omitted positive slit, so none of those selected contacts shares a physical endpoint (the unchanged ends already passed the no-shared-tip guard). The added seventh negative interval has its one selected good contact at v0, proved above. Thus every negative interval has at least one selected ordinary contact and every selected contact is good. The old twelve middle fragments remain literally unchanged; if the omitted positive slit crosses one of them, this does not subdivide it as a fragment between consecutive SELECTED contacts (any intervening omitted-sheet contacts are not retained endpoints). The new one-contact negative interval has no retained middle fragment. Consequently the selected contracted embedded graph is exactly the original simple octahedron with its actual old signed edge rotation, k=6,e=12=3k−6. It has no duplicate or digon restrictions to check. This is genuine near-full k=b−1 selected-local equality and the full physical endpoint cycle is one.

One must NOT infer that the omitted positive root is necessarily a bridge or could be paired with another actual cut-tree omission in a genuine threefold cover, or that all retained negative/positive pairs meet (they plainly do not). No true sheet label, upper cover, source recognition, crossing-minimal source assumption, general quadratic forcing bound, or all-seven-root equality is claimed. The example is an exact local boundary/fragment obstruction to strengthening solely from these geometric socket/endpoint cycle conditions even with just one omitted root and no zero-selected-contact negative paths.

Independent hostile WHOLE requested particularly the two actual face terminal access paths to the corresponding v0 disk gaps and the one new good selected contact. No public or paid actions.