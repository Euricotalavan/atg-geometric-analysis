# Annular completions at a sphere cutting off a prescribed summand

Fix a hypothetical closed oriented irreducible simply connected $Q$ of Heegaard genus at least three. Use the [unrestricted minimum of R829](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat2-R829_every_actual_planar_filling_containing_a_fixed_nonstandard_simply_connected_prime_has_a_reduced_hyperbolic_rational_chart_even_with_arbitrary_passive_factors.md). Minimize the number $b$ of boundary circles of a connected planar page over all pure mapping tori with an actual full Dehn filling containing $Q$ as a prime summand. Allow arbitrary other summands. Thus $b\ge4$, the exterior $X$ is hyperbolic, the return is pseudo-Anosov, and every filling slope has nonzero time degree. Orient it for positive degree. No further optimization is required here.

Let $S$ be a separating sphere in such a completion, cutting off a punctured copy of $Q$ on one side and a punctured $Y\ne S^3$ on the other. Take it transverse to the filling cores. A label is **touched** if the corresponding core meets $S$. The other labels are called spare. These terms count labels, independently of geometric multiplicity.

**Theorem.** At least two labels are touched. If exactly two are touched, $Y$ is a lens space of order $p\ge2$. Page-cap all spare rims. This replaces the punctured $Q$ by a ball $B$ in $Y$, containing all the inverse sections. The capped bundle is an annulus bundle. In an annulus product with coordinates $(\theta,r,t)$, where $t$ is time, the two restoring slopes in $(\theta,t)$ coordinates can be written
$$
                    \mu_1=(0,1),\qquad \mu_2=(p,s),
                    \qquad s\ge1,\quad \gcd(p,s)=1.
$$
Each spare section has slope $\mu_1$ or $\mu_2$ individually. The second is possible only for $s=1$.

On **no page** is there a simple closed curve disjoint from the punctured $Q$ that separates the two touched rims. In particular the side of $Y$ cannot contain an annular region going around the capped page.

There is an actual smaller planar presentation of a manifold containing $Q$ in the two excluded configurations used below. One uses a lifted ball in a strip. The other uses twists on the side away from $Q$, followed either by the strip construction or by a page cap.

The [next note](displacement-on-two-contacted-rims.md) uses the same tests to bound $p$ and $s$ by physical sphere contacts. The theorem is conditional on a nontrivial other summand and makes no assertion that one exists at the minimum.

## 1. The spare tori and the annulus

Choose the filling tubes sufficiently small. Every spare core lies on the $Q$ side. Otherwise change just that filling to the page slope. This caps a page rim away from the punctured $Q$ and reduces $b$. If no label is touched, the sphere is in the irreducible bundle exterior, which cannot happen.

If just one label is touched, page-cap all but one of the spare rims. The remaining two-rim bundle is a torus product, since an annulus return is isotopic to the identity allowing boundary motion. The prescribed filling at the touched rim gives a solid torus. Fill the free spare torus along a slope meeting its meridian once. The result is the standard sphere. But all the changes took place on the $Q$ side, leaving $Y$ as a summand, a contradiction.

Now let precisely two labels be touched. Page-cap all spares and keep the two true slopes. The result is again a filling of a torus product, hence has genus at most one. The capped manifold is $Y$ summed with the closed result on the other side of $S$. Since $Y$ is nontrivial, genus additivity makes the latter result genus zero. Therefore the replaced side is a genuine ball $B$, by classical Schoenflies. All inverse cores of the spare caps are sections in this ball. The remaining possibility for $Y$ is a nontrivial lens space or $S^2\times S^1$.

Take a product trivialization of the annulus bundle preserving time. Each individual section is isotopic to a linear curve on an intermediate torus of slope $(w,1)$, where $w$ is its winding in the annulus. Indeed homotopy of its annulus path to a linear circuit gives an isotopy of graphs. Ignore the other sections for this statement.

This slope equals one of the two filling slopes. If it has nonzero distance from both, drill the linear curve from the torus product and use its direction as circle fiber. The base before the two fillings is a pair of pants. The fillings give a Seifert space over a disk with at most two exceptional points. It is irreducible. Cut it into two solid tori by a vertical annulus separating the two filling sites. The annulus injects on both sides since its fiber has nonzero winding in each solid torus. Irreducibility follows by the disk exchange argument for gluing on incompressible surfaces. But the section is in the ball $B$ and its exterior has the reducing sphere $S$, which is impossible.

There is at least one spare. Thus some slope has time one. Subtract a multiple of time from $\theta$ so this slope is $(0,1)$, and choose the sign of $\theta$ so the other is $(p,s)$ with $p\ge0$. This is just a coordinate choice. The first homology has order $p$ for $p>0$. The case $p=1$ is already excluded.

## 2. A strict reduction for coincident slopes

If $p=0$, both slopes are $(0,1)$ and $Y=S^1_\theta\times S^2$. In the product model fill by collapsing the time circles at both ends $r=0,1$. Lift the ball $B$, including all its inverse sections and the restoring surgery marks for the spares, to the cover $\mathbb R_\theta\times S^2$. It lifts homeomorphically, since it is a ball. All these sections still meet each time page once. By compactness the lifted ball lies over the interior of a finite closed interval $[a,b']$ in the real coordinate.

Use the rectangle $[a,b']\times[0,1]$ as a disk page of the standard sphere, with identity return. Collapse the time circles on its **whole** boundary. On the interior in the first coordinate the two collapses are precisely those in the cover. Hence the entire marked ball embeds in this disk book, with the sections transverse of degree one. Use the orientation of the rectangle giving the original orientation on this open region.

Drilling the sections gives a pure planar fibration with $1+(b-2)=b-1$ rims. Small moving point disks suffice. A boundary trivialization can always be chosen to make the return fix the rims pointwise, with the restoring slopes transported as actual curves. Restore the marked surgeries on the sections, keeping the disk binding filling. The ball becomes a punctured $Q$ and the other side is a ball in the standard sphere. This realizes $Q$ with fewer rims. No embedding of an entire fundamental domain of an arbitrary closed manifold is being used.

## 3. Twisting in the other summand

Suppose on some page a simple closed curve $c$ separates rims 1 and 2 and lies in the interior of the $Y$ side. It becomes essential in the capped annulus. Insert $n$ Dehn twists along $c$ at that page, for any integer $n$. This is surgery with distance one from the page framing, supported in a small neighborhood of $c$. Indeed cutting the product at the page and regluing by a twist changes a transverse meridian of that curve by one copy of its surface parallel per twist. The page count stays $b$ and the punctured $Q$ with all spare marks remains unchanged.

The twists commute with capping the spare rims. In the capped product the ball $B$ and all its sections are unchanged as an embedded marked piece. The new annular product, with the sign of $n$ chosen accordingly, has data
$$
          \mu_1=(0,1),\qquad \mu_2=(p+ns,s),\qquad
             w_j(n)=w_j+n\,\mathbf 1_{\{j\ {\rm on\ side}\ 2\}} .      \tag{1}
$$
Here the side of a spare is determined at the actual twisting page. To see the formula, put the twisting circle at a constant radius in the capped annulus, by an annulus isotopy. Trivialize the additional twist by rotating the outer part $n$ turns over a short time interval, using a radial cutoff across the twisting collar. On rim 1 the coordinate is fixed, and on rim 2 this adds $n$ turns per time turn. All the section tracks miss the twisting collar over that short interval, so only the tracks on side 2 acquire the $n$ turns. This computation uses the same coordinate change for the slopes and the sections.

If $s=1$, take $n=-p$ and apply §2 to this new presentation. The punctured $Q$ survived the twist and the new capped space still has the literal ball with its surgery marks.

If $s>1$, all old $w_j$ are zero by §1. Take $n>0$. The new capped lens space is nontrivial. Every section in the same ball must still have the time-one slope of one of the two fillings by the irreducibility argument in §1, so again all windings are zero. Equation (1) precludes even one spare on side 2. Hence $c$ is parallel in the original page to rim 2.

In this last case do actual page-framed surgery on $c$ away from the punctured $Q$. It gives the page cap of rim 2 with a possible additional genus-at-most-one summand. For precision, the parallelism annulus identifies $c$ with an inward push of the rim slope on the filled solid torus, with its torus framing. Compress that collar torus along a meridian disk of the surgery solid torus with this rim boundary. Cutting the resulting sphere separates the two sides, each filled at the rim slope. Equivalently split the filling solid torus along two parallel meridian disks and attach one disk to each side of the old collar. The bundle side acquires the page cap and the original solid torus side is a union of two solid tori. Since the operation preserved a $Q$ summand and the latter piece has genus at most one, the capped bundle side contains $Q$. This contradicts minimality and proves the prohibition.
