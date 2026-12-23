# The actual nonstandard regular polygon width has a lower bound approaching six

Take any actual nonstandard genus-\(g\ge4\) integral homology sphere Heegaard splitting, and give its very level the unit regular \(4g\)-gon metric of any **one actual** geometric polygon basis. With \(a=\pi/(4g)\), define
\[
              L_g=\frac{\sin(3\sin(2a))}{\tan a}.
\]
The actual whole common-kernel cutoff in this **fixed** metric is at least \(L_g\) ordinary systoles, and
\[
                       L_g\ge 6-\frac{21\pi^2}{8g^2}.
\]
In particular this lower bound approaches six, whereas the genuine standard splitting has a normal generating packet of length at most four in its own adapted regular chart. No arbitrary optimized metric is controlled.

## 1. The true chart rounds every shorter nullhomologous class to four letters

The ordinary systole of the given unit chart is one by [the actual regular-polygon calibration](poincare-r03-an-actual-unit-regular-surface-polygon-has-systole-one-and-standard-normal-width-at-most-four.md). Use the actual polar rounding estimate of [the earlier fixed-chart converse, §1](poincare-r03-a-true-unit-regular-polygon-chart-has-normal-width-at-most-four-only-for-a-standard-splitting.md), retaining the real endpoints of each chord in its true polygon copy. For \(0\le d<\cot a\), a chord of length \(d\) has an actual boundary detour of length at most
\[
                         F(d)=\frac{\arcsin(d\tan a)}{\sin a\cos a}.
\]
Indeed the smaller polar angle is at most \(2\arcsin(d/(2r))\) for actual inradius \(r=1/(2\tan a)\), and the boundary arclength derivative is bounded above by \(1/(2\sin a\cos a)\). The increasing ratio \(F(d)/d\) for \(d>0\) follows by averaging the increasing derivative of \(\arcsin\) on \([0,d\tan a]\).

For \(g\ge4\) one has \(0<3\sin(2a)\le3\sin(\pi/8)<\pi/2\) (also \(3\sin(\pi/8)<3\pi/8\)). Thus \(L_g<\cot a\) and \(F(L_g)=6\) exactly. Suppose an actual free class, zero in the integral level homology, has length strictly below \(L_g\). Perturb a representative with the same strict slack to avoid the unique cone and cross side interiors transversely with finitely many actual crossings, as in the calibration. A loop missing the sides is trivial. Otherwise develop its actual successive polygon portions as chords with lengths \(d_i\) and sum \(D\) at most the original perturbed loop length. If \(D=0\), each portion is homotopic rel endpoints to a constant in its actual polygon copy. If \(D>0\), replacing the portions by these boundary paths changes none of the exact endpoint identifications, and
\[
              \sum_i F(d_i)\le D\,\frac{F(D)}D=F(D)<6
\]
by the increasing ratio. Thus one obtains a genuine loop in the unit-edge bouquet of length less than six in the same actual surface free class. Cyclic free reduction in that actual graph gives an integral word length less than six. All its exponent sums vanish by the assumed integral level nullhomology and the genuine polygon basis, so this length is even and hence at most four.

## 2. Apply actual normal generation and quantify the gap

If the entire actual common kernel had cutoff strictly below \(L_g\) in this chart, there would be one true finite normally generating packet with lengths strictly below \(L_g\). All members are nullhomologous on the same level by the integral homology sphere Mayer–Vietoris isomorphism. Section 1 would then give four-letter representatives in that very marked geometric basis. By [the actual four-letter recognition theorem](poincare-r03-actual-four-letter-normal-generation-in-one-geometric-basis-forces-the-standard-splitting.md), the original splitting is standard, contrary to hypothesis. This proves the same-metric inequality even if the cutoff were defined by an infimum. The standard upper bound uses the genuine adapted basis, not every geometry put on a standard level.

Finally \(\sin x\ge x-x^3/6\) at \(x=3\sin(2a)=6\sin a\cos a\), so
\[
 L_g\ge6\cos^2a-36\sin^2a\cos^4a
      \ge6-42\sin^2a
      \ge6-42a^2
      =6-\frac{21\pi^2}{8g^2}.
\]
The state of the original closed group does not force a chosen chart or an upper bound on its cutoff. There is likewise no conclusion here about an unrelated optimizing metric.
