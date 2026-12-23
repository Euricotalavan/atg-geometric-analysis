# An actual genus-two meridional carrier has a six-type marked piece graph

Use the supplied genuine two-contact cuff, twisted original bank, and original distance \(d=3\). Suppose a connected orientable genus-two surface in the actual cuff exterior has a positive number of actual meridian rims and injects on \(\pi_1\) there. Then its capped orbifold surface injects and its genuine connected double lift has a position with the marked piece graph below. The six alternatives are necessary combinatorial-geometric types, not existence assertions.

## 1. The input really lifts, and every physical piece has a cost

A capped genus-two orientable surface is nonspherical. Use the [actual discal compression and child preservation](poincare-r03-an-actual-meridional-surface-obeys-a-genus-and-boundary-complexity-gate.md), §§1–2. If its actual orbifold injection failed, a zero-cone disk contradicts the original exterior injection. A one-cone nonseparating compression would give a genus-one exterior-injected child with positive meridian count. A one-cone separating compression would give either two genus-one children or a genus-zero child along with a genus-two child. The positive-genus children have positive even counts and a genus-zero child at least four, from actual parity and the nondiscal rim condition. Every case is excluded by the [actual genus-one](poincare-r03-the-actual-two-contact-cuff-exterior-has-no-injected-meridional-genus-one-carrier.md) or [actual planar](poincare-r03-the-actual-two-contact-cuff-exterior-has-no-injected-meridional-planar-carrier.md) exclusion. Hence the actual capped surface and its connected double lift inject.

Use the [actual no-annular-piece position](poincare-r03-an-actual-injective-meridional-branch-lift-needs-no-annular-bank-pieces.md). Represent each pair of genuine cut pieces by the one in \(B_+\); a vertex is reflected-incident if this piece has any reflected seam rim. For such a vertex put \(c=u+2g-2\), where \(g\) is the genuine piece genus and \(u\) counts unreflected rims. For a vertex not reflected-incident give it weight \(-\chi\) of its piece. If the true branch count is \(2k\), the double lift has genus \(k+3\); exactly \(k\) reflected seams provide the old actual \(A\)-meridian rim incidences in \(B_+\). Euler additivity, just as in [the actual distance cost](poincare-r03-the-actual-meridional-filling-carrier-has-a-distance-cost-per-reflected-piece.md), now gives the exact equality
\[
                 \sum_{\rm reflected\text{-}incident}c
                      +\sum_{\rm other}(-\chi)=2 .
\]
The reflected-incident set is nonempty. A planar piece has \(u\ge4\), hence \(c\ge2\), and a genus-one one has \(u\ge1\), hence \(c\ge1\), by the exact marked exponential bounds at \(d=3\). A piece of genus at least two has \(c\ge2g-2\). Every other genuine piece has negative Euler characteristic, hence costs at least one.

## 2. The actual sewing graph

Form a graph with the indicated true paired-piece vertices and one edge for each actual pair of nonreflected seams, allowing loops. A reflected seam lies between a piece and its own mate, so in the quotient it folds that same vertex piece and does not join different vertices. A nonreflected seam and its mate identify two genuine boundary circles, so that edge contributes one unreflected rim at each end, with two at a loop. This is the actual quotient of the cut-surface graph after removing reflected loops; it is connected, since the quotient surface is connected and such loops cannot contribute connectivity between vertices. The \(B_+\) number of unreflected rim circles at any vertex is therefore its degree, with loops counted twice.

The exact sum of two leaves the following possibilities, with no additional vertices.

| Reflected-incident pieces, written \((g,u)\) | Other pieces | Actual graph |
|---|---|---|
| one \((0,4)\) | none | one vertex with two loops |
| one \((2,0)\) | none | one vertex, no edge |
| one \((1,2)\) | none | one vertex with one loop |
| two \((1,1)\) | none | one edge joining the two vertices |
| one \((1,1)\) | one once-punctured torus | one edge joining the two vertices |
| one \((1,1)\) | one pair of pants | one edge joining the vertices, with one loop at the pants vertex |

Indeed a cost-two reflected vertex exhausts the entire budget. Otherwise there are either two cost-one reflected vertices or just one and one other vertex of Euler characteristic \(-1\); an orientable proper piece of this characteristic with boundary is exactly a pair of pants or a once-punctured torus. The listed edge counts and loops follow from the actual degrees and connectivity. The table makes no claim about the number or isotopy classes of the reflected rims on any vertex.
