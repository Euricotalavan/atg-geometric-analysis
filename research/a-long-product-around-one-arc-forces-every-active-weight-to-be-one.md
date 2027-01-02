# A long product around one arc forces every active weight to be one

Use the [one-section hypotheses](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md). A pure planar page $F$ on $G+1$ rims, $G\ge2$, with nonzero actual meridian weights, gives the filled manifold $M\# L$ with $M$ an irreducible integral homology sphere of Heegaard genus $G$. A section $J$ lies on the rational homology sphere side and its exterior there is a solid torus. Thus its exterior in the filled manifold is
$$
                      E=M\#(S^1\times D^2).
$$
For each retained core $K_i$ put $m_i>0$ for the absolute time degree of its meridian, and $a_i=\xi(K_i)$ for its winding, using a generator $\xi:H_1(E;\mathbb Z)\to\mathbb Z$.

**Theorem.** Every active label has weight one:
$$
                            a_i\ne0\quad\Longrightarrow\quad m_i=1 .
$$
In particular some retained weight is one. The all-nonunit case is excluded, including all the disconnected stars. The proof needs neither strong irreducibility nor the choice of a page without a singleton.

The change from the [single-incidence argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f08bb473a55f72feafe90d2152ba6d0e0ead596b/research/no-single-incidence-on-an-active-lifted-page-rim.md) is to use two nearby levels of **one** page arc and take the **long** interval between them for the handlebody containing the old tori. The local circle then has only two page portions. They project to the same reference page from different times and need not be disjoint there.

## 1. The splitting and the sphere

Take an essential sphere $S$ in $E$ minimizing its contacts with the retained cores. Write $F^\circ$ for the page punctured at $J$. As in [the tangle theorem, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md), use small adapted tubes of the retained cores with meridian disk contacts, straight boundary meridians and Morse position for time on the remaining punctured sphere $S'$. Closed intersection circles at regular levels bound disks on $S'$ missing all the punctures. The number of contacts is positive, and an untouched label has $a_i=0$.

Fill the section boundary at the disk slope of the solid-torus summand of $E$. Use [the cyclic splitting, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md). In degree $n$ for $\xi$, the resulting closed manifold is
$$
                 Y^0_n=(\#^n M)\#(S^2\times S^1),
                      \qquad g(Y^0_n)=nG+1 .
$$
For **any** proper closed interval $I$ of positive length on the time circle, the first handlebody downstairs is the product $F^\circ\times I$ with all the old solid tori, attached on their vertical annuli over $I$. The section annulus over $I$ is free. The other product gets just the new torus. They have genus $G+1$ and lift to a minimal splitting of genus $nG+1$. In particular a proper page arc between section rims in the lifted product gives a proper disk by crossing with $I$. A local circle in this handlebody cannot meet such a disk transversely once by [the local graph theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md).

## 2. A local circle using one arc at two times

Suppose $a_i\ne0$, $m_i>1$, and at some regular time there is a page arc from $i$ to a **different** label $j$. Set that time equal to zero in $\mathbb R/\mathbb Z$. In a small regular interval about zero this arc sweeps out an embedded rectangle on $S'$. Choose $\epsilon>0$ small enough for the rectangle to extend from $-2\epsilon$ to $2\epsilon$. In §1 use
$$
                    I=[\epsilon,1-\epsilon].
$$
Both end arcs of the rectangle are in the interior times of this product, at $2\epsilon$ and $1-2\epsilon$. Its middle goes through the missing short interval.

At $i$ the two ends lie on the boundary of a single fixed meridian disk of $S$. Join them by a chord interior to that disk except at its ends. Do the same at $j$. The two page arcs and these two chords form an embedded circle $C$ on $S$. In particular it is local. The circle itself lies in the interior of the first handlebody. Its two chords use the old solid tori, which belong entirely to that handlebody. Each end attaches at an interior point of the corresponding attaching annulus. There is no need for the rectangle to lie in the handlebody.

Lift $S$ once in the degree $n$ cover, with $n$ a large multiple of $m_i|a_i|$. The chosen lift projects homeomorphically, so the lifted circle is local as well. Trivialize the lifted page product over $I$ by lifting a downstairs trivialization.

**Different lifted rims at the two times.** A lifted solid torus over $i$ contains $m_i$ lifted page rims at each time. Each such rim meets a given lifted meridian just once. Indeed the covering degrees of the solid torus and the page rim are $n/|a_i|$ and $n/(m_i|a_i|)$ respectively. The longitudinal winding of the lifted rim is therefore one in absolute value, and the slopes are straight.

On the boundary of the chosen lifted meridian disk at $i$, time is a connected degree-$m_i$ covering of the time circle, after orienting it positively. Transport the point at time $2\epsilon$ along this meridian in increasing time through the long interval to time $1-2\epsilon$. This stays on one family of lifted page rims in the product over $I$. It does **not** end at the point of the other arc. In fact continuing that other point forward over the short interval through zero leads to the original point at $2\epsilon$, by the lifted rectangle. Agreement would give a closed lift of one turn on the meridian, impossible since $m_i>1$. At the second time the two different points on this meridian are on different rims by the single-intersection calculation. Hence the two arcs, projected in the product to a common lifted page, have their $i$ ends on different boundary components. This argument uses the actual short rectangle for identification through zero and the opposite long interval for projection.

## 3. A single crossing despite possible intersections of the projections

Call the two projected lifted page arcs $\alpha,\beta$ and let $U$ be the lifted rim at the $i$ end of $\alpha$. Only $\alpha$ meets $U$ and only at one endpoint, since $j\ne i$. Choose downstairs on the reference page a proper embedded arc from $i$ to the section rim, transverse to both downstairs projected arcs and with endpoints off their ends. Let $b$ be its total number of crossings, counted separately for the two projections. This finite number is independent of $n$.

Take $n/(m_i|a_i|)>b$. There are this many lifts of the access arc starting on $U$. At most $b$ meet $\alpha$ or $\beta$, since each of these two individual arcs projects one-to-one onto its downstairs arc. Thus one lift misses both. A thin parallel of $U$ crosses $\alpha$ once and misses $\beta$. From the lifted section rim run two close copies of the clear access arc to that parallel and join them by going around it except for a small interval at the access point. This is an embedded proper arc between section rims with precisely one crossing in total. The collar and the parallel copies can be taken sufficiently small by compactness. No disjointness between $\alpha$ and $\beta$ is used.

The product disk of §1 misses both chords in the old tori and hits the lifted circle exactly once, on the page arc projecting to $\alpha$. This contradicts minimality. Thus **at every regular time every end at an active nonunit label returns to that same label**.

## 4. Connectivity through the turn

We explain why an isolated collection of returning arcs for the entire turn cannot coexist with other touched labels. Close $S'$ by the actual annuli over the inside intervals, as in [the switch count, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md). The result is a connected closed oriented surface with circle-valued time. A level circle using an annulus consists of page arcs and slots. On such a circle all slots are at $i$ or none are, by §3. Color these two possibilities differently.

The Reeb graph of time is connected. A regular edge without slots is an old level circle which bounds a disk on $S'$ with no punctures. Hence cutting the graph at such a level cuts off a side containing no slot edge. In particular two edges using slots can be joined through edges using slots only. Equivalently one may prune the old trees as in the cited count.

At a saddle the adjacent level circles involved undergo a merge or split, and their slots are transported without changes at the annuli. The single circle on one side carries the union of the slots of the other side. Therefore all incident edges with slots have the same color. Centers do not involve slots. The same conclusion is immediate if there is no critical point. Connectivity now forces only one color to occur.

Since an active $i$ is touched, every touched label would be $i$. All other windings would vanish, contradicting
$$
                             \gcd_l |m_l a_l|=1
$$
from [the cyclic splitting, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md). This proves the theorem.

In a star one can bypass §4 for the all-nonunit exclusion. The gcd requires at least two active labels, so there is an active peripheral puncture. Any one of its spokes contradicts §§2–3. The theorem by itself does not give a meridian assignment when inactive nonunit labels remain.
