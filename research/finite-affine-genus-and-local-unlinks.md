# A finite affine genus bound and the local unlink at equality

This develops the affine lower bound with local meridional free quotients. Keep the local **exteriors** open in a single finite cover. Their excess Heegaard genera occur separately in the inequality. In particular, equality forces all selected labels to form an actual unlink, even if the supplied quotient identifies or kills some of the meridians.

## 1. Data and inequality

Let $X$ be the exterior of a link on $b\ge3$ labels in a closed oriented integral homology sphere $Q$ of Heegaard genus $G\ge2$. Write $\mu_i,\lambda_i$ for the actual meridian and preferred longitude, and $x$ for the Thurston norm. Take a nonempty proper set $S$ of selected labels and let $C$ be the rest. Supply disjoint balls $B_1,\ldots,B_q$ in $Q$, each containing its nonempty selected sublink $S_j$, with the $S_j$ partitioning $S$. The balls may meet the other strands. Let $E_j$ be the ordinary exterior of $S_j$ in the known sphere obtained by closing $B_j$ with a ball.

Take a rational class $\psi$ in an open fibered cone of $X$ with
$$
         \psi(\mu_l)\in\mathbb Z \qquad(l\in C).
$$
There is always a nonzero value on this list. Otherwise take the bundle of a primitive multiple on the same ray and cap the rims at $C$ by their actual meridians. The result is a surface bundle with nonempty boundary, hence irreducible, whereas it contains the punctured $Q$ across a separating sphere with a boundary torus on the other side. The punctured $Q$ cannot be a ball. Here and below capping an orbit of rims uses the mapping torus of the permuted capping disks, a solid torus with the indicated meridian.

Put
$$
 \begin{aligned}
 N&=\min\{n>0:n\in\mathbb Z,\ n\psi\text{ integral}\},\\
 \delta&=\gcd_i |N\psi(\mu_i)|,\qquad
 Z=\{l\in C:\psi(\mu_l)=0\},\\
 D(\psi)&= x(\psi)-\sum_{l\in Z}|\psi(\lambda_l)|.
 \end{aligned}
$$
Use the cyclic cover given by the character $\psi\bmod\mathbb Z$ with image of order $N$. It extends over restoration at all the actual meridians of $C$. On $E_j$ write $n_j$ for its image order, $d_j=N/n_j$, and $\widehat E_j$ for the corresponding connected $n_j$-sheeted exterior cover. Order one is allowed throughout.

Choose $k_j=1$ with no further condition, or give a surjection $\pi_1 E_j\to F_{k_j}$ onto a free group of rank $k_j\ge2$ through which the residue character on $E_j$ factors. The usual meridional free quotients suffice. Put $K=\sum_j k_j$. Let $a(V)$ be Heegaard genus with every boundary component on the same side. For a closed manifold this is ordinary genus.

**Finite bound.** Define
$$
       e_j=a(\widehat E_j)-1-n_j(k_j-1).
$$
Then
$$
 \boxed{\displaystyle
       \frac{D(\psi)}{\delta}\ \ge\
       G+K-1+\sum_{j=1}^q\frac{e_j}{n_j},\qquad e_j\ge0 .}       \tag{1}
$$
Moreover,
$$
      e_j=0\quad\Longleftrightarrow\quad
      S_j\text{ is an unlink in }B_j\text{ and }|S_j|=k_j .     \tag{2}
$$
Each failing ball thus costs at least $1/n_j$. A further computable lower bound for $e_j$ is the number of boundary tori of $\widehat E_j$ minus $1+n_j(k_j-1)$. Count $n_j$ divided by the order of the peripheral image for each base torus. The preferred longitude used in that count is evaluated after restoration at $C$, with its meridional linking formula in the selected link.

## 2. The upper splitting with several rims on one torus

For a compact connected orientable page $P$, suppose there are at least two **tori**. The monodromy may permute rims. Fill all the tori, or fill a nonempty proper subset and leave the others open, with arbitrary primitive slopes on the filled ones. In both cases
$$
                           a\le 1-\chi(P).                        \tag{3}
$$

Here are details extending the [open-port construction, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/exterior-genus-and-unlinks-at-the-local-bound.md). Trim off a full collar of every open torus. Cut the remaining bundle at two page times into two products. Assign every open collar to one product and every filling solid torus to the other. In the closed case partition the fillings into two nonempty sets. Attach each assigned piece along its vertical annuli on that product. The two products thus enlarged meet in the pages and the remaining vertical annuli, with corners to be rounded.

Each product has a free rim belonging to a torus assigned to the opposite product. Join each assigned rim to that free rim by disjoint strips on the page. One can cut successively along arcs between different boundary circles, keeping the surface connected and using separate small intervals of the original free rim. A thin collar of each assigned rim with its strip is an annulus with one frontier arc. Cutting off all these annuli leaves a connected surface of the same genus with one fewer hole per removed annulus.

Crossing each cut-off annulus with the time interval gives a collar extension of its designated vertical annulus, meeting the remaining product along one disk. Absorb these extensions into the assigned pieces. For a piece with $t$ annuli the first attaching disk connects it to the remainder, adding one to positive genus, and the other $t-1$ disks give ordinary one-handles. For a torus collar its original outer torus stays on the negative side. This describes two handlebodies in the closed case, and a handlebody and a compression body with all negative boundary on the latter side otherwise. The sum of all $t$ on each side restores exactly the genus lost by cutting off the annuli on that side. This proves (3).

## 3. Compute both sides in one cover

The actual meridians are a basis of integral first homology. Thus $\gcd(N,\delta)=1$, the image of $\psi$ is $(\delta/N)\mathbb Z$, and on the covering subgroup it is $\delta\mathbb Z$. In the cover take the connected page of the pullback divided by $\delta$. The cover is a pure time cover. The primitive character downstairs is $N\psi/\delta$, so its reduction modulo $N$ gives the same kernel. The page is therefore a single copy of the primitive page and has negative Euler characteristic $Nx(\psi)/\delta$.

For $l\in Z$ cap every rim above $l$ first. The actual meridian lifts once and is the rim slope. A degree-$t$ covering torus there contributes $t|\psi(\lambda_l)|/\delta$ rims, by the index of its time image. The total degree over $l$ is $N$. In particular, this charge uses the preferred longitude in the **whole** original link. Leave all lifts of $S$ open and fill the other lifts of $C$ along their actual meridians. At least one torus of each kind remains before those fillings. By (3) the resulting exterior $V$ satisfies
$$
                          a(V)\le 1+ND(\psi)/\delta .             \tag{4}
$$

Compute $V$ instead by restoring $C$ downstairs and lifting the ball spheres. The outside region has $N$ copies, since the residue character vanishes there. There are $d_j$ local pieces of type $\widehat E_j$ with $n_j$ balls deleted from each, and $Nq$ gluing spheres. The incidence graph is connected. Gluing along a spanning tree gives interior connected sums. Each extra edge adds $S^2\times S^1$. Hence
$$
 \begin{aligned}
   \beta &= 1+N(q-1)-\sum_j d_j,\\
   a(V)&=NG+\beta+\sum_j d_j a(\widehat E_j)\\
       &=1+N(G+K-1)+\sum_j d_j e_j.
 \end{aligned} \tag{5}
$$
For additivity use [alignment of a prescribed sphere, Corollary 1.4](https://arxiv.org/pdf/2003.08523#page=3) and cut a minimal splitting along a separating connected-sum sphere. The negative boundary stays on the designated side in each summand. The reverse inequality comes from summing splittings. Equations (4) and (5) give (1).

## 4. Rigidity of the local term

A splitting realizing $a$ gives a generating set of size $a$ from its handlebody. For $k_j\ge2$ the covering subgroup surjects onto the index-$n_j$ kernel in $F_{k_j}$, a free group of rank $\ell=1+n_j(k_j-1)$. For $k_j=1$ there is also a surjection onto $\mathbb Z$. Restrict a nonzero integral character of the classical exterior to the finite-index subgroup and divide by its divisibility. Thus $a\ge\ell$. If $a=\ell$, the two surjections
$$
               F_\ell\longrightarrow\pi_1\widehat E_j
                         \longrightarrow F_\ell
$$
have isomorphic composite by Hopficity. The middle group is free.

No $\mathbb Z^2$ can occur in $\pi_1 E_j$, since it would intersect that finite-index free subgroup in another $\mathbb Z^2$. Every boundary torus therefore compresses by the loop theorem. On the $i$-th torus the compressing slope has zero meridian coefficient, by mapping to the exterior of just the $i$-th knot and taking homology. It is the true preferred longitude. These disks can be chosen disjoint. Keep earlier disks, remove intersection circles on a new disk by surgery along innermost subdisks of earlier disks and push off. They can also be kept off the closing ball by the same sphere surgery, using innermost circles on its boundary. Extending across the standard longitude annuli gives the unlink in the supplied ball.

Its exterior group is free of rank $|S_j|$, so Schreier's formula gives $|S_j|=k_j$. Conversely an unlink exterior is a connected sum of solid tori. Its connected finite cover is a sum of solid tori and sphere products, by the same sphere decomposition. Its genus with all boundary together equals its free rank by summing genus-one splittings and using the rank lower bound. This proves (2).

## 5. Equality on a slice

If $D(\psi)=\delta(G+K-1)$, the selected labels are a joint unlink with $|S|=K$. In particular at the simpler equality
$$
                              x(\psi)=G+K-1                      \tag{6}
$$
one has $\delta=1$ and $Z=\varnothing$, since the character on each peripheral torus of a bundle is nonzero.

The same unlink and nonvanishing conclusions at (6) hold for a real fibered class with the outside meridian values fixed integral and the selected periods factoring through the given quotients modulo $\mathbb Z$. Indeed these factorization conditions are locally rational affine equations prescribing integer periods on the integral homology kernel of each quotient map. In a small connected patch their values cannot vary. The equality locus is rational affine there by linearity with integral coefficients on the cone. Use rational points dense in that locus, with no restriction at the $k_j=1$ balls. If all outside values were zero, rational approximation alone would already contradict §1.

Once the unlink is known, take its singleton balls. All selected periods may now vary independently in a neighborhood of the point, keeping the outside values fixed. By (1) and continuity $x\ge G+|S|-1$ throughout that patch. Its linear functional on the cone must therefore vanish on each selected coordinate direction. Also the outside integer values have gcd one. Otherwise divide the whole class by this gcd and apply the same singleton bound. These assertions do not require the initial free quotients to be defined on an open set of all selected periods.

No further outside label can lie jointly in a ball with this entire unlink. Indeed, if at least one other outside label remains, enlarge the selected set by that label in such a ball. The original unlink is still an unlink there by disk surgery off the ball sphere. Restoring the added meridian gives a quotient onto $F_{|S|}$ through which the new residue factors. For $|S|=1$ just use the unrestricted bound. Equality (6) would force $|S|+1=|S|$. If no other label remains, containment of the full link in a ball contradicts irreducibility of its bundle exterior.

See [uniform weights at the divisibility bound](uniform-weights-at-the-divisibility-bound.md) for further consequences of the exact splitting at equality.
