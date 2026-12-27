# The actual finite singleton-branch pullbacks have an exact mod-two Betti register with a marked intersection bound on the connecting map

**R628 — genuine finite branched-cover homology refinement, using actual relative maps.** Retain one fixed sufficiently long compatible hyperbolic integral-homology-sphere pair \(X_q,Q_q\) and its genuine selected degree-two branch \(f_q:X_q\to Q_q\) over the singleton \(J_q\) relative to the irregular threefold projection. For any supplied connected finite ordinary cover \(Q'\to Q_q\), take the genuine connected ordinary pullback \(X'\to X_q\) of this branch map, so \(f':X'\to Q'\) is an actual double branched along the complete ordinary inverse \(J'\) of the marked singleton. Both closed oriented manifolds are aspherical, since they are finite ordinary covers of the supplied hyperbolic pair. Write \(F=\mathbb F_2\), let \(J_1,\ldots,J_b\) be the actual components of \(J'\), and put
\[
 \alpha=\dim_F H_1(Q';F),\qquad
 r=\dim_F\operatorname{span}\{[J_i]\}\subset H_1(Q';F).
\]
Thus \(b\ge1,\ 0\le r\le\alpha\). There is a natural concrete connecting map
\[
 \delta:H_2(Q';F)\longrightarrow H_1(Q',J';F)
\]
from the genuine twofold branched cellular chain sequence, for which
\[
 \dim_F H_1(X';F)=2\alpha+b-1-r-\operatorname{rank}\delta .
 \tag{1}
\]
The ordinary relative boundary map \(\partial:H_1(Q',J';F)\to H_0(J';F)\) satisfies
\[
 \partial\delta([S])=\sum_{i=1}^{b}([S]\cdot[J_i])\,e_i
 \tag{2}
\]
for every actual mod-two two-cycle class, with \(e_i\) the true component basis, and the dot denoting the mod-two geometric intersection in the actual closed lower manifold. In particular \(r\le\operatorname{rank}\delta\le\alpha\), and hence the actual Betti bounds sharpen to
\[
 \alpha+b-1-r\ \le\ b_1(X';F)\
 \le\ 2\alpha+b-1-2r .
 \tag{3}
\]
If \(\alpha=0\), the actual upper first Betti number is exactly \(b-1\); more generally no equality or exact rank for \(\delta\) beyond (1) is inferred. These statements do not assume any occurrence of a particular finite cover with zero lower homology.

## 1. Genuine cellular sequence and first-degree size

This is the compact version of the [actual infinite branched-pullback module theorem](poincare-r03-the-actual-infinite-branched-pullback-kernel-has-mod-two-first-homology-exactly-the-singleton-line-augmentation-module.md). Use its actual compatible cellular decomposition of the original lower knot pair and its actual degree-two branched lift: after subdivision, every simplex either lies in the branch, or has no branch in its interior and intersects the branch in an empty set or a face. Each closed simplex minus its branch face is contractible, so the ordinary unbranched part has two genuine lifted sections that extend across the branch face in the genuine proper degree-two branch chart. This constructs the two actual lifted cells off the branch and the single fixed cell on the branch. Lift these structures using the supplied ordinary finite covering maps. Alternatively triangulate the actual pair \((Q',J')\) directly and use the same actual section construction. In their ordinary mod-two cellular chains one has the exact sequence
\[
 0\longrightarrow C_*(Q',J';F)
 \xrightarrow{T} C_*(X';F)
 \xrightarrow{f'_\#} C_*(Q';F)\longrightarrow0 .
 \tag{4}
\]
Here \(T\) sends a nonbranch relative cell to the sum of its two actual lifts; branch boundary faces cancel; and \(f'_\#\) sends each actual nonbranch lifted cell to its lower cell and each single fixed cell to its lower branch cell **with coefficient one**. Their composition is zero and on genuine cell bases every kernel is exactly those paired sums. This is an ordinary cellular sequence with finite support, not use of an unverified transfer on arbitrary singular supports.

The \(\delta\) in the statement is precisely the connecting map in the long exact homology sequence of (4), which gives
\[
 H_2(Q';F)\xrightarrow{\delta}
 H_1(Q',J';F)\xrightarrow{T_*}
 H_1(X';F)\xrightarrow{f'_*}H_1(Q';F)
 \longrightarrow0 .
 \tag{5}
\]
The terminal zero follows from \(H_0(Q',J';F)=0\), since the true lower space is connected and \(J'\) is nonempty. In the ordinary pair sequence for \((Q',J')\), the images of the actual first homology generators of the actual circles span a rank-\(r\) subgroup by definition. Hence
\[
 0\longrightarrow H_1(Q';F)/\operatorname{im}H_1(J';F)
 \longrightarrow H_1(Q',J';F)
 \xrightarrow{\partial}
 \ker\!\left(H_0(J';F)\xrightarrow{\sum}F\right)
 \longrightarrow0
\]
is exact. It gives \(\dim H_1(Q',J';F)=\alpha-r+b-1\), and (5) yields (1). These are the genuine maps of the actual pairs, with no identification of different group homology presentations assumed.

For comparison, if \(U\le\pi_1(Q_q)\) is the finite-index subgroup of this actual covering, the [actual marked transgression theorem](poincare-r03-the-actual-infinite-singleton-branch-kernel-forces-a-nonzero-marked-transgression-and-no-virtual-splitting.md) gives the same first-degree dimensions with its Lyndon–Hochschild–Serre differential \(d^2_{2,0}\). Thus the two ranks are equal from their exact dimension formulas. We do not need or assert an equality of the two maps under a separately unproved chain identification.

## 2. Actual mod-two intersection and the composite connecting map

Represent an arbitrary class of \(H_2(Q';F)\) by a genuine closed embedded mod-two surface \(S\), possibly disconnected or nonorientable, transverse to the actual \(J'\). Such representatives exist: by mod-two Poincaré duality its dual is a degree-one class, realized as the first Stiefel–Whitney class of a real line bundle (classified by the degree-one character to \(\mathbb Z/2\)); a smooth section transverse to the zero section has embedded hypersurface zero locus representing that class's mod-two dual, by the ordinary zero-locus definition of the mod-two Euler class. A small transverse perturbation makes the surface transverse to the finite actual branch circles. Let \(B=S\cap J'\) be the finite set of actual contacts. The genuine restricted double \(f'^{-1}(S)\to S\) has a true simple surface branch chart exactly at those points, by transversality to the local disk-power normal coordinate of the actual three-dimensional branch. Away from those points it is the ordinary restriction of the unbranched double; no connectedness assumption on this restricted cover is needed.

Take a triangulation of \(S\) with \(B\) as vertices (each branch point's closed star has that point as its only branch vertex, after subdivision). It can be taken as part of a common subdivision of a triangulation of the actual pair with the actual transverse surfaces, since their smooth transverse finite intersections have ordinary product charts and the compact manifold admits a triangulation compatible with such submanifolds. Equivalently perform the same lifted-simplex construction on the surface and use its natural inclusion in that of the ambient pair. The actual inclusion of these genuine chain sequences for the restricted surface and the ambient three-manifold commutes with the pair-lift sum and the quotient maps. The mod-two fundamental chain of \(S\) is the sum of its genuine triangular faces, irrespective of surface orientation. Choose exactly one of the two actual lifted triangles for each face, giving a lift of this fundamental cycle to the middle chain group in (4) on the restricted surface. Its boundary projects to zero, so is the pair-lift of a genuine relative one-chain \(D\) in \((S,B)\). By definition the relative class of \(D\) is the connecting image of the fundamental cycle. In ambient chains it is the same connecting computation via inclusion.

Explicitly an edge of \(S\) has two incident faces; the two boundary contributions from their chosen upper triangles either agree on the same actual lifted edge and cancel modulo two, or differ and sum to the exchanged edge pair. In the latter case \(D\) contains that edge with coefficient one. Its relative boundary can only be at the actual branch vertices, because \(D\) is a relative cycle. At an actual point \(p\in B\), take a small genuine circle around it in its star crossing each adjacent radial edge once, missing the vertex and all other branch points. Transporting one chosen upper triangle sheet around this circle, the number of changes needed to compare those consecutive sheet choices is exactly the number of mismatched edges incident at \(p\). The actual simple branch chart at \(p\) has monodromy the nontrivial switch around that circle. Therefore this mismatch count is odd, and the coefficient of \(p\) in the ordinary relative boundary of \(D\) is one. This argument uses the true local meridian holonomy, even though the adjacent triangle sheet choices themselves were arbitrary. Any nonbranch vertex contributes zero because its genuine ordinary local monodromy is trivial (also because the relative boundary lies in \(B\)). Hence \(\partial[D]\in H_0(B;F)\) is the sum of its actual branch-point basis vectors.

Now include the actual pairs \((S,B)\subset(Q',J')\). Each basis vector for \(p\in B\) maps to the basis vector of the actual \(J_i\) containing it. Naturality of the relative boundary and of the sequence (4) therefore identifies the image in \(H_0(J';F)\) with the sum of the true geometric contact counts modulo two on each component. Since \(S\) represents the original two-cycle and is transverse to the actual curves, these counts are precisely the mod-two intersection numbers \([S]\cdot[J_i]\). This proves (2), including when a particular \(S\) is disjoint from the entire branch (both sides of the intersection formula then vanish).

## 3. Rank inequalities and exact scope

The Poincaré duality pairing of \(H_2(Q';F)\) with \(H_1(Q';F)\) is nondegenerate for this actual closed manifold. Thus the linear map \([S]\mapsto([S]\cdot[J_1],\ldots,[S]\cdot[J_b])\) has rank precisely \(r\), the dimension of the branch-component span. Equation (2) says it is the composite \(\partial\delta\) in the genuine exact sequence, so \(r\le\operatorname{rank}\delta\). Its domain has dimension \(\alpha\), hence also \(\operatorname{rank}\delta\le\alpha\). Substitution into (1) gives (3). In particular the usual mod-two Smith lower bound \(b-1\) holds as \(\alpha\ge r\), and if \(\alpha=0\) the exact number is \(b-1\). One also gets \(r\le\operatorname{rank}d^2_{2,0}\le\alpha\) in the actual group extension by the equality of ranks from §1. The computation is for this supplied finite branched tower; it neither finds a new finite cover with given lower Betti number nor concludes that the marked infinite kernel is free or an arbitrary simply connected source is known sphere. \(\square\)
