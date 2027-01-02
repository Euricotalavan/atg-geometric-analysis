# Lifting sections in the free cover

A useful way to test a heavy core is to separate the lifts of another section. This works even for two sections known to have zero linking but not known to bound disjoint disks.

## 1. A sharp bundle and its free cover

Write $D=S^2\times S^1$. Consider a closed filling
$$
       Y=M\# V,\qquad V=\#^r D,\quad r\ge1,\quad g(M)\ge2
$$
of a bundle with compact connected orientable page $P$ and at least three boundary tori. Assume $M$ is an integral homology sphere and
$$
                         1-\chi(P)=g(Y)=g(M)+r=h .
$$
Let $q$ be projection to $\pi_1(V)=F_r$. Call a filling core $K$ heavy if its meridian has absolute time degree greater than one. By [the free projection theorem, §1](free-directions-after-partial-page-caps.md) each such $K$ dies under $q$. Its lifts to the regular $F_r$-cover $Y_\infty$ are closed curves of covering degree one.

Supply disjoint sections $J$ of the bundle, lying together on the punctured $V$ side of the specified sphere. Keep those with trivial projection under $q$. In $Y_\infty$ choose any nonempty **finite** collection $C$ of distinct lifts of these sections, allowing different translates of the same section. Write $l=|C|$.

**Theorem.**

1. The chosen link lies in an embedded ball. Its classical exterior there, closing the ball by another ball, has genus $l$ with all ports on one side. In particular each individual lift is an unknot.
2. For **every** single lift $J^*$ and **every** heavy lift $K^*$ we have
$$
                         \operatorname{lk}_{Y_\infty}(K^*,J^*)=0.       \tag{1}
$$
3. If $C$ is an unlink in the ball, every $K^*$ has trivial word in the free group of its complement after killing the $M$ factors. For simply connected $M$ this is the actual group of the complement in $Y_\infty$.

The unlink test in part 3 can use the generator bound in part 1 and the [free quotient criterion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/exterior-genus-and-unlinks-at-the-local-bound.md). The theorem makes no joint disk claim based solely on the separate unknot tests.

## 2. A ball and a finite quotient

Cut $V$ along the $r$ standard nonseparating spheres to obtain a sphere with $2r$ open balls removed. The universal cover is assembled on the Cayley tree, with one copy of this punctured three-sphere per vertex. Choose the connected sum ball away from the cutting spheres. In $Y_\infty$ one also replaces such a ball in each vertex by a punctured copy of $M$. Regard the original punctured $V$ side upstairs as the complement of these punctured copies.

A finite subtree containing $C$ in the interior of its piece exists by compactness and local finiteness. The part of this piece on the $V$ side is a three-sphere with finitely many open balls removed, by successive attachments along spheres. In the capped three-sphere join the complementary balls along a tree of embedded arcs missing $C$. The regular neighborhood of this tree of balls is a ball. Its closed complement is a ball as well, by the ordinary Schoenflies theorem in the known sphere. Slightly enlarging the tree neighborhood first gives a supporting ball $A$ strictly inside the punctured piece.

The free group is residually finite. Given any compact piece just constructed we can embed it by projection into a connected regular finite quotient cover $Y_n$ of degree $n$. Indeed only finitely many deck translates meet it. Choose a finite quotient keeping the nonidentity elements of this list nontrivial. We may include any specified compact lifts, paths and spanning chains beforehand by increasing the finite subtree. With $u=1+n(r-1)$ we have
$$
                      Y_n=(\#^n M)\#(\#^u D),\qquad
                      g(Y_n)=1+n(h-1).                                 \tag{2}
$$

## 3. Why the lifted page is sharp

The lifted bundle exterior is connected, since only core circles have been removed from a connected covering manifold. Its page might initially have $e$ components over a time. The return permutes them transitively. The connected first-return page then has covering degree $n/e$ over $P$, and the number of boundary tori remains at least three. By [the two-product estimate for permuted rims](free-directions-after-partial-page-caps.md) and (2),
$$
               1+n(h-1)\le 1+(n/e)(h-1).
$$
Hence $e=1$ and this splitting is sharp. The $l$ chosen lifts are still distinct sections in the finite cover. The absolute time degree of any lifted filling meridian is unchanged.

Drill just these sections, leaving their tori open. The page now has $l$ extra punctures. The genus bound with all open boundaries on one side is $1+n(h-1)+l$. Indeed assign all the open torus collars to one product, all the filled solid tori to the other, as in [the exterior construction, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/exterior-genus-and-unlinks-at-the-local-bound.md). Multiple annuli on a filled torus are handled as in §1 of the two-product estimate above. The manifold is $Y_n\#E_C$ with $E_C$ the classical exterior computed in $A$. Additivity and (2) give $a(E_C)\le l$, and its negative boundary gives the reverse inequality. Applying the same proof to just one lift gives a solid torus exterior. This proves part 1.

## 4. Reading words and linking

Suppose $C$ is an unlink in $A$. Fill the drilled tori of §3 at the preferred longitudes in $A$. This produces
$$
                         (\#^n M)\#(\#^{u+l}D).
$$
The genus is exactly $1+n(h-1)+l$ by additivity. The page with its $l$ extra punctures is unchanged. The short rectangle theorem now kills each heavy lift in the free projection of rank $u+l$. In this calculation the longitude fillings do not change the fundamental group of the drilled manifold, since the longitudes already bound disks there.

To see the assertion upstairs, fix $K^*$ as well as $C$. A loop representing $K^*$ can be evaluated after killing the $M$ factors by replacing any traversals of punctured $M$ pieces by paths on their spherical boundaries. This is independent of the replacements. Include the resulting loop and the required vertices in the finite subtree of §2. After filling the $M$ ports by ordinary balls, this tree piece is simply connected before drilling $C$. Its complement of $C$ has precisely the free group on the meridians in $A$. It includes into the complement in the entire universal cover of $V$ with the same group, by van Kampen along the tree spheres. On projection to the finite quotient it maps **injectively** into the free group just used. In fact the ball $A$ splits off this entire meridian free factor there as well. This verifies part 3 without asserting that the infinite cover with just $C$ drilled is a cover of the finite drilled manifold.

Now take $l=1$. The previous word is the linking number, with sign fixed by the meridian. Indeed $H_1(Y_\infty;\mathbb Z)=0$ by the tree of pieces and the homology of $M$. Both lifts bound compact chains, and linking is independent of the chains since the other curve is nullhomologous. A disk for $J^*$ in $A$ reads the meridian exponent and is disjoint from the $M$ pieces. This proves (1).

## 5. Applications to the original chart

First take a [partial local cap with a full free quotient](extensions-of-local-sets-at-full-nullity.md). The inverse sections of the capping lie together on the $V$ side. In the old meridian coordinates of that note the class of $J_i$ in $C_T$ can be represented by any integral slope on its original torus meeting $\rho_i$ once, up to sign. For $r=1$, vanishing of this class is exactly the condition for applying the theorem to its lifts. For $r>1$ test the word itself.

There is another application directly at a saturated local set $S$ of size $s$. After capping it, take a nonempty inverse unlink $J_I$ in the comparison ball. Write $r=|I|$. Drill just $J_I$ and fill them at their preferred longitudes. This gives precisely the setup of §1 with $M=Q$. Indeed the extra $r$ punctures raise $1-\chi$ and the genus by $r$, and the remaining inverse sections lie in the sphere-product summand. The projected group is exactly the free unlink group after killing $Q$. The new tori have meridians of degree one. Any other inverse section with trivial word in the free group can now be used in §1.

In particular, let $J_i,J_j$ be any two inverse sections with linking number zero. Take $I=\{i\}$, which is an unlink by [the single-port bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/exterior-genus-and-unlinks-at-the-local-bound.md). In the infinite cyclic cover just described, fix a lift of $J_j$ and a lift of a retained heavy core $K$. With $t$ a deck generator, **every coefficient** in
$$
             \sum_{a\in\mathbb Z}
                    \operatorname{lk}(K^*,t^a J_j^*)\,t^a
$$
vanishes by part 2. This is a finite Laurent polynomial by compactness of a bounding chain. Vanishing of its sum alone would only give the downstairs linking constraint. No simultaneous disk assumption for $J_i,J_j$ enters here.

The [coefficient calculation](reading-heavy-coefficients-in-the-free-cover.md) describes how to read this condition in the actual exterior group.
