# Zero clasp rectangles with one universal label

Use the [nonuniversal floor hypotheses](physical-clasps-at-the-nonuniversal-floor.md), including the specified disk-bounding minimum, and assume there is just one universal twist label $u$. The irreducible simply connected source $Q$ has genus $G\ge3$. There are $p=G+3$ other labels $P$ and $b=p+1$ in all. The page is planar with one rim per label. Count clasps in any actual clasp-only spanning disk system without triple points, using $n_{ij}$ for pair counts and $C$ for the full count.

**Theorem.** The one-axis bound improves to
$$
                   C\ \ge\ \left\lceil\frac{p(3p+1)}5\right\rceil+6.   \tag{1}
$$
For $G=3,4,5,6$ this gives $29,37,46,57$ respectively. We do not assert sharpness.

## 1. Two sets of labels

Let $A$ be the set of Hopf neighbors of $u$ and $B=P-A$, of sizes $a,x$. Use $Z$ for signed linking, $m_j$ for positive meridian degrees and $c_j=\sum_k m_k z_{jk}$. Denote the page matrix by $M=\operatorname{diag}(c)-\operatorname{diag}(m) Z$. A heavy label has $m_j>1$. We recall the following consequences of the [one-axis analysis, §§1 and 3](physical-clasps-at-the-nonuniversal-floor.md).

* We have $a\ge2$, $|c_u|\ne1$, and $|c_j|=1$ for $j\in B$. The axis is genuinely split from each such $j$ separately.
* A local pair $ij$ in $P$ must meet $A$. It extends to a saturated local set $\{u,i,j\}$ with unimodular principal matrix. It leaves a heavy label of $P$ outside the pair, and all heavy labels outside have zero linking with all three selected labels.
* Within each of $A,B$ every pair has at least two clasps. In $A$ this follows from large linking. In $B$ it follows from nonlocality since at most one clasp gives a ball. The odd graph is connected and $z_{ij}\equiv n_{ij}\pmod 2$.

In addition,
$$
            z_{hj}=0\qquad(j\in B,\ h\in P-\{j\}\text{ heavy}).        \tag{2}
$$
Indeed cap the page at $u$ and do zero surgery at $j$. Since the pair is split, this gives $Q\# L_u\#(S^2\times S^1)$, where $L_u$ is a genus-one manifold. The page now has $p$ rims. Its splitting genus $p-1$ is exactly the genus $G+2$ of the filling. Winding of $h$ in the last sphere-product factor is $z_{hj}$ up to sign. Thus (2) follows from [the short rectangle theorem, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md).

## 2. Restrictions using the actual disks

**Rectangles.** Suppose $i,i'\in A$, $j,j'\in B$ are distinct on each side, and all four cross counts vanish. Then
$$
                         n_{ii'}\ge3\quad\text{or}\quad n_{jj'}\ge3.   \tag{3}
$$
Suppose instead both counts are two. Each pair of disks has a solid torus neighborhood and these are disjoint. The components have zero winding in their respective tori by their actual disks. The principal determinant for $j,j'$ is
$$
                      c_jc_{j'}-m_jm_{j'}z_{jj'}^2\ne0 ,
$$
since $|c_j|=|c_{j'}|=1$ and the linking is even. Use the [null-winding genus pinch, §2](atg_r834_actual_null_winding_surgeries_inside_disjoint_solid_torus_banks_obey_a_full_genus_nonincrease_pinch_budget_even_with_finite_torsion.md) with the physical supports as in [the disk application](atg_r834_every_actual_solid_torus_supported_disk_bound_sublink_has_a_determinant_free_principal_rank_budget_in_the_planar_source.md). First cap $i,j,j'$. The disk of $i$ has a ball neighborhood disjoint from the $j,j'$ torus. The pinch restores $Q$ with the extra summand from $i$, whereas the [two-product splitting](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) on the remaining $G+1$ rims gives genus at most $G$. Hence $|c_i|=1$, and likewise $|c_{i'}|=1$. The other pair determinant is therefore nonzero too, again by parity. Capping all four gives genus at least $G$ by the two disjoint torus pinches, but at most $G-1$ from the $G$ remaining rims. This proves (3).

We need a variant. If $i\in A$ and distinct $j,j'\in B$ have
$$
          n_{ij}=n_{ij'}=n_{uj}=n_{uj'}=0,\quad\text{then}\quad n_{jj'}\ge3.    \tag{4}
$$
The local pair $i,j$ gives a unimodular selected matrix on $u,i,j$. Its $j$ diagonal splits off, so the $u,i$ block is unimodular. Capping that Hopf pair gives the same $Q$ by the genus-one gluing in its ball. The disks of $j,j'$ are untouched. If their count were two we could cap them as well by the same solid torus argument, with the same nonzero determinant. Their page slopes and disk longitudes are unchanged on the actual tubes. This would again give the contradiction with $G$ rims.

**The axis and one neighbor.** Assume $a\ge3$, $i\in A$, $j\in B$ and
$$
                            n_{ui}=1,\qquad n_{uj}=n_{ij}=0.
$$
Then for some heavy label $h\in P-\{i,j\}$,
$$
                                n_{uh}+n_{ih}\ge G+1.                  \tag{5}
$$
Indeed the disks at $u,i$ have a ball neighborhood disjoint from the disk of $j$. In the saturated capping of $u,i,j$ both operated balls remain balls by genus additivity. The first contains both inverse sections at $u,i$, and the contacts with $h$ there consist of $n_{uh}+n_{ih}$ intervals. If (5) fails, [the section ball theorem](repeated-heavy-contacts-in-every-section-ball.md) makes both sections individually meridians in the retained exterior.

Write $R=P-\{i,j\}$, $I=\{u,i\}$. By [the meridian basis change](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) and the split $j$ block,
$$
                          Z[R,I]= V M[I,I],
$$
where the columns of $V$ are the unit coordinate vectors of the two targets, up to signs. If the targets coincide, $u$ has at most one neighbor in $R$. If distinct, at the target of the first column the absolute linking with $u$ is $|c_u|$, necessarily zero since it is at most one and $|c_u|\ne1$. Again $u$ has at most one neighbor in $R$. Both contradict $a\ge3$.

## 3. Counting the missing zero pairs

Write $W=p(p-1)-C$. We want
$$
                W\le T(p)=\left\lfloor(2p^2-6p)/5\right\rfloor-6.     \tag{6}
$$
The baseline is two per pair in $P$ and zero at $u$. Only cross pairs can improve it. For some parts of the proof allow $q$ labels on the $A$ side and $x$ on the $B$ side to have all their cross counts zero as an initial allowance of $2qx$ in $W$. All other pairs in $P$ start at two unless explicitly stated. Subtract the actual cross counts from this allowance, and subtract all excesses on the two sides and at $u$.

Let $k=\min(q,x)$. By (3) one must subtract at least $\binom k2$ from the allowance, using one clasp for each of certain **distinct** pairs. Use a maximum matching of the zero cross pairs. If it has size $k$, each two matched pairs require a positive cross count or a same-side count at least three. These requirements use distinct pairs and only matched vertices.

If the matching has size $m<k$, the cost is at least
$$
                          \binom k2+|q-x|+1 .                         \tag{7}
$$
Indeed call the sides small and large, of sizes $k,l$. By König's theorem there is a vertex cover of the zero cross pairs with $i$ small and $j$ large vertices, $i+j=m$. Every matched pair has exactly one endpoint in the cover. Outside the cover all $(k-i)(l-j)$ cross pairs are positive. Each two matched pairs whose covered ends are on the same side require another payment by (3). These payments are distinct from one another and from those outside the cover. In total this gives
$$
      (k-i)(l-j)+\binom i2+\binom j2
        =\binom k2+\binom{k-m+1}2+(l-k)(k-i),
$$
as claimed. In both cases only **one** clasp per charged pair has been used.

After also counting one clasp to $u$ per label on the $q$ side, a useful upper bound on the remaining score at $n=q+x$ is
$$
       2qx-q-\binom k2\ \le\ 2k(n-k)-k-\binom k2
               \ \le\ F(n)=\left\lfloor(4n-1)^2/40\right\rfloor .     \tag{8}
$$
We use $F(p-2)-4\le T(p)$, by expanding the squares for $p\ge7$ and checking $p=6$.

## 4. Removing neighbors of heavy labels

We may assume $W>0$, so a pair of count less than two exists. There is then a heavy label in $P$ by §1. If such a heavy lies in $A$, all pairs improving the baseline contain it, since it links $u$. Otherwise let $H\subset B$ be the nonempty set of heavy labels of $P$. Their linking neighbors lie in $A$ by (2). Denote this nonempty set of neighbors by $Y$. A member of $Y$ can have a pair of count less than two only with the heavy to which it links. In particular this gives at most one point of score, paid for by the clasp to $u$. Such a pair is impossible if $|H|=1$ or if this member links two heavies.

**Only one possible center.** This includes the case of a heavy in $A$, and also $|Y|=1$, $a=2$ when $H\subset B$. In the second case the sole member of $Y$ has no pair of count less than two, by the preceding observations. Denote the possible center by $i\in A$. Give zero baseline to the pairs from $i$ to $B$. Pay one from $u$ to each member of $A$. After contracting these vertices together with $u$, at least $x$ odd edges are needed. They each cost one above the even baselines. This gives
$$
                           W\le 2x-a-x\le p-4.
$$
This suffices unless $p=6$ and $W=2$. Then $a=2$, $x=4$, all counts from $u$ to $B$ are zero, and the counts from $i$ to all heavy labels in $B$ are zero by (2) and equality in the count. There must be at least two heavy labels in $B$, since each of the four pairs at $i$ has count at most one and must omit a heavy, and any heavy in $A$ belongs to all four pairs. Two heavies in $B$ have even mutual count, necessarily two in equality. This contradicts (4).

In the remaining cases put $q=a-|Y|$. Use the allowance of §3 on $A-Y$ and $B$. We may suppose $q\ge1$, as the pairs at $Y$ pay for themselves.

**Just one heavy in $B$.** Write $H=\{h\}$. There is no pair of count less than two at $h$ or at $Y$. Omit them all in (8), counting the axis at $Y$ and one extra clasp at an odd edge from $h$ to $Y$. This yields
$$
                         W\le F(p-1-|Y|)-|Y|-1.
$$
It suffices if $|Y|\ge2$, since $F(p-3)-3\le F(p-2)-4$. Otherwise $Y=\{y\}$ and $q\ge2$. We need two more clasps beyond the estimate with $p-2$ labels. These follow if any $u,B$ count is positive, if any $u,A$ count exceeds one, or if any $i,h$ count with $i\in A-Y$ exceeds two, by parity. All are outside the payments in §3. Otherwise no zero pair $i,j$ with $i\in A-Y$, $j\in B-\{h\}$ is possible by (5), since $n_{uh}+n_{ih}=2$. Thus
$$
                 W\le q(x-1)-q-2\le\lfloor(p-3)^2/4\rfloor-2\le T(p).
$$

## 5. At least two heavy labels in $B$

Assume now $|H|\ge2$, and first suppose $a\ge3$. Let $D=\sum_{h\in H}n_{uh}$, an even number. For $i\in A-Y$ all $n_{ih}$ with $h\in H$ are even. If $n_{ui}=1$ then
$$
                            D+\sum_{h\in H}n_{ih}\ge4 .                \tag{9}
$$
Otherwise some $j\in H$ has $n_{uj}=n_{ij}=0$ and the left side is at most two, contradicting (5).

We record precisely what (9) pays **in addition** to the payments of §3 and the $a$ basic axis clasps. These extra counts are on axis edges or on even cross pairs only.

* If $D\ge4$, use these four clasps.
* If $D=2$, use these two and at least one per $i\in A-Y$. Indeed there are two more at $u,i$ or at least one value $n_{ih}\ge2$ of which at most one was used.
* If $D=0$, use at least two per $i$. Again there are two more at $u,i$ or the sum in (9) is at least four, at most half of which was used since the values are even.

Thus for $q\ge2$ at least four extra clasps are available. For $q=1$ there was no charge in §3. If $D=2$ we get two more from (9) or from $u,i$. When $D=0$, the only case still needing attention has $n_{ui}\ge3$ and all $n_{ih}=0$. Then two heavy labels in $B$ have at least four mutual clasps by (4) and parity. This gives the two additional clasps needed in this last case as well. Consequently if $|Y|\ge2$ the bound is $W\le F(p-2)-4$, as required.

It remains to take $Y=\{y\}$, $q=a-1\ge2$. Each heavy in $H$ has only the one linking neighbor $y$, so these edges are odd. All have at least three clasps, since $y$ links at least two heavies. Count one axis clasp at $y$ separately. We claim
$$
                   W\le 2qx-q-1-\binom k2-(x-k)-6,\qquad k=\min(q,x).  \tag{10}
$$

For a matching of maximum size less than $k$, use (7), the four extra clasps just proved and the two extra clasps on distinct edges from $y$ to $H$. All the matching counts were on $A-Y$ and $B$, so the edges at $y$ are separate.

Otherwise choose a matching of size $k$ matching as many heavy labels as possible. The $\binom k2$ payments are within the matched vertices. In the odd graph contract all vertices except the $x-k$ unmatched members of $B$ to a single vertex. At least $x-k$ odd edges are needed. They cost one each above the even baselines, and involve no matched pair of vertices. They use none of the four extra clasps above, which were on the axis or on even cross pairs. The axis has no odd edge to $B$.

Let $d$ count the matched heavy labels. If $d\ge2$, two of their edges to $y$ give the last two payments since these edges do not involve unmatched members of $B$. If $d\le1$, then $k=q$ and there is an unmatched heavy $h$. Every $i\in A-Y$ matched to a nonheavy has $n_{ih}\ge2$. Otherwise it could be rematched at $h$ to increase $d$. These counts are even, and **none** of them was charged within the matched vertices or used for odd connectivity.

If $d=0$, all $q$ such $i$ have this property for every heavy. Just these counts pay at least $4q\ge8$. If $d=1$, use the edge at $y$ to the matched heavy for one extra. The four-clasp estimate improves to at least five as follows. Choose one $i$ matched to a nonheavy. For $D\ge4$ use also $n_{ih}\ge2$. For $D=2$, this $i$ pays two instead of one. For $D=0$ it pays at least three instead of two, since $n_{ih}\ge2$ is entirely unused. Indeed either $n_{ui}\ge3$ as well, or the sum in (9) is at least four and only the term at the unique matched heavy could have been charged one. This proves (10) in all cases.

Put $n=p-1=q+x$. Since $q+(x-k)=n-k$, (10) gives
$$
 \begin{aligned}
 W &\le 2k(n-k)-\binom k2-(n-k)-7\\
   &\le \left\lfloor(4n+3)^2/40\right\rfloor-n-7=T(p).
 \end{aligned}
$$
The last identity follows by substitution since adding $1/40$ cannot change the floor of a multiple of $1/5$. This proves (6) and (1).

## 6. Independent numerical check

The [SciPy script](check_one_axis_bound.py) minimizes the counts directly in a relaxation of the case with a nonempty heavy set wholly in $B$. It does not use the matching proof. It includes (2)–(5), the heavy-neighbor restrictions, and all cuts for connectivity of the odd graph after contracting the axis with $A$. The reported minima for $p=6,7,8,9$ are $29,39,49,61$. Run from the repository root with

~~~sh
python3 research/check_one_axis_bound.py 6 7 8 9
~~~

These are numerical checks of a model. In particular the script does not test geometric realization and does not treat a heavy in $A$. The proof of (1) does not depend on numerical optimization.
