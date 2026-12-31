# Nonlocal extension bounds without a weight restriction

Use the [isolation theorem](isolation-of-a-saturated-local-set-with-unit-complement.md) and its hypotheses. Thus $Q$ is irreducible and simply connected of genus $G\ge3$, the page is planar with one rim per torus, all meridian weights $m_i$ are positive after orientation, and
$$
                           d=G+1,\qquad s=b-d>0 .
$$
No individual disk hypothesis on the original cores is needed. A local set is one whose sublink lies in a ball. A unit has weight one, a heavy label greater weight.

**Theorem.** Fix any $s-r$ labels, $1\le r\le s$. The number $N_R$ of nonlocal $s$-sets extending this fixed set $R$ satisfies
$$
                            N_R\ge\binom{d+r-1}{r-1}.                    \tag{1}
$$
If all labels outside $R$ are units, the number of **local** extensions is at most
$$
                            \frac{\binom{d+r}{d}}{1+\max(d,r)}.         \tag{2}
$$
This removes the remaining weight hypothesis of [the exchange count](https://github.com/Euricotalavan/atg-geometric-analysis/blob/71fb45381a0b04a2597b36097a92a84fc4bbe0dd/research/nonlocal-extensions-by-exchanging-one-unit-label.md). Its near-equality conclusions on the original linking numbers and the partial capping also hold without that hypothesis or the original disks.

## 1. Private subsets of complements

Use the $d$-sets $B$ outside $R$, calling $B$ good if its complement in the full label set is local, bad otherwise. A subset $I$ of $d-1$ labels in a good $B$ is private to $B$ if it lies in no other good set. Every good $B$ has a private subset **obtained by deleting a unit**.

Indeed if $B$ consists entirely of units, each of its $d$ deletions is private by isolation. Otherwise use the graph of nonzero original linking numbers. By [the old linking theorem, §§1 and 3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md), this graph is connected and every heavy label in $B$ has all its neighbors in $B$. Also $B$ contains a unit by the same theorem. Take a path from a heavy label in $B$ to a unit and stop at its first unit. This unit $y$ belongs to $B$ and has a heavy neighbor in $B$. Every good set containing $B-\{y\}$ must restore $y$, proving the assertion.

Choose one such deletion for each good set. Each chosen $I$ has $r$ bad extensions outside $R$. Count the incidences $(I,D)$ with $D$ bad and $I\subset D$ of size $d-1$. The chosen subsets use disjoint incidences by privacy. Writing $L_R$ for the good count gives
$$
                         dN_R\ge r L_R,\qquad
                         N_R+L_R=\binom{d+r}{d}.
$$
This proves (1). In particular **every** set of size $s-1$ admits a nonlocal extension.

If only units remain outside $R$, we can count all $d$ deletions per good set. This gives $N_R\ge rL_R$. Also each $(d+1)$-set outside $R$ contains at most one good set, again by isolation. Hence $rL_R\le\binom{d+r}{d+1}$. Together these prove (2).

## 2. A good set made entirely of units costs extra incidences

Now let $R=\varnothing$, $s\ge2$, and suppose
$$
               N=N_{\varnothing}=\binom{b-1}{s-1}+t,\qquad
               0\le t<\min(s,d).
$$
We claim that no good $B$ consists entirely of units.

Use only the one chosen deletion per good set from §1. The exact number of **unused** incidences is
$$
                        dN-sL_{\varnothing}=bt .                        \tag{3}
$$
Suppose there are $q\ge1$ good sets made entirely of units. Each already contributes $s(d-1)$ unused incidences from its other private deletions. Thus $qs(d-1)\le bt$. For $s<d$, one has $2s(d-1)>(s+d)(s-1)$, and for $s>d$ one has $2s(d-1)>(s+d)(d-1)$. So $q=1$ except possibly when $s=d$, $q=2$, $t=d-1$, with every unused incidence accounted for.

Fix one of these good sets $B_0$ and let $S_0$ be its complement. For $x\in S_0$ and distinct $u,v\in B_0$, consider
$$
                          I=(B_0-\{u,v\})\cup\{x\}.                    \tag{4}
$$
Both $Iu$ and $Iv$ are bad by isolation, where adjoining a label is denoted by juxtaposition. If $x$ is a unit, this $I$ could be a chosen deletion only from another good set made entirely of units, since the deleted label has to be a unit.

In the exceptional case $q=2$ take $x$ from the second good unit set outside $B_0$. There are $\binom d2>d$ different subsets (4), and at most $d$ lie in the second set. One lies in neither and gives two additional unused incidences, a contradiction. Hence $q=1$.

For each unit $x\in S_0$, all $\binom d2$ subsets (4) now give two additional unused incidences each. If $S_0$ has no units, this same count applies to **every** $x\in S_0$, since the only possible unit completions $u,v$ are both bad. Different choices of $x$ and the unordered pair give different subsets. Even one such $x$ brings the unused count to at least
$$
                         s(d-1)+d(d-1)=b(d-1).
$$
There cannot be two. It follows that $S_0$ has exactly one unit $y$, $s\ge d$, $t=d-1$, and the count in (3) is exhausted.

## 3. The last case modulo two

For every heavy $x\in S_0$, each subset (4) must now be a chosen deletion, since the two incidences with $Iu,Iv$ cannot be unused. Its only possible good completion by a unit is $Iy$. Every neighbor of $x$ must belong to $Iy$ for every pair $u,v$. Thus each heavy links only $y$ in the original graph. The heavy set $H=S_0-\{y\}$ has size $s-1$.

Among $s$-sets containing $y$, only $S_0$ can be local, since omitting any heavy while selecting $y$ is impossible for a local set. Hence exactly $d$ nonlocal sets avoid $y$. These are already accounted for by the $d$ neighbors $Hi$ of $S_0$ with $i\in B_0$. In particular every pair and every triple from $B_0$ can be completed to a local $s$-set with heavy partners. Here $s\ge d\ge4$.

Use the original matrix
$$
           A=\operatorname{diag}(c)-\operatorname{diag}(m)Z,\qquad
           c_i=\sum_j m_j z_{ij}
$$
from the old linking theorem. The selected principal matrices are unimodular, and the heavy partners are isolated in them. Consequently every two- and three-label principal minor on $B_0$ is odd. Reduce modulo two. For $i\ne j$ in $B_0$ the two-label condition gives
$$
                           z_{ij}=1+c_ic_j .
$$
On any triple the matrix is therefore $I+\mathbf1\mathbf1^t+cc^t$, with $c$ now restricted to that triple. Writing $e$ for the sum of the three entries of $c$ modulo two, the matrix determinant lemma gives determinant $0\cdot(1+e)-e^2=e$ in the prime field. Every triple sum is one. Since $d\ge4$, comparison of triples makes all $c_i$ equal to one modulo two. Thus no internal edge of $B_0$ has odd linking.

The graph of odd linking is connected by the old linking theorem, and $B_0$ has no links to $H$. So every row of $Z[B_0,S_0]$ has just one nonzero entry, at $y$, and that entry is odd. This matrix has rank one and no zero row. Its product on the right with $A[S_0,S_0]^{-1}$ has the same two properties. But the columns of that product are the linking vectors of the inverse sections with the retained knots. They are signed coordinate vectors by the meridian assignment of [§1 of the isolation proof](isolation-of-a-saturated-local-set-with-unit-complement.md). A rank-one matrix of such vectors has only one nonzero row. This contradiction proves the claim of §2.

## 4. Geometric consequence near equality

We have proved that every local $s$-set omits a heavy under the numerical assumption of §2. Apply [the exchange and star arguments, §§1–3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/71fb45381a0b04a2597b36097a92a84fc4bbe0dd/research/nonlocal-extensions-by-exchanging-one-unit-label.md). There is a unit $y$ such that all nonzero original linking numbers are exactly $|z_{iy}|=1$ for $i\ne y$. There are at least $s$ heavy labels, at least $s+1$ when $t=0$. All $s$-sets containing $y$ are nonlocal.

At least $\binom{b-1}{s-1}-st>0$ sets of $s-1$ labels off $y$ can be capped at the actual page rims to give the same $Q$ on $G+2$ rims, with individual disks for **every remaining label except possibly $y$**. After also capping any one of these remaining leaves, each ball containing its inverse section has at least $2G+1$ inside intervals of the final retained link.

For clarity about the disk hypothesis in the cited arguments, the exchange and star calculations there use only heavy-neighbor closure, connectivity, the selected determinants, the full cofactors and the relative Euler equality. For each partial cap under discussion, adjoining any one remaining leaf gives an actual local $s$-set. In its classical comparison the one-port theorem supplies a solid torus at that leaf after the partial cap. The remaining old filling gives a homology sphere since the partial determinant is a unit, hence a known sphere with an unknot at that leaf. This produces the required individual disks **after** the partial cap. The contact argument uses only these disks for the remaining leaves. No disk at the center is claimed.
