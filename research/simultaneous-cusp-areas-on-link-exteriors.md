# Simultaneous cusp areas on link exteriors

Let $X$ have orientable complete finite-volume hyperbolic interior with $b\ge4$ torus ends. A cusp area below means the flat area of its boundary horotorus. A system of cusps is simultaneous if the open horoballs of all its lifts have disjoint interiors, allowing boundary tangencies. Put
$$
                C_5=\sqrt{9/2+\pi\sqrt3},\qquad
                C_4=\sqrt{C_5\sqrt3},\qquad M_0=2C_5.
$$

**Theorem.** There is a simultaneous system with every area at least $C_4$ if $b=4$, and at least $C_5$ if $b\ge5$. In either case every waist, meaning the shortest nontrivial translation length on the chosen horotorus, can simultaneously be taken at least $2^{1/8}$. The area estimates alone, with waist at least one, do not require the small-waist classification.

For $b=4$ the stronger $C_5$ bound holds if no two different boundary tori together generate integral first homology. For a marked link in an integral homology sphere this last condition can be tested by the three two-by-two linking blocks between complementary pairs. None should have determinant $\pm1$.

The [length tests for actual markings](strict-short-meridians-and-physical-contacts.md) use one system throughout. In particular a pure planar page on $b\ge5$ tori gives a set of short true meridians of total page degree at most $36(b-2)/C_5$, with $36/C_5<11.418$.

## 1. The subgroups at two lifts

Write $\Gamma=\pi_1 X$. Use **full** stabilizers of parabolic fixed points. The following argument uses [Scott's compact core theorem](https://doi.org/10.1112/jlms/s2-7.2.246) and elementary group homology. For the first assertion compare [Agol, Lemmas 3.1 and 3.3](https://msp.org/gt/2010/14-4/gt-v14-n4-p02-s.pdf#page=5). No classification of closed simply connected manifolds is used.

* If $P$ is such a stabilizer and $g\notin P$, then $P,g$ generate $P*\langle g\rangle$.
* If $P,Q$ are stabilizers at different centers, then they generate $P*Q$ whenever the generated subgroup has infinite index.

Here are the details. In each assertion let $H$ be the generated group and $W=\mathbb H^3/H$. This is non-elementary. In the first assertion the index is automatically infinite. Indeed a finite-index subgroup maps onto rational first homology by transfer, and $b_1(X)\ge b$ by half lives, half dies. The first group has at most three generators. This argument works in the second assertion as well for $b\ge5$.

For an infinite-index $H$ as above one has
$$
                         \chi(W)<0.
$$
We recall a justification in §2. Also $s$ distinct rank-two cusp ends give $s$ independent integral classes in $H_2(W)$ for every finite selection of them. Delete their deep open cusps. The connected remainder is noncompact by infinite volume, and its top relative homology is zero. Thus its boundary classes are independent. Each full parabolic stabilizer in $H$ under consideration gives a genuine rank-two cusp, by lifting a small cusp of $X$.

In the first assertion $b_1(W)\le3$ and $b_2(W)\ge1$, hence $b_1(W)=3$ and $b_2(W)=1$. In the second assertion $P,Q$ cannot be conjugate in $H$ since then $b_1(W)\le2$, contrary to $\chi(W)<0$ and $b_2(W)\ge1$. Thus $b_1(W)\le4$, $b_2(W)\ge2$, and equality holds in both. In both assertions the indicated cusp tori generate integral $H_2(W)$. Indeed the boundary subgroup from the deleted ends is primitive by the pair sequence, since the relative $H_2$ is torsion-free by duality with compactly supported degree-one cohomology. Equivalently, the same independence calculation works over every prime field. The second homology is free by the compact core.

Let $F$ be the indicated abstract free product and $N$ the kernel of $F\to H$. The map is an isomorphism on integral first homology, since the target has the full rank of the free abelian source. It is onto on integral second homology by the cusp calculation and asphericity. Hence $N/[F,N]=0$ by the five-term sequence of group homology. It follows inductively that $N$ lies in every term of the lower central series of $F$. But $F$ is residually nilpotent. For any one nonempty reduced word send each rank-two factor to an infinite cyclic group by a character nonzero on its finitely many syllables. The word stays reduced in a free group, and free groups are residually nilpotent. This proves both assertions.

For $b=4$ and distinct cusp labels the remaining finite-index possibility requires $H=\Gamma$. In fact if the index exceeded one, the finite cover would have a degree-one lift over each of those labels since $H$ contains the full stabilizers. There would then be at least six cusps and first Betti number at least six, impossible. Generating $\Gamma$ requires generating integral homology. In meridian coordinates use the two meridians and their longitude rows, giving precisely the claimed determinant test.

## 2. Negative Euler characteristic in the cover

For completeness, take a compact connected Scott core inducing an isomorphism on fundamental groups in $W$, which is irreducible. We can take the core irreducible with no sphere boundary. Fill boundary spheres by the balls on the outside, since no ball can contain the core with its nontrivial fundamental group. If an interior sphere needs its ball in $W$, adjoin that ball. The fundamental group isomorphism is preserved because the part of the core inside the sphere contributes a free factor killed in $W$, hence trivial. If the ball was missing in the core this removes at least one boundary component. This process terminates. The core is aspherical by the sphere theorem and its infinite fundamental group, so it gives the homology and Euler characteristic of $W$.

If every boundary component were a torus, each would be incompressible since an irreducible compact manifold with a compressible boundary torus is a solid torus, impossible for this group. Each of these tori cuts off a finite-volume cusp side in $W$. Here are details of this last fact to cover also the infinite-volume case.

The torus group lies in a maximal rank-two parabolic subgroup $P'$ of $H$, by discreteness and torsion-freeness in the orientable hyperbolic setting. Lift the torus homeomorphically to the cover $\mathbb H^3/P'\cong T^2\times\mathbb R$. The lifted torus separates the two ends. Indeed its projection to the base torus has nonzero degree by the finite-index lattice inclusion. A compact connected two-sided surface here separates since every closed curve can be moved homologically to an end, and nonzero degree places the two ends on different sides.

On its high cusp side there is no other lift of the torus. Any such lift would be confined to a compact slab, since the original torus misses a sufficiently deep embedded cusp. A component of the preimage is closed there, so would be compact. A second compact lift would require an element outside $P'$ conjugating a finite-index subgroup of the torus group into $P'$. This cannot occur because the parabolic fixed point determines its full stabilizer. Consequently the high side covers the adjacent complementary component in $W$ and has finite volume, being contained above some positive height in the lattice quotient. This covering has just one sheet. For points approaching the torus on that side all preimages on the high side lie in a fixed compact slab since a sufficiently deep cusp misses a whole collar. Any limiting preimage must be on the one homeomorphic boundary lift. This gives a single sheet there by local injectivity. The side thus has abelian fundamental group, so the nonabelian core lies on the other side.

If all boundary components were tori, these finitely many sides together with the compact core would give finite volume, contradicting the infinite index. Thus the boundary has negative Euler characteristic and the Euler characteristic of the core is half of it.

## 3. Comparing sizes of horoballs

For label $i$ let $a_i$ be the flat area at waist one and $M_i$ the area at its maximal **individual** cusp, ignoring other labels. We have
$$
                     a_i\ge\sqrt3/2,\qquad M_i\ge M_0 .
$$
The first bound is planar lattice reduction. For the second take a self tangency at the maximum and apply §1 and [the self-contact estimate](area-at-two-parabolic-subgroups.md). For the stronger waist assertion use also [Adams, Theorem 10](https://arxiv.org/pdf/1703.01324#page=9). All its exceptions have just one cusp, so the individual waist is greater than $2^{1/4}$ here.

For two different labels and any particular two centers, let $Z_{ij}$ be the product of the areas at external tangency. This depends on the chosen lifts. It is unchanged if one grows while the other shrinks to preserve tangency. For this pair of lifts, areas $A_i,A_j$ give disjoint interiors precisely when $A_i A_j\le Z_{ij}$, by the exponential scaling of length with signed distance.

In all cases
$$
                Z_{ij}\ge M_i a_j,\qquad Z_{ij}\ge M_j a_i .         \tag{1}
$$
Indeed put the first horoball at its individually maximal size and take the second tangent to it. Normalize the second to height one at infinity, so the first has diameter one. Every nonidentity translation in the second lattice takes the first ball to a distinct ball of the same individual packing. Disjointness forces translation length at least one, proving the first inequality. Exchange the roles for the second. Whenever the two stabilizers generate their free product, [the two-center estimate](area-at-two-parabolic-subgroups.md) gives also $Z_{ij}\ge C_5^2$.

## 4. Simultaneous choice

Use $C=C_5$ in the stronger cases and $C=C_4$ otherwise. In all cases $Z_{ij}\ge C^2$ by §3. Put $\sigma=2^{1/4}$ with Adams's estimate, or $\sigma=1$ without it. We have $M_i\ge\sigma^2a_i$ in either case, since a shortest translation at a self tangency is at least one by disjointness of the full-sized translates. Take
$$
             A_i=\max\{C,\sqrt{M_0 a_i},\sigma a_i\}.               \tag{2}
$$
This is at most $M_i$ and gives waist at least $\sqrt{\sigma}$. To check pairs, let $F_i=\max(C,\sqrt{M_0 a_i})$. The product $F_iF_j$ is at most the larger of their squares, hence at most $Z_{ij}$ by (1). Also $\sigma^2 a_i a_j\le Z_{ij}$. For a mixed product that still needs checking, say $F_i\,\sigma a_j$ with $F_i\ge\sigma a_i$, one has $F_i\le M_0/\sigma$. This follows immediately if $F_i=C$, and otherwise follows by squaring $\sqrt{M_0 a_i}\ge\sigma a_i$. Thus this product too is at most $M_0 a_j\le Z_{ij}$. All lifts are simultaneously disjoint in their interiors, as asserted.
