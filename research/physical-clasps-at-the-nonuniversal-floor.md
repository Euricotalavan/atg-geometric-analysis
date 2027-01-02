# Physical clasps at the nonuniversal floor

Use the disk-bounding primitive rational planar class of a hypothetical irreducible simply connected source $Q$ of genus $G\ge3$. Minimize in order the number $b$ of labels, the number of local subsets, the sum over them of the numbers of genuine split blocks, and then **maximize** the number of pairs with absolute linking at least two. Let $U$ be the universal twist labels and $P$ their complement, of sizes $w,p$. Universality means that all integer replacements of the meridian by its sum with a multiple of the preferred longitude preserve the individual disk bounds.

By [the extension bound at a locality minimum](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4e342ce3226376ed5e987e3e26a6911cca1c6638/research/nonuniversal-labels-and-the-only-missing-extension.md), $p\ge G+3$. Here assume
$$
                          p=G+3,\qquad w>0 .
$$
Write $D$ for the graph on $P$ of pairs contained together in a ball. For the physical estimates use any actual [clasp-only disk system](https://github.com/Euricotalavan/atg-geometric-analysis/blob/59dedcfed52db528c4aae9655c53adec21a88065/research/a-quadratic-clasp-bound-at-two-excess-rims.md) without triple points. Write $n_{ij}$ for the clasp counts and $C$ for their total over the whole system, including the universal labels.

**Theorem.** There are at most two universal labels.

* If $w=2$, every label in $P$ is a Hopf neighbor of at least one universal label, and **no pair in $P$ is local**. In particular $C\ge p^2+1$.
* If $w=1$, then $C\ge\lceil b^2/2\rceil-1$. Every local pair in $P$ leaves a heavy label in $P$ outside the pair. If $|c_u|>1$ for the universal label $u$, at least $2p-3$ pairs in $P$ are nonlocal.

Thus at $G=3$ the lower bounds are $37$ for two universal labels and $24$ for one. Only the assertions about $C$ need the disks to be in clasp position. For $w=0$ the [two-excess-rim bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/59dedcfed52db528c4aae9655c53adec21a88065/research/a-quadratic-clasp-bound-at-two-excess-rims.md) applies directly.

## 1. Page caps on the universal labels

Use the [page matrix notation](basis-counts-for-local-extensions-of-a-principal-block.md). In particular $m_i>0$ is the meridian degree, $z_{ij}$ is signed linking and $c_i=\sum_j m_j z_{ij}$. A heavy label has $m_i>1$. We use the following properties of the selected minimum.

1. [Adjoining all of $U$](poincare-r03-seat2-R832_a_true_locality_minimum_in_the_primitive_rational_planar_class_has_at_least_five_nonuniversal_twist_cores_and_all_universal_cores_adjoin_to_every_actual_local_sublink.md) to a local set preserves locality. Thus $ij$ is an edge of $D$ exactly when $S=U\cup\{i,j\}$ is local. Its size $s=w+2$ is the saturation size $b-G-1$.
2. [Adding one universal label](poincare-r03-seat2-R832_a_true_locality_and_split_minimum_has_a_genuine_disjoint_hopf_clique_decomposition_of_its_universal_twist_cores_and_no_universal_core_bridges_two_local_split_blocks.md) to a local set never joins two different split blocks of that set. With every other single label it forms a genuine split unlink or Hopf pair.
3. By [large linking maximality](poincare-r03-seat2-R832_a_true_split_minimum_with_maximal_large_linking_pairs_has_only_singleton_and_hopf_pair_universal_blocks_and_an_exact_passive_page_cap_genus_budget.md) and [linking connectivity](poincare-r03-seat4-R833-the-actual-algebraic-linking-graph-of-every-pure-rational-planar-chart-is-connected-and-excludes-an-isolated-universal-hopf-block.md), $U$ is a genuine unlink, each $u\in U$ has $|c_u|\ne1$, and its Hopf neighbors $N_u$ lie in $P$ with $|N_u|\ge2$. Two different members of $N_u$ have absolute mutual linking at least two.

Cap $U$ at its page rims. Each of the disjoint unknot balls gives a genus-one summand $L_u$, a nontrivial lens space or $S^2\times S^1$ according as $c_u\ne0$ or $c_u=0$. The remaining planar page has $p$ rims, so the [two-product splitting, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) gives
$$
                            G+w\le p-1=G+2.
$$
We use the same splitting with one further rim capped, giving the upper bound $G+1$.

For every edge of $D$, the [old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) gives a unimodular $A[S,S]$, and every heavy label outside $S$ has zero linking to all of $S$. The edge must meet each $N_u$, since otherwise the selected matrix has an isolated diagonal entry $c_u$.

## 2. Two universal labels

Let $U=\{u,v\}$. If $j\in P$ meets neither neighbor set, then $U\cup\{j\}$ is an unlink. Indeed first $u,j$ are split, and adding $v$ cannot join their blocks. It cannot join just one of them either, by the actual pair splittings. Capping these three rims adds at least the two genus-one summands to $Q$, contradicting the upper bound $G+1$. This proves
$$
                                  N_u\cup N_v=P.                         \tag{1}
$$

Suppose there is an edge $ij$ of $D$. By (1) every label outside $S$ is a unit. Put $d=G+1$. By [the coprime target theorem, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/71fb45381a0b04a2597b36097a92a84fc4bbe0dd/research/coprime-weights-over-every-inverse-meridian-target.md), the inverse sections give a surjection onto those $d$ labels. Since $s=4\le d$, equality holds, the assignment $t$ is bijective and **all** weights are one. In the original linking coordinates the row at target $t(u)$ satisfies
$$
                        Z[t(u),S]= A[u,S] .
$$
Indeed $Z[P-\{i,j\},S]A[S,S]^{-1}$ is the assignment permutation matrix, by the cited theorem. Hence $z_{t(u),u}=c_u$ and $z_{t(u),v}=-z_{uv}=0$. Universality gives $|z_{t(u),u}|\le1$ and $|c_u|\ne1$, so both links vanish. This contradicts (1), proving the assertion about $D$.

For the physical count, $n_{ij}\le1$ would give a local pair by disk neighborhoods. Hence all pairs in $P$ cost at least two. Also $n_{ij}\equiv z_{ij}\pmod2$, and the odd graph is connected by the old linking theorem. Each of its at least $b-1$ edges costs at least one more than the even baseline of two on pairs in $P$ and zero elsewhere. This gives $C\ge p(p-1)+b-1=p^2+1$.

There is also a restriction when $j\in N_u-N_v$. The cap on $U\cup\{j\}$ operates separately on the Hopf pair $u,j$ and the singleton $v$. To see the splitting, start with the split pair $v,j$ and adjoin $u$. The linking forces $u$ to join $j$, so $v$ stays separate. The $v$ summand alone uses the genus allowance. Thus the Hopf surgery gives a sphere and
$$
                              |c_uc_j-m_um_j|=1 .                       \tag{2}
$$
Every heavy $h\in P-\{j\}$ satisfies $z_{hu}=z_{hj}=0$. Indeed the surgery on the Hopf block has two inverse cores with individual solid-torus exteriors in its sphere, since filling one end of a torus product gives a solid torus. Drill either core and fill at its disk slope. The new manifold is $Q\# L_v\#(S^2\times S^1)$ and the page now has $p$ rims. The genus is exactly $p-1$. By [the free summand consequence, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md), $h$ has zero projection to this sphere-product factor. The two such windings are, up to signs, the entries of
$$
                      Z[h,\{u,j\}]\, A[\{u,j\},\{u,j\}]^{-1}.
$$
This is the meridian basis change of the old linking theorem. Filling $v$ does not affect the two coordinates because its surgery is in the separate ball. Invertibility in (2) gives the assertion.

## 3. One universal label

Write $U=\{u\}$ and $N=N_u$. Each $j\in P-N$ has $|c_j|=1$, by capping the split pair $u,j$ and using the genus bound $G+1$. For an edge $ij$ in $D$, $s=3<d$, so the coprime target theorem forces at least one heavy label outside $S$. The [pair bound for a fixed determinant](nonlocal-pairs-above-a-nonunit-principal-determinant.md) therefore gives at least $2p-3$ missing pairs for $|c_u|>1$, since its possible equality edge at the only heavy in $P$ is excluded. For $c_u=0$ the even determinant bound there applies.

To count actual clasps, put
$$
               W=p(p-1)-C
                 =\sum_{\{i,j\}\subset P}(2-n_{ij})
                       -\sum_{i\in P}n_{ui}.
$$
We show that
$$
                        W\le 2\left\lfloor (p-1)^2/4\right\rfloor-p .   \tag{3}
$$
A positive term from a pair in $P$ requires an edge of $D$ and crosses the cut from $N$ to $P-N$. Indeed every edge meets $N$ and any two members of $N$ have at least two clasps.

If $D$ has an isolated vertex $v$, let $A_0=N-\{v\}$ have size $a$, and let $B_0=P-(A_0\cup\{v\})$. Count one clasp from $u$ to each member of $A_0$, and two on every pair in $P$ except between $A_0$ and $B_0$. This costs at least
$$
                          p(p-1)-2a(p-1-a)+a .
$$
Contract $u$ and $A_0$ to one vertex in the odd graph. The other $p-a$ vertices need at least $p-a$ edges for connectivity to this vertex. Each such edge costs at least one more clasp since all intergroup baselines are even. Thus $W\le 2a(p-1-a)-p$, as required.

Assume now there is no isolated vertex. Let $H$ be the heavy labels in $P$. It is nonempty by the retained heavy requirement. If $h\in H\cap N$, every edge contains $h$ by the old linking theorem. Thus
$$
                         W\le 2(p-|N|)-|N|\le 2p-6,
$$
which suffices in (3) for $p\ge6$.

Otherwise every heavy in $P$ has zero linking to $u$. No two such heavies are partners in $D$, since the selected determinant would be a multiple of $c_u$. They cannot link each other nontrivially either, since then any partner of one would have to be the other. There must be at least two heavies in $P$, since any edge at the sole one would leave only units.

Each heavy has a nonzero linking neighbor in $P-H$ by connectivity. Each such neighbor $y$ can only partner with that heavy in $D$, and cannot link two heavies by the absence of isolates. Choose two distinct such neighbors. At each of them a positive term in $W$ is at most one, since the only possible pair has nonzero linking. It is paid for by $n_{uy}$ since that pair must cross the cut, and its heavy end lies outside $N$.

On the remaining $l=p-2$ vertices let $a$ count the members of $N$. Therefore
$$
                   W\le 2a(l-a)-a\le\binom l2
                              \le 2\left\lfloor (p-1)^2/4\right\rfloor-p .
$$
The middle inequality follows by maximizing the quadratic at integer $a$ and the last by the parity of $p$. This proves (3). Substituting $b=p+1$ gives the stated bound.
