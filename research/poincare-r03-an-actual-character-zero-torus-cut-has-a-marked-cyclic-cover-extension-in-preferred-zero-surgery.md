# An actual character-zero torus cut has a marked cyclic-cover extension in preferred-zero surgery

Let \(Z\) be the true preferred-zero surgery on an actual knot \(c\) in an oriented integral homology sphere, with the genuine primitive meridional character \(\chi:H_1(Z;\mathbb Z)\to\mathbb Z\). Supply an actual separating torus \(T\) with connected genuine sides \(N,E\), and require \(\chi|_{H_1(N)}=0\). Let \(\lambda_N\) be the actual primitive kernel of \(H_1(T)\to H_1(N)\), from the [integral two-port homology calculation](poincare-r03-vanishing-of-the-actual-core-character-gives-a-canonical-off-core-compression-slope.md#2-the-old-one-torus-complement-determines-a-degree-one-cap). Use the actual \(\chi\)-cover, with \(\Lambda=\mathbb Z[t,t^{-1}]\), on \(Z\) and its connected restriction to \(E\). Then there is a marked exact sequence
\[
       0\longrightarrow \Lambda[\widetilde{\lambda}_N]
          \longrightarrow H_1(\widetilde E;\mathbb Z)
          \longrightarrow H_1(\widetilde Z;\mathbb Z)
          \longrightarrow 0.                                               \tag{1}
\]
The left generator is an actual lift of the true \(N\)-kernel, unique up to deck translation and orientation, and the right module is the genuine knot Alexander module of \(c\). No general vanishing or splitting of (1) is claimed.

More generally for a real slope \(\xi\) on this \(T\), the actual \(E(\xi)\) carries the character induced by \(\chi|_E\), since the boundary character was zero. In that character its actual cover has
\[
          H_1\bigl(\widetilde{E(\xi)};\mathbb Z\bigr)
               \cong H_1(\widetilde E;\mathbb Z)/\Lambda[\widetilde\xi].
\]
In particular the true auxiliary \(\lambda_N\)-cap has the same cyclic homology module as the actual \(Z\), without claiming the two manifolds homeomorphic or identifying the actual restoring core with any cap core.

## 1. The true preferred-zero cover has one deck-fixed second class

Write \(X\) for the original knot exterior and \(F\) for an actual oriented Seifert surface in it. In the genuine meridional infinite cyclic cover of \(X\), the Alexander module is \(\Lambda\)-torsion: the classical integral square matrix from cutting on \(F\) is \(tV-V^{\mathsf T}\) in the genuine linking bases, with \(V-V^{\mathsf T}\) the unimodular surface intersection form. Its determinant is nonzero by evaluating at \(1\). This is the same ordinary actual preferred-surface calculation as in the [marked cyclic-order comparison](poincare-r03-nonzero-actual-cuff-alexander-ends-force-the-named-zero-cap-to-inject-and-determine-its-thurston-norm.md#1-true-preferred-zero-attachment-preserves-the-cyclic-alexander-module); no assumption about whether that nonzero determinant is a Laurent unit is needed.

For integral \(H_2(\widetilde X)\), use a true finite triangulation of the compact exterior. Collapse its 3-simplices successively along a rooted spanning tree of the dual graph, rooted on an external boundary face: once a parent simplex has been removed, its chosen face to a child is a free face of that child. Thus \(X\) has the homotopy type of an actual finite 2-complex. The lifted cellular \(H_2\) is a submodule of a free \(\Lambda\)-module and hence torsion-free. Its rank over \(\mathbb Q(t)\) is zero: \(H_0(\widetilde X)\) is torsion, the preceding Alexander module is torsion, and the finite cellular Euler characteristic of the actual torus-boundary exterior is zero. So \(H_2(\widetilde X;\mathbb Z)=0\).

The true preferred-zero added solid torus has one connected lifted \(D^2\times\mathbb R\) because its core has degree one. Its actual attaching lift is \(S^1\times\mathbb R\), the oriented circle being the marked preferred longitude. This circle bounds an actual compact lift of \(F\): all loops on the Seifert surface have zero meridional character, by pushing them normally off that surface used as the dual cut. Thus its map into \(H_1(\widetilde X)\) is zero. The real cover Mayer–Vietoris sequence, using \(H_2(\widetilde X)=0\), gives \(H_2(\widetilde Z)\cong H_1(S^1\times\mathbb R)=\mathbb Z\). Deck translation preserves the oriented longitude and hence acts trivially on this actual second homology. The connected \(H_0\)-map is injective and the longitude class is zero, so the same actual sequence identifies \(H_1(\widetilde X)\cong H_1(\widetilde Z)\).

## 2. The actual relative pairs identify the kernel generator

The zero character on \(N\) means every actual lifted \(N\) is a separate copy of \(N\), carrying its own genuine \(T\) to the connected \(\widetilde E\); they are indexed by the full deck group. As \(H_1(N)=\mathbb Z\) and \(N\) has one torus boundary, its Euler characteristic gives \(b_2(N)=0\), and \(H_2(N)\) is free by orientable 3-dimensional duality. Integral UCT and Poincaré–Lefschetz duality therefore give
\[
             H_2(N,T)\cong \mathbb Z,\qquad H_1(N,T)=0 .
\]
The exact pair of the genuine \((N,T)\) sends a generator of \(H_2(N,T)\) to \(\pm\lambda_N\): the image is the actual whole primitive peripheral kernel and the domain is infinite cyclic. In the actual lifted comparison, collared excision over all the real \(N\)-copies gives \(H_2(\widetilde Z,\widetilde E)\cong\Lambda\) on that one class and \(H_1(\widetilde Z,\widetilde E)=0\). The map from \(H_2(\widetilde Z)\) to this relative free module is zero, since it is \(\Lambda\)-linear and the actual source is killed by \(t-1\). The true pair exact sequence proves (1), including the marked boundary generator.

For a real \(\xi\)-cap on \(E\), its genuine core has character zero and the lifted cap consists of separate actual solid tori, one for each old lifted port. The relative groups just used become again \(\Lambda\) in degree two with actual boundary \(\widetilde \xi\), and zero in degree one, because the true pair is a solid torus relative to its boundary. The pair sequence gives exactly the displayed quotient, with no claim about the separate \(H_2\)-term of this auxiliary cap. All lifts use the same genuine degree character, not an unrelated infinite cyclic quotient.