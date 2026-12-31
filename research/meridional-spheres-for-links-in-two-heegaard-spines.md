# Meridional spheres for links in two Heegaard spines

Let $M=X\cup_\Sigma V$ be a closed orientable irreducible $3$-manifold with a strongly irreducible splitting of genus at least two. Let $L$ be a link made of pairwise disjoint embedded circles in the union of the two spines, with each circle in one spine. Assume no component lies in a ball. This last condition holds, for example, for handle cores with dual disks in a minimal splitting, by [the local graph theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md).

**Theorem.** For a ball $B$ let $S=\partial B$ meet $L$ transversely in $2k>0$ points, and let $P$ be the punctured sphere in the link exterior. Then the following hold.

1. For $k=1$ the inside interval has a bridge disk in $B$. For $k\ge2$ the surface $P$ is compressible in the link exterior.
2. A compression on the ball side separates the inside tangle into two nonempty subtangles by a disk disjoint from $L$. A compression on the other side gives a larger ball containing $B$ with strictly fewer contacts.
3. If the $k$ inside intervals are on $k$ distinct components, they form a trivial tangle. In general every nonsplit subtangle in a subball with two or more intervals must repeat a label.

The whole link may use both sides of $\Sigma$. The result applies to every sublink as well. No absence of trivial cones is assumed.

## 1. An annulus from a spine circle

We use the sweep argument of Jesse Johnson, [*Locally unknotted spines of Heegaard splittings*, Proposition 3.1 and the proof of Lemma 4.2](https://arxiv.org/pdf/math/0411065), Algebraic & Geometric Topology 5 (2005), 1573–1584. We describe the part we need, since the local unknottedness conclusion of that paper has an extra condition.

Enlarge $B$ slightly to a ball $B^+$. Use a sweep-out for the two chosen spines. By Proposition 3.1 there is an interior level containing no essential simple closed curve of that level in $B^+$. Indeed otherwise the splitting would be weakly reducible. Between $B$ and $B^+$ take a transverse intermediate sphere. All its intersection circles with the level bound disks on the level. The component carrying the genus after these cuts is outside the intermediate ball, since it contains essential curves.

Choose a component $K$ of $L$ meeting $S$. It cobounds an embedded annulus with a curve of this level outside $B$, with the annulus otherwise disjoint from $L$. To see this, first parallel the simple spine cycle to the boundary of a small regular neighborhood of its spine, using strips in the edge tubes and joining them through the vertex balls. Extend along the product up to the chosen level on its side. The final parallel can be isotoped off the finitely many outermost disks on that level into the component carrying the genus. Perform this last isotopy in a terminal product collar. The other spine is on the far side of the level and the remaining circles of the first spine are missed. This uses just one annulus.

## 2. The innermost arc

Suppose $P$ is incompressible. Intersect this annulus transversely with $S$. Each closed intersection curve bounds a disk on the annulus, since an essential circle would make $K$ isotopic to a circle on $S$, hence local. Such a disk misses $L$, so the curve bounds a disk on $P$ by incompressibility. Equivalently one can first trim small link tubes and use the loop theorem.

Choose an innermost such disk on $P$. Its interior also misses the intersection arcs since they have ends at the punctures. Replace the disk on the annulus by a slightly pushed copy of this disk, smoothing at the seam to remove the circle. The result is still an embedded annulus with the prescribed boundary and interior disjoint from $L$. This operation needs no control of any other annulus. Repeat to leave just arcs.

All the arcs have both ends on $K$. Each cuts off a disk from the annulus on the side away from its other boundary. An innermost one gives a disk with boundary a subarc of $K$ and an arc of $S$, and with interior missing $L\cup S$. For $k\ge2$ a small neighborhood of this bridge disk and its strand on that side gives a compression of $P$. The frontier disk cuts off precisely the two ends of the strand on $S$, leaving at least two punctures on the other side. This is a contradiction.

For $k=1$ the annulus $P$ is incompressible since compression would yield a sphere meeting $L$ just once, impossible by separation. The bridge disk cannot be outside, since then the only outside interval of $K$ could be pushed into $B$ and $K$ would be local. This proves the first assertion.

## 3. The two sides of a compression

An inside compression is a proper disk in the ball disjoint from all strands. Each side of its boundary contains punctures by essentiality, and each interval lies on a single side.

For an outside compression, cut $M-\operatorname{int}B$ on its disk. This separates the punctured manifold, as can be seen by closing the disk with a disk on $S$ and using separation of the resulting sphere. The two pieces each have sphere boundary. One is a ball and the other a punctured copy of $M$, by irreducibility. Adjoin the first piece along its disk on $S$ and smooth. This enlarges the ball and replaces a disk containing punctures by a disk missing $L$. A small collar gives strict containment without additional hits.

If each touched label occurs just once, an outside compression is impossible. The enlarged ball would still have to touch every such label, and no component can be wholly inside it. For $k\ge2$ we therefore obtain an inside splitting disk. Repeat in the two balls, rounding their edges away from the strands. At $k=1$ there is an inside bridge disk. This gives a trivial tangle by induction, since the bridge disks on each side can be kept off the gluing disk by moving their boundary arcs on the boundary sphere away from that disk. Equivalently one can first move the gluing disk to a small free disk by a boundary isotopy fixing the punctures.

## 4. Application to a saturated inverse section

Use the [one-section setting](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md) with the [two-product splitting](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md), assuming strong irreducibility. All retained cores are simultaneously disjoint circles in the two spines. On each side the free-rim strip construction displays the attached solid tori as solid-torus summands joined along disks. Their cores can all be kept in a spine and have individual dual disks. The splitting is minimal and the section side of the sphere is a ball.

Let $S$ be a sphere minimizing the contacts among essential spheres in the exterior of the inverse section $J$. Let $B$ be its side containing $J$. If $k>1$, **the tangle in $B$ splits**. In fact the outside compression would enlarge $B$ keeping $J$ inside and give another essential sphere with fewer contacts. Equivalently the punctured sphere is incompressible before restoring $J$, by §1 of the one-section reference, and an outside compression would miss $J$.

Every inside splitting disk has to meet $J$, by the same incompressibility. It meets $J$ evenly since it separates the ball. This gives a minimum of two geometric hits. It does not say the whole tangle is trivial when labels repeat, or that a splitting disk can be used in the drilled exterior. See the [page disk test](whitehead-graphs-of-the-page-disks-at-an-inverse-section.md) for a restriction on its position.
