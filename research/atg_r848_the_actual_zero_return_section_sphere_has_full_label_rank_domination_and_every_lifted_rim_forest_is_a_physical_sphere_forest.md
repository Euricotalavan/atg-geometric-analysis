# R848 — The actual section zero-return gives FULL-label incidence-rank control, including every cap simultaneously

**Status:** Independently reviewed analytic/geometric proof, with supplied hypotheses retained. No new Lean verification or independent Poincaré proof claimed.

This strengthens the current genuine rank theorem of Seat4
 [proof record](poincare-r03-seat4-R848-every-proper-whole-cap-label-set-in-an-actual-saturated-section-sphere-has-the-disk-interval-cycle-rank-bounded-by-the-physical-sphere-arc-cycle-rank.md)
by using the actual section competitor in Persistent PR20, not an abstract local graph. We also record the exact subset rank form of its lifted circuit test. Neither statement forces the supplied saturated bank to exist.

## 1. Actual standing data and the zero-return manifold

Use the actual hypotheses of PR20:
https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md (exact blob 675cc1f13f384163cb121aa8b47fcd088f0f6228).
There is an actual irreducible integral homology sphere Q of Heegaard genus G≥2, a genuine pure planar page F with G+1 cuffs, arbitrary nonzero actual old cap weights, and a single actual section J obtained from a saturated local page cap. Forget any other inverse sections. Its actual exterior after restoring the old caps is Q#ST. The actual full cap at J initially gives Q#L. By the new actual two-nonempty whole-cap genus theorem
 [proof record](atg_r848_every_actual_closed_surface_bundle_filling_with_at_least_two_distinct_cusps_has_the_sharp_page_double_genus_bound_without_any_unit_cap_by_a_two_nonempty_whole_cap_allocation.md)
the restored filled bundle has genus ≤G. Thus L is genuine S³ by genus additivity. In particular the given section is an actual local unknot, and no projective alternative remains.

Use the exact genuine minimum-contact essential sphere S in the section exterior Q#ST. By the cited PR20 free-tangle theorem, its section side is a genuine ball in Q after the specified full return, has no whole retained core, and on a cleaned regular page the actual inside pieces are disks. The removal of circles is done on ONE page and preserves the marked actual meridional punctures and all lateral intervals of the actual physical inside strands. The unique disk D_0 on that side containing the section point is visibly punctured once when drilling J. Thus in the actual punctured fibre F° (G+2 rims) all inside components are disks except D_0° which is an annulus. The short time product about this actual cleaned page can be chosen to meet S only in the actual products of the marked proper arcs. The section cap meridian and all old cap marks are fixed.

Now change just the actual section restoration slope to the actual disk meridian r of its genuine ST summand (the literal zero-return). By the actual sphere decomposition the resulting manifold is
                 Y^0 = Q # (S²×S¹).
The actual S persists and its section side B^0 is a punctured genuine sphere product. The entire old retained link outside the section tube and all marked sphere/page intersections are LITERALLY unchanged. This is the same zero-return used in
https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md (exact blob 8bb496a791b5e3870ff5b72162fa7098f3282627) §1.
In particular it is NOT a claim that the operated sphere-product bank is a 3-ball. Its old page character need not extend across the new section cap; no such extension is used.

## 2. Actual rank inequality for EVERY retained cap set, even the full set

Fix ANY subset U of the complete old retained cuff set R, including U empty or ALL of R. Define the two actual graphs as in Seat4's cited exact theorem:

- Λ_U has one vertex per physical puncture disk of S at a cap in U, with the actual sphere arcs joining those vertices. Truncate an arc end at an old label not in U to a separate free endpoint. Include isolated intervals and vertices as appropriate.
- Θ_U has a vertex per actual inside disk D (including the D_0 vertex corresponding to the punctured annulus D_0°) and a vertex per physical inside strand interval at a retained label in U. Each actual lateral sheet interval on an included strand gives one separate edge from its inside page piece to that strand. Keep each page vertex, including isolates.

Write s=β₁(Λ_U), r=β₁(Θ_U) with the cycle rank summed over components. **Then r≤s for EVERY U, including the full old cap set.**

For the actual splitting, partition the filled cusp tori of F° as follows: give the short genuine page product all WHOLE caps U; give the longer complementary product all remaining caps, INCLUDING the actual section zero-return cap. If U nonempty both groups are nonempty, with a genuine unused section cuff on the first product, hence the actual two-bank theorem gives a splitting H∪H* of genus G+1. For U empty the first product alone is a genuine handlebody of this genus; the second attaches all filled caps and has no free cuff, so we do NOT invoke the two-bank theorem there. The desired inequality when U empty is immediate: both graphs are forests, not a splitting claim.

For nonempty U, just as in Seat4's exact construction, A=S∩H is a narrow planar thickening of Λ_U, including the actual U meridional puncture disks. The punctured-SP-side piece W=H∩B^0 is assembled from the actual inside pieces thickened over the short time product and the actual physical interval balls in the U cap solid tori, attached along disjoint rectangular disk scars precisely corresponding to Θ_U. The D_0° piece is an annulus product, hence an actual solid torus, instead of a disk product (ball). All other pieces are balls. Consequently the sum of component genera of W is exactly
                        1+β₁(Θ_U)=1+r.
Indeed for each actual disk gluing joining distinct components the genera add, while each returning scar adds one genuine handle; the single starting solid torus contributes exactly one unit. This statement needs no assumption that W is connected.

For each non-tree edge of Λ_U choose its real transverse co-core in the corresponding actual sphere-product rectangle. These s co-cores are distinct vertical arcs in the genuine short product; cut A along them to a true disjoint proper disk family. Find pairwise disjoint paths on the page from those co-core points to distinct points on the actual FREE SECTION CUFF, using the same finite path construction as in Seat4's note (successive proper arcs ending at interior points do not separate the page). Their products are simultaneous genuine bridge disks for those co-cores in H; their boundary shadows lie on the real end pages and the actual unattached section vertical annulus. This works even if U is the entire old retained set, since the section cap was assigned wholly opposite.

Transfer thin regular neighborhoods of the s co-cores from H to H*. Each is genuinely boundary-parallel with its own disjoint bridge disk, so the two real handlebodies now have genus G+1+s, in exactly the same Y^0. Their sphere intersection on the first side is A cut along the co-cores, hence genuine proper disks. The thin removed neighborhoods are standard half-tube boundary grooves on W (the actual arcs lie on its sphere boundary), NOT full tunnels in W. As proved in the cited Seat4 theorem, collar straightening preserves every W component and its genus. Thus the genuine B^0-side components cut off by the new sphere disk family are handlebodies of total genus 1+r.

In all these components choose actual disjoint core circles of complete disk systems, 1+r circles and their dual proper disks, with precisely one hit each and all other core/disk incidences zero. Isotope the finite disk rims clear real disk scar interiors in the boundary collar, preserving core incidences. Reglue the sphere disk cuts: these same disks are genuine proper disks of the first new splitting bank. All the core circles are physically in the interior of the punctured SP side B^0. They need NOT be individually local.

Apply the genuine RELATIVE sphere-side graph estimate of PR20
https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/a-disk-budget-on-the-side-of-an-inverse-section.md §1 (exact blob c12787935e9385ce25cd11113a2648d158051f42).
It states for an actual splitting of P#L of genus h, a graph in one genuine bank and physically on the punctured L side of the marked sum sphere, and k disjoint hit disks cutting its q graph components into q' components, that
                        g(P)+k+q−q'≤h .
Unlike the older local-ball estimate, this follows from the exact annulus/interface cycle charge and does not require the graph to have zero homology in L. Here P=Q, L=SP, h=G+1+s, k=q=q'=1+r (each core circle cut once remains connected). We get G+1+r≤G+1+s, as desired.

In particular the SOLE extra meridional direction of the real punctured SP bank is paid for by the pointed annulus. No arbitrary "SP graph is local" assertion is made. This is an exact relative proof of the full-label inequality that was unavailable in the original closed Q proof with no unused cuff.

## 3. Exact lifted graphic rank domination for every actual arc subset

Retain the actual cyclic cover of Y^0 from PR20 (above cited lifted-circuit note, §§1–2). For each n≥1 it is the genuine
                 Y^0_n=(#^n Q)#SP
with the literal lifted minimal Heegaard splitting of genus nG+1 and free section rims on the first bank. Choose one actual lift of S in that cover; there are n genuine disjoint sphere lifts because the sphere group is trivial. Its actual arc graph Λ has physical lifted puncture disks as vertices and lifted short-page arcs as edges. For any actual subset E of these sphere arcs, define Λ(E) as the graph on their physical puncture endpoints, and define Γ_n(E) by reading exactly those arcs on their INDIVIDUAL lifted old page rims (not just the old labels, not just the lifted torus indices). Thus edges correspond precisely one-to-one in the two graphs, but their incident vertex partitions differ.

Then
                         β₁(Λ(E)) ≤ β₁(Γ_n(E))
for EVERY E, and indeed each forest edge subset of Γ_n(E) is a forest in Λ(E). Proof: if the latter graph of that edge subset contained a simple circuit C (including loop or two-edge circuit), its actual arc edges would form a forest in Γ_n(E). The precise lifted-circuit test from PR20 §2 excludes this: cutting the true connected lifted page along those arcs of a forest keeps the page connected because each joins different boundary circles at its stage. One can choose an actual proper arc from the two banks of a circuit edge to the real free section rims, crossing only that circuit edge; its swept disk in the actual lifted minimal bank gives a one-hit disk for that actual sphere circuit. The circuit lies in a genuine small ball from its lifted sphere and its rank-one PR19 local graph bound gives the contradiction.

For the numerical inequality choose a maximum forest of Γ_n(E). It is a forest of Λ(E), so the latter's maximum-forest size is at least the former's. Subtract both sizes from the common actual edge count. This is a statement for all specified actual edge subsets, not only a test comparing the total two cycle ranks. In particular no assertion about a random abstract graph being realizable as sphere arcs is used.

## Scope

The full-label rank inequality and the subset lifted matroid inequality are portable actual constraints on a *supplied saturated one-section bank*. They do not force saturation of an arbitrary chart, do not assert every heavy repeated-label circuit is a two-edge circuit, and do not equate physical strands with their whole labels. Further work must establish whether the genuine marked rank and switch constraints eliminate all nonsingleton sphere movies. No Poincaré recognition is claimed.
