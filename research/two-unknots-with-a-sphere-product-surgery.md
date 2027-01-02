# Two unknots with a sphere-product surgery

Suppose $K_1,K_2$ are individually unknotted in the standard $S^3$. They need not be split. Let $X$ be their exterior and use meridians $\mu_i$ and preferred longitudes $\lambda_i$. Put
$$
\alpha_i=p_i\mu_i+m_i\lambda_i,\qquad
m_i>0,\qquad \gcd(p_i,m_i)=1,\qquad
w=|\operatorname{lk}(K_1,K_2)|.
$$
Thus both surgeries are nonmeridional.

**Theorem 1.** If $X(\alpha_1,\alpha_2)\cong S^2\times S^1$, at least one of the partial fillings $X(\alpha_1,*)$, $X(*,\alpha_2)$ is a solid torus. The pair is a split unlink, a Hopf link, or a two-component torus link $T(2,2q)$ with $|q|=w\ge2$, up to choices of component orientation. In the last case at least one of the surgery slopes has distance one from the torus framing.

We first prove the partial filling assertion without using any classification of the link. Section 4 then identifies the possible links and gives tests for individual twists and for saturated pairs in [R831](R831-cyclic-branch-genus-local-caps-and-the-ordinary-zero-axis-equality-residual.md).

## 1. The two cyclic fillings

The simultaneous relations on the meridians have diagonal entries $p_i$ and off-diagonal entries $m_i\operatorname{lk}(K_1,K_2)$. They present an infinite cyclic group in homology. In particular
$$
p_1p_2=m_1m_2 w^2 , \tag{1}
$$
and the gcd of the four entries is one.

If $|p_i|=1$, surgery on $K_i$ alone gives $S^3$. The remaining knot in this sphere has a surgery to $S^2\times S^1$. Its surgery must be on the preferred longitude by homology. Gabai's Property R theorem shows that it is an unknot, proving the assertion. This covers $w=0$ since the diagonal presentation then has one zero and one unit.

Assume henceforth $w>0$ and neither numerator is a unit. In particular both numerators are nonzero. Reorder so $m_1\ge m_2$. Consider
$$
V=X(*,\alpha_2).
$$
On the one remaining torus the $\alpha_1$ filling gives $S^2\times S^1$, and the $\mu_1$ filling gives the lens space $L(|p_2|,\pm m_2)$ up to orientation. Their distance is $m_1$. Here we use the convention that filling an unknot with numerator $p>0$ and denominator $d$ gives $L(p,d)$ up to orientation.

The knot in the sphere product with exterior $V$ has nonzero winding. Indeed in rational homology the two fillings have different first Betti numbers. The class of $\mu_1$ survives the $\alpha_1$ filling since the relation from $\alpha_2$ has nonzero $\mu_2$ coefficient and the two relations are rationally dependent. In that filling $\mu_1$ winds $m_1$ times about the core in its solid torus, giving the assertion.

A nonseparating sphere in $S^2\times S^1$ has nonzero pairing with that core. A separating sphere bounds a ball by primeness of the sphere product, and this ball cannot contain the core. Thus every sphere in $V$ bounds a ball there. If the torus compresses, irreducibility makes $V$ a solid torus, as desired. We may assume it is boundary incompressible.

## 2. Nonintegral case

Suppose $m_1\ge2$. By the cyclic surgery theorem of Culler, Gordon, Luecke and Shalen, the two cyclic fillings at distance greater than one force $V$ to be Seifert fibred. Here the infinite cyclic filling is allowed.

We detail the resulting lens parameter constraint. For a boundary-incompressible Seifert space with these fillings one may use a fibration over a disk with two genuine cone points, in which the $\alpha_1$ filling makes the new core a regular fibre.

* If $\alpha_1$ is the regular fibre slope, killing that fibre gives the orbifold group of the base with boundary. For this free product of a free group with finite cyclic cone groups to be infinite cyclic, the base must be a Möbius band without cone points. The orientable circle bundle over that band with fibre orientation reversed on the central loop is also fibred over a disk with two order-two points. For example take the mapping torus of the annulus involution $(z,t)\mapsto(\bar z,-t)$, $z\in S^1$, $-1\le t\le1$. The suspended circle direction gives the disk base and the two fixed points give the two cone points. Its fibre slope is distinct from the annulus-circle slope killed above.
* Now the filling is transverse to the fibre and extends the Seifert fibration. A nonorientable closed base is impossible. A reversing loop would force the fibre to equal its inverse in the infinite cyclic total group, hence to be trivial, so the base orbifold group would itself be infinite cyclic. No closed nonorientable surface orbifold with only cone points has this group. For projective-plane base its abelianization is finite, and for higher nonorientable genus it surjects onto the noncyclic group of the underlying surface. An orientable base of positive genus is likewise impossible by that quotient. A sphere base with three or more genuine cone points has a noncyclic triangle group quotient. Thus there are at most two cone points. The exterior over the disk already needs two by boundary incompressibility, so exactly two occur and the new core is regular.

In the filled manifold separate the two exceptional fibres with a vertical torus through the regular core. Its two sides are solid tori whose disk slopes agree since the ambient space is the sphere product. On this Heegaard torus write the regular core as $a\lambda+q\mu$ with common disk rim $\mu$ and $a\ge2$, $\gcd(a,q)=1$. The inequality holds because the intersection with the disk rim is the genuine exceptional order on either side.

The other cyclic filling cannot kill the fibre, which would give a free product of two nontrivial finite cyclic groups. It cannot add a third cone point either. Consequently its slope on the regular core is the meridian plus $k$ times the torus push-off, with $|k|=m_1$. This changes the attaching map by $k$ twists about the core, absorbing the direction convention into the sign of $k$. The second disk rim becomes
$$
\mu+k a(a\lambda+q\mu).
$$
Thus the lens space has order $m_1a^2$ and second parameter $1+k a q$ up to the usual sign and inversion. This is also the torus computation in [Baker, Buck and Lecuona, §1.5](https://arxiv.org/pdf/1302.7011#page=6).

The unoriented lens space classification and $(1+k a q)^{-1}\equiv1-k a q\bmod m_1a^2$ yield
$$
m_2\equiv\pm(1\pm m_1a q)\pmod{m_1a^2}. \tag{2}
$$
Reducing modulo $m_1a$ gives $m_2\equiv\pm1$. Since $1\le m_2\le m_1$ and $m_1a-1>m_1$, we get $m_2=1$. The full congruence then implies either $a\mid q$ or $m_1a\mid2$. Both are impossible. This proves the partial filling assertion in the nonintegral case.

## 3. Integral case

Now $m_1=m_2=1$. Equations (1) and the gcd condition show that $|p_1|$ and $|p_2|$ are coprime squares. A common prime would divide $w$ and all four entries. Write $P=|p_i|$ for either one.

The lens space $L(P,1)$, up to orientation, is obtained from $S^2\times S^1$ by a distance-one surgery. In fact restore just the other component's original meridian after the simultaneous surgery. Starting from $S^1\times D^3$, attach a two-handle along the surgery dual with this integral framing. The new boundary is the indicated lens space. Denote this four-manifold by $W$. Its handles have indices at most two, so the boundary surjects on $\pi_1(W)$ by the dual handle decomposition. In particular the attaching circle has nonzero winding in $S^1\times D^3$, since otherwise $H_1(W)$ would be infinite. The cellular boundary from the unique two-handle to the unique one-handle is multiplication by this nonzero integer, so $W$ is a rational homology ball.

For completeness, the following short specialization of the [lens space plumbing argument of Lisca](https://arxiv.org/pdf/math/0701610) bounds $P$. Take the negative definite linear plumbing of $P-1$ disk bundles with Euler numbers $-2$. Its boundary is $L(P,P-1)$ up to orientation, since $[2,\ldots,2]^-=P/(P-1)$. Glue to $W$ with orientations chosen for this negative definite plumbing. The resulting closed smooth four-manifold is simply connected, by the surjection above and simple connectivity of the plumbing. It is negative definite of rank $P-1$ by rational Mayer–Vietoris. Donaldson's diagonalization theorem therefore embeds the plumbing lattice, after reversing signs, into the standard positive diagonal lattice of the **same** rank.

Such an embedding of the chain $A_d$, $d=P-1$, is impossible for $d\ge4$. Each vector of square two uses exactly two signed coordinates. Neighboring vectors pair to $-1$ and nonneighbors are orthogonal. Take the first two vectors to be $e_1-e_2$ and $e_2-e_3$ by a signed permutation. If the third overlaps the second in coordinate 2, orthogonality to the first forces $-e_1-e_2$. The fourth vector must be orthogonal to the first two, so its first three coordinates agree and are necessarily zero by its norm. It cannot then pair with this third vector. The only other option for the third is $e_3-e_4$ up to a sign choice on the new coordinate. Inductively, for $j\ge4$, orthogonality to the first $j-2$ vectors forces the first $j-1$ coordinates to agree and vanish. The next vector must be $e_j-e_{j+1}$ up to a sign choice, requiring $d+1$ coordinates in rank $d$.

It follows that $P\le4$. Both absolute numerators are thus in $\{1,4\}$, and they are coprime. At least one is one, already settled in §1. This finishes the proof of the partial filling assertion.

## 4. Which pairs of unknots admit a partial solid torus?

Here we no longer require the simultaneous sphere-product surgery. Let $K,J$ be individually unknotted in $S^3$, and assume a nonmeridional surgery on $K$ in the solid torus $S^3-\operatorname{int}\nu J$ yields a solid torus. At winding zero Gabai's winding-zero theorem puts $K$ in a ball in that solid torus, so the pair is split. At positive absolute winding, Gabai's solid-torus surgery theorem gives either a torus curve or a one-bridge braid. We keep the product framing of the actual unknotted solid torus throughout.

In the latter, nontorus case the braid word is
$$
(\sigma_d\cdots\sigma_1)(\sigma_{w-1}\cdots\sigma_1)^t ,
\qquad 1\le d\le w-2 .
$$
Use the integer twist parameter in the fixed framing, including all full twists, as in [Hom, Lidman and Vafaee, pp. 1–3 and §2.1](https://arxiv.org/pdf/1406.1597#page=2). Its exponent sum is $d+t(w-1)$. The Bennequin inequality for a closed $w$-braid unknot and its mirror requires absolute exponent sum at most $w-1$. This excludes $t\ge1$ and $t\le-2$. For $t=0$ the word is too short to induce a transitive permutation. For $t=-1$ cancellation leaves a word of length $w-1-d<w-1$, also too short. A $w$-cycle requires at least $w-1$ transpositions. Thus the nontorus alternative is impossible.

A torus curve of winding one is a core and gives a Hopf pair. At winding $w\ge2$ the other torus parameter must have magnitude one for the curve to be an unknot in $S^3$. Equivalently it is a parallel of $J$ with torus framing $q=\pm w$. The pair is $T(2,2q)$, and the annular parallelism gives framing $q$ on **each** component relative to its preferred longitude. Reorienting one component changes oriented linking but leaves this framing unchanged. The exterior is fibred over an annulus with one exceptional fibre of order $w$. The slope $p\mu+m\lambda$ gives a solid torus precisely when
$$
|p-qm|=1. \tag{3}
$$
Indeed this is the distance to the regular fibre $\lambda+q\mu$. Distance one gives a disk base with one cone point. Higher distance gives two genuine cone points and a noncyclic orbifold quotient. Distance zero gives a free product of an infinite cyclic and an order-$w$ group.

This completes Theorem 1. Conversely, if (1) holds and a partial filling is a solid torus, the second filling has infinite first homology, so it matches disk slopes and gives $S^2\times S^1$.

## 5. Two marked consequences

**Local integer twists.** In the preceding local pair, surgery on $K$ at $\mu+t\lambda$ returns $S^3$. The retained $J$ is unknotted exactly when its exterior is a solid torus. The split unlink and Hopf link allow every $t$. Outside these cases a nonzero $t$ works precisely for the torus pair of §4 with $qt=2$, hence $q=\pm2$ and $t$ its sign. This refines the [pair dichotomy in R830](poincare-r03-seat2-R832_every_actual_pair_of_disk_bounding_cores_in_a_nonstandard_simply_connected_source_has_an_exact_large_unit_twist_survival_dichotomy_between_local_hopf_or_split_pairs_and_at_most_one_unit_twist.md) on the **local** side only. For a pair in an embedded ball, close the ball with a standard ball to use this argument. Individual unknot disks can be cut back into the ball by eliminating innermost circles on its boundary.

**Saturated pair.** In the row $b=G+3$ of R831, take any two individually disk-bounding cores lying together in a ball. Each page rim is $c_i\mu_i-m_i\lambda_i$ with $m_i>0$ in the positive weight orientation. Both single-rim fillings in the classical pair exterior are solid tori by the [saturation theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md). Thus in the non-split, non-Hopf case the pair is as in §4 with
$$
\delta_i=c_i+qm_i\in\{-1,1\}.
$$
Put $z=\delta_1m_1+\delta_2m_2$. The simultaneous filling has homology order
$$
|c_1c_2-m_1m_2 q^2|=|1-qz|\in\{1,2\}.
$$
Hence $qz$ is $0,2$ or $3$. The order-two possibility requires $|q|=3$ and no outside unit weight. In an ordinary book both weights are one, so $z$ is even and $|q|\ge2$ forces $z=0$. The two diagonal entries then differ by two and sum to $-2q$.

For a branch of the planar reduction where Theorem 1 gives a genuine decrease in the number of page rims, see [local sets with all single-label extensions](all-local-extensions-and-disk-preserving-page-deletion.md).

## Classical inputs

* M. Culler, C. McA. Gordon, J. Luecke and P. B. Shalen, *Dehn surgery on knots*, Annals of Mathematics **125** (1987), cyclic surgery theorem.
* D. Gabai, *Foliations and the topology of 3-manifolds II* and *III*, Journal of Differential Geometry **26** (1987), winding-zero solid-torus surgery and Property R. For the solid-torus braid restriction see *Surgery on knots in solid tori*, Topology **28** (1989), and *1-bridge braids in solid tori*, Topology and its Applications **37** (1990).
* D. Bennequin, *Entrelacements et équations de Pfaff*, Astérisque **107–108** (1983). The braid inequality is also recorded in [Stoimenow, Theorem 4.3](https://arxiv.org/pdf/math/9805078#page=13).
* S. K. Donaldson, *The orientation of Yang–Mills moduli spaces and 4-manifold topology*, Journal of Differential Geometry **26** (1987). Only the simply connected closed definite case is used.

## Checks

[TwoUnknotSurgery.lean](TwoUnknotSurgery.lean) checks nine integer implications using Lean 4.19.0 and Std. In particular it treats both signs of the lens representative after writing (2) as $m_2=e+m_1a(q'+ak)$ with $e=\pm1$ and $q'=\pm q$. The lattice and surgery theorems are mathematical inputs.

[check_two_unknot_surgery.py](check_two_unknot_surgery.py) fixes the first adjacent pair in the chain and searches all square-two vectors extending it. The normalized counts in ranks three through nine are $1,0,0,0,0,0,0$. With $m_1,a$ between 2 and 64 it checks 158,634 signed torus parameters, both inversion choices included. It evaluates the permutation of every short braid surviving the exponent restriction in 251,937 cases with $3\le w\le64$ and $|t|\le64$. It also evaluates the signed cable determinant directly for $2\le |q|\le32$, $1\le m_i\le32$ and both signs at each component, finding 4,092 cases of order one and 124 of order two. These checks illustrate the arithmetic. They do not test whether link data occur in a planar book.

~~~sh
lean research/TwoUnknotSurgery.lean
python3 research/check_two_unknot_surgery.py
~~~
