# Edge lifetimes in punctured planar suspensions

Take a connected planar page with $b\ge4$ original labeled rims and an orientation-preserving pure pseudo-Anosov return $f$. Let $X$ be its compact suspension exterior with time $\phi$ of period one. Puncture every interior singularity of the invariant foliations, drilling the corresponding periodic orbits, to obtain $Y$. The new labels may be permuted. Set
$$
             Q_*=\max\big(\{1\}\cup\{\text{lengths of the new orbits
                                  in page turns}\}\big).
$$
Use [Agol's layered veering triangulation, Section 4](https://arxiv.org/pdf/1008.1606#page=7) of $Y$ and the [area and step notation](area-of-surface-maps-in-veering-triangulations.md) for an admissible surface map there. The time on $Y$ is still denoted by $\phi$.

**Time theorem.** For a boundary circle $p$ on an original cusp, with $m=|\phi(p)|>0$, its number $P_p$ of paid steps satisfies
$$
              P_p>\frac{m}{2Q_*},\qquad
              P_p\ge1+\left\lfloor\frac{m}{2Q_*}\right\rfloor.      \tag{1}
$$
There is no embeddedness requirement on $p$ or the surface. In particular the simple arcs below are **edges in the triangulation**. The level intersections of a mapped surface need not give simple arcs.

## 1. A restriction at a flip

We recall the [two-turn obstruction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/723299180ae43dfe9b98749c26e59d21a5cf7601/research/arc-periods-and-weighted-saddles.md). In a pure pseudo-Anosov planar page an essential arc cannot have disjoint interiors with its image under the square. For a returning arc even one turn is impossible. Indeed there is no periodic essential arc, by taking the essential frontier of a neighborhood with its end rims. Two disjoint returning arcs inducing the same partition are parallel. For distinct endpoints, disjoint nonparallel arcs leave a spare puncture on each side. Keep two such spares, one on each side, capping the other holes and taking the endpoints as marked points. The difference of the arcs generates the homology of that annulus. For any oriented arc $a$ and pure return $g$, however, the displacement $[g^2a-a]$ is twice $[ga-a]$, by additivity and trivial action on annulus homology. The difference uses the extended paths to the marked points.

We need one extra observation at equality. In such a page there cannot be representatives
$$
                          a,\quad c=ga,\quad a'=g^2a
$$
with distinct end labels $i,j$, with $a,a'$ crossing transversely once and $c$ disjoint in its interior from both. The end positions can move on their rims.

Collapse $i,j$ to points. The crossing $x$ and the two paths form two simple loops from $x$ back to $x$, one through $i$, one through $j$. They bound two disjoint open digons with a third, exterior region between them. Both digons must contain spare labels. Otherwise the empty end bigon can be removed, giving the forbidden disjointness of $a,a'$. The exterior cannot contain any spare label. Indeed choose one there and another in one digon. The difference $[a'-a]$ in the corresponding annulus is now a generator, since just one of the two loops separates the chosen labels, contrary to divisibility by two.

The arc $c$ has to run in the exterior region. Let $A,B$ be the nonempty sets of spares in the $i$ and $j$ digons respectively. There is a circle separating $\{i\}\cup A$ from $\{j\}\cup B$ crossing each of $a,c,a'$ once. Take a small outer boundary around the entire closed $i$ digon, smoothing at $i,x$. The two diagonals leave near $x$ and $c$ leaves near $i$.

For either disjoint pair $(a,c)$ or $(c,a')$ this separating class with the stated crossings is unique. Cutting along the pair gives two sectors. In each, the piece of the circle runs between the two arc sides. All spare labels in that sector lie on one side of this piece, because the two digons lie on opposite sides of the loop formed by the pair. To see this last assertion, each open digon is disjoint from the pair, and each of the two sectors must contain spares by nonparallelism. Hence the piece cuts off an empty corner disk at one end, determined by the partition, and is unique up to sliding its ends on the arc sides. Gluing these arcs gives uniqueness. The two ordered pairs are carried to one another up to isotopy by $g$, since disjoint systems in the same distinct arc classes are isotopic. Purity now forces $g$ to preserve this essential nonperipheral circle, a contradiction.

## 2. Lifetimes in the layered cover

Work in the time cover. Choose distinct flip times in a period and repeat equivariantly, splitting simultaneous independent exchanges into individual flips. Each lifted three-dimensional edge is a page edge from the flip creating it to the flip deleting it. Call that time difference its lifetime. Every edge is eventually deleted in both directions in the sense that both extremal flips exist. Otherwise two integer translates would realize the same surviving page edge in the same finite triangulation for infinitely many translates, giving a periodic arc under a power. Face intervals, from the creation of a face to its deletion, lie inside the lifetimes of each of their three edges. A tetrahedron incident to an edge occurs at a time in the **closed** lifetime interval of that edge.

**Claim.** Every edge incident to an original puncture has lifetime strictly less than $2Q_*$.

If the other end is distinct, let $q$ be one if it is original and otherwise its own orbit length. Forget all new punctures except that endpoint if needed. The return to use is $g=f^q$ on this page, with the natural lift of the marking before forgetting, or its inverse according to the deck convention. It is still pure pseudo-Anosov. We have only filled back points which were already ordinary interior singularities of the original pseudo-Anosov, and possibly kept one fixed singularity marked. The edge is still essential since its ends are distinct.

If the lifetime exceeds $2q$, two copies separated by $2q$ coexist in one slice, contradicting the two-turn obstruction after forgetting. In case of equality the deleting flip is exactly the $2q$ translate of the creating flip. Its two diagonals are the old edge and its $2q$ translate. The intermediate $q$ translate is present at that flip and is disjoint from both in its interior. Forgetting the other new punctures preserves this configuration of representatives. The one-crossing observation excludes it.

For a returning edge at an original rim, retain only original labels if the two sides each contain an original spare. Otherwise also retain one new puncture in the side without an original spare. It exists by essentiality in the punctured page. With $q=1$ or the orbit length of that one new label as appropriate, the arc remains essential for the pure return $f^q$. Its lifetime cannot exceed $q$ by the returning-arc obstruction. This proves the claim, without requiring the newly punctured page to have pure first return.

## 3. Zero steps on the cusp

Between two successive paid steps of $p$, lift its boundary walk to the time cover. Represent each step by its tetrahedron's flip time, recording the actual lift. We show that the two paid times are less than $2Q_*$ apart in absolute value.

If they are consecutive without intervening steps, the face between them gives the assertion by any of its edges incident to our cusp. Otherwise every intervening step is zero. There are two types by the local walk classification. The states match across faces, so a run cannot mix the two.

* In state $B$ the walk stays at the same lifted cusp vertex, using one bridge edge throughout. Even if it winds around that vertex repeatedly, all incident tetrahedra are in the same edge lifetime.
* In state $O$ each step goes between two rungs at the angle opposite the pole of a nonhinge triangle. Such a run also stays at one lifted vertex. Here is the fan detail. In the original taut structure call a consecutive block of thin corners between the two wide corners at a vertex a fan. The angle in question belongs to a long fan, of length at least two. Indeed both sides at that angle are rungs, and if the fan were short there would be a wide triangle on both sides at the same vertex in the same ladder. There is only one wide corner there per incident ladder in the lift. By [Futer–Guéritaud, Observations 2.5–2.7](https://arxiv.org/pdf/1012.5134#page=6), the first and last triangles of a long fan are hinges, its interior triangles nonhinges, and a nonhinge belongs to just one long fan. Passing along a rung to another such zero step therefore continues in that very fan. Its center vertex stays the same.

Both flanking paid steps are incident to that vertex, since the sides shared with the zero run contain it. Thus their tetrahedra lie in the same closed edge lifetime interval. This argument may be read first on the universal cover of the cusp, then in the time cover. It allows repeated face and tetrahedron labels downstairs.

If no steps are paid, an arbitrarily long lift of the repeated walk stays at a single vertex, impossible for nonzero time degree. Otherwise, on going once around $p$, the signed differences of the successive paid times telescope to $\phi(p)$, including the final deck translate. Their absolute values are all strictly less than $2Q_*$. This proves (1).

For a given layering one may also use $P_p\ge\lceil m/L_i\rceil$, with $L_i$ the maximum actual lifetime of an edge incident to the cusp $i$ in question. In particular one is free to choose convenient spacings of the flips, retaining their order. No geometric metric on the cusp is needed.
