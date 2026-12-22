# R164: finite angular dominance makes the complete-double-page graph bipartite

Take any finite Euclidean book, one selected spine label \(S\), and two positive-depth marks \(D_i,L_i\) in each of \(k\) distinct pages. Other marks and pages are allowed and are irrelevant to this test. Suppose all \(2k\) wires to \(S\) agree with one marked copy of \(\mathbb H^2_{-1}\). For a mark \(P\) on another selected page, its **target angle** with \(M\) at \(S\) is the hyperbolic comparison angle determined by the literal book triangle \(SM,SP,MP\), including degenerate triangles. Fix the same distinguished mark \(D_i\) for all comparisons on page \(i\).

Make a graph on the selected pages: \(ij\) is an edge exactly when **all four** cross wires between \(\{D_i,L_i\}\) and \(\{D_j,L_j\}\) agree. The hypothesis is that on each such block, for both pages and each endpoint \(P\) in the other, the target angle of \(D_i,P\) at \(S\) is strictly greater than that of \(L_i,P\). One may certify the hypothesis directly for all cross blocks in advance, for example by the finite radial monotonicity criterion of R162 with a strict comparison for each tested exterior point. No within-page wire is used. Then the complete-block graph is **bipartite**. In particular the selected pages have at least
\[
 \binom{k}{2}-\lfloor k^2/4\rfloor
 =\left\lfloor (k-1)^2/4\right\rfloor
\]
nonmatching cross wires. The same conclusions hold if the graph instead includes only blocks of retained comparisons, and one counts omitted rather than actually nonmatching cross wires.

## 1. Signed tangent proof

Let \(u_M\) be the actual unit direction in the two-dimensional hyperbolic tangent plane at the image of \(S\), toward \(M\). Each selected page incident to an edge has \(n_i=u_{D_i}-u_{L_i}\ne0\), since a strict comparison with some other-site direction requires unequal directions. Give the tangent plane either orientation, let \(J\) be the corresponding rotation by \(+\pi/2\), and define \(t_i\in\mathbb R\) by
\[
 u_{D_i}+u_{L_i}=2t_iJ(n_i/\|n_i\|).
\]
This is well-defined since the squared norms of the two unit directions agree, so their sum is perpendicular to their difference.

On a complete block \(ij\), exact equality of the three retained wires in each angle comparison identifies the actual angle with the target. Because \(\cos\) is strictly decreasing on \([0,\pi]\), both \(n_j\cdot u_{D_i}\) and \(n_j\cdot u_{L_i}\) are strictly negative, and so are the two corresponding dot products for \(n_i\). Sum in each direction to obtain
\[
 \frac{2t_i}{\|n_i\|}\det(n_i,n_j)<0,\qquad
 -\frac{2t_j}{\|n_j\|}\det(n_i,n_j)<0 .
\]
The two determinant factors have opposite sign. Thus \(t_i,t_j\) are nonzero and have opposite signs on every graph edge. This is the promised bipartition, with isolated vertices unconstrained. In particular no common hemisphere for the normals or for the actual point directions is needed. The omission bound follows because a bipartite graph on \(k\) vertices has at most \(\lfloor k^2/4\rfloor\) edges, and each incomplete block contains a different omitted cross wire.

## 2. Concrete applications

One explicit strict-dominance fixture has \(S=0\), with marks \((x_{D_i},h_{D_i})=(-i,i/5)\), \((x_{L_i},h_{L_i})=(-3i,3i/10)\) on page \(i\). All marks lie on the same longitudinal side of \(S\). The distinguished mark is both radially nearer to \(S\) and at strictly greater polar angle from that oriented side of the spine, because its height-to-longitudinal-distance ratio is \(1/5\) rather than \(1/10\). All two-page unfolded angle sums lie in \((0,\pi)\). Their strict target-angle dominance follows from R162's strict monotonicity of the hyperbolic comparison angle in the Euclidean opening and its decrease in either radial length. For five pages, these eleven marks cannot have all but three of their cross wires agree: at least four of the forty cross wires must be left out. Even with five omissions, for any strict-dominance candidate a retained block pattern containing a five-cycle is impossible; this is stronger than simply removing all complete three-page triangles.

For \(k\ge3\), equality in the omission bound forces a balanced sign split, every opposite-sign block complete, and exactly one omitted row in every same-sign block. If target dominance is strict also on the comparisons involving omitted rows, every such omitted row then inherits the finite R163 one-cross-omission restrictions: choose one complete opposite-sign page to form that three-double subconfiguration. A low–low omission is impossible. A dominant–nondominant omission has actual hyperbolic distance strictly larger than its book target; a dominant–dominant omission has it strictly smaller. For four selected doubles with precisely two allowed missing cross wires, this in particular requires the two omissions to occupy disjoint same-color page pairs of a \(2+2\) split. These are mask restrictions, not construction claims.

## 3. Optional weak case: triangle-free, with the same count

Replace strict dominance on complete blocks by weak dominance, and separately assume \(n_i\ne0\) for each tested non-isolated page; e.g. one strict retained comparison anywhere on each such page is sufficient. The two displayed determinant inequalities become weak. On a complete block the normals cannot be parallel: a positive multiple of \(n_i\) has positive dot product with \(u_{D_i}\), and a negative multiple has positive dot product with \(u_{L_i}\), both contradicting the nonpositive dots from \(n_j\). We used \(n_i\cdot u_{D_i}=\|n_i\|^2/2>0\) and \(n_i\cdot u_{L_i}=-\|n_i\|^2/2<0\).

Edges with both \(t_i,t_j\ne0\) therefore still force opposite signs. If \(t_i=0\), then \(u_{D_i}+u_{L_i}=0\), and the two nonpositive comparisons at those two opposite directions force every neighbor's normal to be perpendicular to \(n_i\). Any two neighbors of \(i\) have parallel normals and cannot themselves be adjacent. Thus no triangle contains a zero-\(t\) vertex, and none consists entirely of nonzero-\(t\) vertices either. The graph is triangle-free, not asserted bipartite in this weak version. To recover the same edge bound, each edge \(ij\) of a triangle-free graph has \(d_i+d_j\le k\) since its endpoint neighbor sets are disjoint. Summing over edges gives \(\sum_i d_i^2\le k e\), whereas Cauchy–Schwarz gives \(\sum_i d_i^2\ge4e^2/k\). Hence \(e\le\lfloor k^2/4\rfloor\).

This entire argument is about a finite spine, a selected dominance subclass, and its retained-block graph. It imposes no arbitrary-book capacity bound without the dominance premise, makes no claim that its omission bound is attained by exact distances, and neither weakens the known exact seven-site example nor settles existence of an exact eight-site example.