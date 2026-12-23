# Actual pants-bank cusp packing bounds the total of the old core slopes

Use the genuine hyperbolic reflection double of the marked maximally pared handlebody in [the core/span graph theorem](poincare-r03-weighted-pared-double-short-slope-graph-and-pants-cusp-bounds.md), §§1–2. Thus the full original opposite meridian cut is a true pants system on the genus-\(g\) positive surface, and the geodesic half has one complete totally geodesic thrice-punctured sphere for each actual remaining pant. There are \(2g-2\) pants and \(3g-3\) old core slopes; their dual graph has one edge per actual annular pared seam, including loops when both banks meet the same pant.

For any simultaneously embedded horocusp packing of this reflected double, let \(L_e>0\) be the length of the old core slope on the actual cusp of seam \(e\). Then the edges with \(L_e>2\) form a matching without loops, at most \(g-1\) of the old core slopes have length above \(2\), and
\[
                  \sum_e L_e\le 6g-6.
\]
When equality is allowed by the packing, either all actual banks have length \(2\), or every pant has bank lengths \((4,1,1)\) with the length-\(4\) edges a perfect matching. The lengths here are those of the chosen cross-sections, not a statement about separately maximizing each cusp.

## 1. Two physically distinct banks on the same pant

Each actual bank horocycle has length exactly \(L_e\), since in the marked strip the core translation is parallel to the geodesic boundary plane and the bank is its horocyclic line quotient. This remains true if two banks of one pant happen to address the same three-dimensional cusp. The corresponding embedded cusp neighbourhoods on the pant have disjoint interiors. One can see this directly on its geodesic plane: the chosen disjoint three-dimensional horoballs cut disjoint horodisks there. An intersecting horoball must be fixed by reflection through the plane, because its reflected horoball is another member of the actual packing and has overlapping interior if the plane meets its interior. Its centre is therefore on the ideal circle of the plane. The two chosen distinct pant ends thus have distinct labelled horodisk lifts even when both are incident to the same torus cusp of the double.

In the double-of-an-ideal-triangle model of that complete thrice-punctured sphere, put the two labelled ends at \(\infty\) and \(0\) and the third at \(1\). The cusp translations in the upper-half-plane coordinates are \(z\mapsto z+2\) at \(\infty\) and its conjugate by \(z\mapsto -1/z\) (up to inversion) at \(0\). The translation length at height \(t\) is \(2/t\). Thus the height of the first bounding horocycle is \(2/L_i\), and the Euclidean diameter of the disk tangent at \(0\) is \(L_j/2\): the latter follows by applying \(z\mapsto-1/z\) to a horizontal line of height \(2/L_j\). Disjoint interiors require \(L_j/2\le 2/L_i\), or \(L_iL_j\le4\). This comparison is between the two actual cross-sections, not two independently chosen cusp scales. The same normalization gives each individual length at most \(4\), as in the exact one-bank comparison in the graph theorem.

## 2. Total and exact equality

Let \(x\) be the largest of the three lengths on a pant. If \(x\le2\) their sum is at most \(6\), with equality only for \((2,2,2)\). Otherwise the two other lengths are each at most \(4/x\), and \(2<x\le4\). Consequently the sum is at most \(x+8/x\le6\), since \((x-2)(x-4)\le0\). Equality in this case requires \((4,1,1)\). In particular no two banks of length above \(2\) meet a pant, and a loop edge cannot have length above \(2\) because it contributes two banks of the same length. The length-above-\(2\) edges therefore form an actual graph matching and number at most \((2g-2)/2=g-1\).

Counting all actual banks, every old edge is counted twice, including both banks of a loop. Therefore \(2\sum_e L_e\le6(2g-2)\). At equality every pant must have one of the two displayed local patterns. A shared edge has the same length on its two actual banks, so an edge cannot join the two different pant types. The dual graph is connected because the original surface is connected, and all pants must have the same type. In the \((4,1,1)\) case the length-\(4\) edges meet every vertex exactly once.

These are necessary conditions on the actual cusp packing. They neither force another span to be short nor identify an original meridian in a different splitting.
