# Completing page pieces by bands in a ball

Let $B$ be a ball containing a tangle of $k\ge2$ proper intervals. Write $W$ for its exterior in the ball. Suppose the tangle comes from binding intervals in a filled bundle. On each of their lateral annuli the pages cut out spanning arcs called slots. The page time on a meridian is a covering of positive degree, allowing several slots per physical interval. In the interior of $W$ keep a link $J$ of **marked sections**. Each component is transverse and goes once around time. The marks are arbitrary restoring surgery slopes.

Suppose every regular piece in $W$ is a disk. Its boundary alternates between slots and arcs on the punctured sphere. In the time circle there are $2k-2$ distinct saddle events on that sphere, each merging two disks or splitting one disk in two. Thus there are $k-1$ of each kind. These hypotheses hold on the ball side of the [three-rim application](six-contacts-on-three-rims-with-disk-regions.md).

**Band completion theorem.** Select $r=k$ or $r=k-1$ disks on one regular page. Use the following tests.

1. The rows counting slots on the $k$ physical intervals are independent over the rationals. If $r=k-1$, require that every disk at this time in $W$ is selected.
2. Each section meets the union of the selected disks once.
3. The two graphs with labeled edges defined in §2 are connected and each gives the full free group on the $k$ intervals, by the folding test there.

In the standard sphere obtained by adding an empty ball to $B$, the link $J$ can be put in a planar bundle as degree-one sections with the original surgery marks. Before drilling $J$ the page is a disk for $r=k$ and an annulus for $r=k-1$, with no permutation of its boundary components. Thus the marked surgery has a pure planar presentation with
$$
                             |J|+1+k-r
$$
rims, where $|J|$ counts components. Only the marked link in the ball needs to be recovered. The exterior tangle can be discarded.

## 1. Cutting and assigning heights

The disk products and the merger and split blocks give a handlebody $W$ of genus $k$. A merger block consists of two disk products joined by a thickened band, a ball with three disk faces. Use its reverse at a split. Their graph, with an edge for each continuing disk, carries the time direction. The physical meridians give a basis of $H_1(W;\mathbb Z)$ by restoring the interval tubes in the ball. Intersection with a regular disk is its slot row in this basis, using time for the coorientation.

Cut out a short product around each selected disk, leaving a manifold $T$ with $r$ incoming and $r$ outgoing disk faces. Independence makes $T$ connected. Otherwise the frontier of a suitable union of cut components gives a nonzero relation among the relative disk classes. The cut graph has rank $k-r$.

We can now use heights in $[0,1]$, increasing on all the section arcs. When $r=k-1$ the entire level was cut, so the old time cut open gives these heights. When $r=k$ the cut graph is a tree. Order the internal vertices compatibly with the directed edges, put all incoming faces at zero and outgoing faces at one, and assign distinct intermediate heights in that order. Use a rescaling of the old time in short saddle blocks and an increasing reparametrization on each disk product between them. This gives the required height, also increasing on the slot endpoint tracks. This step allows unselected disks at the original cut time. Every section has become just one through arc by test 2.

## 2. The two graphs

Orient the pages consistently. Call the two ends of a slot its start and end in the boundary orientation. In the actual punctured sphere the two endpoint tracks have distinct signs. A saddle interchanges the targets of two page arcs from slot ends to slot starts. Use the following two rules.

* At a merge take the **ends** of the two source slots of the participating arcs, and follow their tracks backward to the input faces. Join the two resulting positions by an unlabelled edge. Place each foot on the sphere arc just after that slot.
* At a split take the **starts** of the two target slots, and follow their tracks forward to the output faces. Join those positions, this time placing each foot on the sphere arc just before that slot. The set of two targets is unchanged by the interchange.

For each of input and output, start with the oriented boundaries of its $r$ faces. On each circle contract each sphere arc to a vertex. A slot gives a directed edge labeled by its physical interval, from the preceding to the following vertex. Add the $k-1$ unlabelled edges at the positions just prescribed. The graphs can have repeated vertices at the feet. Distinct nearby positions on the same sphere arc give the same vertex in this computation.

For the test first check connectedness. Identify the ends of each unlabelled edge. Then whenever equally labeled edges have the same initial vertex, identify their terminal vertices, and conversely for common terminal vertices. Require one vertex at the end and the occurrence of every label. This is a sufficient test for the full image on fundamental groups under the map to the bouquet of labeled circles. Indeed each new identification can be traversed in the preceding graph by a path whose label freely cancels. The same is true for the initial unlabelled edges. Thus words in the final bouquet lift up to free cancellation.

Here is the geometric meaning of these words. Add the empty ball outside $B$ to work in $S^3$ and let $U$ be the closure of the complement of $W$. It is the empty ball with the $k$ interval tubes attached as one-handles. Its group is free on these handles. A slot crosses its handle once, always in the same direction for a given physical interval. Paths on the punctured sphere stay on the ball. Accordingly the two graph maps into $U$ just read the indicated letters, with no letter for the additional edges. We next construct the actual boundary subsurfaces giving these maps.


## 3. Enlarging the end faces

We describe the collar construction in detail. For every merge draw a boundary arc from the two indicated input feet up to the saddle. Its two legs are strictly increasing, one on each incoming branch of the boundary saddle. For a split use the reverse construction to the output feet. Draw these arcs on the sphere part of the cut boundary.

Indeed, very close to an event use the two branches in a saddle chart. In a short adjacent interval extend them along the two participating regular sphere arcs to thin strips at the specified slot endpoints. Continue within those strips back to height zero or forward to height one as appropriate. The endpoint tracks go through changes of partner arc, since the boundary near a slot is submersive even at such a time. Each track stops at the first cut face it encounters. Reassigning heights in §1 preserves this order along a track.

All the traces can be disjoint. Take disjoint time windows for the approaches to the saddles. Along a common end track, place the strand leaving for the earliest merger farthest from the endpoint, then the next, and so on. Near a start track do this in reverse time for splits. In each window the two moving strands can thus leave their strips along the two different branches without crossing any continuing strand. The opposite endpoint of either branch need never be reached. The use of ends at merges and starts at splits keeps the two systems of strips separate.

At every height below a merge supply a narrow band outside the old level, with feet following these two legs. Absorb it into the merge itself. At a split do the same in reverse time. Here are local details of the absorption. With height $t$ centered at the merge take
$$
                    W_t=\{x^2-y^2\le t\}
$$
in a small box, writing $W_t$ for the old level in the cut manifold. For $-\epsilon\le t\le 0$ replace $x^2$ by $D(x)=x^2-2\epsilon\beta(x)$, with $\beta$ an even nonnegative bump equal to one near zero, nonincreasing on the positive half and supported well inside the box. Use small $\epsilon$ and support so the modification misses the side walls. The derivative $D'(x)$ is positive for $x>0$. The only possible new boundary critical point of $D(x)-y^2$ has value $-2\epsilon$, below this window. At the bottom one bridge across the gap has been added. Use the same formula up to a small positive height above the maximum of $x^2$ on the support, where it already has no effect. Match the bottom bridge to the moving band by regular product collars. In particular the new boundary has no tangency in the window.

This is a collar enlargement topologically. In the box, over the strip in the old saddle boundary where $x$ is in the bump support and $x^2-y^2\ge-\epsilon$, the added region consists of the intervals down to $\max(-\epsilon,D(x)-y^2)$. The strip is a disk, with thickness tapering to zero along its boundary. The two feet at the lower cut extend the strip down along the two legs of the trace. The addition is a ball attached along a disk, meeting the input level in the supplied band. The split description is obtained by reversing height. The additions can be made abstractly, with disjoint attaching strips. Rounding corners, identify the enlarged manifold with $T$ by pushing back the collars, keeping the section arcs and the interiors of the old faces fixed away from their edges. On the old boundary the new end surfaces are, up to isotopy, regular neighborhoods of the old faces together with precisely the corresponding traces. This last assertion also follows by retracting each input band across its attached ball onto the strip on the old boundary.

Height now has no critical points on the interior or on the vertical boundary. Integrating a height-increasing field tangent to that boundary exhibits a product $G\times[0,1]$. The section arcs are still increasing. Connectedness of $T$ gives connectedness of $G$. Its two copies have $r$ disks and $k-1$ bands each. It is orientable with nonempty boundary, so
$$
             \chi(G)=r-(k-1),\qquad
             G=\begin{cases}
                 \text{disk} & r=k,\\
                 \text{annulus} & r=k-1.
                \end{cases}
$$

On $\partial U$ the two ends with the interiors of the $r$ disk faces omitted give two disjoint subsurfaces $F^-,F^+$, each a copy of $G$ with $r$ open disks removed. More precisely, use thin outer collars of the face boundaries in taking the regular neighborhoods just described. The intervening annuli consist of the $r$ lateral walls of the removed disk products and the vertical annuli of $T$. Each runs from one surface to the other. Each $F^\pm$ retracts to the circles and traces from §2. Contracting the sphere arcs on these circles to vertices does not change the graph's fundamental group. Consequently both maps
$$
                       \pi_1(F^\pm)\longrightarrow\pi_1(U)
$$
are surjective, by test 3. Source and target are free of rank $k$, so the maps are isomorphisms by Hopficity.

## 4. Recognizing the other product

We include the boundary control in this step. Suppose a genus-$k$ handlebody has boundary decomposed into two spheres with $k+1$ holes and annuli pairing their boundary circles, with the two inclusion isomorphisms just obtained. Then it is a product between the two surfaces, respecting the annuli.

In fact, choose a path between basepoints in $U$ and compare the two isomorphisms. The peripheral conjugacy classes match, with orientations taken consistently along the annuli. The Dehn–Nielsen–Baer theorem for punctured surfaces gives a homeomorphism between $F^-$ and $F^+$ inducing this outer isomorphism and matching the boundary circles. Here one can collapse the boundary circles to punctures and then restore collars. We use the version preserving the oriented peripheral classes after orienting the two ends oppositely as boundary surfaces. The three-hole case also follows directly from the pair of pants.

Because $U$ is aspherical, the inclusion of $F^-$ is homotopic to this homeomorphism followed by the other inclusion. Make the homotopy on each boundary circle run homeomorphically across the specified annulus as follows. A track of a basepoint of that circle under the homotopy and a track in any annulus interpolation both conjugate the two specified based peripheral elements. Their difference centralizes one peripheral element. This is a primitive element of the free group, since any one boundary circle of a sphere with at least three holes belongs to some free basis. Its centralizer consists of its powers. Adjust the annulus interpolation by an integer twist to match the track. The two annulus maps are now homotopic relative to their ends, first on the track and then on the remaining disk by $\pi_2(U)=0$. Extend these adjustments over a collar.

We have a boundary homeomorphism of $F^-\times[0,1]$ onto $\partial U$ extending continuously into $U$. The images of a complete meridian disk system are therefore simple nullhomotopic curves. They bound disjoint embedded disks by Dehn's lemma and innermost circle surgery. Cutting along them leaves a ball, since compression of the boundary along this system gives one sphere and the handlebody is irreducible. Extending over the disks and the ball gives the required homeomorphism. This proof uses only the ordinary irreducibility of a handlebody.

## 5. Recovering the marked sections

Restore the $r$ disk products to $U$ along their lateral annuli. This caps the same $r$ holes throughout the product of §4. In doing so we may use the actual product heights on the disk products, reversed to continue time from $T$. Indeed the two prescribed end parametrizations on each annulus admit a level-preserving interpolation in every relative twist class, using lifts of the circle maps. A change by isotopy relative to the ends extends over a collar. The enlarged $U$ is thus a second $G$ product and the pieces of $J$ there are still increasing.

To spell out the resulting book in $S^3$, the two products are glued along their end pages and along the remaining vertical annuli. Time runs oppositely on the two sides of each shared vertical annulus. Again straighten its identification to be level-preserving, with the reversal, within its relative twist class. This is done away from $J$. Take a narrow product collar of the annulus on both sides together. It is a solid torus with rectangular normal disk, the two halves of the rectangle coming from the two collars. On its boundary the two outer sides traverse the two time intervals and the end edges are at the joining levels. Equivalently, **remove** the whole collar first. The remaining two shortened products are glued just at their ends and give a mapping torus, with one boundary torus for each removed solid torus. The joining maps identify the same boundary components as the shared annuli. Hence the return fixes all boundary labels and can be straightened on collars to fix the boundary pointwise.

Each component of $J$ goes through each product once, and hence gives a genuine section. Drilling the sections adds one fixed rim per component. Fill the outer tori by the actual meridians of the removed solid tori and transport the restoring marks on $J$ by the identifications above. This realizes the asserted marked surgery with the indicated rim count. No extension of the old fibration across a new filling slope was used.
