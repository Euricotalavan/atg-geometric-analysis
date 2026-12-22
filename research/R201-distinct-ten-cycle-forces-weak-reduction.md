# the all-distinct ten-cycle also forces weak reduction

**Claim.** In the actual common-kernel systolic framework, suppose the signed support has ten edges and no repeated row or column among its five positive labels. Then the Heegaard splitting is weakly reducible, in every genus in the framework, filling or not. Together with the [repeated-side result](R200-repeated-row-ten-support-forces-weak-reduction.md), this handles exactly ten supported labels, i.e. exactly five unordered self-intersection pairs of the projected systole. No assertion about more crossings is made here.

## 1. Two separate pure crossing sites and their true parameter arcs

The [ten-edge graph classification](R200-ten-edge-support-classification-and-pure-nonalternation.md) gives the following five positive labels, after choosing the indicated orientations:
\[
 s=(c,1),\quad t=(1,b),\quad u=(a,d),\quad
 v=(a^{-1},b^{-1}),\quad w=(c^{-1},d^{-1}),
\tag{1}
\]
where \(1,a,a^{-1},c,c^{-1}\) and \(1,b,b^{-1},d,d^{-1}\) are each sets of five distinct elements. No commutativity within either free factor is assumed. The signed square shows that the \(s,t\) chords do not strictly alternate: they commute, but \(st=(c,b)\) is absent.

The two pure crossing sites are distinct, including in the presence of original multiple points. Indeed, normalize the two lifts at the \(s\)-crossing to \(P,sP\). Any third visit lifts to \(hP\), so \(h,s h^{-1}\) must be supported. A direct check of the full signed roster (1) gives only \(h=u\) with \(s h^{-1}=w\), or \(h=w\) with \(s h^{-1}=u\), and these occur only when \(a=c^2\). For example \(s u^{-1}=(c a^{-1},d^{-1})\) can equal the existing \(w\) only when \(a=c^2\), and \(s w^{-1}=(c^2,d)\) then equals \(u\); all other products fail in a coordinate by the indicated distinctness. Thus a third branch uses exactly the other pairs \(u,w\), not \(t\); a fourth would require a second visit-pair with the same positive label (up to inverse), which is impossible for the systole. At the \(t\)-crossing the corresponding only possibilities are \(h=u,v\) with \(t h^{-1}=v,u\), and require \(d=b^2\). In particular the \(s,t\) pairs share no site and no parameter.

Now locally perturb the projected curve to separate any multiple points into ordinary double points, preserving each original pair's sign and actual deck displacement. In small disjoint evenly covered geodesic charts the local branches are distinct transverse straight lines in Klein coordinates. Small generic offsets in a smaller disk and reconnecting in the separated outer corridors give one crossing per pair of original branches and no other crossings, and its label is unchanged because the local lift sheets are unchanged. All disjoint cyclic intervals containing the four pure visit parameters stay disjoint under a sufficiently small perturbation, so the two pure crossings still do not alternate. This is only a generic representative with the prescribed data; no subsequent metric argument is applied to it.

Cut this circle at the \(s\)-visits; its two contiguous arcs, each closed at \(s\), are \(s\)-lobes. Likewise define the \(t\)-lobes. Because the \(s,t\) visits are distinct and nonalternating, there is a unique \(s\)-lobe parameter arc missing both \(t\)-visits and a unique \(t\)-lobe parameter arc missing both \(s\)-visits. These two closed parameter arcs are disjoint on the circle. Denote their projected loops by \(\eta_s,\eta_t\), respectively. The loop \(\eta_s\) projects to a closed loop in the \(\beta\) one-sided cover, has \(\beta=1\), and is essential in \(\Sigma\); the analogous facts for \(\eta_t\) use \(\alpha\). Here the displacement of each chosen contiguous arc is its pure label or inverse up to conjugacy (and wrapping through the old parameter origin has no effect since \(\widetilde c\) closes in \(X\)).

## 2. Exact forced pairs inside each planar one-sided lobe

Both \(s\)-lobes have actual closed lifts into the planar cover \(Y_\beta=\widetilde\Sigma/\ker\beta\), inherited from the true reference lift of the perturbed circle. When using these loops in this cover, round their corner at \(s\) in a tiny evenly covered chart; it creates no new self-intersection in their projections. A given lobe's intersection count with any of its deck translates is an algebraic intersection of compact one-cycles in a planar oriented surface, hence is zero. A double point of the perturbed circle contributes to this count **only if both visits lie in that lobe parameter arc**. At a full internal pair with positive original label \(j\), it contributes \(+1\) at deck coordinate \(\beta(j)\) and \(-1\) at its inverse; roundings do not affect this as the local sheets and branch orientations are the same as on the reference lift. Conversely every intersection with a nontrivial deck translate arises from two such visit parameters. The distinguished pure crossing \(s\) is merely the newly closed corner, not a double point of either lobe. All other labels have nontrivial \(\beta\)-coordinate, so the lobe lift itself is embedded. Its translate-stabilizer is trivial by proper action on its compact image and torsion-freeness, and there are no hidden identical translates.

In the roster (1) the four labels other than \(s\) have \(\beta\)-coordinates \(b,d,b^{-1},d^{-1}\), with distinct inverse orbits for \(b,d\). Vanishing of the counts at \(b\) and \(d\) therefore gives for **each** \(s\)-lobe:
\[
 t\text{ is internal}\Longleftrightarrow v\text{ is internal},
 \qquad
 u\text{ is internal}\Longleftrightarrow w\text{ is internal}.
\tag{2}
\]
Internal means both visits are on that parameter arc. Independence or commutation of \(b,d\) is immaterial; they are distinct up to inverse.

Apply the same argument to the two \(t\)-lobes in the \(\alpha\) one-sided cover. Among the remaining labels the inverse pairs of coordinates are \(c,c^{-1}\) for \(s,w\) and \(a,a^{-1}\) for \(u,v\). Hence for each \(t\)-lobe
\[
 s\text{ is internal}\Longleftrightarrow w\text{ is internal},
 \qquad
 u\text{ is internal}\Longleftrightarrow v\text{ is internal}.
\tag{3}
\]
In (2)–(3) no assumption is made about intersection counts between different lobes or about their individual length-minimality.

## 3. At most one footprint crossing, and then both lobes are simple

The complementary \(s\)-lobe contains both \(t\)-visits, hence both \(v\)-visits by (2); thus no visit of \(v\) is on the chosen \(\eta_s\) arc. Similarly the complementary \(t\)-lobe contains both \(s\)-visits and hence both \(w\)-visits, so no \(w\)-visit is on the chosen \(\eta_t\) arc. The two chosen parameter arcs are disjoint and contain no opposite pure visits. Therefore their projected images can meet **only** through the \(u\)-crossing. Each pure corner can be rounded without affecting this assertion (use tiny charts around its ordinary double site, which misses the opposite compact lobe image).

If there is no such intersection, take disjoint compact connected regular neighborhoods of the two loops. Apply the [relative Loop Theorem footprint lemma](R194-short-opposite-comparators-and-ribbon-footprints.md), with the normal subgroup equal to the kernel from each footprint into \(\pi_1\Sigma\). The pure essential loop in each footprint is trivial in its own handlebody but not in \(\Sigma\); the relative theorem gives an essential proper compressing disk whose boundary is contained in that footprint. The disks give weak reduction.

If the \(u\)-crossing does meet both loops, \(u\) straddles both pure splits: each of its two endpoints lies on a different \(s\)-lobe and on a different \(t\)-lobe. In particular \(u\) is internal to neither \(s\)-lobe; (2) implies \(w\) is internal to neither, so it straddles the \(s\)-split. Likewise (3) makes \(v\) straddle the \(t\)-split. Now the chosen \(s\)-arc has no internal crossings: no \(t\) or \(v\) visit occurs there, and \(u,w\) straddle. The chosen \(t\)-arc has none either: no \(s\) or \(w\) visit, and \(u,v\) straddle. Thus the two pure loops are embedded and meet in exactly one ordinary transverse crossing \(u\). Their regular neighborhood is an embedded one-holed torus, with essential boundary in the closed genus-\(\ge2\) surface. The boundary is a commutator of the two based pure classes; one dies in each handlebody, so the commutator dies in both. Dehn's lemma gives a common essential compressing circle. In particular the splitting is weakly reducible (push one of the two boundary copies slightly parallel if the definition requires distinct disjoint representatives).

**Scope.** This does not prove that any particular metric yields a five-crossing systole. For all ten-edge cases the only use of systolic length after the signed foundation is the missing-product nonalternation for the pure pair in the original hyperbolic metric, and the original uniqueness per signed pair used at multiple points. The final cancellation uses actual planar covers and projected lobes, not an embedded core in some intermediate subgroup cover. Trivial ambient π₁ is used for the original common-kernel cover setup/full deck product, not the planar-lobe calculation itself.
