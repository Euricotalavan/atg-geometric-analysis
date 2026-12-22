# A near-horizontal giant excludes arbitrary unpaired linear medium double pages

**Theorem.** Suppose a sequence of exact curvature-(-1) hyperbolic plane tables in literal Euclidean books contains a giant mark G of height H and three complete double pages different from the giant's page. The six exterior heights lie in [cm,Cm], for fixed 0<c<C, with m→∞ and H/m→∞. Their longitude span is comparable to m. Translate its minimum to 0, let X be the giant's longitude, and suppose H/sqrt(H²+X²)→0. Then the sequence is impossible. No within-page pairing of heights, lower bound on width, or condition on the giant's mate is required. This is only the asymptotically horizontal linear-spread branch.

Pass to a subsequence so the normalized exterior coordinates (`x,h`), divided by m, converge and sign(X)=s∈{−1,+1} is fixed. Let R=sqrt(H²+X²). The giant-to-exterior lengths L_i satisfy (L_i−R)/m→−s x_i by uniform first-order expansion (m/R→0). For the actual angle at G between two hyperbolic arms use its chord C_ij on the unit tangent circle. The exact formula is
[
 C_{ij}^2=rac{2(cosh d_{ij}-cosh(L_i-L_j))}{sinh L_isinh L_j}.
]
For any labels in two chosen exterior pages, unfold the pages into one plane and denote by u_i=(x_i,±h_i) their normalized limits. Thus d_ij/m→|u_i−u_j| exactly by book geometry. Setting
[
 F(u_i,u_j)=|u_i-u_j|+s(x_i+x_j)
]
gives
[
 limsup rac{2log C_{ij}+2R}{m}le F(u_i,u_j).
]
A zero chord has log −∞. Equality holds whenever |u_i−u_j|>|x_i−x_j|, since then the normalized exponential gap in the numerator is strict. This includes every cross-page row and each nonhorizontal within-page row, but not necessarily a horizontal within-page row. All normalized depths are bounded strictly away from zero.

By the [linear collapsed-pair gate](R191-tall-single-site-unpaired-medium-and-linear-gates.md), §4, at most one exterior double can collapse in the normalized (h,x) coordinates. In fact, when this giant limit is horizontal, any two collapsed doubles cannot furnish a support hit even without the third. There are thus two noncollapsed doubles; choose them in the unfolding above, giving four distinct limiting sites.

A strict convex quartet in the unfolding is impossible at every finite stage, by strict H² chord comparison across its two diagonals: distances to the common fractional diagonal station are strictly smaller in the two true hyperbolic triangles than in the Euclidean comparison triangles, and their sum is the fixed length of the other Euclidean diagonal. Thus the limiting quartet is not strictly convex. If its affine dimension is two, let U be the three extreme vertices and q the other site, which is an interior convex combination of either two or three of those vertices. Each page still has at least one vertex in U. If it is collinear, let U be the two extreme vertices and q either other site; the two extremes necessarily lie on opposite pages because the heights have strictly opposite signs. Again q is a proper convex combination of the extremes.

Set M=max_(u,v∈U) F(u,v), including diagonals. For each r∈U choose an opposite-page vertex t∈U. Then F(r,t)>F(r,r), because |r−t|>|x_r−x_t|. In particular every diagonal is strictly below M. A horizontal edge in the same page satisfies F(u,v)=max(F(u,u),F(v,v)), so it cannot achieve M either. Some distinct anchors a,b∈U therefore have F(a,b)=M and a strict angular exponent equality at (a,b).

For each r∈U, convexity of the Euclidean norm and affinity of the term s x give F(q,r)≤M. The inequality is strict: with three noncollinear sites in the supporting convex combination, strictness in the norm follows because their vectors based at r cannot be on one common ray. With a two-site combination, if r is off the interpolation line the norm inequality is likewise strict. If r is on that line, then r must be one of the interpolation endpoints (in the planar triangle the third vertex is off that line; in the collinear case U consists of just its two extremes). Its positive weight on F(r,r)<M gives strictness. Thus both (q,a) and (q,b) have an angular exponent strictly below M. The chord triangle inequality C_ab≤C_aq+C_qb fails for sufficiently large m, since both terms on its right divided by C_ab tend to zero exponentially. This contradiction completes the scoped exclusion.

The proof needs only a genuine chord metric at the giant's target tangent sphere, together with the strict hyperbolic comparison for two-page unfoldings. The positive inclination c_*>0 case does not reduce to this proof: in an unfolding the giant's first-order radial cost is c_*|h|−s_*x, whose negative is not affine across the spine. No arbitrary linear-spread or four-page capacity conclusion follows.