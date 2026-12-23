# The actual primitive hyperbolic cuff cannot have twenty surface framing

In the supplied genus-two distance-at-least-three simply connected primitive hyperbolic cuff branch, the actual Klein winding \(q=|r|\) cannot be five. With the earlier exclusions, \(q\ge6\). The argument uses the genuine \(+20\) surface-framed filling and its actual lens topology in the determinant-one case. It does not recognize the original manifold or identify any knot from its Alexander polynomial.

## 1. The actual order-twenty linking, Casson and coherent exponent lists

Suppose \(q=5\). Set \(p=|s|\) and \(A=\Delta_b''(1)/2\) for the symmetric Alexander normalization \(\Delta_b(1)=1\). By the [actual mixed-rim primitive argument](poincare-r03-the-actual-mixed-klein-ribbon-rim-is-primitive-in-the-original-twisted-bank.md), the actual fibre genus \(G\) satisfies \(G\ge q+2=7\). The [actual coherent instanton chain](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md) gives
\[
 \Delta_b(t)=(-1)^k+\sum_{j=1}^{k}(-1)^{k-j}(t^{n_j}+t^{-n_j}),
 \quad 1\le n_1<\cdots<n_k=G,\quad
 p\le2k+1,\quad k^2\le (5q^2-6q+4)/3 .
\]
In particular \(k\le5\) and \(p\le11\). The [actual linking pairing](poincare-r03-the-actual-primitive-klein-cap-forces-a-square-linking-residue-modulo-four-r.md) makes \(2r+s\) a signed unit square mod \(20\). These squares are \(1,9,11,19\); since \(2r=10\bmod20\) and \(s=\pm p\), only \(p=1,9,11\) survive.

By the [marked Casson formula](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md), \(A=57/4+\epsilon[p/4-10s(p,5)]\), where \(s(p,5)\) here denotes the Dedekind sum and \(\epsilon=\pm1\) is the actual orientation sign. Periodicity, oddness and \(s(1,5)=1/5\) give the three unsigned bracket values \(-7/4,17/4,3/4\), respectively. Integrality forces \(A=16,10,15\), respectively. In every genuine exponent list \(A\ge2G-1\), by pairing the largest two squares and then the rest (if \(k=1\), \(A=G^2\)). Thus \(p=9\) is impossible. If \(p=11\), \(k=5\), and
\[
 A=(G^2-n_4^2)+(n_3^2-n_2^2)+n_1^2\ge (2G-1)+5+1\ge19;
\]
this excludes \(p=11\) as well. Therefore \(p=1,A=16\).

For \(k=1\), \(A=G^2\ge49\); for \(k=2\), the same-parity positive factors \(G-n_1,G+n_1\) have product \(16\), so \(G\ge7\) and \(n_1>0\) are impossible. For \(k=5\) the preceding \(A\ge19\) again applies. For \(k=3,4\) the top gap must be one: if \(n_{k-1}\le G-2\), the top square difference alone is at least \(4G-4>16\). With the top gap one, for \(k=3\) the equation is \(n_1^2=17-2G\), forcing \(G=8,n_1=1\) for \(G\ge7\). For \(k=4\) it is \(n_2^2-n_1^2=17-2G\); the left side is at least three, so \(G=7\) and \((n_1,n_2)=(1,2)\). The two remaining possible lists are exactly \((1,7,8)\) and \((1,2,6,7)\).

## 2. Both remaining lists violate the actual cap's torsion

The actual determinant-one prism cap is \(L(4q,2q-1)\) up to orientation by the [real marked star calculation](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md), §1. Thus the actual \(+20\) surgery on \(b\) is \(L(20,9)\) up to orientation. For \(d=5\) or \(10\) take \(\zeta=\exp(2\pi i/d)\) and the character taking the original knot meridian, a generator of the filled cyclic homology, to \(\zeta\). The Turaev–Sakai surgery formula for a knot in an arbitrary integral homology sphere and the Reidemeister–Franz lens formula [Kadokami, Theorems 2.3 and 2.4, printed p. 827/physical PDF p. 6](https://ir.library.osaka-u.ac.jp/repo/ouka/all/11351/1794ojm.pdf#page=6) apply to this divisor character. The absolute torsion from the integral surgery is \(|\Delta_b(\zeta)|/|\zeta-1|^2\). In the standard lens marking, the chosen character sends its meridian to \(\zeta^i\) for some \(i\) prime to \(20\), since both marked elements are genuine generators of the same homology. The other denominator exponent is \(\pm9^{-1}i=\pm9i\bmod20\), the sign allowing the mirror convention. Since \(9\equiv-1\bmod d\) for these two choices of \(d\), the absolute lens torsion is \(1/|\zeta^i-1|^2\). Trivial torsion units have absolute value one. Hence
\[
          |\Delta_b(\zeta)|=|\zeta-1|^2/|\zeta^i-1|^2\le1 ,
\]
the last step using the shortest nonzero chord from \(1\) in the regular \(d\)-gon.

For \((1,2,6,7)\) take \(d=5\) and \(x=2\cos(2\pi/5)>0\), \(y=2\cos(4\pi/5)=-1-x\). The polynomial value is \(1-2x+2y=-1-4x\), of absolute value greater than one. For \((1,7,8)\) take \(d=10\) and \(a=2\cos(\pi/5)=(1+\sqrt5)/2\). The contributions of exponent pairs \(1,7,8\) are \(a,1-a,a-1\); with their respective signs \(+,-,+\) and constant \(-1\), the value is \(3a-3>1\). Both contradict the same actual marked torsion bound. Thus \(q=5\) is impossible; the [earlier \(q\le4\) exclusion](poincare-r03-the-actual-primitive-hyperbolic-cuff-cannot-have-sixteen-surface-framing.md) gives \(q\ge6\) within the stated branch.
