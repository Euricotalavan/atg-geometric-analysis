# Sixteen contacts for two inverse strands

Use the [five-strand setting](a-five-strand-matching-argument-and-one-twist-on-the-original-page.md). Thus a sphere separates $J_1,J_2$ together from three retained tips $T$ in a closed pure braid about $A$, and all three pair linkings in $T$ are nonzero. Use these two successive changes of filling.

1. At the three tips $T$ give the slopes of degree one producing a minimal ordinary four-rim page double of a closed orientable irreducible source $Q$ of genus three without any closed connected orientable positive-genus $\pi_1$-injective surface.
2. Additionally operate on the two components of $J$ to get the same closed source up to homeomorphism, now with the actual $A$ local.

**Theorem.** The two components of $J$ have nonzero linking. Every sphere separating them together from $T$ has at least sixteen transverse contacts with $A$. The minimum is divisible by four.

This concerns the physical axis. It applies to a four-site root when the whole inverse set there consists of two strands and is supported in a ball away from the other three roots, under the indicated linking hypothesis on those three. Neither the support hypothesis nor the reduction to two tips is automatic.

## 1. A window of pages that rules out locality

By [the ball argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7daddfaea4a9ba05525b5fe723cec839fc98eae4/research/splitting-spheres-and-a-change-of-tangle-on-the-original-axis.md) the indicated operation in a splitting ball replaces the ball by another ball. We can therefore treat it as a tangle replacement in $Q$. A replacement on one axis arc does not affect locality in either direction. The initial binding is nonlocal by [the one-disk theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7daddfaea4a9ba05525b5fe723cec839fc98eae4/research/a-single-meridian-disk-in-a-minimal-heegaard-splitting.md).

If the linking in $J$ is zero, the [split-unlink theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fbda77adf1faf980ff6a6784437de15aef3a18ce/research/exchange-rigidity-and-simultaneous-root-restoration.md) gives two disjoint spanning disks missing $T$, each meeting $A$ once. Thin disjoint balls around them suffice for the surgeries. Each is replaced by a ball by prime uniqueness and the assumed closed result. Two single-arc changes cannot give locality. This excludes zero linking.

Now take a minimizing splitting sphere $S$ as in the five-strand proof, with $2k$ contacts. The cases $k=1,2$ are excluded by [the one-arc and four-contact arguments, §§2–3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7daddfaea4a9ba05525b5fe723cec839fc98eae4/research/splitting-spheres-and-a-change-of-tangle-on-the-original-axis.md). All other possible $k$ are even. Use the regular states, switches and steps of the five-strand proof with even-excess side $J$.

We will exhibit, for $k=4,6$, a proper angle interval containing a connected union of singular stars on $S$ through all the contacts. On the pages of this interval we will have a family of arcs from a fixed point of an exterior axis interval to a fixed tip of $T$, disjoint from each star at its own time.

To see why this suffices, take a spanning tree of the stars, adding nothing off the sphere. After the $T$ surgery the arcs give a product disk in the minimal page handlebody of this interval. It misses the tree and meets the outside intervals of $A$ once altogether. Enlarge the angle interval slightly at the two ends, keeping it proper. One can adjust in the tip collar to use a fixed binding endpoint. The [tree argument, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7daddfaea4a9ba05525b5fe723cec839fc98eae4/research/splitting-spheres-and-a-change-of-tangle-on-the-original-axis.md) puts the entire changed ball tangle in a thin neighborhood of the tree, with the outside axis intervals pushed into the same handlebody. This retains one geometric hit on the disk, contradicting locality by the one-disk theorem.

## 2. The tree of regions at a zero state

At zero excess for $J$ there are two one-interval regions with one tip of $J$ each. Call these the tip regions. There are also
$$
                         h=(k-2)/2
$$
two-interval regions with no tips, called strips. The dual tree of the $k$ arcs on the page has the $T$ regions and $J$ regions as its two vertex types. Each tip region is a leaf. Each strip joins two different $T$ regions. Suppressing the strips leaves a tree on the $T$ vertices together with the two attached tip leaves.

At this state the $T$ excess is three. Precisely one $T$ region has at least four marks, since one has just merged from two regions each having at least two marks. This same region must split next. Indeed the next switch increases $J$ excess, and a split requires at least four marks. Thus both switches adjacent to the zero state involve the same $T$ vertex, denoted by $X$ at this state.

There is exactly one step in which the two tips of $J$ come together. Call it the return. All other $k-2$ steps are flips, each merging two $J$ regions and then splitting the result with a different pairing. Travel away from the return in either direction. In the first zero state both tip regions are adjacent to $X$. Include the switch ending the return as the first star in our window. That star already connects the four contacts of the two tip intervals.

Each initial strip must eventually participate in some flip. Otherwise its interval pair would be a component without a tip in the graph of all pairs, impossible by §4 of the five-strand proof. Until its first flip its two sides retain their endpoints.

## 3. Finding the last strip when $h\le2$

For $h=1$ the first flip necessarily uses a tip region and the one strip. The far vertex of this strip, away from $X$, is a $T$ leaf.

For $h=2$ we claim there is a direction out of the return in which the first flip uses a tip region and a strip. Suppose it joins the two strips instead. Both strips are incident to $X$ and their other ends are distinct leaves, say $Y,Z$. After the first switch the four-interval $J$ disk has two sides against the two parts of the split $X$ and the other two sides against $Y,Z$. The switch finishing the flip must use these **other two sides**. Indeed the only two noncrossing pairings of four cyclic intervals use the two different pairs of opposite arc sides as dividing chords. Hence the newly merged $T$ region, which must split next, is formed from $Y,Z$. Neither tip region is adjacent to it, since both stayed against parts of $X$. The second flip must also use just the two strips.

If this happened in both directions, all four flips would miss both tip regions. Neither tip pair of marks could then connect to the remaining marks in the graph of all pairs. The unique return only reuses the same tip partners. This is impossible, proving the claim.

Choose the direction in the claim. Let the first strip used be $P$, and the other initial strip $R$. The latter leads to a $T$ leaf in the initial tree rooted at $X$. Indeed $P$ is incident to $X$ and there are only two edges after discarding the tip leaves. This holds both when $R$ is incident to $X$ and when it is incident to the other end of $P$.

In either case $h=1,2$, call the last initial strip used $R$ and denote the $T$ leaf at its far end by $Y$. In the case $h=1$ this just means the one strip. End the window at the second switch of the **first** flip involving $R$. The window is proper, since it uses only the final switch of the return and leaves out the open interval between the two return switches.

## 4. A connected set of stars and one surviving disk

As we traverse the chosen window, the stars connect all the endpoints of the intervals encountered. Here are the details.

* When a tip region and a strip merge, the intermediate $J$ region has three intervals. Its entering and exiting chords use different pairs among the three arc sides. Thus the two stars together cover the six contacts and are connected through the endpoints of their common side. This adds all endpoints of the new strip if the tip interval was already connected.
* When a previously reached strip and a new strip merge, the two stars use complementary sides as in §3. Each star includes two endpoints from each of the two old strips. In fact the entering star uses one whole arc side from each, and the exiting star uses the two untouched sides. Hence, although these stars need not meet each other, both join the connected set already constructed.

At $h=2$, after the first flip all intervals except those of $R$ have been reached. Any intervening flips before $R$ is used involve only those already reached. Their stars meet the connected set. These observations prove the assertion in both cases. Stars of different angles are disjoint except at shared axis endpoints.

The single arc cutting off $Y$ has fixed endpoints until the very last switch of our window. Its interval is exterior. It cuts off at least one tip of $T$ by essentiality. The arc cannot change while $R$ is untouched. At the beginning of the first flip using $R$, the side against $Y$ cannot be selected because its $T$ region has only one arc side. Thus the first switch of that flip also misses this arc. The last switch uses the arc in a merge on the $T$ side.

Choose a tip in $Y$ and connect it to a fixed interior point of the leaf interval. Transport this arc inside the leaf for the whole window. The cutting arc varies by isotopy there up to empty-disk detours, which one can interpolate as in §1 of the five-strand proof. At intervening switches the leaf is unaffected. At the final merge keep the path off the small saddle band, in the part of the leaf clear of the contraction. The same choice is possible at the starting star, which misses the leaf. This gives a family disjoint from every chosen star at its time. The argument of §1 proves the contradiction.

Consequently $k$ is even and $k\ge8$. This proves the theorem.

## 5. Use at a central site

Use the [actual four-site application, §5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7daddfaea4a9ba05525b5fe723cec839fc98eae4/research/splitting-spheres-and-a-change-of-tangle-on-the-original-axis.md) at a site where all three opposite braid linkings are nonzero. The three tips have the required minimal filling. Restoring all tips at the site returns the source with the actual old disk of the axis. Thus if there are two such tips in a splitting ball the theorem applies with no restriction on their old meridian degrees. A tree branch with two vertices supplies such a ball by the spherical boundary of its bank. This last example presumes that it is the whole inverse set at the site.

The argument uses the fact that with at most two strips there is a direction from the return in which the final new strip still has its original leaf and all earlier strips have been reached. No such assertion about an arbitrary number of strips is needed or inferred here.
