# R02: exact finite audit of the first native face chords in the conjugacy residual

In the actual simultaneous-conjugacy inverse-hexagon carrier, mark the original twelve directed edges \(e_1,\dots,e_{12}\) as in [the carrier](R232-hexagon-conjugacy-prototype-carrier-and-genus-two-replacement.md), and use [the exact residual orbit](R241-simultaneous-conjugacy-residual-is-one-marked-orbit.md) to normalize the actual word. This tests one genuine comparator compiler, not all competitors in the surface metric.

The real hexagonal disc and three quadrilateral discs have the four marked boundary lists
\[
 (1,11,9,7,5,3),\quad (2,-5,8,-11),
 \quad(-1,4,-7,10),\quad(-3,6,-9,12).
\]
Add their nine hexagon diagonals and six quadrilateral diagonals as native hyperbolic segments between existing face vertices. Interior crossings of diagonals are not used as additional routing sites in this compiler. A chord and either indicated face boundary path between its endpoints are homotopic **inside the actual disk**, so the exact old marked \(\pi_1(P)\) word of a chord is the product along that path. This uses a single real geometric arc, not an arbitrary voltage tied to endpoints. The same exact image is obtained on each factor by (2) of the carrier note. After collapsing the stated real spanning tree, the relevant original edge words in order are
\[
 (1,1,X,1,Y,1,U,1,ZX^{-1},U,Y^{-1},Z),
 \qquad U=XZ^{-1}YX^{-1}Y^{-1}.
\]
They give the inverse words on reversed arcs. The free symbols here belong to the actual carrier, whose inclusion in \(\Sigma\) is injective.

Assign **nominal integer cost**, distinct from hyperbolic length: one per original edge, two per quadrilateral chord, and the smaller boundary-edge count (two or three) per hexagon chord. The checker verifies that every closed edge/chord circuit of nominal cost at most fourteen, with trivial actual \(\Phi\)-image and nontrivial actual \(\pi_1(P)\)-word, after cancelling immediate edge inverses, represents the conjugacy class of \(c\) or \(c^{-1}\). In particular none of these candidates is an independent shorter same-kernel geodesic: all native realizations in these classes have actual length at least \(L\), regardless of all chord lengths. This does not bound the physical length of a nominal-cost \(15\) circuit, or a route that crosses several faces at points interior to edges.

**Completeness.** Every directed arc has cost 1, 2, or 3. On a cyclically reduced circuit of cost \(N\le14\) choose a starting vertex and a prefix whose cost is closest to \(N/2\), breaking a finite tie arbitrarily. The two paths from that starting vertex to the selected intermediate vertex are this prefix and the reversed remaining piece. At \(N=14\), their integer lengths differ from \(7\) by at most one because consecutive prefix costs differ by at most three; at \(N=13\), their lengths differ from \(6.5\) by at most \(1.5\); all smaller \(N\) only lower the needed maximum. Thus one path has cost at most seven and the other cost at most eight. Cyclic immediate reversals can be deleted first without changing conjugacy or increasing cost. The exact [independent hosted/Node checker](R251-simultaneous-conjugacy-low-cost-native-chord-audit.js) enumerates both path lists from every one of the six starting vertices. It joins two endpoints only if the terminal vertex and **both noncommutative reduced voltage words** are equal, the combined cost is within budget, and the two reduced actual carrier words differ. It then discards cyclic edge backtracks and deduplicates cyclic orders with simultaneous reversal and orientation inversion of arc names. Exact replay:
\[
 \begin{array}{c|r}
 \text{original-edge order at cost 12} & 1\\
 \text{original-edge orders at cost 14} & 12\\
 \text{native chord orders at cost 14} & 66
 \end{array}
\]
Every row has the same cyclically reduced \(X,Y,Z\) conjugacy/coinverse class as \(e_1\cdots e_{12}\); no other costs appear. Chord orders of cost twelve or thirteen do not even appear.

Thus simple intraface whole-vertex chords do not supply the missing comparator at the first two nominal cost levels. More expensive nominal orders could still have smaller realized lengths in a nonuniform hyperbolic chart; crossings at interior stations, or suitable distance-changing alternate metrics, also remain outside this audit.

Replay: `node research/R251-simultaneous-conjugacy-low-cost-native-chord-audit.js`.
