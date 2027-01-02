# At ordinary excess two at most one pair is jointly local

Let $Q$ be a closed oriented irreducible simply connected 3-manifold of genus $G\ge3$ with an ordinary planar book on $b=G+3$ binding components. A pair is jointly local if its two components lie together in a ball. No individual disk condition is imposed.

**Theorem.** There is at most one jointly local pair in the entire book. If it exists, at most four binding components bound disks, and at most three do so if a member of this pair is a trefoil.

Two different such pairs cannot share a label by [the isolation theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4e342ce3226376ed5e987e3e26a6911cca1c6638/research/isolation-of-a-saturated-local-set-with-unit-complement.md), since a local set of size two is saturated and its entire complement has unit time degrees. We exclude disjoint pairs here.

Orient each binding by the page. Let $F$ be the symmetric page matrix in the meridian basis, with diagonal the page framings and off-diagonal the linking numbers. For a local pair $A$ denote its principal block by $F_A$. Use [R841, the individual assignments](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/poincare-r03-seat3-R845-every-inverse-core-of-an-actual-saturated-local-page-bank-with-unit-outside-weights-is-individually-a-genuine-meridian-of-one-retained-binding.md) and [the linking and disk conclusions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/dfc2c5543498c53487e721e8c4a77403f2b5a22d/research/atg_r845_every_old_disk_bounding_outside_binding_of_an_actual_saturated_local_page_bank_with_unit_outside_weights_must_be_the_retained_meridian_target_of_some_inverse_core.md). In our orientations they give
$$
                 F_{A,A^c}=-F_A U_A,\qquad |\det F_A|=1,
$$
where $U_A$ has one entry one in each row and zeros elsewhere. The column of that one is the assigned label of the corresponding inverse section. Every outside label whose original knot bounds a disk is assigned. A column of the cross block is nonzero exactly when it is assigned. In particular there are at most two such outside disk labels, proving the stated disk bounds.

Suppose $A,B$ are disjoint local pairs. By [the knot type list](two-label-balls-and-local-knot-types.md) each pair has a member bounding a disk. Pick one such $j$ in $B$. The column at $j$ in $F_{A,A^c}$ is $-F_A x$ for a nonzero zero-one vector $x$ of length two.

Every member of $A$ is assigned by $B$. This holds for each disk-bounding member by R841. If $i$ in $A$ is a trefoil, its row in $F_A$ has one entry of absolute value five and one of absolute value two or three. Hence $(F_Ax)_i$ cannot vanish, even if both entries are used. So $F_{ij}\ne0$. By symmetry the column at $i$ in $F_{B,B^c}$ is nonzero, giving the assertion also for $i$.

Thus the two assignments from $B$ hit the two labels of $A$ bijectively. The block $F_{B,A}$ is invertible. Its transpose has rank two as well, so the two assignments from $A$ must likewise hit the two labels of $B$ bijectively. It follows that
$$
                     F_{A\cup B,(A\cup B)^c}=0.
$$
This is impossible. The complement is nonempty, all row sums are zero by the oriented page boundary, and $F$ has rank $b-1$. Indeed the rim classes span the homology of the planar page with just the boundary-sum relation. That homology injects into the exterior homology by the bundle exact sequence, since the return fixes all rims and hence acts trivially on first homology. The exterior has the actual meridian basis since $Q$ is an integral homology sphere. A proper zero cross block would give two independent kernel vectors, the indicators of its two sides.

The uniqueness concerns pairs in actual balls. Individual local bindings with different ball witnesses need not have been paired.
