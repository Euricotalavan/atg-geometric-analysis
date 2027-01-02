# The displacement bound with one completely joined rim

Use the [two-label completion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fa275695ced6f618937270edb5094f4ecbc70961/research/annular-completions-at-a-summand-sphere.md) at the unrestricted minimum for a prescribed summand $Q$. A sphere cuts off a punctured $Q$ from a nontrivial other summand. Suppose it meets exactly two filling cores. Use the [contact minimum and saddle position](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fa275695ced6f618937270edb5094f4ecbc70961/research/displacement-on-two-contacted-rims.md). Write $b$ for the original number of page rims.

Capping the other page rims replaces the punctured $Q$ by a ball $B$ in a lens space of order $p\ge2$. The $b-2$ inverse sections, with their restoring slopes, are in $B$. The capped annular bundle has coordinates $(\theta,r,t)$, with $\theta$ and time $t$ of period one. The two meridian slopes in $(\theta,t)$ are
$$
               \mu_1=(0,1),\qquad \mu_2=(p,s),\qquad
               s\ge1,\quad \gcd(p,s)=1 .
$$
Let $a,c$ count the physical intervals of the two cores inside $B$, so there are $2a,2c$ punctures. On a regular page each first interval gives one slot, each second interval gives $s$ slots. Use equally spaced linear tracks on each rim. Every regular page has joining arcs between the two rims, and the page pieces on both sides are disks. The [disk-row argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/fa275695ced6f618937270edb5094f4ecbc70961/research/meridian-presentations-of-the-lens-side.md) gives the following facts.

* A disk outside $B$ cannot have just one slot. A one-slot disk inside $B$ must contain at least one inverse section point.
* Each physical interval has a vector of integral weights, one entry for each section. The sum on a disk inside $B$, with slot multiplicities, is the indicator of its section points. The sum on the physical intervals of either label is the indicator of sections assigned to that meridian. Each section is assigned to just one label. If $s>1$ all are assigned to label 1.

**Theorem.** If every endpoint on the second rim belongs to a joining arc at every regular time, then
$$
                              a\ \ge\ c(p+s).                           \tag{1}
$$
For $c=1$ this hypothesis is automatic. In that case equality $a=p+s$ forces $b\ge a+2$ and the following cyclic description.

1. All the returning arcs lie in one gap between successive joining ends on the first rim. Each saddle moves an end across the whole gap.
2. At alternate levels there are $p$ one-slot disks of $B$ and $s$ two-slot disks, each of the latter joining the rims. At the intervening levels there are $p-1$ one-slot disks, $s-1$ such two-slot disks and a single three-slot disk.
3. Every inverse section follows one fixed physical interval in the sense that it always meets the disk containing that interval's slot. Only time-one intervals are used for this assignment. Each first-rim interval has a nonempty group of sections. Number the $a$ such intervals in increasing angular order modulo $a$. The three-slot disks put the pairs
$$
                              \{i,i+p\},\qquad i\in\mathbb Z/a
$$
together exactly once each in a turn. These pairs form a single cycle.

If no section follows the second interval, in particular when $s>1$, the [disk braid construction](disk-braid-recovery-from-a-forest-of-bands.md) forces a nontrivial interaction at **every** edge of this cycle, even if $a$ is large.

## 1. Displacement along a physical puncture

For $c=1$ and $s=1$ the two second endpoints are both needed for the positive even number of joining arcs. For $c=1$ and $s>1$, the sole second interval has weight zero. A returning arc on that rim gives an innermost one cutting off a one-slot disk, impossible on either side. This proves the automatic assertion.

Now assume all $2sc$ endpoints join. Follow a second-rim puncture circle through its $s$ turns. The joining arc at the moving endpoint has real displacement from the first to the second end in the covering strip. Its continuous change has total $p$ over those turns. It returns to its initial displacement, so its jumps sum to $-p$.

At any saddle at most one joining arc changes. There can be no births or deaths of pairs since every second endpoint joins, and two cannot change to two. In the latter case the four legs would run alternately to the two rims. Collapsing the rims to points on a sphere, the two legs to the first point would separate the two to the second. A single replacement retains the second endpoint and changes the first one.

At a replacement, cut the angular order at an unchanged joining arc. The old and new first ends lie in the same gap of the $2sc-1$ unchanged first ends. This follows by lifting adjacent to the unchanged arcs in the strip, since their order at the second rim is unchanged. If just one arc is unchanged, use two consecutive translates of that arc. The displaced first endpoint stays between these same neighbors in the lift, with no additional integer turn. There are at most $2a-(2sc-1)$ eligible positions, spaced $1/(2a)$ apart. Hence
$$
                     |\mathrm{jump}|\le (a-sc)/a .                    \tag{2}
$$
In particular $a>sc$. Each of the $2c$ puncture circles has at least $\lceil pa/(a-sc)\rceil$ changes. Across all their circuits a moving saddle is counted only once. The punctured sphere has $2(a+c-1)$ saddles, so
$$
                   \left\lceil\frac{pa}{a-sc}\right\rceil
                  \le\left\lfloor\frac{a+c-1}{c}\right\rfloor
                   =\lceil a/c\rceil .
$$
It follows that $p\le\lceil a/c\rceil(1-sc/a)\le\lceil a/c\rceil-s$, with the last inequality strict if $c$ does not divide $a$. This gives (1).

## 2. Rotation of the gap

Suppose $c=1$, $a=p+s$. All $2a$ saddles are used, and every jump is $-p/a$. Each replacement moves the first end **forward** by $2p$ positions among the $2a$ endpoints. Equality in (2) requires all $2p$ nonjoining endpoints to occur together between consecutive joining ends. In cyclic order write the moving end as $r$ and the nonjoining ones as
$$
                          r+1,\ldots,r+2p .
$$
The new joining end is $r+2p$. The new gap is $r,\ldots,r+2p-1$. Thus the joining end which must move next is $r-1$.

The noncrossing matching of the $2p$ gap positions is rotated by one step in gap coordinates at each saddle. The old partner of $r+2p$ is now paired with $r$, and all other pairs remain. After the $2a$ saddles the gap has returned to its initial location. Since the first rim has unit degree and the matching returns, it is invariant under rotation by $2a$ on $2p$ positions. We have $\gcd(a,p)=1$, so it is invariant under rotation by two.

A noncrossing matching has an adjacent pair, and its translates by two exhaust the matching. Thus with indices $1,\ldots,2p$ in the gap, the two alternating matchings are
$$
 \begin{aligned}
       &(1,2),(3,4),\ldots,(2p-1,2p),\\
       &(1,2p),(2,3),(4,5),\ldots,(2p-2,2p-1).
 \end{aligned}
$$
In the first state the $p$ adjacent pairs cut off one-slot disks of $B$, since none can be on the outside. The $2s$ joining arcs cut off alternating strips, one for each second-rim slot on either side. All remaining first-rim slots of $B$ lie one each in its $s$ joining disks. In fact the gap with these $p$ one-slot disks is in an outside strip. All strips on the $B$ side are two-slot disks.

The next saddle absorbs the far one-slot disk into the neighboring joining disk. In position notation the first-rim slot $(r-1,r)$ of the joining disk and the slot $(r+2p-1,r+2p)$ of that far disk now belong to the same three-slot disk. The return $(r,r+2p-1)$ separates these two slots from the remaining $p-1$ one-slot disks. At the following saddle the original slot $(r-1,r)$ is released as a singleton and the second slot has taken its place in the joining disk. This also proves the disk counts for the second state. The index $r$ decreases by two between first states. This gives all the indicated pairs, and coprimality gives the single cycle.

## 3. The section groups

The group of $p$ consecutive one-slot disks visits every first-rim slot. Thus all $a$ weight vectors there are nonnegative and nonzero. Their sum is an indicator, so their supports are disjoint. On the other rim there is just one physical interval and its vector is the complementary indicator, zero when $s>1$. Applying the disk equation at every regular level proves that each section follows the indicated interval. In particular $b-2\ge a$.

The cyclic description constrains which groups can occupy the same disk. The braid inside such a disk still has to be retained.
