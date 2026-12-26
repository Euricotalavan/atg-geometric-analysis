# Every actual simple threefold regular closure over a homology sphere has at most one sphere-bundle prime and an exact three-action graph register

**R587 — a general prime-graph obstruction, independent of any chosen branch-disk presentation.** Supply an actual connected simple threefold link-branched cover \(Q\to Y\) of closed connected oriented manifolds, with nonempty actual branch locus and \(H_1(Q;\mathbb Q)=0\). Let \(N\) be its genuine regular \(S_3\) closure, with actual free order-three deck transformation \(c\) and transposition \(\tau\) such that \(Q=N/\tau\). In particular \(Y\) need not be the known sphere for this statement. In any actual full \(S_3\)-equivariant complete prime sphere decomposition, let \(\mathcal G\) be the finite connected genuine dual graph, \(\beta=b_1(\mathcal G)\), and \(f\) the number of its vertices fixed by \(c\). Then
\[
                     \boxed{\ \beta+f=1.\ }
\]
Consequently the actual \(N\) has at most one ordinary \(S^2\times S^1\) prime factor. Either its actual complete equivariant prime graph is a tree with exactly one \(c\)-fixed vertex, or it has exactly one cycle and no \(c\)-fixed vertex. This is a geometric graph register from a true branched manifold and its actual free deck action; it is not a claim about the topology or simple connectivity of the vertex manifolds.

## 1. The actual rational first homology and graph action

The actual transitive simple local meridian monodromy contains a transposition, so its group is \(S_3\); the genuine nontrivial point stabilizers of its regular closure are conjugate to the actual meridian transposition. In particular \(c\) acts freely on the actual \(N\), and \(\tau c\tau^{-1}=c^{-1}\). These facts need only a supplied actual connected simple cover with nonempty branch, not any arbitrary presentation of its source.

For a finite genuine smooth or PL action of a finite group \(F\) on a compact triangulable space of the kind used here, over \(\mathbb Q\) the invariant rational homology agrees with the actual quotient's rational homology. To check the needed degree-one assertion despite ramification, choose an invariant PL triangulation of the actual manifold with barycentric refinement making the finite action simplicial without simplex inversions. The quotient's cellular chain complex has one cell for each orbit of open simplices; the boundary of the image simplex is the sum of the images of its actual oriented face chains (including multiplicities if faces have identical images). Hence this is the rational chain coinvariant complex. The coinvariant functor is exact for a finite group over \(\mathbb Q\), by averaging, and coinvariants and invariants are canonically isomorphic via averaging. Thus the stated quotient-homology identification follows. This is equally valid for finite graphs with their actual edge orientations and subdivisions that remove inversions.

Apply it to \(F=\langle\tau\rangle\) and the genuine quotient \(Q\): its actual rational homology assumption gives \(H_1(N;\mathbb Q)^{\tau}=0\). The action of \(\tau\) on \(H_1(N;\mathbb Q)\) is therefore exactly \(-I\) (including the zero-dimensional case). Taking the actual linear action of the dihedral relation, the action of \(c\) equals its inverse, because \(-I\) is scalar. Its order divides three, so
\[
                          c_* = I\quad\hbox{on }H_1(N;\mathbb Q).
\]
This need not assert anything about the full integral torsion subgroup.

Use [Dunwoody, Theorem 4.1, printed p.444 / physical p.8](https://www.math.unl.edu/~mbrittenham2/classwk/990s18/public/3-manifolds/dunwoody.1985.blms.-.an.equivariant.sphere.theorem.pdf#page=8) on a genuine invariant triangulation of the actual deck action to obtain disjoint invariant essential cutting spheres with irreducible capped components. Equivariantly choose disjoint symmetric product collars of these actual spheres; if any setwise stabilizer exchanges sides, replace that orbit of spheres by their two actual thin collar boundaries, adding only \(S^2\times I\) pieces whose caps are known spheres. The actual dual graph is connected and finite, and this subdivision preserves the capped prime list. The actual collapse map \(N\to\mathcal G\) sends each connected cut region outside the small open collars to the corresponding vertex and each physical collar to its edge by the normal interval coordinate; equivalently choose the collar from an invariant triangulation/refinement so exchanged sides act by reversing the interval. This map is equivariant for the actual finite action. Every graph loop can be lifted to a true loop in \(N\) by passing along the actual collar intervals and joining their endpoints by paths inside each connected cut region. Consequently the collapse induces an equivariant surjection \(H_1(N;\mathbb Q)\twoheadrightarrow H_1(\mathcal G;\mathbb Q)\). As just proved the actual \(c\) acts trivially on the former, hence also on the latter.

## 2. Genuine quotient graph Euler characteristic

A \(c\)-fixed edge would be a cutting sphere preserved setwise by the actual free order-three action. Its restriction would give a free order-three action on that actual two-sphere, impossible since two is not divisible by three. Thus every edge orbit has exactly three members; in particular the actual order-three graph action has no edge inversions. Write the vertex count as \(f+3v\) and edge count as \(3e\), where \(v,e\) count the respective size-three orbits. The actual graph quotient by \(c\) is connected and has \(f+v\) vertices and \(e\) edges (loops and multiple edges count in the usual way). Therefore
\[
       \beta=1-f-3v+3e,\qquad
       \beta'=b_1(\mathcal G/\langle c\rangle)=1-f-v+e .
\]
The quotient graph chain argument of §1, or simply its cellular coinvariant chain complex with no edge inversions, identifies its rational first homology with the \(c\)-invariant graph homology. Since \(c\) acts trivially there, \(\beta'=\beta\). The two Euler equations give
\[
                   \beta=3\beta'+2f-2=3\beta+2f-2,
                   \qquad \beta+f=1 .
\]
These are counts of physical graph vertices and sphere ports, not Euler characteristics of the hypothetical source.

The actual ordinary cap-and-graph reconstruction of \(N\) gives its oriented connected sum of the irreducible capped vertex manifolds and \(\beta\) actual \(S^2\times S^1\) factors: a spanning tree in the genuine graph gives ordinary connected sums, and each remaining genuine sphere-port edge attaches one orientable sphere-bundle handle. No irreducible capped vertex is itself a sphere-bundle prime, so Kneser–Milnor prime uniqueness identifies \(\beta\) as the actual number of \(S^2\times S^1\) factors for any complete decomposition. Since both \(\beta\) and \(f\) are nonnegative, the two stated rows exhaust the possibilities. \(\square\)
