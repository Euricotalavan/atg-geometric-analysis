# Short rectangles and a linear genus saving in finite covers

The sphere in [the long-product proof](a-long-product-around-one-arc-forces-every-active-weight-to-be-one.md) gives two arcs and a local circle. In fact a short rectangle built from an **arbitrary** page arc supplies them. This removes all sphere and tangle requirements and gives a quantitative estimate.

Let $Y$ be a closed orientable filling of a bundle with compact connected orientable page $P$, at least three rims, and monodromy preserving each rim. Use one solid torus per rim. Write $h=1-\chi(P)$, let $K_i$ be the core at a particular rim $i$, and let $m_i$ be the absolute time degree of its meridian. Other filling slopes are arbitrary.

**Theorem.** Let $\rho:\pi_1(Y)\twoheadrightarrow D$ be a quotient in which the image of $K_i$ has infinite order. If $m_i>1$ there are a constant $\delta>0$ and a finite set $A\subset D\setminus\{1\}$ such that for every finite quotient $D\to Q$ killing no element of $A$, the corresponding connected regular cover of $Y$ satisfies
$$
                        g(Y_Q)\le 1+|Q|(h-1)-\delta |Q|.                \tag{1}
$$
Here $Q$ denotes the image. For $D=\mathbb Z$ this applies to **every** sufficiently large cyclic degree. The constant depends on the marked bundle, the filling and the chosen quotient $D$.

## 1. One disk and one local circle in the infinite cover

Choose two further distinct rims $j,r$. Give the tori of $i,j$ to the product over $I=[\epsilon,1-\epsilon]$ and all remaining tori to the short product. Each product has a free rim, giving a genus-$h$ splitting by [the two-bank construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). In particular $r$ is free on the long side. Use small $\epsilon>0$ and straight coordinates on the tori.

At time zero take an embedded proper page arc from $i$ to $j$. Extend it over $[-2\epsilon,2\epsilon]$ as a rectangle with the $i$ end following a fixed meridian on the torus. This is possible locally by moving its endpoint in a page collar. At $j$ choose any short transverse trace projecting one-to-one to that time interval. Cap the two short tracks by narrow disks just inside the respective solid tori. More explicitly, at $i$ take the subdisk between the meridian track and a chord of the meridian disk, and at $j$ push a copy of the track slightly into the solid torus fixing its two ends and take the strip between. The rectangle and the two additions form an embedded disk $\Delta$ in $Y$. Its boundary $C$ is in the interior of the long handlebody. This uses no ambient sphere and no condition on the weight at $j$.

Work in the connected regular $D$-cover and lift $\Delta$ once. On any component of the lifted $i$ torus the covering is the universal cover of the solid torus, since its core has infinite order in $D$. A page rim at $i$ goes longitudinally $m_i$ times in absolute value. It lifts on this torus to $m_i$ lines, each meeting a fixed lifted meridian exactly once. This is immediate in straight coordinates on the infinite cylinder.

Project the two page sides of the lifted rectangle in the lifted **long** product to its reference page, allowing all components of that page. Their $i$ ends are on different lines. Indeed tracking the lifted meridian from $2\epsilon$ to $1-2\epsilon$ along the long interval and then through the short interval would close up in one turn if the ends were on the same line. The meridian has time degree $m_i>1$, and the single meeting of each line with the meridian identifies the point at the second time. This gives the same two-interval check as in [§2 of the long-product proof](a-long-product-around-one-arc-forces-every-active-weight-to-be-one.md).

Fix the line $U$ at the first end. It has just that one incident projected endpoint. Lift a fixed proper arc from $i$ to $r$ in the reference page downstairs, chosen transverse to the two projections downstairs, with ends off their endpoints. There are infinitely many lifts starting on $U$ in both directions along the line. Their interiors are pairwise disjoint. Only finitely many can meet the two chosen projections, by counting the finite intersections downstairs with each projected arc separately.

Take two clear lifts with initial points on opposite sides of the specified endpoint on $U$. Join them by a parallel of the finite segment of $U$ between those points. By using a sufficiently thin collar and rounding the corners we get a compact embedded proper arc between free rims, crossing the first projected arc exactly once and missing the second. This construction works even if the reference page upstairs is disconnected. The two clear lifts and the segment of $U$ all belong to one component.

Cross with $I$. The result is a compact proper disk $D_*$ in the lifted long handlebody meeting the chosen lift of $C$ exactly once, since the portions in the solid tori are missed. Here and below for an infinite cover we only need the covering space of the handlebody, with the lifted boundary.

## 2. Pack disjoint copies

Let $Z$ be the union of $D_*$ and the chosen lift of $\Delta$. This is a compact subset of the $D$-cover. By proper discontinuity the set
$$
                         B=\{d\in D : dZ\cap Z\ne\varnothing\}
$$
is finite, symmetric and contains the identity. Take $A=B\setminus\{1\}$. When the kernel of $D\to Q$ avoids $A$, the projection to $Y_Q$ is injective on $Z$. Two translates of its image can meet only if the quotient of the two translating elements, in the order $q_1^{-1}q_2$, belongs to the image of $B$. Greedily choose a translate and delete the at most $|B|$ conflicting choices at each step. This selects at least $|Q|/|B|$ pairwise disjoint copies of the disk and circle construction, including their spanning disks.

Each finite lifted handlebody is connected since its fundamental group downstairs surjects onto that of $Y$. It has genus $1+|Q|(h-1)$. The circles lie in the long handlebody and form a local link, since their embedded spanning disks are disjoint and have disjoint ball neighborhoods. Each selected proper disk hits the corresponding circle once and misses all others. Applying [the local graph bound, Theorem 1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md) gives (1) with $\delta=1/|B|$.

## 3. A free summand consequence

Suppose
$$
       Y=M\#\big(\#^s(S^2\times S^1)\big),\qquad
       s\ge1,\qquad g(M)+s=h .
$$
Project the fundamental group onto the free group of rank $s$ by killing the $M$ factor. Every filling core with nontrivial image in this free group has $m_i\le1$. In particular it has weight one if all weights are positive.

Indeed the free group is torsion free and residually finite, so all the finitely many nonidentity elements of $A$ can be kept nontrivial in one finite quotient. In a degree $n$ connected cover from this projection, there are $n$ copies of the punctured $M$ factor. The lifted sphere-product part, after capping its boundary spheres, is a sum of $1+n(s-1)$ sphere products. This follows by lifting the presentation by a punctured sphere with its ports joined in pairs, or by doubling the lifted genus-$s$ handlebody. Genus additivity therefore gives exactly
$$
                 n g(M)+1+n(s-1)=1+n(h-1),
$$
contradicting (1) for $m_i>1$.

For the one-section problem use the disk-slope filling and $s=1$, with $P=F^\circ$. The free projection is exactly the winding used there. This gives a second proof of the active-unit theorem independent of any minimizing sphere. The bound concerns images under the specified projection and gives no restriction of this kind on an inactive label.
