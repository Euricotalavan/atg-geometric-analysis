# A disk budget on the side of an inverse section

Consider a filled surface bundle with page $F$, compact, connected, orientable and with nonempty boundary. A circle $J$ in the bundle is a section, meeting each page once. Suppose a sphere splits the filled manifold as $P\# L$, with $J$ on the punctured $L$ side. All manifolds are orientable and all graphs are tame.

**Theorem.** For a finite graph $T$ in the interior of a page, contained on the $L$ side, write $r$ for the rank of its image in $H_1(F;\mathbb Q)$. Then
$$
                         g(P)+r\le 1-\chi(F).                          \tag{1}
$$
This includes compact subsurfaces by taking spines. Assume support in the interior of the indicated side, or push the spine into that interior. No ball disjoint from $J$ is needed. Arbitrary fillings and boundary permutations are allowed. In particular, when $g(P)=1-\chi(F)$, every region on this side obtained by cutting $F$ along proper arcs is a disk.

The last assertion follows because the inclusion of each arc-cut component induces an injection on first homology. Reassembling the page just attaches bands. A connected bordered surface with zero first homology is a disk.

## 1. Counting the annuli in a general summand

We first strengthen the relative estimate in [Local graphs and disk systems, §§2–5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md). We recall the notation to distinguish the different graphs. Suppose $U\cup V$ is a genus $h$ splitting of $P\# L$, a graph $Z$ lies in $\operatorname{int} V$ on the punctured $L$ side, and $k$ disjoint proper disks of $V$ hit $Z$ in $n$ transverse points, with every disk hit. The graph has $q$ components before the cuts at these points and $q'$ afterwards. Then
$$
                          g(P)+k+q-q'\le h.                            \tag{2}
$$
In particular the full count on the left is valid even when a cycle of $Z$ has infinite order in $L$.

Use the drilling, fixed filling and disk transfers of the cited proof, directed at the given sphere. They give
$$
       g(P)+C_L\le h+n-k,\qquad
       C_L=a(X)+a(Y^+)-p+\beta_1(\Gamma).
$$
Here on the $L$ side, $X$ is the union of pieces measured before filling, $Y^+$ is the other side after filling, and $a$ sums Heegaard genera with all boundary on one side. The graph $\Gamma$ records the filled pieces and their common closed interface $\widehat F$ of total genus $p$. The $n$ short tubes at the hits went to $X$ in the filled picture. Each component of the thickened cut graph went to a single component of $Y^+$. Filling changed no vertex counts. Components of $Z$ missed entirely may be dropped.

Let $x,y$ count the pieces of $X,Y^+$ respectively and $f$ the components of $\widehat F$. Make a graph $A$ on these $f$ interface components, with an edge for each of the $n$ annuli on $X$ at the hits. Its ends are the components carrying the two filling disks at that hit. The closed boundary of $X$ is reconstructed by removing those disks from $\widehat F$ and joining their rims by the actual annuli. Hence if $a_0$ counts the components of $A$, the sum of the boundary genera of $X$ is $p+\beta_1(A)$ and $a_0$ counts its boundary components. Here $n>0$, so there is an interface and every piece meets it.

Identify the vertices of $A$ lying at each one $Y^+$ piece. This gives a graph $B$ with $y$ vertices. It is also obtained by starting with one vertex per component of the cut graph and an edge rejoining each cut, identifying vertices that lie in the same $Y^+$ piece and adding any unused vertices as isolates. In particular
$$
                      \beta_1(B)\ge n-q'+q .
$$
Further joining the boundary components at each $X$ piece makes $B$ connected by connectivity of $\Gamma$. This uses at most $a_0-x$ extra edges. Thus $b_0$, the number of components of $B$, satisfies $b_0\le 1+a_0-x$. It follows that
$$
 \begin{aligned}
 \beta_1(A)+\beta_1(\Gamma)
    &=(n-f+a_0)+(f-x-y+1)\\
    &\ge n-y+b_0=\beta_1(B).
 \end{aligned}
$$
Since $a(X)\ge p+\beta_1(A)$ and $a(Y^+)\ge p$, we obtain $C_L\ge n-q'+q$, proving (2). This calculation uses both the exposed annuli and the cycles of the filled incidence graph. The meridian span in exterior homology alone could be smaller.

## 2. Use the section itself for the extra handle

Move the graph slightly in the page, if needed, so it misses the section point. By the [page graph construction, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/page-regions-after-local-capping-with-arbitrary-weights.md) take a subgraph $T_0$ of cycle rank $r$ and $r$ disjoint proper arcs in $F$ which each cross it once, so that cutting at all the hits leaves each component connected. Take the arcs clear of the point as well.

Divide the time circle into two closed intervals, with the graph level interior to the first interval. Straighten $J$ in the two products. Take the first $F\times I$ together with a thin tube along the part of $J$ in the second product as $V$. This is a genus $2-\chi(F)$ handlebody. It contains all of $J$. The other bank is the second product with one disk deleted from each page, together with all the original filling solid tori. Its new vertical annulus at the deleted disk is free.

Here is the handlebody check. In the punctured page join every old rim to the new rim by a disjoint strip, using distinct small intervals on the new rim. Cut off the old rim collars with these strips. Each cut-off product is a solid torus attached by a disk to the remaining product and is a collar on the designated old vertical annulus. Absorb these collars into the filling solid tori, allowing several on a single torus. This leaves handlebodies joined along disjoint disks. They form a connected handlebody. Compare the [bridge construction, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/99bd5862efd818efb09748020328cf9ee68706c4/research/simultaneous-bridges-for-saturated-page-cores.md).

In $V$ take the $r$ product disks and the cocore of the extra tube. The product disks miss $J$ and the tube feet by straightening the section relative to its point at the chosen level. The cocore hits $J$ once and misses the graph. Apply (2) to $T_0\sqcup J$. Each component remains connected on cutting, so
$$
                     g(P)+r+1\le 2-\chi(F).
$$
This proves (1). The use of the extra handle here explains why the graph can wind around the section inside the indicated summand.

For the saturated planar application see [the section tangle](free-tangles-at-a-saturated-inverse-section.md).
