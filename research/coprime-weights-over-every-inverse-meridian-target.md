# Coprime weights over every inverse meridian target

Take a closed oriented irreducible simply connected source $Q$ of Heegaard genus $G\ge3$. Work conditionally with a link of $b$ individually disk-bounding knots whose exterior fibers with connected planar page, one rim per torus. Orient the knots for positive meridian degrees $m_i$. Call $i$ a unit if $m_i=1$, heavy otherwise. A set of labels is local if the corresponding link lies in one ball. We use
$$
                     d=G+1,\qquad s=b-d>0 .
$$
Let $S$ be local of size $s$ and write $B$ for its complement. Cap $S$ at the page rims. In the notation of [the old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) the result $Y$ is homeomorphic to $Q$, the inverse cores $J_i$ are sections, and each has exterior $Q\#(S^1\times D^2)$ in $Y$. Write $K'_r$ for a retained core, $r\in B$. It is nonlocal in $Y$ by [the minimal splitting argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md). The new page has $d$ rims.

**Theorem.** Suppose that, upon forgetting the other inverse cores, each $J_i$ is individually isotopic in the retained exterior to a meridian of $K'_{t(i)}$. Then
$$
               \gcd\{m_i:i\in S,\ t(i)=r\}=1
                              \qquad\text{for every }r\in B.           \tag{1}
$$
Here the empty gcd is zero. The result includes surjectivity. The isotopies may use the other sections' positions. In particular (1) holds whenever all the retained labels are units, by [the unit-contact lemma, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md).

## 1. The quotient from the old filling

For a fixed $r\in B$ set $P_r=\pi_1(Y-\operatorname{int}\nu K'_r)$ and use base paths for the $J_i$. There is a surjection
$$
   \pi_1(Q-\operatorname{int}\nu K_r)\ \longrightarrow\
           P_r/\langle\!\langle J_i^{m_i}:i\in S\rangle\!\rangle .     \tag{2}
$$
Indeed drill the $J_i$ in the new exterior. In $P_r$ the old meridian slope at $i$ maps to a conjugate of $J_i^{\pm m_i}$. The absolute longitudinal coefficient in the new tube is the distance of the old meridian from the page slope, exactly $m_i$. Thus after imposing the indicated powers, the map from the drilled exterior factors through all the old fillings and remains onto. The left side is infinite cyclic since $Q$ is simply connected and $K_r$ bounds a disk.

Suppose the target gcd were zero or had a prime divisor $p$, choosing any prime for zero. In the knot group at $r$, a section sent to a different target dies. One sent to $r$ represents a conjugate of a meridian $\mu'_r$ up to sign. Hence (2) maps onto
$$
                          P_r/\langle\!\langle(\mu'_r)^p\rangle\!\rangle .
$$
This is cyclic and has abelianization $\mathbb Z/p$, so is finite. The [finite powered link orbifold theorem](poincare-r03-every-genuine-finite-powered-link-orbifold-over-an-integral-homology-sphere-is-local-over-a-simply-connected-source.md) applied to this one actual knot in the homology sphere $Y$ makes $K'_r$ local, a contradiction. This uses the orbifold statement for a nonempty singular knot. No closed simply connected manifold is recognized from its group here.

More generally, for this one $r$ it suffices that every $J_i$ represent a conjugate of $(\mu'_r)^{w_i}$ in $P_r$. Then $\gcd_i(m_i w_i)=1$ by exactly the same argument. This is a restriction on actual elements of the knot group.

## 2. Arithmetic and rank consequences

Suppose every retained label is a unit. For each prime $p$, at least $d$ different indices in $S$ have $p\nmid m_i$, one at each target. In the full label list **at least $2d$ weights are prime to $p$**. Also if $u$ is the number of selected units, then
$$
                              s+u\ge 2d .                               \tag{3}
$$
Indeed every singleton target fiber consists of a unit, and all the other fibers have size at least two. At $s=d$ this forces every weight in the original presentation to be one. At $s=d+1$ the only possible nonunit selected weights belong to the unique fiber of size two and the weights there are coprime.

The assignment can be computed from old linking numbers. Write $Z$ for their symmetric matrix, with zero diagonal, and
$$
           c_i=\sum_j m_j z_{ij},\quad
           A=\operatorname{diag}(c)-\operatorname{diag}(m)Z,\quad
           V=Z[B,S]A[S,S]^{-1}.
$$
The selected principal block is unimodular by the old linking theorem. The columns of $V$ are the signed linking vectors of the sections with the retained cores for meridian choices as in that theorem. In the assignment situation they are signed coordinate vectors. In fact they have positive sign, since the columns of $A$ sum to zero and therefore $m_B^t V$ is the all-ones row. This also forces every target to be a unit. Both $Z[B,S]$ and $V\operatorname{diag}(m_S)$ map the integral coordinate lattice onto $\mathbb Z^B$, the latter by (1).

## 3. Contacts with individual retained knots

There is a geometric consequence even without a meridian assignment. For $r\in B$ compute the nonnegative integer
$$
              D_r=\gcd_{i\in S}(m_i z_{ri})
                  =\gcd_{i\in S}(m_i V_{ri}).                           \tag{4}
$$
For equality put $C=A[S,S]$, $M=\operatorname{diag}(m_S)$. Then $CM=MC^t$ so $VM=Z[B,S]M(C^t)^{-1}$, an integral unimodular column operation.

If $D_r\ne1$, **some individual $J_i$ has at least two inside intervals of $K'_r$ in every ball containing $J_i$**, with transverse sphere. There is no requirement that any other $J_j$ lie in this ball. Indeed §1 shows that for some $i$ the loop $J_i$ cannot be conjugate to a meridian power in $P_r$, since the powers would have exponents $V_{ri}$ up to sign. A ball disjoint from $K'_r$ would kill the loop. In a ball with one inside interval of $K'_r$, that interval has a bridge disk by [the meridional sphere theorem, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/53a7e55659cdfba5c9f898f6ff3c92473fffa9ec/research/meridional-spheres-for-links-in-two-heegaard-spines.md), applied to the single spine circle. Here the two-product splitting of $Y$ is minimal, hence strongly irreducible by Casson–Gordon and simple connectivity. The interval exterior in the ball is a solid torus whose fundamental group is generated by a meridian. This also is impossible.

In particular **any one ball containing all inverse cores** has at least
$$
                           d+\#\{r\in B:D_r\ne1\}
$$
inside intervals of retained cores. Indeed every remaining $r$ has a nonzero linking number with some $J_i$, so must be contacted as well. A whole retained core never lies in a ball. All heavy $r$ have $D_r=0$ by the old linking theorem. If the selected weights have a common prime divisor, every retained label must occur at least twice.

The same counts hold for the old retained knots in **any original ball containing the selected link**. Operate in that particular ball. Its closed comparison contributes a connected summand to $Y$. Since $g(Y)=g(Q)$, this summand has genus zero by additivity and the operated ball is a ball. Its boundary contacts are unchanged. Every contacted retained knot has points outside it by nonlocality in $Y$, so the numbers of inside intervals agree.

## 4. Inactive retained knots

Assume all $V_{ri}$ vanish for this $r$, as happens whenever $r$ is heavy. Then $J_i$ belongs to the commutator subgroup $P_r'$ for every $i$ by the linking calculation above. For heavy $r$ the vanishing follows from [the active-unit theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/a-long-product-around-one-arc-forces-every-active-weight-to-be-one.md). Thus (2) gives
$$
                    P_r'=\langle\!\langle J_i^{m_i}:i\in S
                                      \rangle\!\rangle_{P_r}.          \tag{5}
$$
Indeed the quotient is cyclic and the normal closure is contained in the commutator subgroup.

Here is a test when a prime $p$ divides every selected weight. The Alexander module of $K'_r$ with $\mathbb F_p$ coefficients is zero. To see this, abelianize $P_r'$ over $\mathbb F_p$. Every conjugate of every generator in (5) is a $p$-th power of an element of $P_r'$ and vanishes in this abelianization. Moreover **every** cyclic branched cover of $Y$ along $K'_r$ has zero first homology over $\mathbb F_p$. In the subgroup corresponding to the unbranched exterior cover of degree $n$, the commutator subgroup $P_r'$ of the base together with $(\mu'_r)^n$ generates. In the branched completion the latter generator dies. These assertions concern homology, and do not imply a trivial knot group or a disk.

See [the exchange count](nonlocal-extensions-by-exchanging-one-unit-label.md) for an application to saturated local sets of arbitrary size.
