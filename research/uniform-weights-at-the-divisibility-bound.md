# Uniform weights at the divisibility bound

Use the notation of [the finite affine bound](finite-affine-genus-and-local-unlinks.md). Write $s=|S|$. The proof below uses the actual Heegaard splitting at equality, including the way the filling cores map to its free quotient.

**In particular**, for the original pure planar time, a divisor $d>1$ supported modulo $d$ in disjoint selected balls needs just one such ball and cannot admit a second one with selected labels. The critical value $b-2=dG$ forces a single exceptional unknot, and every other actual weight is exactly $d$. See §§3–5.

## 1. Short rectangles with rim permutations

We record the precise extension of the [short rectangle theorem, §§1–3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md) that is needed. Let a bundle with compact connected orientable page $P$ and at least three **boundary tori** be filled to give
$$
             Y=M\ \#\ \big(\#^u(S^2\times S^1)\big),\quad
             u\ge1,\quad g(M)+u=1-\chi(P)=h .
$$
Here $g$ denotes Heegaard genus. Kill the $M$ factor to project onto $F_u$. If a filling core projects nontrivially, the absolute time degree of its filling meridian is at most one. The return may permute rims.

To check this consider a purported exception at torus $i$ with degree $m>1$. Pick two other tori $j,r$. Assign $i,j$ to the long product over $[\epsilon,1-\epsilon]$ and all others to the short product in [the two-product splitting, §2](finite-affine-genus-and-local-unlinks.md). At time zero take an embedded proper arc between chosen rims of $i,j$. Sweep it over $[-2\epsilon,2\epsilon]$, tracking an actual meridian at $i$ and any short transverse track at $j$. As in the short rectangle theorem, add a narrow subdisk of the meridian disk at $i$ and a pushed-in strip at $j$. This gives an embedded disk with boundary a circle in the interior of the long handlebody.

Lift the disk to the cover with deck group $F_u$. The solid torus at $i$ lifts to universal covers since its core has infinite order there. On one boundary cylinder use straight coordinates $(a,b)\in(\mathbb R/\mathbb Z)\times\mathbb R$, with $a$ meridional. The time map on this cylinder is
$$
                        ma+v b\pmod1
$$
after orienting the meridian and choosing origins. Here $v$ is the time value on a complementary longitude. These linear torus coordinates can be chosen for the bundle, since its restriction is the mapping torus of a cyclic orbit of circles. Downstairs there are $\gcd(m,|v|)$ rims per page at this torus. Upstairs there are exactly $m$ lines at a time, each meeting a fixed meridian $b=b_0$ once.

Project both long-side page arcs to one reference page of the long product. Their ends at $i$ are on different lines. Indeed, transport in the long interval can use the meridional direction at $i$, extending the trivialization over a page collar. Going once through both intervals changes $a$ by $1/m$ on the fixed meridian. This permutes the $m$ lines without a fixed line, whether or not the two ends project to the same rim downstairs.

The line at the first end has no other projected endpoint on it. Lift an arc from its downstairs rim to a free rim at $r$, transverse to the two projected arcs and with distinct endpoints from theirs. Infinitely many disjoint lifts start along the chosen line in either direction and only finitely many hit the two compact arcs. Use two clear lifts straddling the first endpoint and a thin parallel of the intervening line segment. This gives a compact arc between free rims crossing the first projection once and missing the second. Its product with the long interval is a proper disk in the lifted long handlebody meeting the lifted circle once.

By proper discontinuity and residual finiteness of $F_u$, the union of the two compact disks embeds in a finite regular quotient cover of degree $t$. The two lifted handlebodies are connected by surjectivity on fundamental groups. In the lifted splitting of genus $1+t(h-1)$, a local circle with a dual proper disk saves one genus by [the local graph bound, Theorem 1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5f9f0cfbcf88d86679684329103e3958f8beda98/research/local-graphs-and-disk-systems-in-heegaard-splittings.md). But the cover has $t$ copies of $M$ and $1+t(u-1)$ sphere products by lifting a sphere presentation of the free summand. Its actual genus is exactly $1+t(h-1)$. This proves the assertion.

## 2. Unit periods on a saturated slice

Assume $x(\psi)=G+K-1$ as in (6) of the finite bound. We know $S$ is an unlink, $s=K$, and no outside meridian has zero value. Restore $C$ to obtain the exterior of the unlink. Let
$$
  \rho:\pi_1(Q-\nu S)\longrightarrow F_s
$$
kill the $Q$ summand in the connected sum with $s$ solid tori. Use any splitting furnished by disjoint balls for the unlink. For $l\in C$ denote by $w_l$ the conjugacy class of the actual outside knot under this projection.

**Unit conclusions.** For rational or real $\psi$ at this equality,
$$
 \begin{aligned}
                  |\psi(\lambda_i)|&=1 &&(i\in S),\\
                  |\psi(\mu_l)|&=1 &&(l\in C,\ w_l\ne1).
 \end{aligned}                                                    \tag{7}
$$
Moreover $\psi(\lambda_i)$ for $i\in S$ is evaluated in the full link, so its value is $\sum_{l\in C}\operatorname{lk}(i,l)\psi(\mu_l)$.

First take rational $\psi$. In the $N$-sheeted cover of the finite bound one has $\delta=1$. Restore the outside tori along the actual meridians and fill each selected torus along a lift of the preferred longitude $\lambda_i$. This slope lifts once since its residue vanishes, and bounds a disk after restoring $C$. The closed filling $Y$ is the cover of
$$
                    Q\ \#\ \big(\#^s(S^2\times S^1)\big)
$$
induced by the residue on $F_s$. Indeed longitude filling on each local unknot exterior doubles its meridional disk to a sphere and gives a sphere product. The free part lifts by the graph cover of a bouquet of $s$ circles. Hence
$$
     Y\cong (\#^N Q)\ \#\ \big(\#^{\,1+N(s-1)}(S^2\times S^1)\big),
     \qquad g(Y)=1+N(G+s-1).
$$
The free projection upstairs is the restriction of $\rho$ to the covering subgroup with target the index-$N$ kernel in $F_s$. For example collapse the punctured copies of $Q$ in the lifted sphere presentation. The resulting free-group map is precisely the map to the covering graph.

The page has $1-\chi=g(Y)$. No filling meridian can have zero time value. Otherwise cap just its orbit of rims first and apply (3) of the finite bound to the remaining at least two tori, decreasing this upper bound by at least one. Every selected filling core projects to a conjugate of a nonzero power of a free generator. For an outside knot with $w_l\ne1$ the lifted core projects to a conjugate of a positive power of that word, again nontrivial. Apply §1. The filling meridians in question lift once and the primitive time upstairs is the pullback of $\psi$. This proves (7). The real statement follows by the rational approximation of §5 of the finite bound, or just by constancy of the displayed periods under changes of the selected coordinates.

## 3. A free quotient obstruction for every pure planar page

Suppose the original time $\phi$ has a connected planar page $P$, one rim per torus and pure return $f$. The following obstruction is independent of the genus inequality and needs no balls or filling.

**Lemma.** For every epimorphism $\pi_1X\to F_k$ with $k\ge2$, the image of $\pi_1P$ is all of $F_k$. In particular, no reduction $\phi\bmod d$ for $d>1$ factors through such an epimorphism.

For the second assertion suppose it factors. Map the degree-$d$ time covering subgroup onto the corresponding index-$d$ kernel in $F_k$. This is a surjection since the two subgroups are related by full preimage. On first rational homology the surjection is equivariant for the cyclic quotient acting by conjugation.

On the left the deck action is trivial. Indeed $X_d$ is the bundle with return $f^d$, and $f$ fixes the rim classes generating $H_1(P)$. Thus $X_d$ and $X$ have the same first Betti number, by the bundle sequence. The pushforward is onto over $\mathbb Q$ by transfer and hence an isomorphism. On the right the action is nontrivial. The corresponding connected cyclic cover of a bouquet of $k$ circles has first Betti number $1+d(k-1)>k$ and invariant dimension $k$ by transfer. This is a contradiction.

Finally the quotient of $F_k$ by the image of the page is cyclic, generated by the image of a time-one element. Any nontrivial such quotient admits a cyclic quotient of prime order, violating the second assertion after a change of generator. This proves the lemma.

For example, a primitive integral character factoring through such a free quotient has divisor **one** on the page. In the notation of the [general page divisor calculation](atg_r831_actual_ball_supported_integral_branch_characters_force_a_page_divisor_times_source_genus_and_split_count_bound.md) this gives $\gcd_{i<j}|k_i m_j-k_j m_i|=1$ for every such meridian vector $(k_i)$. In particular it applies to any primitive character supported in two or more disjoint balls each carrying some selected labels. On each classical exterior take the character divided by its own gcd as a map onto $\mathbb Z$ (any primitive map if it vanishes). After restoring the other labels, take the free product of these maps and kill the outside $Q$ factor.

## 4. The critical divisor

Orient to have $m_i=\phi(\mu_i)>0$. Put $c_i=\phi(\lambda_i)$ and $z_{il}=\operatorname{lk}(i,l)$. The one-rim condition gives $\gcd(m_i,c_i)=1$. Fix $d>1$ dividing every $m_l$ on $C$. Supply the balls and any quotients of §1 of the finite bound compatible with the residues $m_i/d\bmod\mathbb Z$.

**Already before equality one must have $K=q=1$.** Indeed restore $C$, take the free product of the given local quotient maps and kill the outside $Q$ factor. In each unrestricted ball use the map onto $\mathbb Z$ given by the local $m_i$ divided by their gcd. The resulting epimorphism from $\pi_1X$ to $F_K$ carries the time character modulo $d$. Apply §3. In particular, a genuine split into two selected local balls is impossible, even when all residues in one ball vanish. For example any pair $i,j$ in disjoint balls requires $\gcd_{l\ne i,j} m_l=1$.

By the finite bound,
$$
                                  b-2\ge dG.                       \tag{8}
$$
At equality the selected set consists of a **single local unknot** $i$, and
$$
 \begin{aligned}
          S&=\{i\}=\{j:d\nmid m_j\},\qquad |c_i|=d,\qquad
                            \gcd(m_i,d)=1,\\
          m_l&=d,\qquad \gcd(d,z_{li})=1\qquad(l\ne i),\\
          \left|\sum_{l\ne i}z_{il}\right|&=1 .
 \end{aligned} \tag{9}
$$

Indeed use $\psi=\phi/d$, with $N=d$ and $\delta=1$ since the original bundle is primitive. The unlink conclusion with $s=K=1$ gives the single unknot. For $i$, (7) gives $|c_i|=d$ and hence $\gcd(m_i,d)=1$. For $l\in C$ one has
$$
                           c_l\equiv z_{li}m_i\pmod d .
$$
The left side is a unit modulo $d$. Thus already the abelianization of $w_l$ is nonzero. Now (7) gives $m_l=d$. Substitution in the selected longitude equation gives the signed row sum in (9). Furthermore §5 of the finite bound shows that the pair of $i$ with **any** other label is nonlocal.

In particular two or more selected labels in one ball give $b-2\ge dG+1$. A single nonunit exceptional weight also forces this strict bound for composite $d$.

## 5. An ordinary minimal book in the time cover

At equality in (8), keep the same degree-$d$ time cover but now cap the selected rim at its **page slope**. Restore the outside meridians as before. This gives an ordinary planar open book on
$$
                   Y'=\#^d Q,\qquad g(Y')=dG=b-2 .               \tag{10}
$$
Its $b-1$ remaining rims realize the genus by doubling the page. The free-boundary return is obtained by capping the selected rim of $f^d$. This assertion allows boundary twists when changing to the actual binding markings.

Over the local exterior the cover is connected of degree $d$, with boundary basis lifting $d\mu_i,\lambda_i$. Indeed $m_i$ is a unit modulo $d$ and $d\mid c_i$. After closing its $d$ sphere holes the local exterior is the ordinary solid-torus cover of a solid torus with disk slope lifting $\lambda_i$. The old page rim
$$
                     m_i\lambda_i-c_i\mu_i
$$
lifts once. In the displayed basis its coefficient on the lift of $d\mu_i$ is $\pm1$. The new local closed comparison is therefore a genuine genus-one presentation of $S^3$ with unknotted inverse core. That core bounds a disk avoiding the $d$ sphere holes by disk surgery. The sphere graph is a star, giving (10). Every remaining torus has one rim and true meridian time $m_l/d=1$. Hence the book is ordinary.

This supplies necessary geometry at equality. It does not force the local support in (8), establish preservation of outside spanning disks in a branched cover, or exclude all such minimal books.
