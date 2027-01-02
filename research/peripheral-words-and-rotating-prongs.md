# Peripheral words and rotating prongs

Let a link in a closed oriented integral homology sphere $Q$ have a pseudo-Anosov suspension on its exterior. At component $i$ write $\mu_i,\lambda_i$ for its actual meridian and preferred longitude. Write $D_i=k_i\delta_i$ for the entire stable degeneracy locus, with $\delta_i$ primitive and $k_i$ the number of parallel circles. Use $\Delta$ for absolute slope intersection, extended by multiplicity. Put
$$
         d_i=\Delta(\mu_i,D_i),\qquad
         B_0=\{i:d_i=0\},\quad B_1=\{i:d_i=1\},\quad B=B_0\cup B_1 .
$$
These are the [total cusp intersections of R788](poincare-r03-seat3-R788-every-actual-finite-source-pseudo-anosov-braid-link-filling-has-a-small-total-degeneracy-slope-and-three-one-prong-tip-visits.md). They are independent of any metric cusp length convention.

Choose disjoint sets $R,J$ with $B_0\subseteq R$, $B_1\subseteq R\cup J$ and $R$ nonempty. For each $j\in J$ take any integer $n_j\ge2$. All other meridians outside $R\cup J$ are restored. Write
$$
             \Gamma=\pi_1(Q-\operatorname{int}\nu K_{R\cup J})/
                          \langle\!\langle\mu_j^{n_j}:j\in J\rangle\!\rangle .
$$
Thus the meridians with relations all have $d_j\ge1$. The unmarked restored cores all have $d_j\ge2$.

**Theorem.** For any $i\in R$ the entire peripheral group of $i$ embeds in $\Gamma$. Take a nonzero element $s$ in this torus group, with $\Delta(s,\delta_i)>0$.

1. If $s$ is conjugate in $\Gamma$ to another element of the $i$ torus group, the two are equal there as **oriented** classes. In particular $s$ is not conjugate to its inverse.
2. It is not conjugate to any element from a different peripheral group, including images at $J$, or to any power of a restored core.
3. If $s$ is primitive on the torus, it is not a proper power in $\Gamma$.
4. In particular $s$ cannot be a product of at most two elements of order dividing two, even allowing arbitrary conjugation of the factors.

The conclusion on a product of two involutions follows from the first assertion since conjugation by either factor reverses the product. The identity and order-two cases are excluded by the embedding. The assumptions allow $J$ empty. They also allow keeping a single extra torus of interest in addition to the short ones. See the [disk consequences](short-degeneracy-contacts-on-actual-disks.md).

## 1. A family of simultaneous fillings and actual cyclic covers

Fix $i$ and put $N=\operatorname{lcm}_{j\in J} n_j$, with empty lcm one. Choose slopes on $R$ with total intersection at least two. At $i$ we use **any** primitive
$$
           \alpha=p\mu_i+q\lambda_i,\quad p\equiv1\pmod N,\quad
                         \Delta(\alpha,D_i)\ge2.                        \tag{1}
$$
At every other $l\in R$ choose the same congruence on $p_l$ and in addition $q_l\equiv0\bmod N$. These choices exist. If $\delta_l$ is not longitudinal, take $p_l=1$ and $q_l$ a sufficiently large multiple of $N$. If it is longitudinal, take $q_l=N$ and $p_l=1+tN$ large. Outside $R$ use the original meridians.

There is an actual connected cyclic branched cover of degree $N$ of this filling with branch indices exactly $n_j$ on $J$ and no other branching. Indeed send $\mu_j$ to $u_j=N/n_j$ modulo $N$ on $J$, all remaining meridians except $\mu_i$ to zero and
$$
                       \mu_i\longmapsto -q\sum_{j\in J} z_{ij} u_j ,
               \qquad z_{ij}=\operatorname{lk}_Q(K_i,K_j).
$$
Meridians are a homology basis and preferred longitudes have their linking rows. Thus every filling slope on $R$ has value zero and the displayed orders are as required. The $u_j$ generate the cyclic group. Extend the cover over the solid tori by the corresponding meridian disk models. At $i$ an unbranched lift of the core may have longitudinal degree greater than one. This is allowed.

## 2. The action on the orbit plane

Use the blowdown of the suspension along the chosen meridians and lift it to the cyclic cover $W$. We use two published facts in their following forms.

* [Boyer, Gordon and Hu, §§2.2, 3.1 and the local intersection computation on p. 12](https://arxiv.org/pdf/2306.10357#page=10) give the flow construction. The lifted meridian intersects the lifted degeneracy locus $n_j d_j$ times at $j\in J$. Elsewhere take the total intersection with the actual chosen filling slope. These numbers are all at least two. Thus the lifted flow is pseudo-Anosov, with the lifted filling cores closed orbits. The downstairs flow at a branched core need not itself be pseudo-Anosov. Only the local blowdown and the multiplication of the intersection count are used. The cover here was constructed in §1 and does not use their general orbifold covering step, their annulus lemma, or their representation theorem.
* By [Fenley and Mosher, Proposition 4.1 and its proof](https://arxiv.org/pdf/math/9507216#page=27), also [Boyer, Gordon and Hu, Theorem 2.1](https://arxiv.org/pdf/2306.10357#page=8), the lifted flow on the universal cover of $W$ has orbit plane $\mathcal O\cong\mathbb R^2$, and the orbit projection is a locally trivial line bundle. The lifted stable leaves are proper.

Let $\mathcal G$ be the group of all lifts to this universal cover of the cyclic deck transformations of $W$, including the lifts of the identity. They preserve the flow, in particular its time orientation. There is a homomorphism $\Gamma\to\mathcal G$ by lifting based loops away from the branch link. Indeed the regular covering off the branch link has this deck action, transitive and free on a fiber there. A meridian at $j\in J$ taken $n_j$ times lifts to the boundary of a meridian disk in $W$ and dies on the universal cover. This gives the stated map without a faithfulness assumption.

For an unbranched filling core, fix one lifted flow line. Its stabilizer in $\mathcal G$ acts on it by translations through integral periods of the **downstairs** core. This action is faithful since any lift fixing a point off the branch link is the identity. A peripheral class $v$ stabilizes the line selected by its basing. Measured in the corresponding choice of period and sign, its shift is
$$
                            [\alpha,v]                                  \tag{2}
$$
at the marked $i$ torus, where brackets denote oriented determinant in $(\mu_i,\lambda_i)$. Indeed the meridian of the filling has shift zero and a complementary longitude goes once around the downstairs orbit. This also shows that the stabilizer here is infinite cyclic. At a branched core we shall only need that its peripheral image stabilizes a lifted orbit.

## 3. A unique fixed point

Take $\alpha$ as in (1). Set $a=\Delta(\alpha,\delta_i)>0$. At an unbranched core the stable prong count is $k_i a$. The permutation after one downstairs turn has order $a$, with $k_i$ cycles of length $a$. To verify this directly, the prongs are read by cutting the torus along the filling meridian. Following the stable boundary trajectories from cut to cut gives the return permutation up to inversion. Each of the $k_i$ parallel primitive curves meets that meridian $a$ times. Equivalently these curves are the boundary tracks of the stable prongs of the filled orbit. A lifted shift by one downstairs period uses that same local return marking even if the closed orbit in $W$ makes several downstairs turns.

For a given $s$ as in the theorem arrange
$$
                        a>\Delta(\delta_i,s)>0.                         \tag{3}
$$
Then $a$ cannot divide $[\alpha,s]$. Indeed expanding $\delta_i,s$ in an integral basis starting with $\alpha$, such divisibility would imply $a\mid[\delta_i,s]$. Consequently the shift (2) for $s$ rotates the prongs nontrivially.

It follows that the image of $s$ has **just one fixed point** on $\mathcal O$, the marked orbit. Here is the separation argument. The stable rays at a lifted periodic orbit project to a properly embedded star in the orbit plane. In the regular two-prong case use the two halves of a line. In detail the weak stable half-leaves abutting the lifted orbit are flow products of rays with the orbit direction, from the stable prong model continued by backward flow. Different rays are disjoint off the orbit by the stable foliation, or by following them forward into that model. Properness passes to the plane by taking a section of the orbit bundle over any compact disk and using properness of the lifted leaves. Thus consecutive rays bound the complementary sectors of this star. The action preserves their cyclic order. A nonidentity cyclic shift moves every ray and every sector, proving the assertion.

## 4. Varying the marked slope

In (1) one can take infinitely many different slopes satisfying (3). For later use the shifts $[\alpha,s]$ for these slopes have gcd one when $s$ is primitive. Write $s=u\mu_i+v\lambda_i$.

* If $\delta_i$ is not longitudinal, take $p=1$ and all sufficiently large $q$. The shifts $v-qu$ have gcd one.
* If $\delta_i$ is longitudinal, take $p=1+tN$ for every sufficiently large $t$ and use both $q=1$ and $q=1+p$. The shifts $pv-u$ and $pv-(1+p)u$ have common divisors dividing $pu$. In particular any prime dividing all the shifts must divide $u$ since the $p$ have gcd one. It must then divide $v$ too, which is impossible.

For any nonzero peripheral element, even in the degenerate direction, choose just one filling in (1) giving nonzero shift. This proves peripheral injectivity. Now assume (3). A conjugator from $s$ to another class of its own torus must stabilize the marked orbit. Indeed the conjugate has only one fixed point, and fixes that orbit. Its shift is therefore unchanged. Equality of the two determinants for infinitely many slopes proves equality of the original vectors. An element from another torus or a power of a different filling core stabilizes a lift of that other orbit. This cannot be the image of the unique fixed point by a deck transformation, since the orbits downstairs are distinct. This proves assertions 1 and 2.

If $s=w^l$ with $l>1$, the image of $w$ commutes with the image of $s$ and hence stabilizes the same unique orbit. The period shift is integral. Thus $l$ divides $[\alpha,s]$ for every test in (3), contradicting the gcd calculation for primitive $s$. This proves assertion 3 and finishes the proof.
