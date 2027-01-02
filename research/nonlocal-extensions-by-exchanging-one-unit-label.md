# Nonlocal extensions by exchanging one unit label

Use the [source and notation of the coprime target theorem](coprime-weights-over-every-inverse-meridian-target.md). Thus $d=G+1\ge4$, $s=b-d\ge1$, the original cores individually bound disks and locality means containment together in one ball. Write $H$ for the heavy labels, $m_h>1$. Assume the following condition:

* Every local $s$-set omits at least one heavy label.

This holds if $s\le G$. More generally it holds if for some prime $p$ fewer than $2d$ of the full set of weights are prime to $p$, by the coprime target theorem. It holds also if the total number $U$ of units satisfies $s+U<3d$, by (3) there.

**Extension bound.** Fix any set $R$ of $s-r$ labels with $1\le r\le s$. At least
$$
                          \binom{d+r-1}{r-1}                            \tag{1}
$$
of its $r$-element extensions to size $s$ are nonlocal. In particular every $(s-2)$-set for $s\ge2$ has at least $G+2$ nonlocal pair extensions, and globally the number $N$ of nonlocal $s$-sets satisfies
$$
                          N\ \ge\ N_0=\binom{b-1}{s-1}.
$$
This extends [the pair bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md) and sharpens [the earlier extension count](https://github.com/Euricotalavan/atg-geometric-analysis/blob/99bd5862efd818efb09748020328cf9ee68706c4/research/nonlocal-extensions-at-the-planar-genus-bound.md) in this range. We also describe the original linking numbers, and a partial page capping, within $\min(s,d)-1$ of the global bound. No sharpness example is asserted.

## 1. Exchange and recovery

Two inputs from [the old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) suffice. The graph of nonzero linking is connected. Whenever a local $s$-set omits a heavy label, it omits **all** neighbors of that label in this graph. Also at least one unit exists if a local $s$-set exists.

If there is no local extension the bound is immediate. Otherwise choose one such extension. A heavy label omitted by it belongs to a whole connected component of the induced graph on $H$ which is omitted. This component has a unit neighbor $y$, by connectivity. This $y$ lies outside $R$. Fix such a $y$ and a heavy neighbor $h$ of $y$.

There are exactly (1) extensions containing $y$. To each of these which is local, say $S$, associate an extension **without** $y$ as follows. Choose a heavy $g$ omitted by $S$ and one of its neighbors $a$. There is a neighbor by connectivity. It lies outside $S$. Set
$$
                            T=(S-\{y\})\cup\{a\}.
$$
This still contains $R$. It contains $a$ and omits $g$, so it is nonlocal. Moreover **the only member of $T$ linked to an omitted heavy is $a$**. Removing a unit could not have added a new heavy to the complement, and adding $a$ could only remove one. Thus $a$ can be found from $T$ alone, and putting $y$ back in its place recovers $S$. This is injective for any fixed choices. Together with the nonlocal extensions containing $y$ it proves (1).

The same proof without the displayed hypothesis counts extensions which are either nonlocal or contain all of $H$. One just applies the exchange to the local extensions omitting a heavy.

## 2. Near equality on the full set of labels

Suppose $s\ge2$ and
$$
                    N=N_0+t,\qquad 0\le t<\min(s,d).
$$
Then there is a unit $y$ for which every $s$-set containing $y$ is nonlocal. The entire nonzero linking graph is the star
$$
                      |z_{iy}|=1\quad(i\ne y),\qquad
                      z_{ij}=0\quad(i,j\ne y).
$$
There are at least $s$ heavy labels, and at least $s+1$ if $t=0$. For $i\ne y$ one has $|c_i|=1$ and the relative Euler coefficient $\mathcal L_i=0$, with $\mathcal L_y=b-2$.

Indeed there is a local $s$-set since $\binom{b-1}s>t$. Take $R=\varnothing$ in §1. Every exchanged set contains $h$, since it came from a local set containing $y$. If there were any edge from a heavy $g$ to an $a\ne y$ we could arrange also $a\ne h$ (reverse a heavy-heavy edge if needed). Every $s$-set containing $a$ and avoiding $y,h,g$ is nonlocal and is **additional** to the count in §1. There are at least
$$
            \binom{b-4}{s-1}=\binom{G+s-3}{s-1}\ge s
$$
of them. This contradicts the allowance $t$. Hence every heavy links just $y$, and every local $s$-set avoids $y$ because it must omit a heavy. Exactly $t$ sets off $y$ are nonlocal.

If $|H|<s$, there are at least $d$ sets of size $s$ off $y$ containing all of $H$, by first fixing $s-1$ labels there including $H$. All are nonlocal. This proves $|H|\ge s$ and $H$ itself is forbidden when equality holds.

Each heavy is in a local $s$-set off $y$, since $\binom{b-2}{s-1}>t$. It is isolated in that principal block of $A$, so unimodularity gives $|c_i|=1$ for each heavy $i$. For a unit $i\ne y$ choose $s-1$ heavy partners. There are at least $s$ choices, so one gives a local set. The same argument gives $|c_i|=1$.

For two different units $i,j$ off $y$, if $s\ge3$ choose $s-2$ heavy partners. Again $\binom{|H|}{s-2}\ge s$, so a local choice exists. It gives
$$
                           |c_i c_j-z_{ij}^2|=1,
$$
forcing $z_{ij}=0$ over the integers. For $s=2$ this applies to every local pair of these units. At most one pair off $y$ could be missing. If it is a unit pair, take the principal minor on **all** labels off $y$, whose absolute value is $m_y=1$ by the old linking theorem. All other entries off the diagonal and outside that pair vanish, giving the same equation. This proves the star since $c_i=z_{iy}$ for $i\ne y$.

Each $i\ne y$ occurs in a local $s$-set there. Its coordinate character on that set has just one nonzero selected rim evaluation, of absolute value one, and vanishes on the other selected tori. Thus [the relative Euler equality](atg_r832_equality_in_the_actual_local_branch_page_cap_budget_forces_a_precise_relative_euler_covector_identity_on_its_supported_character.md) gives $\mathcal L_i=0$. The identity $\sum_i m_i\mathcal L_i=b-2$ gives the last value.

## 3. Partial capping with one possible disk exception

Under §2, at least
$$
                        \binom{b-1}{s-1}-st>0
$$
sets $T$ of size $s-1$ off $y$ have the following property. Capping $T$ at the actual page rims produces the same oriented source $Q$ on $G+2$ remaining labels. **All $G+1$ remaining labels other than $y$ individually bound disks**, and their linking numbers still give the same signed unit star restricted to the remaining labels. No remaining pair is local.

Indeed each of the $t$ nonlocal sets off $y$ spoils only its $s$ subsets of size $s-1$. Positivity follows from $\binom{s+2}{3}>s(s-1)$. For every unspoiled $T$ and each $i$ off $Ty=T\cup\{y\}$ the set $Ti$ lies in some ball, possibly depending on $i$. In this classical ball comparison capping $T$ leaves a solid torus at $i$ by [the one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md). Filling there at the original meridian gives a homology sphere since the surgery matrix on $T$ is diagonal with unit entries up to sign. Hence it is a genus-at-most-one homology sphere, the known sphere, and the core at $i$ is an unknot. The operated ball is a ball and the unknot has a disk there, by moving the external capping ball off a disk or by innermost-circle surgery. The actual fixed fillings at $T$ therefore give the asserted manifold and individual disks for all those $i$.

For each such $i$ the original linking numbers with $T$ vanish. Tube a Seifert surface off $T$ as in the old linking theorem. It still computes the same linking numbers after the operation, including with $y$. The bundle extends by disks at $T$ and all remaining weights are unchanged. [The local cardinality bound](atg_r833_every_actual_proper_local_sublink_of_a_disk_bounding_rational_planar_chart_has_a_strict_source_genus_cardinality_bound.md) now excludes every pair, even without a disk for $y$.

There is also a contact cost for **each** $i$ off $Ty$. Cap this one additional rim $i$, and consider just its inverse section $J_i$ in that final manifold. Any ball containing it has at least **$2G+1$ inside intervals**. Indeed each of the $G$ remaining leaves $r$ had a disk immediately before the last operation. Its linking with $i$ there was zero. Apply [the individual contact test, §3](coprime-weights-over-every-inverse-meridian-target.md) just to this last operation with that leaf $r$. Only the disk for $r$ is needed for (2) there. It forces at least two intervals of $r$. The center is also contacted, since the linking of $J_i$ with that core has absolute value one by the single-column formula for $V$. This last step needs no disk at the center. In particular the same contacts are required in any original ball containing $Ti$, since it becomes a ball containing $J_i$ with the very same boundary.

The center could have changed its knot type. If its disk also survives for one of these $T$, this gives a disk-preserving reduction by $s-1$ page rims. No persistence of the central disk is assumed.

## 4. Small incidence check

The [standalone Python check](check_nonlocal_exchange.py) allows every set satisfying the heavy-component rule and omitting a heavy. It uses labeled units and all partitions of the heavy labels into component sizes, sorting equal-sized components by their nonempty unit neighborhoods. These data suffice because a component touched by a local set has to lie entirely in it. For $5\le b\le9$ with both types present and $1\le s\le b-4$, it checks the whole-set bound and the extension counts for all nonempty fixed subsets of size less than $s$. It also checks the heavy-neighbor and heavy-count conclusions near equality. There are 168,545 incidence lists and 68,049,365 tests with nonempty fixed subsets. This checks only the combinatorial step, without modeling any knots.
