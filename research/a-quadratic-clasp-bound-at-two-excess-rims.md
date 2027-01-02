# A quadratic clasp bound at two excess rims

Let $Q$ be a hypothetical closed orientable irreducible simply connected source of Heegaard genus $G\ge3$. Suppose $b=G+3$ individually disk-bounding components have a fibered exterior with connected planar page and one rim per component, all meridian time degrees nonzero. Use a disk system in clasp position as in [the disk neighborhood application, §2](atg_r834_every_actual_solid_torus_supported_disk_bound_sublink_has_a_determinant_free_principal_rank_budget_in_the_planar_source.md). In particular there are no triple points, the intersections are clasp arcs, and a connected collection of disks with clasp graph a tree or of cycle rank one has regular neighborhood a ball or solid torus, respectively. Disconnected components of the selected disk union have disjoint neighborhoods. Write $n_{ij}$ for the numbers of clasps and $C=\sum_{i<j} n_{ij}$.

**Theorem.** The physical clasp count satisfies
$$
     C\ \ge\ b(b-1)-\left\lfloor\frac{(b-2)^2}{3}\right\rfloor
                 +\epsilon(b),
       \qquad
     \epsilon(b)=
       \begin{cases}
         0 & b=6,\\
         \max\{1,\lceil (b-9)/2\rceil\} & b\ge7 .
       \end{cases}                                                     \tag{1}
$$
The graph is connected, so subtract $b-1$ for the cycle rank. For example the clasp bounds for $b=6,7,8,9$ are $25,35,45,57$.

The result uses the original components and a single system of actual disks. It does not require a globally minimal chart or impose a sign pattern on the clasps.

## 1. Marked pair and triple restrictions

Use the [old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) and [the local pair theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md). Orient the components for positive meridian weights $m_i$. The linking numbers $z_{ij}$ are signed clasp sums, so $z_{ij}\equiv n_{ij}\pmod 2$. In particular the graph of odd clasp counts is connected. Use
$$
       c_i=\sum_j m_j z_{ij},\qquad
       A=\operatorname{diag}(c_i)-\operatorname{diag}(m_i)(z_{ij}).
$$
A label of weight greater than one is heavy. A value $n_{ij}\le1$ gives a local pair by the disk neighborhoods. Every local pair satisfies
$$
                         |c_i c_j-m_i m_j z_{ij}^2|=1 .                 \tag{2}
$$
It leaves both a heavy label and a unit label outside the pair. If $z_{ih}\ne0$ and $h$ is heavy, the only possible local partner of $i$ is $h$.

Consider three labels for which each component of the induced clasp graph has cycle rank at most one. Then the corresponding principal determinant of $A$ vanishes. Indeed the three page caps leave $G$ actual rims, so the [two-product construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) gives genus at most $G-1$, even with nonunit slopes. A nonsingular principal block would give genus at least $G$ by [the null-winding torus pinch, §2](atg_r834_actual_null_winding_surgeries_inside_disjoint_solid_torus_banks_obey_a_full_genus_nonincrease_pinch_budget_even_with_finite_torsion.md). The physical disks give zero winding in the respective disjoint supports and zero linking across supports, so nonsingularity would hold in each block separately. If all the supports are balls, even a singular block is impossible since $Q$ survives as a summand. We use only the nonsingular version of the pinch for solid tori.

Here are the consequences.

* If $n_{ij}=0$, then $|c_i|=|c_j|=1$ by (2). For any third vertex $k$,
$$
                            n_{ik}+n_{jk}\ge3 .                         \tag{3}
$$
  Indeed a smaller sum gives a forest or the triple $0,0,2$. In the latter all three diagonal entries are odd and all off-diagonal entries even, contradicting determinant zero. The equality pattern $0,1,2$ in (3) is also excluded. Modulo two the principal matrix splits off the endpoint of the double clasp away from the single clasp, with odd diagonal, and the single pair has odd determinant by (2).
* Thus equality in (3) gives $0,0,3$. If $x,y$ are the ends of the triple clasp, they link nontrivially by parity, yet each forms a local pair with the third label. Hence both are units by the local partner restriction. This argument is essential here since the component on $x,y$ has cycle rank two. Both diagonal entries have absolute value one. Thus their rows off the diagonal in $A\bmod2$ are the actual clasp parities.
* For three single clasps on three different pairs all three labels are units. Otherwise one of the other two links a heavy label and forms a local pair omitting it. Each $c_i c_j$ on the triangle is zero or two by (2). The determinant is
$$
                  c_i c_j c_k-c_i-c_j-c_k-2z_{ij}z_{jk}z_{ki}.
$$
  All three $c$'s cannot be nonzero since their pairwise products would all be two. If exactly two are nonzero their sum is $\pm3$, impossible. All zero is also impossible. Thus exactly two are zero and the third is $\pm2$. This excludes four vertices with all pairs single, since every triangle would contain exactly one nonzero diagonal. The binary rows at triangle vertices have zero diagonal and the actual clasp parities elsewhere.

## 2. Removing two vertices at no net cost

Use the score $W=\sum_{i<j}(2-n_{ij})=b(b-1)-C$. We reduce to $b-2$ vertices with score at least $W$ satisfying the hypotheses of [the weighted pair lemma](weighted-pair-counts-with-a-binary-rank-constraint.md), with a binary matrix of rank at least $b-3$. If every $n_{ij}\ge2$, (1) already holds, so assume a local pair exists. There are both heavy and unit labels.

Let $H$ be the heavy labels and $U$ the unit labels with nonzero linking to at least one member of $H$. By connectivity $U$ is nonempty. Each $u\in U$ has no zero pair and at most one single pair, which must lead to a heavy label. A principal minor deleting any $u\in U$ has absolute value $m_u=1$ by [the cofactor formula, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md). Consequently after removing $u$ and any other vertex, the remaining binary matrix has rank at least $b-3$. Conditions on triples pass to the remaining vertices.

Suppose first $|U|\ge2$. If some $u\in U$ has no single pair, the score of its incident pairs is at most $-1$, since its odd neighbor must cost at least three clasps. Remove it and any other vertex of $U$, which costs at most one in the remaining score.

Otherwise each $u\in U$ is linked to precisely one heavy label and its pair with that label is single. No two heavy labels have nonzero linking. Indeed every component of the heavy linking graph meets a link to a unit, and that local single pair must contain the whole component. The single pairs from $U$ therefore form disjoint stars, one per heavy vertex. There are at least two stars, since a local pair cannot exhaust the heavy vertices.

There is a vertex outside these stars. Otherwise there is no isolated vertex of the local pair graph, and the star identity of [§4 of the pair theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md) would give $b-2=|H|\le b/2$, impossible. Contract the stars and identify all vertices outside them to a single vertex in the odd graph. Connectivity requires at least $|H|\ge2$ distinct odd edges between the resulting vertices. They each meet $U$, since heavy vertices link only the members of their own star. Each costs at least three clasps, by the unique possible local partner. Choose two vertices of $U$ covering two such edges, taking an extra vertex if one already suffices. Removing them loses at most two single pairs and drops at least two pairs of value at least three, as needed.

## 3. A unique unit neighbor

Suppose now $U=\{u\}$. The vertex $u$ has no local partner. Indeed a partner would have to be the unique heavy label linking $u$ and the heavy component of that label would be a singleton. Every heavy component must link $u$, so this would exhaust all heavy labels in one local pair.

Take a heavy label $h$ with $z_{hu}$ odd, which exists by odd connectivity across the heavy set. Deleting $u$ costs at most $-1$ in score. If $h$ has a heavy nonzero linking neighbor, that is its only possible local partner and has positive clasp count. Deleting $h$ next costs at most one. If $h$ has no such neighbor, all its remaining counts are even. With no remaining zero at $h$, simply delete it.

The last case is a zero pair $h,j$ after removing $u$, with $h$ linked only to $u$. Then $u$ has at least two odd neighbors by connectivity. Its removal costs at most $-2$. Combine $h,j$ into an auxiliary vertex $a$ by setting
$$
                     n_{ax}=n_{hx}+n_{jx}-2 .
$$
This loses exactly two in score, from the deleted zero pair. All new values are at least one by (3). For a new value one the pattern must be $n_{hx}=0$, $n_{jx}=3$ since $h$ is heavy. Any two such $x$ have mutual value at least three by (3) applied at their common zero neighbor $h$. Thus $a$ lies on no single triangle.

For a remaining zero pair $x,y$, (3) with third vertex $h$ gives a sum at least **four** since the endpoint of the three clasps would otherwise be heavy. With third vertex $j$ the sum is at least three. Consequently $n_{ax}+n_{ay}\ge 4+3-4=3$. The case of values one and two here explains the auxiliary exception in the counting lemma.

In the principal binary matrix omitting $u$, replace row $j$ by the sum of rows $h,j$ and do the same with the columns. Delete row and column $h$, retaining the combined index as $a$. The two additions preserve rank, and deletion loses at most two. At each remaining ordinary vertex subject to the row conditions, the entry at $a$ is the sum of the old parities, which is exactly the new parity. This completes the reduction.

## 4. Finish

Apply the weighted pair lemma with $m=b-2$ and $r\ge b-3$. The binary rank bound costs at least $\lceil(b-9)/2\rceil$ below $T(b-2)$ in score. Its small equality exclusions cost at least one for $b\ge7$ and give $W\le T(4)$ for $b=6$. Taking the stronger bound gives (1). No conclusion about existence of charts attaining these counts is needed.
