# Whitehead graphs with disconnected sphere graph

Use the setup and notation of the [page disk test](whitehead-graphs-of-the-page-disks-at-an-inverse-section.md), including $k>1$. We remove the assumption that the sphere graph $\Lambda$ is connected. Write $c$ for its number of components. Shrink them to vertices and add an oriented edge per physical inside interval $I_a$ between its two punctures, oriented from the start to the end of its slots. Call this graph $H$, and write $b$ for its number of components. Here $b$ is local to this note and counts graph components.

Write $C$ for the union of the handlebodies obtained by cutting the interval exterior $W$ on the inside page disks. The cut-open section is a boundary-parallel arc in one distinguished piece $C_0$. Denote the regions of the sphere cut on the thickened graph $\Lambda$ by $R$. They occur on $\partial C$. A region may have holes.

**Results.**

* The sum of the genera of $C$ is $c-b$. If $c>1$, then $b<c$. Every $R$ on a ball piece is a disk.
* When $C_0$ is a ball, the cut vertex, separation and signed wave tests apply on the distinguished piece at a page maximizing the number of disks. Other pieces can have positive genus.
* When $c=2$, $C$ has a single solid torus and otherwise balls. If $D_0$ has a unit slot over interval $a$, then $C_0$ must be this solid torus. In the signed disk equation the vector $z$ is then
$$
                             z=e_a+qv,\qquad q\in\mathbb Z-\{0\},        \tag{1}
$$
  where $e_a$ is the coordinate vector and $v$ is the signed cut of the two vertices of $H$. In particular the sums of $v$ on the intervals of each heavy label vanish.

## 1. Homology of the cut pieces

Let $N=(n_{Da})$ be the matrix of inside disk rows. Identify $H_1(W)$ with $\mathbb Z^k$ in the oriented meridians $u_a$. All groups in this section have integral coefficients. Then
$$
  H_1(C)\ \hookrightarrow\ H_1(W),\qquad
  \operatorname{im} H_1(C)=\ker N
      =\{\text{integral vertex differences on }H\}.                    \tag{2}
$$
Indeed gluing the scars adds one-handles. Collapsing the cut pieces to points gives the dual graph of that gluing, and intersection with the disks gives precisely its edge coordinates. The kernel is the sum of the first homologies of the pieces, by first gluing along a spanning tree and then adding the other handles. The last equality is the [integral cycle statement for all labels](https://github.com/Euricotalavan/atg-geometric-analysis/blob/6616cb591d4e8a53c2fb6758c69fe444ca23c1f9/research/all-label-integral-rows-and-a-coloring-test.md). This gives total genus $c-b$.

In fact
$$
                  \bigoplus_R H_1(R)\longrightarrow H_1(C)
                          \quad\text{is onto}.                          \tag{3}
$$
Take the oriented boundary circles of a regular sphere neighborhood of one component of $\Lambda$ and push them to their incident regions. In the punctured sphere their sum is, up to a common sign, the sum of the small puncture circles at that component. In $W$ those circles give the signed endpoint sum on the physical intervals. Thus they realize the vertex differences of (2), including cancellation when both ends belong to the component. This proves (3). The source has rank $c-1$, by gluing back the planar neighborhoods on the sphere. In particular (3) is an isomorphism if $b=1$.

There is a useful picture of the gluing. The union of the interval neighborhoods and thickened page disks in $B$ has $b$ components. Indeed joining punctures by the page arcs and by the physical intervals gives precisely the same component relation as joining interval vertices to disk vertices at the slots. Its interfaces with $C$ are the thickened components of the Whitehead graphs of [§2 of the page disk test](whitehead-graphs-of-the-page-disks-at-an-inverse-section.md). Their incidence graph, with the two types of pieces as vertices, is a tree, since every connected properly embedded interface separates the ball. In particular $D_0^+,D_0^-$ are on the same Whitehead component. Both are incident to the same pair of pieces.

Every thickened Whitehead component is planar. On each handlebody boundary of genus $g$, the $R$ circles span an isotropic group of rank at least $g$ over the rationals by (3). Here isotropy follows from planarity of the $R$ and disjoint interiors. Thus they span a Lagrangian. Curves within the thickened graph are orthogonal to this Lagrangian, hence pair trivially with each other. Positive genus would give a pair with intersection one.

## 2. Ball pieces and the location of a wave

Each $R$ injects on fundamental groups into the cut piece with the section arc drilled, by [the product argument, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md). If the piece is a ball and does not contain the section, this forces $R$ to be a disk. In a ball containing the arc the drilled piece is a solid torus. Each loop of $R$ maps trivially to that solid torus. Indeed the inclusion of the solid torus into the original section exterior is injective on first homology, since a meridian of its drilled arc is a meridian of the section and generates the infinite cyclic homology of the section exterior. But the loop lies on the sphere there. This again forces $R$ to be a disk. If all pieces were balls we would therefore have $c=1$, by the source rank in (3). This proves strictness for $c>1$.

More generally, the genus of a piece is zero if all its incident regions are disks, by (3). Thus one can check the ball condition for $C_0$ by following its Whitehead component. If all its boundary circles are capped by disk regions, the resulting sphere is the whole boundary of $C_0$.

Take the splitting disk and minimize its boundary crossings with page arcs as in the [meridional sphere theorem and its application](meridional-spheres-for-links-in-two-heegaard-spines.md). If it misses the page disks after the circle removal of [the page disk test, §2](whitehead-graphs-of-the-page-disks-at-an-inverse-section.md), it is in $C_0$, since it has to meet $J$. Its boundary is then essential in one $R$. This alternative is impossible if $b=1$ by (3), or if $C_0$ is a ball.

Suppose we have an outermost subdisk after cutting the splitting disk by the page disks. On a page maximizing the number of disks this subdisk must lie in $C_0$. Indeed in any other piece the subdisk would miss $J$. Its boundary arc in $R$ cannot return to a single corner, since closing by the corner interval would give a loop trivial in that piece and hence on $R$ by injection. An innermost bigon then reduces the chosen boundary crossing count. With different corners the subdisk would give the disk-increasing band move of [the page disk test, §3](whitehead-graphs-of-the-page-disks-at-an-inverse-section.md).

In particular if $C_0$ is a ball, all its incident regions are disk faces and the same argument as in that test gives a cut vertex there. Every cut vertex on this ball separates $D_0^\pm$, each repeated corner pair has the two signed sums $+1,-1$, and no face visits a vertex more than twice. No other ball piece has a cut vertex, by the disjoint band move.

## 3. The actual unit meridian in the product

A unit slot on $D_0$ gives a test even without the wave. Take its positive meridian $u_a$ at an interior point of $I_a$. Cut it open, so it goes between the two scars of $D_0$ on $\partial C_0$. Take an embedded arc $\alpha$ on $D_0$ from the section point to the meridian point of the slot, with interior in the disk interior. Form the loop $L$ on the cut side by traversing the section in increasing time, a copy of $\alpha$, the meridian backwards, and the reverse copy of $\alpha$. Its image in $H_1(W)$ is $z-e_a$ in our coordinates, since the two copies cancel on regluing.

**This loop must be nontrivial even in the product $F\times I$ obtained by cutting the restored bundle on the page.** Indeed the cut piece $C_0$ lies in this product. Choose product coordinates on the cut bundle so that the section point and the boundary meridian point are constant. This is possible by collar motion and isotopy extension of the interior point, since both curves have degree one and run monotonically in time. If the loop were trivial, the two end arcs of the product would be homotopic relative to their endpoints in $F$.

For clarity, there is then an isotopy of these arcs fixing the boundary and the interior endpoint. First allow the interior tip to move. Shrink each arc along itself to a short arc at the common boundary end, straighten there, and use isotopy extension. This gives an ambient isotopy rel boundary carrying one arc to the other. The trace of the moving tip is a null loop by the homotopy of the end arcs, as seen from the square swept out by the arc. Contract the tip loop and lift this homotopy of paths to the ambient isotopies keeping the initial and final homeomorphisms fixed. Evaluation at an interior point is locally trivial by moving the point in a small disk, so relative homotopy lifting applies (the three prescribed sides of the square are a deformation retract). This gives the desired isotopy.

Trace the resulting simple arcs over the levels and glue the ends. The end arcs match under the actual gluing, so this gives an embedded annulus from $J$ to $u_a$. Capping with a meridian disk and thickening gives a section ball with two contacts, contrary to $k>1$.

In particular if $C_0$ is a ball or solid torus, $z=e_a$ is impossible. Indeed by (2) it would give $[L]=0$ in $H_1(C_0)$, detecting the trivial element there because its fundamental group is abelian. The general test uses the loop, without assuming that an equality of homology classes suffices in larger genus.

## 4. Two sphere components

If $c=2$, strictness gives $b=1$. There is one solid torus, and one annular $R$ whose core generates its homology by (3). All other pieces are balls and all other regions are disks. The vector $v$ in (1) is terminal value minus initial value on each interval, for the indicator of one of the two components of $\Lambda$. It generates (2). Switching the choice negates $v$.

Suppose $D_0$ has the specified unit slot. Then $C_0$ is the solid torus by §3. Formula (1) follows by applying (2) to $[L]$, and the coefficient $q$ cannot be zero. It can be read at any interval crossing between the components, since there $v$ is $+1$ or $-1$.

For each label $i$ orient $K_i$ consistently with the positive meridians. The sum of $z$ on its intervals is the linking number of $J$ with $K_i$ by mapping $W$ to the exterior of $K_i$ in the homology sphere. This vanishes for every heavy label ($m_i>1$) by [the active-unit theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/a-long-product-around-one-arc-forces-every-active-weight-to-be-one.md). The same sums for $e_a$ are zero on heavy labels, so (1) forces the stated vanishing for $v$. Equivalently every heavy label has as many starts as ends **within each sphere component**.

If $D_0$ has two distinct unit slots, say at $a,a'$, then $e_a-e_{a'}=(q_{a'}-q_a)v$. Hence $v$ is supported precisely there, with opposite signs, and the two nonzero coefficients $q_a,q_{a'}$ satisfy $|q_a-q_{a'}|=1$. The vector $z$ is supported precisely on these two intervals with their entries summing to one. A third unit slot is impossible. None of these restrictions needs a maximizing page.
