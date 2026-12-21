# R75: Six exact hyperbolic marks with an outer point on each axis

At radii \(1,2\), keep \(O,X_-,X_+,Y_+\) at the center/inner radii and keep \(\widehat X_+,\widehat Y_+\) at radius 2. Omit the inner mark \(Y_-\). These six marks have one exact spectral realization over the finite prime fields covered by [R68](R68-three-page-spectral-realization.md). This is different from [R74](R74-capped-book-hyperbolic-outer-marks.md), where the exact seven-mark restriction retains both outer marks on one axis. We use an off-spine three-page book and three independent tails, not a centered cone. The argument below proves existence by an exact sign certificate and the intermediate value theorem; it does not assume that a numerical optimizer landed on a root.

Write \(L=H(1,1)\), \(J=H(1,2)\), \(U_0=H(2,2)\), \(E=J-2\), and \(c=L^2/2-1\).

## Coordinates and the required equations

Let \(O\) have spine coordinate zero and height \(h>0\) in page 0. For the two positive rays, let inward tree speeds be \(U,V\in(h,1)\). Their signed spine speeds are \(p=\sqrt{1-U^2}\) and \(q=-\sqrt{1-V^2}\), respectively. Each reaches the spine before its inner mark, then enters a different new page. Put \(k=UV+pq\). The negative \(X\)-ray initially moves in exactly the opposite direction from positive \(X\), remaining on page 0. It follows the book only up to distance \(t<1\) from \(O\), then follows an independent tail of length \(1-t\). Positive \(X,Y\) leave the book at distances \(x,y\in(1,2)\) along their rays, then each follows its own tail to radius 2.

For a positive radius \(s\) and the negative gate of radius \(t\), unfolding gives the negative-to-positive mixed distance in the core
\[
 \sqrt{s^2+t^2+2kst};
\]
the positive speed here is the \(Y\)-speed. For the two positive rays at radii \(s,z\ge1\), the core squared mixed distance is
\[
 s^2+z^2-2ksz+4(sU-h)(zV-h).
\]
Indeed both positive endpoints are already in distinct new pages, and their tree-coordinate distance is the sum of their heights. Comparing that sum with the difference of their heights gives the extra product of heights. Each tail adds its length to distances from its tip to the other sites in the union, by point-gluing.

For \(k\) in the interval \([0.1295,0.1301]\), first put
\[
 t=\frac{1-(L-1)^2}{2(L-1-k)},\qquad e=J-3+t,\qquad
 y=\frac{t^2-e^2}{2(e-kt)}.
\]
These solve \(1-t+\sqrt{1+t^2+2kt}=L\) and \(3-t-y+\sqrt{t^2+y^2+2kty}=J\), fixing the two cross distances from \(X_-\).

Next impose the \(X_+Y_+=L\) and \(X_+\widehat Y_+=J\) requirements by imposing
\[
 (U-h)(V-h)=\frac{c+k}{2},\qquad
 4h(U-h)=B:=\frac{2(E-c)y-1+E^2}{y-1}.
\]
For example the second mixed core square becomes \(1+y^2+2cy+B(y-1)=(y+E)^2\). Let
\[
 b=B/4,\quad r=\frac{c+k}{2b},\quad z=1+r,\quad
 m=1+z^2-2kz,\quad n=1-k^2-2b+2kzb,\quad
 w=\frac{n+\sqrt{n^2-4mb^2}}{2m}.
\]
Put \(h=\sqrt w,\ U=h+b/h,\ V=zh\). These enforce both height equations. The quadratic \(mw^2-nw+b^2=0\) yields \(U^2+V^2-2kUV=1-k^2\). With \(UV>k\), this is equivalent to \(k=UV-\sqrt{(1-U^2)(1-V^2)}\), the required dot product. Finally put
\[
 A_0=4rw=4h(V-h),\qquad
 x=\frac{1-E^2-A_0}{2(E-c)-A_0}.
\]
Then the mixed square for \(\widehat X_+\) and \(Y_+\) before adding the tail is \(1+x^2+2cx+A_0(x-1)=(x+E)^2\), fixing that wire at \(J\).

Every axial wire is automatically exact: the two \(X\)-directions are opposite along one unfolded line through \(O\), and the \(Y\)-axis uses one outward-extended geodesic ray. This leaves only
\[
 P(k)=4-x-y+\sqrt{x^2+y^2-2kxy+4(xU-h)(yV-h)}
\]
to be matched to \(U_0\).

## Exact interval verification and one genuine spectrum

The [reproducible interval check](../experiments/check-r75-offspine-six.mjs) encloses \(L,J,U_0\) by positive cosh series comparisons, and uses outward-rounded integer arithmetic at scale \(10^{28}\). It checks 6,000 adjoining closed subintervals of width \(10^{-7}\), covering the entire parameter interval. No denominator vanishes, the square roots are well-defined, \(0<t<1\), \(1<x,y<2\), \(0<h<U,V<1\), and \(UV>k\). The signs of the relevant square roots used in solving the distance equations are checked; thus squaring does not introduce extraneous solutions. In particular \(P\) is continuous. At the two endpoints,
\[
 \begin{aligned}
 P(0.1295)-U_0&\in(-0.000129941,-0.000129940),\\
 P(0.1301)-U_0&\in(\phantom{-}0.000130004,\phantom{-}0.000130005).
 \end{aligned}
\]
There is a root. At that root the above construction gives all 15 target distances: nine on the axes (including distances to \(O\)), and six mixed. The three book pages and every gate lie in one sufficiently large scaled R68 compact book; the three tails are attached by the genuine [single-point price-preserving gluing theorem](https://hexagonmath.org/pdf/2612.03435v1#page=21). Thus all 15 distances are attained with **one** compatible price system, not six separate choices of geometry.

The seventh mark \(Y_-\) is not in this construction. Adding a fourth independent tail on the directly opposite \(Y\) ray would not fix this particular geometry. Matching its distance \(L\) to \(X_+\) forces its cap to be \(t\), by strict monotonicity of \(1-t+\sqrt{1+t^2+2kt}\) in the cap. The prospective distance to \(\widehat X_+\) would then be \(3-t-x+\sqrt{x^2+t^2+2ktx}\). This is strictly decreasing in \(x\); the certified interval has \(x>y\), so it is smaller than \(3-t-y+\sqrt{y^2+t^2+2kty}=J\). This only excludes the indicated fourth tail on this core. No extension to all nine marks, other radius ratios, or arbitrary fields is claimed. The interval check is exact arithmetic, not a Lean formalization of the geometry or existence proof.
