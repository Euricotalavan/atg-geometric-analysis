# Short degeneracy contacts on actual disks

Use the [peripheral word theorem](peripheral-words-and-rotating-prongs.md). Thus $D_i=k_i\delta_i$ denotes the entire stable boundary track of a pseudo-Anosov suspension on the link exterior in an integral homology sphere. The sets $B_0,B_1$ are defined by total intersection zero and one, respectively, with the **actual** meridians. Put $B=B_0\cup B_1$.

## 1. A weighted lower bound

For any component $K_i$ take an embedded spanning disk, transverse to the other components. Let $z_i$ and $o_i$ count its interior intersections with the **other** components of $B_0$ and $B_1$, respectively. No sign is used. Then
$$
           2 z_i+o_i\ \ge\
                   2+\mathbf 1_{\{\Delta(\lambda_i,\delta_i)>0\}}.      \tag{1}
$$
Thus a disk avoiding the other zero-intersection components has at least two hits on the one-intersection components. With exactly two hits the degeneration direction at $i$ must be the preferred longitude. This includes disks for components of $B$ themselves. Hits on components outside $B$ cost nothing in the estimate.

In fact the proof works with any peripheral word in place of the longitude. In the exterior of $K_{B\cup\{i\}}$ write that nonzero peripheral class as a product of conjugates of signed meridians of $B-\{i\}$. Assign the same costs to the factors. Take
$$
                          R=B_0\cup\{i\},\qquad J=B_1-\{i\},
$$
and impose squares on $J$. The word is still valid. Its value has infinite order by the peripheral embedding. Cost zero or one is impossible. A cost of two allows only the following alternatives.

* A single factor from $B_0-\{i\}$ makes the class conjugate into another peripheral group.
* Two factors from $B_1-\{i\}$ make it a product of two involutions.

Both alternatives are impossible off the degeneracy direction, by the theorem. The punctured spanning disk supplies exactly the required word for $\lambda_i$, proving (1). The factors need not have standard basings. For a disk with precisely one other short hit, the actual punctured disk in the smaller exterior is an annulus. The first alternative is excluded off the degeneracy direction by the distinct-torus conjugacy assertion alone. The second alternative applies even without an embedded annulus.

## 2. Implications for a planar page

Now take a connected planar page with $b\ge4$ labeled rims and one rim per torus. Orient so the meridian weights are $m_i>0$. With the usual notation $\rho_i=c_i\mu_i-m_i\lambda_i$ for the page slope, let $p_i=\Delta(\rho_i,D_i)$ be the number of stable prongs at that puncture.

If the left side of (1) is two, then
$$
                     d_i>0,\qquad p_i=d_i |c_i|.                        \tag{2}
$$
Indeed the primitive direction is $\pm\lambda_i$. In particular the following labels always require cost at least three whenever they have a disk.

* Every label of $B_0$.
* Every label with $c_i=0$.
* Every label with $p_i=1$ outside $B_1$.

A one-prong label of cost two has $d_i=1$ and $|c_i|=1$. Capping its single rim therefore gives the **same oriented source** with one fewer rim. The disk gives an ordinary unknot in a ball and the slope has unit numerator in that ball. The classical surgery gives the known sphere by solid torus gluing. The disk capping of the page does not require that the new monodromy remain pseudo-Anosov.

More precisely consider the minimum of $(b+n,b)$ in lexicographic order for pure planar charts of that source, where $n$ counts cores without an embedded disk and the smaller chart with inherited nonzero weights is admitted. In this minimum every one-prong label of cost two necessarily has **at least two other disk-bounding labels losing their disks** under its actual page cap. Otherwise $b$ decreases by one with $n$ increasing by at most one. In particular on every spanning disk used for this operation at least two other good labels have at least two hits each. A disk-bounding spectator with at most one hit remains disk-bounding by the [one-hit surgery argument](poincare-r03-seat2-R831_an_actual_one_hit_cap_core_in_the_enlarged_primitive_rational_planar_class_admits_every_integer_same_source_meridian_euclidean_twist_and_a_weight_energy_descent.md), applied to that pair alone. This conclusion requires no simultaneous spectator disks.

Let $b_1$ here denote just the number of one-prong labels. On filling the punctures of the marked sphere the prong formula gives
$$
             b_1=4+\sum_{p_i\ge3}(p_i-2)+\sum_l(q_l-2),
$$
where the $q_l\ge3$ are unmarked interior singularity prong counts. In particular there are at least four tests at one-prong labels. This does not imply that those labels have disks.

## 3. A forced nonlocal sublink

Assume $Q$ is simply connected of positive Heegaard genus. Then $B$ is nonlocal. Indeed if it were local, change all its meridians to have total intersection at least two. The result still has $Q$ as a connected summand. On the other hand it has a closed pseudo-Anosov flow, hence is irreducible and has infinite fundamental group by [the orbit plane theorem](https://arxiv.org/pdf/2306.10357#page=8). The summand $Q$ cannot be the ordinary sphere by genus, and if the complementary summand is the ordinary sphere the group is trivial. This also excludes the empty $B$.

The same argument applies in a manifold having this $Q$ as a summand, without requiring that the other summand have finite group. In a disk-bounding chart in the [locality minimum of R830](poincare-r03-seat2-R832_a_true_locality_minimum_in_the_primitive_rational_planar_class_has_at_least_five_nonuniversal_twist_cores_and_all_universal_cores_adjoin_to_every_actual_local_sublink.md), let $U$ be the universal twist labels. Then already
$$
                             B-U\ \text{is nonlocal}.
$$
Otherwise adjoining all universal labels to it preserves locality. In particular there are at least two nonuniversal short labels, and the actual induced clasp multigraph on these labels in any clasp-only disk system has a cycle. Indeed the disks of a forest can be thickened to disjoint balls, using one gluing along a disk for each connecting clasp. In the [further minimum of R830](poincare-r03-seat2-R832_a_true_split_minimum_with_maximal_large_linking_pairs_has_only_singleton_and_hopf_pair_universal_blocks_and_an_exact_passive_page_cap_genus_budget.md), no universal label has $|c_i|=1$. Hence all one-prong labels in $U$ have cost at least three by §2.

One can also read the nonlocality in the original short sublink exterior. Fill the other cusps with their actual meridians. The induced flow on the complement of $B$ is pseudo-Anosov, by the same local blowdowns. Peripheral injectivity follows from the word theorem with $J$ empty. For irreducibility complete the remaining tori at high intersection. In the closed filling the universal cover is a line bundle over the orbit plane. A lifted locally flat sphere bounds a ball there, disjoint from the proper orbit lines covering the drilled link since its boundary misses them. Distinct translates of the ball have disjoint boundaries and cannot be strictly nested by proper discontinuity. A lift of the sphere has trivial stabilizer, so the ball projects embedded. This proves irreducibility.

For an annulus joining **different** boundary tori the two slopes must be degeneracy directions by the same distinct-torus assertion. **Hold on general returning annuli.** We do not invoke [Boyer, Gordon and Hu, Lemma 3.1(2)](https://arxiv.org/pdf/2306.10357#page=14). Its proof on page 14 identifies a simply connected quotient with spherical boundary as a ball. For an argument independent of Poincaré that step would require separate justification. The disk estimate above uses no returning-annulus assertion.

## 4. A test after twisting without preserving all old disks

Suppose $Q$ is as in §3. Fix the actual suspension exterior with its marked tori. Consider the nonempty set of meridian assignments giving the same oriented $Q$, with nonzero page weights, in which **only the current short cores** are required to bound disks. For nonemptiness here assume one such assignment, for example an all-disk chart. Minimize the number of short labels, recomputing $B$ for the current assignment.

In this minimum every short $i$ off the longitudinal degeneracy direction has another short label $j$ such that the actual pair is neither a split unlink nor a Hopf link in a ball. Otherwise change $\mu_i$ to $\mu_i+t\lambda_i$ for large integral $|t|$. The surgery preserves $Q$. Each other short knot individually stays disk-bounding by its split or Hopf witness with $i$. Indeed in a Hopf ball the exterior of that other knot after the reciprocal surgery is a solid torus in the classical comparison, and a split witness is immediate. The actual surgery and the resulting knots are independent of which witness is used. The other degeneracy counts are unchanged because the suspension exterior and the other meridians are fixed. The new count at $i$ tends to infinity, and at most one value of $t$ can make the time degree zero. This contradicts the minimum.

Thus in this minimum each $i$ in $B_0$ and each $i$ in $B_1$ with $p_i\ne |c_i|$ needs such a partner. In any clasp-only system on the short labels this particular pair needs at least two clasps, since zero gives a split pair and one gives a Hopf pair. This is a different minimum from §2 and does not give a competitor when all original spectator disks are required.
