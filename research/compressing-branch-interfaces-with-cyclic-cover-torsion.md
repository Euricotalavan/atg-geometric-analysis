# Compressing branch interfaces with cyclic-cover torsion

We give a test for closed incompressible surfaces using signed clasps **within** branches and ordinary linking **between** branches. The proof uses only cyclic covers, equivariant linking and disk compression. It does not require a finite-type invariant.

Use the [R832 central block](poincare-r03-seat4-R835-every-actual-minimum-clasp-graph-has-a-unique-active-central-block-with-at-least-four-vertices-in-the-mixed-prime-allocation.md) of a pure rational planar disk-bounding chart of a hypothetical closed oriented irreducible simply connected nonstandard source $Q$, with all meridian degrees nonzero and a clasp-only disk system without triple points. Choose any set $S$ of whole branches off the block. Each has one site, its central attachment vertex. Write $M_S$ for the manifold obtained by capping their page rims and keeping the other meridians.

For branch $i$ let $P_i$ be its old disk neighborhood, $P'_i$ its replacement, and $g_i$ its physical cycle rank. The two banks have the same marked integral homology. Every $M_S$ is an integral homology sphere. If the branches in $S$ meet at most three sites, $M_S\cong Q$. These inputs are recalled with their sources in [the branch comparison, §1](branch-replacements-casson-and-the-fourth-lmo-term.md).

## 1. Test and statement

Start with rational vector spaces $V_i=H_1(P_i;\mathbb Q)$ for $i\in S$. Record their mutual linking pairings $L_{ij}:V_i\times V_j\to\mathbb Q$, $i\ne j$, in the old homology sphere. Record also the normalized Laurent polynomial $F_i$ of §2. Write it as a finite sum
$$
F_i=\sum_{u\in V_i} b_u [u],\qquad [u][v]=[u+v],\qquad \sum b_u=1 .
$$
Equal exponents must be combined, and zeros discarded. The support is the set of exponents with nonzero coefficient. Initially the exponents are integral. We allow rational vector spaces so there is no dependence on the index of a chosen sublattice.

Perform either of the following reductions whenever it decreases dimension.

* **Restrict** $V_i$ to any subspace containing the support of $F_i$. Restrict its linkings.
* **Quotient** $V_i$ by any subspace pairing to zero with every other $V_j$. Project the exponents of $F_i$ and combine equal terms. Use the induced linkings.

In particular the two maximal choices use the span of the support and the common kernel of the pairings. Stop when neither rule can decrease dimension. Let $d_i$ be the remaining dimensions.

**Theorem 1.** The result is unique up to isomorphism. In $M_S$ there are disjoint closed connected orientable positive-genus surfaces with injective fundamental groups, partitioned into families indexed by $i$. In family $i$ their total genus lies between $d_i$ and $g_i$. They are obtained by compressing the actual interfaces, with empty families allowed if $d_i=0$. In particular

1. if any $d_i>0$, then $M_S$ cannot be $Q$,
2. for every set meeting at most three sites, **all dimensions must reduce to zero**.

In (1) the obstruction is the injected surface group. No converse recognition from zero dimensions is asserted. The disjoint surfaces need not be nonparallel. A nonempty result forces total genus **at least six**. A nonzero fourth-degree difference as in [the branch comparison, §6](branch-replacements-casson-and-the-fourth-lmo-term.md) forces **at least seven**, with at least three indefinite forms on a contributing four-cycle. See §6.

**Fast version.** Use instead the symmetric tensor
$$
C_i=\frac12\sum b_u\, u\otimes u
$$
and in the restriction rule require only the image of $C_i:V_i^*\to V_i$ to be retained. Under quotient send both tensor factors forward. The same theorem holds with these potentially smaller dimensions. These are exactly the matrices computed in the [Alexander form calculation](alexander-forms-of-clasp-branches.md).

There is also a bound on **products**, including walks with repeated vertices. With $D=\sum_{i\in S}g_i>0$ and at most three sites, every composable product of $D$ or more maps
$$
B_{ij}=C_i L_{ij}:V_j\longrightarrow V_i,\qquad i\ne j,
$$
is the zero map. In particular every closed walk of positive length in such a set has trace zero. A trace can thus be tested on a repeated walk without introducing several copies of a physical bank.

## 2. The Laurent polynomial and a persistent torsion summand

Use the [signed matrix conventions](alexander-forms-of-clasp-branches.md), §1. Temporarily omit the branch index. For a spanning tree use the extra edges as the basis of $H=H_1(P;\mathbb Z)$, oriented by the extra edges. Give a tree edge exponent zero and an extra edge exponent its basis vector, negated when traversed backwards. Let $A$ be the matrix over $\mathbb Z[H]$ given by
$$
A_{vv}=c_v,\qquad A_{vw}=-m_v\sum_{e:v\leftrightarrow w}\epsilon_e[h_{vw,e}]\quad(v\ne w).
$$
Here $m_v>0$ is the meridian degree, $c_v$ is the full longitude degree including the attachment root, and $\epsilon_e$ is the individual clasp sign. The augmentation $\tau$ of its determinant is a sign. Set
$$
F=\tau\det A.
$$
Tree changes give changes of basis and diagonal conjugations. Transposing $A\operatorname{diag}(m)$ reverses exponents, so $F$ is symmetric. For an integral functional $\xi$ write $F_\xi(t)$ for the substitution $[u]\mapsto t^{\xi(u)}$. Then $F_\xi(1)=1$. The half second derivative at one is $\xi^t C\xi$ by symmetry.

Use the ring $R=\mathbb Q[t,t^{-1}]$. For any compact oriented bank $N$ and character $H_1(N;\mathbb Z)\to\mathbb Z$, use the associated principal $\mathbb Z$-cover. It can be disconnected, including for the zero character. The notation $T(N)$ refers to the $R$-torsion of first homology of this cover over $\mathbb Q$. It is finite-dimensional over $\mathbb Q$ since the cellular complex has finite rank over the PID $R$.

For compact cycles $a,b$ representing torsion classes, perturb to disjoint translates and choose $r\in R-\{0\}$ and a finite chain $D$ with $\partial D=r a$. Use the equivariant linking
$$
\mathcal B(a,b)=\frac{1}{r}\sum_k (D\cdot t^k b)t^k \pmod R
\quad\in \mathbb Q(t)/R . \tag{1}
$$
Only finitely many translates enter. For a closed two-cycle the sum of intersections is zero, since multiplying $b$ by an annihilator multiplies this sum by the conjugate nonzero Laurent polynomial and gives zero. This proves independence of the chain after taking common multiples. Changing a cycle by a boundary changes the fraction by a Laurent polynomial, by the boundary intersection formula. The pairing is linear in the first variable and conjugate-linear in the second, with $\bar t=t^{-1}$. We need only that it is preserved on torsion cycles under an orientation-preserving inclusion with compatible covers, by using the same chains. We make no general nonsingularity assertion for banks with boundary.

**Lemma 2.** On $P'$ with the character induced by $\xi$ under the marked map to $P$, $T(P')$ has order $F_\xi$ up to units of $R$. The pairing (1) on this summand has zero left radical.

Indeed, apply the lifted disk calculation of [the Alexander note, Proposition 1](alexander-forms-of-clasp-branches.md) directly in $P$. Nothing in the splitting uses an ambient knot. The old cover retracts onto a graph and has torsion-free first homology. The lifted meridians give the entire torsion submodule on the new side, with row presentation $A_\xi$. The determinant is nonzero at one, giving the stated order.

For the pairing take a second set of parallel meridians slightly farther into the drilled region. The row relation at $v$ bounds the filling disk together with $m_v$ copies of the punctured lifted spanning disk, using the peripheral annuli for the chosen representatives. This chain meets only the second meridian at $v$ in the chosen sheet, algebraically $\pm m_v$ times. In fact the meridian detects the longitude at $v$, while the boundary traces at all other lifts are meridional and can be made disjoint from their parallels. Use the collar of each tube, with the relation representatives closer to the filling torus than the test parallels. Therefore, before reduction modulo $R$, a matrix of fractions for (1) is
$$
A_\xi^{-1}\operatorname{diag}(\pm m_v).
$$
To see this directly, take adjugate combinations of the row chains to bound the determinant times each meridian. A Laurent row pairing trivially thus becomes integral over $R$ after multiplication by $A_\xi^{-1}$, since the diagonal entries are rational units. It already belongs to the relation module. This proves the lemma, including when the cover is disconnected.

## 3. What happens under actual recutting

In $M_S$ start with the disjoint $P'_i$ and their common exterior. Between different banks the linking pairings are precisely the old $L_{ij}$. Indeed one can represent the classes on the interfaces by surjectivity from boundary homology. If a bounding chain for one such cycle is cut by the bank boundaries, each trace that bounds in an old bank bounds in the corresponding new one by the common homology kernels. Take the test cycle slightly outside the banks, so replacing these chain pieces does not alter the intersection. This is the same marked argument as in [R833 on central linking](poincare-r03-seat4-R836-the-actual-central-comparison-preserves-every-central-pair-linking-number-through-homology-equivalent-private-bank-replacements.md).

Use actual disk compressions of the interfaces. At every stage let $N_i$ be the union of all current pieces of label $i$. The other label is the common exterior, which can also become disconnected. Each port separates an $i$ piece and an exterior piece. Transfer a disk neighborhood from a side carrying a proper compression disk to the opposite side, giving the latter a two-handle. This cuts the first side along the disk. Keep sphere ports. Only one $N_i$ changes, and the ambient manifold stays fixed.

For any of these $N_i$, $H_1(N_i;\mathbb Z)$ is free abelian, of rank the total genus of its boundary. Indeed, cutting the integral homology sphere along that boundary gives an isomorphism from boundary first homology to the sum of the two sides' first homologies. Each side contributes half the rank by duality. This works also with several components, by applying the half-rank statement to each component.

Carry along a polynomial on this lattice with the following property for **every** integral character $\xi$ of $N_i$.

> The torsion $T(N_i)$ for this character has a submodule of order $F_{i,\xi}$ up to units, on which (1) has zero left radical.

This holds initially by Lemma 2. We do not need the entire torsion to keep this order, and the submodule may depend on $\xi$.

**Receiving a two-handle.** The map from old to new first homology is a quotient by the attaching class, possibly zero. This class pairs to zero with every other bank since it bounds the transferred disk disjoint from them. Thus the quotient rule gives the actual new linkings, by representing classes in the old region. Project the exponents. Each new character pulls back to an old one, and the linked torsion submodule injects into new torsion. Indeed its pairings remain the same by the chain formula. Any element killed would pair trivially with the whole submodule. The image therefore still has the required order and zero left radical.

**Cutting along a disk.** Now the new first homology is a direct summand of the old, with rank loss zero or one. Reattaching a one-handle recovers the old bank. The new linkings are restrictions. For every old character the map of the cut cover into the old cover is an isomorphism on torsion and preserves the pairing. In fact the relative complex of the reattachment has just one free $R$-generator in degree one up to homotopy. Hence the first homology map is injective with torsion-free cokernel. This includes a disk separating the bank.

Here is the point requiring **all** characters. Write $H'$ for the new lattice in the old lattice $H$. If it is proper, let $z:H\to\mathbb Z$ be a primitive projection with kernel $H'$. Fix an integral character $\eta$ separating the finitely many distinct exponents of $F_i$. Such a choice avoids finitely many proper rational hyperplanes. All the characters
$$
\eta+nz,\qquad n=1,2,\ldots
$$
give the same character on $H'$. Consequently the orders $F_{i,\eta+nz}$ all have bounded breadth, since the old torsion is isomorphic to the torsion for that **one fixed** character on the cut bank. Over $R$ the breadth of a torsion module order equals its dimension over $\mathbb Q$, by decomposition into cyclic modules. The breadth is the largest exponent minus the smallest.

For any two distinct exponents of $F_i$, their values under $\eta+nz$ coincide for at most one $n$. Thus for all sufficiently large $n$ there is no cancellation. If two exponents have different $z$ values the breadth tends to infinity. All $z$ values are therefore equal, and by symmetry they are zero. Hence the entire support is contained in $H'$. This proves exactly the restriction rule. Every new character extends over $H$, so the torsion property for the retained polynomial follows by the isomorphism above.

No assumption that a single probe knot can traverse several components of an outside region is used. The argument works with the character of the bank itself.

## 4. Termination, uniqueness and the surfaces

The actual recutting terminates. The sum over positive-genus ports of $2g-1$ drops strictly at each compression. If none can be compressed, each positive-genus port injects on both adjacent sides by the Loop Theorem, then into the entire manifold by the graph-of-groups normal form. This includes all descendants of each marked interface. The sum of their genera at label $i$ is the final homology rank, bounded above by $g_i$.

For the algebraic algorithm it remains to prove order independence, since actual compressions need not make all algebraically possible reductions. Every nontrivial algebraic step reduces total dimension. Any two choices have a common further reduction, allowing equality up to the natural isomorphisms.

* At different labels the operations commute. A restriction or quotient elsewhere cannot invalidate a previously available common kernel.
* For two restrictions at the same label take the intersection. For two quotients take the quotient by the sum of the two kernels.
* For a restriction to $U\subset V_i$ and a quotient by $K\subset V_i$, the common outcome is $U/(K\cap U)$, naturally the image of $U$ in $V_i/K$. The projected support is contained in this image, and $K\cap U$ still pairs to zero. The polynomial on the common outcome is identical by collecting projected coefficients.

Induction on dimension now shows that every complete sequence has the same final result up to isomorphism. The proof also works for the tensor version since a symmetric tensor with image in $U$ belongs to $\operatorname{Sym}^2 U$. Every polynomial reduction is legal for its tensor, and the tensor changes by the specified rule. Thus its terminal dimensions are at most the polynomial dimensions label by label.

The actual recutting in §3 performs allowed reductions or dimension-preserving identifications. Continue algebraically from its terminal dimensions. They must be at least $d_i$ for every $i$. The surviving positive-genus ports therefore prove Theorem 1. For the three-site test, if a family reduces to zero then so does every subfamily with the corresponding restricted linking data. Simply omit the steps at absent labels. Thus one may test maximal sets with at most three distinct sites.

## 5. Walks, including repetitions

Extend each $B_{ij}$ to the whole direct sum of the spaces by zero on every summand other than $V_j$. Under a restriction, the reduced direct sum contains the images of **all** these maps, and the reduced maps are their restrictions. Under a quotient the removed subspace is killed by every map and the maps descend. Both assertions follow from $B_{ij}=C_i L_{ij}$ with $L_{ij}$ taking values in $V_i^*$.

If $r$ strict steps reduce a system to zero, every product of at least $r$ maps vanishes. For a first restriction, one application lands in the smaller system. For a first quotient, $r-1$ applications land in the kernel and one more kills it. This proves the claim by induction, with $r\le D$. In particular every positive-length closed walk gives a nilpotent endomorphism by repetition, hence has zero trace. The argument for arbitrary lengths is checked in [Lean](BranchCompression.lean).

Conversely if a nonzero tensor system is terminal, all its $C_i$ on positive-dimensional spaces are invertible. Every nonzero vector in one of these spaces has nonzero image under some outgoing map since their common kernel is zero. Iteration gives nonzero products of arbitrary length. These also lift to nonzero products before the reductions. This characterizes complete tensor reduction by vanishing of products of length $D$ when $D>0$. The full polynomial test can be strictly stronger.

## 6. Lower bounds on the surviving total genus

Both reductions have the following inheritance property. At any stage, every subfamily meeting at most three sites still reduces to zero. Indeed the steps taken on the entire family up to that point also give legal steps on this subfamily after skipping absent labels. It originally reduced to zero, so uniqueness gives the assertion. In particular we can apply the walk test to the surviving matrices on any three sites.

**Six.** In a nonzero terminal system start with any positive-dimensional label. For the chosen labels sum the ranks of their maps to all the **other chosen** dual spaces by mutual linking. The initial sum is zero. If some map has a nonzero kernel, add an outside label pairing nontrivially with one kernel vector. This is possible because the full system is terminal. The rank at the selected label increases by at least one and the new label contributes at least one. No other rank decreases.

Stop when every map is injective. This nonempty subfamily is already terminal on its own, since the support condition was unchanged. By inheritance it has at least four distinct sites. The rank sum, now its total dimension, is at least twice the number of additions, hence at least six. This works for either version of the test.

**Seven.** A nonzero trace on a four-cycle stays unchanged under all reductions. In a restriction each extended letter has image in the retained subspace, and in a quotient each letter kills the removed subspace. In both cases the trace of a nonempty product is preserved by block triangularity. Use the terminal tensor system.

Suppose two positions on the cycle have semidefinite $C_i,C_j$, of either sign. Connect them along the shorter part of the cycle. Put $P=L_{ij}$ for a single edge and $P=L_{ik}C_k L_{kj}$ for two edges. The closed walk taking this path out and back meets at most three sites. Therefore
$$
\operatorname{tr}(C_i P C_j P^t)=0.
$$
Up to sign this is the squared Frobenius norm of $|C_i|^{1/2}P|C_j|^{1/2}$. Hence $C_i P C_j=0$, making the original four-cycle trace zero. This is a contradiction. At least three forms must be indefinite, each needing two dimensions, and the fourth needs at least one. The argument also works on the initial system. By the fourth-degree formula in the branch comparison, a discrepancy needs at least one such surviving trace.

Both numbers can be attained in the algebra tests. Use four distinct sites. For six, take a path with dimensions $(1,2,2,1)$. For seven, take a four-cycle with dimensions $(1,2,2,2)$. At the two-dimensional vertices use the three-edge form of §7 below, and at each one-dimensional vertex use the cancelling pair with unit weights and diagonal, giving $(1)$. Along each directed path or cycle edge link the last coordinate of the tail to the first coordinate of the head with value one. Use transposes for the reverse blocks. The full data are terminal. Any proper subset reduces to zero, by deleting isolated vertices and successively quotienting at two-dimensional ends of the remaining paths. Keeping just one coordinate of the three-edge polynomial gives one. In the six-dimensional case the walk out and back along the path has trace one. In the seven-dimensional case the four-cycle has trace one. No geometric sharpness is assumed.

## 7. Tests that distinguish the conclusions

These are signed algebra tests. We make no claim of geometric realization.

**A repeated walk matters.** Take two banks with cross-linking the identity and
$$
C_1=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad C_2=I_2 .
$$
The first is the three-edge example of [the Alexander note, §7](alexander-forms-of-clasp-branches.md). The second is obtained from two cancelling pairs of edges from vertex 0 to vertices 1 and 2 respectively, with all weights and diagonal entries one. The two-step closed walk has trace zero. Its square has trace two. These cannot be the actual joint data of two such branches.

**Full polynomials can detect more.** Take four copies at distinct sites of a rank-two branch with four vertices $0,1,2,3$, positive internal edges
$$
01,\ 01,\ 02,\ 23,\ 23,
$$
all weights one, and full diagonal $(4,1,4,1)$. Use the first edge of each parallel pair in the tree together with $02$. With $X,Y$ the other two edge variables, the two pair determinants are $2-X-X^{-1}$ and $2-Y-Y^{-1}$. Expansion at the bridge gives
$$
F=1-(2-X-X^{-1})(2-Y-Y^{-1}).
$$
Every $C$ is zero. Set $L_{j,j+1}$ equal to the two-by-two matrix with sole nonzero entry one in position $(2,1)$, cyclically modulo four using matrix positions numbered from one. Use transposes in the other direction and zero between opposite banks. On any proper nonempty subset of sites, an end bank of a remaining path can be quotiented by at least one coordinate. Its polynomial becomes one, and restriction removes it. Repeat to get zero. With all four sites, all supports span both directions and all common kernels are zero. Thus the polynomial dimensions are $(2,2,2,2)$, while the tensor dimensions are $(0,0,0,0)$.

## 8. Reproduction

[The exact checker](check_branch_interfaces.py) uses [the branch matrix module](check_branch_alexander.py) and, for the example walk tests, [the trace checker](check_branch_contractions.py) in the same directory. Supply a JSON object with a list of site labels, a list of signed branches in that module's input format, and the symmetric linking matrix in concatenated fundamental cycle bases. Diagonal linking blocks are ignored. The default uses a subset expansion of the Laurent determinant, which may be expensive on large graphs. The quadratic option uses only matrix inversion and exact linear algebra.

~~~sh
python3 research/check_branch_interfaces.py
python3 research/check_branch_interfaces.py --example higher > /tmp/branches.json
python3 research/check_branch_interfaces.py --input /tmp/branches.json
python3 research/check_branch_interfaces.py --input /tmp/branches.json --quadratic
lean research/BranchCompression.lean
~~~

The checker verifies maximal three-site subsets before reporting the full dimensions. Use `--trace` to see the moves. The tests include the examples in §§6–7, 162 one-variable substitutions checked against direct permutation expansion, and 120 abstract systems with randomized orders of reductions in both versions. Lean 4.19 with Std checks the product bound for abstract restrictions and quotients. The signed graph interpretation, torsion comparison and surface conclusions are mathematical proofs for independent review.
