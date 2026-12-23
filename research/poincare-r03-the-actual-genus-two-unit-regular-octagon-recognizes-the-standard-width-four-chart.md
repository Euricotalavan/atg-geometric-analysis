# The actual genus-two unit regular octagon recognizes the standard width-four chart

Let an actual genus-two integral homology sphere Heegaard level carry the Euclidean unit-side regular octagon metric in one genuine geometric polygon basis. If the full **same-metric** normal-generation cutoff at this chart is at most four times its ordinary systole, the original splitting is standard. Conversely the genuine standard splitting admits this chart and cutoff. Together with the [actual genus-three dodecagon](poincare-r03-the-actual-genus-three-regular-dodecagon-also-recognizes-the-standard-width-four-chart.md) and the [actual higher-genus fixed-chart theorem](poincare-r03-a-true-unit-regular-polygon-chart-has-normal-width-at-most-four-only-for-a-standard-splitting.md), this completes that particular fixed metric test in every genus at least two. It does not turn an arbitrary optimizing metric into a regular polygon chart.

## 1. Short and adjacent chord estimates in the actual octagon

Write \(a=\pi/8\), and let \(r,R\) be the real inradius and circumradius, so \(r=R\cos a\) and \(R=(2\sin a)^{-1}\). For two points on the actual polygon boundary with chord length \(d\), the smaller polar-angle difference \(\theta\) satisfies \(d\ge2r\sin(\theta/2)\). Indeed both radii are at least \(r\), and expanding the square chord gives the squared radial difference plus \(4r_1r_2\sin^2(\theta/2)\). The actual boundary arclength derivative along each side, with polar angle \(\phi\) measured from that side's normal, is \(r\sec^2\phi\le R\sec a\). Thus when \(d\tan a<1\) the actual short polar-angle boundary route has length at most
\[
          2R\sec a\,\arcsin(d\tan a)
            =d\,\sec^2a\,\frac{\arcsin(d\tan a)}{d\tan a}.
\]
It is always possible instead to replace a chord by a boundary arc of arclength at most four, half the old octagon perimeter.

For \(d\le 11/5\), use \(\tan a=\sqrt2-1\), so \(z=d\tan a<23/25\). Put \(k=32/25\). On this range \(\arcsin z\le kz\). To check it with rational inequalities, \(kz<6/5\) and the alternating sine polynomial through order seven gives
\[
    \frac{\sin(kz)}{z}\ \ge\ k-\frac{k^3}{6}z^2+\frac{k^5}{130}z^4\ >1 \qquad (z>0).
\]
Here \(1/120-(6/5)^2/5040>1/130\). The polynomial on the right is decreasing in \(z^2\) on \([0,(23/25)^2]\), and substitution of the rational upper endpoint gives a value \(>1003/1000\). Also \(kz<\pi/2\), so the arcsine comparison follows. Consequently all these chords have a real boundary replacement with stretch at most \(D=(32/25)\sec^2a<3/2\), since \(\cos^2a=(2+\sqrt2)/4>64/75\).

For adjacent actual sides the two legs through their shared corner have total length at most \(d/\cos a\) by [the unit-polygon calibration, §1](poincare-r03-an-actual-unit-regular-surface-polygon-has-systole-one-and-standard-normal-width-at-most-four.md). For nonadjacent sides let \(k_0\) be the number of old unit sides in the shorter boundary gap between the two nearest side endpoints, as measured by their cyclic positions. The same orthogonal-projection proof gives separation at least the chord across those \(k_0\) sides. In particular every nonadjacent pair has separation at least \(1\), and if \(k_0\ge2\) the separation is at least \(2\cos a>9/5\). If \(k_0=1\), projection in the direction of the single intervening side gives the sharper estimate
\[
                d\ge 1+(s+u)/\sqrt2 .
\]
Indeed the entering and leaving oriented sides each make a \(45^\circ\) angle with that projected direction, and \(s,u\) are the two actual partial legs from the chord endpoints to the corners at the gap. Therefore the boundary arc using these legs and the intervening side has length at most \(1+\sqrt2(d-1)\).

## 2. The long chord alternative still gives a word shorter than six

Choose a sufficiently small \(\varepsilon>0\) such that
\[
 D(4+\varepsilon)<6,\qquad
 9/5+\varepsilon<2\cos a,\qquad
 1+\sqrt2(7/10+\varepsilon)<2,\qquad
 1+\sqrt2(4/5+\varepsilon)<107/50 .
\]
All these inequalities are strict at \(\varepsilon=0\) and hence hold simultaneously. An actual nullhomologous free class of length \(<4+\varepsilon\) admits a representative of length \(<4+\varepsilon\) avoiding the true cone vertex and crossing actual side interiors finitely and transversely, by the genuine chart approximation in [the unit-polygon calibration, §1](poincare-r03-an-actual-unit-regular-surface-polygon-has-systole-one-and-standard-normal-width-at-most-four.md). Choose such a representative with the least number of actual crossings. A same-side portion can be replaced by its side interval and pushed into its true opposite bank with arbitrarily small added length and two fewer crossings; hence no such portion remains. A no-crossing loop is null. The remaining portions lift to genuine polygon arcs with their specified true boundary endpoints. Replace them by the following boundary arcs rel those endpoints, so their gluing and original free class stay unchanged.

If all chord lengths are \(\le 11/5\), the bound \(D(4+\varepsilon)<6\) proves that the resulting actual unit-edge graph loop has length \(<6\). Otherwise there is exactly one long chord, of length \(d>11/5\), and all remaining chord lengths have sum \(<4+\varepsilon-d<9/5+\varepsilon\). If all their side pairs are adjacent, replace them by their adjacent legs. The long chord has a boundary replacement of length at most four, and the remaining legs together have length \(<(9/5+\varepsilon)/\cos a<2\), as required. This case also covers a single genuine portion with no remainder.

If some remaining chord is nonadjacent, there is exactly one such chord among the remaining ones, since each nonadjacent chord costs at least one and their total is less than two. It has a single intervening side, by the separation estimate and \(9/5+\varepsilon<2\cos a\). Write \(d_m\) for its chord length. The detour for this chord and the other, adjacent, remaining chords is at most
\[
      1+\sqrt2(d_m-1)
                  +{\,4+\varepsilon-d-d_m\,\over\cos a}
          \ \le\ 1+\sqrt2(3+\varepsilon-d) ,
\]
using \(1/\cos a<\sqrt2\). For \(d\ge23/10\) this is strictly less than two, and the long chord again costs at most four. For \(11/5<d<23/10\), use the polar estimate for the long chord: \(d\tan a<24/25<\sin(4/3)\), the last inequality following already from the alternating sine polynomial through order seven. Its boundary cost is therefore \(<(8/3)\sqrt2<19/5\). The remaining cost is \(<107/50\), and \(19/5+107/50<6\). Thus in every case the genuine graph loop has length strictly less than six.

Cyclic free reduction in the actual unit-edge bouquet gives an integer word length at most the length of that graph path, as seen by lifting to its universal tree. Its total exponent vector is zero because the original surface abelianization has the actual polygon generators as integral basis and the original class is nullhomologous. The reduced word length is therefore even. Being strictly under six, it is at most four.

The ordinary systole of this very octagon metric is one by the calibration. Under the stated cutoff choose a finite genuine normal generating packet with free-class lengths \(<4+\varepsilon\). All its actual common-kernel classes are nullhomologous by the two-bank homology isomorphism. The just-proved word conversion retains each original class and gives that packet four-letter words in the same actual basis. The [genus-two four-letter theorem](poincare-r03-the-actual-genus-two-four-letter-packet-always-gives-a-one-hit-destabilization.md) gives the genuine original one-hit reduction and standard splitting. The converse uses the explicit standard geometric cross-commutator packet in the calibration. No other metric or original gluing is inferred to have this chart.