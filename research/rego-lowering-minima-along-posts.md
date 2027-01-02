# Lowering minima along posts while retaining the order of deletion

In [§11.2 of Rêgo's thesis](https://web.archive.org/web/20231006085518id_/http://wrap.warwick.ac.uk/135031/1/WRAP_Theses_Rego_1988.pdf#page=103) a highest minimum should be a leaf of two trees at once. One tree lies on the cut sheet. Its twigs may each have a single maximum. The other consists of descending posts in the ambient space. The two demands put different constraints on the order of the minima.

Here is an exact test when the possible posts are specified. Its geometric step is a local ambient isotopy. It can move several minima down the **same** corridor in succession, so one need not assume independent tubes all the way to the base. The final heights respect both trees. The [fixed-height theorem](rego-natural-trees-on-cut-planar-sheets.md) supplies the disjoint twigs.

## 1. Data and result

Work in a smooth three-dimensional height region with no ambient critical points, for instance $S^2\times[b,c]$. Take finitely many mutually disjoint compact embedded cut sheets with simple Morse height events as in the fixed-height theorem. Each connected sheet has a prescribed root. Minima to be moved are interior, in embedded disks disjoint from all other material. All other minima, including any prescribed boundary roots, are fixed. Section 3 also gives a topological version for polyhedral tips. The actual walls and marks to protect must be specified. They include any material omitted in passing to the cut sheets. Keep the marked starting points of descents off the moving disks. Assume distinct original event heights across the sheets.

At a movable minimum $v$ of original height $U_v$ permit a new height in $(L_v,U_v]$, where $L_v<U_v$. Each movable minimum must send one strictly descending post to a member of a specified set $P(v)$ of possible endpoints. These may be other minima originally lower than $v$ or fixed lower anchors, for instance on the base. We can also require such a post from a fixed interior minimum. A single prescribed post gives a singleton set. The following assumptions concern the **original picture**.

- Each option is realized by a smooth arc parametrized by height, meeting material only at its endpoints. The interior avoids the sheets, the protected set and any pre-existing post that is to stay fixed. At the upper end the arc leaves the tip in the downward direction. At a movable lower end it enters the bowl from above. Section 3 gives the precise local model.
- Endpoints allow separate approach directions. The choices can be made simultaneously. For free arcs this follows already from individual availability with open approach sectors. After picking distinct terminal germs, perturb the interiors rel germs in the open complement. Two arcs in dimension three miss in general position, and strict monotonicity with nonzero height derivative is open in the $C^1$ topology. Several base endpoints can use distinct points on the same level, counted as one fixed order position.
- The lower bounds are restrictions on the final heights. No further obstacle is added in the middle of the deformation. Fixed marks meeting a movable disk or its open post would invalidate this model.

Use the minima, anchors and any auxiliary order positions as a finite set $V$. Each fixed position has $L_v=U_v$ and retains that height. Identify equal fixed positions, rejecting any strict comparison within one position. Each position contains at most one minimum. A solution orders the positions by strictly increasing final height. One may impose additional strict comparisons, and for each regular marked start on a sheet one may demand descent to a minimum below a specified position. Start heights themselves stay regular. Fixed nonminimum events can be included as positions to avoid coincidences.

For each minimum $v$ let $A(v)$ consist of the other minima on its sheet reachable together with $v$ from a common upper vertex of the directed level graph. For each marked start $s$ let $D(s)$ be the sinks reachable from the lower end of its band. Both sets are computed **before** the move. Use the following rules to build an order from low to high.

1. Put $u$ before $v$ for every required comparison and whenever $u\ne v$ and $U_u\le L_v$.
2. Before placing a nonroot minimum $v$, place at least one member of $A(v)$.
3. Before placing a site required to send a post, place at least one member of $P(v)$.
4. For a start $s$ with target ceiling $w$, place at least one member of $D(s)$ before $w$.

**Theorem 2.** Repeatedly place any position whose requirements have been met. If the procedure places all positions, the selected posts admit an ambient isotopy lowering the movable minima, relative to the protected set, with the following properties.

- The posts remain descending throughout. No new sheet critical point occurs and the directed incidence of the bands is unchanged, up to subdivision.
- At the end there is a natural tree on each sheet with its prescribed root. The marked starts admit disjoint descents satisfying all their ceilings, simultaneously with these trees.
- In reverse order each minimum has no remaining child in either the post forest or the sheet forest when it is reached.

Conversely, a nonempty remainder prevents a solution using these endpoints, bounds, comparisons and the same directed incidences, with the starts in the same bands up to subdivision. The test is exact for this class of moves. The last conclusion about leaves is combinatorial. The proof of a three-dimensional cancellation at a leaf is a separate question.

## 2. Two order tests

**The sheet.** Two distinct minima can be joined by a single-maximum arc exactly when they have a common upper vertex. The forward direction follows by projection. For the converse use two downward paths to the sinks. Starting at their last common vertex they enter distinct bands and never meet again. Launch in the saddle chart there and use the regular passages of [Theorem 1, §3](rego-natural-trees-on-cut-planar-sheets.md#3-realizing-all-offers-on-the-surface). This also proves that $A$ is symmetric. The undirected graph with these neighbor sets is connected on a connected sheet. Indeed the reachable sinks of each vertex form a clique. The clique of the lower end of any edge is a nonempty subset of that of the upper end, and the level graph is connected.

After assigning final heights, rule 2 is exactly the separate test for each nonroot to have a lower neighbor. On each sheet the lowest minimum cannot satisfy that rule and must be the designated root. The simultaneous conclusion follows from Theorem 1, including rule 4 since its preferred descents end at the lowest accessible minima. One can also use an abstract priority order on the minima in the labeling argument, keeping the original band directions and original peak costs. This gives descent of priority along the parent relation. For descent of actual endpoint heights we use §3.

**The positions.** Each requirement for $v$ is a set $C$ in which some member must precede $v$. A mandatory predecessor gives a singleton. The empty set blocks its position. Placing a position only helps the remaining ones. More precisely, if the procedure stops with nonempty remainder $R$, every $v\in R$ has some requirement $C_v\subseteq R$. In any proposed order, the first member of $R$ would lack that predecessor. Conversely any such nonempty set can never lose its first element. This gives a directly checkable obstruction and proves that the final remainder is independent of choices.

The interval comparisons in rule 1 are necessary even with strict order and open lower bounds. They are sufficient as well. For an accepted order $v_1,\ldots,v_n$ one has $L_{v_i}<U_{v_j}$ whenever $i<j$. Write

$$
B_j=\max_{i\le j}L_{v_i}.
$$

Leave the fixed positions at their given heights. Give a movable $v_j$ height $B_j+j\delta$, choosing $\delta>0$ so small that $n\delta$ is less than every positive gap between distinct bounds. Then $B_j<U_{v_j}$ at every movable position. At a fixed position all preceding lower bounds lie strictly below its height. It follows, also across fixed positions, that the heights are strictly increasing and legal. A further finite list of values to avoid at movable tips, such as regular start heights, excludes only finitely many choices of $\delta$.

For each sending site choose an earlier option from rule 3. Its lower endpoint started lower and will finish lower. The two inequalities are used at different times in the construction.

## 3. Moving a tip and preserving the incoming branches

Process the movable minima in the accepted order, from low to high. When it is time to lower $v$ from $U$ to $M$, the lower end of its post has reached its final height, strictly below $M$. The upper ends of posts entering $v$ have not yet moved, or are fixed. It suffices to give one local operation preserving all the strict monotonicities.

Use a height-preserving product chart $(x,z)$, $x\in\mathbb R^2$, along the outgoing post from the tip down to height $a<M$ above its lower end. Write $r^2=|x|^2$. Near the tip the sheet is $z=U+r^2$. The outgoing axis is $x=0$ and the incoming germs are $x=(z-U)d_i$ for distinct vectors $d_i$. This is the local assumption on the post germs. It is available for freely chosen smooth posts with nonzero height derivative. Obtain the sheet chart by the Morse lemma in horizontal projection and choose straight germs inside it. On the lower side there is no sheet locally. On the upper side the straight germs lie inside the shrinking level circle. Shorten the chart as necessary. Prescribed germs may instead already be in these coordinates.

Extend the horizontal coordinates in a thin tube along the current outgoing graph over the height interval. This is possible by trivializing its two-dimensional normal directions in the level surfaces over an interval, extending the frame already chosen at the tip. The compact segment away from the tip misses all other material and post branches. Thus one can take a uniform sufficiently small radius $\rho$ and top level $d>U$ meeting only the indicated cap, axis and incoming germs. Previous operations may have lengthened the lower part of this post, but they preserve its graph property and are supported away from this tip.

Take a smooth nonincreasing cutoff $\phi(r^2)$ with values in $[0,1]$, equal to one near zero and supported in $r<\rho$. Take $0\le\eta(z)\le1$ supported in $(a,d)$, equal to one on $[U,U+\rho^2]$ and nonincreasing for $z\ge U$. With $\Delta=U-M>0$ choose the rising part so that $\eta'(z)<1/\Delta$. Indeed $U-a>\Delta$, so a smoothed ramp from zero to one has room to satisfy this strict bound. Shrink $\rho$ before choosing the cutoffs. For $0\le t\le1$ use

$$
(x,z)\longmapsto \bigl(x,z-t\Delta\,\phi(|x|^2)\eta(z)\bigr).
$$

It is the identity near the boundary of the chart. Its vertical derivative is $1-t\Delta\phi\eta'>0$, so extension by the identity gives an ambient isotopy. There are three checks.

1. The new cap has height $U+r^2-t\Delta\phi(r^2)$, of derivative at least one in $r^2$. Its unique critical point remains a nondegenerate minimum. It has moved to height $U-t\Delta$.
2. The outgoing axis remains strictly monotone by the vertical derivative. On an incoming germ $|(z-U)d_i|^2$ is nondecreasing for $z>U$. Thus $\phi\eta$ is nonincreasing there and the new height has derivative at least one. Outside the support there is no change.
3. At all heights below the rim of the cap its nonempty regular levels in the disk are single circles. The rim and everything outside are unchanged. Only a terminal edge in the directed level graph is lengthened. Passing unrelated event heights changes the level subdivision only. In particular the sets $A(v)$ and $D(s)$ used in the test have not changed.

A zero displacement needs no operation. Since the next upper tip has a neighborhood disjoint from the support, the local step can be repeated. In particular one may move a lower bowl first, carrying the ends of several incoming posts down inside it. One of the higher tips can then travel along its extended post without crossing that bowl. The operations fix all prescribed material outside their supports. At the end apply §2. The downward post arrows and the sheet parent arrows both go to earlier positions, proving the assertion about leaves. For necessity any admissible realization supplies an order satisfying rules 1–4 by projection, the post inequalities and the interval bounds. This completes the proof.

**Polyhedral tips.** The same local operation has a topological version for a simple triangulated sheet in a genuine affine height region. At an embedded interior PL minimum take a small star. Its section just above the minimum is a simple polygon scaled about the tip's horizontal coordinate. Use a plane homeomorphism supported on a large disk carrying the unit-scale polygon to the boundary of the unit square, by the polygonal Schoenflies theorem. Conjugate it in each upper level by scaling with factor $z-U$. The supports shrink to a point, so this gives a level-preserving chart extending by the identity at and below $U$. The cap is now $z=U+\|x\|_\infty$. Use the inner square for incoming germs, and straighten the lower post by horizontal translations in a tube below the tip. These can fix the level $U$ since the displacement tends to zero. Along a compact lower graph this tube is obtained by centering the horizontal coordinates on the graph.

Replace $r^2$ everywhere in the cap formula by $\|x\|_\infty$, including in the cutoff, and take $\eta=1$ up to $U+\rho$. The same monotonicity on vertical lines and on incoming rays proves the claim. The radial height stays strictly increasing. The isotopy in this version is by homeomorphisms and preserves the topological level models. It need not preserve a fixed triangulation. For freely chosen post ends use the lower open sector and the upper **inside** sector of this model. A chosen upper ray from a tetrahedral port strictly inside the polygon stays inside after the chart change. An outside ray would not qualify.

**A sufficient geometric case.** Suppose the boundary root of a connected sheet is its lowest minimum and all other minima are movable interior tips. If every such tip can post straight to a base below the root by some descending arc, and all lower bounds are at most the root height, the order exists with no other constraints. Take a spanning tree of $A$ from the root. Order its vertices with parents first, and choose all new nonroot heights between the root height and the smallest original nonroot height. For a single minimum there is nothing to move. In particular this applies to a smooth graph over a planar domain with these minima, a horizontal base underneath and clear vertical segments below the interior minima.

## 4. The choice of post can matter on the same disk

Take the three-valley example of [Theorem 1, §4](rego-natural-trees-on-cut-planar-sheets.md#4-a-three-minimum-disk-and-an-actual-repair) in a smooth version. Use a smooth $f$ with successive values $0,4,2,5,1,3$ at $0,\ldots,5$, strictly monotone between them, with nondegenerate turns and nonzero endpoint derivatives. One can join short quadratic germs at the turns by integrating a derivative of constant sign in each gap, adjusting its integral by a bump function. Take $g(y)=(5y^2+2y^3)/21$ on $[-1,1]$. Round the outside corners in small neighborhoods, preserving the monotone boundary portions and the two corner maxima at the right end up to a small perturbation. This gives a smooth graph of $f(x)+g(y)$ with minima $r,m,n$ of heights $0,2,1$ along $y=0$. The three-valley inequalities still force $A$ to be the path $r,m,n$.

Keep $r,n$ fixed, permit $0<h_{\rm new}(m)\le2$, and put the base at $-1$. Send $n$ down to the base. There are two legal options for $m$.

- A vertical post to the base allows $m$ to move to height $1/2$. The order is $r,m,n$ and the cap move fixes the boundary of the disk.
- A post to $n$ can first travel below the graph at $x=2$ out past $y=-1$, travel outside the domain to $x=4$, and return above the graph to the bowl at $n$. Cross back at a height between $1+1/7$ and $2$ and finish with the upper germ in §3. Every segment can descend strictly. Now the mandated post requires $n$ before $m$, while the only possible parent of $n$ requires $m$ before $n$. The set $\{m,n\}$ certifies the obstruction.

This example keeps the actual order conflict visible. Both alternatives are individually descending in the same original picture. A rule that chose the post solely from original heights could reject a feasible instance.

## 5. Which descending posts exist?

One way to obtain $P(v)$ is to work in the **open complement** of the actual walls, including all the material cut away on paper. Assume that this complement is a height product on the open slabs of a finite division, preserving the connected components of each horizontal section. Use piecewise smooth products on regular slabs. For finitely many disjoint smooth compact sheets with simple events, one obtains these products by extending the motion of the regular level curves and arcs in the level surfaces. Equivalently, integrate a field of height derivative one tangent to the sheets and their boundaries, on closed subintervals free of events.

Use a vertex for each open horizontal chamber in a regular slab. Across an intermediate event level draw a downward arrow exactly when an **off-wall point at that level** has a small product neighborhood with the indicated upper and lower chambers. A connection through a point of a wall alone is disallowed. Record upper and lower endpoint germs as incident to their chambers. Between any two such germs, downward reachability in this diagram is equivalent to the existence of a descending post with free interior in the complement. A post supplies the crossings by evaluation. Conversely use short vertical connectors in the stated product neighborhoods and interpolate their ends in the connected open fibers of regular slabs, with height as parameter. Smoothing in the open complement preserves the strict descent. This does not test a prescribed isotopy class of the post.

**Free sheets.** In $S^2\times[b,c]$ with just disjoint compact smooth sheets in its interior as walls, a movable interior minimum can always send a post to the base or to some lower interior minimum. Here is the local check needed for the chamber argument. Continue a descending chamber until reaching the base or finding an event with no outgoing arrow. By compactness there is a limiting point at that event. If it is off the walls, a small product neighborhood continues the chamber. At a regular wall point, including a regular boundary point, the wall has a product chart. An adjacent open sector extends across the event just as well.

It remains to analyze a limit at the single critical point. If the chamber reaches outside a fixed small chart at arbitrarily close upper levels, compactness there gives another limit, already covered by the preceding argument. Thus a stopped chamber must shrink to that point. Near an interior wall critical point horizontal sections of the wall are planar Morse levels. Above a maximum there is no local wall, and above a saddle every local complementary region of the hyperbola goes out of the chart. At a boundary tangency the wall lies in a vertical coordinate plane and ends along a smooth curve in it, so each open sector also reaches out of the chart. Only the inner disk above an interior minimum can shrink. Its center gives the required incoming germ. Descending through the finite division therefore produces an endpoint. Several such posts can be chosen disjointly as in §1. This proves availability of some option per tip in this free case, without implying the joint order test always succeeds.

With surgery tori, crossings of sheets, ribbons or constrained anchor sectors, an open chamber may end differently. The general test still uses actual open crossings whenever the slab product hypotheses hold. A computational model must either verify those hypotheses or take them as input.

## 6. A certificate in tetrahedra

The [post search](check_rego_chambers.py) works directly in a tetrahedral height region, avoiding the need to model simultaneous events by hand. Assume an actual finite, face-to-face tetrahedralization with affine nonconstant height on each tetrahedron, in which the relevant walls are unions of triangular faces. Exclude solid obstacles from the region. Its outer boundary is closed to transit. Specify vertices $s,t$ with $h(s)>h(t)$ and lists of permissible first and last tetrahedra incident to them. Initial and terminal segments must enter the interiors of those cells. Restrict incoming ports at movable tips as in §3.

An open post can be taken in general position, crossing only relative interiors of unblocked internal triangles. Indeed away from short endpoint germs it is compact in the open complement. Approximate it by a polygonal graph over height there, and perturb the finitely many bends to avoid edges and tangencies, retaining strict descent. Conversely, given a sequence of adjacent cells and strictly decreasing crossing heights in the relative interiors of their shared faces, choose a point at each crossing height. Include the endpoints. In every visited tetrahedron insert one interior point at the average of its entry and exit heights. Both open segments to this point lie in the cell interior, even when one of the original segments would have lain on a wall.

Let $l(Q)$ denote the minimum vertex height of a simplex $Q$. Store an upper bound $T_i$ on heights of entry into cell $i$, initially absent except for first cells with $l(i)<h(s)$, where it is $h(s)$. Across an unblocked triangle with extreme heights $a,b$, allow the update from $i$ to $j$ precisely if

$$
a<T_i,\qquad l(j)<\min(T_i,b).
$$

Raise $T_j$ to $\min(T_i,b)$ if this improves it. Process largest labels first, recording the predecessor on a strict improvement. This terminates since all labels are vertex heights or absent. A processed largest label cannot later increase, as a transition never increases its input.

For a nonhorizontal face its relative interior has heights $(a,b)$. For a horizontal face it has the single height $a=b$, requiring strict slack above that height and room below it in the next cell. In both cases the displayed update is necessary for a real transition and propagates the upper bound. A terminal cell with label above $h(t)$ proves feasibility even if the entry supremum is not attained. Work back along the recorded path. Given the next lower height $z$ choose any value in

$$
\bigl(\max(z,a),\min(T_i,b)\bigr)
$$

for a nonhorizontal face, and the common height for a horizontal one. The value chosen is strictly below $T_i$ each time, as required for the next step. This proves sufficiency. For a negative answer, labels satisfying every initial bound and propagation inequality with no terminal bound above $h(t)$ rule out every path by induction. Both kinds of certificate can be checked without rerunning the search.

## 7. Reproduction and scope

The [order program](check_rego_post_order.py) reads rational bounds indexed by site, possible post ends, optional strict pairs in `before`, and cut meshes as in [Theorem 1](rego-natural-trees-on-cut-planar-sheets.md). Map each mesh minimum index to its site and supply its root. Use one site or `null` per marked start in `ceilings`. A numerical `below` field must match a fixed site. The list of triples in `twigs` gives child, parent and peak infimum. The order program uses the final heights to label sinks and the original saddle heights for peak costs. In a negative answer each unplaced site is accompanied by one requirement supported entirely on unplaced sites.

The 3D input uses heights, cell indices, wall faces, endpoint vertices and port lists `first` and `last`. A positive certificate lists cells and positive rational barycentric coordinates alternating between endpoint, cell interior and open face, ending at the lower vertex. A negative certificate reports bounds with `null` for absent labels.

~~~sh
python3 research/check_rego_post_order.py
python3 research/check_rego_post_order.py --example choice > /tmp/order.json
python3 research/check_rego_post_order.py /tmp/order.json
python3 research/check_rego_chambers.py
python3 research/check_rego_chambers.py --example bowl > /tmp/region.json
python3 research/check_rego_chambers.py /tmp/region.json > /tmp/post.json
python3 research/check_rego_chambers.py /tmp/region.json --verify /tmp/post.json
lean research/RegoPostOrder.lean
~~~

The order replay checks both decisions in §4 and the choice between them. It compares all $6^3\cdot6^3=46{,}656$ three-site instances with direct assignments on a quarter grid. Each site has one of six intervals with endpoints in $\{0,1,2\}$ and one of six monotone conditions on the other two sites, including always and never. Three strictly interior points fit in any unit gap. Exactly $3{,}948$ admit orders. The [Lean file](RegoPostOrder.lean) checks the blocking argument, uniqueness of a terminal remainder under its stated coverage condition, and the interval assignment with integer bounds and a supplied prefix maximum. Lean 4.19.0 reports no axioms for the four printed declarations.

The post replay takes the PL graph in §4 of Theorem 1, extends the sampled heights by clamping the planar coordinates to the original rectangle, and triangulates the region between levels $-1$ and $7$ over $[-1,6]\times[-2,2]$ into 336 tetrahedra. With just the original 20 wall triangles both post options exist. Sealing the middle layer blocks the route into the right bowl. Keeping only the opening over $[1,2]\times[-2,-1]$ in that barrier also blocks it, since every point of the opening is above the start. An independent grid search checks all 26 nonzero linear heights on the unit cube with coefficients in $\{-1,0,1\}$ and all 64 subsets of six internal faces as walls, with the specified ports of the replay. Of $1{,}664$ instances, $488$ allow passage. A repeated cell can be shortcut through its interior, so a simple route needs at most five crossings. Six subdivisions of each unit height gap suffice for the direct search.

The checks concern the supplied meshes and orders. The geometric validity of the ambient triangulation, the choice of sectors at the tips and the identification of all protected material require independent verification. The argument does not replace a blocked post by one passing through a discarded neighborhood. It leaves open the availability of a passing system in an arbitrary surgery picture, as well as the complementary disk and handle arguments.
