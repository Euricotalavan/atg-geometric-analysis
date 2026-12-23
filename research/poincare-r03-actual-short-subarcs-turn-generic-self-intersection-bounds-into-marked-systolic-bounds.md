# Actual short subarcs turn generic self-intersection bounds into marked systolic bounds

Let \(c\) be a primitive essential free class on an actual closed orientable genus-\(g\ge2\) surface, where primitive means not a proper power in its surface group. If every actual generic representative has at least \(Q\ge1\) ordinary double points, then for every compatible locally CAT(0) metric
\[
 \frac{\ell_d(c)}{\sigma(d)}
       \ \ge\ \frac12\left(\left\lceil\frac{3+\sqrt{9+8Q}}2\right\rceil-1\right).
\]
For a fixed smooth strictly negatively curved metric the inequality is strict. The proof does not count contacts on a singular limiting trace.

In particular for any actual distance-at-least-three genus-\(g\) integral homology sphere splitting, apply the formula with
\[
                               Q_g=2g+2+\lceil4\sqrt g\rceil .
\]
This gives an explicit lower bound for the optimized common-kernel systolic ratio: at least \(3\) for \(g=2\), \(3.5\) for \(g=3\), and a bound growing at least on the order of \(\sqrt g\) in general. It also bounds the optimized short normal-generation ratio when finite. No upper bound or actual forcing of a short ratio is claimed.

## 1. Short actual arcs leave only nonadjacent pairs for crossings

First use a smooth strictly negative metric, ordinary systole \(\sigma>0\), and the actual primitive closed geodesic with length \(L=\ell_d(c)\). At a repeated point any two different visits have distinct tangent lines: equal oriented tangents would give a shorter parameter period by uniqueness, while opposite tangents would make forward and backward continuations coincide and force a zero tangent at the midpoint of the two lifted time parameters. Thus all such contacts are transverse as pairs. They are isolated and finite: the embedded local visits exclude pairs near the parameter diagonal by compactness, and off the diagonal transverse contacts are isolated in a compact domain. A true multiple visit may have more than two parameters; count all unordered pairs of its parameters.

Split the genuine parameter circle into \(n=\lceil2L/\sigma\rceil\) equal arcs, choosing the phase so no endpoint is a contact parameter. The hypothesis \(Q\ge1\) excludes an embedded geodesic; since a repeated point splits the geodesic into two nonconstant essential returns, \(L\ge2\sigma\) and \(n\ge4\). Any geodesic return here is essential, since a null return would lift to a nonconstant segment with identical endpoints in the Hadamard universal cover. Each of the chosen arcs is embedded: any return within one arc would have length at most \(\sigma/2\). Consecutive arcs, including the last and first, have no pair of distinct parameter visits at a common point. Indeed the intervening geodesic return along this actual adjacent pair would have length strictly smaller than the sum of their lengths, hence smaller than \(\sigma\), since both contact parameters would be interior. The intended shared cut endpoint contributes no distinct visit.

Any nonconsecutive pair of arcs has at most one contact. Otherwise the two paths between two distinct common points in the chosen arcs have total length strictly less than \(\sigma\), again because the contact parameters are interior. The resulting mixed loop is null by systolic minimality. Its two segments would then lift to the unique geodesic between the same endpoints, contradicting the distinct true tangent lines at a contact. It follows that the total number of parameter contact pairs is at most the total number of nonadjacent unordered pairs in the \(n\)-cycle:
\[
                            \binom n2-n=\frac{n(n-3)}2 .
\]
To compare with generic double points, choose small disjoint disks at the genuine multiple contacts. Each visit gives an arc joining its two real rim marks, and the two marks of any pair alternate because the branches were transverse. Identify their cyclic rim with a round disk, join the paired marks by chords, and perturb the positions of the rim marks slightly within disjoint intervals if needed to remove simultaneous triple crossings (restore the specified marks through disjoint outer collars). Each pair of visits crosses at most once. This local replacement in true disks preserves the free class and introduces no external crossings. Thus \(Q\le n(n-3)/2\). Solving the quadratic gives \(n\ge n_0=\lceil(3+\sqrt{9+8Q})/2\rceil\); since \(n=\lceil2L/\sigma\rceil\), one has \(2L/\sigma>n_0-1\), including when \(2L/\sigma\) itself is an integer.

## 2. Apply the original topological contact theorem to the actual metric

For a compatible locally CAT(0) metric use the [same-marked smooth strictly negative approximations, §§1–2](poincare-r03-npc-limit-has-marked-smooth-and-euclidean-cone-approximations-in-one-conformal-class.md), with convergence of the actual free-class length and ordinary systole. The free class and its original generic contact lower bound are unchanged, so the non-strict inequality follows in the limit. In particular no choice of a singular geodesic comparison at an overlapping segment is made.

In the actual two-bank application, both old free handlebody groups are torsion-free. The marked common kernel is therefore closed under taking a surface root: if a power is null in both actual banks then its root is also null in both. For an arbitrary nontrivial common-kernel class take its primitive root. This can be done in the closed negatively curved surface group (the axis stabilizer of an element is cyclic); in each smooth negative metric its actual length is at most that of the old class, which also passes to the compatible NPC limit. Apply the [actual marked wall and dual-bundle generic crossing theorem](poincare-r03-one-actual-two-contact-cuff-forces-one-parallel-bundle-and-twelve-crossings-in-genus-two.md) to that nontrivial primitive class. Its hypothesis is the actual original distance and integral homology sphere, not a choice of generic diagram of the metric geodesic and not the existence of a two-contact cuff. The prior theorem gives \(Q_g\). In genus two the [separate cuff/no-cuff equality exclusion](poincare-r03-the-actual-genus-two-cuff-height-chart-at-twelve-has-three-trace-components.md) even gives \(Q\ge13\) (at least fourteen with a cuff); the stated metric value \(3\) does not need that improvement.

The bound holds for every actual nontrivial common-kernel class, so also the kernel systole in each metric and its optimized ratio. A finite normally generating packet of a nontrivial common kernel has a nontrivial member, hence has at least this cutoff too. This is a geometric necessary condition for an original high-distance integral homology sphere, not an assertion about which original manifolds admit a smaller optimized ratio.
