# Local sublinks across a torus and planar minima with exceptional cores

A sublink is **local** if one embedded ball contains all its components in its interior. Individual disks need not supply such a ball. We use locality in the sense of [R830](R830-genuine-twist-legality-local-sublinks-and-the-nonuniversal-nucleus.md).

A torus separating link components imposes a test on the entire family of local sets. For example, suppose two inclusion-minimal nonlocal sublinks cross the torus. Exchanging their parts on one side must give two more inclusion-minimal nonlocal sublinks. The test uses no choice of spanning disks. We also track individual disks separately, to allow a prescribed number of exceptions in the [rational planar minimum of R829](R829-planar-torus-banks-and-rational-primitive-hyperbolic-normal-form.md).

## 1. Replacement and the locality rule

Let $Q$ be a closed oriented irreducible simply connected three-manifold, assumed not homeomorphic to $S^3$ in this analysis. Let a two-sided torus $T$ disjoint from a link separate the source into compact connected sides $A,B$. Use the same letters for their label sets where convenient. For $I\subseteq A$, $J\subseteq B$ let $A_I$ and $B_J$ denote the two sides with open tubes of the specified components removed. Subscripts always indicate the labels drilled. Markings on $T$ are those of the actual cut.

**Theorem 1.** The two sides can be named so that there are slopes $s,t$ at distance one with
$$
Q'=A(t)\cong Q,\qquad B(s)\cong S^3.
$$
Here $s$ generates the homology kernel on the $A$ side and $t$ on the $B$ side. Let $z$ be the new core in $Q'$, and let $y$ be the new core in $B(s)$. Define the following three indicators, with one denoting truth.
$$
\begin{aligned}
a(I)&=[I\text{ is nonlocal in }Q'],\\
b(I)&=[I\cup\{z\}\text{ is nonlocal in }Q'],\\
e(J)&=[\pi_1(T)\to\pi_1(B_J)\text{ is injective}].
\end{aligned}
$$
For all sublinks, simultaneously as a statement about their labels, one has
$$
[I\cup J\text{ is nonlocal in }Q]
=\begin{cases}
a(I)& e(J)=0,\\
b(I)& e(J)=1.
\end{cases} \tag{1}
$$
All three indicators are increasing under inclusion, and $a(I)\le b(I)$. In particular there is at most one nonconstant function of $J$ among the rows indexed by $I$.

If the old sublink is local, its actual split partition can also be read from the fillings.

- If $T$ compresses on either drilled side, use the disjoint union of the split partitions of $I$ in $Q'$ and $J$ in $B(s)$.
- If it compresses on neither, use the partitions of $I\cup\{z\}$ in $Q'$ and $J\cup\{y\}$ in $B(s)$. Join the two blocks containing the new labels and erase those labels, dropping an empty block.

No simultaneous position of the balls for different sublinks is required.

### Choosing the side to replace

Mayer–Vietoris gives an integral isomorphism from $H_1(T)$ to the sum of the two side groups. Each has rank at least one, for instance by Euler characteristic, so each is infinite cyclic and the kernel slopes form a basis. At least one side has a compression disk. Otherwise the amalgam normal form would inject $\pi_1(T)$ into the trivial group of $Q$. We use the Loop Theorem to pass from noninjectivity to an embedded disk.

If the compressible side is $V$ with rim $u$ and opposite side $W$, then
$$
V=\mathrm{ST}_u\mathbin{\#} C,\qquad
Q=W(u)\mathbin{\#} C.
$$
Here $\mathrm{ST}_u$ denotes the solid torus with the given boundary meridian. A boundary collar together with the disk tube gives the actual punctured solid torus, and the other side of its frontier sphere caps to $C$. The essential disk rim is the kernel slope. Irreducibility gives a ball on one side of the sphere.

If $C$ is the sphere take $B=V$, $A=W$ and $t=u$. Then $B$ is a solid torus and $B(s)$ is a sphere by the distance-one gluing. If $W(u)$ is the sphere take $A=V$, $B=W$ and $s=u$. Now $A(t)$ is $C$ by the same gluing. These identifications preserve the orientation by using the actual balls and the markings. On either choice $B(s)$ is a known sphere and $B$ embeds in it.

### Detecting the local subsets and the split blocks

For a link $L$ in $Q$, the condition that $Q$ occur as a closed prime summand of its exterior is equivalent to locality. In one direction cut at a containing ball. In the other, isolate the closed factor as $Q$ minus an open ball by the compact prime decomposition. This punctured $Q$ is not a ball. Its boundary sphere in $Q$ bounds a ball by irreducibility, necessarily on the other side. That ball contains $L$. The assertion includes the empty link. The same reasoning applies in $Q'$.

For a local link, the prime factors of the exterior that carry boundary labels give its split blocks. Indeed cap a containing ball externally to make a classical link. Its exterior splits at separating spheres into the exteriors of its nonsplit blocks. The original exterior adds just the closed factor $Q$. Uniqueness of prime decomposition with the boundary labels retained gives the intrinsic partition, as in [R830's split-partition proof, §1](poincare-r03-seat2-R832_a_true_locality_and_split_minimum_has_a_genuine_disjoint_hopf_clique_decomposition_of_its_universal_twist_cores_and_no_universal_core_bridges_two_local_split_blocks.md).

Now consider the actual exterior $A_I\cup_T B_J$.

**Compression in $A_I$.** The rim in $A_I$ is still $s$, since it is essential on $T$ and null-homologous in $A$. Write $A_I=\mathrm{ST}_s\mathbin{\#}D_I$ by the disk collar argument. The exterior is $D_I\mathbin{\#} B_J(s)$. All $I$ ports are in $D_I$, and $B_J(s)$ is a classical exterior with the $J$ ports. The two test exteriors in $Q'$ are $A_I(t)\cong D_I$ and $A_I$ itself. Presence of the closed summand $Q$ is the same in all three tests of locality. This also gives the disjoint split-block assertion.

**Compression in $B_J$.** Write $B_J=\mathrm{ST}_t\mathbin{\#}D_J$. Here $D_J\cong B_J(s)$ since the two slopes meet once. The actual exterior is $A_I(t)\mathbin{\#}D_J$, which gives the first row of (1) and the partition statement.

**No compression.** In each side's prime decomposition keep the factor with boundary $T$. This factor is irreducible, and the torus is still injective there. Gluing the two such factors along $T$ gives an irreducible manifold with an injected torus group. This is the classical irreducible gluing argument along incompressible boundary, by cutting spheres off the interface, together with the amalgam normal form. All other factors are carried along by connected sum. In particular the glued factor cannot be $Q$. Also $B_J$ has no closed $Q$ summand, since such a summand would persist in $B_J(s)$, a classical link exterior. Thus the old exterior has a closed $Q$ factor exactly when $A_I$ does. The latter is the exterior of $I\cup\{z\}$ in $Q'$. This proves the second row and the assertion about merging precisely the two marked blocks.

The monotonicity of $e$ follows either by the inclusion into the less drilled side or by the compression test. This proves Theorem 1. The argument uses compact prime decomposition and the incompressible gluing lemma, without identifying a closed summand from simple connectivity.

## 2. A partition test from minimal nonlocal sets

Let $\mathcal M$ be the inclusion-minimal nonlocal sublinks, recorded as label sets. Say that a member crosses $T$ if it contains a label on each side. The pairs of traces of crossing members form a Cartesian product.

To see this, take nonempty $I,J$. The set $I\cup J$ is a crossing member of $\mathcal M$ if and only if
$$
a(I)=0,\qquad I\text{ is minimal with } b(I)=1,\qquad
J\text{ is minimal with }e(J)=1. \tag{2}
$$
Indeed $a(I)=1$ would make $I$ alone nonlocal by (1). With $a(I)=0$, nonlocality requires $b(I)=e(J)=1$. Deletion on either side and monotonicity give both minimality conditions, which also suffice. This gives the exchange test in the introduction. It works independently of which side was chosen for replacement.

**Pair criterion.** Suppose each label individually is local. Join two labels by an edge exactly when the pair is nonlocal. Across any torus partition the crossing edges must form a complete bipartite graph on their endpoints, possibly empty. This follows by applying (2) to the crossing singletons on both sides.

For example, suppose the pair graph stays connected after deletion of any vertex and has no four-cycle, even allowing diagonals. There can be no torus partition with at least two labels on each side. The crossing graph would be nonempty and hence a star, since a complete bipartite graph with at least two vertices on each side contains a four-cycle. Deleting the center disconnects the original graph. A chordless cycle on at least five vertices satisfies this sufficient condition.

Consequently, in a pure planar mapping torus with at least four core labels and the above pair condition, the punctured-sphere monodromy is pseudo-Anosov. A reducing multicurve would have each of its circles fixed up to isotopy because the labels are fixed and disjoint nonparallel curves have different partitions. Sweeping such a circle gives a torus separating the labels with at least two on each side. The pure periodic class is the identity and also permits such a circle. Apply Nielsen–Thurston and the fiber hyperbolization theorem as in [R826, §§3–4](atg_r828_every_actual_irreducible_simply_connected_source_has_a_minimum_rational_planar_page_presentation_whose_monodromy_is_pure_pseudo_anosov_and_whose_hyperbolic_exterior_has_no_page_meridional_cap_unless_the_source_is_standard.md). This criterion uses actual nonlocal pairs. Algebraic linking numbers do not decide the required input.

## 3. Tracking a surviving replacement core

Now suppose the original link is the cap link of an actual pure planar mapping torus. The caps are primitive and may be rational. Assume the torus is swept out by a fixed reducing circle, with at least two original labels on each side. Thus each cut piece of the original exterior is itself a planar bundle with the new torus as one further boundary. The proof below only needs this bundle property, including one page circle on $T$.

On the $A$ piece use the new meridian $t$ chosen in Theorem 1. This is a genuine planar filling of the same $Q$ with fewer holes. If the page character $\psi$ vanishes on $t$, that slope is the page rim, and we erase $z$ by extending the monodromy over a disk. Write $A^+$ for the new label set, either $A$ or $A\cup\{z\}$.

**Theorem 2.** There is an injection from $A^+$ to the original labels, fixing $A$, with both of these properties.

1. A sublink nonlocal in the new chart maps to a nonlocal sublink of the old chart. When $z$ survives, this is an equivalence on every set containing $z$.
2. A core without an individual embedded spanning disk in the new chart maps to a core without such a disk in the old chart.

*The choice of representative.* For the original oriented meridians $\mu_j$ put $w_j=\psi(\mu_j)$, allowing signs or zero. For $j\in B$ put $n_j=\operatorname{lk}_Q(t,K_j)$, with $t$ represented by its curve on the interface. The slope $t$ bounds an integral two-chain on the $B$ side and has zero linking with all the $A$ labels. In the original exterior meridian basis,
$$
\psi(t)=\sum_{j\in B} w_j n_j. \tag{3}
$$
If $z$ survives, the sum is nonzero. Choose $j$ with $n_j\ne0$ and map $z$ to $j$. A compression in $B_{\{j\}}$ would have rim $t$ and force $n_j=0$. Thus $e(\{j\})=1$. Formula (1) proves the first property, with $a(I)\le b(I)$ covering the case without $z$.

*The retained individual disks.* For $i\in A$ there is a homomorphism
$$
\pi_1(Q-\nu K_i)\longrightarrow\pi_1(Q'-\nu K_i)
$$
given on the $A$ side by the common inclusion. On $B$ use abelianization followed by the identification of $H_1(B)$ with the group of the new solid torus having meridian $t$. The maps agree on $T$ since both restrictions are onto with kernel generated by $t$. Van Kampen gives the homomorphism, fixing the peripheral inclusion at $i$. Here $\nu$ denotes an open tube. A spanning disk before replacement gives a null-homotopic rim on that torus of distance one from $\mu_i$. The same rim dies afterwards. Dehn's lemma and the annulus back to the core supply a disk in $Q'$.

*The new individual disk.* If $z$ has no disk, $T$ cannot compress in $A$. A compression would give $A=\mathrm{ST}_s\mathbin{\#}C$ and make $z$ an unknot in the genus-one sphere summand of $A(t)$. A disk in that summand can be kept off the summing ball by sphere cleanup. Since $e(\{j\})=1$, both sides of $T$ in the original exterior of $K_j$ are therefore boundary-injective at $T$. Its group contains $\mathbb Z^2$. An individual disk for $K_j$ would instead give group $\mathbb Z$, by splitting off a local unknot and using simple connectivity of $Q$. Thus the very same $j$ works for the second property. This proves Theorem 2.

**Corollary.** Fix any integer $k\ge0$. Allow at most $k$ cores without individual spanning disks, and minimize the number of holes of a primitive pure planar presentation of the given $Q$. More generally one can also impose upper bounds, indexed by cardinality, on the number of nonlocal sublinks of each size, provided the class is nonempty. Every minimum in this class has at least four holes, no page meridian and pseudo-Anosov punctured-sphere monodromy. Its actual exterior has complete finite-volume hyperbolic interior.

Indeed the class with only the disk restriction is nonempty by Rêgo's ordinary entrance in R829. A page meridian permits deletion with the other cores unchanged, and a reducing circle permits the operation just proved, with at most $k$ exceptions still present. The injection on label sets induces injections on subsets preserving size, so all the stated upper bounds suffice. The small-page, pure periodic and fiber hyperbolization arguments are those of R826 as in §2. Neither a prescribed individual disk for an exceptional core nor simultaneous disks for the other cores enter the proof.

For $k=0$ this recovers the disk-bound minimum of R829. The flexibility of $k=1$ permits a change that loses one disk when starting from a presentation in which all cores have disks. No equality between the minimum numbers of holes at different values of $k$ is assumed.

## 4. Counts and an obstruction to a torus partition

For a labeled link $L$ let
$$
N_L(X)=\sum_{S\text{ nonlocal}} X^{|S|}.
$$
With $c=|B|$, write $P(X),D(X),E(X)$ for the sums of $X^{|I|}$ or $X^{|J|}$ with coefficients $a(I)$, $b(I)-a(I)$, $e(J)$ respectively. Theorem 1 gives the identities
$$
N_{\rm old}=(1+X)^c P+ED,\qquad
N_{A\cup\{z\}}=(1+X)P+X D,\qquad
N_A=P.
$$
For the new link after any page erasure let $d$ be the actual number of labels lost. Coefficient by coefficient one has
$$
N_{\rm old}(X)\ \ge_{\rm coeff}\ (1+X)^d N_{\rm new}(X). \tag{4}
$$
When $z$ survives, all $J$ containing the representative $j$ of §3 satisfy $e(J)=1$. Hence $E(X)$ dominates $X(1+X)^{c-1}$, giving (4) with $d=c-1$. Otherwise $d=c$. Equivalently, extend each image of a nonlocal new set by any subset of the unused old labels. The resulting old sets are still nonlocal and all distinct.

For every $0\le p\le1$ the probability of getting a nonlocal set by including each label independently with probability $p$ cannot increase under this operation. Couple the choices using the injection in §3. In particular the *fraction* of nonlocal subsets cannot increase. This direction matters when using the [R830 locality minimum](poincare-r03-seat2-R832_a_true_locality_minimum_in_the_primitive_rational_planar_class_has_at_least_five_nonuniversal_twist_cores_and_all_universal_cores_adjoin_to_every_actual_local_sublink.md), which minimizes the number of **local** subsets at fixed hole count. Theorem 2 compares different hole counts and gives no assertion that different secondary minima coincide.

## 5. Reproducible checks

[TorusLocality.lean](TorusLocality.lean) on Lean 4.19.0 with Std verifies seven implications of the Boolean rule and the uniform count inequality, including the factorization of the crossing condition and the exchange of the two traces. The topology supplying the rule is an ordinary proof.

[check_torus_locality.py](check_torus_locality.py) checks the rule on every pair of increasing Boolean tables on four labels with the stated endpoint restrictions. It takes three retained labels, one replacement label and four original labels on the other side. The first table is false at the empty set and true at the full set. The second table, for $e$, is true at the full set. The calculation independently finds minimal sets by single deletions. Among 27,722 pairs of tables, 21,414 have crossing minimal sets and 8,964 have a singleton representative on the erased side. The script also checks 8,008 partitions for cycles and complete graphs on five through twelve labels.

~~~sh
lean research/TorusLocality.lean
python3 research/check_torus_locality.py
python3 research/check_torus_locality.py --ports 5 --minimal '[[0,1],[1,2],[2,3],[3,4],[4,0]]'
~~~

The last command returns an empty list. In this mode supply all minimal nonlocal sets as an antichain on labels numbered from zero. The script reports the side containing zero for each partition passing the crossing test, with at least two labels on each side. Passing is necessary. No realization of an abstract table or surviving partition as an actual link or torus is inferred.
