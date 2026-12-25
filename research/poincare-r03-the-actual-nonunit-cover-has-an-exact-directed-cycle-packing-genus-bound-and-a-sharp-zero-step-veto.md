# The actual nonunit cover has an exact directed cycle-packing genus bound and a sharp zero-step veto

Keep the full supplied hypotheses and marks of the [actual nonunit pN-cover theorem](poincare-r03-the-actual-general-nonunit-opposite-lid-has-a-complete-bipartite-meridional-cover-and-a-two-girth-genus-bound.md): \(p\ge3\) odd, \(N>1\), coprime, both true foot units, actual four-holed interface injected into the supplied handlebody, and original an integral homology sphere. The actual nonunit residue is \(s\bmod N\) from the two ordered H-side rim columns. Retain its genuine R-piece graph with ordered steps \(q,-1\bmod p\) and H-piece graph with steps \(1-s,s\bmod N\).

For \(n\ge2\) and two specified steps \(r,t\bmod n\), keep a directed **multigraph** on \(\mathbb Z/n\): at every vertex there is one edge of each actual type, even if the destinations coincide. Let \(C(n;r,t)\) be the maximum number of pairwise edge-disjoint directed simple cycles which use at least one nonloop edge. This maximum is an exact finite register (§1 below). Put \(C_R=C(p;q,-1)\) and \(C_H=C(N;1-s,s)\). Then

\[
 \boxed{\quad g(\rho)\ \ge\
        \left\lceil {2pN+1-NC_R-pC_H\over2}\right\rceil .\quad}
\]

This improves or equals the prior two-girth bound. In particular if \(NC_R+pC_H<pN\), the actual \(Y\) and its actual opposite \(X_H\) cannot both be Heegaard Floer L-spaces.

If \(s=0\) or \(1\bmod N\), then \(C_H=1\), exactly. In this zero-step sector the two actual L-space sides are impossible for **every \(N\ge3\)**. At \(N=2\) the only necessary surviving foot residues for two L-space sides are \(q=2\) or \(q=2^{-1}\bmod p\), with the actual signed lens mark \(\delta=+1\) of the general signed charge theorem. These are exclusions or necessary tests in the supplied chart, not a realization or classification of the remaining knots.

## 1. An exact finite maximum from the true directed multigraph

The two labelled steps define two distinct outgoing edges and two distinct incoming edges at each vertex, with multiplicities. At each vertex choose one of the two bijections between its incoming and outgoing edge sets. The \(2^n\) choices on all vertices produce permutations of the actual \(2n\)-element directed edge set, with a successor being the chosen outgoing edge at the current edge's target. Count the permutation orbits containing a nonloop edge, and maximize over the choices. This integer is exactly \(C(n;r,t)\).

For one direction, every orbit is a directed closed edge-simple trail; if it contains a nonloop edge it contains a directed simple cycle of length at least two. Indeed remove self-loops and then split the resulting closed walk at repeated vertices, keeping a cycle using nonloop edges. Distinct orbits use disjoint edges. For the other direction, take any collection of pairwise edge-disjoint directed simple cycles of length at least two. At every visited vertex reserve the incoming-to-outgoing successor pair prescribed by each cycle. The reservations conflict neither on incoming nor outgoing edges. The unreserved incoming and outgoing counts agree at each vertex; complete their bijection arbitrarily. Each reserved cycle is an entire orbit of the resulting permutation. Therefore the maximum orbit count equals the maximum nonloop simple cycle count. No drawing or realizability of a particular matching of arcs on an old cut sphere is assumed by this finite procedure.

## 2. Apply the packing to the actual Seifert disks

In the actual connected covering comparison of the nonunit theorem, choose the genuine degree-one lifted minimum-genus Seifert surface and its true core extension, with the actual \(2pN\) interval cuts and no trivial intersection circles, exactly as in its §3. A disk boundary in any one R- or H-piece spends actual K-intervals. It spends at least two: one is ruled out by the true boundary-incompressibility of the actual lifted S, while none would give a removed trivial circle. Its disk orientation runs each of its K-intervals coherently with the one oriented surface boundary. Its intervening chords stay on the indicated actual S-faces. Thus each such boundary is a genuine directed closed trail of the marked multigraph of that piece.

Crucially its edges are all distinct, not merely distinct words or sheet labels. The whole Seifert surface boundary runs exactly once around the one embedded inverse core \(K\); every actual plate interval between the four physical sphere punctures occurs on that boundary once. Cutting the surface assigns the interior of each such interval to exactly one surface component. So different disk boundaries use pairwise disjoint physical edges. In the R-pieces there is no loop edge; in the H-pieces both types cannot be loops since their sum is one modulo \(N>1\). A trail of length at least two with only loop edges would therefore repeat the unique loop at its vertex, which is impossible. Each disk consequently supplies a nonloop simple cycle of the actual directed multigraph, and the supplied cycles from distinct disks are edge-disjoint. There are at most \(C_R\) and \(C_H\) disks in the respective piece types. Their counts over the real \(N,p\) pieces are at most \(NC_R+pC_H\); the same Euler characteristic computation subtracts the \(2pN\) interval gluings and gives the stated inequality. Since the lengths of the nonloop cycles are at least \(d_R,D_H\), respectively, the two previous girth floor bounds also hold for these cycle counts. The positive \(+pN\) actual connected-sum L-space slope would require \(g(\rho)\le(pN+1)/2\) by the actual cone argument in the prior theorem, giving the announced strict veto.

## 3. Exact zero-step consequences

If \(s\equiv0\) or \(1\bmod N\), one H-type is a sole self-loop at each vertex and the other type is the step \(1\). In any nonloop directed simple cycle all \(N\) of the step-one edges must occur, since after removing loops the lone nonzero step runs cyclically through every vertex. That directed \(N\)-cycle exists and consumes the entire nonloop edge set. Consequently \(C_H=1\), not merely a bound by \(\lfloor2N/N\rfloor=2\).

The real R-girth is at least three, as proved in the actual nonunit theorem. For \(N\ge4\),
\[
 NC_R+p\le N\lfloor2p/3\rfloor+p\le 2pN/3+p<pN .
\]
For \(N=3\) the actual \(\gcd(N,p)=1\) gives \(3\nmid p\), so \(3\lfloor2p/3\rfloor<2p\) and again \(3C_R+p<3p\). This excludes two L-space sides in all claimed zero-step sectors (there need not be a unit compression, and the interface is still assumed injected).

At \(N=2\) every residue is zero-step. If \(d_R\ge4\), since the actual \(p\) is odd, \(2C_R+p\le2\lfloor p/2\rfloor+p<2p\). Thus a possible two-L-space comparison requires \(d_R=3\). For \(p>3\) this closed three-step walk necessarily uses both types: either \(q\equiv2\) or \(2q\equiv1\bmod p\). For \(p=3\) the actual coprime foot conditions already give \(q=2=2^{-1}\). The [true signed quadratic linking register](poincare-r03-the-actual-general-opposite-lid-charge-has-a-signed-quadratic-linking-register.md) gives \(2(q-1)^2\equiv\delta q\bmod p\). Substituting either allowed \(q\) and multiplying by a unit if necessary gives \(\delta\equiv1\bmod p\). Since \(\delta=\pm1\) and \(p\ge3\) is odd, it is precisely \(+1\) in that actual signed comparison. We do not claim two-L-space examples on those necessary surviving rows.