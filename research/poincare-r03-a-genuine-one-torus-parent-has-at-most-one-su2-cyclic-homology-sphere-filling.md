# A genuine one-torus parent has at most one SU(2)-cyclic homology-sphere filling

R494, seat 1. A direct consequence of the Lidman–Pinzón-Caicedo–Zentner pillowcase theorem, with explicit marked slope arcs. No priority claim is made. This is not a classification of SU(2)-cyclic homology spheres.

## 1. Find a true interior essential loop

Let \(X\) be compact, connected, orientable, irreducible, with one incompressible torus boundary. Suppose a true slope \(\mu\) gives an integral homology sphere \(Y=X(\mu)\) all of whose \(SU(2)\) representations are cyclic (equivalently trivial in an integral homology sphere). Let \(K\) be the actual \(\mu\)-core in \(Y\), so \(X\) is its exterior and \(\lambda\) denotes its integral preferred longitude. The boundary basis \((\mu,\lambda)\) is the actual one used throughout, with \(H_1(X;\mathbb Z)=\mathbb Z[\mu]\) and \([\lambda]=0\).

[Lidman–Pinzón-Caicedo–Zentner, Proposition 2.1(3) and Theorem 1.3, physical PDF pp. 6 and 3](https://arxiv.org/pdf/2101.02621#page=3) gives \(I_*(Y)=0\) and \(I_*^w(Y_0(K))\ne0\), since the known exterior is irreducible and boundary-incompressible. By their [Theorem 3.5, physical PDF p. 12](https://arxiv.org/pdf/2101.02621#page=12), the actual \(SU(2)\) restriction image contains an embedded closed homologically essential curve \(L\) in the cut-open pillowcase
\[
              C=[0,\pi]\times (\mathbb R/2\pi\mathbb Z).
\]
Following their [§3.1, physical PDF pp. 8–10](https://arxiv.org/pdf/2101.02621#page=9), the coordinates \((u,v)\) are the simultaneous torus eigenangles of \((\mu,\lambda)\) with periodicity \(2\pi\) and simultaneous inversion. In the interior \(0<u<\pi\), the map to the pillowcase is one-to-one. Reducible \(SU(2)\) representations have abelian image and send the genuine \(\lambda\) to identity, so their peripheral classes lie on \(v=0\).

The curve \(L\) is in \(\operatorname{int}C\). Indeed, [LPZ Lemma 3.1, physical pp. 10–11](https://arxiv.org/pdf/2101.02621#page=10) excludes all irreducible boundary images near the two lines \(u=0,\pi\). In a collar of either boundary circle the restriction image is consequently contained in \(v=0\). Were the embedded circle \(L\) to touch that boundary, it would have to be at the endpoint of this radial segment. On a short open arc of its parameter circle about that point the \(u\)-coordinate is then a continuous injective real function, hence strictly monotone; it cannot attain \(0\) or \(\pi\) at the interior parameter point. This proves the claimed interior condition without assuming that every point of \(L\) is irreducible.

## 2. Intersect the actual slope arcs and count distinct witnesses

For a nonmeridional slope \(p\mu+q\lambda\), take the primitive integer pair with \(p\geq1\) and \(q\ne0\). There are \(|q|\) pairwise disjoint proper arcs in \(C\) given by
\[
       f_j(u)=\left(u,\ \frac{2\pi j-pu}{q}\pmod {2\pi}\right),
       \qquad 0\leq u\leq \pi,\quad j=0,\ldots,|q|-1 .
\]
Each joins the two different boundary circles. Removing a single such graph from \(C\) leaves a simply connected strip, as seen by subtracting its angular function. Thus the essential loop \(L\) meets every arc. All those intersections have \(0<u<\pi\). The points on this union of arcs with \(v=0\) and \(0<u<\pi\) satisfy \(pu\in 2\pi\mathbb Z\), and there are exactly \(\lfloor(p-1)/2\rfloor\) of them. At most that many arcs can meet \(L\) only in reducible boundary classes. Every other arc supplies at least one boundary class with \(v\ne0\), hence an irreducible actual representation of \(\pi_1(X)\). The real slope is killed because \(pu+qv=0\) modulo \(2\pi\), not merely because its holonomy is central. The representation therefore factors through the actual filling group and remains irreducible. Different counted arcs give different boundary characters, and hence give distinct conjugacy classes of representations of that same closed filling. There are at least
\[
                \max\left(0,\ |q|-\left\lfloor\frac{p-1}{2}\right\rfloor\right)
\]
such classes with distinct boundary characters. We do not claim isolation, nondegeneracy, or an exact count.

Every other integral homology sphere slope on this same torus has \(p=1\), by Mayer–Vietoris in the true preferred basis. For \(\mu+n\lambda\), \(n\ne0\), we have therefore obtained at least \(|n|\) irreducible classes. In particular **at most one** slope on the actual one-torus parent can be an \(SU(2)\)-cyclic integral homology sphere filling, without any non-Seifert assumption or a use of cyclic surgery. More generally every nonzero slope of absolute rational coefficient at most two in this true \((\mu,\lambda)\) basis has at least one such representation. The meridional and genuine zero slope are excluded from this count. Compare the classical \(S^3\) case of [Kronheimer–Mrowka, Theorem 1](https://people.math.harvard.edu/~kronheim/hrpthree.pdf#page=1) and the small-surgery context of [Baldwin–Li–Sivek–Ye, physical PDF p. 3](https://msp.org/gt/2024/28-4/gt-v28-n4-p07-p.pdf#page=3). Nothing here says that the potentially cyclic \(\mu\)-filling is standard when its topology was not supplied.
