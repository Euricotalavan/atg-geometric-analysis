# Exchange rigidity and simultaneous root restoration

Let $T$ be a labelled sublink of a closed pure braid in $S^3$, with at least two components. Suppose **every pair in $T$ has nonzero linking**. Call all remaining components $J$. The axis is denoted by $A$.

**Theorem A.** If $J$ is an unlink in disjoint balls missing $T$, with no requirement on where the balls meet $A$, the braid is conjugate to a braid supported in one subdisk containing the $T$ tips alone. Consequently $J$ bounds simultaneous disjoint disks missing $T$, each transverse to $A$ in just one point.

Here braid support includes the full twist on the indicated subdisk if needed. The conclusion excludes twisting the outside tips around that disk. The proof uses the classical split braid theorem and an obstruction to a first change of conjugacy class. The pair-linking hypothesis enters at two different steps.

**Theorem B.** Use the actual four-site comparison of [the four-site theorem, §4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ce0ca2b6c8a34183aebdd40371090b224904da2a/research/a-fibered-axis-and-four-site-restoration.md). At a site $w$ assume the three pair linkings in the disk braid with axis $w$ are all nonzero. In the full branch completion the inverse cores of **all singleton branches at $w$ together** bound disjoint disks, each meeting $w$ once and missing the other roots. Any subcollection of these branches can be restored while preserving the entire four-root exterior with its meridians. Moreover, deleting all these singleton vertices from the original one-site clasp graph leaves a connected graph of cycle rank at least $G=3$.

There is at least one such site by [four-strand separation, §5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/48d0842db929c8fdf1154b904825b374448e3915/research/a-four-strand-separation-theorem-and-meridian-disks.md). The singleton conclusion uses only the arithmetic of that section from this reference. We also give an extension to several sites and one to selected inverse curves from larger branches.

## 1. An exchange on a braid supported in one disk

Work on the disk with $n$ marked interior points, fixing the outside circle pointwise. Mapping classes act on the left. We use the standard form of exchange moves up to conjugacy, as in [Shinjo–Stoimenow, §2.2, Figures 2–3](https://arxiv.org/pdf/1103.2510#page=4) and [Ito, Definition 1](https://arxiv.org/pdf/1908.01485#page=1). The two words are
$$
 XY,\qquad X\tau^l Y\tau^{-l},
$$
where $X$ acts on the first $n-1$ tips, $Y$ on the last $n-1$, and $\tau$ is the full twist on tips $2,\ldots,n-1$. One may use any integer $l$. With at most one middle tip there is nothing to prove.

Suppose $\phi=XY$ is pure and supported on a subdisk $R$ containing just the tips in $T$. Write $p,q$ for tips $1,n$ and take disjoint standard arcs $a,b$ from distinct points of the outer boundary to $p,q$, respectively. We refer to these arcs as tethers. Thus $X$ fixes $b$ and $Y$ fixes $a$. In particular
$$
 \phi(a)\text{ can be made disjoint from } b,\qquad
 \phi^{-1}(b)\text{ can be made disjoint from } a.                 \tag{1}
$$
The linking of $p,q$ is zero. Indeed, in each of the two factors both extreme tips return to themselves since their permutations multiply to the identity and each fixes one extreme. Their two-tip braid in each factor is trivial by its support. Thus at least one extreme is outside $R$. By interchanging $(a,p)$ with $(b,q)$ and using $\phi^{-1}$ when necessary we may take $p$ outside.

If $\phi$ fixes $a$ up to isotopy then $X$ fixes both tethers up to isotopy and commutes with $\tau$. In fact the two tethers can be fixed simultaneously, by cutting along one and removing bigons with the other. The middle curve is the inside frontier of a neighborhood of the outer circle and both tethers, so is preserved up to isotopy. Likewise if $\phi$ fixes $b$ then $Y$ commutes with $\tau$. In either case the exchange preserves conjugacy class.

Arrange $\partial R$ in minimal position with the two disjoint tethers, by empty bigon removal. Moving $R$ by isotopy rel tips does not affect the support assertion. If either tether misses $R$, the previous paragraph applies. We show that they cannot both enter $R$.

## 2. The first passages through the support disk

Suppose both enter. Let $c$ be the first subarc of $a$ in $R$ and $d$ the first of $b$, with entry points $a_0,b_0$ on $\partial R$. Since $p$ is outside, $c$ is a chord. Both sides contain tips by minimality. The arc $d$ is either another such chord or ends at the interior tip $q$.

Choose a representative $f$ of $\phi$ equal to the identity off the interior of $R$. We need to compare disjointness before and after $f$ **with the entry points fixed**. We claim that $d$ can be carried by an isotopy of $R$ fixing $a_0,b_0$ and the tips to an arc disjoint from $f(c)$. In this claim the other end of a chord $d$ may slide on $\partial R$.

To see this, start with $f(a),b$. Arrange transversality in the interior of $R$. All intersections are there, since outside, including near $\partial R$, the two arcs are the original disjoint arcs. Both are individually minimal with $\partial R$. By (1) we can remove empty bigons between them, holding $b$ fixed. We detail how to perform each move.

* In such a bigon the circle $\partial R$ cuts out arcs joining different sides of the bigon. A same-side arc would give an innermost empty bigon with $\partial R$ for one tether. A whole circle inside is impossible since $R$ has tips.
* Slide the side on the moving tether across the bigon, following the fixed side closely and rounding at the two corners in the interior of $R$. Each crossing with $\partial R$ slides along the corresponding cutting arc, in order, with no gain or loss. All remaining intersections of the tethers are still in the interior of $R$. Both tethers therefore stay minimal with $\partial R$.
* The first outside portions, from the outer endpoints to $a_0,b_0$, are unaffected. Neither can run through the bigon since its corners are interior intersections, the sides are subarcs between those intersections, and its interior is clear of the tethers. In particular the moving end of the first chord cannot slide past $a_0$ or $b_0$.

Thus at the end the moving first chord is disjoint from $d$ and was obtained from $f(c)$ by isotopy inside $R$ with the two entry points fixed. Apply the inverse ambient isotopy in $R$ to both arcs. This proves the claim.

Let $U$ be the closed side of $c$ in $R$ containing $b_0$. Throughout group calculations omit the tips. Define a loop $h$ based at $b_0$ as follows.

* For a tether $d$ to $q$, take its based meridian.
* For a chord $d$, traverse it and return on the subarc of $\partial R$ avoiding $a_0$. The return lies in $U$, since the two ends are on the same boundary interval of $U$. The loop surrounds at least one tip by minimality of $d$.

In either case $h$ is in the image of $\pi_1 U$. By the claim the **same based class** is in the image of $\pi_1 f(U)$. For the chord, the return interval avoiding $a_0$ moves continuously because the isotopy fixes both $a_0$ and $b_0$. This is why disjointness with arbitrarily sliding entries would be insufficient.

Choose a tip $i$ across $c$ from $b_0$ and a tip $j$ around which $h$ has winding of absolute value one. Forget all tips of $R$ except $i,j$. In the free group on the two meridians based at $b_0$, the image of $\pi_1 U$ is the cyclic subgroup generated by the based meridian $x$ of $j$ taken inside $U$. Its image under $f$ is conjugate to it by $u^{\pm m}$, where $u$ is the outer loop of $R$ and $m$ is the pair linking of $i,j$. Indeed a pure two-braid is the corresponding power of the full twist, acting by boundary conjugation. The power reads the actual linking since the whole motion is supported in $R$.

These two cyclic subgroups have trivial intersection. The meridian $x$ is a basis element and its cyclic subgroup is malnormal in the free group. The conjugator has nonzero $i$ coordinate since $m\ne0$. But both subgroups contain the projected $h$ of nonzero $j$ coordinate. This contradiction proves that every exchange out of the supported braid preserves conjugacy class.

## 3. The split braid theorem removes the entire unlink

Use the split braid theorem of Birman and Menasco, *Studying links via closed braids IV*, Invent. Math. **102** (1990), 115–139. See also [Ito–Kawamuro, §7](https://arxiv.org/pdf/1309.4486#page=24) for the classical statement. A split closed braid can be made a split braid by conjugacies and exchange moves, preserving strand count. In disk language the split braid is a product on two disjoint disks, up to conjugacy. Indeed the separating page arc with fixed axis ends sweeps without saddles, so its isotopy class is fixed and the return can be taken to fix it pointwise.

A pure braid closing to an unlink is trivial. Indeed the unlink group is free of rank $n$ and is generated by the $n$ disk meridians. This gives an isomorphism by Hopficity. The braid closure relations make the Artin action trivial, so faithfulness gives the conclusion.

Now induct on the number of tips in $J$. For a nonempty $J$ apply the split braid theorem. Every braid in the sequence is pure since it has as many components as strands. All tips of $T$ stay together in one final block by their nonzero linkings. The other block is an unlink braid. The first block still satisfies the hypotheses, with fewer outside tips, by deleting components of the original split link. Conjugate in that block by induction. We have obtained a braid supported on $T$ alone. Going **backwards**, each exchange preserves conjugacy class by §§1–2, since the property of having such disk support is invariant under conjugacy. The induction starts with $J$ empty.

In this supported form take constant outside tips with mutually disjoint paths to distinct points of the outer boundary, clear of the support disk. Sweeping each path through the book gives a disk with a single axis hit. Braid conjugacy gives an isotopy in the complement of the axis, so the disks pull back together. Only this last isotopy is used for transport. An exchange preserving just the link type in the sphere would give no such axis control. This proves Theorem A.

## 4. The actual singleton operations

Use the four central roots $B$ and all hanging branches of the four-site theorem. A branch is an entire component of the physical clasp graph after removing $B$, attached at just one site. Its old disk neighborhood $P_i$ is a handlebody and its page replacement is $P'_i$. Distinct branches have disjoint banks. The full completion operates every branch and keeps all root meridians. It gives $Q$ with $G=3$.

Take a singleton branch $j$ at $w$. Its old disk has a ball neighborhood $P_j$. Write $m_j>0$ for its meridian degree and $z_{jw}$ for the old signed linking. The only possible linking is with $w$, of degree one. Thus the old page rim at $j$ has the form
$$
 s_j=z_{jw}\mu_j-m_j\lambda_j.
$$
This single operation gives $Q$ by the four-site comparison, so $|z_{jw}|=1$ by homology. It is a unit-numerator surgery on the actual unknot in its ball. The replacement $P'_j$ is again a ball and its inverse core an unknot there. In fact the two solid tori in the classical closure give the genus-one splitting of the sphere, with both cores unknotted.

Let $T=B-\{w\}$. In the full completion change the fillings at $T$ to page rims. We obtain the standard disk book of the sphere with axis $w$. The three filling centers are the labelled braid $T$ of [the four-axis marking, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md). All inverse branch cores are also labelled single strands, since every capped page boundary is one circle, regardless of the old meridian degree. Keep the three central tips and all singleton tips at $w$. The balls $P'_j$ are disjoint from each other and from $T$, though they can meet $w$. The hypotheses of Theorem A now hold.

Change the fillings of $T$ back, keeping the disks obtained by Theorem A clear of their thin tubes. This gives the asserted simultaneous disks. In particular an arbitrary subset of these inverse cores can be moved to disjoint small meridians of $w$, relative to the four roots. The reverse slopes are again unit-numerator in the respective disk framings, since the single reverse filling in each original ball returns the ball and the disk longitude is the preferred one. Surgery on these small meridians replaces disjoint trivial one-string ball tangles by trivial ones. This follows also by cutting each disk and giving the transverse strand the required integral number of full twists. We obtain a homeomorphism of the resulting oriented manifold with the full one carrying the four roots with their meridians. It preserves preferred longitudes as well since the ambients are integral homology spheres. No identification of the other inverse tips is needed.

## 5. A constraint on the original physical graph

Write $S$ for **all** singleton branches at $w$. In the original physical graph let $H$ consist of $w$ together with the remaining branches at $w$, including every edge between these vertices. This is connected, allowing just $w$. We claim
$$
                         \beta(H)\ge G=3.                          \tag{2}
$$

Here is the framing issue in applying §4. The homeomorphism there need not identify the old page rim at $w$ with the full effective page rim. What matters is that we can choose a slope for a comparison surgery **on the old disk-bound root**. Operate all branches except $S$, then take at $w$ the pullback of the full effective page rim under the four-root identification of §4. The common physical $w$ torus reads this as a definite slope even before doing any surgeries. If $s_w$ denotes the original rim, a representative for this comparison slope is
$$
                  s_w-\left(\sum_{j\in S}m_j z_{wj}\right)\mu_w .    \tag{3}
$$
For clarity use the common exterior in which the roots and $S$ are still drilled, and all other branches are page-capped. Its central meridians and the $\mu_j$ for $j\in S$ form a basis. At a singleton the two choices impose $\mu_j=0$ and $\mu_j=m_j\mu_w$, respectively. The longitude $\lambda_w^R$ preferred with $S$ restored has class $\sum_{v\in B-\{w\}}z_{wv}\mu_v+\sum_{j\in S}z_{wj}\mu_j$ there, using the unchanged links with the other roots and with the retained singletons. The latter links can also be read directly from their old disks, disjoint from every operated bank. Thus on the physical torus
$$
 \lambda_w^R=\lambda_w^F+\left(\sum_{j\in S}m_j z_{wj}\right)\mu_w
$$
where $\lambda_w^F$ is the preferred longitude after full capping. The old $s_w$ on this torus is the effective page rim in the full book. The §4 homeomorphism sends $\lambda_w^R$ to $\lambda_w^F$ with consistent orientations, giving (3). The slope is primitive by its unit longitude coefficient.

The result of these surgeries is the full one-site target, a small Seifert space or a genus-one gluing or sum. Use the actual [mixed prime allocation](R832-determinant-free-cap-budgets-mixed-prime-allocation-and-central-block.md), including its [small Seifert case](poincare-r03-seat4-R835-the-actual-mixed-prime-allocation-extends-to-small-seifert-comparisons-by-the-real-horizontal-interface-cycle-obstruction.md). On the old side use the handlebody of the disks of $H$, the individual branch handlebodies at the other sites, and the common outside. No bank is required for a vertex in $S$, since its filling stays old. The indicated handlebodies are disjoint in the old source. All surgery maps have the required whole-boundary property. Inclusion of the drilled part into the old handlebody kills both peripheral generators at each operated disk-bound label, so factors on groups for **any** chosen surgery slopes, in particular (3).

The common outside cannot carry the source prime. Each other-site branch alone gives the same $Q$, so is inactive. Consequently the handlebody of $H$ must carry the prime and its genus is at least $G$. Its genus is the physical cycle rank by the disk-neighborhood construction. This proves (2). In particular a site satisfying the linking hypothesis needs a branch with at least two vertices even when a singleton can have arbitrarily many physical clasps with $w$.

## 6. Simultaneous choices beyond the singleton statement

**Selected curves from larger branches.** At the same site $w$ one may select a single inverse tip from each of any number of branches whose old disk graphs are trees. In addition one may select one tip from one further branch of arbitrary rank. All the selected curves have simultaneous disjoint meridian disks as in §4.

Indeed in the sphere of §4 the tree banks have spherical boundary and hence are balls by Schoenflies. A selected inverse tip is unknotted there since it is a single closed strand. The additional tip has a disk missing $T$ by [the four-strand separation theorem, §§1–6](https://github.com/Euricotalavan/atg-geometric-analysis/blob/48d0842db929c8fdf1154b904825b374448e3915/research/a-four-strand-separation-theorem-and-meridian-disks.md). It can be given such a disk missing the selected balls too, cutting off intersections by innermost circles on their spheres. We need no control of the axis in this preliminary step. This exhibits a split unlink missing $T$. Now apply Theorem A afresh to obtain the simultaneous axis control. This statement about selected tips makes no assertion that partial reversal inside a larger branch gives a homology sphere.

**Several sites.** Let $W\subseteq B$ consist of sites satisfying the three-linking hypothesis. Put $F^{(w)}=(M_{\widehat w})^{-1}$ for the ordinary full central page matrix as in the four-axis marking. If
$$
            F^{(w)}_{vv}\ne0\quad(w,v\in W,\ w\ne v),              \tag{4}
$$
all singleton inverses at sites of $W$ have disjoint meridian disks simultaneously. Thus any subset can be restored with the same four-root conclusion. There is no test (4) when $|W|=1$.

To prove this, take $w$ outside as in §4 and retain as additional tips all singletons at the other sites in $W$. By the one-site result applied separately to each $v$, the tips at $v$ form, relative to all four root tubes, a collection of parallel copies of $\mu_v$. This assertion forgets the singletons at the remaining sites. In the sphere with axis $w$, linking of each such copy with the strand at $v$, and of two of these parallels with one another, is up to sign $F^{(w)}_{vv}$. Indeed the time-one slope $\mu_v$ has this coefficient on the tip meridian relative to the preferred longitude, by the marked homology formula. Its linking with any other central strand is the corresponding off-diagonal entry up to sign.

For two singleton tips at distinct sites $v,u\ne w$, one also needs their **actual** mutual linking. It equals that of the central tips at $v,u$, up to orientation. In the exterior of all four roots before changing to the sphere, each inverse tip at $v$ is homologous to the oriented $\mu_v$ also after drilling the other singleton at $u$. For this last assertion use the ball $P'_j$ at $v$ for the first tip. It misses the other singleton and all other roots. Within that ball the tip bounds a disk whose signed intersection with $v$ has magnitude one by §4. Removing the intersections gives the asserted homology with the other singleton still drilled. Apply this calculation to the two tips in turn, then extend the classes into the sphere after changing the three root fillings.

Therefore the enlarged sublink consisting of the three central tips and the additional tips has all pairwise linkings nonzero. The singleton balls at $w$ miss this enlarged sublink. Apply Theorem A at $w$ with the enlarged sublink in the role of $T$, and return to the four-root completion. The disks at $w$ miss all the other selected singleton curves. Use the disks to move the curves at $w$ into a thin collar of the $w$ torus fixing the others. Induct on the remaining sites. Their disks may be chosen outside the thin collar since they miss $w$. Pull back the resulting system. This proves the assertion.

The simultaneous statements concern the specified inverse curves in the full completion. They do not prove that capping these same singleton labels **first** preserves the original disk of $w$ when the other branches are still at their old meridians. No such deletion in the original chart, or general source recognition, is assumed.
