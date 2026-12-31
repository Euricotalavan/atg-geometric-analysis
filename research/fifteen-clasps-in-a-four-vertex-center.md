# Fifteen clasps in a four-vertex center

Use the setting and notation of [Compatible active components, §§1–5](compatible-active-components-and-treewidth.md). In particular $Q$ is hypothetical, closed, orientable, irreducible, simply connected, of genus $G\ge3$ and nonstandard. Take an actual pure rational planar chart with no zero meridian weights, with individual spanning disks in clasp position and active central block on exactly four vertices $B$. Count every physical clasp separately.

**Theorem.** Subject to the mixed allocation and instanton inputs specified below, at least **15** clasps have both ends in $B$. In particular
$$
\beta(\Gamma[B])\ge12,\qquad
\beta(\Gamma)\ge4G+12,\qquad
|E(\Gamma)|\ge b+4G+11 .
$$
For $G=3$ the total rank bound is 24. No minimum over presentations is needed. At exactly 15 the four tests below leave twelve signed linking patterns up to relabelling and simultaneous sign reversal. They are necessary candidates only.

The argument uses different marked manifolds for two purposes. Capping at **one attachment site** gives a nonlocal knot in a copy of $Q$. Capping at **all four sites** gives the matrix for the individual pants targets. We do not identify the latter source with $Q$.

## 1. Four nonlocal surgery descriptions

Orient each binding so its meridian has positive page degree $m_i$. Write $z_{ij}$ for the original signed linking numbers, $\mu_i,\lambda_i$ for meridian and preferred longitude. The page rim up to sign is
$$
s_i=c_i^{\rm old}\mu_i-m_i\lambda_i,\qquad
c_i^{\rm old}=\sum_{j\ne i}m_j z_{ij}.
$$
With this convention the rims sum to zero. By the companion proof every central pair has a physical contact. At each $x\in B$ the graph $H_x$ consisting of $x$ and the branches hanging at $x$ has rank at least $G$, and $m_x=1$. Put
$$
c_x=\sum_{i\in B-\{x\}}z_{xi},\qquad
M_{xx}=c_x,\quad M_{xi}=-z_{xi}\quad(i\ne x,\ i\in B).
$$

Cap the hanging branches at $x$ alone. The companion §5 gives a copy of $Q$ in which the surviving knot $J_x$ at $x$ lies in no ball. The other cores retain their original disks, hence also their linking numbers with $J_x$ by intersection with those disks. Among them only the other central vertices can link $J_x$. The page degree of the present preferred longitude is therefore $c_x$. The additional page cap at $x$ is exactly integral surgery with coefficient $-c_x$ in this copy of $Q$. Its exterior is irreducible since any sphere in the exterior bounds a ball in $Q$ and the ball cannot contain $J_x$. A compressing disk would have longitudinal rim by homology and give a spanning disk, also impossible.

Denote by $Y_x$ the full comparison leaving just $B-\{x\}$ uncapped by page rims, with the original meridians on these three. In the comparison omitting those three labels, $H_x$ is active. Each other operated component is a hanging branch whose individual completion is $Q$, so it contributes only $S^3$ by mixed prime allocation. Thus the surgery just described gives $Y_x$, up to orientation. This step uses actual homeotypes, including the possibly degenerate Seifert cases.

Now page-cap every noncentral label, retaining the four central meridians. The result $L$ is an integral homology sphere. Indeed the matrix of relations among the filled meridians separates into the individual hanging branches, since distinct branches have zero linking. Each diagonal block has determinant $\pm1$ because that individual filling gives $Q$. Before imposing central meridians, each branch at $x$ thus has a unique integral elimination. The relations $s_z=0$ there have the solution $\mu_z=m_z\mu_x$ since $m_x=1$ and the only possible link outside the branch is with $x$. After elimination the central relations are precisely
$$
s=M\mu
$$
in the homology of the four-cusp exterior in $L$. This also follows from the general [R833 homology and linking comparison](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0acdd21685dd796bf4f13aa6d45e0f9fdabe38bd/research/R833-nonperiodic-central-monodromy-IHS-and-graph-locality.md). Capping all four rims gives $S^2\times S^1$. The row and column sums of $M$ vanish, so the four principal cofactors agree and have common value $\tau=\pm1$ by the free cyclic cokernel. Equivalently $\tau$ is the signed tree sum of the six central linkings.

## 2. Recovering the three actual slopes

Write $P(u,v,w)$ for the product of pants with a circle, filled along $h+u s_1,h+v s_2,h+w s_3$. Here $h$ is the time circle and $s_i$ are consistently oriented section rims with sum zero. A permutation or simultaneous sign reversal preserves the unoriented homeotype. With $\{x,i,j,k\}=B$ set
$$
n_{xi}=\tau(c_x z_{jk}+z_{xj}z_{xk}).
$$
Then
$$
Y_x\cong P(n_{xi},n_{xj},n_{xk}),\qquad
n_{xi}n_{xj}+n_{xi}n_{xk}+n_{xj}n_{xk}=\tau c_x. \tag{1}
$$

To prove this, delete row and column $k$ from $M$ and put $F=(M_{\widehat k})^{-1}$. Before filling $x$ we have
$$
\mu_a-\mu_k=\sum_{l\ne k}F_{al}s_l,\qquad a\ne k .
$$
The page cap sets $s_x=0$. The new mapping torus is a pants product since a pure pants map is isotopic to the identity when the boundary can rotate. Trivialize respecting the section at one time. Each original meridian has time degree one and hence has form $h+n_{xa}s_a$ on its own boundary torus. These tori inject on homology in the pants product. Comparing coefficients of the independent $s_i,s_j$, with $s_k=-s_i-s_j$, gives
$$
n_{xk}=F_{ij},\qquad n_{xi}=F_{ii}-F_{ij},\qquad n_{xj}=F_{jj}-F_{ij}.
$$
The off-diagonal cofactor gives $F_{ij}=\tau(c_x z_{ij}+z_{xi}z_{xj})$. Changing the deleted vertex gives the other two. The determinant of the $i,j$ principal block of $F$ is $c_x/\tau$ by complementary minors. This proves (1), including $c_x=0$. Compare the actual product markings in [R802, §1](poincare-r03-seat3-R802-an-actual-pure-four-puncture-model-has-an-exact-four-page-restoration-seifert-rank-register-and-a-genuine-homology-sphere-counterexample-to-determinant-only-rank-forcing.md).

A useful diagram for $P(u,v,w)$ has a zero-framed central unknot with three parallel meridional leaves of respective integer coefficients $u,v,w$. In the solid torus outside the center these are three distinct product circle fibres. The zero cap at the center caps the outer section boundary, leaving the pants product with common fibre the preferred longitude of each leaf. The three leaf meridians give the section rims. This fixes the diagram up to overall orientation for what follows.

## 3. Inputs for a nonlocal knot in the source

Write $R$ for the complex dimension of framed instanton homology with trivial decoration. Put $p=|c_x|$, and let $m$ be the signed surgery coefficient after orienting the common target, so $|m|=p$. We will allow either sign in comparisons. Normalize $\Delta(t)=\Delta(t^{-1})$ with $\Delta(1)=1$, and write $A=\Delta''(1)/2$.

* $R(Q)=1$ by [Baldwin–Sivek, Theorem 4.2](https://msp.org/gt/2018/22-7/gt-v22-n7-p13-s.pdf) and the framed Euler characteristic. Also $\lambda(Q)=0$ since the simply connected source has no irreducible representations in the Casson count. In the convention obtained by multiplying [Wu, Propositions 2.3–2.4](https://msp.org/gt/2011/15-2/gt-v15-n2-p15-s.pdf) by $-1/2$, integral surgery on a knot in an integral homology sphere $Z$ gives, for $m\ne0$,
$$
\lambda(Z_m(K))=\lambda(Z)+l(m)+A/m,\qquad
l(m)=-\operatorname{sgn}(m)\frac{(p-1)(p-2)}{24p}.
$$
* For any knot in an integral homology sphere $Z$, the three ranks for $Z,Z_n,Z_{n+1}$ satisfy the triangle inequalities for all $n\in\mathbb Z$. In [Baldwin–Sivek, Theorem 2.27 and the paragraph before (2.6)](https://arxiv.org/abs/1910.13374), take the auxiliary curve empty for odd $n$ and a meridian for even $n$. All three decorations then vanish modulo two. This includes triangles meeting slope zero.
* For a Seifert rational homology sphere with finite nontrivial fundamental group, $R=|H_1|$ by [Alfieri–Baldwin–Dai–Sivek, Corollary 1.4](https://arxiv.org/abs/2010.03800), since a finite nontrivial group is not left-orderable. The cases with base orders $(2,3,5)$ or $(2,2,d)$ for $d\ge2$ below have this property. The orbifold group is finite nontrivial and the pullback over the spherical orbifold cover is a circle bundle on the sphere with nonzero Euler number. Nonvanishing follows from finite first homology, or from the nonzero sum of reciprocals in (1). The sphere itself has rank one.
* We use the project's [R811, §§1–3](poincare-r03-seat3-R811-an-actual-instanton-rank-one-homology-sphere-knot-with-one-integral-minimal-or-next-minimal-surgery-has-a-sharp-casson-moment-genus-gate.md) and [R812 genus-one theorem](poincare-r03-seat3-R812-every-actual-genus-one-knot-with-top-instanton-knot-homology-rank-at-most-two-in-an-irreducible-simply-connected-source-recognizes-the-source-by-marked-gut-and-ball-replacement.md) as inputs. For $p>0$ and $R(Y_x)\le p+2$, genus one would give top instanton knot homology of dimension at most two by R811 §2, hence would recognize the source by R812. Genus zero was excluded in §1. Thus $g\ge2$, and R811 §3 forces
$$
A\ge2g-2\ge2 . \tag{2}
$$
* When $R(Y_x)=p>0$, the [R791 integral genus bound](poincare-r03-seat3-R791-an-actual-integral-homology-sphere-instanton-l-space-knot-with-an-integral-l-space-filling-has-the-sharp-genus-bound-from-the-bent-complex.md) gives $2g-1\le p$. The coefficients of $\Delta$ have magnitude at most one by the general homology-sphere chain of [Li–Ye, Theorems 5.1 and 5.14](https://arxiv.org/abs/2107.11005) and the Euler characteristic, as in [R790, §3](atg_r790_an_actual_nonzero_integral_lens_unknot_surgery_in_a_simply_connected_source_recognizes_it_by_the_general_instanton_chain_and_casson_gate.md). These facts use the actual knot exterior from §1.

## 4. Four exclusions

In the following tests allow any permutation and either global sign on the triple of (1). It suffices for one test to apply at one central vertex.

**A.** Suppose $p\le4$ and some entry has magnitude at most one. A unit entry gives a genus-one gluing by filling down to at most two exceptional fibres. A zero entry gives a connected sum of two genus-one gluings. Indeed a vertical annulus over an arc from that cuff to itself separating the other two cuffs caps to a splitting sphere, leaving one filled solid torus on each side after closing the sphere. By the knot description, $H_1$ is cyclic of order $p$ or infinite cyclic for $p=0$. In the sum case at most one summand is nontrivial, since two coprime finite orders above one have product at least six.

For $p=0$ this gives $S^2\times S^1$, excluded by [R803 on nonseparating spheres in zero surgery](atg_r803_no_actual_zero_surgery_on_a_knot_with_irreducible_boundary_incompressible_exterior_in_a_simply_connected_source_can_contain_a_nonseparating_sphere.md). For $1\le p\le4$ the units modulo $p$ are exhausted by $\pm1$ when $p>1$. Thus the oriented target is surgery on the unknot in the sphere with signed coefficient $m$ or $-m$. It has rank $p$. Comparing Casson–Walker gives $A=0$ or $A=(p-1)(p-2)/12\le1/2$, contradicting (2).

**B.** Suppose the triple is $(2,-3,w)$ and $1\le p\le5$. Delete the variable leaf in the diagram of §2. The remaining chain has determinant of magnitude one and gives the known sphere by genus-one gluing. Its variable knot exterior is Seifert over the disk with orders $2,3$. The meridian filling adds a regular fibre, so the knot is a regular torus fibre in the sphere with these winding orders, a trefoil up to mirror. The surgery coefficient in this sphere is $a=w+6$. Indeed for the variable leaf the preferred longitude in the original diagram represents six times its meridian after imposing the other relations. This also follows by eliminating the $2,-3$ leaves and then the center. Thus $|a|=p$.

The $+1$ target $\Sigma=P(2,-3,-5)$ has rank one by §3. Consecutive triangles on the trefoil give
$$
R(Y_x)\le 1+|a-1|\le p+2 .
$$
The trefoil has moment one. Matching signs $m=a$ give $A=1$, while $m=-a$ gives $A=(p-1)(p-2)/12-1\le0$. Both contradict (2).

**C.** Suppose the triple is $(2,-4,-5)$, so $p=2$. Vary the middle entry $n$. Deleting this leaf gives a genus-one gluing of order three. Write $\mu,\lambda_0$ for the meridian and diagram longitude of the leaf. In the exterior after the other surgeries,
$$
[\lambda_0]=\tfrac{10}{3}[\mu]\quad\text{over }\mathbb Q.
$$
Indeed the two fixed leaves give the center effective coefficient $-1/2+1/5=-3/10$. At $n=-3$ the filling is the same $\Sigma$ as in B, with $\lambda(\Sigma)=1$. The core in $\Sigma$ has peripheral coordinates
$$
\mu_\Sigma=-3\mu+\lambda_0,\qquad
\lambda_\Sigma=-\mu+3\mu_\Sigma .
$$
Their determinant is one and the second is rationally null, hence integrally null in this knot exterior in an integral homology sphere. The desired $n=-4$ filling is $\lambda_\Sigma-2\mu_\Sigma$. Deleting the leaf is slope $-3$ in these coordinates. The triangle based at $\Sigma$ with $-3,-2$ therefore gives $R(Y_x)\le1+3=4$.

The exterior of this core is Seifert over a disk with two orders $2,5$. Splitting along the vertical annulus separating the cone points gives two solid tori amalgamated along the regular fibre. Choosing the signs of the core generators gives the group $\langle u,v\mid u^2=v^5\rangle$. Abelianizing sends $u,v$ to $t^5,t^2$. The Fox derivatives of $u^2v^{-5}$ give the Alexander polynomial up to a unit
$$
\frac{(t^{10}-1)(t-1)}{(t^2-1)(t^5-1)} ,
$$
with symmetric normalization $t^2-t+1-t^{-1}+t^{-2}$ and moment three. Hence $\lambda(Y_x)=1-3/2=-1/2$ in this orientation. Since $l(\pm2)=0$, either comparison sign gives $|A|=1$, impossible by (2).

**D.** Suppose the triple is $(2,-2,r)$ with $|r|>5$. Now $p=4$, and $r$ must be odd, as otherwise the pants relations modulo two give first homology of dimension two. The target has rank four by §3. Thus $g\le2$, and $|\Delta(-1)|\le5$ by the coefficient bound.

Take the connected double cover which sends $s_1,s_2$ to one modulo two and $s_3,h$ to zero. This is the unique connected double cover since the first homology is cyclic of order four. Over the pants it is a product with the double cover of the base, a sphere with four holes. The first two boundary circles cover with degree two, the third splits. In section coordinates upstairs the filling coefficients become $1,-1,r,r$, respectively. Indeed the original first two meridians $h\pm2s$ lift as $h\pm s'$ and the other two lifts are unchanged. The homology presentation with the four lifted section rims summing to zero gives order
$$
\left|1\cdot(-1)\cdot r^2(1-1+2/r)\right|=2|r|.
$$
From surgery on $J_x$ the same cover has order $2|\Delta(-1)|$ by the [cyclic surgery cover calculation, §3](poincare-r03-seat3-R812-the-actual-positive-numerator-proper-annular-common-trefoil-target-cannot-have-instanton-rank-excess-two-by-the-marked-cyclic-cover-torsion-register.md). The lift of the longitude bounds a lift of a Seifert surface, the meridian lifts at degree two, and the lifted surgery kills twice this generator of the free part. The torsion is the Alexander product at $1,-1$. This contradicts $|r|>5$.

## 5. Finite arithmetic

A nonzero $z$ needs at least $|z|$ physical clasps. A zero linking still needs two since every pair meets. Put $d(0)=2$, $d(z)=|z|$ otherwise, and let $D$ be the sum over the six pairs in the order $01,02,03,12,13,23$. Test the common cofactor first, then A, B, C, D in that priority over **all** vertices. The last column counts tuples with unit cofactor that pass all four exclusions.

| Cost | Nonunit | A | B | C | D | Left |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 64 | 0 | 0 | 0 | 0 | 0 |
| 7 | 576 | 0 | 0 | 0 | 0 | 0 |
| 8 | 1992 | 552 | 0 | 0 | 0 | 0 |
| 9 | 6544 | 1040 | 0 | 0 | 0 | 0 |
| 10 | 16356 | 1368 | 0 | 0 | 0 | 0 |
| 11 | 33516 | 1944 | 0 | 0 | 0 | 0 |
| 12 | 61529 | 2280 | 96 | 48 | 0 | 0 |
| 13 | 103428 | 3144 | 384 | 48 | 96 | 0 |
| 14 | 166368 | 2712 | 336 | 48 | 96 | 0 |
| 15 | 251924 | 3744 | 432 | 48 | 96 | 576 |

Here is the complete loop specification. With $k+1$ entries left and budget $N$, choose each nonzero integer of magnitude at most $N-k$, and also zero if $N-k\ge2$. Subtract its cost and recurse. At a leaf evaluate the cofactor and the four rows of (1). The rule is exhaustive since each remaining entry costs at least one. Thus $D\ge15$. Adding the four branch ranks and the central rank at least $15-4+1$ proves the theorem.

[FourCentralVertices.lean](FourCentralVertices.lean) proves completeness of the budget loop, evaluates its test through 14 using Lean 4.19.0 with Std and native_decide, then deduces the exclusion for arbitrary integers with the stated cost bound. The computation uses Lean's native compiler and Lean.ofReduceBool. The evaluation can omit the common $\tau$ factor in the three entries since all tests are unchanged by global reversal. The tuple $(-1,-1,-4,-6,-1,2)$ passes at 15, checked separately by decide.

[The Python checker](check_four_central_vertices.py) uses the 16 trees for the cofactor, computes the inverse at one fixed root for unit tuples, and checks both formulas in (1) at every root. It compares the totals to the coefficients of $(2t/(1-t)+t^2)^6$ and prints the twelve orbits of 48 elements each. Neither implementation formalizes the geometric or Floer inputs.

~~~sh
lean research/FourCentralVertices.lean
python3 research/check_four_central_vertices.py
~~~

## 6. A separate geometric consequence

For this same central order the retained pure four-holed-sphere monodromy must be pseudo-Anosov after collapsing the boundary circles to marked points. This conclusion uses [R833, §§4–5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0acdd21685dd796bf4f13aa6d45e0f9fdabe38bd/research/R833-nonperiodic-central-monodromy-IHS-and-graph-locality.md) and §1, independently of the numerical tests.

Indeed the exterior in $L$ of each single central core maps with degree one to the exterior of $J_x$ in the copy of $Q$ obtained at just that site. Use the boundary-relative maps of the other disjoint operated banks onto their old handlebodies, and the identity on the common exterior. These banks miss the specified core. This is the construction of R833, requiring here only the same-source operation of §1. If the complete four-cusp exterior were a graph manifold, meridionally capping three of its cusps would give a torus assembly of Seifert blocks. The portable locality theorem would place $J_x$ in a ball, contradicting §1. The same argument rules out such an assembly for **every** single-core exterior in $L$.

A pure periodic four-punctured sphere map is trivial in the marked mapping class group. A reducible pure map preserves a separating curve cutting off two marked points on each side, because a maximal essential multicurve has just one member. The sides cannot exchange. Cutting the suspension gives pants products, allowing boundary twists in the gluing. Either case gives a graph manifold, a contradiction. The Nielsen–Thurston alternatives give the assertion. This argument does not address a central block of higher order with a pseudo-Anosov subsurface.
