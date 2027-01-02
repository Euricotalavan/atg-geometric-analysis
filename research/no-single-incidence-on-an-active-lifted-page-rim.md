# No single incidence on an active lifted page rim

Use the [one-section setup](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md) and [the cyclic splitting and disk test](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md). Thus the exterior of the section $J$ is $E=M\#(S^1\times D^2)$ with $g(M)=G\ge2$. Keep a minimum-contact essential sphere $S$ in $E$, and the graph of one regular page punctured at the section. Its vertices are the individual physical punctures on the retained cores $K_i$, its edges the page arcs extended radially to those punctures. At a puncture on $K_i$ there are $m_i$ ends, where $m_i>0$ is the absolute time degree of the meridian. Write
$$
                 a_i=\xi(K_i),\qquad
                 \xi:H_1(E;\mathbb Z)\longrightarrow\mathbb Z
$$
for a choice of generator of the dual of the first homology. Call a label active if $a_i\ne0$. On the old rim $i$ of the punctured page the absolute degree under $\xi$ is $d_i=m_i|a_i|$.

**Theorem.** For every simple circuit $C$ in the sphere graph, **each active label occurring on $C$ occurs at two or more different punctures**. Repetitions of the other labels, including inactive labels, are unrestricted.

There is a finer restriction. In a cyclic cover of degree $n$ divisible by all positive $d_i$, take a single lift of the sphere. At any one lifted rim over an active label, the number of ends of the lifted circuit on that rim cannot be one. It suffices here to take $n$ large as specified below. In particular, at any active lifted solid torus visited by the lifted circuit, there must be at least two different punctures of the circuit.

## 1. A path with many lifts

Fix an active label $i$. Choose an embedded proper arc $\eta$ of the punctured page from its rim $i$ to the section rim, with endpoints off all graph ends, transverse to the page arcs. Let $b$ be the total number of intersections of $\eta$ with all these page arcs. Use a degree $n$ as above with $n/d_i>b$. One $n$ can serve every active label and all circuits of this page by taking the respective finite bounds.

In the cover, a specified lifted rim $U$ over $i$ covers $i$ in degree $n/d_i$. There are $n/d_i$ lifts of $\eta$ starting on $U$. For a chosen lift of $C$ at most $b$ of them can meet the lifted page arcs of this circuit. Indeed above each intersection downstairs there is at most one point of this **one copy** of the circuit. At that point there is just one lift of $\eta$. This uses that $S$ is a sphere, so its chosen lift projects homeomorphically.

It follows that $U$ is accessible from a lifted section rim without touching the chosen circuit arcs. If $U$ had exactly one incident end, push a parallel of $U$ slightly into the page, where it crosses just the arc at that end once. Run two parallel copies of the clear lift of $\eta$ to this parallel circle and follow the circle between them, omitting only a small interval clear of the crossing. This gives an embedded proper arc between section rims crossing the lifted circuit exactly once. The initial collar can be taken small enough that the lift of $\eta$ meets it just in its initial segment. Equivalently both banks at the unique end are accessible along the punctured collar of $U$.

As in [the cyclic disk test, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md), fill at the disk slope of the solid-torus summand of $E$. In its degree $n$ cover the closed manifold is $(\#^n M)\#(S^2\times S^1)$ and the lifted splitting has the minimum genus $nG+1$. The side over a short page product gets all old tori, leaving the section annuli free. The product of our proper arc with that interval gives a proper disk there, missing the radial portions in the old tori. It hits the lifted circuit once. The circuit is local since it lies on a sphere. This contradicts [the single-hit bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md).

Each lifted solid torus over $K_i$ has degree $n/|a_i|$ over the original one and carries $m_i$ lifted rims. Each rim goes once longitudinally, since $m_i(n/d_i)/(n/|a_i|)=1$. In straight slope coordinates it meets a given lifted meridian just once. Thus the two ends used at a puncture of the circuit are on **different** lifted rims there. If this were the only puncture at that torus each of those rims would have exactly one incidence, already excluded. This proves the theorem.

In fact the restriction holds in smaller cyclic covers as well for the assertion about single ends. A singleton at an active lifted rim would remain a singleton at one of the rims above it upon passing to a sufficiently divisible further cover.

## 2. An additive bound in a star

Now use the [star hypotheses](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md) with $G\ge3$. The regular page has no singleton inside disk, every arc touches $w$ and there is a return there. Let $p$ count physical inside intervals on $w$, and let $c$ count the components of the graph on the $2p$ central punctures using just returning arcs, including isolates. The central-cap splitting is assumed strongly irreducible for the polygon estimates below.

Use one lifted sphere in a large cover as in §1. For each active noncentral label $i$ let $u_i$ be the number of distinct lifted solid tori over $K_i$ met by that lifted sphere. Thus $1\le u_i\le |a_i|$, since an untouched label has zero winding by [the winding observation, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md). Then
$$
                  c\ \ge\ 1+\sum_{i\ne w,\ a_i\ne0} u_i(m_i-1).          \tag{1}
$$
This lower bound on $c$ uses just the star pattern and §1.

Indeed choose one puncture at each of these noncentral lifted tori. Take all the spokes at the chosen punctures together with the entire graph of central returns. No simple circuit in this subgraph can use a spoke, by the last assertion of §1. Consequently on contracting each connected central component to a vertex the remaining graph is a forest. One can also lift any purported cycle in the contraction to a simple cycle by choosing paths inside its distinct central components. This includes a pair of parallel edges. There are $c+\sum u_i$ vertices and $\sum u_i m_i$ edges, giving (1).

Write $f$ for the number of boundary polygons in the thin central product. By [the polygon estimates](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/central-contacts-in-a-star-of-page-arcs.md), $f\ge2c$ and $(G-2)f\le4(p-c)$. Hence
$$
             2p\ge Gc\ge G\left(1+\sum_{i\ne w,\ a_i\ne0}u_i(m_i-1)\right).
$$

If all retained weights exceed one, there are at least two active labels by $\gcd_i |m_i a_i|=1$. At least one is noncentral. Thus **the central graph is disconnected**, in particular the three-polygon case cannot occur at any contact count. If all weights are at least $m\ge2$ then $c\ge m$ and $2p\ge Gm$. When $w$ is inactive one gets $c\ge 2m-1$ from two noncentral active labels. These deductions do not require every peripheral label to be active.
