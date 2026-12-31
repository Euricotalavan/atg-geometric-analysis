# Exterior intervals and cycle values on a page tree

Keep the [one-section hypotheses](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md) and the [star hypotheses](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md). In particular $M$ is an irreducible integral homology sphere of Heegaard genus $G\ge3$, the retained page is planar on $G+1$ rims, and the splitting putting just the central cap $w$ on the short product $X$ is strongly irreducible. The sphere $S$ in the section exterior minimizes contacts with the retained cores. Its section side $B$ after restoration is a ball by [the two-bank construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). Work on a cleaned regular page with no singleton inside disk. Every page arc meets $w$ and some return there.

Let $p$ count actual inside intervals of the central core. Its $2p$ punctures are the vertices of the sphere graph $\Lambda$ of returning arcs. Use the tree $T$ obtained by cutting the page along these same arcs, capping all $G$ other rims with marks. The marks are distinct vertices, all leaves are marked, and the unmarked vertices are disks on one side or the other of $S$. Indeed each spoke to another rim lies in the region of that mark. See [the tree description, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/strict-central-contact-bound-and-a-common-crossing-disk.md).

The main result here compares the binary values of cycles of $\Lambda$ along the tree to the actual slot counts **outside** the ball. Its use in the bound $p\ge G+1$ is given in [the companion proof](one-more-central-interval-in-a-star.md).

## 1. The two interval systems

In oriented page order on $w$ the physical inside and outside intervals alternate. Index them as
$$
          A_i,\ B_i,\ A_{i+1},\ B_{i+1},\ldots\qquad (i\bmod p)
$$
with $A$ inside and $B$ outside. This pattern repeats once per sheet. The notation $B_i$ refers only to a physical interval. The slot of $A_i$ starts at $x_i$ and ends at $y_i$, meaning the corresponding punctures on $S$. The slot of $B_i$ goes from $y_i$ to $x_{i+1}$. Thus every returning edge joins a $y$ to an $x$. Indices refer to physical intervals even when slots are different copies.

Every unmarked vertex of $T$ has its row of counts on the $p$ intervals of its side, with row sum its degree. Each such row is primitive over the integers. In fact on either side remove thin open tubes of all the physical strands. The meridians of the strands generate the first homology there. Replacing the tubes kills just these meridians by two-handles and gives a ball or the punctured homology sphere. An unmarked disk in the page is a proper disk in this strand exterior, even if the section passes through it, since the section has been restored. Its intersection numbers with the coherently oriented meridians give its slot counts. They are not all zero, so the disk is nonseparating and a dual loop gives intersection one. This proves primitivity on both sides.

**Consecutive disks.** A path in $T$ has at most $p-1$ consecutive unmarked vertices of degree two. If the path goes from a particular unmarked vertex $v$ into such a string of length $p-1$, the two slots at $v$ on the sides of the first edge of the path are on the same physical interval.

Indeed let the edge entering the string be $y_i x_j$. If the next region is outside, its two slots use $B_i,B_{j-1}$. The next edge joins $y_{j-1}$ to $x_{i+1}$, and the next inside pair uses $A_{i+1},A_{j-1}$. Continuing in this order gives differences of physical indices
$$
                 j-i-1,\ j-i-2,\ j-i-3,\ldots\pmod p.
$$
If the first region is inside the pairs start with $A_i,A_j$ and $B_{i-1},B_j$, giving differences $j-i,j-i+1,\ldots$. These lists just follow the two ends of successive parallel cuts in the disk with the other rims capped. None of the displayed differences can vanish by primitivity. A string of length $p-1$ therefore has zero as the preceding difference, giving the last assertion.

## 2. A rank formula

Let $R$ consist of all the returning arcs or a subset satisfying these conditions.

* Keep every returning arc at an unmarked inside disk.
* On contracting in $T$ the edges omitted from $R$, no two marks merge.

Write $T_R$ for this tree. Every omitted edge is incident to a mark, since the inside region along it must be marked. Thus the remaining unmarked vertices are still actual unmarked disks, with all their incident arcs kept. Use $\Lambda_R$ on all $2p$ punctures, with just the edges in $R$, and write $c_R$ for its component count including isolates.

Work over $\mathbb F_2$. Suppose the inside rows of the unmarked disks have rank $p$. This holds when $\Lambda$ is connected, by [the integral row theorem, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). Let $s_R$ be the rank of the remaining unmarked **outside** rows in the quotient
$$
             \mathbb F_2^p/\langle(1,\ldots,1)\rangle .
$$
For a cycle of $\Lambda_R$ assign values to the vertices of $T_R$ changing by one across just the edges of the cycle. There is a unique assignment up to adding a constant, since $T_R$ is a tree. Restrict to the $G$ marks, still modulo constants. Write $h_R$ for the rank of this linear map on the cycle space. Then
$$
                         h_R=G-p+c_R-1+s_R .                         \tag{1}
$$

To prove this let $x,y$ count the unmarked inside and outside vertices of $T_R$, and $r_R=|R|$. For the kernel, normalize the mark values to zero. A choice of values on the unmarked vertices now selects the sum of the corresponding edge stars modulo two. Conversely such a choice is recovered from the resulting edge set since a mark is fixed at zero. Write $u$ and $v$ for the sums of the selected inside and outside rows. The cycle equations at $y_i$ and $x_i$ respectively are
$$
                         u_i+v_i=0,\qquad u_i+v_{i-1}=0 .
$$
Each slot at an unmarked vertex contributes just once at each of its two punctures. Contributions from the two sides of any edge selected twice cancel. Thus $v$ must be constant and $u=v$. The outside choices have dimension $y-s_R$, and each has a solution space of dimension $x-p$ on the inside by full rank. The kernel dimension is therefore $x+y-p-s_R$. Subtract from $r_R-2p+c_R$, using $x+y=r_R+1-G$, to get (1).

In particular if $p=G$, $c_R=1$ and all cycles give constant values on the marks, **each remaining unmarked outside disk has degree at least $p$**. Its row is constant modulo two by (1), and that constant is one by primitivity.

## 3. Two tests for equality of mark values

First take any simple cycle in $\Lambda_R$. Its edges cannot meet the path between two marks of $T_R$ exactly once. Indeed the path lifts to the corresponding path on the original tree, with only omitted edges added. Run a page arc between the two distinct noncentral rims crossing just those returning edges once each. Such an arc is obtained by joining the successive cuts in their disk regions, avoiding the other capped holes. Spokes need not be avoided here. Its product disk in $X$ misses the radial extensions in the central torus. A single crossing with the cycle would give a proper disk hitting a local circle once in a minimal splitting, impossible by [the local graph theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md). The cycle is local because it lies on $S$.

For the second test use **all** returning arcs. Put $r=|R|$, $c=c_R$, $f=r-2p+2c$. Join two marks when they have distance $f$ on $T$. Every cycle gives equal values at these two marks. Indeed by [the polygon intersection argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md) all mark distances are at least $f$. For a pair at that distance a product disk can avoid all spokes and its rim meets the $f$ boundary polygons at least twice each, with total $2f$. Each polygon is therefore met exactly twice.

Modulo two, each polygon reads the corresponding boundary walk of the thickened sphere graph on the returning edges. The two copies of a crossed edge on the product disk boundary count the two sides of the edge, with repetitions if they belong to one polygon. Thus every such boundary walk meets the tree path evenly. These walks generate the binary cycle space, since each component thickens to a planar surface retracting to that component and the extra strips at spokes are terminal. This proves the test. In particular if this graph on the marks is connected then $h_R=0$.
