# Capping a tree of meridians and preserving the outside link

The [two-component operation](planar-bindings-local-clasp-surgeries.md#5-retaining-just-a-specified-collection-of-disks) has a useful extension. A chain of any length can restore the original meridian at its outer end, even when its terminal leaf is not eligible for an individual unit or zero operation. Branches are allowed under the determinant condition below.

## 1. The local data

Use the ordinary planar book of the [local surgery note, §1](planar-bindings-local-clasp-surgeries.md#1-statements), in an oriented integral homology sphere $Q$. Keep the page matrix $M$ on **all** the binding components. We may have embedded clasp disks only for a specified subset. Choose a rooted tree $T$ of components with such disks. Its induced physical clasp graph must be exactly the tree, one actual clasp on each edge. Write $o$ for its root. Fix any collection $W$ of other components with disks to be retained. Assume every nonroot disk of $T$ is disjoint from every disk of $W$. The root may meet them. Components outside $T\cup W$ are left in the book but no disks are required for them. Assume at least one binding remains outside $T$.

For the subtree $T_v$ at each vertex $v$, put

$$
p_v=\det M_{T_v,T_v},\qquad q_v=\prod_{c\text{ child of }v} p_c.
$$

An empty determinant or product is one. Thus $q_v$ is the cofactor at $v$ of its own subtree matrix. Keep all diagonal coefficients $a_v=M_{vv}$ unchanged, including the contributions of the components outside the tree.

**Theorem.** Suppose at every vertex at most one child $c$ has $|p_c|\ne1$. Page filling the tree, viewed relative to the link on $W$, is equivalent to filling just its root along

$$
p_o\mu_o+q_o\lambda_o.
$$

The pair $(p_o,q_o)$ is primitive. The statement concerns the closed filling with $W$ marked. It does not prescribe the image of any other surviving component under this identification.

- If $q_o=0$, the result is $Q$ with the retained link unchanged up to the identification. Its old disks can be used regardless of how often the root met them.
- If $|p_o|=1$ and each retained disk has at most one clasp with the root, the result is again $Q$ with retained embedded clasp disks. For each pair of retained neighbors add $|q_o|$ clasps between their disks. Their total signed change is $-(q_o/p_o)\ell_{io}\ell_{oj}$ for neighbors $i,j$.

In either case one obtains a smaller **ordinary** planar book of the same oriented $Q$ by capping the indicated original page holes. In particular the retained components have the actual meridian sections of that book. The full page matrix updates by the integral Schur complement of $M_{T,T}$, including components without disks. For $q_o=0$ its submatrix on $W$ does not change.

## 2. Locate the whole tree in one solid torus

For this step mark only the surviving link on $W$. From a leaf to its parent, the leaf disk punctured at the parent is an annulus to a meridian of the parent. Its open part misses all other current tree components and the marked link. Slide the leaf along the annulus into a small meridional circle in a product neighborhood of the parent. This is an isotopy, fixed on all the other current cores. Its disk framing remains the preferred longitude. Distinct leaf annuli at one parent admit disjoint end collars since the physical clasps have distinct endpoints.

Continue upwards. At a vertex which now carries its descendants inside a small tube, carry those descendants along in the isotopy of that vertex. To justify the choice of the next annulus, first ignore components already stored inside the tubes. The unprocessed cores have stayed fixed, so their original disks give the punctured annuli relative to the remaining cores and $W$. Choose the stored tubes small, disjoint from the moving region except for the package being moved. At an incoming parent attachment use a meridional position distinct from the finitely many positions already occupied. Extend the annular move to the thin tube by isotopy extension. This gives nested neighborhoods $N_v$ of the original unknot cores, all inside $N_o$, with $N_o$ disjoint from the link on $W$. Only link positions and framings are needed here. Disks previously used in the moves need not stay fixed.

More explicitly, take coordinates $S^1_\theta\times D^2$ on each $N_v$, with zero-framing longitude along $\theta$. A child is at fixed $\theta$ and fixed radius, running around the meridional angle. Small product neighborhoods in the two coordinates $(\theta,\text{radius})$ provide the child tubes. The meridional angle on such a child tube is a **longitude of the child**, since nearby copies along distinct parent positions bound disjoint meridional disks in the original parent tube. In particular it has zero linking with the child. This observation lets one use the same preferred markings at the next nesting step. The orientation of the longitude can reverse for a negative clasp, which does not affect distances.

## 3. The actual filled torus and its slope

Proceed by induction from the leaves. Remove the child tubes and a smaller tube of the core $K_v$ from $N_v$. The result is a punctured annulus times the meridional circle of $K_v$. Filling the core along $\lambda_v+a_v\mu_v$ meets this circle once. It extends the product fibration regularly, leaving a disk with one hole per child times a circle. Here one uses the triviality of an oriented circle bundle over a surface with boundary, keeping the actual boundary slopes.

By induction the filled child neighborhoods are solid tori with meridians $p_c\mu_c+q_c\lambda_c$. The distance from the local product fiber on their attaching tori is $|p_c|$. Fill first all those with distance one. If none remain, the result is a solid torus. If one remains, the intermediate manifold is an annulus times a circle. Filling one end along **any primitive slope** gives a solid torus, including when the slope is the fiber. This proves that the filled $N_v$ is a solid torus. It would be insufficient just to know its first homology.

For the slope calculation take the exterior of the subtree inside the original $N_v$. Its homology has the internal meridians $\mu_i$ and the outer preferred longitude $\lambda$ as basis. This follows by excision of the tubes and splitting off the outer core class using $\lambda$. The outer meridian represents $\mu_v$, since the other knots have zero winding in $N_v$. An internal longitude equals the sum of its pairwise linking numbers times the other meridians, plus $\lambda$ for the root $v$ of this subtree only. Indeed its winding determines the $\lambda$ coordinate. The other coordinates are measured by linking with the internal components in $Q$, since $\lambda$ links none of them. The zero winding of every descendant and the preferred framing at $v$ give the latter assertion.

The internal surgery relations are consequently

$$
M_{T_v,T_v}\,\boldsymbol\mu=-\mathbf e_v\lambda.
$$

Multiplying by the adjugate gives $p_v\mu_v+q_v\lambda=0$ on the outer torus in the filled manifold. This calculation also works when $p_v=0$. To see that the slope relation is primitive, expand the tree determinant at its root to get

$$
p_v=a_v\prod_c p_c-\sum_c q_c\prod_{d\ne c}p_d.
$$

Only a fixed point or a transposition with a child can involve $v$ in a determinant permutation, and each edge sign squares to one. With all children unit, $q_v=\pm1$. Otherwise write $c$ for the exceptional child and $\epsilon$ for the product of the other determinants. Then $q_v=\epsilon p_c$ and $p_v$ is an integer multiple of $p_c$ minus $\epsilon q_c$. Coprimality follows from the induction hypothesis even at $p_c=0$. A primitive relation in the kernel for a genuine solid torus is its meridian, up to sign.

## 4. Returning the disks

Now replace the filled $N_o$ by the indicated one-component filling. The identification can be the identity outside $N_o$ because the outer meridian has been computed in the original marking. If $q_o=0$, this is the original tube. No condition on the number of passages of the retained disks through the tube is needed, since the link on $W$ itself is restored and one can take its old disks.

If $|p_o|=1$, the slope is $1/k$ with $k=q_o/p_o$. In $Q$ before that single filling the root and the marked components have their original positions. Use their original disks and the [relative strip repair](planar-bindings-local-clasp-surgeries.md#2-restoring-the-disks-after-a-full-twist). Its distinct-strand condition is exactly the stated bound on root contacts. The argument is relative to $W$. The other surviving link components travel by the identification of the actual filled manifold, and no disk conclusion for them is drawn.

These identifications realize the actual simultaneous page fillings, hence preserve the capped book and its surviving meridian sections by transport. The matrix statement follows from [integral elimination](planar-bindings-local-clasp-surgeries.md#5-retaining-just-a-specified-collection-of-disks) since in both cases $|p_o|=1$. Each marked exterior row meets the tree only at $o$ and the root diagonal entry of the inverse tree matrix is $q_o/p_o$. This gives both the signed change and the unchanged submatrix at $q_o=0$.

## 5. Balanced paths to a reserved component

Reserve one component $s$ for which no disk is required in the output. Suppose in the original full graph there is an actual path

$$
v_0,v_1,\ldots,v_m,s
$$

with one clasp of sign $\epsilon_j$ on the $j$-th edge, $0\le j\le m$, and each $v_1,\ldots,v_m$ has degree exactly two. The root is $v_0$. Take $T$ to consist of $v_0,\ldots,v_m$, so the last edge to $s$ is outside the tree. The root can have arbitrary other neighbors. Then

$$
q_{v_0}=(-1)^m\left(\prod_{j=0}^m\epsilon_j\right)
                 \left(\sum_{j=0}^m\epsilon_j\right).
$$

Indeed the subtree matrix with the root row and column removed is the negative signed path Laplacian with both endpoint rows and columns deleted. In the incidence expansion each choice of $m$ edges deletes one edge and leaves two rooted intervals. Each incidence minor thus has absolute value one, by removing the nonroot leaves. Summing the products gives the displayed formula since each $\epsilon_j^{-1}=\epsilon_j$.

If the sum of the edge signs is zero, cap the whole path except $s$. The remaining link outside $s$ and all its disk data are preserved up to identification, as is the principal page matrix on those components. There is **no** requirement on the degree or coefficient of $v_0$. For instance the sign sequence $+,+,-,-$ gives successive interior coefficients $-2,0,2$. The terminal leaf at $s$ in the retained graph has coefficient two, so individual unit and zero leaf rules cannot start there. The path as a whole restores the original meridian at $v_0$.

Different trees can be treated successively using the current full page matrix and retained disk incidences. In particular replace each two-edge connector of the [unbounded-rank example](planar-bindings-local-clasp-surgeries.md#8-a-family-beyond-every-direct-triple-omission) by any balanced path of this kind. The same reductions work with $s$ reserved. The actual examples are again obtained by binding connected sums with the signed Hopf books. No conclusion is made for a cycle in place of the tree, or for a branching vertex with two nonunit child determinants.

## 6. Keeping the last disk by a band

For a degree-two zero vertex one can sometimes also keep the disk of $s$. This needs a different argument because the marked link now meets both ends of the operated pair.

**Proposition.** Suppose $A$ has exactly two physical contacts, one with $B$ and one with $C$, of opposite signs. Suppose $D_B$ and $D_C$ are disjoint. Cap $A,B$ along their original page slopes. There is a full disk presentation of the same source with two fewer components. Its physical graph is obtained by contracting the path $B,A,C$ to a single vertex. All other edges retain their signs and multiplicities, including separate edges from $B,C$ to a common neighbor.

*Proof.* In $D_A$ join the two piercing points by an arc avoiding the two slits except at their piercing ends. A narrow band along it joins small intervals of $B$ and $C$. In a transverse product of $D_A$ the band can be taken as that joining arc times a short interval, with $B$ and $C$ the vertical ends. It misses the other disks. The opposite signs make the two oriented ends run in opposite directions, so the band joins $D_B$ and $D_C$ with their original orientations. This is an embedded disk, since the old disks are disjoint and the open band misses both. It retains all other clasps. We verify that this disk spans the component produced by the **specified fillings**.

Write $b=a_B$. Use a parallel of $B$ on its small tube of slope $\lambda_B+b\mu_B$. Place its piercing just along the joining arc from the $B$ end, concentrating its framing turns away from the band. Band $C$ to this parallel, stopping the band at the tube instead of the core. After the filling of $B$ the parallel bounds a meridian disk in the attached torus. Sliding over this disk and the band gives back $C$, in the complement of the other surviving components. The band missed $A$, so this is still true after its filling.

Before either filling, the new banded curve misses $D_A$. Both vertical piercing intervals were removed and the two new sides of the band are above and below $D_A$. Thus $A$ is now a zero-framed meridian of $B$ relative to the new link. The [zero-meridian identification](planar-bindings-local-clasp-surgeries.md#5-retaining-just-a-specified-collection-of-disks) returns that link to $Q$. After forgetting the old $B$ core its parallel can be brought to the core position, extending the band back to the initial piercing. The parallel winds once longitudinally. Shrink its radial coordinate to zero while extending the end of the band, with no longitudinal change near the attachment. This isotopy misses the other retained curves. The resulting link is precisely the one with the embedded disk above. An explicit simultaneous version of this last construction follows in §7.

**Consequence.** On a simple path with distinct, nonadjacent endpoints, one physical edge per step and all interior vertices of degree two, successive adjacent opposite signs can be removed in pairs. At each step the two neighbors being identified are nonadjacent, by the degree hypothesis or, at the final step, by the endpoint condition. If only one interior vertex remains, the endpoint condition is exactly what prevents a self-clasp. Each step preserves the remaining edge signs, keeps an ordinary planar book and replaces the path by a path shorter by two, or contracts it to one vertex. Thus a balanced path contracts completely with **all** remaining disks retained. For a nonzero sum it shortens to a monochromatic path with length the absolute signed sum. No assertion is made about contracting the last two edges of a triangle in this way.

## 7. Several bands at a zero coefficient

Here is a sharper count for the Hopf pair of the [local note, Theorem 2](planar-bindings-local-clasp-surgeries.md#1-statements). It removes the need for single contacts on the $B$ side and, if both coefficients vanish, on **both** sides.

Let $A,B$ have one actual clasp of sign $e$, with page coefficients $0,b$. A retained disk may meet either $D_A$ or $D_B$, but not both. Call those meeting $D_A$ the set $X$ and those meeting $D_B$ the set $Y$. If $b\ne0$ require just one contact with $D_A$ from each member of $X$. When $b=0$ allow any number. In either case allow any number of contacts on the $B$ side. Apply this to a full disk system, or forget unretained components as in [Proposition 3](planar-bindings-local-clasp-surgeries.md#5-retaining-just-a-specified-collection-of-disks).

**Claim.** The simultaneous page surgeries give the same source with the indicated disks. In addition to the old clasps among retained disks, the construction gives

- one clasp for every choice of an $A$ contact of $i\in X$ and a $B$ contact of $j\in Y$,
- $|b|$ clasps for each pair of distinct members of $X$ when $b\ne0$,
- no other new clasps.

In particular it avoids the canceling pairs within $Y$ from the successive-twist construction. We give the relative argument, since total linking alone would not settle any of the counts.

**Parallel disks.** Let $d$ be the number of marked piercings of $D_A$ other than $B$. Take $d$ disjoint close parallel copies of $D_B$, one per piercing. They meet each $Y$ disk in parallel copies of its old clasps with $B$ and miss all $X$ disks. Arrange their boundaries on one small tube about $B$ as follows. In zero-framing normal coordinates $(x,y)$ put $D_B$ on the ray $x=0$, $y\le0$. At each piercing of $B$ by a disk take that disk to be a normal section. This is possible in the disjoint local clasp charts. The parallel copies are locally $x=t_i$, $y\le0$ for small distinct positive $t_i$. In a radius-$r$ tube with $t_i<r/2$, extend each to $y=\sqrt{r^2-t_i^2}$. These little extensions are disjoint. In each transverse section the new end lies on the upper semicircle, and the lower trace follows the old slit in a narrow strip. Each old clasp with a $Y$ disk is merely extended at its boundary end. The parallel disks themselves may enter the tube. Only their boundary curves and the attaching bands need to stay out of its open interior.

Give the parallels their required slope $\lambda_B+b\mu_B$ by rotating their boundary points through $b$ turns on one short stretch of $B$ away from all clasps. The points run on the radius-$r$ circle. This motion gives the full twist in the coordinates of the strip construction. Indeed rotation gives the same braid under transport along any path of starting configurations, by rotating the whole path at each time. In a slightly larger tube, apply the [strip construction](planar-bindings-local-clasp-surgeries.md#2-restoring-the-disks-after-a-full-twist) with the longitudinal coordinate as interval parameter. It realizes these exact strand boundaries and adds $|b|$ clasps per pair of parallel disks, with no other new contacts. The region is away from $D_A$ and the other retained disks. For $b=0$ the parallel disks remain mutually disjoint.

**Disjoint bands.** In $D_A$ outside the small tube, the slit for $B$ runs from its inner to its outer boundary. The parallel slits lie alongside it and all their outside traces start on the lower semicircle of the tube section. The large complementary region between the outermost cuts is a disk, containing the upper semicircle with the $d$ new ends and all the other original slits. Cut it along those other slits. Their $d$ terminal ends occur along the boundary of this cut disk away from the block of parallel ends on the upper semicircle. Pair the two lists in opposite boundary order and draw disjoint joining arcs. Returning to $D_A$, their interiors avoid all the slits. Thicken in the transverse direction as in §6 to get disjoint bands. Arrange the short end intervals on the parallel curves using the product collar at the tube, with the open bands outside it.

Use the bands to sum each $X$ disk to its assigned parallel disks. Orient each parallel independently for the sum. Its orientation relative to $B$ is $-e\alpha$ for an original $A$ contact of sign $\alpha$. The attachment intervals on the two boundaries must have opposite intersection signs with $D_A$. Each band joins a fresh disk to a disk. When one $X$ disk gets several parallels, $b=0$ and those parallels are disjoint. When $b\ne0$, no two mutually intersecting parallels are used for the same disk. Thus each resulting disk is embedded. Open bands avoid all retained sheets and all copies except at the intended end intervals. The chosen intervals miss the old clasps among surviving disks. This proves the stated geometric count. The new cross signs are $-e\alpha\beta$ for a $B$ contact of sign $\beta$, and two differently assigned parallels contribute signed sum $b\alpha\alpha'$ because the two coherently oriented slope parallels have linking $b$.

**Why these are the intended surviving components.** The parallel curves are disjoint parallels of the surgery slope on the same torus. After filling $B$ they bound disjoint meridian disks there, missing the open bands. Pushing across these disks and the bands recovers the original surviving link in the filled manifold. Before filling, the band sums have removed all their piercings of $D_A$. That disk now exhibits $A$ as a zero-framed meridian relative to the modified link. Apply the same restoration as in §6. The link in the original $Q$ with the newly constructed disks is consequently the specified surviving link up to the marked identification. This proof makes no assumption about the absence of contacts between the $X$ and $Y$ disks themselves.

## 8. Exact replays and limits

The [tree and band replay](check_clasp_trees.py) uses the input format of the [local checker](check_planar_clasp_pivots.py). In `steps` use `tree` with the root first or `bands` with the zero vertex first. A final `holes` list invokes the [three-omission criterion](planar-bindings-three-omissions-without-a-determinant-condition.md). A tree must be induced on its specified vertices. The program retains all disks justified by the selected rule and drops unsupported ones, leaving their components in the full matrix.

~~~sh
python3 research/check_clasp_trees.py
python3 research/check_clasp_trees.py --family 4 > /tmp/paths.json
python3 research/check_clasp_trees.py /tmp/paths.json
~~~

- On all 2,046 signed paths of lengths one through ten, 350 sums vanish. The replay adds two retained neighbors of opposite signs at the root, computes the determinant recurrence and compares the twists to elimination of the full block over the rationals.
- The independent minor checks take all increasing rooted trees on one through five labeled vertices, each nonroot choosing an earlier parent, with all diagonal entries from $-2$ to $2$. Off-diagonal edge signs alternate by child index and have no effect on the tree determinants. Of 79,030 such matrices, 44,410 pass the condition at all vertices.
- The 36 band tests vary the signs and use one, three or five physical contacts of alternating sign per outside pair. They test both successful retention and cases where the disk would be unsupported. Another 32 tests use three neighbors on each side and include framings from $-4$ to $4$ in steps of two. Two controls check that a shared disk is excluded and that three clasp contacts of total linking one do not qualify as a Hopf pair. These are algebraic tests on multigraph data.
- Four balanced connectors of length four reduce with actual slope pairs $(1,0)$. This uses the family in §5.

The programs do not certify the original embedding of a link or the existence of the disks. These remain hypotheses. The operations are local reductions and do not guarantee a suitable tree or pair in every presentation.
