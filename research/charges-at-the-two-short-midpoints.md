# Weighted components at two short midpoints

Let $X$ be a marked link exterior in a closed oriented integral homology sphere of Heegaard genus at least two, with a pure planar pseudo-Anosov fibration on $b=n+2\ge4$ boundary tori. Fix a label $i$ and use the notation of [proportional deletion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/proportional-meridian-deletion-in-any-cone.md). Thus the original time is
$$
                      \phi=aE+dU,
$$
where $E=e_i$ is the actual meridian coordinate, $a>0$ its old weight, $d>1$ the gcd of all other weights, and $U$ the positive primitive outside vector with $U(\mu_i)=0$. Write $n_l=U(\mu_l)$ and $z_l=\operatorname{lk}(K_i,K_l)$ for $l\ne i$.

**Result.** Suppose $U$ itself is pure planar on $X$. This is the proportional deletion with one rim at the deleted label before the actual meridian cap. The following are necessary.

| Deleted weight | Position of $U$ relative to the original cone | Remaining possibilities |
|---|---|---|
| $a\ge3$ | $U$ belongs to the original cone | $a=3$, $d=4$, $b\ge16$ |
| $a=2$ | $U$ belongs to the original cone | $d=3,5,7$ |
| $a=2$ | $-U$ belongs to the original cone | $d=3,5$ |
| $a=2$ | neither orientation belongs | $d=3,5$ |

The first row states in particular that at weight at least three the other positions are impossible. The negative orientation requires a nonlocal fibered knot as in the cited result. At the [local equality](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/uniform-weights-at-the-divisibility-bound.md) $n=dG$, the only remaining row for $a\ge2$ is the last. No assertion of realizability of the listed parameters is made. The restriction $d>1$ matters throughout.

## 1. A pants component in a midpoint

The following observation concerns any two pure planar times $A,B$ on $X$ whose difference is twice an integral class $V$. The times need not be in the same cone.

**Claim.** Any pair of pants component of a coherent norm minimizer of $V$ has an end on a torus where the boundary divisibility of $V$ is one. In particular it cannot be repeated. As usual remove null components.

Let $u$ be its class, oriented so that the linear norm piece of $A$ has value one on $u$. Use [the norm-one theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md). The three ends are on distinct tori, and $V$ is a nonzero integral multiple of $u$ at each of them, with the multiplier allowed to depend on the torus. If the determinant with $A$ vanishes at such a torus, $V$ restricts to a nonzero multiple of the primitive $A$ there. Since $B=A-2V$ is primitive there as well, this multiple is one and the claim follows.

Otherwise the absolute determinant pattern with $A$ is $1,1,2$. It is the same with $B$, since $V$ is parallel to $u$ on the three tori. Let $\epsilon=\pm1$ be the value of the norm piece of $B$ on $u$. Then the two classes
$$
                            A-u,\qquad B-\epsilon u
$$
have the partitions of [§3 of the norm-one theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/55cca2984eaa58ed0db44e2e4ecacf2643b8ac47/research/norm-one-classes-on-pure-planar-bundles.md). Denote the two single ends by $j,l$ and the double end by $k$. Take in each partition the component at $j$, with respective classes $c_A,c_B$. It takes the whole indicated restriction at $j$, zero at $l$, half at $k$, and on a subset of the spare tori it takes the full restriction of the corresponding time. At the other spares it vanishes.

Set $w=c_A-c_B$ and $R=V-(1-\epsilon)u/2$. At $j,l,k$ the restrictions of $w$ are $2R,0,R$ respectively. At $k$ its determinant with $A$ is even by the doubled evaluation. Thus $w$ kills every rim of $A$ modulo two, since the spare restrictions reduce to zero or to $A$ there. The rims span the integral time kernel. The vanished restriction at $l$ makes $w=0\bmod2$, so the two spare subsets coincide.

Write $\langle\, ,\,\rangle_j$ for the oriented boundary determinant. Compare the vanishing sums of determinants of $w$ and of $2R$ with $c_A$. Outside $k$ the summands agree, giving
$$
            0=\langle R,c_A\rangle_k
              =\tfrac12\langle R,A-u\rangle_k .
$$
Since $R_k$ is parallel to $u_k$ and the latter has nonzero determinant with $A$, this forces $R_k=0$. Hence $\epsilon=-1$ and $V_k=u_k$. This proves the claim, including the sign required when the two norm faces differ. It extends the [common-cone comparison](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/no-pants-in-a-long-planar-shear.md).

A once-punctured torus component of nonzero class is excluded by the same norm-one theorem, or by its support on a single torus and the spanning property of the page rims. Disk and annulus components do not occur in a reduced minimizer here. Consequently the small-component hypothesis of the [weighted component theorem](distinct-tori-for-weighted-surface-components.md) holds for both half-sum and half-difference by orienting $B$ appropriately.

## 2. A common cone

Suppose $\epsilon U$ is in the open cone of $\phi$. For $a\ge3$ one of the two signs must work, and $d\equiv\epsilon\bmod a$ for that sign by [the separation lemma](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/integral-planes-of-pure-planar-times.md). For $a=2$ the congruence is automatic. In either case put
$$
       s=(d-\epsilon)/a,\qquad \lambda=E+sU,\qquad
                              \phi=\epsilon U+a\lambda .
$$
Here $s\ge1$. If $\epsilon=-1$ then $s\ge2$ by the single-knot genus calculation in [the proportional deletion proof, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/proportional-meridian-deletion-in-any-cone.md). For clarity that calculation works also for $a=2$ whenever the sign is given. The class $E$ would be fibered with $x(E)=sn$, and capping the outside meridians would give a one-boundary book of genus $g_0$ with
$$
                    2g_0=sn+1-\sum_{l\ne i}|z_l|\ge G .
$$
Since each $z_l$ is a unit modulo $d$, $s=1$ is impossible in that case.

The [long shear theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/cdc1c1c290198cc3dd5bb6fe108870cecce1feb5/research/no-pants-in-a-long-planar-shear.md) gives
$$
       a\,x(\lambda)\le2n-4,\qquad b+Z\le 2x(\lambda),              \tag{1}
$$
where $Z$ counts all boundary circles beyond the first on each torus of a coherent minimizer of $\lambda$. Every meridian value of $\lambda$ is positive. If $s>1$, the first bound of the weighted component theorem with $t=s$ gives $x(\lambda)\ge n-Z$. Hence
$$
                    3x(\lambda)\ge n+b=2n+2.                      \tag{2}
$$
This is impossible in (1) for $a\ge3$. Thus $s=1$ and $\epsilon=1$, and full support in the long shear theorem gives $a=3$, $b\ge16$, so $d=4$.

For $a=2$, (1) gives $x(\lambda)<n$. There are no pants components by the long shear theorem. If $s>1$ the stronger weighted component bound forces $s=2$ or $3$. Including $s=1$ for the positive sign gives the two indicated same-cone lists.

## 3. Different cones at weight two

When neither orientation is in the original cone we must have $a=2$ in the range considered. Put
$$
     t_-=(d-1)/2,\quad t_+=(d+1)/2,\qquad
                       V_{t_\pm}=(\phi\pm U)/2=E+t_\pm U .
$$
Here $d$ is odd since $(a,d)=1$. Both classes have positive actual meridian values on all tori. Both have norm strictly below $n$ because their two respective endpoints have no common maximizing norm functional. For each $t_\pm>1$ the weighted component theorem applies by §1. It gives $t_\pm\le3$. Thus $d=3$ or $5$.

At the local critical bound $L(E)=0$ by [the affine equality](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/finite-affine-genus-and-local-unlinks.md), where $L$ is the original norm piece. Hence $L(U)=n/d<n$, so neither orientation can belong to the original cone. The last assertion concerning that bound follows.

## 4. When a step of three remains

In every occurrence above of $V=E+3U$ with $x(V)<n$, a weighted minimizer contains a weight-two planar component with at least four circles, all but at most one on distinct tori of multiplicity three. In particular at least three different labels have $3\mid z_l$, since on $l\ne i$ the multiplicity is
$$
                  g_l=\gcd(3n_l,z_l+3U(\lambda_l)).
$$
Here $\lambda_l$ denotes preferred longitude. More precisely $n-x(V)\le\#\{l:g_l=3\}/2$.

When $n_l=1$ for every outside label, all the outside multiplicities are one or three. Thus **every** circle of the weight-two component is on a different multiplicity-three torus. Let $J$ be that set of at least four labels. The component has meridian values one on $J$ and zero elsewhere by coherence. Consequently, with $Z_{lj}$ now denoting pairwise linking numbers, one has the exact conditions
$$
 \begin{aligned}
        \sum_{j\in J}Z_{lj}&=0 &&(l\notin J),\\
        z_l&=-3\sum_{j\notin J,\ j\ne i}Z_{lj} &&(l\in J).
 \end{aligned}                                                     \tag{3}
$$
The first equation is the zero longitude value at a missed torus, including $i$. At $l\in J$ the component's longitude value must be one third of that of $V$, giving the second. This uses the actual linking data and an embedded planar component, so solving (3) alone is only a necessary test.

For example at the local critical bound with $a=2,d=5$ the outside weights of $U$ are all one. The [single exception linking rule](https://github.com/Euricotalavan/atg-geometric-analysis/blob/250be80d97e5f7b91fcb2bbe2679a0eb94a93d26/research/residues-of-linkings-and-simple-branch-covers.md) for the local unknot gives least absolute residues one once and two on $b-2$ labels. At least four of the linkings are divisible by three, each increasing its least absolute value by at least one. Any spanning disk of that unknot therefore has at least $1+2(b-2)+4$ physical contacts with the outside knots.
