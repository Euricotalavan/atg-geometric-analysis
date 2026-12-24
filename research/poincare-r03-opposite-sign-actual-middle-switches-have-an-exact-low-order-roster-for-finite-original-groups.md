# Opposite-sign actual middle switches have an exact low-order roster for finite original groups

Consider an actual genus-two splitting of original Hempel distance three for an integral homology sphere. Fix an actual marked middle handlebody for which both marked auxiliaries are sums of two nontrivial lens spaces. At a state with actual moves of both colors, suppose their two signed coefficients, read in one oriented middle pair, are opposite. This refers to the two supplied moves; when a scalar order is two a sign need not be determined by its residue alone.

Let \(a\le b\) be the two scalar orders after sorting and \(m\le n\) the two restoring orders after sorting, both pairs from the actual four-power presentation. If the original group is finite, this is the exact list left by its marked quotient:
 
| Necessary arithmetic row | Exact marked quotient \(Q\) |
|---|---|
| \(a=2,\ \gcd(m,n)=1,\ b\) odd | \(1\) |
| \(a=2,\ \{b,\gcd(m,n)\}=\{3,5\}\) | \(A_5\) |
| \(a=3,\ m=2,\ \gcd(b,n)=1\) | \(1\) |
| \(a=3,\ m=2,\ \gcd(b,n)=5\) | \(A_5\) |
| \(4\le a\le b,\ m=n=2,\ a,b\) odd | \(1\) |
| \((a,b;m,n)=(4,5;2,3)\) | \(1\) |
| \(a=5,\ b\ge5,\ (m,n)=(2,3)\) | \(A_5\) if \(5\mid b\), and \(1\) otherwise |

Here “exact” means the quotient of the actual original group is the stated group on every listed arithmetic row. Any chart as above outside the list has infinite original group. The \(A_5\) rows exclude simple connectivity, but the trivial-quotient rows do not recognize the original group or manifold. No row is asserted to have an actual realization.

## 1. The two smallest scalar orders

The [actual signed transitions](poincare-r03-actual-genus-two-middle-switches-have-an-intrinsic-residue-and-an-exact-signed-transition.md) and the [actual four-power quotient](poincare-r03-the-actual-middle-handlebody-gives-a-four-power-quotient-of-the-original-distance-three-group.md) identify \(Q\), for the two opposite signs, with
\[
 G(a,b\mid m,n)=\langle x,y\mid x^a,y^b,(xy)^m,(x^{-1}y)^n\rangle .
\]
Inverting \(y\) if necessary interchanges the two sign conventions, using conjugacy of \(xy^{-1}\) with \((x^{-1}y)^{-1}\). Swapping scalar orders or swapping restoring orders is an algebraic presentation symmetry, not a change of the actual chart; the former uses the generator exchange and cyclic rotation, and the latter inverts \(x\). The quotient is perfect and, if the original group is finite, its order divides \(120\) by the [pre-geometrization finite original group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md).

For \(a=2\) the two mixed words are identical, so \(Q=T(2,b,\gcd(m,n))\). When \(\gcd(m,n)=1\), this is cyclic of order \(\gcd(2,b)\); perfection requires \(b\) odd. Otherwise the finite perfect triangle case has exactly the unordered orders \(2,3,5\), as in the [coincident-root calculation](poincare-r03-coincident-actual-middle-powers-give-a-sharp-triangle-quotient-of-the-original-group.md). This gives the first two rows.

If \(a\ge3\) and \(m\ge3\), the no-opposite-sign argument in [the all-orders-at-least-three case](poincare-r03-finite-original-groups-force-even-interior-color-runs-in-the-actual-two-lens-middle-graph.md), §1, already excludes finite original group. If \(a=3,m=2\), put \(z=xy\), so \(z^2=1\) and \(y=x^{-1}z\). Since \(x^3=1\), the other mixed word is \(x^{-2}z=xz\), which is conjugate by \(z\) to the inverse of \(x^{-1}z\). Thus precisely \(Q=T(2,3,\gcd(b,n))\). Again the only finite perfect possibilities are the trivial group at \(\gcd(b,n)=1\) and \(A_5\) at \(\gcd(b,n)=5\).

## 2. All finite presentation rows with larger scalar orders

For \(4\le a\le b\), \(m=2\), use the complete [Edjvet–Thomas classification, Theorem 1.3, printed p. 176](https://doi.org/10.1016/0022-4049(95)00164-6). The row \(m=n=2\) forces \(a,b\) odd: the two mixed relation vectors vanish mod two. Conversely put \(z=xy\); then \(z^2=(x^{-2}z)^2=1\), so \(z\) inverts \(x^2\) and, as \(a\) is odd, inverts \(x\). This makes \(y=x^{-1}z\) of order dividing two. Its odd order bound \(b\) kills \(y\), and then \(x^2=x^a=1\) kills \(x\).

In all rows the four vectors mod two are \((a,0),(0,b),(m,m),(n,n)\), independently of the mixed signs. Hence the entire family \((4,4;2,n)\), the rows \((4,6;2,3)\) and \((4,8;2,3)\), and the row \((4,5;2,4)\) have a nonzero mod-two abelianization and cannot occur. In the remaining rows \((4,7;2,3)\), \((4,9;2,3)\), \((6,7;2,3)\), and \((7,7;2,3)\), Edjvet–Thomas Proposition 2.1, printed pp. 177–178, identifies the groups respectively as \(\mathrm{PSL}_2(7),\mathrm{PSL}_2(17),\mathrm{PSL}_2(13),\mathrm{PSL}_2(13)\), all of order greater than \(120\). Their Theorem 2.2 gives order \(10752\) for \((7,8;2,3)\). None is a quotient of a finite original group here.

The two remaining exclusions \((4,5;2,5)\), \((5,5;2,4)\) also admit the following direct check; permutations compose rightmost first, and capital letters denote inverse generators:
 
| Row | \(x\) | \(y\) | \(xy\) | \(x^{-1}y\) | Two words and their images |
|---|---|---|---|---|---|
| \((4,5;2,5)\) | \((1234)(56)\) | \((24563)\) | \((12)(46)\) | \((14623)\) | \(xxyyXy=(165)\), \(xyyxxYY=(234)\) |
| \((5,5;2,4)\) | \((12345)\) | \((25643)\) | \((12)(56)\) | \((1563)(24)\) | \(xxyyXy=(246)\), \(xYxxYY=(153)\) |
 
Each permutation assignment satisfies precisely the needed order relations, and each image contains two disjoint nontrivial three-cycles, hence a subgroup of order nine. This contradicts the fact that any such image of the finite original group has order dividing \(120\).

The only unprocessed rows in Theorem 1.3 are then \((4,5;2,3)\), which is trivial by its Proposition 2.1, and \((5,b;2,3)\). Proposition 2.3 interchanges \(b\) and \(3\) in \(G(5,b\mid 2,3)\), and swapping the two scalar exponents makes this \(G(3,5\mid 2,b)\). Section 1 gives exactly \(T(2,3,\gcd(5,b))\). This finishes the list using only the quotient of the genuine original group.