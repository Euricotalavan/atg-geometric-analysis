# R24 — A marked change of A-disks can recover a seam missed by fixed-system search

An explicit family with a checked sequence of disk slides. This is not a recognition algorithm, not a minimal-slide bound, and not a claim that the free words determine the embedded diagram.

## The geometric operation implementing the readback

Cut the genus-two handlebody \(A\) along its two complete disks \(D_u,D_v\), giving a ball with spots \(u^-,u^+,v^-,v^+\). Orient each generator as crossing its disk from minus to plus. In the four-holed part of the cut sphere choose an embedded band arc from \(v^+\) to \(u^-\) whose interior misses the four spots. A small disk neighborhood of the two selected spots joined by that band has a boundary disjoint from all spots. Push its interior into the ball as a cap and orient the cap outward from the small pocket holding \(v^+,u^-\).

Replace \(D_v\) by the cap, keeping \(D_u\). After the cap cuts the original ball into two balls, \(v^+\) and \(v^-\) lie in different pieces. Regluing them (without yet regluing the \(u\) spots) joins two balls along one disk, giving a ball. So the new pair is still complete. All this can be realized in a cube chart of the cut ball, putting \(v^+,u^-\) at \((1/3,1/2),(2/3,1/2)\) of a face, the other spots at \((1/3,1/4),(2/3,3/4)\), and the band between the first two spots; choose the reference point away from the cap on the large side. Charts transport the spot labels, their coorientations, and the spot-gluing parametrizations.

With that basepoint the old \(v\)-loop exits the small pocket once after crossing its old spot gluing; its new word is \(v'\). The old \(u\)-loop enters the small pocket through the new cap in the negative direction before making the positive crossing of the retained disk; its new word is \(v'^{-1}u'\). Inside the cut ball, alternative stems with the same endpoints are homotopic relative endpoints, so these are exact based word updates for the named dual bases. This description does not replace the embedded band with an arbitrary formal Nielsen move.

## Fixed B, changed A

Take a reference genus-two diagram \((\alpha_0,\beta_0)\) with seam \(s_0\) and B words \((a,b)\) in the marked A basis. One explicit reference uses two punctured flat tori with capped B-arc slopes \((1,1),(0,1)\) on the left and \((0,1),(1,1)\) on the right. The A meridians are \(x=1/2\) on each side, and the cap holes are small neighborhoods of the intersections at the origins. Glue matching arc endpoints across the seam with opposite boundary orientations, as in [R20](R20-embedded-seam-slide-control.md). The two complete systems give standard dual pairs, and \(s_0\) crosses each B curve twice.

For an integer \(k\ge2\), choose a marked sequence of selected A moves: first a band from \(a^+\) to \(b^-\), then \(k\) successive bands from the current \(b^+\) to the current \(a^-\), then relabel. The final system is the image of \(\alpha_0\) under a **chosen** orientation-preserving homeomorphism \(f\) of \(A\). To construct it, cut along the starting and final systems. Match oriented labeled spots between the two balls, choosing the maps on the mate spots so they commute with the prescribed paired-disk identifications. Extend the boundary maps across the four-holed sphere (cut along a matching arc system and extend on the disk) and then extend the sphere map across the balls. The resulting map descends to the handlebody and transports the dual-basis loops. Define the input B system to be the geometrically transported \(f(\beta_0)\); it stays fixed during all the A moves.

For \(k=2\) the fixed B words read in successive A bases as
\[
(ab,ababa)\to(b,b^2a)\to(b,ba)\to(b,a)\to(a,b).
\]
In general they start as \((ab,(ab)^k a)\). The first slide substitutes \(b\mapsto a^{-1}b\), giving \((b,b^ka)\); each later slide substitutes \(a\mapsto b^{-1}a\), decrementing the exponent by one. The last relabeling gives \((a,b)\). In the initial basis the cyclically reduced \((ab)^ka\) has \(2k\) transitions between the generator colors. By the [R22 fixed-system obstruction](R22-fixed-system-seam-search.md#a-real-obstruction-for-the-fixed-system-restriction), any eligible seam avoiding \(\alpha_0\) would have to meet that curve at least \(2k>2\). After the slides, \(f(s_0)\) is a genuine separating A disk boundary, disjoint from \(f(\alpha_0)\) and with the original two crossings per B curve.

Hence a **geometrically marked** instance that fails the fixed-A seam query has an explicit recovery path of \(k+1\) slides and a relabeling. The particular \(f\) transports the good seam and both disk-system markings; equality of group words alone would not give those geometric data. The [word replay](../experiments/check_changing_disk_words.mjs) was independently executed in V8 for \(2\le k\le200\). It verifies the substitutions and transition counts, not a triangulated realization of the full map \(f\), nor arbitrary same-word inputs.
