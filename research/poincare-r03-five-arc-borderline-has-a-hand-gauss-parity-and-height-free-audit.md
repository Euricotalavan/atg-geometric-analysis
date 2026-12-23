# A hand Gauss-parity audit of the five-arc borderline

This is an independent finite-topology check of the only genus-two residual in [the five-arc proper-carrier theorem](poincare-r03-five-arc-null-height-contact-budget-forces-an-original-proper-carrier-in-every-genus.md), §§1–2. It replaces the ribbon enumeration in that residual by a parity argument and one actual boundary permutation. We use the same five consecutive old arcs, each nonadjacent pair meeting once, with ten ordinary crossing visits. The curve is null-homologous over the integers, and the assumed borderline would have a ribbon of genus two with exactly three genuine boundary components.

At any one crossing, split the oriented curve into its two closed lobes. The incoming/outgoing half-edges of each lobe occupy adjacent sectors there, and the two pairs can be rounded in disjoint local wedges. The two resulting loops represent classes summing to the old zero class, so their signed intersection vanishes. Their other mixed intersections are precisely the crossings whose two temporal visits interleave the two visits of the chosen crossing; thus the number of interleaving chords is even at each crossing. The loops can still have self-intersections of their own, which do not contribute to this mixed intersection calculation.

Use the same arc and crossing labels as in the cited theorem. If every arc records its two contacts in the order \(i,i+3\bmod5\), the visit word is \(0,3,1,4,2\) repeated twice. All four chords other than a given one interleave it. Swapping the two consecutive visits on one arc changes interleaving only for those two labels; relative cyclic orders on every other two-label subword are unchanged. A label \(j\) occurs on arcs \(j,j+2\). Its evenness therefore requires that the switches on these two arcs agree. Addition by two is a cycle on the five arc labels. It follows that either no arc order switches or every arc order switches.

In the no-switch case, enumerate crossings in first-half order, and write \(\epsilon_j\) for the oriented intersection of the first and the second branch tangents of the \(j\)-th crossing, in that order. For its lobe running from first to second visit, the first visits of all later crossings and the second visits of all earlier crossings are on this same lobe. Its mixed intersection with the other lobe is therefore
\[
                      \sum_{k>j}\epsilon_k-\sum_{k<j}\epsilon_k=0.
\]
Subtracting two successive equations makes the five signs alternate. The two possibilities are global mirrors. In the literal dart convention of the cited theorem, one choice has rotation mask \(7\) (the positive signs have crossing labels \(0,1,2\); the other mask is \(24\)). Its true boundary-successor circuits are
\[
 (0,13),\ (1,8),\ (2,14,6,18,10),\ (3,11,19,7,15),\
 (4,17),\ (5,12),\ (9,16).
\]
These are read by traversing a real edge to its reversed dart at the next visit, then taking that vertex's next counterclockwise dart. The opposite overall choice reverses the ribbon orientation and preserves the number of boundary components. Thus this case has seven genuine boundary circuits and is planar by Euler characteristic, not the genus-two borderline.

When every arc order switches, the word is \(3,0,4,1,0,2,1,3,2,4\). The five odd-indexed starts and endpoints three visits later are therefore the same five actual closed subarcs used in the cited length obstruction, independently of the local rotations. The conclusion of the original theorem follows exactly as there. In particular its borderline visit-order step does not depend on exhaustive code or any assumption about the realizability of the mirror rotation patterns as shortest geodesics.
