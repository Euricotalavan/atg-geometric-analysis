# Near-extremal actual strong Heegaard diagrams have a unique parity matching

Let \(M=A\cup_\Sigma B\) be an integrally oriented homology sphere with a genuine strongly irreducible genus-\(g\ge2\) Heegaard splitting and two actual complete disk systems in transverse position. Let \(n_{ij}\) count their physical intersections, \(U\) be the true signed matrix, and \(e=\sum n_{ij}-g(2g+1)\). The [actual colored cut and theta theorem](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md) gives \(e\ge0\) and \(n_{ij}\ge2\). If \(e\le3\), the odd-contact support has exactly **one** perfect matching. After this actual matching is labelled diagonal, the other odd-contact positions form a directed acyclic graph on the labels. In particular if \(e=1\), the entire physical matrix has two contacts at every off-diagonal position except at one directed position, which has three, and three at every diagonal position. Both uniquely heavy colors have four genuine branch scars, with reduced graph either the tetrahedral graph or a four-cycle with two opposite sides doubled. These are necessary actual structures; the small excess is not asserted to occur for an arbitrary splitting or to decide its original group.

## 1. Exact parity matching and the first extra contact

Let \(B_{ij}\in\{0,1\}\) be the parity of \(n_{ij}\), so \(B=\overline U\) is invertible over \(\mathbb F_2\). Its determinant in characteristic two counts its perfect matchings modulo two. For each actual physical count make the unique decomposition
\[
             n_{ij}=2+B_{ij}+2s_{ij},\qquad s_{ij}\ge0 .
\]
If \(k=\sum B_{ij}-g\), an integer \(\ge0\) since a perfect matching exists, then
\[
                        e=k+2\sum s_{ij}.
\]
Choose one perfect matching, label it diagonal by permuting actual disks, and give each of the \(k\) remaining ones \(B_{ij}=1\) the distinct directed edge \(i\to j\), \(i\ne j\). Every matching is exactly a choice of vertex-disjoint directed simple cycles, of length at least two, in these extra edges; all other entries used are diagonal. This is the cycle decomposition of the matching permutation, in both directions.

On at most three distinct directed edges there is at most one directed simple cycle: a two-cycle uses both arrows between its two vertices, and a different two-cycle needs two new arrows; a three-cycle uses three arrows and cannot contain a two-cycle. A single cycle would give exactly two matchings including the diagonal, contrary to odd parity. As \(k\le e\), if \(e\le3\) there are no cycles and the chosen matching was unique. A simultaneous topological order, if desired, makes the other odd entries upper triangular; it changes only the names of the actual matched disks. In particular if \(e=1\) the integer decomposition has \(k=1,\ s_{ij}=0\): for some actual different labels \(r,s\),
\[
                             (n_{ij})=2{\bf1}{\bf1}^{T}+I+E_{rs}.
\]
Here \(E_{rs}\) is the matrix with its only one at row \(r\), column \(s\). Thus \(A_r\) is the only row with \(2g+2\) contacts and \(B_s\) the only column with \(2g+2\). Each has three contacts with two labelled opposite disks and no other exceptional counts. This argument needs no isotopy, change of generators, or assumed contact minimum beyond the stated physical excess.

## 2. The physical branch graphs at excess one

Each light color has its exact spanning theta in its actual opposite scar sphere by the cited theorem. For the uniquely heavy \(A_r\) color the genuine arc graph has four cubic vertices \(B_r^+,B_r^-,B_s^+,B_s^-\) and all other (genuine) scar vertices have degree two. For the uniquely heavy \(B_s\) color the four cubic vertices are \(A_r^+,A_r^-,A_s^+,A_s^-\). The actual separate-color cut theorem makes both graphs connected and bridgeless, even before considering a normalization of the words. Suppress true degree-two chains, retaining the labels and cyclic order at all four branch scars. A component with no branch vertex is impossible by connectivity. The resulting connected cubic multigraph on four vertices is still bridgeless. A loop would leave exactly one incident edge connecting its vertex to the rest, a bridge, and a triple edge would disconnect its two endpoints from the other two vertices. If the graph is simple it is \(K_4\). Otherwise take a double edge \(uv\); each of \(u,v\) has one remaining edge. They must attach to different other vertices \(w,z\), since attaching both to \(w\) leaves at most one possible incidence at \(z\), contrary to its degree three. Then the two unused ends at \(w\) must join the two at \(z\), giving a second double edge. This is exactly the four-cycle with opposite sides doubled. No choices of actual edge routing, strain signs, or cyclic order between different colors are inferred from this reduced graph.

For genus three the new possible total \(22\) therefore has a single physical unsigned matrix up to naming the actual curves:
\[
                         \begin{pmatrix}3&2&2\\2&3&2\\3&2&3\end{pmatrix}.
\]
This follows by placing \(r=3,s=1\) in the preceding formula. It gives two true theta colors and one genuine four-branch color in **each** old cut. The result does not assert that this marked matrix is realized.
