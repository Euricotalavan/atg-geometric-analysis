# Old linking numbers at a saturated local capping

Let $Q$ be a closed oriented integral homology sphere of Heegaard genus $G\ge2$. The exterior of a link $K_1,\dots,K_b$ in $Q$ fibers with connected planar page and one boundary circle per torus. Orient the components so the actual meridians $\mu_i$ have positive time degrees $m_i$. Write $z_{ij}$ for their signed linking numbers, put $z_{ii}=0$, and use the preferred longitudes $\lambda_i$. Put
$$
   Z=(z_{ij}),\qquad c_i=\sum_j m_j z_{ij},\qquad
   A=\operatorname{diag}(c_i)-\operatorname{diag}(m_i)Z.
$$
The slope $s_i=c_i\mu_i-m_i\lambda_i$ of the page rim is primitive. Its row in meridian homology is row $i$ of $A$.

Suppose $S$ is a set of $s=b-G-1>0$ labels whose sublink lies in a ball. Call this a saturated local set and write $B$ for its complement. Fill at $s_i$ for all $i\in S$ and retain the original meridian fillings at $B$. Write $Y$ for the result, $J_i$ for the inverse cores and $K'_h$ for the retained cores.

**Theorem.** For each retained label $h$ of weight $m_h>1$,
$$
                          z_{hi}=0\qquad(i\in S).                       \tag{1}
$$
All its linking numbers with the other retained labels and its preferred longitude are unchanged by the capping. Every inverse core links at least one weight-one retained component nontrivially.

If the selected sublink is an unlink, there is a stronger conclusion. Project the fundamental group of the exterior of that unlink onto the free group on its meridians by killing the outside $Q$ factor. Every $K_h$ as in (1) represents the trivial word in this free group.

Individual disk bounds on the old components are unnecessary for these conclusions. Vanishing of the word alone does not supply a disk disjoint from the selected components.

## 1. Change of meridian basis

The [one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md) gives $Y=Q\# L$ with $L$ a rational homology sphere, and the exterior of each individual $J_i$ in $L$ is a solid torus. The capped page $F$ has $G+1$ rims. The [two-product splitting, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md) gives $g(Y)\le G$, so by additivity $L=S^3$. Thus the principal matrix $A_S=A[S,S]$ is unimodular, since its rows present the relations for $H_1(L)$.

Drilling *all* the $J_i$ in $Y$ recovers the exterior of the selected sublink in $Q$. In the old basis of its first homology the class of $K_h$ is the row $Z[h,S]$. Orient the $J_i$ so their positive meridians are $s_i$. The rows of $A_S$ are exactly the new meridian basis. In particular
$$
    \big(\operatorname{lk}_Y(K'_h,J_i)\big)_{i\in S}
                              = Z[h,S] A_S^{-1}.                       \tag{2}
$$
For each column separately, forget the other inverse cores. The remaining $J_i$ is a section of the capped bundle and its exterior in $Y$ is $Q\#(S^1\times D^2)$. Filling at the disk slope there gives $Q\#(S^2\times S^1)$. The page punctured at this one section has $1-\chi=G+1$. The image of $K'_h$ under projection to the sphere-product factor is its linking number with $J_i$, up to sign. By [the short rectangle theorem, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md), this number can be nonzero only if $m_h=1$. This proves (1) by (2). The argument with the free projection allows reducible $Q$ as well.

An old Seifert surface for $K_h$ can now be tubed off all the selected cores. For each selected core take adjacent opposite signs of intersection, and join the two holes by a thin tube along the intervening subarc. Repeat in smaller tubes until all intersections are removed. The resulting surface misses small neighborhoods of the selected cores. It serves before and after filling, proving both assertions about preferred marks and linking with the other retained cores.

Finally the time character on the retained exterior takes value $\pm1$ on $J_i$, since this is a section. Expanding in the retained meridians gives
$$
           \left|\sum_{h\in B}m_h\operatorname{lk}_Y(J_i,K'_h)\right|=1 .
$$
By (2) and (1) only the unit weights contribute.

## 2. Unlink words

If the selected link is an unlink, every $|c_i|=1$ by unimodularity. The surgeries occur in disjoint balls, one unknot with numerator of absolute value one in each. Each ball becomes a ball with an unknotted inverse core, by solid-torus gluing in the capped classical ball. Thus the whole inverse link is an unlink.

Now fill the $J_i$ at their preferred longitudes. This gives $Q\#(\#^s(S^2\times S^1))$. The page punctured at all the $J_i$ has $1-\chi=G+s$. The preferred longitudes are already trivial in the fundamental group of the drilled exterior. Hence the projection to the free factor here agrees, up to choice of basis and base paths, with the free projection on the old exterior. Indeed the common outside piece is unchanged and the $s_i$ give the old meridians up to inversion in the free group. Apply the same short rectangle theorem with free rank $s$. This kills the entire projected word of every retained core of weight greater than one.

## 3. Two useful tests on the original labels

Consider the graph on the labels of weight greater than one, with edges for nonzero linking. Each of its connected components lies entirely inside $S$ or entirely outside $S$. Moreover if a member of $S$ has nonzero linking with a label of weight greater than one, that label and its whole component must lie in $S$.

On **all** the labels the graph of odd linking numbers is connected. Indeed the page rims generate the kernel of time on integral first homology, by the homology sequence of the bundle and planarity. Thus $A$ has rank $b-1$ over every prime field and its columns sum to zero. Disconnection modulo two would give a block matrix with at least two independent left null vectors. The same reasoning works over every prime field.

For later use, the signed maximal minors deleting row $i$ and column $j$ are $m_j$ up to a common sign. The left kernel is generated by the all-ones row and the right kernel by the primitive weight column. The adjugate therefore has the indicated form up to a common multiplier. The row lattice is the full kernel of time and hence primitive, so the multiplier has absolute value one.
