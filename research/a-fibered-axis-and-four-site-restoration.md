# A fibered axis and four-site restoration

A pure planar book with four holes and ordinary meridians gives four different three-braids in the known sphere. The choice of axis matters. We prove that at least one of these oriented braid closures fibers if the original closed manifold has zero first homology modulo two. We then apply this to the [R833 central comparison](R833-nonperiodic-central-monodromy-IHS-and-graph-locality.md).

**Theorem A.** Let $X$ be the mapping torus of an orientation-preserving map of a four-holed sphere fixing the four cuffs individually. Let $\mu_i$ be primitive caps of time degree one, and $s_i$ the page rims, oriented consistently, so $\sum s_i=0$. Assume
$$
H_1(X(\mu_0,\mu_1,\mu_2,\mu_3);\mathbb F_2)=0 .
$$
For each $w$, fill $w$ by $\mu_w$ and the other three cusps by their page rims. The result is $S^3$ with the three page-cap cores a closed pure three-braid $W_w$ about the remaining core. For at least one $w$, **the exterior of $W_w$ fibers with the class taking all three braid meridians to one**. This concerns the exterior after filling the axis. The existence assertion is sharp.

**Theorem B.** Let $Q$ be a hypothetical nonstandard closed oriented irreducible simply connected three-manifold of Heegaard genus $G\ge3$. Use a genuine pure rational planar disk-bounding presentation with all meridian degrees nonzero and a clasp-only spanning disk system without triple points. Assume its [active central block](poincare-r03-seat4-R835-every-actual-minimum-clasp-graph-has-a-unique-active-central-block-with-at-least-four-vertices-in-the-mixed-prime-allocation.md) has exactly four vertices. The following hold.

1. Simultaneously page-capping **all noncentral labels** gives an oriented copy of $Q$. The resulting central presentation is ordinary, and **$G=3$**.
2. For at least one choice of three central labels, their marked exterior after capping all the outside branches at just these three sites is homeomorphic, rel boundary, to their exterior after capping at all four. This holds also at every intermediate choice of whole branches at the fourth site. The homeomorphisms preserve both the old meridians and the page rims. Thus $Q$ has an integral surgery presentation on a fibered closed pure three-braid in $S^3$.
3. Each of the four central cores in the resulting $Q$ lies in no ball. In particular this does not furnish a smaller disk-bounding chart.

The second theorem uses the mixed prime allocation of R832. The fibered-axis theorem is independent of it. We work with the genuine chart and its marks. We use neither recognition of an arbitrary homotopy sphere nor an instanton rank assumption.

## 1. Four matrices and a parity constraint

Filling the three rims $s_i$ for $i\ne w$ extends the pages by three disks. The remaining bundle is a disk product. The marked disk centers trace three distinct sections since the original return is pure. Filling the last cusp by a time-degree-one curve gives the known sphere by the genus-one gluing. Choose the product framing on the disk with that time direction on its outer torus, using a whole number of rotations of the disk if necessary. The sections are now a closed pure braid in the standard solid torus about an unknot. This construction keeps the actual outer filling in the choice of braid.

In $H_1(X;\mathbb Z)$ a basis is $\mu_w$ together with the three $s_i$ for $i\ne w$. The page homology has rank three and the pure return acts trivially on it. Write
$$
\mu_i-\mu_w=\sum_{j\ne w}F^{(w)}_{ij}s_j\qquad(i\ne w).
$$
In the exterior of $W_w$ the class $\mu_w$ vanishes, and the $s_j$ are meridians up to one common sign. Each $\mu_i$ has time degree one, so its longitude coefficient with strands oriented in the time direction is one. The off-diagonal entries are the pairwise linking numbers up to one common sign. In particular $F^{(w)}$ is symmetric. Filling all the $\mu_i$ gives a homology presentation with this matrix, so its determinant is odd. With $q_w$ the sum above the diagonal and $e_w$ the exponent sum of the braid, the ordinary crossing count gives
$$
|e_w|=2|q_w|. \tag{1}
$$

Use labels $0,1,2,3$, and start at axis 0. Put
$$
F^{(0)}=\begin{pmatrix}a&x&y\\x&b&z\\y&z&c\end{pmatrix},\qquad q_0=x+y+z .
$$
Changing to axis 1 takes the Gram matrix on $0,e_1,e_2,e_3$ to the matrix on differences from $e_1$. Indeed subtract the row for 1 and substitute $s_1=-s_0-s_2-s_3$. The off-diagonal entries are $a-x,a-y,z-x-y+a$. Consequently
$$
q_1-q_0=3(a-x-y),\quad
q_2-q_0=3(b-x-z),\quad
q_3-q_0=3(c-y-z). \tag{2}
$$
If all four sums had the same parity, every row of $F^{(0)}$ would have even sum. The all-ones vector would be in its kernel modulo two. Thus at least two different parities occur.

## 2. One free-product length for all axes

Let $A=\sigma_2\sigma_1$ and $D=\sigma_1\sigma_2\sigma_1$. The presentation of the braid group is $\langle A,D\mid A^3=D^2\rangle$. Killing the full twist gives
$$
B_3/\langle A^3\rangle=C_3*C_2.
$$
Write $\ell$ for the syllable length of a cyclically reduced representative in this free product, using one syllable for either nonidentity element of $C_3$. This length is invariant under conjugacy and inversion.

All four braid words project to the **same conjugacy class** after matching the marked points. Here are the two surface facts behind the assertion.

* Collapsing the outer circle of the three-pointed disk to a marked point gives the four-pointed sphere with a specified point fixed. Forgetting the outer framing kills precisely the full twists. Indeed one may straighten a representative on a small disk about that point. An isotopy fixing the point can be straightened there as well, with ambiguity the winding of its local oriented frame. A whole turn is the boundary twist, the full twist on the three strands. Inner disk framings have already been forgotten on passing to braid points.
* Realize the four points as vertices of a regular tetrahedron on the sphere. The half turns acting by double transpositions move any specified vertex to any other and commute in the mapping class group with every pure class. To see this, the pure group is generated by pushing one point around two of the other three, using the two incident edges for the paths. Indeed after forgetting that point the pure three-pointed sphere group is trivial, and the point track of an isotopy is a loop in the thrice-punctured sphere, generated by these two loops. Each push is a twist, up to inverse, about the boundary of a neighborhood of the edge between the pair. A double transposition sends the edge to itself or its opposite. The two opposite edge neighborhoods have isotopic boundary curves, since their complement between them is an annulus.

Conjugating by such a half turn thus changes which puncture is the outer one without changing the pure sphere class. Different disk identifications only conjugate the three-braid, and the choices from the specified $\mu_w$ can change the central power. Hence $\ell$ is common.

## 3. A test for a fibered closure

We claim that a **nonfibered** oriented closure of a three-braid $\beta$ must satisfy
$$
\ell=2|e(\beta)|. \tag{3}
$$
Use the band generators of [Yi Ni, *Closed 3-braids are nearly fibred*](https://arxiv.org/abs/math/0510243),
$$
a_1=\sigma_1,\quad a_2=\sigma_2,\quad
a_3=\sigma_2\sigma_1\sigma_2^{-1},\qquad
a_2a_1=a_3a_2=a_1a_3=A .
$$
It matters that the argument applies to the **given braid conjugacy class**. By Xu's shortest form as in Ni, Theorem 2.3, and Ni's Propositions 2.6 and 3.3, a mixed shortest form with both signs fibers, as does a positive form with an initial positive power of $A$ and its negative counterpart. See also [Stoimenow, §3.3](https://arxiv.org/abs/math/0606435). After conjugacy and possibly taking the inverse, a nonfibered case therefore has a positive band word, allowing the empty word. Inversion mirrors the closed braid with all orientations reversed, preserving the fibering question.

In a nonempty such word even the **cyclic** adjacent indices $i,j$ are equal or advance by one modulo three. A backward step gives $a_i a_{i-1}=A$ after rotating the word. Any $A$ followed by a positive band word fibers by the Hopf deplumbing in Ni, Proposition 2.6. Write $A$ ending with the first band of the tail and remove its duplicate, repeating down to $A$.

In the quotient $a_i=A^{1-i}D A^{i-2}$ by the braid relations. Between consecutive $D$ letters the exponent of $A$ is $i-j-1$, nonzero modulo three for either permitted step. This works also at the cyclic seam. Thus every band contributes exactly two syllables to cyclic length, and each has exponent sum one. The empty word gives length and exponent zero. This proves (3).

By (1) and (3), every axis with
$$
4|q_w|\ne\ell \tag{4}
$$
is fibered in the braid orientation. At least one such axis exists by (2). This proves Theorem A. This proof leaves the equality case open for each individual axis.

## 4. What the branch replacements preserve

Return to the disk-bounding chart of Theorem B. Write $B$ for its four central labels. For $x\in B$ let $A_x$ consist of all labels in hanging branches attached to $x$, and $H_x$ consist of $A_x$ and $x$ together. Use $Y(D)$ for the old surgery replacing the meridians on the label set $D$ by page rims. All unlisted caps stay at their original marks.

We spell out the use of [R832](R832-determinant-free-cap-budgets-mixed-prime-allocation-and-central-block.md), in particular its [three-omission extension](poincare-r03-seat4-R835-the-actual-mixed-prime-allocation-extends-to-small-seifert-comparisons-by-the-real-horizontal-interface-cycle-obstruction.md). In a comparison omitting one to three labels, a whole component $D$ of the residual graph is active exactly when $Y(D)$ lacks the source prime $Q$. There is exactly one such component, of rank at least $G$. The test for $D$ is independent of which omission made it a component. By the active central block theorem each hanging branch alone gives $Q$, hence is inactive wherever it occurs. Moreover in each such comparison its assigned comparison summand is $S^3$ by cancellation in its individual completion. It may be included or dropped from any mixed replacement of the other components without changing the oriented closed homeotype.

Omit $B-\{x\}$. All components except $H_x$ are hanging branches. Hence $H_x$ is active and has rank at least $G$. Each $x$ is therefore an articulation and has meridian weight one by the [weighted page identity, §3](poincare-r03-seat4-R832-an-actual-one-hit-disk-in-a-rational-planar-minimum-gives-a-same-source-meridian-euclidean-move-and-unit-weighted-page-cap-deletion.md), orienting meridians positively. Every pair of central vertices meets. Otherwise omitting the other two leaves the two corresponding $H_x$ as distinct active components. For any triple $T\subset B$ we have the following consequences.

* Cap the branches with labels in $A_T=\bigcup_{x\in T} A_x$. In the comparison omitting $T$ these are separate inactive components with trivial assigned summands. Thus $Q_T=Y(A_T)$ is the same oriented $Q$.
* Each root $x\in T$ in $Q_T$ lies in no ball. Its further page cap gives $Y(H_x)$ up to the trivial summands at $T-\{x\}$, using the comparison omitting $B-\{x\}$. This loses the $Q$ prime. A surgery in a ball would retain it.
* With $B-T=\{w\}$, the union of the $H_x$ for $x\in T$ is the single active component for omission of $w$. Its page caps alone therefore give the sphere, since the full target is the unit-weight disk filling. Thus in $Q_T$ the page caps on the three roots of $T$ yield the known sphere.

Let $L=Y(\bigcup_{x\in B} A_x)$ be the full central comparison. By [R833, §3](poincare-r03-seat4-R836-the-actual-central-comparison-is-an-integral-homology-sphere-with-exactly-its-attachment-roots-nondisk-bounding-and-genuine-marked-degree-one-maps-to-their-single-site-source-exteriors.md) it is an integral homology sphere. We recall the relevant maps and give the extra cover argument. For each connected hanging branch at $w$, let $P_j$ be its original handlebody, the small regular neighborhood of its disk system, and $P'_j$ the result of the branch operation there. Use the maps
$$
f_j:P'_j\longrightarrow P_j
$$
of R833, identity on the drilled part and on the entire boundary. Indeed the surgered core meridians and longitudes die in $P_j$ by the disks, and $\pi_2(P_j)=0$ allows the final ball extension. These maps are onto on fundamental groups since the drilled part surjects onto the old handlebody group.

They are also integral homology equivalences. In the original manifold the individual operation preserves $Q$. For the same outside $U_j$, the inclusions of the common interface induce isomorphisms
$$
H_1(\partial P_j)\longrightarrow H_1(P_j)\oplus H_1(U_j)
$$
and likewise with $P'_j$, by Mayer–Vietoris in the two integral homology spheres. The comparison commutes with these isomorphisms. Second homology of both banks vanishes by the same sequence, as the global fundamental class maps onto the interface class. This local proof also shows by gluing that every partial collection of branch replacements yields an integral homology sphere. It uses no minimum.

Let $K_T$ denote the three marked roots, and set
$$
E=L-\operatorname{int}\nu K_T,\qquad E_T=Q_T-\operatorname{int}\nu K_T .
$$
Here $\nu$ denotes a closed tubular neighborhood in the indicated manifold. The remaining banks at $w$ miss $K_T$. Gluing their $f_j$ to the identity gives a map
$$
f:E\longrightarrow E_T
$$
fixing all boundary tori, of degree one and onto on fundamental groups. Compare [R833, §4](poincare-r03-seat4-R836-a-genuine-graph-manifold-central-comparison-forces-every-up-to-three-attachment-site-cap-link-to-be-globally-local-and-classical-graph-manifold-in-the-same-source.md). We need the following strengthening.

**Cover lemma.** The map $f$ induces isomorphisms on integral homology in every abelian cover pulled back from $E_T$, including infinite cyclic covers, equivariantly for deck actions.

Indeed the inclusion $H_1(P_j)\to H_1(E_T)$ is zero. For any cycle $d$ inside $P_j$ and $x\in T$, the old disk for $x$ misses $P_j$, so its intersection with $d$ is zero. In passing to $Q_T$ only the branches at $x$ can cut this disk. In each such bank the trace of the disk portion, including any boundary arcs on the root, is a cycle in the common drilled part. Its image bounds in the old bank. Since the boundary-relative map is the original inclusion on this cycle and is injective on first homology, it bounds an integral chain in the new bank. Replacing those portions gives a chain bounding the root in $Q_T$ still disjoint from $d$. This is the [linking argument of R833](poincare-r03-seat4-R836-the-actual-central-comparison-preserves-every-central-pair-linking-number-through-homology-equivalent-private-bank-replacements.md) with a cycle of an entire other bank as test curve. All three linking coordinates vanish, and they identify $H_1(E_T)$ with $\mathbb Z^3$.

Consequently any such cover restricts to disjoint copies of $P_j$ and similarly of $P'_j$ on the pulled-back side. On the common exterior and on all interfaces the lifted map is the identity after the natural identification. On each lifted bank it is a homology equivalence. Mayer–Vietoris, using direct sums over the sheets, proves the lemma. This argument applies equally at other central orders whenever the marked roots avoid the remaining branch disks and the above individual bank hypotheses hold.

## 5. Recovering a marked exterior

Use the central four-cusp exterior in $L$ and apply Theorem A. Let $w$ be one of the certified axes and $T=B-\{w\}$. The manifold $E$ in §4 is exactly the exterior of $W_w$ in the known sphere. Drilling the three cores after either filling simply removes the corresponding filling tori up to collars. The axis has already been filled along $\mu_w$. In particular $E$ fibers in a primitive class $\phi$ taking each braid meridian to one.

The same class is pulled back from a primitive $\phi_T$ on $E_T$ since $f$ induces an integral homology isomorphism. The manifold $E_T$ is irreducible. A sphere there bounds a ball in $Q_T$, and that ball cannot contain even one of the three nonlocal roots. The epimorphism on groups carries $\ker\phi$ onto $\ker\phi_T$. The former is the finitely generated free group of a compact fiber with boundary. Their abelianizations are isomorphic by the cover lemma applied to the corresponding infinite cyclic covers. In particular the second kernel is finitely generated and cannot be cyclic of order two. The fiber of $E$ has at least three boundary components.

By [Stallings, *On Fibering Certain 3-Manifolds*, Theorems 1–2, p. 95](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) the compact orientable irreducible $E_T$ fibers for $\phi_T$. Its connected fiber also has boundary. Thus both kernels are free of the same finite rank by their abelianizations. Free groups of finite rank are Hopfian, so the surjection of kernels is an isomorphism. The maps of the two extensions by $\mathbb Z$ now give an isomorphism on full fundamental groups.

Here we require the **relative** homeomorphism statement. One may use [Waldhausen's theorem for sufficiently large manifolds](https://doi.org/10.2307/1970594) on the marked map. Both compact manifolds are irreducible bundles with incompressible fibers, and their boundary tori inject. The map is the identity on each boundary torus. For clarity the following is a bundle argument that keeps track of the slopes.

1. On each boundary torus the fiber map to the circle has primitive class, since a braid meridian has value one. Circle fibrations of a torus with the same primitive class can be matched by a diffeomorphism isotopic to the identity. Choose product coordinates by a section and adjust the section winding so the matching acts trivially on first homology. By a collar isotopy arrange that the two fibrations agree on the common boundary.
2. Let $p,p_T$ be the circle maps. The difference $p-p_T f$ lifts to a real-valued function $u$ on $E$ because its cohomology class vanishes. It is an integer constant on each boundary component. Choose a suspension flow on $E_T$ covering rotation at unit speed, with time one the identity on its boundary, using the boundary product coordinates. Flow $f$ for time $u$ pointwise. The resulting map is over the circle, still pointwise the identity on the boundary, and induces a fiber group isomorphism. The homotopy need not fix the boundary at intermediate times.
3. In matching boundary trivializations this is a family of surface homotopy equivalences respecting the boundary, with endpoints related by the two monodromies. A homotopy equivalence of compact surfaces fixing their identified boundaries is homotopic rel boundary to a homeomorphism. For example cut the target to a disk by proper disjoint arcs with distinct endpoints. Take transverse inverse images, remove circle components by innermost disks using injectivity and vanishing $\pi_2$, and straighten the resulting single arc per target arc. The cut source consists of disks since its component groups inject into the surface group and map to the trivial group in the cut target. Equal Euler characteristics give a single disk. Match its boundary using the paired arc sides and extend across the disk. This realizes the required relative homotopy. Homotopic surface homeomorphisms rel boundary are isotopic rel boundary, by matching the cutting arcs by isotopy and using the disk isotopy. Hence the monodromies are conjugate up to isotopy rel boundary. Gluing over the circle gives a homeomorphism of exteriors fixing the boundary identifications.

Filling the same three $\mu_i$ now gives $L\cong Q_T\cong Q$, with orientation fixed by the boundary. The three coefficients in the braid model are integral by the degree-one markings in §1. Since $L$ has an ordinary planar book on four holes, doubling the page gives a genus-three Heegaard surface. This proves $G=3$.

There is a useful intermediate conclusion. Keep all three sites in $T$ operated and add any subcollection of whole branches at $w$. The exterior map factors through this intermediate exterior. Both maps are onto on groups, so both are isomorphisms since their composite is. To check irreducibility at this step, page-cap the three roots. The result is the known sphere by the same omission of $w$ as in §4, now including the chosen inactive components at $w$. Thus the intermediate exterior is a link exterior in $S^3$. Its infinite cyclic cover in the specified class has finitely generated first homology, by the group isomorphism. A splitting sphere would contradict this. Indeed on each side the homomorphism to $\mathbb Z$ is onto because that side has a braid-cap meridian of value one. The lifted sides would be connected and joined along infinitely many lifts of the splitting sphere. The Mayer–Vietoris map onto the reduced zeroth homology of this union of spheres would give infinite rank. Hence the link is nonsplit and its exterior irreducible. The same bundle proof applies, with the same peripheral marks. In particular each of these intermediate ambient manifolds is $Q$ as well.

For **every** central root in $L$, its page surgery gives exactly the comparison omitting the other three central roots. That target is small Seifert or a genus-one gluing or sum, hence has no $Q$ prime. As $L$ is now identified with $Q$, no such root can lie in a ball. This completes Theorem B.

## 6. Sharpness for Theorem A and reproducibility

Consider the pure braid
$$
\beta=a_1^2a_2^2a_3^2,\qquad
F^{(0)}=\begin{pmatrix}2&1&1\\1&2&1\\1&1&1\end{pmatrix}.
$$
The three pairwise linkings are one. Take the complement of this closed braid and its axis. Keep the ordinary axis meridian. On the other three components take the longitude plus the indicated diagonal times the meridian, using inner section rims equal to the braid meridians. These caps all have degree one, and the matrix has determinant one. Equations (1)–(2) give half-exponents $3,3,3,0$ with consistent sign, and the cyclic length is 12. Axis 3 fibers by (4). The first three braids are conjugate since their quotient classes agree and the exponent sum distinguishes the central lifts. Here one can use signed exponents since the coherent section rims may always be chosen to be the inner meridians when the strands are oriented by time. The sign of that convention relative to the page is uniform at every axis.

For a direct check of nonfibering at the first three axes, the one-variable Alexander polynomial for the braid orientation is, up to units,
$$
(t-1)^2(2t^2-t+2).
$$
Indeed the reduced Burau matrices of $\sigma_1,\sigma_2$ are respectively
$$
\begin{pmatrix}-t&1\\0&1\end{pmatrix},
\qquad
\begin{pmatrix}1&0\\t&-t\end{pmatrix}.
$$
Substitution into the closed-braid formula $\det(I-\bar B(\beta))/(1+t+t^2)$ gives the displayed polynomial. It is nonmonic, whereas for a fibration the infinite cyclic cover is the fiber times a line and the order is the characteristic polynomial of its homology automorphism. This example tests only the assertion for homology spheres in Theorem A.

[The Lean file](FiberedAxis.lean) uses Lean 4.19.0 and Std. It checks the arithmetic of the axis change, the parity obstruction for arbitrary integer entries, the noncancellation of the cyclic band steps and the consequence of the four conditional length equalities. No native evaluation is required. Ni's classification, the common quotient class and the topology are mathematical inputs.

[The Python checker](check_fibered_axis.py) independently changes basis by matrix multiplication and checks (2) on all 56,304 symmetric odd-determinant matrices with entries from $-3$ to $3$, including 4,868 unimodular matrices. It reduces the quotient words of 2,730 cyclically nondecreasing words starting at band 1 through length twelve and their inverses. A custom invocation checks purity and pair linkings and prints the sufficient axes from (4). It assumes a braid and cap matrix for the same marked book.

~~~sh
lean research/FiberedAxis.lean
python3 research/check_fibered_axis.py
python3 research/check_fibered_axis.py --matrix 2 2 1 1 1 1 --word 1 1 2 2 2 1 1 -2
~~~
