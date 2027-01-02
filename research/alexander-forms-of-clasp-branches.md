# Alexander forms of clasp branches and the single-cycle case

Work with the [active central block](poincare-r03-seat4-R835-every-actual-minimum-clasp-graph-has-a-unique-active-central-block-with-at-least-four-vertices-in-the-mixed-prime-allocation.md) in the same setting as [the branch comparison](branch-replacements-casson-and-the-fourth-lmo-term.md), §1. The source $Q$ is a hypothetical closed oriented irreducible simply connected nonstandard three-manifold. Use a genuine pure rational planar disk-bounding chart with nonzero meridian degrees and a clasp-only disk family without triple points. Each connected off-block component is a **branch** attached at a single central vertex, its site. Choose orientations with positive meridian degrees. Every switch below uses the entire branch, with its actual marked page slopes.

**Results.** The quadratic form of each branch can be computed from its signed physical multigraph, meridian degrees and full longitude degrees. Its entries in physical cycle coordinates are integers. When the branch has one independent cycle there is an exact geometric dichotomy.

* The form is zero precisely when the replacement is the old solid torus rel boundary.
* Otherwise the old torus is a neighborhood of a disk-bounding knot in $Q$. The replacement, with these marks, is the exterior of a nontrivial **genus-one knot in the known sphere**, with meridian and longitude exchanged.

For a collection of branches of cycle rank at most one, the simultaneous replacement gives $Q$ precisely when the old core circles of the nonzero branches form an unlink in $Q$. In particular every sublink supported at three or fewer sites is an unlink. We also get restrictions on **higher-rank** branches from these circles, excluding the algebra test of [§7 of the comparison](branch-replacements-casson-and-the-fourth-lmo-term.md) as actual data.

The calculations through §3 concern a single branch and need only its unit surgery determinant and disk system. The geometric criteria use the actual sphere and annulus comparisons and the fact that the relevant closed mixtures are $Q$. The homeomorphisms of banks concern their outer interfaces. They do not fix the arcs of the attachment root inside them.

## 1. The matrix in a cyclic cover

Let $V$ be the vertices of a branch at $x$, $P$ its old disk neighborhood and $P'$ its replacement. There is one edge per **physical** internal clasp with sign $\epsilon_e$. Let $z_{uv}$ be the sum of the signs between $u,v$. Put
$$
m_u=\phi(\mu_u),\qquad c_u=\phi(\lambda_u)=\sum_{v\ne u}m_v z_{uv}.
$$
Here $\phi$ is the page character and $\mu_u,\lambda_u$ are the original meridian and preferred longitude. Include $x$ in this last sum. The rim is $c_u\mu_u-m_u\lambda_u$ up to sign by the [weighted page identity](poincare-r03-seat4-R832-an-actual-one-hit-disk-in-a-rational-planar-minimum-gives-a-same-source-meridian-euclidean-move-and-unit-weighted-page-cap-deletion.md). Use the row relation matrix
$$
A_{uu}=c_u,\qquad A_{uv}=-m_u z_{uv}\quad(u\ne v\text{ in }V).
$$
Its determinant $\tau$ is $1$ or $-1$ because capping this branch alone gives $Q$.

The natural graph of the disks computes $H_1(P)$. One can contract within each disk to paths from a center to its clasp intervals, with the intervals shrunk to points. Equivalently use balls thickening the disk pieces with one connecting passage per clasp. In particular the genus of $P$ is the cycle rank of the physical graph. Orient each edge arbitrarily, choose a spanning tree, and use the fundamental cycles of the other edges as a basis. Each is oriented along its extra edge.

Let $K$ be an oriented knot in the exterior of $P$, and write $\xi:H_1(P)\to\mathbb Z$ for linking with $K$. On the tree edges put $h_e=0$. On each other edge put the value of $\xi$ on its fundamental cycle. Set $h_{vu,e}=-h_{uv,e}$ with $h_{uv,e}=h_e$ in the chosen direction. Define the Laurent matrix
$$
A_h(t)_{uu}=c_u,\qquad
A_h(t)_{uv}=-m_u\sum_{e:u\leftrightarrow v}\epsilon_e\,t^{h_{uv,e}}.
$$
Changing lifts multiplies the rows and columns by inverse diagonal monomials, leaving the determinant unchanged. Also $A_h(t)\operatorname{diag}(m)$ is taken to its transpose by $t\mapsto t^{-1}$. Thus the determinant is symmetric.

**Proposition 1.** Write $K'$ for the untouched knot after the branch switch. For symmetric Alexander polynomials normalized to be one at $1$,
$$
\Delta_{K'}(t)=\Delta_K(t)\,\frac{\det A_h(t)}{\tau}. \tag{1}
$$

*Proof.* In fact let $X$ be any link exterior in the original homology sphere with the link disjoint from $P$, equipped with a surjection $\pi_1 X\to\mathbb Z$. Use its restriction to $H_1(P)$ for $\xi$. Take the induced infinite cyclic cover and its pullback on the switched side by the [marked map](poincare-r03-seat4-R836-the-actual-central-comparison-is-an-integral-homology-sphere-with-exactly-its-attachment-roots-nondisk-bounding-and-genuine-marked-degree-one-maps-to-their-single-site-source-exteriors.md). Write $R=\mathbb Z[t,t^{-1}]$.

In the old cover the operated components all have compact lifted spanning disks. Choose one lift per disk by following the tree. The chosen disk at $u$ meets the $h_{uv,e}$ translate of the chosen component at $v$ at the corresponding clasp, with sign $\epsilon_e$. Indeed a lift of the path through that clasp continues in just that translate. A different translation convention reverses all exponents and has no effect on the determinant.

Drilling the lifted components adds a **split free** $R$-summand on the meridians to first homology. Filling back kills precisely the meridians and surjects, by the relative sequence for the lifted solid tori. To see freeness and splitting, intersect cycles with each lifted spanning disk, keeping the coefficients at all translates. These are well-defined intersection numbers on the drilled homology, with compact cycles involving only finitely many translates. On the meridians this is the identity with coherent orientations. The lifted longitudes belong to this summand since they bound before drilling. Their coefficients are exactly the signed clasp sums, with zero self term from the disk framing. One can read these relations directly on the punctured lifted disks.

Switching now adds exactly the row relations $A_h(t)$ in the free summand. The character is trivial on the operated tori and their new fillings. We obtain
$$
H_1(\widetilde X';\mathbb Z)\ \cong\
H_1(\widetilde X;\mathbb Z)\oplus\operatorname{coker} A_h(t)^t
\qquad\text{over } R. \tag{2}
$$
This proof does not need vanishing of $H_2$ in the cover. For a knot, the two knot modules are torsion and their orders are the Alexander polynomials. Orders multiply on direct sums, for instance by the maximal presentation minors. Symmetry and evaluation at one fix the unit in (1).

## 2. A signed cycle expansion

For a simple unoriented physical cycle $D$, allow length two using distinct parallel edges. Write
$$
w_D=\prod_{u\in D}m_u\prod_{e\in D}\epsilon_e,\qquad
h(D)=\sum_{e\in D}\pm h_e
$$
with either direction of traversal. For a vertex subset $T$ use $A_T$ for the principal submatrix with its **unchanged** diagonal and $\det A_\varnothing=1$.

**Proposition 2.** Sum over collections $\mathcal D$ of pairwise vertex-disjoint such cycles, including the empty collection. Then
$$
\det A_h(t)=
\sum_{\mathcal D}
\det A_{V\setminus\bigcup\mathcal D}
\prod_{D\in\mathcal D}w_D\left(2-t^{h(D)}-t^{-h(D)}\right). \tag{3}
$$
In the subscript we remove all vertices used by the collection.

To verify this expand by permutations and physical edges. Each directed nontrivial permutation cycle gives a minus sign after including the signs from the off-diagonal entries. A transposition using the same physical edge twice is independent of $t$. For every other cycle group its two directions, including the two orders of using distinct parallel edges in a transposition. Their combined weight is
$$
-w_D(t^{h(D)}+t^{-h(D)})=-2w_D+w_D(2-t^{h(D)}-t^{-h(D)}).
$$
Choose the second term on precisely $\mathcal D$. Everything left on the unused vertices is the ordinary determinant at one. This proves (3).

The form $q(\xi)=(\Delta_{K'}''(1)-\Delta_K''(1))/2$ in [the comparison, §5](branch-replacements-casson-and-the-fourth-lmo-term.md) therefore satisfies
$$
q(\xi)=-\frac1{\tau}\sum_D
 w_D\,\det A_{V\setminus D}\,\xi([D])^2 . \tag{4}
$$
Indeed each cycle factor vanishes to order at least two, and the second derivative of $2-t^a-t^{-a}$ at one is $-2a^2$. Thus even the off-diagonal entries of the symmetric matrix $C$ of $q$ are integers. More precisely $C_{ef}$ for two basis chords, possibly equal, is divisible by the product of the $m_u$ over the **distinct** endpoints of $e,f$. Only cycles using both chords contribute.

## 3. Computing the form without listing cycles

Use separate variables $s_e$ on the non-tree edges, replacing the forward entry factor by $\exp(s_e)$ and the reverse by $\exp(-s_e)$. For a chord $e:u\to v$, the first and second derivatives at zero are
$$
D_e=\epsilon_e(-m_u E_{uv}+m_v E_{vu}),\qquad
B_e=\epsilon_e(-m_u E_{uv}-m_v E_{vu}),
$$
where $E_{uv}$ is a matrix unit. Mixed derivatives of the matrix itself are zero. Write $G=A^{-1}$. The determinant has zero first derivatives by simultaneous inversion. Differentiating the determinant twice gives
$$
C_{ef}=\frac12\left(\delta_{ef}\operatorname{tr}(GB_e)
-\operatorname{tr}(GD_eGD_f)\right). \tag{5}
$$
Here $t=\exp(s)$ gives the same second derivative at $s=0$ as at $t=1$ because the first derivative vanishes. After one inversion, each entry needs only a bounded number of scalar operations by sparsity of $D_e,B_e$.

## 4. A singular hanging tree cancels its neighbor

We need a geometric consequence of a zero complementary minor. The next lemma allows arbitrary cycle rank in $P$.

**Lemma 3.** Suppose an internal bridge $tv$ separates off a tree $T$ containing $t$. Thus $T$ is a component of $V-\{v\}$, connected to $v$ by just this one physical clasp. The tree may have additional contacts with the external root $x$. If $\det A_T=0$, then $m_t=m_v=1$. Inside $P$ one may omit the surgeries on **all of $T$ and $v$** without changing the resulting marked bank $P'$.

*Proof.* Write $R_0=V\setminus T$. Expanding across the only bridge,
$$
\tau=\det A_T\det A_{R_0}-
m_t m_v\det A_{T-\{t\}}\det A_{R_0-\{v\}} .
$$
A permutation crossing this cut must use both directions of that edge. This proves the assertion on weights. In particular the cap at $v$ has distance one from the old meridian.

The tree $T$ is a full operated component when $x,v$ are omitted. The result of its surgery **alone** is
$$
Y(T)\cong Q\mathbin{\#}(S^2\times S^1).
$$
Indeed, the [two-omission allocation](poincare-r03-seat4-R835-the-actual-all-mixed-bank-comparison-extends-to-genus-one-sums-with-an-exact-per-label-sphere-product-and-prime-allocation.md) has a single genus-one gluing as target. The tree bank has genus zero and cannot carry $Q$. Its singular homology presentation forces infinite first homology, so its assigned prime is exactly $S^2\times S^1$. Since its link is inside a ball, the classical surgery in that ball capped off by a standard ball is $S^2\times S^1$ by prime cancellation.

Here is the local marking argument. Within $\operatorname{int}P$ choose a ball $B$ containing the tree link and just one short arc of $K_v$, and no other branch strands. For this, on the disk of $v$ cut off a small subdisk containing the clasp interval with $t$ and no other clasp. A proper arc running around that interval cuts off such a disk because one end of the interval lies on the boundary and the intervals are disjoint. Thicken the tree of disks together with this extra disk piece, trimming the collar at the cutting arc. The result is a ball with the two intersections with $K_v$ on the cut face. The arc in it is trivial after forgetting $T$. Its marked exterior in $B$ has boundary the union of two annuli, one on $\partial B$ and the other on the arc tube. This construction ignores strands of the unoperated external root, which are allowed to pass through the ball.

Let $Z$ be that arc exterior after surgery on $T$, and $a$ the common slope of the two annuli, the old $v$ meridian. Closing the arc by a trivial arc in the complementary ball of a classical sphere shows that
$$
Z(a)\cong S^2\times S^1.
$$
Indeed the exterior of the added trivial arc is just an annular collar on the first annulus, and then one restores the meridian of the closed arc.

There is also a **known sphere containing $Z$**. Omit only $x$. The root is an articulation and has weight one, so the resulting disk-page comparison is $S^3$. It contains $P'$ and therefore $Z$, using a small inward collar on the interface if needed. The other operations on $V$, including the filling at $v$, do not remove the arc exterior.

We use twice the following elementary fact. A connected compact submanifold of $S^3$ with a single torus boundary is a solid torus or the exterior of a knot in $S^3$. If neither side compresses, the boundary group injects in the sphere group by amalgam normal form. A compressing side is a solid torus by compressing and using Schoenflies. Thus $Z$ is a knot exterior, allowing the unknot. The filling with infinite first homology is longitudinal. By Gabai's Property R theorem (*Foliations and the topology of 3-manifolds III*, J. Differential Geom. **26** (1987)), $Z$ is a **solid torus** with meridian $a$.

Finally add the solid torus of the prescribed $v$ filling to $Z$ along its arc-tube annulus. The core of this annulus has distance one from the filling slope, so the added torus is a product collar on that annulus. This union is a solid torus whose boundary consists of the annulus on $\partial B$ and the tube annulus of the *outside* arc. Its meridian is the core of the first annulus. With $T$ and $v$ both left unoperated, the corresponding piece is the original ball with the outside arc tube attached as a one-handle, also a solid torus with exactly this meridian. The identity of the marked boundary extends over these solid tori. Everything else, including $\partial P$, can be kept fixed.

## 5. One cycle is completely detected

A rank-zero branch gives a ball replacement, since it lies as a ball before replacement and the replaced bank embeds in the known sphere of the omission of $x$. Its boundary identification extends. Now let the internal graph have rank one, with unique cycle $D$. Here $P$ is a solid torus. A generator of $H_1(P)$ is represented by $D$. The form is the single integer
$$
a=-\tau\, w_D\det A_{V\setminus D}.
$$
For the functional of value one, the normalized multiplier in (1) is $1+a(t+t^{-1}-2)$.

If $a=0$, at least one tree component of $V\setminus D$ has singular principal matrix. It has just one bridge to the cycle, since the graph has rank one. Lemma 3 removes that tree and its cycle neighbor. The surviving operated graph is a forest, so the remaining surgeries lie in disjoint balls in $P$. Each adds a closed connected summand. As the whole single switch gives $Q$, all these summands are spheres by prime cancellation. We have $P'\cong P$ rel boundary. Conversely, such a marked homeomorphism preserves every exterior probe, so $a=0$.

For $a\ne0$, $P'$ embeds in the known sphere omitting $x$. The marked homology kernels on its boundary and on $\partial P$ agree by [R833](poincare-r03-seat4-R836-the-actual-central-comparison-is-an-integral-homology-sphere-with-exactly-its-attachment-roots-nondisk-bounding-and-genuine-marked-degree-one-maps-to-their-single-site-source-exteriors.md) and Mayer–Vietoris. Thus $P'$ cannot be a solid torus, since then the identity on its boundary would extend. It has incompressible boundary. Write $y$ for an old core of $P$, and $\mu,\lambda$ for its meridian and preferred longitude in $Q$. In the singly switched $Q$ the opposite side of $P'$ must compress by the same amalgam argument as in Lemma 3. This side is the original exterior of $y$, so the compressing slope is $\lambda$ and $y$ bounds a disk. Its exterior is a solid torus of meridian $\lambda$ summed with $Q$. Hence
$$
Q\cong Q\mathbin{\#}P'(\lambda),\qquad P'(\lambda)\cong S^3.
$$
In this sphere $P'$ is a nontrivial knot exterior with meridian $\lambda$ and preferred longitude $\mu$. These are slopes, with the orientations chosen to give the actual boundary identification.

The knot has genus one. As in the ball construction, cut off one clasp of a cycle edge by a proper arc on one of the two disks. Thickening this cutting arc across the disk gives a proper disk in the regular neighborhood. It meets the corresponding boundary knot twice with opposite signs, and misses all other operated strands. Cutting here leaves the disk complex connected since the edge is on the cycle. Equivalently the physical graph loop traverses this transverse disk once. It is therefore a meridian disk of $P$. Delete the two punctures and join their rims by an annulus on the corresponding drilled tube, pushing slightly off the boundary. The signs give an orientable genus-one surface with boundary $\mu$, disjoint from the surgery link. It survives as a Seifert surface in $P'$. A disk is impossible by boundary injection, proving the genus assertion.

One may also take the probe to be the old meridian pushed just outside $P$. It is initially an unknot and after switching it is a copy of the new knot in the local $S^3$ summand, since $\mu$ is a longitude of that knot. Thus its Alexander polynomial is exactly $1+a(t+t^{-1}-2)$. In particular monicity forces every cycle vertex to have weight one and every off-cycle tree to have unit determinant.

## 6. Link test and constraints on arbitrary branches

Here an unlink in $Q$ means a set of circles bounding pairwise disjoint embedded disks. In a collection of branches of ranks zero and one, discard the rank-zero branches and the rank-one branches with zero form. Denote the old cores of the remaining solid tori by $y_j$.

**Proposition 4.** The simultaneous switch on this collection gives $Q$ if and only if the $y_j$ form an unlink. In the other case the resulting manifold has an incompressible torus.

Indeed if any component bounds a disk disjoint from the others, it splits off in a ball. Its replacement in this ball preserves the ball rel boundary by the marked gluing $P'_j(\lambda_j)=S^3$ and Schoenflies. Tubes can be shrunk by isotopy when making this argument. Repeat until the remaining link is empty or no such component exists. The first outcome is exactly the unlink condition, since the disks can be kept inside the successive split balls or away from them by pushing off the splitting spheres. In the other case every torus of the remaining exterior injects by the Loop Theorem. A compression would have longitudinal rim and give just such a disk. Every inserted knot exterior has injective boundary as well. Amalgam normal form gives injected tori in the result, excluding $Q$.

In particular every subcollection supported on at most three sites gives an unlink by [the branch comparison, §1](branch-replacements-casson-and-the-fourth-lmo-term.md). This does not say that a larger collection is an unlink.

**Proposition 5.** Let $i$ be any further branch, of arbitrary rank. Take any collection of the above nonzero rank-one branches such that, together with $i$, they meet at most three sites. For integers $d_j$ put
$$
\xi=\sum_j d_j\operatorname{lk}(y_j,-)|_{H_1(P_i)} .
$$
Then the **entire Laurent multiplier** in (1) for $i$ and this $\xi$ is one. Consequently, with the cores as the chosen rank-one bases, for every pair in the collection, allowing $j=k$,
$$
L_{ji} C_i L_{ik}=0. \tag{6}
$$

For the proof, the $y_j$ are an unlink before switching $i$. They are also an unlink after switching $i$. In fact that ambient manifold is again $Q$, and the simultaneous switch including $i$ gives $Q$ as well. The zero framings of the $y_j$ agree since the exterior map is an integral homology isomorphism fixing their boundary. The same peeling argument applies. Now use the exterior of this unlink for $X$ in (2). With relatively prime $d_j$ the character sending the meridians to $d_j$ gives precisely the indicated functional. On either side the unlink exterior has free group on the meridians, so first homology in this cyclic cover is torsion-free over $R$. For example use the same cover of a bouquet of circles, which has a free cellular chain group in degree one and no two-cells.

The last summand of (2) is torsion since its determinant at one is a unit. Thus it vanishes, the square matrix is invertible over $R$, and symmetry and evaluation at one give multiplier one. Substituting a power of $t$ proves the same for arbitrary $d_j$, including the zero character by evaluation. Equation (4) and polarization give (6).

For instance **no nonzero four-cycle trace can involve two branches of physical cycle rank one**. Adjacent ones have linking zero. Opposite ones give (6) at either intervening branch. More generally three consecutive positions with nonzero rank-one end branches always give zero. Rank one here refers to the old handlebody genus. A higher genus branch can have a quadratic form of matrix rank one without the solid torus geometry of §5.

## 7. Algebra tests and reproduction

Two vertices of weight one with one negative edge followed by two positive edges, all oriented the same way, and full diagonal $(2,1)$ give
$$
A=\begin{pmatrix}2&-1\\-1&1\end{pmatrix},\qquad
C=\begin{pmatrix}0&1\\1&0\end{pmatrix}
$$
when the negative edge is the tree. For two opposite signs and full diagonal $(1,1)$ the form is $(1)$. Thus the individual matrices of the [four-cycle test](branch-replacements-casson-and-the-fourth-lmo-term.md) occur already in signed branch calculations. Their proposed cross-linking would give $L_{10}C_0L_{03}=1$, violating (6) when the proposed dimensions are the actual physical cycle ranks. The example separates algebraic trace tests from the stronger requirement of actual marked mixtures. Running the cycle trace checker on its example with the extra flag `--physical` detects both violations. Use that flag only with full handlebody dimensions.

The trace tests and (6) still do not determine the fourth term for arbitrary ranks. Take four copies of the displayed $C$ in independent bases, with $L_{j,j+1}$ having a single one in position $(2,1)$, indices cyclic modulo four, the reverse blocks transposed, and opposite blocks zero. All pair and triple traces vanish and (6) is vacuous. The four-cycle in cyclic order has trace one. This second calculation too is purely algebraic.

[The checker](check_branch_alexander.py) reads a single signed branch, uses (5), and returns its determinant at one, tree edge IDs, other edge IDs and integral form. Use the latter in the [cycle trace checker](check_branch_contractions.py) with interbranch linking measured in the same fundamental cycle bases. An input contains the positive weights, full diagonal, physical edge triples (tail, head, sign), and optionally the edge IDs of a spanning tree. Indices start at zero.

~~~sh
python3 research/check_branch_alexander.py
python3 research/check_branch_alexander.py --example > /tmp/branch.json
python3 research/check_branch_alexander.py --input /tmp/branch.json
~~~

The tests verify 400 signed systems of two to five vertices using three separate computations. They compare (5) in a sampled direction with (4) enumerating connected 2-regular edge sets and with the second derivative by direct Laurent expansion over permutations and individual edges. They also check the endpoint divisibilities, symmetry and changes of lifts. The tests include unequal weights, cancelling pairs and a zero complementary minor. They check algebra only.
