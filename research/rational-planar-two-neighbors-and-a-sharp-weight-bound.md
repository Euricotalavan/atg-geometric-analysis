# A sharp weight bound for a core with two possible neighbors in a planar filling

The [two-neighbor theorem in R828](poincare-r03-seat3-R829-every-actual-rooted-clasp-forest-bank-of-arbitrary-rank-with-two-outside-neighbors-has-strict-page-deletion-except-the-classical-opposite-five-lens-row.md) leaves a possible order-five exception after capping a rooted forest. We study the knot in the **source** by mapping the group of a filled pair-of-pants product onto its exterior group. The product circle is a primitive peripheral element. If the knot does not bound a disk, that circle survives in the center. This gives a direct restriction on the original knot, both signed linkings and all three cap weights.

## 1. Statement

Use the [primitive planar fillings of R826](atg_r828_every_actual_irreducible_simply_connected_source_has_a_minimum_rational_planar_page_presentation_whose_monodromy_is_pure_pseudo_anosov_and_whose_hyperbolic_exterior_has_no_page_meridional_cap_unless_the_source_is_standard.md). Let $Q$ be a closed oriented simply connected three-manifold. Remove open tubes of a link of filling cores. Suppose its exterior is an actual bundle of connected planar pages with the monodromy fixing all boundary circles individually. Give the circle direction a positive sign and denote the bundle character by $\psi$. Orient each core so that its positive meridian $\mu_i$ has
$$
w_i=\psi(\mu_i)>0.
$$
These are the distances of the actual primitive meridians from the page slopes. We assume positive distances throughout. The ordinary case has all $w_i=1$.

Fix a core $K$. Suppose every other core except possibly two, $X$ and $Y$, is null-homotopic in $Q-\nu K$, where $\nu$ denotes an open tube. This condition is individual. The null-homotopies can cross other cores. In particular disks disjoint from $K$ suffice. For two exceptions write
$$
x=\operatorname{lk}_Q(K,X),\quad y=\operatorname{lk}_Q(K,Y),\quad
M=\max(w_X,w_Y),\quad m=\min(w_X,w_Y).
$$

**Theorem.** With at most one exception $K$ bounds an embedded disk. With two exceptions, if $K$ does not bound an embedded disk, all of the following hold.

1. The absolute linkings $|x|,|y|$ are coprime and both at least two. In a genuine ball in $Q$ the knot $K$ is a torus knot of precisely those two orders, up to mirror image.
2. For one sign $\epsilon=\pm1$,
$$
w_K |xy|=\left|1+\epsilon(xw_X+yw_Y)\right|.
$$
3. In particular
$$
6w_K\ \le\ 3M+2m+1. \tag{1}
$$
Equality requires the orders two and three. Equality occurs for arbitrarily large weights.
4. Capping the other page circles, leaving $K,X,Y$ with their original meridians, gives a known $S^3$. Its $K$ exterior maps **isomorphically on fundamental groups** to $Q-\nu K$, preserving the marked peripheral group.

Thus a core with $w_K\ge M$ and $w_K>1$ must bound a disk under the stated null-homotopy assumption. If $w_K=w_X=w_Y=1$, the only possible failure, up to exchanging labels, has
$$
(x,y)=(2\epsilon,3\epsilon),
$$
and $K$ is a trefoil of one of the two chiralities. There is no bound on the number of other cores or on their cap weights. The conclusion about a disk is in the filled source. It does not prescribe intersections of that disk with the other cores.

## 2. A peripheral epimorphism

Let $B$ denote the cores other than the displayed ones. Fill at $B$ along the actual page slopes, retaining the original meridian caps at the other labels. This caps page circles because each lies on its own boundary torus and one can straighten the boundary collars. Write $L$ for the resulting closed manifold and use $K$ for the surviving knot in either manifold. Set
$$
E=Q-\nu K,\qquad E'=L-\nu K.
$$
The common drilled region is $Q-\nu(K\cup B)$ with any exceptional labels already meridionally filled. Its inclusion into $E$ kills each meridian at $B$. It kills the longitude as well, by the individual null-homotopies. Consequently it kills the page slopes used to form $E'$. Van Kampen gives a surjection
$$
\Phi:\pi_1(E')\longrightarrow G=\pi_1(E).
$$
Indeed both inclusions from the drilled region are surjective. The map agrees with the original inclusion on the torus of $K$, up to base paths. The boundary loops on the tori of the other surviving cores are evaluated in $G$ via their original positions in $Q-\nu K$.

With no exception the capped page is a disk and $E'$ is a solid torus. With one exception the exterior before its meridian filling is the product of an annulus with a circle, since the boundary circles may rotate in the product identification. Filling one end along any primitive slope again gives a solid torus. In either case $G$ is cyclic. The preferred longitude $\lambda_K$ has class zero in $H_1(E)=\mathbb Z$ and is therefore null-homotopic. Dehn's lemma and the annulus back to $K$ give the disk.

With two exceptions the exterior of the three cores in $L$ is $P\times S^1$ for a pair of pants $P$. To obtain this product, let the boundary circles rotate. The induced pure mapping class of the three-pointed sphere is trivial, and the boundary twists are absorbed by the rotations. Keep the actual cap slopes. Write $p_i$ for the oriented page boundaries, joined to a common basepoint so that $p_Kp_Xp_Y=1$, and $h$ for the time circle. On each torus in this product the meridian is
$$
\mu_i=w_i h+n_i p_i,\qquad \gcd(w_i,n_i)=1.
$$
The coefficients of $h$ remain the original $w_i$ because the product identifies the fibration. We use additive notation for torus slopes and multiplicative notation for based loops. Filling at $X,Y$ gives
$$
\pi_1(E')=
\langle p_X,p_Y,h\mid [p_X,h]=[p_Y,h]=1,\quad
p_X^{n_X}=h^{-w_X},\ p_Y^{n_Y}=h^{-w_Y}\rangle. \tag{2}
$$

Suppose from now on that $K$ has no disk. Its boundary torus injects in $G$. Otherwise the Loop Theorem gives an essential disk rim, necessarily the preferred longitude by integral homology and primitivity. Since $h$ on this torus is primitive, its image in $G$ is infinite and still represents that primitive boundary class. It is central by (2) and surjectivity. We keep the name $h$ for this image.

## 3. The center determines the local knot

Take the prime decomposition of $E$, retaining the irreducible factor $E_0$ with the boundary torus. Every closed summand has trivial fundamental group, by van Kampen after the original meridian filling to $Q$. Thus $G=\pi_1(E_0)$ with the same peripheral inclusion. Also $E_0(\mu_K)$ is simply connected. No closed simply connected summand has been identified by its group.

We use the classical **Haken case of the center theorem**. A compact orientable irreducible Haken three-manifold with infinite fundamental group and nontrivial center is Seifert fibered. Here the boundary is incompressible. To see the sufficiently large condition explicitly, take an orientable surface with a single longitude boundary in $E_0$ of minimum genus, using the kernel of the homology map from the boundary. It can be obtained by taking a regular fiber of a map to the circle representing the generator of $H^1(E_0)$, linear and primitive on the boundary, and discarding closed components. A compression would reduce genus after discarding any closed component. This surface is not boundary-parallel since a single essential longitude does not bound a subsurface of the boundary torus. Thus the Haken theorem applies. See Waldhausen, *Gruppen mit Zentrum und 3-dimensionale Mannigfaltigkeiten*, Topology 6 (1967), 505–517, with the historical references in [Préaux, §§1.3.1 and 2.1](https://arxiv.org/pdf/1202.4142#page=10). The more general normal cyclic subgroup statement and its independent classical sources are recorded in [Aschenbrenner–Friedl–Wilton, Theorem 3.5 and its first remark](https://arxiv.org/pdf/1205.0202#page=29). Only the case with boundary and a central element is used.

Here are the Seifert details in the actual marking.

- The underlying base has one boundary component. Its ordinary surface group is a quotient of $G$ killing the regular fiber and the cone loops. Capping the base boundary kills the whole peripheral image, so the resulting closed surface group is a quotient of $\pi_1(E_0(\mu_K))=1$. The base is therefore a disk.
- There must be at least two genuine cone points, since otherwise $E_0$ is a solid torus. With regular fiber $f$, killing $f$ in $G$ gives a free product of cyclic groups of the cone orders. This follows from a section over the disk with the cone disks removed and the individual filling relations. This free product has trivial center, and $f$ is central for the orientable base. Hence the center is exactly $\langle f\rangle$. The marked $h$ is a power of $f$. Both are primitive on the actual boundary, whose group injects, so $h=f^{\pm1}$.
- The meridian cannot equal the fiber up to sign, since this filling would retain the nontrivial free product. Put $d=\Delta(\mu_K,h)=|n_K|$. At positive distance the Seifert fibration extends across the meridian cap, with one further cone of order $d$ if $d>1$. Three or more genuine cones on a sphere give a nontrivial quotient group. Kill the fiber and all but three cone loops to obtain a triangle group, nontrivial by the triangle reflection construction in spherical, Euclidean or hyperbolic geometry. Simple connectivity forces exactly two old cones and $d=1$.

Write $r,s\ge2$ for the two orders. The meridian closing now consists of two fibered solid tori over disks with one cone each. Their meridians have intersection number one by integral homology. Thus $E_0(\mu_K)$ is the standard sphere by a genus-one gluing. The old core, a regular fiber, moves to the splitting torus along a base arc. It meets the two meridian slopes with absolute intersections $r,s$. These are coprime since the fiber is primitive and the meridians form a basis. This is the torus knot of orders $r,s$, up to mirror image. Reinstating the closed summands takes place off the knot. One can combine them at a single summing ball disjoint from it, so the complement of that ball in the sphere gives a genuine ball containing the knot in $Q$. If there are no other summands just choose a small ball off the knot.

Let $H$ be the integer representing $h$ in $H_1(E)$, with generator $\mu_K$. Then
$$
|H|=rs.
$$
For example, abelianize the two cone relations $r u+\alpha h=s v+\beta h=0$ with $\gcd(r,\alpha)=\gcd(s,\beta)=1$. They imply $r,s\mid H$. Conversely assigning $h=rs$, $u=-s\alpha$, $v=-r\beta$ gives a homomorphism to $\mathbb Z$, so $H$ divides $rs$.

## 4. The two orders and the two linkings

In $G/\langle h\rangle=C_r*C_s$ the image of $p_X$ has order exactly $|n_X|$. Indeed $n_X=0$ would kill a nonzero power of $h$ in (2). If the order is $t$, then $t$ divides $|n_X|$ and $p_X^t=h^j$ in $G$. Comparing powers in (2) gives $j(n_X/t)=-w_X$, hence $t=|n_X|$ by primitivity. Similarly the second order is $|n_Y|$.

These two elements generate the free product by surjectivity. A finite order element is conjugate into a factor, as seen by cyclic reduction of normal forms. They must belong to conjugates of different factors, since killing either factor must still give a surjection onto the other. Each projects onto a generator of its factor. Thus
$$
\{|n_X|,|n_Y|\}=\{r,s\}.
$$

The group map in §2 is now an isomorphism. On quotienting by the time circle the source is $C_{|n_X|}*C_{|n_Y|}$ by (2). Its factors map isomorphically onto conjugates of the two distinct target factors. Such a map is injective. To check this, conjugate the first image onto the first factor $A$, write the second as $gDg^{-1}$ for the second factor $D$, and choose a shortest representative of $AgD$, conjugating both images by an element of $A$ as needed. If $g$ is nonempty its reduced form begins in $D$ and ends in $A$. A reduced alternating word in $A$ and $gDg^{-1}$ therefore stays nonempty in the ordinary free-product normal form. The case $g=1$ is immediate. Since $h$ has infinite order also in the target, the original kernel is trivial.

Write $\lambda_i$ for the zero-linking longitude in $Q$. Before capping, in the original meridian-longitude basis,
$$
p_i=w_i\lambda_i-L_i\mu_i,\qquad
L_i=\sum_{j\ne i}w_j\operatorname{lk}_Q(i,j).
$$
Indeed the fibration evaluates to $L_i$ on $\lambda_i$, and the primitive page rim with the page orientation has longitudinal winding $w_i$. The restriction of the fibration to each torus has connected fiber, so $\gcd(w_i,L_i)=1$. The image in $H_1(E)$ of $p_X$ is $w_Xx$ and similarly for $p_Y$. The class of $p_K$ there is $-L_K$ with $L_K=xw_X+yw_Y$, because the other cores are null-homotopic in $E$. Applying the three meridian equations in $H_1(E)$ gives
$$
H=-x n_X=-y n_Y,\qquad w_K H=1+n_K(xw_X+yw_Y). \tag{3}
$$
Here $\mu_X,\mu_Y$ die and $\mu_K$ has class one. Since $|H|=rs=|n_X n_Y|$, there is a common sign $\rho$ with
$$
x=\rho n_Y,\qquad y=\rho n_X.
$$
Taking $\epsilon=n_K=\pm1$ in (3) proves the claimed signed equation. Also
$$
w_Kn_Xn_Y+n_K(w_Xn_Y+w_Yn_X)=-\rho.
$$
The left side is the meridian determinant in the product basis $h,p_X,p_Y$ with $p_K=-p_X-p_Y$. The closed three-core comparison $L$ is thus an integral homology sphere. Its cap at $K$ is regular since $|n_K|=1$. Its other two caps give the two genuine cones of orders $r,s$. The same genus-one argument recognizes this actual $L$ as $S^3$.

## 5. Sharp inequality and examples

Reorder the two absolute linkings as $2\le u<v$. They cannot coincide since they are coprime. From the signed equation, then rearrangement of the two weights,
$$
w_K \le \frac{1}{uv}+\frac{w_X}{|y|}+\frac{w_Y}{|x|}
\le \frac{1}{uv}+\frac{M}{u}+\frac{m}{v}
\le \frac16+\frac{M}{2}+\frac{m}{3}.
$$
This gives (1). Equality requires $u=2,v=3$ and both $\epsilon x,\epsilon y$ positive. In particular unit weights force equality and give the stated trefoil and its two signed linkings. More generally $w_K\ge M>0$ implies $6w_K\le5w_K+1$ in the absence of a disk, so $w_K=1$.

Here is a family attaining equality. Use $P\times S^1$ itself and for any integer $j\ge0$ take
$$
\begin{aligned}
w_K&=5j+1,& w_X=w_Y&=6j+1,\\
n_K&=1,& (n_X,n_Y)&=(-3,-2).
\end{aligned}
$$
All three slopes are primitive and the determinant is $6(5j+1)-5(6j+1)=1$. The actual closed filling is $S^3$ with orders two and three and $K$ its regular trefoil. Equation (3) gives $(x,y)=(2,3)$. This realizes equality even when the weights are arbitrarily large. At $j=0$ the book is ordinary. These examples concern the theorem for one distinguished core. They do not assert that the trefoil has arisen from the forest operation of R828.

For a second family choose any coprime orders $r,s\ge2$ and any $w_K\ge1$. Take $n_K=1,n_X=-s,n_Y=-r$. Choose $1\le w_X<s$ with $r w_X\equiv -1\bmod s$ and set
$$
w_Y=(w_Krs-r w_X-1)/s.
$$
The numerator is positive and divisible by $s$. The determinant is one, and its reduction modulo $r,s$ verifies primitivity of the two remaining slopes. The same solid-torus construction realizes the two orders. Restricting to the trefoil in the ordinary conclusion really uses the weight hypothesis.

## 6. The ordinary rooted-forest application

Take the actual induced bank $A$ of [R828](R828-rooted-clasp-forest-deletion-and-peripheral-transfer.md) with root $a$, $|A|\ge2$ and $A-\{a\}$ a forest. All exterior clasps use the root and at most two other labels. Cap $A-\{a\}$ by the original page slopes. Its component neighborhoods are disjoint balls, missing every outside disk. Capping all page circles except the root in the original book gives a known $S^3$, containing the altered ball neighborhoods with their sphere boundaries. The altered neighborhoods are balls by Schoenflies. Hence the partial caps preserve $Q$ and all outside disks. This is the [forest-ball argument](atg_r829_every_actual_rooted_clasp_forest_bank_with_one_outside_attachment_vertex_admits_a_strict_same_source_page_deletion_in_arbitrary_cycle_rank_by_two_peripheral_group_maps.md) in the ordinary case.

The only missing disk is at the transported root. The other cores except the exterior neighbors have disks avoiding the root. The linkings $x,y$ with its exterior neighbors have not changed. They can be read by intersection with those neighbors' actual disks, which miss the replacement balls. Apply the theorem to the smaller book. Unless the two signed linkings are $(2,3)$ or $(-2,-3)$ up to order, the missing disk exists. As in R828 the local disk normalization of [Cimasoni, Lemma 1](https://arxiv.org/pdf/math/0406172#page=7) returns a clasp presentation with strictly fewer page holes. Even in the exceptional arithmetic row, failure to recover a disk requires an actual local trefoil and the marked group isomorphism above. In particular total exterior linking five divided as $4+1$ or $6-1$ allows deletion.

This argument uses only the comparison from the outside to the source after the forest caps. The core result of §§1–5 also applies to other changes of a planar presentation once the source, the peripheral markings and the stated null-homotopies have been established. It does not supply those changes in arbitrary diagrams or rule out every occurrence of the exceptional row.

## 7. Reproducible checks

[PlanarTwoNeighbors.lean](PlanarTwoNeighbors.lean) uses Lean 4.19.0 and Std. It checks seven arithmetic statements, including the sharp bound after clearing denominators, the forced equality orders, the ordinary sign restriction and the equality family. The input from the topology is explicit.

[check_planar_two_neighbors.py](check_planar_two_neighbors.py) starts from three actual meridian rows in the product basis. It recovers the linkings by Cramer's rule on the three page circles, independently of the claimed cone orders. With weights from 1 through 12, $n_K=\pm1$ and $2\le |n_X|,|n_Y|\le12$, it checks 599,136 primitive choices. Of these 2,400 have unit determinant and 56 attain equality. It also tests 1,001 members of the equality family and 12,400 choices in the second construction with ordered coprime $r,s$ between 2 and 30 and $w_K$ between 1 and 25.

~~~sh
lean research/PlanarTwoNeighbors.lean
python3 research/check_planar_two_neighbors.py
~~~

The finite computations concern the product markings. The peripheral transfer and three-manifold arguments are ordinary mathematical proofs submitted for review.
