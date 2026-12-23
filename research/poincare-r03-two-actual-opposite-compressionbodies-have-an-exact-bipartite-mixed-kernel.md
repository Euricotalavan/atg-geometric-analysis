# Two actual opposite compressionbodies have an exact bipartite mixed kernel

Let \(A\cup_\Sigma B\) be an actual integral homology sphere splitting of genus \(g\ge2\). Supply genuine proper compressionbodies \(C_A,C_B\) with this full old marked positive boundary, filled by actual handlebodies to give the respective original banks. Their true lower surfaces all have positive genus. Write \(h_A,h_B\) for their respective total lower genera. Use the two genuine [lower relation-coupling decompositions](poincare-r03-an-actual-compressionbody-has-an-exact-mixed-rank-from-its-lower-relation-coupling-graph.md).

In the original cross-paired coordinates \(E=L_A\otimes\mathbb Q,\ L_B\otimes\mathbb Q=E^*\), put \(D_A=\ker(E\to H_1(C_A;\mathbb Q))\), \(D_B=\ker(E^*\to H_1(C_B;\mathbb Q))\), \(Q=E/D_A\), and \(U=\operatorname{ann}(D_B)\subset E\). The actual \(A\)-coupling graph decomposes \(Q=\bigoplus_i Q_i\) by its connected components. The actual \(B\)-coupling graph decomposes \(E^*/D_B\), hence its dual \(U=\bigoplus_j U_j\) by the duals of its connected-component blocks. Use the literal quotient map \(\pi:E\to Q\) from the original marked compressionbody. Make a bipartite graph with one vertex for each \(Q_i\) and each \(U_j\), and an edge \(i-j\) exactly when the \(Q_i\)-component of \(\pi|_{U_j}\) is nonzero. Let \(c\) be its number of components, including isolated vertices.

Then the intersection of the two genuine mixed degree-two kernels in the original quotient \(\operatorname{End}(E)/\mathbb QI\) has dimension exactly
\[
                      (g-h_A)(g-h_B)+c-1.
\]
This is a statement about the actual algebraic kernel in degree two. It does not assert that every allowed degree-two class is realized by a loop killed in both proper stages.

## 1. Match the actual two scalar actions across the original quotient

For \(X\in\operatorname{End}(E)\), the actual first bank test says precisely
\[
           \pi X=Y\pi,\qquad Y|_{Q_i}=\alpha_i I_{Q_i}.
\]
This expresses both preservation of \(D_A\) and the required actual lower graph-block scalar action. For the other actual bank the same description acts on \(E^*\) by \(X^{\mathsf T}\), as follows from contraction of the same original mixed bivectors with the true paired forms. Taking the dual of its quotient condition says
\[
           X|_{U}=Z,\qquad Z|_{U_j}=\beta_j I_{U_j}.
\]
Here \(U\) is literally the dual of the other actual quotient, embedded in the original \(E\); thus no independent identification of the two lower pieces or their stems has been introduced.

Necessarily \(Y\pi|_U=\pi|_U Z\). On the \(i,j\) block this says
\[
                 (\alpha_i-\beta_j)(\pi|_{U_j})_i=0 .
\]
Hence the scalars are exactly constant on each component of the genuine bipartite graph. Conversely any such scalar tuple admits a simultaneous lift \(X\). First set \(X|_U=Z\). On a complementary basis of the original \(E\), choose any lift of \(Y\pi\) for each value. The displayed compatibility means this yields \(\pi X=Y\pi\) on all of \(E\), with the specified action on \(U\). Two such lifts differ by a map vanishing on \(U\) and valued in \(D_A\). Their difference space is
\[
       \operatorname{Hom}(E/U,D_A),\qquad
       \dim\operatorname{Hom}(E/U,D_A)=(g-h_B)(g-h_A).
\]
Each scalar tuple is recoverable from \(X\) on the nonzero actual blocks, so the dimension before quotienting is this last dimension plus \(c\). The original scalar \(I\) is precisely the common all-equal choice on all the blocks and is one nonzero line. Dividing by it proves the equality.

## 2. A useful bound on the incidence count

If \(r=\operatorname{rank}(\pi|_U)\), then \(r\ge h_A+h_B-g\), because \(U\cap D_A\) has dimension at most \(g-h_A\). The graph components split the domain and target of \(\pi|_U\) into actual sums, with no block between distinct components. On any such component, its rank is at most the total dimension of its two sides minus one: an isolated vertex has zero contribution and positive dimension, and any component with an edge has positive row and column dimensions and rank at most their minimum. Summing gives
\[
           c\le h_A+h_B-r\le g,\qquad c\le h_A+h_B .
\]
This includes isolated blocks, zero incidence, full lower genera, and possible arbitrary intersections of the original two compression subspaces. It does not replace the exact graph count in the stated dimension formula.
