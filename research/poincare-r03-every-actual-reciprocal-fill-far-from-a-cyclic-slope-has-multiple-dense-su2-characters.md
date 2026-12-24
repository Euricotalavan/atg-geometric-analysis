# Every actual reciprocal fill far from a cyclic slope has multiple dense SU(2) characters

R494, seat 1. This is the dense-image refinement of the actual one-port pillowcase count, not a classification of the first few fillings.

## 1. The exact necessary finite-image angle roster

Let \(X\) be a compact connected orientable irreducible 3-manifold with one incompressible torus boundary. Suppose its actual \(\mu\)-filling is an integral homology sphere with only trivial \(SU(2)\) representations, and let \(\lambda\) be the true preferred longitude of the actual \(\mu\)-core. Use the [one-port pillowcase conclusion](poincare-r03-a-genuine-one-torus-parent-has-at-most-one-su2-cyclic-homology-sphere-filling.md). For any \(n\ne0\) the genuine filling \(X(\mu+n\lambda)\) is an integral homology sphere; its group and every image of it are perfect. The actual essential loop meets the \(|n|\) real slope arcs in the interior of the cut-open cylinder, giving at least one irreducible witness on every arc.

An irreducible \(SU(2)\) representation of a perfect group is either dense or its image is the binary icosahedral group. Indeed, a positive-dimensional proper closed subgroup of \(SU(2)\) has circle identity component: the closed subgroup theorem applies, and there is no two-dimensional Lie subalgebra of \(\mathfrak{su}(2)\), whose real bracket is a nonzero multiple of the cross product. The whole subgroup then normalizes that circle, and its quotient by the circle has order at most two. This normalizer is solvable and a perfect subgroup of it is trivial. A zero-dimensional closed subgroup is finite. Project a nontrivial finite perfect subgroup to \(SO(3)\). The projection cannot be trivial, as the kernel of the double covering is abelian. By the [finite rotation-group classification, Scott, physical pp. 12–13 and 44](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=12), the only nontrivial perfect possibility downstairs is the icosahedral group \(A_5\); the cyclic and dihedral groups, \(A_4\) and \(S_4\) are not perfect. A subgroup projecting isomorphically to \(A_5\) is impossible, since any lift of an order-two rotation has order four. Thus the subgroup is the full binary preimage.

Write the true longitude eigenangle as \(2\pi r\) with \(r\in\mathbb R/\mathbb Z\). A binary icosahedral longitude at an interior point of the actual \(\mu+n\lambda\) arc cannot be \(+1\) or \(-1\), because the real surgery relation \(\rho(\mu)=\rho(\lambda)^{-n}\) would make the meridian central. Its remaining possible angles are exactly contained in the seven sign-pairs
\[
 R=\pm\left\{\frac14,\frac16,\frac13,\frac1{10},
                       \frac15,\frac3{10},\frac25\right\}\pmod1.
\]
This uses the downstairs nontrivial rotation orders \(2,3,5\) and the double angle under \(SU(2)\to SO(3)\); it is a necessary roster, not a realization assertion.

## 2. Exclude precisely the arcs that allow this finite-image angle test

For \(n>0\), index the actual slope arcs by \(j=0,\ldots,n-1\) as in the preceding pillowcase calculation, so at longitude angle \(2\pi r\) the meridian angle divided by \(2\pi\) is \(j-nr\) modulo one. Take representatives \(0<r<1\) of \(R\). The arc can contain an interior point with the specified \(r\) precisely when
\[
       0<\lceil nr\rceil-nr<\tfrac12,\qquad
       j\equiv \lceil nr\rceil\pmod n.
\]
Indeed these inequalities put the true meridian angle in \((0,\pi)\), and that interval picks a unique possible \(j\) modulo \(n\). Thus put
\[
       B(n)=
       \left\{\lceil nr\rceil\bmod n:\ r\in R,\
                      0<\lceil nr\rceil-nr<\tfrac12\right\}.
\]
Every arc not in \(B(n)\) supplies at least one **dense** actual filling representation, and different arcs give different boundary characters (therefore distinct conjugacy classes). For \(n<0\), simultaneously replace \(r\) by \(-r\) in the same test, so there are at least \(|n|-|B(|n|)|\) dense classes in either sign. We do not assert that a bad arc has any actual finite-image representation, or that the supplied dense representations are isolated.

For each sign-pair only one sign can satisfy that strict meridian-angle inequality, and neither sign works exactly when \(nr\) is an integer or a half-integer. Consequently
\[
       |B(n)|\leq
       \mathbf 1_{2\nmid n}+2\mathbf 1_{3\nmid n}
                              +4\mathbf 1_{5\nmid n}\leq7 .
\]
In particular the universal lower bound is at least two whenever \(|n|\geq9\). For \(n=5,6,7,8\) the direct value of \(B(n)\) is respectively
\[
       \{1,2,4\},\quad \{1,2,4,5\},\quad
       \{1,2,3,5,6\},\quad \{1,2,3,5,6,7\},
\]
by the displayed rational ceiling test. Thus **at least two distinct dense \(SU(2)\) characters are forced for every \(|n|\geq5\)**, with the general explicit lower bound \(|n|-|B(|n|)|\). This argument makes no claim of dense image for \(|n|\leq4\), and does not classify, or identify as standard, the given cyclic filling.
