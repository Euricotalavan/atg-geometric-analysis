# Sections with only unit contacts and the number of nonlocal pairs

Use the [notation of the old linking theorem](old-linking-numbers-at-a-saturated-local-capping.md). In this note $Q$ is irreducible and simply connected, $G\ge3$, and each original component bounds an embedded disk in $Q$. These are conditional statements about a hypothetical source. A pair is **local** if both original components together lie in a ball. Let $D$ be the simple graph with edges the local pairs, and let $N$ count its missing edges. Call a label with $m_i>1$ heavy.

**Pair theorem.** Suppose $b=G+3$. Then
$$
                           N\ge b-1 .
$$
If $D$ has no isolated vertex, then $N\ge3b-7$. If $N\le b$, there is one isolated vertex $u$ of weight one, all the other vertices have $|c_i|=1$, and the only nonzero linking numbers are
$$
                         |z_{iu}|=1\qquad(i\ne u).
$$
In this last case at least two vertices are heavy. When $N=b-1$ there are at least three, and every pair off $u$ is an actual unlink.

We first prove the part of the section argument needed here. It suffices that the labels **met by a minimizing sphere** be units, so untouched heavy labels are allowed.

## 1. A meridian from unit contacts

Take any saturated local set $S$ of size $s=b-G-1>0$, without yet requiring $s=2$. Page-cap $S$ as in the old linking theorem. The result is $Y\cong Q$ with the retained planar page $F$ on $G+1$ rims. Keep just one inverse section $J$ and minimize the contacts of an essential sphere in its exterior with the retained cores. We use the [section tangle theorem, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md) and [the slot description, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md). The sphere cuts off a ball containing $J$, there are contacts, and no whole retained core lies in that ball.

**Lemma.** If every contacted label has weight one, then $J$ cobounds an embedded annulus with a meridian on a retained torus in the exterior of the retained cores.

To see this, use the punctured sphere in bundle position. At each regular page the arcs, after disregarding closed levels, cut out inside disks. A slot is one interval of the page rim over an inside interval of a core. A disk with only one slot is necessarily the disk containing the section point.

Suppose some regular page has no such singleton. Assign all heavy tori to a product $X$ starting at this page, and all unit tori to the complementary product $V$. The other endpoint varies around a full open turn. The splitting has genus $G$. On $X$ there is a free rim. On $V$ even if every rim receives a torus, each attaching annulus is longitudinal in its solid torus and only adds a collar. The splitting is strongly irreducible by minimality and Casson–Gordon, since $Q$ has no closed two-sided incompressible surface of positive genus.

Use [the polygon argument, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md) with this assignment. We recall why the disk side stays constant. The fixed arcs are essential on the page even after restoring the section point. An innermost boundary-parallel disk would give a singleton or a bridge disk missing the section. On the moving page every boundary-parallel disk must contain the section point by essentiality on the punctured page. A polygon on the splitting surface alternates page arcs through the joining annuli. If it bounded a disk, cutting that disk by the middle circles of the annuli would give at least two leaf disks. The middle circles are essential on the double. No leaf could lie on the fixed page, and the moving page cannot contain two disjoint leaf disks surrounding the section point.

Hence every polygon is essential. It bounds a disk on the sphere and so bounds a disk on one side of the splitting by the no nesting lemma. All polygons give the same side by strong irreducibility. This side persists across a saddle since the two resolutions can be taken disjoint on the splitting surface. The band lies on one side of the old curves by separation of the sphere. Centers leave the polygons unchanged and at least one polygon persists at all regular times.

For very short $X$ the product of a page arc over the short interval gives a disk on $X$, since its assigned tori are untouched. For very short $V$ the same rectangles acquire the meridian disks at their ends. Each such meridian disk attaches along just **one** interval, since the contacted labels have weight one. These are disks on $V$. In each case their boundaries are polygons of the sweep. This contradiction proves that every regular page has a singleton.

At a four-ended saddle the slot permutation changes by a transposition, merging two cycles or splitting one. A unique singleton on both sides must persist. The remaining events preserve the arc classes in the punctured page by the slot description. Thus the same physical slot persists around the turn. On that slot follow the point over a fixed interior point of its core interval. It goes once around an actual meridian since the weight is one. On each page join the section point to this point within the singleton disk. The joining arc there is unique up to isotopy with its ends fixed. At a switch away from the singleton its class is unchanged, and for the other events the bounding arc is isotopic in the punctured page with moving ends. Thus the joining arcs can be interpolated across the events and matched at the final seam by an isotopy in a regular interval. Their trace is the required annulus, embedded since distinct times give disjoint pages. Other inverse sections have been forgotten throughout.

## 2. Counting the targets of these meridians

For every retained $r$ the torus of $K'_r$ is incompressible in its exterior in $Y$. Indeed $K'_r$ is the core of a solid-torus summand of a genus-$G$ handlebody. Assign its torus alone to one product and use a strip to a free rim as in [the two-product proof, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). A meridian disk of that summand hits the core once. By [the local graph bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md) it cannot lie in a ball. If its exterior torus compressed, the compressed sphere would bound a ball by irreducibility. On the core side this would give locality, and on the other side it would give a splitting of genus at most one.

Suppose the lemma applies to each $J_i$, allowing a different minimizing sphere for each. Assign $i$ to its meridian target. If $r$ is missed, each $J_i$ individually is nullhomotopic in $Y-\nu K'_r$ by the annulus and the meridian disk of its target. Thus all slopes on each drilled $J_i$ torus die in this group. Starting from the common drilled exterior, the old filling relations therefore give a surjection
$$
           \pi_1(Q-\nu K_r)\longrightarrow \pi_1(Y-\nu K'_r).
$$
The first group is infinite cyclic by the old disk and simple connectivity. The second contains $\mathbb Z^2$ by the loop theorem. This is impossible, even though there was no simultaneous choice of annuli.

In particular if $s<G+1$, some inverse section has a heavy contact on **every** minimizing sphere. There must be a heavy label outside $S$. The [old linking theorem](old-linking-numbers-at-a-saturated-local-capping.md) also gives a unit label there.

## 3. A constraint on every local pair

Now $s=2$. Every edge of $D$ is saturated. If $z_{yh}\ne0$ and $h$ is heavy, every edge of $D$ incident to $y$ must have other endpoint $h$, by (1) of the old linking theorem.

We also need the integral relative Euler covector $\mathcal L$ of the original page, normalized by $\sum_i m_i\mathcal L_i=b-2$. For a local pair $i,j$ put $x=z_{ij}$. Then
$$
 \begin{split}
       |c_i c_j-m_i m_j x^2|&=1,\\
       c_i\mathcal L_j&=x(1-m_i\mathcal L_i),\\
       c_j\mathcal L_i&=x(1-m_j\mathcal L_j).
 \end{split}                                                          \tag{1}
$$
The first assertion is unimodularity. To check the second, use the primitive character on this pair with coordinates $(m_i x,c_i)$. It kills the $i$ rim and takes value $\pm1$ on the $j$ rim. The restriction at $i$ is $x$ times the time character. Its divisor on the page is one by the value at $j$, and $b-2-1=G$. Thus the [local Euler equality](atg_r832_equality_in_the_actual_local_branch_page_cap_budget_forces_a_precise_relative_euler_covector_identity_on_its_supported_character.md) gives $m_i x\mathcal L_i+c_i\mathcal L_j=x$. Interchange the indices for the last assertion. In particular a local pair with zero linking has $|c_i|=|c_j|=1$ and $\mathcal L_i=\mathcal L_j=0$.

## 4. No isolated vertex

Suppose $D$ has no isolated vertex. Write $H$ for the heavy set and $h=|H|$. Each local pair leaves a heavy label outside it by §2. In particular $h\ge2$ by taking a local pair at a heavy vertex.

There is no nonzero linking between heavy labels. Otherwise their component in the heavy linking graph would have at least two vertices. By connectivity of the full linking graph there is a unit vertex linking some member of that component, since units exist by §2. A local pair at that unit vertex would have to contain the entire heavy component as well.

For each $i\in H$ let $T_i$ be the set of its nonzero linking neighbors. These sets are nonempty, disjoint and consist of unit vertices of degree one in $D$, each adjacent just to $i$. Since $c_i$ is coprime to $m_i>1$, it is nonzero. Sum (1) over $T_i$ and use $\sum_{j\in T_i}z_{ij}=c_i$ to obtain
$$
                 m_i\mathcal L_i+\sum_{j\in T_i}\mathcal L_j=1 .
$$
Write $T=\bigcup_i T_i$, $t=|T|\ge h$, and let $R$ be the remaining $r=b-h-t$ vertices. Then
$$
                          \sum_{j\in R}\mathcal L_j=b-2-h=r+t-2 .
$$

Let $p$ count vertices of $R$ with nonzero Euler coefficient. Each misses all of $H$ in $D$, by (1) with $x=0$. If one of these coefficients differs from one, every neighbor of that vertex in $D$ must itself belong to the $p$ vertices. Indeed $T$ has only its prescribed edges, and (1) excludes both zero linking and a neighbor of zero coefficient.

In particular $p\ge2$. The sum on $R$ is positive since $h\le b/2$ and $b\ge6$. If $p=1$, the lone coefficient is at least two, since $r+t-2=1$ with $r\ge1$ and $t\ge h\ge2$ would imply $b\le5$. The vertex would then be isolated. Also if $p<r$, the sum is at least $r$, so one of the $p$ coefficients differs from one.

Count missing pairs first at $T$, next between $H$ and the $p$ vertices, and finally, when $p<r$, from the one exceptional coefficient to the $r-p$ zero coefficients. This gives
$$
 \begin{split}
 N &\ge \binom b2-\binom{b-t}2-t+hp+(r-p)\\
   &\ge \binom b2-\binom{b-t}2-t+b-t+h-2
    \ \ge\ 3b-7 .
 \end{split}
$$
The middle bound uses $p\ge2$. The final expression increases with $t$ in the allowed range $2\le t\le b-4$ and is at least its value at $t=h=2$.

## 5. At most one additional missing pair

An isolated vertex already costs $b-1$ missing pairs, proving the first bound. If $N\le b$, §4 rules out the absence of an isolated vertex, and two would cost $2b-3>b$. Denote the unique one by $u$. Off $u$ we have a complete graph with at most one edge omitted. Every vertex there has degree at least three.

The vertex $u$ is a unit, since a heavy $u$ would force any of its nonzero linking neighbors to be isolated too. Every heavy vertex links only $u$, by the degree restriction in §3. There are at least two heavy vertices by §2, and if exactly two, their pair must be the omitted edge.

Each heavy vertex therefore has a local pair with zero linking, and the same holds for every other vertex off $u$ by taking a local heavy neighbor. Thus all $|c_i|=1$ off $u$. No local pair there can have nonzero linking. Only two units could do so, and $|c_i c_j-x^2|=1$ with $|c_i c_j|=1$ forces $x=0$ over the integers.

Even a single omitted pair off $u$ must have zero linking. Otherwise it is a pair of units and the principal minor deleting $u$ is, up to sign, $c_i c_j-x^2$. This minor has absolute value $m_u=1$ by the old linking theorem, giving the same contradiction. Now $c_i=z_{iu}$ proves the claimed star. Every local pair off $u$ is an actual unlink by the [zero linking conclusion of the one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md). The argument allows one missing pair with zero linking and makes no assertion of simultaneous splitting.
