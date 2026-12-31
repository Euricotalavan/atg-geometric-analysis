# Repeated heavy contacts in every section ball

Let $Q$ be an irreducible closed oriented simply connected source of Heegaard genus $G\ge3$. Use the [saturated local cap setup](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md), with a pure planar page on $b$ rims, positive meridian degrees $m_i$, and one rim per torus. Call a label heavy when $m_i>1$, a unit otherwise. A set $S$ of $s=b-G-1>0$ labels lies in a ball. Cap their page rims, keeping the meridian fillings on the remaining labels $B$. The result $Y$ is homeomorphic to $Q$, with a planar page on $d=G+1$ rims. Write $J_i$ for the inverse sections and $K'_j$ for the retained cores.

**Theorem.** Fix $i\in S$. If $J_i$ is not isotopic to a retained meridian in the exterior of the retained link, then in **every** ball containing $J_i$ in its interior some heavy $K'_w$ has at least $G+1$ inside intervals. All spheres here are transverse to the retained cores. Other inverse cores are forgotten when asking for the isotopy or choosing the ball. The heavy label in the conclusion may depend on the ball.

Thus a ball with at most $G$ intervals of each heavy label suffices for an actual meridian annulus, regardless of the numbers of unit intervals. No disk hypothesis on the original cores is needed.

## 1. Minimizing below a given vector of counts

The exterior of $J_i$ in $Y$ is $Q\#(S^1\times D^2)$. Take the boundary of the proposed ball. This is an essential sphere there, since the torus is on the inside and the outside is a punctured $Q$. Among essential spheres having **at most** its number of contacts on each retained core, minimize the total. Call the resulting sphere $T$ and its side containing the section $V$. It is a ball by the prime decomposition of the section exterior and restoration of its tube.

Here are the minimum properties used in the [section tangle argument, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md).

* The contacts cannot all disappear, by irreducibility of the bundle drilled at the section. No whole retained core is local, by the [minimal splitting test, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md).
* In the bundle drilled at the section the punctured sphere is incompressible. A compression gives two spheres, each with fewer contacts and **no increase on any label**. At least one is essential in the section exterior by the usual reverse tube argument. A bridge disk in the section exterior, clear of the other strands, would remove two contacts of just one label.
* Consequently regular pages have exactly the cleaning and essential-arc properties of the cited argument. Closed intersection curves can be removed on any one page without changing its arcs or the punctures. The inside regions are disks. A slot is the part of a page rim over a physical inside interval, repeated $m_j$ times at an interval of $K'_j$. A disk with just one slot must contain the section point.

This explains the use of the constrained minimum below. The sphere need not be least among spheres allowed to increase some of the counts. The subsequent slot, polygon and tree arguments use the preceding properties, with no further contact reduction. The inside-interval count of any label is half its number of punctures.

At least one contacted label is a unit. Indeed the [old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) gives a nonzero linking between $J_i$ and some retained unit. Its core cannot lie wholly in $V$ or wholly outside it.

## 2. A page without a singleton

If every regular page has a one-slot disk, its slot persists. We give the detail for mixed weights. The [slot permutation](https://github.com/Euricotalavan/atg-geometric-analysis/blob/39b6fe7d2b7ac7e204beb4e67664f185624d2f46/research/section-sphere-switches-and-primitive-disk-counts.md) changes at a four-ended saddle by a transposition. The unique singleton on either side must therefore persist. Merging it would destroy it without creating another, and a split elsewhere would leave it untouched. Other events preserve the bounding arc up to isotopy in the punctured page. Thus the slot returns to itself after a turn. Over a fixed interior point of its physical interval the slots are the sheets of the connected meridian covering of degree $m_j$. The return permutes them cyclically, so $m_j=1$.

Join the section point within the disk to this point of its moving slot. As in [the unit-contact lemma, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md), the arc class persists through the events, and matching it across the seam gives an embedded annulus to an actual meridian. None of the other slots has to be on a unit for this last argument.

We may therefore use a regular page without a singleton. Put one endpoint of a two-page splitting at this page and move the other around the open turn. Assign any nonempty proper set of tori to the first product $X$, the others to the complementary product $Z$. By the [two-product construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) the genus is $G$. These splittings are strongly irreducible by minimality and Casson–Gordon, since $Q$ is irreducible and has no positive-genus closed two-sided incompressible surface.

We use the [polygon sweep, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md). For each fixed assignment all polygon rims coming from the page arcs are essential. A disk bounded by one would require two leaf disks after cutting along the middle circles of the joining annuli. No leaf is possible on the fixed page, and two disjoint leaves on the moving page cannot both contain the section point. The polygons bound disks on the sphere. No nesting and strong irreducibility give one common disk side, unchanged across a saddle by disjoint representatives of the two resolutions. This part of the sweep uses no assumption on which arcs meet which labels.

In a sufficiently short product, an arc with both ends at free rims gives a disk by taking its product. An end at a torus assigned to this product is equally usable if it is a unit. Its meridian disk attaches along one interval only. For two such ends the disks are distinct, since a physical unit puncture has only one end. All these disks have polygon rims. Thus one cannot get a disk this way at both short ends of the sweep, one on each side.

## 3. One unit endpoint forces the star

Choose an arc at the contacted unit from §1. Its other endpoint must be at a heavy $w$. Indeed if both endpoints were on units, assign their tori to $Z$ and some other torus to $X$. This one arc gives disks at both short ends.

Assign **only** $w$ to $X$. The chosen arc gives a disk when $Z$ is short, using the free end at $w$ and the unit meridian disk. An arc missing $w$ would give a disk when $X$ is short. Thus all arcs meet $w$. Some must return to $w$, since otherwise each puncture disk at $w$ together with its terminating strips would itself give a disk in short $X$.

These are precisely the hypotheses of the [central polygon bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md) and its [strict improvement](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0d9fdd07c7da34ef09003193d7bbf24fddef0f65/research/one-more-central-interval-in-a-star.md). In particular the central count is the number of **physical inside intervals** of $K'_w$. For clarity about the minimum, the polygon bound uses the absence of a singleton, essential arcs, strong irreducibility and the integral disk rows. The latter come from planarity of splitting pieces in the ball. The improvement uses the same rows, the [exterior interval and cycle tests](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0d9fdd07c7da34ef09003193d7bbf24fddef0f65/research/exterior-intervals-and-cycle-values-on-a-page-tree.md) and counts on the cut tree. They use primitivity of the disk rows on the two sides of $T$ and minimal genus of the splitting. All hold for §1. It follows that $T$ has at least $G+1$ inside intervals at $w$, and hence so does the given ball. This proves the theorem.

## 4. Actual original balls

Suppose also that the original cores individually bound disks. If $B$ contains a heavy label then some $J_i$ cannot be a meridian. Otherwise the [coprime target theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/71fb45381a0b04a2597b36097a92a84fc4bbe0dd/research/coprime-weights-over-every-inverse-meridian-target.md) requires all retained labels to be meridian targets and hence units. More generally any failure of the necessary assignment conditions there suffices.

Take a ball enclosing the original $S$. Operating in it gives a ball again, since its classical comparison is a sphere by genus additivity. The boundary contacts are unchanged. By the theorem one heavy label has at least $G+1$ intervals in it. Also [the individual contact bound, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/71fb45381a0b04a2597b36097a92a84fc4bbe0dd/research/coprime-weights-over-every-inverse-meridian-target.md) requires at least two intervals for every heavy and one for each unit. Thus with $h>0$ heavy labels in $B$, the total interval count is at least $d+h+G-1$. If each heavy has an even number of inside intervals it is at least
$$
                        d+h-2+2\left\lceil (G+1)/2\right\rceil .        \tag{1}
$$
We require the evenness separately for this rounding. Zero linking with a section by itself would not control the number of intervals in an arbitrary ball.

In a clasp-only disk system where the selected disks form a forest, use the disjoint ball neighborhoods of the trees and join them by thin tubes clear of all old cores. There are exactly $\sum_{i\in S}n_{ij}$ passages of $j$ through these balls. Each clasp contributes one transverse hit on the selected disks, which are otherwise clear of the unselected knot. The evenness required in (1) holds, since $n_{ij}\equiv z_{ij}\pmod 2$ and $z_{ij}=0$ for each retained heavy $j$ by the old linking theorem. Thus at least one retained heavy has
$$
                      \sum_{i\in S} n_{ij}
                         \ \ge\ 2\left\lceil (G+1)/2\right\rceil .       \tag{2}
$$
When $s<d$ a retained heavy is automatic, again by the coprime target theorem.
