# Nonuniversal labels and the only missing extension

Keep the hypotheses and notation of [the unrestricted extension bound](nonlocal-extension-bounds-without-a-weight-restriction.md). In particular the irreducible source $Q$ is simply connected, $G\ge3$ is its genus, $d=G+1$, and $s=b-d$.

## 1. The number of nonuniversal labels

In the disk-bounding [locality minimum](poincare-r03-seat2-R832_a_true_locality_minimum_in_the_primitive_rational_planar_class_has_at_least_five_nonuniversal_twist_cores_and_all_universal_cores_adjoin_to_every_actual_local_sublink.md), let $U$ be the universal twist labels and $P$ their complement. Then
$$
                                  |P|\ge G+3 .                           \tag{1}
$$
In particular this rules out the last ordinary axis case of [the earlier equality analysis](atg_r833_equality_in_the_sharp_nonuniversal_source_genus_floor_is_possible_only_in_one_ordinary_zero_page_framed_universal_axis_chart.md). The individual disk hypothesis in this section belongs to the definition of that minimum.

Indeed every local set can be enlarged by all of $U$ and stays local, by the locality-minimum theorem just cited. Each single label is local. There are at least five labels in $P$ by the same theorem. Since $Uj$ is local for each $j\in P$, [the local cardinality bound](atg_r833_every_actual_proper_local_sublink_of_a_disk_bounding_rational_planar_chart_has_a_strict_source_genus_cardinality_bound.md) gives $|U|+1\le s$. In case of equality the unrestricted extension bound for the fixed set $U$ and $r=1$ gives a nonlocal $Uj$, a contradiction. This proves (1).

More generally put $q=|P|-G-1\ge2$. For any $q-r$ fixed labels of $P$, $1\le r\le q$, at least $\binom{G+r}{r-1}$ of the extensions to $q$ labels inside $P$ are nonlocal there. Apply the same theorem with $U$ added to the fixed set. Locality of a subset of $P$ is equivalent to locality after adjoining $U$. If the available labels in $P$ are all units, the local fraction is at most $1/(1+\max(G+1,r))$.

In particular when $|P|=G+3$ at least $G+2$ pairs in $P$ are nonlocal. When all weights on this $P$ are one, its local pairs form a matching by [isolation](isolation-of-a-saturated-local-set-with-unit-complement.md). In a genuine clasp-only disk system every nonlocal pair needs at least two physical clasps, since a pair with at most one has ball support. The same proofs apply with $U$ replaced by the zero-character universal labels in the energy-first version of the cited minimum.

## 2. Exactly one missing extension

Return to arbitrary positive weights and allow original cores without disks. Fix a set $T$ of size $s-1$, possibly empty. Suppose that among the $G+2$ outside labels exactly one, say $y$, has $Ty$ nonlocal. Then the following hold.

* The principal page-slope matrix $A[T,T]$ is unimodular, with the empty determinant taken as one.
* Capping $T$ gives the same oriented $Q$ with $G+2$ rims. All remaining labels other than $y$ individually bound disks. The center $y$ is a unit and is **nonlocal** in the new manifold. No remaining pair is local.
* There are at least two heavy labels outside $T$. Each links just $y$ in the original graph, with linking number of absolute value one. This linking remains unchanged.

Use [the old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) and its matrix $A$, with diagonal $c_i=\sum_j m_j z_{ij}$, for the original link. For each outside $i\ne y$, the local set $Ti$ must leave a heavy label, since otherwise it has no local single replacement by isolation. Thus some outside label is heavy. If $y$ were heavy it would have no links with any $Ti$ by the old linking theorem, contradicting connectedness. So $y$ is a unit and at least two other outside labels are heavy.

For any such heavy $h$ apply the linking theorem to every $Ti$ with $i\ne h,y$. All neighbors of $h$ except possibly $y$ are excluded. In the local set $Th$ the $h$ block is now isolated, so
$$
                       1=|\det A[Th,Th]|=|c_h|\,|\det A[T,T]|.
$$
Since $m_y=1$ this also gives $|z_{hy}|=1$. Tubing a Seifert surface for $h$ off $T$ shows that the linking is unchanged on capping.

For each $i\ne y$ outside $T$, in a ball for $Ti$, capping $T$ leaves a solid torus at $i$ in the classical comparison by [the one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md). Restoring the old meridian at $i$ gives an integral homology sphere by the determinant just proved. Hence it gives the known sphere with an unknot at $i$. The altered ball is a ball and $i$ has a disk in it. Different $i$ can use different balls, since the actual partial filling is always the same. This proves the same-source and individual disk assertions.

For this new chart the saturation size is one. Applying the unrestricted extension bound with the empty fixed set gives at least one nonlocal singleton. Only $y$ can be that singleton. The local cardinality bound excludes all pairs. In particular **the center really is a disk exception** in every near-equality partial cap of [the extension theorem, §4](nonlocal-extension-bounds-without-a-weight-restriction.md). In those caps the star center is precisely the missing extension of $T$.

## 3. A consequence for a different minimum

Use the [exception minima](poincare-r03-seat2-R841_the_actual_all_local_extension_deletion_and_the_universal_local_singleton_normalization_require_no_original_spectator_disks_and_control_every_rational_core_exception_minimum.md). For $s\ge2$, the operation in §2 lowers $b$ by $s-1$ while producing exactly one nondisk core. Hence it strictly lowers the lexicographic pair $(b+n,b)$ with $n$ the number of nondisk cores, even when $n=0$ and $s=2$ since the first coordinate then ties and the second drops. It does not compete in a minimum requiring zero exceptions. For a fixed allowance of at least one exception it is a strict competitor whenever the starting chart is in that class and $s\ge2$.

In either the lexicographic minimum or such a fixed-allowance minimum with $s\ge2$, every $(s-1)$-set has at least two nonlocal single extensions. Indeed none can have zero by the extension bound or exactly one by §2. The global near-equality range of that bound is also excluded there.
