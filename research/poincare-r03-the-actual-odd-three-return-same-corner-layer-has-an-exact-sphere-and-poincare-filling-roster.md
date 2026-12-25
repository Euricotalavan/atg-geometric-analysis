# The actual odd three-return same-corner layer has an exact sphere and Poincaré filling roster

Supply the [actual odd three-return same-corner chart with its marked successor](poincare-r03-the-actual-odd-three-return-same-corner-branch-has-two-marked-antipodal-successor-offsets.md). Thus \(j=2m+1\), the genuine opposite smaller block is two, and the actual chronological successor is \(r'=\pm(m-a)\) with \(a=1\) or \(2\). Let \(q\) denote the short true inverse successor, \(0<q<j/2\). The actual nonwrapping cut is \(S=D^2(2,b)\) with \(b=j-2q\) odd and \(b\ge3\). Orient its genuine lens section \(f\) and genuine regular fibre \(h\) to have positive degree. Then every actual integral homology-sphere filling of \(S\) has infinite group except the following exact roster. The representative of each unoriented filling slope in this table is \(d f-vh\); the ordered mark is a real peripheral basis, not an abstract meridian choice.

| Actual successor row \(a\) | \((j,b)\) | \((d,v)\) | Actual filled manifold |
|---|---|---|---|
| 1 | \((5,3)\) | \((1,1)\), \((5,4)\) | \(S^3\), Poincaré |
| 1 | \((13,3)\) | \((1,2)\), \((5,11)\) | \(S^3\), Poincaré |
| 1 | \((11,5)\) | \((1,1)\) | \(S^3\) |
| 1 | \((19,5)\) | \((1,2)\) | \(S^3\) |
| 2 | \((11,3)\) | \((1,2)\), \((5,9)\) | \(S^3\), Poincaré |
| 2 | \((19,3)\) | \((1,3)\), \((5,16)\) | \(S^3\), Poincaré |
| 2 | \((7,5)\) | \((3,2)\) | Poincaré |
| 2 | \((21,5)\) | \((1,2)\) | \(S^3\) |
| 2 | \((29,5)\) | \((1,3)\) | \(S^3\) |
| 2 | \((13,7)\) | \((1,1)\) | \(S^3\) |

Poincaré is unoriented in the table. Every listed slope is finite on a supplied actual piece with those marks. No occurrence of a chart, identification of an unknown original with a listed fill, or isotopy of the old core is inferred.

## 1. The actual two-cone filling rule and the marked arithmetic

The true \(q<j/2\) lies in the [genuine nonwrapping size-two model](poincare-r03-a-nonwrapping-planar-track-block-gives-an-actual-two-cone-layer-and-a-regular-lens-dual.md). Its actual marked Seifert presentation uses \(x^b v_0^2=1\), with true regular fibre represented by \(x^b\) and actual section \(f=x^{-q}v_0\) up to orientation. Using \(\phi(x)=2,\ \phi(v_0)=-b\) in the genuine integral homology shows that the positive degrees are exactly \(\phi(h)=2b,\ \phi(f)=2q+b=j\). The cone order \(b=1\) is excluded by genuine nonprimitivity, since \(j-2q=1\) would make \(r'\equiv\pm2\bmod j\). In particular \(\gcd(j,2b)=1\). Since \(2r'\equiv\mp(2a+1)\pmod j\) and \(r' b=r'(j-2q)\equiv\pm2\pmod j\), the exact congruence is
\[
                           (2a+1)b\equiv\pm4\pmod j .
\]
Conversely, for the numerical filter \(3\le b<j\) odd and \(\gcd(j,2b)=1\), this congruence is equivalent to \((m-a)(j-b)/2\equiv\pm1\bmod j\), because \(2\) is a unit modulo odd \(j\). Hence it recovers the short true inverse for those given marks, rather than merely imposing one divisor test and forgetting it.

A degree-one slope in the genuine \((f,h)\) basis requires absolute degree one. A fibre slope has degree \(2b>1\). If the fibre distance is \(d>0\), the only possible orientation up to negation is \(d f-vh\) with \(v>0\), since both degrees are positive and neither generator has degree one. Thus \(|dj-2bv|=1\). When \(d=1\) the actual cap adds a regular fibre; the filled manifold has a genuine genus-one splitting from the two old cone solid tori. Its homology order one makes the actual meridian determinant one, hence that filled manifold is the standard sphere.

For \(d\ge2\), the actual filling adds a cone of order \(d\). The filled group surjects onto the true triangle orbifold group of orders \(2,b,d\); the classical [spherical triangle criterion, Scott §2](https://www.maths.gla.ac.uk/~mpowell/Scott%20-%20Geometries_of_three-manifolds.pdf#page=24) is necessary for it to be finite. The degree equation implies \(\gcd(d,2b)=1\), so the sole possibilities are \((b,d)=(3,5)\) or \((5,3)\). Conversely those genuinely spherical degree-one caps have the standard normalized order-\((2,3,5)\) Seifert invariants, up to orientation, as in the [actual marked two-cone roster](poincare-r03-the-actual-even-two-return-three-track-layer-has-one-possible-finite-homology-sphere-fill-and-no-sphere-fill.md#1-actual-degrees-fibre-distance-and-the-finite-cases). Concretely their signed Euler coefficient can be normalized to \(-1/30\), giving residues \((1,2,4)\) and base integer \(2\). Thus they are the genuine Poincaré model. They have finite but nontrivial group (quotient the actual triangle group; an infinite cyclic fibre kernel would be finite index and central, contradicting trivial abelianization by transfer). The conclusion does not invoke recognition of a simply connected arbitrary closed manifold.

## 2. Exhaust every arithmetic degree-one row

Put \(A=2a+1\in\{3,5\}\). In the sphere case \(j=2bv\pm1\). The true congruence writes \(Ab=N j\pm4\), with \(N\ge1\), since \(Ab\ge9\). As \(j\ge2b-1\) and \(b\ge3\),
\[
    N\le(Ab+4)/(2b-1)<3\quad(A=3),\qquad
    N<4\quad(A=5).
\]
Substituting the displayed expression for \(j\) shows \(b\mid N\pm4\); these right-hand sides are nonzero because \(N\le3\). It follows that \(b\le7\). The spherical Poincaré case already required \(b=3\) or \(5\). It therefore suffices to list the odd divisors \(j>b\) of the two numbers \(Ab-4,Ab+4\), for \(b=3,5,7\):
\[
\begin{array}{c|ccc}
 &b=3&b=5&b=7\\\hline
 A=3 &5,13&11,19&17,25\\
 A=5 &11,19&7,21,29&13,31,39 .
\end{array}
\]
For each entry the actual section relation is just \(|dj-2bv|=1\). For \(d=1\) it retains both entries at \(A=3,b=3,5\), neither at \(A=3,b=7\), both at \(A=5,b=3\), \(21,29\) at \(A=5,b=5\), and only \(13\) at \(A=5,b=7\). For \(d=5,b=3\) it retains all four entries, and for \(d=3,b=5\) it retains only \(j=7\) at \(A=5\). Solving for \(v>0\) yields exactly the listed marked slopes, all primitive by the degree-one equation. The actual reciprocal successor is a unit and nonprimitive on these numerical rows. Outside this list no degree-one finite filling on the supplied marked \(S\) is possible.