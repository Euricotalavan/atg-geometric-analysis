# Single-puncture strips and two-arc disk tests

Let $X$ have the planar page $F$ and pure pseudo-Anosov return $f$ of the [norm-one theorem](norm-one-classes-on-pure-planar-bundles.md). Arcs can slide along their specified boundary circles. No choice of endpoints or twisting in a boundary collar is part of an arc class. Write $i,j,k$ for distinct page boundary labels.

## 1. The pattern with one zero

The following are equivalent.

1. There is a norm-one class with pants on $i,j,k$, with the zero rim evaluation at $k$.
2. Some proper arc $a$ from $i$ to $j$ has representatives of $a,f(a)$ with disjoint interiors which, together with intervals on the $i,j$ boundaries, enclose **just the hole $k$** on one side.

In condition 2 the region is a strip with a single puncture, an annulus when the puncture is kept as a boundary circle. Take the trace rectangle of $a$ through one turn of the mapping torus and join its two page sides by this region, adjusting the representatives at the seam. This gives an embedded pair of pants after smoothing. The boundary circles at $i,j$ run once around time, with opposite oriented degrees, and the rim at $k$ is horizontal. Its class is nonzero by restriction, so has norm one. Orienting by $u_k=\phi_k$ produces an arrow in the [punctured annulus graph](recognizing-two-torus-support-by-punctured-annuli.md). The use of the inverse return instead of $f$ gives the same existence condition.

### Cutting a given pair of pants

For the converse start with an embedded norm-one pair of pants. Its boundary is essential on each torus. Choose a page $F_0$ and put the $k$ boundary on a parallel page. Make the two other boundaries transverse to the pages with one hit each at $F_0$. Intersect transversely in the interior. There is one arc joining $i$ to $j$. Inessential circles can be removed. Indeed a circle inessential on one surface must be inessential on both. The page is incompressible and any essential circle on the pants is peripheral there and nontrivial in $X$. Using an innermost disk on the page replace the corresponding disk on the pants by a pushed copy.

Any remaining circle is parallel to $k$ on the pants because it misses the arc. It must also be parallel to $k$ on the page. The inclusion of page homology into $H_1(X)$ is injective by purity and planarity, and on a planar page an embedded circle homologous to a single rim up to sign is parallel to that rim. Choose the circle closest to $k$ on the page. Replace the annulus on the pants from it to $k$ by the page annulus pushed slightly to the side of the retained pants. Its interior was clear of the intersection. The new $k$ boundary is still a page rim and the number of circles has decreased. This operation preserves all oriented torus restrictions, hence the class by the rim and time description. Repeat until only the arc remains.

Cut the bundle at $F_0$. The pants cut along their arc form an annulus in $F\times[0,1]$. Its two boundary circles are the $k$ rim and the concatenation of two page arcs with two connecting paths on the side annuli at $i,j$. Project to $F$. Absorb the connecting paths into boundary collars of one of the arcs, so that the page arcs $a,b$ have the same endpoints and
$$
                        a\,b^{-1}\quad\text{is freely homotopic to }
                                         \rho_k^{\pm1}.                 \tag{1}
$$
Arbitrary integral collar windings can be absorbed by embedded spirals without changing the free-end arc classes. The classes of $a,b$ are related by the return or its inverse.

### Why one peripheral turn suffices

Fill the hole $k$ by a disk with marked center $z$, giving $F'$. Use the identification of the punctured surface with the original one up to a collar. By (1), $a,b$ are homotopic rel endpoints in $F'$ and hence isotopic there. Choose an ambient isotopy fixing the boundary from the identity to $h$ taking $a$ to $b$. Arrange $h(z)=z$ by a final isotopy in the complement of $b$, which is connected because $b$ joins two distinct boundary components.

Lift this isotopy to the universal cover of $F'$ from the identity, writing $\widetilde h$ for its endpoint. Fix a lift $A$ of $a$. The arc $\widetilde h A$ has the same endpoints. In the plane surface with the lifts of $z$ removed, (1) says the loop made by these two arcs winds once up to sign around just **one** lift of $z$, and zero times around all others. Indeed the conjugating path lifts and the small peripheral loop closes around one lift.

Each lifted arc separates the simply connected covering surface. Label its sides consistently using the orientation from $i$ to $j$. The winding of the two-arc loop about a lift $y$ of $z$ is the signed difference of the two side indicators at $y$. For example take an intersection path to $y$ from a point on the boundary just before the common initial endpoint. Its initial side is the same for both arcs. Its algebraic intersection with each arc is the change of side indicator, and the difference computes winding. Thus exactly one lift $y$ has $y,\widetilde h^{-1}y$ on opposite sides of $A$.

The lifted isotopy commutes with deck transformations. Equivalently, for one fixed lift $z_0$ of $z$, **exactly one translate** of $A$ separates $z_0$ and $\widetilde h^{-1}z_0$. The lifts of $a$ are disjoint and locally finite. Their complementary components have a tree as dual graph since each lifted arc separates. Consequently there is a path between the two points crossing the lifts exactly once. Project it. The resulting loop at $z$ is homotopic rel endpoints to the track of $z$ under the inverse isotopy, by its chosen lift endpoints.

Use point pushing along this new loop. Homotopic tracks give isotopic endpoint maps rel boundary and marked point by isotopy extension, or the homotopy lifting property of evaluation at a point. Thus the inverse images of $a$ along the new push start at $a$ and finish in the arc class of $b$ in the punctured surface. They vary by isotopy there except at one transverse passage through $z$. Immediately on either side of this passage take parallel copies along the arc, one on each side of the crossing point in a small disk. They can be separated along the rest of the arc by a thin collar, allowing the endpoints to slide. Their intervening strip contains exactly $z$. This proves condition 2.

## 2. The pattern with no zero

There is also an exact disk test for a pair of pants on $i,j,k$ with double rim evaluation in absolute value at $k$.

* On the bottom page of $F\times[0,1]$ take two disjoint arcs $i$ to $k$ and $j$ to $k$. On the top page use their matching copies under the seam identification, with endpoints matched by that identification.
* Join endpoints on the side annuli by disjoint arcs monotone in time. At $i,j$ there is one strand each. At $k$ the two strands must interchange the two endpoints under one return. Allow collar windings. The resulting boundary path is a single simple closed curve on the boundary of the product.
* Require that the projection of this closed curve to $F$ be nullhomotopic. This is a free word test for any supplied arcs and side paths.

If the test succeeds the boundary path bounds a proper disk in the product by Dehn's lemma. Glue the seam arcs back in pairs. The interior of the disk was disjoint from both pages, and its collar can be smoothed along the identified arcs. The result is connected with Euler characteristic $-1$ and three boundary components by the endpoint permutation, hence is a pair of pants. The boundary time degrees have absolute values $1,1,2$. This represents a norm-one class.

Conversely arrange the three boundary curves of the pants transverse to time, with these numbers of hits on a page. The signs at $i,j$ agree and oppose those at $k$ by the rim relation. The oriented page intersection therefore has two arcs, each joining one of $i,j$ to $k$. Remove inessential circles by the disk argument of §1. No essential circle in a pair of pants misses both such arcs. Cutting gives exactly the disk of the test. The two strands at $k$ must interchange since the boundary there is a single circle.

These tests concern actual arcs with the correct return and boundary data. They do not convert a mere bound on arc-graph distance into a pants representative.
