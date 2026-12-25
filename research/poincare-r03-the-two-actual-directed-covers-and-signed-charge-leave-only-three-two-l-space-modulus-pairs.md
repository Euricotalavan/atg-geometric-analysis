# The two actual directed covers and signed charge leave only three two-L-space modulus pairs

Keep the same supplied actual injected nonunit opposite-lid comparison, with foot order \(p\), opposite charge \(N>1\), actual original integral homology sphere \(Y\), and actual opposite \(X_H\). If both actual sides are L-spaces over \(\mathbb F_2\), retain the actual positive restoring orientation. Then the actual marked lower-lens sign is \(\delta=+1\), and
\[
                  \{p,N\}\in\{\{9,11\},\{5,17\},\{3,23\}\}.
\]
The smaller directed modulus has step pair equivalent to \(\{2,-1\}\). At the larger modulus the step pair is equivalent to \(\{3,-1\},\{3,-1\},\{4,-1\}\), respectively. Equivalence here is only simultaneous multiplication by a cyclic unit and exchange of the two true edge types, which preserves every directed packing. The actual minimum genus is respectively \(50,43,35\). This is a necessary restriction, not existence, an assertion that finite groups force the two Floer hypotheses, or a recognition of either closed side.

## 1. The signed endpoint forces unequal directed girths

The [minimal odd endpoint](poincare-r03-two-l-space-sides-of-an-actual-injected-opposite-lid-force-the-minimal-odd-slope-and-a-homology-sphere-cover.md) gives \(2g(\rho)=pN+1\), odd coprime \(p,N\), and genuine unit H steps with unit sum. The actual R graph has steps equivalent to \(q,-1\). The actual normalized H graph uses \(1-s,s\). Their signed congruences, in the same genuine positive comparison, are
\[
  N(q-1)^2=\delta q\pmod p,
  \qquad s(1-s)=-\delta p\pmod N
\]
by the [actual lower-lens linking mark](poincare-r03-the-actual-general-opposite-lid-charge-has-a-signed-quadratic-linking-register.md) and the [actual reciprocal H identity, §2](poincare-r03-the-actual-two-l-space-opposite-lid-endpoint-forces-a-reciprocal-cap-step-identity.md#2-the-actual-positive-sign-and-the-small-first-block). Write \(x=\min(p,N)\), \(y=\max(p,N)\). The [two-cover packing theorem](poincare-r03-the-two-actual-directed-covers-force-the-smaller-modulus-to-have-a-triangle-at-a-two-l-space-endpoint.md) gives a triangle at \(x\) and at most \((x+1)/2\) disjoint cycles there. If the R graph is triangular it has \(q=2\) or \(2^{-1}\); if the H graph is triangular it has \(s=2\) or \(-1\). Both actual possibilities give the same relation \(y=2\delta\bmod x\) for the smaller graph. If both graphs were triangular, the larger one would in addition give \(x=2\delta\bmod y\). For \(\delta=+1\) the latter is impossible since \(2<x<y\). For \(\delta=-1\) it forces \(x=y-2\), and the first would then imply \(x\mid4\), impossible at odd \(x\ge3\). Thus the larger graph is not triangular.

The actual disk packing bound from the true covered page is \(y C_x+x C_y\ge xy\). If the larger graph had no walk of length at most five, \(C_y\le y/3\), so the left side is at most \(xy(5/6)+y/2\). For \(x>3\) that is too small. At \(x=3\), equality would require \(3\mid y\) for \(C_y=y/3\), impossible by coprimality. Thus the larger girth is four or five; if it is five, then \(C_y\le2y/5\), and the same inequality with \(C_x\le(x+1)/2\) gives \(x\le5\).

Choose a shortest directed walk of length four or five at modulus \(y\). It can be chosen to use both types. Pure walks are impossible unless \(y=5\) because the steps are units. At \(y=5\) in the nontriangle case the two steps must be equal: scale one to \(1\); the other cannot be \(-1\) by the unit sum, and choices \(2,3\) make a triangle. For equal steps the mixed \(1+4\) walk works. In a length-four mixed walk the diagonal counts \(2+2\) are impossible since the step sum is a unit at odd \(y\). Up to order, the mixed counts \(a,b\) are therefore \(1,3\) in girth four and \(1,4\) or \(2,3\) in girth five. Put \(C=(a-b)^2\), \(D=ab\). If \(y=p\), the actual R walk gives \(a q=b\bmod p\). Multiplying the physical linking identity by \(a^2\) yields \(Cx=\delta D\bmod y\). If \(y=N\), its actual H walk gives \(a(1-s)+bs=0\bmod N\), hence \((a-b)^2s(1-s)=-ab\bmod N\), giving the same marked congruence. Thus the available pairs \((C,D)\) are \((4,3),(9,4),(1,6)\). The actual steps for the first two reduce to \(\{3,-1\}\) or \(\{4,-1\}\) by scaling using the unital step appearing once. No arbitrary sign choice in these two congruences is independent of the actual \(\delta\).

## 2. Exact arithmetic and the two extra packing exclusions

Write \(y=kx+2\delta\) with \(k\) positive odd. The signed congruence \(Cx=\delta D\bmod y\) implies
\[
                           y\mid 2C+kD.
\]
Also \(Cx-\delta D\ne0\) since \(x\ge3\) is odd, for these three pairs. Hence \(y\le Cx+D\), giving \(k\le C+(D+2)/3\). If \(k=1\), necessarily \(\delta=+1\). The allowed divisors of \(2C+D\), with \(y=x+2\ge5\), give only \(x=9,y=11\) at \(C=4,D=3\) or \(C=9,D=4\); the latter is excluded by \(x\le5\) for a length-five larger graph. At \(C=1,D=6\), \(2C+D=8\) has no odd divisor at least five.

For \(k>1\) the complete arithmetic is as follows:
* At \((C,D)=(4,3)\), only \(k=3,5\) are possible. The integers \(2C+kD\) are respectively \(17,23\); compatibility with \(y=kx+2\delta\) gives \((x,y,\delta)=(5,17,+1),(5,23,-1)\).
* At \((C,D)=(9,4)\), \(k=3,5,7,9,11\). The integers \(2C+kD\) are \(30,38,46,54,62\). The bound \(y\ge3k-2\), oddness, and \(y=kx+2\delta\) leave precisely \((3,23,+1),(3,31,-1)\). For example the largest odd divisors at \(k=3,5,9\) are \(15,19,27\); only those can reach \(3k-2\), except that the other odd divisors at \(k=3\) are already smaller, and none is \(kx\pm2\).
* At \((C,D)=(1,6)\), only \(k=3\) is possible, and \(2C+kD=20\) has no odd divisor at least \(3k-2=7\).

For the two residual negative signs use the exact two-type packing. Any packing in a finite directed graph with equal in/out degrees extends to a cycle partition by decomposing its balanced complement. In a full partition of the larger graph with steps \(\{\ell,-1\}\), let \(z\in\mathbb Z\) be the integer charge \((\ell A-B)/y\) of one walk, where \(A,B\) are its counts of the two types. All walks together have total charge \(\ell-1\), since they use exactly \(y\) edges of each type. At \(y=23,\ell=3\) each length is at least \(4+5z\): for \(z\le0\) use girth four, for \(z=1\) a walk of length at most eight cannot have signed charge \(23\), and for \(z\ge2\) use length at least \(23z/3\). Thus \(46\ge4C_y+10\) and \(C_y\le9\). At \(y=31,\ell=4\) the analogous lower bound is \(5+4z\): for \(z=1\), length at most eight cannot have signed charge \(31\); for \(z\ge2\), use length at least \(31z/4\). Thus \(62\ge5C_y+12\) and \(C_y\le10\). The actual weighted counts are then at most \(23\cdot3+5\cdot9=114<5\cdot23\) and \(31\cdot2+3\cdot10=92<3\cdot31\). This removes both negative signs.

The three stated unordered pairs are all that remain, with the announced true larger step ratios and positive sign. No computation of a Floer group beyond the exact endpoint is used.

## 3. The resulting one-disk slack in the actual lifted page

At \(y=11,17,23\) in the surviving rows, the same charged length method bounds \(C_y\) by \(5,7,8\), respectively. For \((y,\ell)=(11,3)\) use length at least \(4+z\); at \((17,3)\) use \(4+3z\); at \((23,4)\) use \(5+2z\). For \(z\le0\) all follow from the corresponding girth. For \(z=1\), the least possible lengths are \(5,7,7\), by \(\ell A-B=y\) with \(A,B\ge0\); for \(z\ge2\), length at least \(yz/\ell\) gives all three inequalities. Summing over the full partition gives the stated upper bounds. Use \((5,3,2)\) for the smaller vertex bounds from the triangle packing theorem. In all three rows the weighted sum of these per-vertex bounds is exactly \(xy+1\).

Cut the genuine lifted minimum-genus page along the actual \(pN\) four-rim spheres of the [covered page proof, §3](poincare-r03-the-actual-general-nonunit-opposite-lid-has-a-complete-bipartite-meridional-cover-and-a-two-girth-genus-bound.md). Let \(D_v\) count its disk pieces at a true cover vertex, \(B_v\) denote the corresponding upper bound just obtained, and let \(E_-\) be the sum of minus Euler characteristics of the negative pieces. No sphere component occurs in an actual cut of this connected page; gluing its \(2pN\) interval cuts subtracts \(2pN\) and circle gluings subtract zero. Because \(2g=pN+1\), the actual total satisfies
\[
                         \sum_v(B_v-D_v)+E_-=1 .
\]
This is only the exact global slack. Turning it into a constraint on the common actual arc matchings requires retaining the four marked lip directions at every sphere.
