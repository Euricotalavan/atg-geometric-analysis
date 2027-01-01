# Four-slot replacement in the order-two lens space

Use the actual capped ball $B$ and the punctured lens space $C$ from [the three-rim argument](actual-removal-at-three-rims-with-at-most-two-cones.md). Assume $|H_1(Y)|=2$, the degrees are $(1,1,2)$ and there is one physical interval of each type in the ball. There are four two-arc saddle switches, with no circles on regular pages. Suppose some regular level has a disconnected graph on the three rims and every such level has the nested stack of two returns at the double rim, the inner disk on $B$ and the two unit rims joined, as proved there. No one-slot disk is possible on $C$.

**Claim.** One can put the actual marked sections in a pure pants book in the standard sphere. Thus the inside surgery gives $P$ with the original $b$ rims. This uses one disk cut and a product on each side. It does not require a disk decomposition of the inside at every time.

## 1. The four stages

Name the slots of $B$ by $0,1$ on the unit rims and $2,3$ on the double rim. Write $\pi$ for the permutation taking the end of a slot to the start of its partner along a sphere arc. The four entries below list images in order. Both the within-rim successor $\tau$ and the actual full return $R$ are the transposition of 2 and 3. As in the [disk enumeration](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md#3-exact-search), the boundary cycles on the two sides are those of $\pi$ and $\pi^{-1}\tau$.

At a disconnected stage $I$, the two inner regions on the double rim are the singleton disk of $B$ and a two-slot disk of $C$. The region going around the stack is on $B$. It is an annulus between the stack and the arcs joining the two unit rims. The remaining region is the two-slot disk of $C$ between those joining arcs. Thus
$$
                          I=(1,0,2,3).
$$
There are **three boundary cycles** on $B$, bounding one disk and one annulus. At connected stages all regions are disks.

In particular every region on $C$ is a disk. Its disk count alternates between one and two since a band is gained or lost at each switch and there is no singleton. Its interval exterior is a genus-three handlebody by the disk products and saddle blocks. The rows of its disks must span rank three, since they present the finite $H_1(Y)$ up to transpose as in [§2 of the disk enumeration](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md#2-integral-tests-on-actual-disks). Two visits to $I$ among the four stages would give just $(1,1,0),(0,0,2)$ and their sum. There is therefore precisely one $I$ stage. Opposite it is a connected stage $H$ with two disks on $C$ and one four-slot disk on $B$. On either side of $I$ the connected stage has two disks on $B$.

We record the switches explicitly. A switch transposes two images. At $I$ transposing the two unit slots gives outside singletons and transposing the two double-rim slots does the same. Thus each neighbor uses a switch across the two types. The four possible neighbors of $I$ are
$$
              (1,2,0,3),\ (1,3,2,0),\ (2,0,1,3),\ (3,0,2,1).
$$
Each has a singleton and a three-slot disk on $B$. The singleton at $I$ continues as the same moving singleton to both neighbors. In fact in going from either neighbor to $I$, $B$ gains a band to form the annulus. Its feet must be on the same disk. They cannot both be on the singleton since the two participating sphere arcs are distinct.

Start at the neighbor just **after** $I$. By interchanging the unit names and rotating the double names we may write it as $X=(1,2,0,3)$. Its singleton is 3. At the other neighbor, just before the next $I$, the singleton must be 2 because of the full return. Among switches from $X$ only $(3,2,0,1)$ gives a four-cycle with no outside singleton. Of the listed neighbors with singleton 2 only $(3,0,2,1)$ is one switch away from this four-cycle. Thus, **cutting at $H$**, we have the following list. The last row is the first with 2 and 3 interchanged in the moving names.

| Stage | Images | Sources switched next | Change on $B$ |
|:---|:---|:---|:---|
| $H$ | $(3,2,0,1)$ | $1,2$ | Lose a band |
| $Z$ | $(3,0,2,1)$ | $0,3$ | Gain a band |
| $I$ | $(1,0,2,3)$ | $1,3$ | Lose a band |
| $X'$ | $(1,3,2,0)$ | $0,2$ | Gain a band |
| $H'$ | $(2,3,1,0)$ | | |

## 2. Completing one disk to a pair of pants

Use [band completion, §§2–5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/band-completions-in-a-ball-with-marked-sections.md). Here we explain why those steps apply with a nondisk level and with just one cut. Cut a short disk product out at $H$. The disk has nonzero intersection row $(1,1,2)$, so the cut manifold $T$ is connected. This is a cut of the **entire** inside level. Time cut open already gives heights on $T$. All marked sections become through arcs, strictly increasing. Neither a handlebody assumption on the inside nor a change of height along the graph of pieces is needed.

At the two band gains follow the ends of the two source slots backward to the input disk. At the two losses follow the starts of the two target slots forward to the output disk. The sphere traces and local collar modification of [§3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/band-completions-in-a-ball-with-marked-sections.md#3-enlarging-the-end-faces) use only two distinct participating arcs and a boundary Morse saddle. In particular adding a band to a disk to make an annulus uses the very same local model as joining two disks. The two legs near the saddle are on separate local branches. Their extensions to slot endpoints are along different regular sphere arcs. They need not belong to distinct global disks. The modifications remove all four boundary tangencies without changing the section arcs. As there are no interior critical points, they give a product with connected end surface $G$.

Index the vertices of the initial disk by the slots just before the sphere arcs. The oriented order on that disk is
$$
                            0,\ 3,\ 1,\ 2 .
$$
The input edges are $(0,3),(0,2)$ directly from the table. Their feet are nonalternating on the disk. Indeed at vertex 0 the later gain has its foot nearer the slot end, so in oriented order the feet there occur as second, first. The next foot at 3 is first and the last at 2 is second. Hence the two bands on one disk give a pair of pants.

For the output a target $v$ gives vertex $\pi_H^{-1}(R(v))$. The first loss has targets $2,0$ and the second $0,3$. The output edges are $(0,2),(2,1)$. The fold tests are especially short. The only repeated label belongs to the edges $0\to3$ and $1\to2$. At input $0=3=2$ equates their terminal vertices and hence their sources. At output $0=2=1$ equates the sources and hence the terminals. Both graphs therefore give the full group on the three physical intervals.

## 3. The relative product

To be explicit about the sections, form the standard sphere by adjoining an empty ball to $B$. The empty ball with the three interval tubes is a handlebody $U$. The two end neighborhoods on $\partial U$ are now four-holed spheres, each the completed pants end with the old disk interior left out. The annuli between them are the three vertical annuli of $T$ and the single lateral wall of the cut disk product. The folds give both inclusion isomorphisms. [The product recognition proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/band-completions-in-a-ball-with-marked-sections.md#4-recognizing-the-other-product) identifies $U$ with a four-holed sphere product respecting these annuli.

The cut disk product has the original section segments in it. Interpolate the attaching map on its lateral wall in the required twist class **with the actual end maps**, changing only an empty collar. On adding this disk product to $U$ we get the other pants product with the section segments increasing for the continuation of time. On $T$ the height has stayed the old cut-open time along the sections. All changes in absorbing the auxiliary bands take place in boundary collars disjoint from these arcs. We have not replaced a braid of points by straight strands. In either product an increasing field can even be chosen to follow the sections, using disjoint small neighborhoods and extension in the affine space of vectors increasing height at unit speed. The resulting end maps then retain the braid information.

Remove collars of the remaining three vertical annuli as in [§5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/band-completions-in-a-ball-with-marked-sections.md#5-recovering-the-marked-sections). The joined products give a pure pants bundle. Each actual section passes through each product once and the surgery slopes travel with the marked link under these identifications. Drilling just these sections adds $b-3$ fixed rims. This proves the claim.
