# Local graphs and disk systems in Heegaard splittings

Let $M=U\cup V$ be a Heegaard splitting of genus $h$ of a closed connected orientable $3$-manifold. Put $e=h-g(M)$. A compact graph is **local** if contained in the interior of an embedded ball in $M$. We work with tame embeddings. The graph can be disconnected. Support in finitely many pairwise disjoint balls suffices, since these balls can be joined by thin tubes along a tree.

**Theorem 1.** Let $Z\subset\operatorname{int}V$ be a local finite graph. Let $\mathcal D$ consist of $k$ disjoint properly embedded disks in $V$, each meeting $Z$, with all hits transverse in edge interiors. Write $q$ for the number of components of $Z$ and $q'$ for the number after cutting $Z$ at all hits. Then
$$
                      k+q-q'\le e.                                      \tag{1}
$$

In particular, a disk system that leaves every component of the graph connected after cutting has at most $e$ members. For an $m$-component local link hit on every component, with $n$ geometric hits in total, the bound is $m+k-n\le e$. If each component meets the system just once, this gives $k\le e$ even when the rest of the strands are knotted arbitrarily.

This extends the [one-hit result](https://github.com/Euricotalavan/atg-geometric-analysis/blob/7daddfaea4a9ba05525b5fe723cec839fc98eae4/research/a-single-meridian-disk-in-a-minimal-heegaard-splitting.md) to arbitrary ambient manifolds, including connected sums and manifolds containing incompressible surfaces. The proof keeps track of the Heegaard genera of the two sides in different manifolds. Cutting on a prescribed sphere avoids having to identify an incompressible terminal surface.

## 1. Heegaard genus with all boundary on one side

For a connected compact orientable piece $W$, write $a(W)$ for the least genus of a Heegaard splitting with all of $\partial W$ on the negative boundary of one compression body. The other side is a handlebody. For closed $W$ this is $g(W)$. Allow spheres in the negative boundary, equivalently allow punctures in a compression body. Capping a boundary sphere with a ball preserves $a$. Conversely one can put a puncture in the specified compression body by isotopy. Extend $a$ additively to disjoint unions.

We use these facts.

1. The sum of the genera of $\partial W$ is at most $a(W)$, by the construction of the compression body from collars and one-handles. Also $\dim H_1(W;\mathbb Q)\le a(W)$, by building $W$ from the opposite handlebody with two- and three-handles.
2. Attaching a two-handle to $\partial W$ cannot increase $a$. Read the compression body from its positive boundary by two-handles and ball caps. The new attaching circle can avoid the scar disks on the compressed boundary. Lift it off the scars to the original positive surface and add it to the disjoint attaching system, keeping the old ball caps. This allows an inessential new rim.
3. Cutting $W$ on a proper disk cannot increase the sum of $a$ and lowers it by at least one if the disk is nonseparating. The same holds for cutting along an interior sphere and ball-capping the scars.

Here are details of the third fact, since preserving the side of all boundary components matters. First treat a sphere. Cap any existing sphere ports. A sphere bounding a ball costs nothing to cut and cap. For an essential sphere, align a minimizing splitting with that sphere by [Scharlemann, Corollary 1.4](https://arxiv.org/pdf/2003.08523#page=3). Cutting the two compression bodies along the two disk halves gives compression bodies. After capping the sphere scars, the splitting surfaces are obtained by compressing the original one along the intersection circle. Every old negative boundary stays on the prescribed side. Each cut compression body component has connected positive boundary, so the number of resulting splitting surfaces is the number of cut pieces. The sum of their genera drops by one in the connected case and is unchanged in the separating case.

For a disk with essential rim, again cap any sphere ports and use [the same theorem, including the spanning-annulus conclusion of Theorem 1.3](https://arxiv.org/pdf/2003.08523#page=3). The disk consists of a disk in the handlebody and a vertical annulus in the compression body. Cutting the former gives handlebodies. On the other side use the collar description with the annulus vertical and the one-handles away from it. Cutting the collar along the annulus and capping the two new annular faces by disk products gives collars of the compressed negative boundary with the old one-handles. These products are obtained by allocating collars of the two disk scars to this side. This gives precisely the compression of the splitting surface and the same genus count, including when the negative boundary disconnects.

For an inessential rim, join the disk to a disk of $\partial W$ with that rim and push the resulting sphere just inside. Cutting and ball-capping this sphere gives the disk-cut pieces with a spherical port capped. Indeed the copy of the cut disk next to the boundary disk forms this port with it, and the copy on the other side replaces the boundary disk. This description works also when the original boundary component is a sphere. It preserves the component count. Now apply the sphere case. Thus the third fact needs no essentiality test.

## 2. Drilling the graph and filling it back

Put $n=|\mathcal D\cap Z|$. Delete any components of $Z$ missing $\mathcal D$, which decreases $q$ and $q'$ equally. We may assume $k>0$. Take a thin regular neighborhood $N$ of $Z$, inside the supporting ball and inside $V$, meeting the disks in $n$ small transverse disks. Put $E=M\setminus\operatorname{int}N$.

In $E$ give a thin product neighborhood of each punctured disk to $U$, obtaining $X$. Write $Y$ for the remainder and $F$ for their common interface. For a disk with $t$ holes the product extends a collar of its outer annulus and adds $t-1$ one-handles. Indeed the planar surface is built from the outer collar by $t-1$ bands which split its inner boundary. Thus $X$ is a handlebody of genus
$$
                        h+n-k.                                          \tag{2}
$$
It meets $\partial N$ in $n$ annuli around the hits. Their cores are the actual edge meridians. The boundary of $F$ consists of their $2n$ rim circles.

Fill $N$ back in, continuing the rim circles by the transverse disks on both sides of each hit. Let $\widehat F$ be the resulting closed interface. The $n$ short disk tubes go to $X$, giving $X^+$. The remaining portions of $N$ go to $Y$, giving $Y^+$. Thus $Y^+$ is exactly $V$ cut along $\mathcal D$. Its components are handlebodies, one per component of $\widehat F$.

Each portion added to $Y$ meets it in a connected surface. It is the boundary of a regular neighborhood of a component of the cut graph with the interiors of the end disks removed. This holds even if the cut graph still has cycles. Likewise each short tube added to $X$ meets it in a single annulus. Consequently filling changes no component counts on either side. This will remain true under all modifications below, since they avoid a collar of $\partial N$.

## 3. The genus count under a disk transfer

At any stage let $\Gamma$ be the incidence graph with vertices the components of $X^+$ and $Y^+$ and one edge per component of $\widehat F$. It is connected while the ambient filled manifold is connected. Write $p$ for the sum of the genera of $\widehat F$. Use the quantity
$$
                C=a(X)+a(Y^+)-p+\beta_1(\Gamma).                         \tag{3}
$$
The first term is measured in the exterior. Initially the graph is a star and $a(Y^+)=p$, so $C=h+n-k$.

Let $S$ be the boundary of the chosen ball, transverse to $F$. Take a disk on $S$ innermost among the intersection circles. Its interior lies on one side of $F$. Transfer a thin neighborhood of this disk from that side to the other. The interface loses an annulus and gains two disks just off $S$, decreasing the number of intersections by one. Keep every component, including spheres. Carry out the same transfer in the filled picture. In particular no essentiality of the rim on $F$ or $\widehat F$ is required.

The donor in (3) is cut along a proper disk and the recipient receives a two-handle. An attachment joins no distinct components since its attaching annulus is connected. By the fixed filling surfaces of §2, the component count change on the cut side is the same in both pictures. Write $\delta=1$ if the donor splits, and $\delta=0$ otherwise. By §1 the first two terms of (3) together change by at most $\delta-1$. If $v$ is the number of vertices, then
$$
              -p+\beta_1(\Gamma)=\tfrac12\chi(\widehat F)-v+1 .
$$
The surgery increases $\chi(\widehat F)$ by two and adds $\delta$ vertices. Thus the other terms change by $1-\delta$. In particular $C$ never increases, even if the surgery creates a cycle in $\Gamma$.

When $S$ is disjoint from $F$, cut on $S$ and ball-cap both sides in both pictures. The sphere separates its piece because it separates the ambient manifold. This splits one vertex into two, adds one connected component to the incidence graph, and leaves all edges in place. The total cycle rank is unchanged. By §1 the sum of (3) over the two new manifolds is at most $h+n-k$.

## 4. The two contributions

On the side away from $Z$ the closed manifold is $M$, and $X=X^+$ there. Amalgamate minimizing splittings of its pieces across the entire closed interface. All boundary lies on the compression body side at every vertex. Orient all interfaces from $X$ to $Y^+$, using the corresponding transverse orientations of the splittings. This is the disconnected-interface amalgamation of [Taylor, §5, Lemma 5.1](https://arxiv.org/pdf/2402.14077#page=12). Its genus is exactly (3). Indeed the Euler characteristic of the resulting splitting surface is the sum of the vertex splitting Euler characteristics minus $\chi(\widehat F)$, by the collar and one-handle construction. Equivalently, if there are $v_X$ and $v_Y$ vertices and $f$ edges, the $Y^+$ compression bodies use $a(Y^+)-p+f-v_Y$ one-handles from their negative boundaries. Attaching these to the $v_X$ opposite handlebodies gives genus $a(X)+a(Y^+)-p+f-v_Y-v_X+1$. With no interface there is a single closed piece and the same conclusion holds. Thus this side contributes at least $g(M)$.

On the ball side the closed ambient manifold is $S^3$ and its drilled version is the exterior of $Z$ there. We have $a(Y^+)\ge p$. Also $X$ contains the $n$ edge meridians from §2. Their span in rational first homology of the exterior has dimension
$$
                         r=n-q'+q.                                       \tag{4}
$$
Indeed under Alexander duality, pairing by linking with cycles of $Z$, these meridians read their signed crossings of the cut points. The simultaneous kernel consists precisely of cycles of the cut graph. Cutting at $n$ points increases the Euler characteristic by $n$, giving (4) by subtracting the two cycle ranks. Thus $a(X)\ge\dim H_1(X;\mathbb Q)\ge r$ on this side.

Adding the two contributions gives $g(M)+n-q'+q\le h+n-k$, proving (1).

## 5. Relative version

The same proof works if $S$ separates the ambient manifold as $M=P\# L$ with the graph on the $L$ side. Let $r_L$ be the rank of the same meridians in the rational homology of the graph exterior in $L$. Then
$$
                         g(P)+r_L\le h+n-k.                              \tag{5}
$$
For a link meeting the disks on every component, $r_L$ is its number of components minus the dimension of their span in $H_1(L;\mathbb Q)$. This follows from the relative homology sequence of $L$ and the link exterior, since the map from $H_2(L;\mathbb Q)$ records intersections with those components. No prime decomposition or injectivity hypothesis on closed surfaces enters this argument.

See [the page application](page-regions-after-local-capping-with-arbitrary-weights.md) for an estimate that uses several disjoint copies of a graph in one lifted page.
