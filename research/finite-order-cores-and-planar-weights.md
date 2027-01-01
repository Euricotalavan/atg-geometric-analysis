# Finite-order filling cores and planar weights

Let $X$ be the compact exterior of an orientation-preserving pseudo-Anosov suspension. For each boundary torus let $D_i$ be its total stable prong multicurve, with all components counted. Prescribe a primitive filling slope $\mu_i$ on every torus. Put
$$
               d_i=\Delta(\mu_i,D_i),\qquad m_i=|\phi(\mu_i)|
$$
where $\phi$ is the original time. We consider the **full closed filling**, without assumptions of hyperbolicity or irreducibility on the filled manifold.

**Finite-order test.** If even one filling core has finite order in the filled fundamental group, then some $d_i\le1$. Suppose also that the original page is planar with $b\ge4$ rims and pure return. Then
$$
           \text{some original } i \text{ satisfies }
               d_i\le2,\qquad m_i<14 Q_*,                           \tag{1}
$$
where $Q_*$ is the largest period of an interior singular point, taken to be one if there are none. In particular this applies to every simply connected full filling. If the interior singularities are fixed or absent, at least one true degree is **at most thirteen**.

The labels for the two assertions need not have been shown to coincide. Section 3 gives a further face condition when they cannot coincide. The proofs also give contact inequalities and a norm estimate on $X$. No recognition of a closed simply connected manifold is used.

## 1. Drilling and the two estimates

Drill all interior singular orbits to obtain $Y$. For such an orbit $s$ write $p_s\ge3$ for the prong number at **one** of its points on a page, $q_s$ for its period in page turns and $\mu_s$ for its drilling meridian. Fill the new tori along these meridians when recovering the original problem. The total prong intersection on $s$ is $p_s$, since a meridian cuts all the prongs at one point. Its time degree is zero. The return need not fix each of the newly marked points. It is the original pure return on the old labels that is required in (1).

Use the [layered veering triangulation](https://arxiv.org/pdf/1008.1606#page=9) on $Y$. On each torus the ladderpole slope equals the primitive prong direction, and the number of parallel stable prong curves equals the number of pairs of ladderpoles. See [Futer–Guéritaud, Observation 2.9](https://arxiv.org/pdf/1012.5134#page=8) and the upward and downward ladder annuli in [Landry–Minsky–Taylor, Sections 2.6–2.7](https://arxiv.org/pdf/2406.17717#page=8). Equivalently, for each direction one counts one core per corresponding ladder, intersecting a fiber rim in the length of its prong cycle. Thus the multiplicity convention in the [area theorem](area-of-surface-maps-in-veering-triangulations.md) is the required one, also when there is more than one page rim at a new torus.

For the original pure planar case set
$$
 \begin{split}
      h(0)&=0,\qquad h(m)=1+\lfloor m/(2Q_*)\rfloor\quad(m>0),\\
      W(d,m)&=\max\{h(m)/4,\ h(m)/8+d/2,\ 3d/4\}.
 \end{split}
$$
For a surface map in $Y$ satisfying the area theorem the following estimates hold, the second under the pure planar hypothesis:
$$
           \sum_p d_p\le -2\chi(F),\qquad
           \sum_p W(d_p,m_p)\le -2\chi(F).                           \tag{2}
$$
Here we evaluate both intersections on the actual mapped boundary circle, allowing multiples. The second follows from (4) of the area theorem and the [edge lifetime bound](edge-lifetimes-in-punctured-planar-suspensions.md) at the old tori. For the uses of the second estimate the circles at new tori are meridional, so we only need the trivial lower bound zero for their paid step counts. Accordingly (2) with $W$ is asserted with $m_p$ set to zero on all new tori. One can replace $h(m)$ at old cusp $i$ by the stronger of it and $\lceil m/L_i\rceil$ using the actual maximal incident lifetime $L_i$ in the given layering.

## 2. A disk for a power of a core

Suppose a nonzero power of a core bounds a mapped disk. Take its boundary on a parallel longitude in that solid torus and put the interior transverse to all cores, including the extra drilled orbits. Removing preimage disks gives a planar map in $Y$ with one distinguished boundary nonparallel to the filling slope and remaining ones meridional. Apply [Lackenby, Lemma 2.4](https://arxiv.org/pdf/math/9808120#page=8) and [the core argument on p. 17](https://arxiv.org/pdf/math/9808120#page=17). We obtain a homotopically incompressible and homotopically boundary incompressible planar map. Its distinguished boundary may change. It is still nonparallel to the filling slope on its torus, and all others are nonzero multiples of the respective filling slopes.

A disk is impossible by injection of torus groups in $Y$. An annulus is also impossible. In the hyperbolic manifold $\operatorname{int}Y$, conjugacy of nonzero peripheral elements identifies their parabolic centers under the conjugator and the stabilizer at one center is abelian. This cannot take a nonparallel boundary to a meridional one. Here hyperbolicity of $Y$ follows from the pseudo-Anosov bundle theorem.

With $N$ meridional boundaries we now have $-2\chi=2(N-1)$. If all $d_i\ge2$, these boundaries alone cost at least $2N$ by the first estimate, including at new tori. This proves the first assertion. Compare the orbit-plane obstruction using total prong distance in [R788](https://github.com/Euricotalavan/atg-geometric-analysis/blob/6f2566e83ae1171feee736886f93240e01410706/research/poincare-r03-seat3-R788-every-actual-finite-source-pseudo-anosov-braid-link-filling-has-a-small-total-degeneracy-slope-and-three-one-prong-tip-visits.md). For (1), if every original torus has $d_i\ge3$ or $m_i\ge14 Q_*$, then every meridional boundary costs at least two in the second estimate. Indeed $3d_i/4\ge9/4$ or $h(m_i)\ge8$, respectively. The new meridians also cost at least $9/4$. This is again impossible. Neither argument assumes the mapped disk is embedded.

## 3. A further test using faces

Use the pure planar hypothesis. Suppose no original label with $d_i\le1$ has $h(m_i)<8$. Classify the tori into three sets, including the new ones in the last:
$$
 \begin{split}
       A&=\{d_i\le2,\ h(m_i)\ge8\},\\
       B&=\{d_i=2,\ h(m_i)<8\},\\
       C&=\{d_i\ge3\}.
 \end{split}
$$
If there is a finite-order core, some triangular face of the layered triangulation must have the following labels, counting corners.

* The vertex between the two edges of equal color has label $i\in A$.
* One other vertex is in $B$.
* The remaining vertex is also in $B$, or it has $d=3$ and $h(m_i)\le11$.

Indeed in the [variable cusp estimate (5)–(6)](area-of-surface-maps-in-veering-triangulations.md) choose
$$
       (u_i,v_i)=
       \begin{cases}
        (2/h(m_i),\,1/4)& i\in A,\\
        (0,\,1/2)& i\in B,\\
        (0,\,\max\{1/d_i,1/4\})& i\in C .
       \end{cases}
$$
Every meridional boundary would cost at least two. Thus some face violates $u_i+v_j+v_l\le1$. This needs $i\in A$ and at least one of $j,l$ in $B$. If the other has $v=1/4$ the sum is at most one. The only remaining possibility outside $B$ has $v=1/3$, requiring $2/h(m_i)>1/6$. This proves the specified condition.

## 4. Consequences on the undrilled exterior

The **first** area estimate does not require planarity, pure return or positive meridian degrees. Let $F$ be a connected compact orientable incompressible properly embedded surface in $X$, with negative Euler characteristic and essential boundary curves. Minimize its transverse hits $n_s$ on the interior singular orbits by isotopy. Then
$$
            \sum_{p\subset\partial F}d_p+
                        \sum_s (p_s-2)n_s\le -2\chi(F).             \tag{3}
$$
The punctured surface is incompressible in $Y$. A compressing circle would bound a disk with punctures on the original surface. That disk and the compressing disk enclose a ball by irreducibility of $X$, with the rest of the surface outside since it carries nontrivial fundamental group. Pushing across reduces the count. The punctured surface injects on fundamental group, and is homotopically boundary incompressible. Indeed two distinct lifted boundary components of a negative Euler surface have noncommuting stabilizers. An essential arc homotopic into a cusp would put the two peripheral groups based along it in one abelian torus group. Apply (2), subtracting two per puncture for the change of Euler characteristic.

Consequently for every integral character $u$ on $X$,
$$
               \sum_i |u(D_i)|+\sum_s (p_s-2)|u(s)|
                       \le 2 x_X(u).                                \tag{4}
$$
Here $u(s)$ is evaluated on the actual periodic orbit in $X$, and the signs of the coherent prong orientations are immaterial. Use (3) on the individual components of a coherent Thurston norm minimizer without null components. Each is incompressible with negative Euler characteristic by minimality and hyperbolicity. The absolute algebraic intersection bounds follow by the triangle inequality, with peripheral intersection computed on the tori. Extend by homogeneity and continuity to real classes. For the original time, equality in (4) is exactly the prong Euler formula, with $|\phi(s)|=q_s$.

## 5. True spanning disks and spheres

Suppose now $X$ is an actual link exterior in a closed oriented integral homology sphere, $\mu_i$ the true meridians. Write $\lambda_i$ for the preferred longitudes, $K_i$ for the true knots and $z_{ij}$ for linking numbers, also using $z_{is}$ for linking with a drilled singular orbit. On any embedded spanning disk for $K_i$, count transverse hits $n_j$ on the other original knots. Then
$$
\begin{split}
   \sum_{j\ne i:\ d_j\le1}(2-d_j)n_j
     \ \ge\ & 2+\Delta(\lambda_i,D_i)\\
             &+\sum_{j\ne i:\ d_j\ge3}(d_j-2)|z_{ij}|
                +\sum_s(p_s-2)|z_{is}|.
\end{split}                                                        \tag{5}
$$
For an essential sphere in the exterior of a nonempty retained sublink, counting hits on omitted knots, one has
$$
                  \sum_{j:\ d_j\le1}(2-d_j)n_j\ge4 .               \tag{6}
$$

For clarity, first puncture at the omitted **original** knots only. For the spanning disk remove its longitude collar and omit every other label. Compress in $X$ while possible, retaining the disk with the longitude, or a sphere essential after capping. Counts can only decrease, and those for a spanning disk remain at least the absolute linking numbers. The sphere choice follows since tubing two ball-bounding spheres gives another one, also in the nested case. The surviving punctured surface has negative Euler characteristic. Zero punctures are excluded by irreducibility and boundary injection. A once-punctured disk would join different tori by an incompressible annulus. On a sphere all counts are even, and a twice-punctured sphere would be a boundary-parallel annulus giving a ball on capping. These use hyperbolicity of $X$, as in the [metric contact argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/57c0597fac21a404d314a91fd55711ea18b93ec5/research/strict-short-meridians-and-physical-contacts.md).

Now (3) applies. In the disk case the algebraic intersection with each $s$ is the linking with $K_i$, since the collars and caps avoid $s$. Moving the positive excesses to the right proves (5) and (6). In particular the longitude term in (5) keeps the full multiplicity of the prong direction, refining the [short degeneracy disk estimate](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ad98ea2b7af47cc0da03c31228b8e21cead2fbf9/research/short-degeneracy-contacts-on-actual-disks.md) here. These are statements for individual actual disks and spheres and do not assume they form a disjoint system.
