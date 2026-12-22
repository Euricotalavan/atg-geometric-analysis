# Regular hyperbolic heptagon with center: no exact four-page book

**Theorem.** At every radius \(r>0\), the true ambient H² metric on the seven vertices of a regular hyperbolic heptagon and its center cannot occur in an at-most-four-page literal Euclidean book, including arbitrary page and spine assignments. This only concerns this specified symmetric family, not the full four-page capacity.

The eight target points are in general position: any geodesic intersects the peripheral circle in at most two points, and no axis line through the center contains two peripheral vertices because the polygon has odd order. Hence by the [same two-page and spine count as for the octagon](R191-regular-hyperbolic-octagon-not-four-double-book.md), §3, a possible fit must be exactly four open double pages, with no spine mark.

## 1. The actual assignments reduce to four matching orbits

Number the seven peripheral labels \(0,\ldots,6\) and the center \(7\). The target dihedral \(D_7\) action fixes 7 and sends \(i\mapsto\pm i+b\pmod7\) otherwise. By [fixed-partition uniqueness](R188-general-position-book-chart-rigidity-fixed-double-partition.md) and the [effective ambient symmetry exclusion](R191-four-double-book-two-page-swap-symmetry-obstruction.md), §3, the partition of any possible fit must have trivial \(D_7\) stabilizer, exactly as for the regular octagon. The deterministic integral runner \(\texttt{atg-r191-heptagon-center-d7-matching-orbits.mjs}\) enumerates all 105 perfect matchings; 56 have stabilizer size 1 and 49 have size 2. The 56 form four orbits of size 14, with these representatives:
\[
 (01)(24)(35)(67),\quad
 (01)(24)(36)(57),\quad
 (01)(25)(34)(67),\quad
 (02)(14)(36)(57).
\]

## 2. Three orbits already have a nonplanar genuine mirror quartet

In the first partition choose pages \(01,35\); in the third choose \(01,34\); in the fourth choose \(02,36\). Each true target quartet is two genuine mirror pairs under the respective axis permutation \(i\mapsto 1-i,\ 4-i,\ 2-i\pmod7\). Their two reflection feet on the axis are distinct: otherwise the four distinct peripheral points would be collinear on the common perpendicular, impossible on one circle.

No such mirror quartet can be an exact planar Euclidean table. In H² let its two positive absolute Fermi offsets be \(h,k\), and its nonzero foot separation be \(\Delta\). Write \(d_s,d_c\) for the inter-pair same-side and opposite-side distances. By the hyperbolic right Fermi formula,
\[
 \cosh d_{s,c}=\cosh h\cosh k\cosh\Delta\mp\sinh h\sinh k.
\]
In particular \(d_s>|h-k|\), \(d_c>h+k\), and \(d_c^2-d_s^2<4hk\). The last inequality uses that the derivative of \((\operatorname{arcosh} x)^2\) strictly decreases for \(x\ge1\), so the equal-width squared difference strictly decreases when its midpoint rises from \(\cosh h\cosh k\) to \(\cosh h\cosh k\cosh\Delta\); its value at \(\Delta=0\) is \(4hk\).

An exact Euclidean fit would induce the same two-pair involution on the Euclidean quartet, noncollinear by general position. It is a Euclidean reflection or a half-turn. In the reflection case the two offsets must again have magnitudes \(h,k\), by the respective within-orbit distances \(2h,2k\), so the absolute difference of the squared inter-pair alternatives is exactly \(4hk\), impossible. In the half-turn case the two Euclidean center radii also have magnitudes \(h,k\), and the squared sum of those two alternatives is exactly \(2(h^2+k^2)\), strictly smaller than the true \(d_s^2+d_c^2\). This rules out each of the three two-page unfoldings, independently of whether the two book pages are the reflection orbits.

## 3. The last orbit fails an exact chord ratio

In the second partition, the two pages \(01\) and \(24\) unfold a quartet with labels \(0,1,2,4\). Write \(0<a<b<c\) for the three chord lengths at cyclic gaps \(1,2,3\). The required table has
\[
 d(0,1)=d(1,2)=a,\quad d(0,2)=d(2,4)=b,\quad
 d(0,4)=d(1,4)=c .
\]
For a putative planar realization choose \(0=(-b/2,0),\,2=(b/2,0),\,1=(0,Y)\), where \(Y=\sqrt{a^2-b^2/4}>0\) by the strict triangle inequality. If \(4=(x,y)\), subtracting the two distances to 0 and 2 gives \(x=(c^2-b^2)/(2b)\). Subtracting the equal squared distances to 0 and 1 gives \(2Yy=a^2-c^2/2\). Thus the squared row to 0 requires
\[
 c^2=(x+b/2)^2+y^2=\frac{c^4}{4b^2}
                         +\frac{(a^2-c^2/2)^2}{4a^2-b^2}.
\]
Multiplying through the positive denominators and dividing gives the exact necessary relation
\[
                         \frac{c^2}{b^2}+\frac{b^2}{a^2}+\frac{a^2}{c^2}=5 .
 \tag{1}
\]
The ordinary Euclidean regular heptagon gives equality in (1), using \(a_0=2\sin(\pi/7),\, b_0=2\sin(2\pi/7),\,c_0=2\sin(3\pi/7)\) and the same actual quartet, so no trigonometric approximation enters this comparison.

In curvature \(-1\) the exact chord lengths are \(2\operatorname{arsinh}(\sinh r\sin(j\pi/7))\), for \(j=1,2,3\). As \(\sinh r\) increases above zero, both ratios \(b/a\) and \(c/b\) strictly decrease from their Euclidean values. Indeed the logarithmic elasticity of \(\operatorname{arsinh}x\) is \(x/(\sqrt{1+x^2}\operatorname{arsinh}x)=\tanh y/y\), \(y=\operatorname{arsinh}x>0\), which strictly decreases by strict concavity of \(\tanh\) on the positive axis. The elementary expression \(X+Y+(XY)^{-1}\) is strictly increasing in both \(X,Y>1\). Substituting \(X=c^2/b^2\), \(Y=b^2/a^2\) shows the exact hyperbolic left side of (1) is strictly below 5 for every \(r>0\). This rules out the last possible partition and proves the theorem.
