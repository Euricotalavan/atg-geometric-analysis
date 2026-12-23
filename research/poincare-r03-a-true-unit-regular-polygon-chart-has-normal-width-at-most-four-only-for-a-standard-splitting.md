# A true unit regular polygon chart has normal width at most four only for a standard splitting

Let \(A\cup_\Sigma B\) be an actual genus-\(g\ge4\) integral homology sphere Heegaard splitting. Equip the original marked level with the unit-side Euclidean regular \(4g\)-gon metric in any one actual geometric surface polygon basis. If its **same-metric** full short normal-generation cutoff is at most four times its ordinary systole, then the original splitting is standard. Conversely the genuine standard splitting has such a regular chart. Thus the existence of such a chart at this cutoff is equivalent to the actual standard splitting in these genera. No conclusion from an optimized cutoff among arbitrary NPC metrics is asserted.

## 1. Short chords have a uniformly cheaper-than-five old boundary replacement

Put \(n=4g,\ a=\pi/n\), and let \(R,r\) be circumradius and inradius of the actual unit polygon. Thus \(R=(2\sin a)^{-1}\) and \(r=R\cos a\). For any two polygon boundary points of Euclidean chord length \(d\) sufficiently close to or below four, let \(\theta\in[0,\pi]\) be the shorter polar angle difference. Their radii are at least \(r\), so the Euclidean cosine identity gives
\[
                         d\ge 2r\sin(\theta/2).
\]
Along each actual side, with local polar angle \(\phi\) about that side's normal, the arclength derivative is \(r\sec^2\phi\le R\sec a\) because \(|\phi|\le a\). Follow the actual polygon boundary arc having the shorter polar angle \(\theta\) (either in a tie). Its length \(s\) is therefore bounded by
\[
             s\le R\sec a\,\theta
                \le2R\sec a\,\arcsin\!\left(d\tan a\right)
                =d\,\sec^2 a\,
                   \frac{\arcsin(d\tan a)}{d\tan a},
\]
where the statement is immediate for \(d=0\) and we only use it when \(d\tan a<1\). This is the old physical polygon boundary, not a path through a different chart.

Here \(n\ge16\), so \(a<1/5\), \(\cos^2 a>24/25\), and \(\tan a<10/49\) by \(\sin a\le a,\ \cos a\ge1-a^2/2\). There is a genuine positive \(\varepsilon\) such that \((4+\varepsilon)\tan a\le41/50\). For \(0\le z\le41/50\), the elementary sine estimate gives
\[
             \sin(6z/5)\ge z\left(\tfrac65-\tfrac{36}{125}z^2\right)\ge z,
\]
since \( \tfrac{36}{125}(41/50)^2<1/5\); also \(6z/5<\pi/2\). Thus \(\arcsin z\le6z/5\) there. The single bound \(D_a=(6/5)\sec^2a<5/4\) works for every such actual boundary replacement. Shrink the positive \(\varepsilon\) further so that \(D_a(4+\varepsilon)<5\). These strict inequalities leave room for a genuine length approximation at vertices and side pairings.

## 2. Pass across the exact physical side gluings and use the actual word criterion

The [unit regular polygon calibration, §1](poincare-r03-an-actual-unit-regular-surface-polygon-has-systole-one-and-standard-normal-width-at-most-four.md) gives \(\sigma=1\) for this very chart. If the actual cutoff is at most four, choose a finite normally generating packet of actual classes of lengths less than \(4+\varepsilon/2\); by the definition of normal closure, a finite subset suffices even when choosing from the entire length sublevel. For each member choose a rectifiable representative of length less than \(4+\varepsilon\) which misses the cone vertex and meets the physical polygon edges transversely at finitely many points. As in that calibration proof, subdivide into genuine short simply connected flat or cone charts, replace by local geodesic pieces, detour any vertex visit on tiny link circles, and approximate in the finitely many flat sectors by polygonal arcs. The strict length slack permits this without changing the original free class.

Cut this loop at its actual edge crossings. Each resulting interval lifts to one genuine polygon copy, with its literal boundary endpoints. Its chord length is at most that interval's length. Replace the path in this convex disk by the boundary arc of §1 rel its endpoints, following the same physical edge copies. At each true crossing those endpoints still identify by the original side gluing. The replacements therefore glue to a representative of the same original free class whose image is in the actual polygon edge graph, of total graph length less than \(D_a(4+\varepsilon)<5\). In the unit-edge bouquet, cyclic free reduction of a closed path gives a word of integral length at most the length of the path (equivalently use distance along the axis of its cyclically reduced class in the universal tree). The resulting word has length at most four in this same genuine geometric basis. No rounding of a length in the surface metric was used.

Apply this to the entire actual normally generating packet. The [marked four-letter theorem](poincare-r03-actual-four-letter-normal-generation-in-one-geometric-basis-forces-the-standard-splitting.md) now identifies the original splitting as standard. Conversely the actual standard splitting has the four-letter cross-commutator packet in its geometric basis of true dual blocks by the polygon calibration, §2, so its genuine unit regular chart attains the stated cutoff. The comparison is for one fixed regular polygon metric on the original level, not for an arbitrary minimizer or a change of the actual original gluing.
