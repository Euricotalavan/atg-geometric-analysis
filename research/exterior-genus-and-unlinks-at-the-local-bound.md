# Exterior genus and unlinks at the local bound

Let $Q$ be a closed oriented integral homology sphere of Heegaard genus $G\ge2$. A link on $b$ labels has a bundle exterior with connected planar page and one rim per torus. The actual meridians have positive time degrees after orientation. Put $s=b-1-G$. Call a set of labels local when its sublink is contained in one ball. The knots need not individually bound disks.

## 1. Leave some ports open

For a connected compact manifold $N$ write $a(N)$ for Heegaard genus with all boundary components on one side. Use ordinary genus for a closed manifold. Let $S$ be a nonempty proper local set in a ball $D$. Close $D$ with an ordinary ball to form a known $S^3$, take the exterior of the selected link there, and fill a subset $T\subseteq S$ at the page rims. Call the resulting connected compact manifold $N_T$. All the tori at $S-T$ stay open. Then
$$
                            |T|+a(N_T)\le s.                           \tag{1}
$$
In particular for the selected classical link itself its exterior genus with all ports on one side is at most $s$, including when the link is nonsplit and knotted.

For the proof we record the splitting for a planar page with $r\ge2$ physical rims. We may fill all tori, or leave any nonempty proper set of them open and fill the rest, at arbitrary primitive slopes. In either case the genus with all remaining boundary on one side is at most $r-1$.

Use the [two-product construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). In the closed case give a nonempty proper set of filling tori to one product and the rest to the other. In the case with boundary give **all** open torus collars to the first product, and all filling solid tori to the second. For each open torus first trim off a full torus collar, so the product intervals are taken on the remaining bundle. Each product then has at least one free vertical annulus belonging to a torus or collar on the opposite side.

In either product join the assigned rims to a free rim by disjoint strips on the page. A thin neighborhood of each assigned rim together with its strip is an annulus meeting the free rim in an interval. Cutting these off leaves a connected planar surface. Each cut-off product is a collar on the assigned annulus and meets the remaining product along a disk. Absorb the collars. Thus the bank with $l$ assignments is the boundary connected sum of a handlebody of genus $r-1-l$ with the $l$ assigned solid tori or torus collars. Each adds one to the positive genus. In the collar case this is a compression body, as seen by joining the product collars and the handlebody along the disks and keeping the original boundary tori on the negative side.

Capping at $T$ leaves the planar bundle with $r=b-|T|$ rims and the indicated fillings or open ports. Its manifold is $Q\#N_T$. If $r=1$ then $T=S$ and the disk bundle filled on its one torus has genus at most one, impossible since $G\ge2$. For $r\ge2$ apply the splitting and additivity under interior connected sum for this boundary partition. For the latter, sum the splittings in one direction. In the other direction use [alignment of a prescribed sphere, Corollary 1.4](https://arxiv.org/pdf/2003.08523#page=3) and cut the splitting along the sphere. All original negative boundaries remain on the prescribed side, as in [the disk transfer argument, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md). This gives $G+a(N_T)\le b-|T|-1$, proving (1).

For $T=\varnothing$ the negative boundary alone requires $a(N_\varnothing)\ge |S|$. This recovers the [local cardinality bound](atg_r833_every_actual_proper_local_sublink_of_a_disk_bounding_rational_planar_chart_has_a_strict_source_genus_cardinality_bound.md). If $|S|=s$, all the inequalities in (1) are equalities since $a(N_T)\ge |S-T|$. The closed comparison at $T=S$ is a sphere by genus zero. With one port left, the comparison is a solid torus by genus one. This gives a direct proof of the sphere and one-port conclusions of the [local cap theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md) in this range.

## 2. A consequence for every inverse sublink

Now let $|S|=s$ and suppose $Q$ is simply connected. After the page caps on $S$ we have $Y\cong Q$ with a page on $G+1$ rims, inverse sections $J_i$ for $i\in S$, and the original retained fillings. For **any** nonempty $I\subseteq S$ put $k=|I|$ and
$$
                        \Gamma_I=\pi_1(Y-\operatorname{int}\nu J_I).
$$
The classical exterior of $J_I$ is $N_{S-I}$. Consequently
$$
       \operatorname{rank}\Gamma_I=k,\qquad H_1(\Gamma_I;\mathbb Z)=\mathbb Z^k .  \tag{2}
$$
Here rank means the minimum number of group generators. The summand $Q$ contributes no group. The classical exterior has a genus-$k$ splitting with all boundary on one side by (1), so the other handlebody supplies at most $k$ generators. The lower bound follows from the meridional homology of the exterior.

The following conditions are equivalent.

1. The $J_i$ for $i\in I$ bound pairwise disjoint embedded disks.
2. $\Gamma_I$ is free of rank $k$.
3. $\Gamma_I$ maps onto a free group of rank $k$.

The first implies the second by the unlink exterior and simple connectivity. Given the third, any generating $k$-tuple gives an epimorphism $F_k\to\Gamma_I\to F_k$, hence an isomorphism by Hopficity of finitely generated free groups. Thus the first arrow is injective too. For the remaining implication, no torus group can embed in a free group. By the loop theorem each boundary torus compresses in the exterior. The compression slope has zero meridian coefficient by meridian homology, so each component has a spanning disk missing all the others. One can make these disks disjoint by ordinary circle surgery, retaining previous disks when adding the next. This proves the first condition without any recognition of a homotopy sphere.

In particular one can take one inverse section from each of any collection of disjoint original ball blocks of $S$. Each block operates to a ball by additivity, and each individual inverse section is an unknot in it by the one-port conclusion. No simultaneous disk choice for several sections of the same block is automatic.

## 3. Detecting saturation in the original chart

There is an entrance test even before a ball has been found. Let $A$ be any set of $k$ original labels of a link in a simply connected closed oriented $Q$. Suppose there is an upper bound of $k$ on the number of generators of $\pi_1(Q-\operatorname{int}\nu K_A)$. If this group has a homomorphism to $F_k$ of rank $k$ **on abelianizations**, the actual $K_A$ form an unlink.

Indeed the image is a finitely generated free group by Nielsen–Schreier. Its rank is at least $k$ by the homological condition and at most $k$ by the given bound. Now repeat the last argument of §2. Each individual meridian generates the corresponding integral homology coordinate in this exterior as well. In particular at $k=s>0$ the criterion supplies a saturated local set. Disjoint disk balls can be joined along a tree.

The [marked braid test](marked-braid-calculations-for-the-free-word-test.md) gives a way to certify the generator bound by literal eliminations, and to test for the free image. Neither condition is asserted for an arbitrary subset. With the generator bound, both the negative and the positive answers for the unlink can be certified by finite calculations. For a negative answer this excludes an unlink, and by itself does not exclude a nonsplit local link.

## 4. Heavy words

Return to §2 and assume its equivalent conditions for $I$. Let $h$ be a retained label of degree $m_h>1$. Then the entire class in $\Gamma_I$ of its retained knot is trivial.

Indeed fill the drilled sections of $I$ along their preferred longitudes. The manifold is
$$
                     Q\#\big(\#^k(S^2\times S^1)\big).
$$
These longitudes already vanish in the exterior group. Puncturing the retained page at the $k$ sections gives the page on $G+1+k$ rims for this filling. Its genus bound is attained, so the [free summand theorem, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md) gives the assertion. The projection there is the full group since $Q$ is simply connected.

For $I=S$ the original and inverse exteriors are the same. Thus an original saturated unlink gives exactly the word statement in [the old linking theorem, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md). Taking fewer sections as in §2 also detects passages between different split blocks, even when a block itself is nonsplit.

The [one-heavy-strand theorem](free-words-from-braids-with-at-most-one-heavy-strand.md) detects the simultaneous vanishing of these words from smaller braids. It can be applied separately for different choices of $I$.
