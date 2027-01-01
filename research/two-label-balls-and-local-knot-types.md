# Two-label balls and the knot types of local pairs

Work with an ordinary planar book on $b=G+1+e$ cuffs in the hypothetical closed irreducible simply connected $Q$ of genus $G\ge3$. Supply a set of $e$ selected labels contained in disjoint balls. Minimize total sphere contacts with the other bindings among such collections of balls, allowing regrouping, then maximize the number of nonempty balls at that minimum. Use the [R841 minimum and its localization argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat2-R845_actual_saturated_disjoint_ball_roster_minima_have_disjoint_retained_label_supports_and_every_singleton_bank_is_a_true_link_preserving_one_strand_page_deletion.md).

**Two-label conclusion.** Consider any one ball of this minimum containing exactly two selected labels. Its retained intervals after capping form a trivial tangle. If the two original labels have linking number zero, there is just one such interval. Either of the two page caps alone preserves the source and the entire remaining oriented link up to a homeomorphism fixed outside the ball. In this case the full old exterior contains a proper essential annulus between distinct boundary tori.

**Excess two.** When $b=G+3$, take any pair of bindings contained together in a ball. A zero-linking pair admits the above single deletion preserving the remaining link, including when the minimum uses two separate balls. For nonzero linking, the following are the only possibilities for the classical link in the minimizing ball, up to mirror and orientations. Write $d$ for the absolute linking number.

* $d=1$ gives the Hopf link.
* For $d\ge2$ the pair is either $T(2,2d)$ or a trefoil with an exceptional core of its Seifert fibration. The latter case has $d=2$ or $3$. The trefoil has absolute page framing five. Its partner has absolute page framing one for $d=2$ and two for $d=3$.

Thus an original knot of a jointly local pair is an unknot or a trefoil. This adds knot types to the [reciprocal and valence restrictions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat2-R845_every_actual_colocal_pair_at_ordinary_excess_two_has_classical_reciprocal_page_cores_and_forces_a_sharp_two_neighbor_locality_and_linking_register.md). No realization of the exceptional lists in a hypothetical source is claimed.

## 1. Why the two-cap proof applies in a collection

The only use of connected nonzero linking in the [page-double note](all-trivial-rims-in-a-minimal-page-double.md) was to supply the minimum sphere inputs. We explain the replacement carefully. Use §§1–3 of the R841 minimum above, for a fixed ball with $r$ selected labels. Its preliminary arguments apply before specializing to a singleton.

1. Each ball has positive contact. No retained label meets two balls, by joining consecutive visits to different balls with a thin tube and saving two contacts. The punctured spheres are incompressible in the old exterior. In particular, an inside compression separating selected groups, with no saving of contacts, would increase the number of balls at the minimum. Disks meeting other spheres are treated by the innermost exchanges in the cited proof.
2. Cap all selected labels. The capped page double has genus $G$ and each local factor is a standard sphere by genus additivity. Hence every ball is replaced by a ball and no whole retained label lies in one. Every regular closed level circle of any sphere is null in the old page. Indeed it is local on the capped page, so bounds a page disk there by minimality. If this disk contained a nonempty set of cap points, the old linking vector with the selected labels would be a nonempty signed boundary sum of rows of the invertible selected page matrix. The curve on the sphere has linking zero with all of them. This also shows that the disk contains no cap points.
3. Put just the chosen punctured sphere in the center-free position, carrying the other balls by the ambient isotopy. The closed-circle veto and incompressibility exclude regular circle levels, by lifting the angle on a sphere subdisk. The old arcs are essential by the minimum bridge argument of R841 §2. Neither the argument at a single regular page nor the normal isotope of one sphere used the value of $r$.
4. A page disk bounded by one chosen sphere arc and a returning cuff interval, clear of the chosen sphere inside, must contain a cap point from the **chosen** ball. Indeed the cuff meets no other ball. At this regular angle the other spheres may be made transverse to the page off the chosen sphere and the cores. Their intersections in the disk are only circles, which cannot surround any cap point by step 2. The boundary of the disk is outside every other ball. This proves the localization, since some point is required by old essentiality.

Consequently (1) of the page-double note applies with $r$ in place of $e$ for this sphere. For $r=2$ every step of the [saddle proof](pairing-the-saddles-of-a-two-cap-sphere.md) takes place within the chosen ball, clear of the other inverse cores. Individual inverse unknottedness in the [tangle proof](parallel-strands-and-an-inverse-twist.md) follows also by closing just this ball and applying the one-port theorem to the full selected set. For this last application one can join the original balls by thin tubes along a tree away from all links. The other closed surgery factors are standard spheres, so leaving the chosen port unfilled gives precisely its classical exterior.

## 2. The inverse surgery matrix and zero linking

Let $I,J$ be the inverse sections, $h$ their signed linking, and $p,q$ the integral surgery coefficients on them restoring the old meridians. In fact the latter have time one, the inverse meridians have time zero and their preferred longitudes have time one. In the oriented meridian and preferred longitude convention the matrix is
$$
                A=\begin{pmatrix}p&h\\h&q\end{pmatrix},
           \qquad \epsilon=pq-h^2=\pm1 .
$$
The determinant follows by restoring the original classical sphere. The original page matrix on the two labels is $-A^{-1}$: the original meridians in the homology of the two-component classical exterior are the rows of $A$ in the inverse meridians, and the old page rims are the negatives of the inverse meridians by the orientation of the capping disks. Thus the absolute linking is $|h|$ and the two absolute page framings are $|q|,|p|$, respectively.

If $h=0$ then $|p|=|q|=1$. The nonzero twist in the saddle theorem excludes $k>1$. For $k=1$ the disk bundle of the tangle proof has the strand annulus as its time-parametrized boundary interval bundle. Trivialize respecting those intervals. Two constant parallels taken just inside that annulus have zero linking, since they are parallel to disjoint small meridians at two points of the strand. Thus this is the zero framing. The two-point braid has exponent zero in full twists, so both sections can simultaneously be moved to those two meridians, respecting the strand. Indeed after matching an initial configuration, use the trivial loop in the ordered configuration space to straighten both sections by fiberwise isotopy.

The two unit surgeries now take place in disjoint small balls about short pieces of that strand. Each is a single twist of one straight interval around a meridian unknot. The interval stays trivial relative to its two endpoints and the new core is again a meridian. For example the interval exterior drilled at the meridian is the product of a circle with a pair of pants. The filling has distance one from the circle slope, leaving a solid torus with the filling core a regular fiber. Equivalently use a unit disk twist in the small ball. Reversing just one operation therefore preserves the rest of the oriented link, including the other selected label. The annulus from either section to its short strand meridian can be kept clear of the other section. On drilling, its ends are on different old tori, and its core has time one. It is incompressible and not boundary-parallel.

At excess two a minimum using two separate balls consists of two singletons. R841 gives the link-preserving single cap directly in that case, in disjoint balls. Their linking is zero. Nonzero linking forces the single two-label ball.

## 3. The surgery list

For $d=|h|=1$ the inverse link is Hopf by the tangle theorem. Its exterior is a torus product. The two restoring slopes, transferred to a common torus, intersect once since the filled manifold is a standard sphere. Thus the two restoring cores also form a Hopf pair.

For $d\ge2$ take a mirror if necessary so that $h=d>0$. Realize the inverse pair as two regular fibers of the circle action on the unit sphere in $\mathbb C^2$ with weights $(1,d)$. Its exterior has base an annulus with a cone point of order $d$. The regular slope at either removed fiber is the preferred longitude plus $d$ meridians, by the linking of neighboring regular fibers. Put
$$
                          a=|p-d|,\qquad c=|q-d|.
$$
Neither vanishes since $pq-d^2=\pm1$ with $d\ge2$. The fibration extends over the restoring tori with core orders $a,c$. At least one is one. Otherwise the filled group surjects onto the triangle group of orders $d,a,c$ by killing a regular fiber. For nontriviality use the rotations obtained from reflections in the sides of a triangle of angles $\pi/d,\pi/a,\pi/c$ in the spherical, Euclidean or hyperbolic plane according to the angle sum. This contradicts filling to the standard sphere.

After interchanging the two labels if necessary, write $p=d+\delta$ with $\delta=\pm1$. Then
$$
                 q=d-\delta+\frac{1+\epsilon}{d+\delta}.
$$
For $\epsilon=-1$ the two orders are one. For $\epsilon=1$, $d+\delta$ divides two, leaving precisely
$$
                (d,p,q)=(2,1,5),\qquad (3,2,5).
$$
Here $a=1$ and $c=3,2$, respectively.

For completeness, a circle fibration of the standard sphere over the sphere with at most two exceptional points can be cut into two fibered solid tori, one around each distinguished point, using an ordinary point if necessary. Their meridians form a basis on the common torus by the first homology of the union. A regular fiber on that torus meets these meridians in the two respective orders. Hence its knot is the torus knot of these orders up to mirror. In the first case the orders are $d,1$ and the two restored regular fibers are parallel copies on this torus, giving $T(2,2d)$ up to mirror. In the two remaining cases they are $2,3$ in some order, and the restored pair consists of a regular trefoil and the exceptional core of order $c$. The page framings follow from §2. This finishes the list. The [uniqueness argument](uniqueness-of-a-jointly-local-pair-at-excess-two.md) combines the framing exception with the meridian assignments.
