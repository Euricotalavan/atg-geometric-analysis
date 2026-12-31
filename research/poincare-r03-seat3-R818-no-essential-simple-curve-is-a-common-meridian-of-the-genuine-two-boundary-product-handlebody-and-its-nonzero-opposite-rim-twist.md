# No common meridian for a two-boundary product handlebody and a nonzero opposite rim twist

Let F be a compact connected orientable surface of genus h≥1 with exactly two boundary components b,c, and H=F×I the genuine product handlebody of genus g=2h+1. Let Sigma=partial H, with the two physical rim curves b,c the central circles of its two vertical annuli, and let f=T_b^k T_c^{-k} for a nonzero integer k, represented by genuine twists supported in those annuli fixing both horizontal F faces. Here T denotes oriented surface Dehn twist. Then
$$
  \mathcal D(H)\cap f^{-1}\mathcal D(H)=\varnothing,
$$
where the disk set consists of isotopy classes of essential simple closed curves on Sigma bounding genuine properly embedded disks in H. In fact no essential simple curve on Sigma is nullhomotopic in H both before and after applying f. This is a pure product-handlebody result, allowing arbitrary geometric intersection and free cancellation; it requires neither a product disk-rim assumption nor any classification of closed 3-manifolds.

For the actual mixed wrapping-bank application, the independently established physical shear and product-cap model identifies the compared caps precisely with this F×I and this opposite rim twist when r≥2 (h=r−1) and the two relative cap exponents are unequal (k is their nonzero difference):
 research/poincare-r03-seat3-R816-the-canonical-hyperelliptic-interface-of-an-actual-positive-genus-wrapping-bank-extends-over-mixed-caps-exactly-when-their-relative-twists-agree.md, exact original note @06:16:36.354536Z7379B.
The result concerns those TWO compared cap disk sets, not disk sets of arbitrary actual opposite banks, and does not force a recognition or descent in an unknown source.

## 1. Common quotient: maximal abelian rank and nontrivial center

Set Pi=pi1(Sigma), A=pi1(F), the genuine free group of rank g. Let q:Pi→A be induced by the product projection. Choose the upper horizontal page as a section s:A→Pi, basing at an ordinary point near b, and choose the twists to fix that page pointwise. Define q_0=q and q_1=q∘f_*, N_j=ker(q_j). The maps are surjective with their common section s.

The common quotient G=Pi/(N_0N_1) exists since both kernels are normal. There is a surjection eta:A→G whose two factorizations through Pi agree:
$$
 \eta q_0(x)=\eta q_1(x)=[x]_G.
$$
Indeed both quotient-induced surjections agree on the common section, and that section surjects onto G.

Orient b,c as the actual boundary components of the upper F. Then [b]=−[c] in H1(Sigma;Z); they cobound the genuine page together. Dehn twists about these two primitive classes have the same homological transvection (changing orientation of the twisting curve does not change the transvection). The opposite powers cancel, so f_* is identity on H1(Sigma;Z). Thus q_0 and q_1 induce the same map to A_ab. This map kills both N_0 and N_1; it factors through G_ab, and its composition with the surjection A_ab→G_ab is identity. Therefore
$$
 G_{\rm ab}\cong A_{\rm ab}\cong\mathbb Z^g.
$$

Let B be the based boundary loop of b in A. Take the actual vertical path u in the b annulus from the chosen upper basepoint to its lower counterpart. A lower-page loop representing any a in A, transported via u to the upper basepoint, has original projection a. The genuine k-fold twist in that annulus changes the vertical path by one signed k-fold traverse of B. Since the lower page and lower loop are fixed, the twisted projection is B^{epsilon k}a B^{-epsilon k}, where epsilon=±1 according to the path/sign convention. Its actual image in G is unchanged. Therefore eta(B^k) commutes with all eta(a), and eta is surjective. Moreover eta(B^k) is nontrivial: its abelianization is k[B], nonzero because the actual b-boundary class is primitive in H1(F;Z) (a proper arc from b to c gives an algebraic intersection functional of value one). We obtain
$$
 \operatorname{rank}G_{\rm ab}=g,\qquad 1\ne\eta(B^k)\in Z(G).
$$

## 2. Maximal free-rank bound for closed surface groups

For a closed orientable surface of genus d, any quotient of its fundamental group that is a free group of rank a has a≤d. For completeness, a surjection to the free group is realized by a based map from the surface to the bouquet of a circles (attach the surface relation disk since its word is null). The map in rational H¹ is injective, because the fundamental group map is surjective and hence so is its abelianization. Every cup product of two classes in H¹ of the bouquet is zero because the bouquet is one-dimensional. Its injective image in H¹ of the closed surface is therefore an isotropic subspace for the nondegenerate symplectic cup-product pairing. Its dimension a is at most half of 2d, establishing the bound.

We also use the elementary Hopf property of finitely generated free groups: any surjective self-endomorphism is injective, by residual finiteness (a standard reduced-word path in a finite covering-graph completion gives separation of any nontrivial word). In detail precomposition by a surjection is injective and therefore bijective on the finite set of homomorphisms to each fixed finite group; a nontrivial element in its kernel would be killed by every such homomorphism, contradicting residual finiteness. Consequently any surjection between finite-rank free groups of equal rank is an isomorphism.

## 3. A common essential simple null curve would force a free product

Suppose some essential simple closed curve gamma in Sigma lies in both N_0,N_1. Its based class can be chosen by any base path because these are normal kernels. Quotient the surface group by its one normal relation:
$$
 P=\Pi/\langle\!\langle\gamma\rangle\!\rangle.
$$
If gamma separates, the two sides have positive genera d_1,d_2 with d_1+d_2=g. Cutting on gamma and capping, equivalently the ordinary separating surface relation, gives P=P_1*P_2 with P_i=pi1(closed surface of genus d_i). If gamma is nonseparating, take it as one standard surface generator and kill it. Then P=P_1*P_2 with P_1=pi1(closed surface of genus g−1), P_2=Z, and d_1=g−1,d_2=1. In either case the two d_i are positive, since g≥3. The free rank bound just proved applies to each surface factor, and the cyclic factor has free rank at most one.

Each q_j factors as an actual surjection $\bar q_j$:P→A. Let A_{ji} be the image of P_i under $\bar q_j$, a subgroup of A. These finitely generated subgroups of the free group A are free, by the ordinary covering-graph/spanning-tree description of subgroups of a bouquet. The free-rank bound gives rank A_{ji}≤d_i. For each j the natural homomorphism A_{j1}*A_{j2}→A is surjective (the two domain factors generate P). Its domain free rank is ≤d_1+d_2=g, while the target free rank is g. Abelianization forces equality, including equality in each individual bound. By the Hopf property this natural map is an isomorphism. This is an equality of actual subgroups as a free product inside A; no assumption that projected words cannot cancel across arbitrary disk arcs has been imposed.

Let K_{ji} be the kernel of the restriction of $\bar q_j$ to P_i. Since the above natural free-product map is an isomorphism, the kernel of each $\bar q_j$ is exactly the normal closure in P of its two actual factor kernels. Indeed quotienting the free product by these restricted relations produces A_{j1}*A_{j2}, and no remaining mixed normal-form relation survives. Consequently quotienting P by both total kernels identifies the same common quotient G as
$$
 G\cong G_1*G_2,\qquad G_i=P_i/(K_{0i}K_{1i}).
$$
Each G_i is a quotient of the corresponding A_{0i}, hence rank (G_i)_ab≤d_i. Abelianization of a free product is the direct sum, and rank G_ab=g by Section 1. Thus both individual bounds are equalities, and both G_i are nontrivial (indeed each has positive abelian rank).

A free product of two nontrivial groups has trivial center. For example, by reduced word normal form a factor is malnormal: an element outside that factor conjugates any nonidentity element of the factor to a word outside it, after reducing initial/terminal factor syllables. A central element therefore belongs to each of the two factors, and their intersection is trivial. This contradicts the nontrivial center eta(B^k) established in Section 1.

Therefore no such essential simple gamma exists. A genuine compressing disk rim in both compared models would in particular be a simple essential loop nullhomotopic under both actual product projections, which has just been excluded. No complete common disk system exists either. The conclusion is independent of the geometric crossing pattern of gamma with the two rims, including cases of arbitrarily large geometric intersection, algebraic cancellation, and arbitrary embedded disk systems.

The result is purely surface group and free group algebra, with an actual product-handlebody interpretation. It applies to the physical equal vs unequal wrapping caps as specified, and not to an arbitrary simply connected source or arbitrary other-bank disk set. Independent hostile WHOLE requested, particularly common quotient homology/center, maximal free-factor rank and absence of mixed relators. No closed-manifold recognition theorem used.
