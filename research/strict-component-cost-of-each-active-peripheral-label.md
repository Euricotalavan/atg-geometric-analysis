# Strict component cost of each active peripheral label

Use the [star setup](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md). Thus $G\ge3$, the splitting with just the central cap $w$ on the short side is strongly irreducible, and on a regular page without a singleton inside disk all arcs touch $w$ and some return there. Keep the notation of [the single-incidence theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f08bb473a55f72feafe90d2152ba6d0e0ead596b/research/no-single-incidence-on-an-active-lifted-page-rim.md). A label $i$ is active when the corresponding core has nonzero winding $a_i$ in the section exterior. Write $m_i$ for the absolute meridian weight. Use one lifted sphere in the large cyclic cover specified in §1 there. Let $u_i$ count the distinct lifted solid tori above $i$ touched by this one sphere.

Write $c$ for the number of components of the graph of returning arcs on all central punctures, $C$ for the component count of the full sphere graph, and $c_{-i}$ for its count after deleting all punctures of label $i$ and their incident edges. Count isolates in every case. Let $A$ consist of the active noncentral labels with $m_i>1$.

**Theorem.** For every $i\in A$,
$$
                 c_{-i}-C\ \ge\ u_i(m_i-1)+1 .                       \tag{1}
$$
In particular if $p$ is the number of physical central inside intervals, then
$$
         2p\ge Gc,\qquad c\ge C+\sum_{i\in A}\big(u_i(m_i-1)+1\big).    \tag{2}
$$
Thus if all weights are at least $m\ge2$, then $c\ge m+1$, $f\ge2m+2$ for the number of boundary polygons, and $2p\ge G(m+1)$. If also $w$ is inactive then $c\ge2m+1$.

## 1. Fix a peripheral label

Put $i\in A$, $m=m_i$, and $\Lambda_{-i}$ for the graph after deleting $i$. We will use [the coloring test](all-label-integral-rows-and-a-coloring-test.md). Its disk hypotheses hold. Indeed the tree of the returning arcs has distinct marked regions for all the other rims by [the polygon argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md). In the region of $i$, before cutting on its spokes, the page is an annulus. The spokes run between its boundaries. Each resulting sector meets $i$ in just one rim segment. An inside disk meeting $i$ therefore has one slot there and also meets the center. All disks not meeting $i$ already have slots elsewhere.

Call each lifted torus touched above $i$ a type, and give each physical puncture of $i$ its type as read on the chosen lifted sphere. Form the incidence graph with a node for each component of $\Lambda_{-i}$ and a vertex for each puncture of $i$, joined to its neighboring nodes by its $m$ spokes. Its component count is $C$. Any simple circuit lifts back to a simple circuit of the full sphere graph by taking paths within the distinct nodes used, including the case of two edges to one node.

Consequently no circuit of the incidence graph can visit a type just once by [the single-incidence theorem, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/f08bb473a55f72feafe90d2152ba6d0e0ead596b/research/no-single-incidence-on-an-active-lifted-page-rim.md). In particular the neighbors at any puncture are distinct. Keep just one puncture per type, all its spokes, and all component nodes. The result is a forest, with $c_{-i}-u_i(m-1)$ components. Reinstating the other punctures cannot increase that count, so
$$
                         c_{-i}-C\ge u_i(m-1) .
$$

## 2. The equality pattern

Assume equality. Every omitted puncture has all its neighbors in one tree of the forest. This follows since adding it, even first, cannot decrease the component count. In that tree the chosen representative of its type must occur. Otherwise a path between two neighbors together with the omitted puncture would visit its type just once.

Let $b$ be the omitted puncture and $b_0$ the representative. The $m$ neighbors of $b$ lie in different branches on deleting $b_0$, by the same circuit argument. There are exactly $m$ branches. In each branch the neighbor must be the actual neighbor of $b_0$. Otherwise take the path through $b_0$ from that neighbor of $b$ to its neighbor in any different branch, and close up through $b$. The nontrivial path within the first branch passes through a representative of a different type, present only once in the forest. This contradicts the circuit restriction. Thus **all punctures of a given type have identical sets of neighboring nodes**.

We also need the individual lifted rims on a torus. At each type number its $m$ lifted page rims by $\mathbb Z/m\mathbb Z$ using the cyclic action of the deck subgroup preserving that torus. More explicitly the deck shift by $|a_i|$ generates that subgroup and permutes the rims in an $m$-cycle. Choose an origin independently at each torus. A deck shift between two tori of the label acts by a translation on their rim numbers because it commutes with this generator. The $m$ spokes at any puncture use each number once.

At a given type, any two punctures induce the same bijection from neighbors to rim numbers up to a translation. For $m=2$ this is automatic. For $m\ge3$ the bijections actually agree. Indeed any pair of neighbors gives a four-edge circuit through the two punctures. In its lift the unordered pairs of rim numbers used at those punctures must agree. Otherwise some rim would have just one incidence on the lifted circuit, which is forbidden. The paths in the nodes do not visit label $i$. Intersecting two such unordered pairs with just the specified neighbor in common identifies its number.

## 3. Contradiction from physical transport

Color the component nodes by $\mathbb Z/m\mathbb Z$ so that at each representative the colors of its neighbors are their rim numbers plus one common offset. This is possible independently in each tree, starting at any node and fixing each new offset as we reach the corresponding representative. By §2 the same rule holds at every omitted puncture with its own offset. Thus all $m$ colors occur at each puncture.

On a physical inside interval, transporting any slot from its starting puncture to its ending one gives a translation of the rim numbers independent of the slot. To check this marking, lift each slot starting on the chosen sphere lift. All the slots follow the same physical interval in the solid torus. Their ending points therefore lie on one common translate of the chosen sphere lift, since the endpoints within a meridian disk can be connected there and the strips to the same physical interval give homotopic paths with those end connections. Along the lifted slot one stays on the same lifted rim. Bringing the translated sphere back to the chosen one applies the same deck shift to every ending rim. This proves the translation assertion. Adding the offsets at the two punctures changes the difference by another constant independent of the slot.

Finally the two punctures bounding any outside interval have the same type. That interval is in the punctured $M$ side where the cyclic cover is trivial, so its lift from the chosen sphere ends back on that sphere. The two punctures therefore have the same set of neighbors by §2.

All three conditions of [the coloring test, §2](all-label-integral-rows-and-a-coloring-test.md) hold. Its conclusion $a_i=0$ contradicts activity. This proves (1).

## 4. Add the losses

Start with the $c$ central components. Adjoining a peripheral puncture and all its spokes merges the components at its neighbors. There are no edges between peripheral punctures. Add the peripheral labels in any order, one label at a time. The drop for a particular label $i$ is at least the drop $c_{-i}-C$ when that label is added last. Indeed one can replace each puncture by a fixed tree on its neighbors and count edge insertions that join different components. With fewer earlier edges, every insertion that joined different components still does so. Summing gives the second bound of (2), and $2p\ge Gc$ follows from [the polygon bounds](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md).

If all weights are at least $m\ge2$, the [winding gcd](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md) requires at least two active labels, all touched. Thus $A$ contains at least one label, or two when $w$ is inactive. Each contributes at least $m$ in (2), and $f\ge2c$. This proves the stated consequences. The general case with more components remains open here.
