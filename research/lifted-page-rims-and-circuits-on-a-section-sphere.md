# Lifted page rims and circuits on a section sphere

Use the hypotheses of [Free tangles at a saturated inverse section](free-tangles-at-a-saturated-inverse-section.md). In particular $E=M\#(S^1\times D^2)$ is the exterior of the section $J$, $g(M)=G\ge2$, and $F^\circ$ is the planar page with the section punctured. Its Euler characteristic is $-G$. Let
$$
            \xi:H_1(E;\mathbb Z)\longrightarrow\mathbb Z
$$
be a generator, coming from the solid torus. Write $a_i=\xi(K_i)$ for the winding of a retained core, with either orientation for individual vanishing tests. Write $d=|H_1(L;\mathbb Z)|$. The section rim, a meridian of $J$, has absolute value $d$ under $\xi$, since restoring $J$ gives $M\# L$. Each old page rim has absolute value $m_i|a_i|$, since it winds $m_i$ times in its filling torus.

On a single page as in §2 of the tangle note, draw a graph $\Lambda$ on the actual sphere $S$. Its vertices are the individual punctures on the retained cores. Its edges are the page arcs continued radially to the punctures in the transverse meridian disks. In particular a vertex on $K_i$ has valence $m_i$. Parallel edges are allowed.

**Circuit test.** Take a simple circuit $C$ in $\Lambda$. In any degree $n$ cyclic cover defined by $\xi$, take one lift of $C$. Form a graph whose vertices are the **individual lifted page rims** at the ends of its page arcs and whose edges are those arcs. This graph must contain a cycle, counting a loop or a pair of parallel edges. More precisely, after cutting the lifted punctured page along those arcs, no arc can have both banks in regions reaching a lift of the section rim. The two regions are allowed to coincide.

In particular **every simple circuit must visit a label with $a_i=0$ or visit the same label at distinct punctures**. For instance two parallel sphere edges between distinct labels of nonzero winding are excluded. No restriction to unit weights is imposed.

## 1. A minimal splitting in every cyclic cover

Fill the one boundary torus of $E$ at the actual disk slope of its solid-torus summand. This gives
$$
                     Y^0=M\#(S^2\times S^1)
$$
and $\xi$ extends. The connected cyclic cover of degree $n$ is
$$
                Y^0_n=(\#^n M)\#(S^2\times S^1).
$$
Indeed the cover of the sphere product is a sphere product and all $n$ punctured copies of $M$ are attached along spheres. By genus additivity its genus is $nG+1$.

Choose two times dividing the bundle, with the chosen graph page strictly inside the first interval. Take $F^\circ\times I$ on the first interval with all the old filling tori. Its free vertical annulus is the section rim times the interval. This is a handlebody by the collar and strip construction of [the disk budget, §2](a-disk-budget-on-the-side-of-an-inverse-section.md). On the second product attach just the new filling torus, on the section annulus of this second interval. The other rims are free there. The same construction using any one of them as distinguished rim gives a handlebody on that side as well. Both have genus $1-\chi(F^\circ)=G+1$. This construction works whatever the time degree of the disk slope.

Both banks lift connectedly because each surjects on the fundamental group of the closed manifold, by building from it with two- and three-handles. Each lifted handlebody thus has genus $1+nG$. We have a genuine minimal splitting of $Y^0_n$, including when it is reducible. The entire lifted graph lies inside the first bank.

For clarity the page lift here is itself connected for every $n$. In fact
$$
                         \gcd_i |m_i a_i|=1 .                           \tag{1}
$$
The section rim together with the old rims has total oriented sum zero, and the old rims freely generate $H_1(F^\circ;\mathbb Z)$. If a prime $p$ killed the whole page image modulo $p$, the bundle in the connected $p$-fold cover would have $p$ copies of the original page over each time. Its exterior is connected since it is obtained by removing cores, so first return gives a connected page of the original type. The [arbitrary-cap upper bound, §3](atg_r831_cyclic_branching_over_each_actual_disk_bounding_cap_core_forces_an_exact_page_linking_divisibility_heegaard_budget_in_every_primitive_planar_filling_chart.md) would give $pG+1\le G+2$, impossible. This proves (1).

## 2. Read the marked endpoints

The graph $\Lambda$ lies on a sphere in $E$, so it has $n$ disjoint lifts in $Y^0_n$. The chosen lifted simple circuit lies in a ball, by taking a disk on its lifted sphere and thickening it. Use only this circuit for the disk test.

Suppose one lifted arc had both banks accessible from the section rims after cutting along the circuit arcs. Join a point on each bank to the section rims by disjoint arcs in the cut page and continue across the cut once. If both paths are in one region, take parallel strips along a tree to the boundary, with distinct endpoints. The resulting proper arc runs from a section rim to a section rim and crosses the lifted circuit just once, avoiding all its other arcs. Crossing it with the time interval gives a proper disk in the first lifted handlebody. Its end strips are on the free vertical annuli. It misses the radial parts inside the old filling tori. This contradicts [the one-hit estimate for arbitrary ambient manifolds, Theorem 1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md).

If the graph on lifted rims were a forest, cutting along all the circuit arcs would keep the page connected. In any order, the next arc joins distinct boundary circles, as previous cuts have merged only rims in the same component of the processed forest. This proves the cycle requirement.

For the stated consequence suppose all the visited labels are distinct and have nonzero winding. Take $n$ a common multiple of the $m_i |a_i|$ at these labels. Over the torus of such a $K_i$, each lifted torus has covering degree $n/|a_i|$ and contains $m_i$ distinct lifted rims. Each of these rims covers its original rim in degree $n/(m_i|a_i|)$. Each hits a given lifted meridian exactly once. For example, the longitudinal winding of the lifted rim in the covered solid torus is
$$
                          m_i\,\frac{n/(m_i|a_i|)}{n/|a_i|}=1.
$$
Here geometric and absolute algebraic counts agree by the straight slope coordinates. The circuit uses two distinct ends at a visited puncture, so they belong to different lifted rims. Ends at different visited labels also have distinct rims. The graph is therefore a matching, contradicting the cycle requirement. The same proof only needs different visited punctures to lie on distinct lifted solid tori in this cover, even if some labels repeat.

## 3. Two contacts and one active label

Every untouched core is on the punctured $M$ side by the tangle theorem, hence has $a_i=0$. If only one label has nonzero winding, (1) forces its weight and absolute winding to be one. The oriented rim sum now gives $d=1$ as well. In particular if no weight is one, at least two distinct nonzero-winding labels must actually be touched.

With just two contacts there is only one interval. Then $W$ in the tangle theorem is a solid torus, and $J$ is a core. The meridian of the physical interval represents a generator of $H_1(W)$ since filling the interval leaves a punctured $L$ with $d=1$. It is therefore a longitude of $W$ up to a meridional twist. A core and that boundary longitude cobound an embedded annulus. This proves that $J$ is an actual meridian of the touched label in the exterior of all retained cores. The annulus is obtained after the other inverse sections have been forgotten. No general two-contact sphere is asserted.
