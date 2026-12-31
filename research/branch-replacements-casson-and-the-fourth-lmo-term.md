# Branch replacements, Casson invariance and the fourth LMO term

Consider the [active central block of R832](poincare-r03-seat4-R835-every-actual-minimum-clasp-graph-has-a-unique-active-central-block-with-at-least-four-vertices-in-the-mixed-prime-allocation.md) in a pure rational planar disk-bounding chart of the hypothetical closed oriented irreducible simply connected nonstandard source $Q$. Meridian degrees are nonzero, and the supplied disks meet in clasps without triple points. The order of the active block is **arbitrary**. A site is an attachment vertex of that block. Index the connected components off the block by $i$, with attachment site $v(i)$. For a set $S$ of those components let $M_S$ be the result of capping all their page rims, keeping all other original meridians. Write $M_\varnothing=Q$.

The [central comparison of R833](R833-nonperiodic-central-monodromy-IHS-and-graph-locality.md) gives integral homology spheres with the original central linking numbers. We prove the following additional restrictions on the closed comparisons, including the simultaneous operation at every site.

**Theorem 1.** Every $M_S$ has Casson invariant zero. Its LMO invariant agrees with that of $Q$ through **degree three**. Here a closed diagram with $2d$ trivalent vertices has degree $d$. This gives equality with $Q$, without assigning numerical values to the second or third degrees of $Q$.

There is also a relative conclusion. Select any set $R$ of central roots. Start after operating all branches attached to $R$, and optionally some others. Add any further whole branches away from $R$. The exteriors of the roots in $R$ compare by a boundary-identical map inducing isomorphisms on integral homology in all abelian covers. Perform any identical new fillings on these marked roots on both sides. If the results are rational homology spheres, their oriented **Casson–Walker invariants agree**.

**Theorem 2.** The fourth-degree difference is determined by pairwise linking of cycles in the old branch handlebodies and one quadratic form per branch. For $S$ it is a fixed nonzero diagram times the sum, over four distinct sites, of the cycle traces in (2) below. In particular a discrepancy requires a four-cycle of nonzero interbranch linking pairings on four distinct sites, with at least two **indefinite** local forms. Agreement continues through degree four if every branch handlebody has genus at most one.

We do not assume that the branch replacements at more than three sites preserve $Q$ as a manifold. All arguments use the marked maps on the given banks. The first theorem uses only the first internal degree of the local LMO functor, besides its functoriality and normalizations. The fourth-degree formula uses a separate tree calculation in §4.

## 1. Inputs and marked maps

Write $P_i$ for the disjoint handlebody neighborhoods of the component disk systems, and $P_i'$ for their actual page surgery replacements. The following three properties suffice for the closed results.

* $P_i$ and $P_i'$ have the same marked boundary. There is a map $f_i:P_i'\to P_i$ equal to the identity there, inducing an integral homology isomorphism.
* All the $P_i$ sit disjointly in the same oriented integral homology sphere $Q$.
* Every subcollection meeting at most three distinct sites gives the same oriented $Q$.

For the first property use the [marked maps of R833](poincare-r03-seat4-R836-the-actual-central-comparison-is-an-integral-homology-sphere-with-exactly-its-attachment-roots-nondisk-bounding-and-genuine-marked-degree-one-maps-to-their-single-site-source-exteriors.md). The inclusion of the drilled region into $P_i$ kills all operated meridians and longitudes using the supplied disks. It extends over the surgery solid tori since the meridian images are nullhomotopic and $\pi_2(P_i)=0$. Each individual switch preserves $Q$ by R832. For the unchanged exterior $U_i$ the Mayer–Vietoris maps
$$
H_1(\partial P_i)\ \longrightarrow\
 H_1(P_i)\oplus H_1(U_i),\qquad
H_1(\partial P_i)\ \longrightarrow\
 H_1(P_i')\oplus H_1(U_i)
$$
are integral isomorphisms compatible with $f_i$. Second homology of each bank vanishes by the fundamental class map onto the interface class. This proves the first property and makes the pair an integral Lagrangian-preserving replacement, meaning the two kernels from boundary homology to bank homology coincide. Gluing the maps proves every $M_S$ an integral homology sphere.

For the third property omit the indicated sites in the [mixed prime allocation](poincare-r03-seat4-R835-the-actual-mixed-prime-allocation-extends-to-small-seifert-comparisons-by-the-real-horizontal-interface-cycle-obstruction.md). Each selected branch is a whole component of the operated graph there. Its individual completion is $Q$. Consequently it is inactive and its comparison summand is $S^3$ by prime cancellation. The oriented mixed formula gives $Q$ for every combination of those branches. See also the [simultaneous comparison, §1](poincare-r03-seat4-R836-a-genuine-graph-manifold-central-comparison-forces-every-up-to-three-attachment-site-cap-link-to-be-globally-local-and-classical-graph-manifold-in-the-same-source.md). This uses the oriented prime assignments for all mixed completions.

## 2. A degree bound for the alternating sum

Let $Z(M)$ be the normalized LMO invariant. Write $[Z]_d$ for its component in closed degree $d$. For a set $U$ of banks define
$$
D_U Z=\sum_{V\subseteq U}(-1)^{|U|-|V|}Z(M_V).
$$
We claim that
$$
[D_U Z]_d=0\qquad\text{if }d<|U|. \tag{1}
$$

We give the details because the usual leading splitting formula alone, applied to $|U|$ general Lagrangian-preserving pairs, only counts one internal vertex per pair. Use the [Cheptea–Habiro–Massuyeau LMO functor, Lemma 4.12 and Theorem 4.13](https://arxiv.org/abs/math/0701277) and [Massuyeau's splitting formulas, §§2 and 4](https://arxiv.org/abs/1309.4565). The internal degree of a Jacobi diagram is its number of trivalent vertices, even on cobordisms with external legs. Choose for each old handlebody a standard parametrization extending over it, and give the replacement the same boundary parametrization. Both are Lagrangian cobordisms from the genus of the handlebody to zero. Use identical parenthesizations.

The connected closed manifold $N_i=(-P_i)\cup_{\partial}P_i'$ maps to $P_i$ by the identity together with $f_i$. The map induces an isomorphism on $H_1$ by Mayer–Vietoris. Indeed the two bank groups in degree one are identified along the common surjective boundary image. All degree-one cohomology classes of $N_i$ thus come from $P_i$ and its triple cup product vanishes.

Let $B_i=\widetilde Z(P_i')-\widetilde Z(P_i)$ in the functor notation. Each side is group-like with constant one, and has no struts since all its colors are top colors. The internal-degree-one difference is zero by the triple-cup calculation, Massuyeau, Lemma 4.4. Hence every term of $B_i$ has at least two trivalent vertices.

Remove a ball from the common exterior and run disjoint tubes to the marked banks as in Massuyeau, (4.4). This gives the same outside cobordism for every choice of replacements. The exact multilinear identity immediately before (4.5) composes the tensor product of the $B_i$, $i\in U$, with the outside functor. If all banks have been separated at once, retain the unchanged factors $\widetilde Z(P_j)$ for $j\notin U$. Tensor product is disjoint union with relabelling. Composition glues the matching univalent legs and preserves the sum of the internal degrees. Thus $D_U Z$ starts in internal degree at least $2|U|$, proving (1).

By ordinary inclusion and exclusion,
$$
Z(M_S)-Z(Q)=\sum_{\varnothing\ne U\subseteq S}D_U Z .
$$
Each term supported on three or fewer sites is zero in all degrees by §1. Every remaining term starts in closed degree at least four by (1). This proves the closed equality in Theorem 1. In degree one the LMO invariant is a nonzero fixed multiple of Casson times the theta diagram, by Cheptea–Habiro–Massuyeau, Proposition 8.24. Casson vanishes on $Q$ by the empty irreducible representation count.

## 3. Relative version after further root fillings

Let $X$ be the exterior of the selected roots in the starting homology sphere of Theorem 1. For any old bank $P_i$ still to be operated, $H_1(P_i)\to H_1(X)$ is zero. To see this take any cycle in $P_i$. The original disk of each selected root misses $P_i$. In the banks already changed, replace the pieces of that disk by integral chains with the same boundary, as in [R833 on central linking](poincare-r03-seat4-R836-the-actual-central-comparison-preserves-every-central-pair-linking-number-through-homology-equivalent-private-bank-replacements.md). More explicitly, each such trace cycle consists of interface arcs or circles and possibly root arcs, all in the common drilled portion on which the map is inclusion into the old bank. The cycle bounds in the old bank and hence in the new bank by the integral isomorphism of §1. The resulting chain still misses $P_i$. All root linking numbers of our cycle vanish, and these coordinates identify $H_1(X)$ with the free meridian group.

Gluing $f_i$ to the unchanged region gives the comparison from the new exterior to $X$. Every abelian cover restricts on the banks to copies of the banks themselves, on both sides. The lifted maps induce integral homology isomorphisms by Mayer–Vietoris with direct sums over the sheets. This includes the full Alexander modules, equivariantly. The same argument applies after any corresponding further fillings, since the covers restrict through the exterior and the map fixes the filling tori.

For the Casson–Walker statement fix one remaining bank $P_i$. In the alternating difference for this single change the only terms of internal degree two come from $B_i$ in degree two composed with the outside **struts alone**. In Massuyeau's (2.3) and §4.4 these are the exponential of half the framed linking matrix of the auxiliary bottom tangle. For a closed comparison one pairs all the legs. In particular the answer depends on the ambient manifold only through that framed matrix. This holds for rational homology spheres as well, with internal degree two equal to Walker's invariant times the theta diagram divided by four in the normalization on p. 3 of the splitting paper.

Choose the same ball, tube and parametrization before and after surgery on the marked roots, avoiding their tubes. The auxiliary curves are the parallels of the chosen handlebody generators, with the closing paths along the auxiliary tube. The standard old parametrization fills the auxiliary handlebody back by the old $P_i$. The closing paths run out and back along the tube, so in $X$ these curves are homologous to cycles in $P_i$. They bound in $X$. Their mutual and framed self-linkings therefore do not change under any marked root fillings producing a rational homology sphere, by computing with the same bounding chains. Equivalently all entries of the linking correction with the surgery link are zero. The single-change difference in Walker's invariant agrees with its difference before these extra surgeries, which is zero by §2. Iterate over the remaining banks. All intermediate filled manifolds have the same homology by the relative bank equivalences. This finishes Theorem 1.

## 4. The first local term has only a theta and a two-legged diagram

For the remainder take rational coefficients. Let $V_i=H_1(P_i;\mathbb Q)$. By group-likeness and equality through internal degree one, the internal-degree-two difference $B_i^{[2]}$ is a sum of **connected** diagrams. Indeed the disconnected part in that degree is the half-square of the common first term. There are three possible connected shapes up to antisymmetry, namely a four-legged tree, a two-legged bigon and a closed theta. A tadpole is zero by antisymmetry. We now exclude the tree, using the actual map to the old handlebody.

Embed the standard $P_i$ in the interior of a product $F\times I$ where $F$ is orientable with one boundary component, so that $V_i\to H_1(F;\mathbb Q)$ is injective. A neighborhood of a bouquet of independent loops in a sufficiently large surface thickening suffices. Replace $P_i$ by $P_i'$ with the given marks. The resulting manifold $C$ is a homology cylinder since the glued map back to the product induces an integral homology isomorphism and is the identity on the ends.

Both end maps on fundamental groups induce the *same* isomorphism on each lower central quotient. In fact either one has a left inverse there, given by the map to the product. It is onto since its image generates on abelianization. In a nilpotent group such a subgroup generates the whole group, as the successive lower central factors are generated by iterated commutators of lifts of abelian generators. Hence the action of $C$ on all nilpotent quotients is trivial. The tree reduction of the LMO homomorphism of $C$ is therefore the identity by [Massuyeau, *Infinitesimal Morita homomorphisms*, §3.3 and Theorem 5.13](https://arxiv.org/abs/0809.4629). This is the homology-cylinder statement with fixed markings on both ends.

Compare the cylinder and the product by the same exact composition as in §2, now with the exterior cobordism of this embedding. In internal degree two the difference again uses just $B_i^{[2]}$ and the struts on the other side. Remove the common exterior strut part. A four-legged tree can only come from a four-legged tree with **none** of its legs paired internally. The remaining leg coloring is induced by $V_i\to H_1(F;\mathbb Q)$. This is the strut computation of Massuyeau, splitting paper, (4.7)–(4.8) and pp. 15–16. It applies here to the first surviving internal degree by the exact composition before (4.5), simply keeping degree two instead of one. In particular a new strut contracting two legs would produce a loop, and an outside diagram with a trivalent vertex would exceed the degree. The map on tree colors is injective by using a linear left inverse on every leg. The cylinder tree difference vanishes, so the original four-legged tree vanishes as well.

Let $b(u,v)$ be the diagram with two trivalent vertices joined by two edges and one external leg at each, colored by $u,v$. Order the half-edges at both vertices as external leg, first edge, second edge. The simultaneous interchange of the edges has sign $+1$, and $b(u,v)=b(v,u)$. Denote by $\Theta$ the result of joining its two legs. In a basis of $V_i$ the remaining difference can be written
$$
B_i^{[2]}=h_i\Theta+\sum_{p,q} D_i^{pq} b(e_p,e_q)
$$
with $D_i$ symmetric. Pairing the two legs using a symmetric matrix $J$ contributes $\operatorname{tr}(D_i J)\Theta$. This also detects the symmetric tensor since all such pairings determine it and $\Theta\ne0$.

## 5. Measuring the local form by ordinary Alexander polynomials

For an integral functional $\xi$ on $H_1(P_i)$ choose a knot $K$ outside $P_i$ whose linking with the cycles in $P_i$ is $\xi$. Meridians to a basis of handles and band sums of their parallel copies suffice. Denote by $K'$ the untouched knot in the singly replaced manifold $M_{\{i\}}$. Put
$$
q_i(\xi)=\frac12\left(\Delta_{K'}''(1)-\Delta_K''(1)\right)
$$
using symmetric Alexander polynomials taking value one at $1$. This depends only on $\xi$ and is a quadratic form. Let $C_i$ denote its symmetric matrix, so $q_i(\xi)=\xi^t C_i\xi$ for a column of evaluations on the chosen basis.

Here is the verification and normalization. Write $[Z(M)]_1=\kappa\lambda(M)\Theta$ on integral homology spheres with $\lambda$ normalized to have $+1$ surgery increment $\Delta''(1)/2$. This fixes one nonzero scalar $\kappa$ including the orientation convention for $\Theta$. Perform $+1$ surgery on $K$ and $K'$ using the same mark. The framing agrees since the bank map is a relative homology equivalence on the knot exteriors. The change in the single-bank difference of Casson invariants is $q_i(\xi)$ by the [Casson–Walker surgery formula, Wu, Proposition 2.3](https://msp.org/gt/2011/15-2/gt-v15-n2-p15-s.pdf), after multiplying the invariant in that proposition by $-1/2$ to use the stated increment. On the strut side the framed matrix of §3 changes by $-\xi\xi^t$, the linking correction for $+1$ surgery, since the auxiliary parallels represent the chosen basis. Thus
$$
\kappa q_i(\xi)=-\xi^t D_i\xi,\qquad D_i=-\kappa C_i.
$$
This proves the claim. The forms can be measured with just $g_i(g_i+1)/2$ tests for $g_i=\dim V_i$, using the coordinate functionals and their pairwise sums. These probes may each be taken to bound a disk originally, by pushing a meridian disk boundary to the outside or using a boundary band sum of two such disks. The probes need only avoid the bank under test.

## 6. The cycle calculation

For $i\ne j$ let $L_{ij}$ be the rectangular matrix of linking numbers between the chosen bases in $P_i$ and $P_j$, so $L_{ji}=L_{ij}^t$. For any cyclic order of distinct indices of length $s\ge2$ define
$$
t(i_1,\ldots,i_s)=
\operatorname{tr}\left(C_{i_1}L_{i_1i_2} C_{i_2}L_{i_2i_3}
\cdots C_{i_s}L_{i_si_1}\right). \tag{2}
$$
This is independent of bases, cyclic starting point and direction. In fact changing bases by matrices $U_i$ takes $C_i$ to $U_i^{-1}C_iU_i^{-t}$ and $L_{ij}$ to $U_i^t L_{ij}U_j$ using the respective changes. A zero-rank bank gives zero in any such trace.

Let $\mathcal R_s$ be the closed diagram made of $s$ copies of the oriented two-legged bigon joined in a ring. It is nonzero. With a Euclidean orthonormal basis for the three-dimensional Lie algebra with bracket the cross product, the invariant metric contracts edges by the Kronecker tensor and the vertex weight is the alternating tensor. This respects antisymmetry and IHX by the bracket and Jacobi identity. A bigon evaluates to $2\delta_{ab}$, hence a ring to $3\cdot2^s$. The same test gives $\Theta$ weight six.

For a set $U$ of $s$ banks the term $[D_U Z]_s$ comes entirely from $B_i^{[2]}$ for every $i\in U$ and the exponential of the outside linking struts. Each pairing of labeled legs contributes the product of the corresponding matrix entries. The exponential factorial and factors of two cancel the ordering and end choices of the struts. The off-diagonal blocks of the framed matrix are exactly $L_{ij}$ by the final computation of Massuyeau, splitting paper, §4.4.

At a bank with no leg paired to another bank, the sum of the local theta term and the internally paired bigon is zero by the single-bank degree-one comparison. The same outside matrix may be used for all subsets, keeping the unchanged factors at degree zero. Thus all remaining contractions have exactly two external legs per bank, both paired to other banks. Their graph on the bank labels is a disjoint union of cycles, allowing a double edge as a cycle of length two.

For a double edge the two pairings give $2\kappa^2 t(i,j)\mathcal R_2$. For a cycle of length $s\ge3$, each of the $2^s$ choices of which leg to send to the next bank gives the same trace and the same diagram. Its contribution is $(-2\kappa)^s t(i_1,\ldots,i_s)\mathcal R_s$ for that unoriented cycle. Products over disjoint cycles use disjoint union of the diagrams. Since every pair and triple gives the original oriented $Q$, the mixed terms with $s=2,3$ vanish. Thus
$$
t(i,j)=0,\qquad t(i,j,k)=0 \tag{3}
$$
for every such tuple of distinct banks, even across different sites.

At $s=4$ two disjoint double edges give zero by (3). Only the three unoriented Hamiltonian cycles on a four-set remain. By (1) and the full agreement on up to three sites, the exact result is
$$
[Z(M_S)-Z(Q)]_4
=16\kappa^4\mathcal R_4
\sum_{\substack{U\subseteq S,\ |U|=4\\ |\{v(i):i\in U\}|=4}}
\ \sum_{\text{unoriented cycles on }U} t(\mathrm{cycle}). \tag{4}
$$
For each four-set with a repeated site its own inner sum must be zero by §1. The same computation works for more banks at their first possible mixed degree. If every proper subset of $U$ gives $Q$, disconnected contributions vanish by induction on the cycle subsets. Only the Hamiltonian sum remains for $|U|\ge3$.

Finally suppose $C_i,C_j$ are semidefinite, allowing either sign and singular matrices. Choose signs to make both positive semidefinite. Up to sign the pair trace in (3) is the squared Frobenius norm of $|C_i|^{1/2} L_{ij}|C_j|^{1/2}$. Thus $C_iL_{ij}C_j=0$, and no contributing cycle can use this adjacency. A four-cycle with no adjacent semidefinite pair has at least two indefinite vertices. Each needs rank at least two. This proves Theorem 2.

## 7. Test data

A purely algebraic example shows why (3) alone does not imply the four-cycle condition. Use four distinct sites of respective ranks $2,1,2,1$, indexed $0,1,2,3$. Set
$$
C_0=C_2=\begin{pmatrix}0&1\\1&0\end{pmatrix},
\quad C_1=C_3=(1),\quad
L_{01}=L_{21}=\binom{1}{0},\quad L_{03}=L_{23}=\binom{0}{1}.
$$
Use transposes for reverse pairs and zero for other blocks. Each two-cycle uses an isotropic line at a rank-two vertex. Every triangle has a missing edge. The cycle $0123$ has trace one and the other two four-cycles vanish. This is a test for the formula, with no geometric realization asserted.

[The exact checker](check_branch_contractions.py) computes (2)–(4) up to the common fourth-degree diagram factor. It also enumerates all connected leg pairings directly for sets of two, three and four banks, finding respectively 2, 8 and 48. It verifies the trace multiplicities, reversals and changes of basis on 100 deterministically generated systems of each size. These tests concern the contractions only. The LMO, surgery and topology arguments above are mathematical proofs.

~~~sh
python3 research/check_branch_contractions.py
python3 research/check_branch_contractions.py --example > /tmp/branch-forms.json
python3 research/check_branch_contractions.py --input /tmp/branch-forms.json
~~~

The JSON fields are the site labels, the matrices of the local forms, and the symmetric linking matrix in the concatenated bases. Diagonal linking blocks are ignored. Use integers or quoted fractions. Omit rank-zero banks. A nonzero fourth-degree sum obstructs an oriented identification with $Q$ for the given collection. A zero result alone is insufficient to recover that identification.
