# Retaining the summand in an aligned cover

Consider a separating sphere in an actual pure planar filling on $b$ rims. Write the two summands as $P$ and $Y$. Suppose all untouched cores are on the $P$ side. Replace the untouched fillings by their page caps and assume the resulting bundle on the $l$ touched rims is a product $F\times S^1$ in time, allowing boundary motion in trivializing the return. This product condition is automatic for two or three touched rims. Use oriented rims $x_i$ and time $h$, with true slopes
$$
                   a_i x_i+m_i h,\qquad m_i>0.
$$
Suppose $z\ge1$ of the coefficients $a_i$ vanish. These **aligned** meridians are $h$ by primitivity. Let $N=A\#Y$ be the result with these true slopes and the untouched rims page-capped. In particular $A$ is the capped version of $P$, closed up on the sphere. Put $t=b_1(A)$.

## Statement

Use the ordinary connected cover of $N$ corresponding to the actual subgroup $\pi_1(A)\subset\pi_1(N)$, based in the punctured $A$. Protect the resulting homeomorphic lift of that side with all $b-l$ inverse sections and the true restoring marks. For a nonaligned rim $i$, let $c_i$ count the **distinct lifted filling tubes** containing intervals of the protected side. Multiple intervals in one lift count only once. Let
$$
            c=\sum_{a_i\ne0}c_i,\qquad e=c-(l-z).
$$

**Theorem.** If $t\le1$, then $P$ itself has a pure rational planar filling with
$$
                   b-l+c+1+t = b+e-b_1(Y)                            \tag{1}
$$
rims. In particular the count does not increase if $e\le b_1(Y)$. There is no limit on the number of contacts at aligned rims. If $2k_i$ is the contact count at rim $i$, one may upper-bound $e$ by $\sum_{a_i\ne0}(k_i-1)$.

This is a covering and compactification statement. Neither injectivity of the punctured sphere in the old exterior nor minimality of the old page is assumed. We do not assume $A$ is a standard sphere. In particular the construction can retain a nontrivial summand together with the surgery instructions inside it.

## 1. The aligned filling

The closed $N$ is the connected sum of $z-1$ copies of $S^2\times S^1$ and one genus-at-most-one piece per nonaligned rim. The latter is a lens space of order $|a_i|$, with order one denoting the standard sphere. Here and below the order description need not specify a preferred longitude.

To see this, collapse the time circles on the aligned boundaries. Cut off each nonaligned rim singly by an arc from a fixed aligned rim to itself. In the equivalent model with $\partial_{\rm aligned} F\times D^2$ attached, an arc $\alpha$ gives the separating sphere
$$
                  (\alpha\times S^1)\ \cup\ (\partial\alpha\times D^2).
$$
Capping each copy after cutting by $\alpha\times D^2$ gives exactly the aligned filling on the corresponding cut edge. Thus each separated piece is an annulus product filled at $h$ and $a_i x_i+m_i h$. The remaining aligned filling with $z$ rims is the boundary of the product of its planar page with a disk. This product is a four-dimensional ball with $z-1$ one-handles. This proves the description, including
$$
              b_1(N)=z-1=t+b_1(Y).
$$
By prime uniqueness $A$ is a connected sum from this list. Its fundamental group has rank $g(A)$, its Heegaard genus, by the Grushko rank formula and genus additivity. In particular $A$ has exactly $t$ infinite cyclic free factors. The same statements hold for any finite planar product filling of this form.

## 2. The protected cover

Let $H=\pi_1(A)$ with the basepoint as above. The inclusion of the punctured $A$ lifts to an embedding in the $H$ cover. The projection restricts to a homeomorphism on this copy by the lifting property. In particular the copy is compact even when the total cover is infinite. Choose filling tubes small, meeting this side along just the stated intervals, and keep collars of the separating sphere.

The group of the product surjects onto $\pi_1(N)$ and $h$ dies there. Hence its preimage in the cover is connected and is a surface cover times the **unchanged** time circle. At an aligned rim the lifted model just collapses time on the lifted boundary, which may be a line. This follows also by lifting the local model of the binding with time as polar angle.

At a nonaligned rim every lift is a circle of finite covering degree $d$ dividing $|a_i|$, since $x_i^{a_i}$ dies in $\pi_1(N)$. Its lifted true meridian is
$$
                        (a_i/d)x'_i+m_i h .                            \tag{2}
$$
Indeed $x'_i$ projects with degree $d$ and the lift of the filling meridian has degree one on that meridian. There is no added multiple of time in these coordinates. The lifted product and its actual tubes are used before making any changes of filling.

For bookkeeping fill **all** the lifted nonaligned circles in the base by disks and call this surface $D$. It has nonempty boundary from the aligned rims. The family of disks is locally finite by the covering and finite local model of the tubes.

Here is the group calculation needed to cut $D$ down to size. Van Kampen first kills $h$ at the aligned boundary. At a nonaligned circle it then kills $x'^{a_i/d}$ by (2). Thus the natural map $H\to\pi_1(D)$ is onto with kernel normally generated by elements of finite order. This description follows as well by attaching a disk relation on the lifted surface for each indicated power, then killing the peripheral loops themselves. Only finitely many relations are needed for any compact nullhomotopy. Consequently
$$
                     b_1(D)=t .
$$
Since the group of a surface with boundary is free and in particular torsion-free, the finite cyclic factors in $H$ die in it. For $t=0$ the surface group is trivial and for $t=1$ it is infinite cyclic.

## 3. Keeping just the true tubes that meet the protected side

Retain the $c$ indicated fillings of (2), and change all other nonaligned lifts to their page caps. These changes are outside the protected copy. Disregard all other lifts of the inverse sections. In the base we now use $D$ with $c$ disks removed. Include the entirety of those $c$ disks when taking a compact region of $D$ below.

The new group is a quotient of $H$, since a relation $x'^{a_i/d}=1$ at each discarded tube is strengthened to $x'=1$ with $h$ already killed. It is
$$
                \pi_1(D) * C_{n_1} * \cdots * C_{n_c},
                 \qquad n_v=|a_{i(v)}|/d_v.                          \tag{3}
$$
Here $C_1$ denotes the trivial group. Indeed enclose the $c$ disks in a disk adjoining a boundary interval, using a thin neighborhood of an embedded tree. Its frontier in $D$ is a proper arc. This splits off the free group on the peripheral loops before imposing the powers, proving (3). The same conclusion holds with no such disks.

Choose a compact connected region $D_0$ in $D$, a disk for $t=0$ and an annulus for $t=1$. It must contain the retained disks and the projection of the protected piece outside the tube interiors, with room to spare relative to the boundary. Portions on genuine aligned boundaries are allowed, with an unchanged relative neighborhood there.

For detail, take a connected compact subsurface neighborhood of these compact sets, including a generator loop when $t=1$. Arrange its intersection with the boundary in intervals or whole components, with corners. Fill boundary curves which bound disks outside this subsurface in $D$. If a boundary curve bounds a disk on the side containing the subsurface, take that disk. This last case cannot occur when the generator was included. These disk tests for simple curves also work along boundary intervals, by a small push and a collar. A boundary curve meeting the true boundary and bounding a disk has that disk on the subsurface side along such an interval. Otherwise the remaining boundary circles are essential in $D$. The resulting subsurface then injects on fundamental groups, as one sees by pushing it slightly inward and cutting along the essential circles. For a whole compact $D$ we may just take $D$ itself. A compact connected orientable surface with boundary with trivial group is a disk, and with infinite cyclic group is an annulus. This gives $D_0$ in both cases.

Use the product over $D_0$ with the indicated $c$ holes. Keep the selected true fillings and collapse time over the entire outer boundary of $D_0$, meaning all its one or two boundary circles before the holes. Round corners off the protected piece. This is a closed manifold $N_0$ containing the protected side, with the original time and with every inverse section and mark undisturbed. It has $1+t+c$ rims. By §1 its group rank and genus are both
$$
                        t+\#\{v:n_v>1\}.
$$
By (3) and Grushko this is at most the rank of $H$, namely $g(A)$. But $A$ is an actual summand of $N_0$ because we kept its punctured copy. Genus additivity implies its complement is a ball. Thus the marked surgeries recover exactly $P$. Drilling their $b-l$ sections adds that many fixed rims and proves (1).

The bound $t\le1$ controls the topology of the compact base used in §3. Higher-rank subgroups of a planar surface group can give covering surfaces of positive genus, so the same page count is not asserted for them.
