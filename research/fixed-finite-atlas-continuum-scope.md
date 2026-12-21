# Continuum scope: a fixed finite Euclidean atlas cannot fit infinitely many cross radii

**Claim.** Let \(M\) have the intrinsic length metric defined by gluing finitely many closed convex semialgebraic Euclidean pieces along finitely many affine semialgebraic seams. Assume that each included piece is isometric and geodesically convex, and that \(M\) is CAT(0). Fix a point \(P\) and a unit-speed geodesic ray \(\gamma\). For each \(a>0\) there are at most finitely many \(s\ge0\) for which
\[
 d_M(P,\gamma(s))=\operatorname{arcosh}(\cosh(a)\cosh(s)).
\]
The right side is the mixed distance to a fixed perpendicular-axis anchor at radius \(a\) in curvature-\(-1\) hyperbolic space. The obstruction is about **one fixed finite intrinsic atlas**, and requires only one mixed distance per chosen radius.

## Semialgebraic length profiles

The ray intersects each convex piece in a parameter interval, and on that interval its chart coordinates are affine in arclength. Thus its position is described by finitely many semialgebraic conditions. A geodesic from \(P\) to \(\gamma(s)\) uses a chain of pieces with no returns to an already left piece: the intersection of that geodesic with each convex piece is an interval. Intersections can overlap along seams; choose one finite chain representing the geodesic. There are only finitely many such chains.

For any fixed chain, introduce crossing coordinates on its specified seams and nonnegative lengths for the intervening straight pieces, with their squares equal to the squared Euclidean norms. The set of admissible pairs \((s,\text{path length})\) is semialgebraic by the Tarski–Seidenberg theorem. The distance is the infimum over the finite union of these sets, because we considered admissible paths and a shortest path is represented. Its graph is semialgebraic as well, by quantifier elimination (or by the definition of infimum with a universal lower bound and arbitrarily close upper approximations).

In \(\mathbb R^2\), any such semialgebraic graph lies in the zero locus of a nonzero polynomial \(Q(s,y)\). Indeed, use a finite Boolean formula of polynomial sign conditions and discard identically zero polynomials. At any point where all listed polynomials are nonzero, their signs hold on a neighborhood. A function graph has no interior, so at each point of the graph at least one of the polynomials vanishes. Their product is a suitable \(Q\).

## The hyperbolic profile meets the algebraic graph only finitely often

Put \(C=\cosh a>1\). The function \(F(s)=\operatorname{arcosh}(C\cosh s)\) is real analytic for every real \(s\). The log and square-root formula for \(\operatorname{arcosh}\) gives, as \(s\to+\infty\),
\[
 F(s)=s+\log C+(1-C^{-2})e^{-2s}+O(e^{-4s}).
\]
Write \(\delta(s)=F(s)-s-\log C\). The polynomial \(Q(s,s+\log C+v)\) is not zero, since this substitution has an inverse. Factor its lowest power of \(v\), writing it as \(v^k(A(s)+vB(s,v))\) with \(A\) a nonzero polynomial. For sufficiently large \(s\), \(\delta(s)\ne0\), \(\delta(s)B(s,\delta(s))\to0\), and \(|A(s)|\) is bounded below away from zero. Hence \(Q(s,F(s))\ne0\) eventually. The composition is a nonzero real-analytic function on \(\mathbb R\), so only finitely many zeros remain on the initial compact interval, including near zero. Every matching radius must be among them.

## What this does not say

There is no obstruction here to any given finite number of marks, to a growing family of atlases, to an infinite refinement, or to arbitrary metric or spectral spaces. The priced finite constructions in this repository preserve specified geometries and distances; this note does not identify their entire ambient hulls with finite intrinsic Euclidean atlases. Its point is only that a fixed finite atlas of the stated kind cannot on its own be an exact continuum strategy. The proof has not been formalized in Lean.
