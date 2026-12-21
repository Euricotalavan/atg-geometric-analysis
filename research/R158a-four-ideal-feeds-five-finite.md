# R158a: a genuine one-spine five-mark realization from four ideal feeds

There is a five-point hyperbolic metric with an exact realization in a Euclidean book: one point sits on the common spine and the other four points lie at positive heights in four distinct pages. The proof yields at least one solution for every sufficiently large spine parameter \(\lambda\). It does not prove a lower bound on the number of pages needed for these five points, or a result for seven or eight points. If applying a pre-existing joint fixed-book price realization, use only that theorem's established hypotheses; the new argument is metric-geometric.

## Common ideal normalization

Use hyperbolic upper-half-plane coordinates \((v,y)\), \(y>0\), with
\[
 \cosh d_H((v,y),(v',y')) =
 \frac{(v-v')^2+y^2+(y')^2}{2yy'}.
\]
Give book label \(i\) spine coordinate \(x_i\) and height \(h_i>0\), each on a different page. The book pair distance is \(D_{ij}=\sqrt{(x_i-x_j)^2+(h_i+h_j)^2}\). At the ideal normalization \(y_i=e^{x_i}\), exact pair matching is equivalent to
\[
 |v_i-v_j|=T_{ij},\qquad
 T_{ij}=\sqrt{2 e^{x_i+x_j}\bigl(\cosh D_{ij}-\cosh(x_i-x_j)\bigr)}.
\]
The radicands are strictly positive. Here the horizontal \(v_i\) are actual hyperbolic point coordinates. The equality of the \(y_i\) calibrations is the common Busemann condition, not separate pair-specific ideal limits.

Take
\[
 (x_1,h_1)=(-1,2),\quad x_2=-1,\quad (x_3,h_3)=(1,1/5),\quad x_4=x\in[-4.9,-4.8].
\]
Choose \(h_2\) from \(T_{12}+T_{23}=T_{13}\), and \(h_4=h_4(x)\) from \(T_{14}+T_{43}=T_{13}\). Each left side is strictly increasing in its indicated height because each height sum is positive. The [directed-integer checker](../code/atg-r158-four-ideal-feeds-five-finite-q54.mjs) (`node code/atg-r158-four-ideal-feeds-five-finite-q54.mjs`) verifies:
- \(1.08729614729536<h_2<1.08729614729540\), with strict opposite endpoint signs;
- \(2.49<h_4(x)<2.59\) for all \(x\) in the stated interval by 100 adjacent closed cells;
- \(T_{14}>.9551\) and \(T_{12}-T_{14}>.6251\) throughout those same cells.
Set \(v_1=0,v_2=T_{12},v_3=T_{13},v_4=T_{14}\). The ordering is \(0<v_4<v_2<v_3\), and the pairs 12,13,14,23,34 all match. The last signed deficit \(T_{24}-(v_2-v_4)\) is enclosed at \(x=-4.9\) between \(-.003730246453,-.003730246451\), and at \(x=-4.8\) between \(.007019714805,.007019714807\). Thus it changes sign on a continuous, noncollapsed ideal branch. The Q54 checker uses integer outward arithmetic for sqrt and a positive exponential series with explicit remainder, not a numerical root proposal.

## Replacing the ideal point by one finite spine point

For \(t=1/\lambda>0\) small, place the physical spine point at \(\lambda\) and the hyperbolic spine label at \(E=(0,e^\lambda)\). Its prescribed distance to book site \(i\) is \(L_i=\sqrt{(\lambda-x_i)^2+h_i^2}\). Let
\[
 \rho=e^{-1/t},\quad
 \kappa_i=e^{L_i-\lambda},\quad B_i=\kappa_i+\rho^2/\kappa_i,\quad
 Y_i=\frac{2(1+\rho^2 v_i^2)}{ B_i+\sqrt{B_i^2-4\rho^2(1+\rho^2 v_i^2)}}.
\]
All radicands and denominators stay positive near \(t=0\). This is the low positive root of \(B_iY_i=1+\rho^2(v_i^2+Y_i^2)\), so \((v_i,Y_i)\) has exactly the required true hyperbolic distance \(L_i\) to \(E\). This supplies four exact mixed wires at once. For smooth continuation across 0, set \(\rho=0\) at \(t\le0\) and use the identity
\[
 L_i-\lambda=-x_i+
 \frac{t h_i^2}{\sqrt{(1-t x_i)^2+t^2h_i^2}+1-t x_i}.
\]
The right side is smooth at 0 and extends \(\kappa_i\), and \(Y_i=e^{x_i}\) at \(t=0\). Hence every old hyperbolic side-cosh equation is a smooth function in the finite variables near the ideal branch, uniformly on \([-4.9,-4.8]\).

For each fixed \(x=x_4\) in that compact interval, retain the old five equations 12,13,14,23,34. Variables are \(v_2,v_3,v_4,h_2,h_4\) (with \(v_1=0\)); \(x_1,x_2,x_3,h_1,h_3\) remain fixed. Their derivative is invertible on the ideal branch:
1. Pairs \(1i\) have separated positive derivatives with respect to \(v_i\), equal to \(v_i e^{-x_i-x_1}>0\) in the cosh residual \(\cosh d_H-\cosh D_{1i}\). At \(t=0\) the three equations eliminate \(v_i=T_{1i}\).
2. After eliminating these variables, pair 23 has residual \(((T_{13}-T_{12})^2-T_{23}^2)/(2e^{x_2+x_3})\). At zero its derivative in \(h_2\) is \(-T_{23}(\partial_{h_2}T_{12}+\partial_{h_2}T_{23})/e^{x_2+x_3}<0\); it is independent of \(h_4\).
3. Pair 34 analogously has a strictly negative derivative in \(h_4\), since \(T_{13}-T_{14}=T_{34}>0\); it is independent of \(h_2\). The two residual derivative rows after elimination are therefore diagonal with nonzero entries.

The parameterized implicit function theorem, with compactness of the strictly admissible ideal branch, gives one continuous branch solving these five equations for all \(x\) in the fixed interval and sufficiently small \(t\). For example, center the unknown vector on its continuous \(t=0\) values at each \(x\), and use the inverse derivative there in the fixed-point map. Continuity and compactness make the derivative of that map \(<1/2\) on one common small ball and its center displacement uniformly small for \(t\) close enough to zero. Uniqueness in this common neighborhood also ensures continuously matching local updates across the parameter interval.

The sign of the remaining cosh residual for pair 24 at \(t=0\) is the opposite of \(T_{24}-(v_2-v_4)\), since it is \(((v_2-v_4)^2-T_{24}^2)/(2e^{x_2+x_4})\) and both lengths are positive. Its opposite endpoint signs therefore persist for all sufficiently small \(t>0\) on the reselected branch. IVT closes pair 24 at some \(x(t)\in(-4.9,-4.8)\); no derivative of this last scalar or unverified numerical continuation is needed.

All four off-spine labels retain positive heights on their distinct pages, their pair distances are positive, and the finite point on the spine is distinct from them. Thus six off-spine wires plus four spine-to-off-spine wires give all ten exact distances in one book metric. The configuration is noncollinear: four points on four open pages cannot lie on a single book geodesic. This is an analytic existence family for sufficiently large \(\lambda\); no explicit threshold in \(\lambda\) is asserted.

The interval replay, smooth partial continuation, and final IVT sign persistence were independently reviewed. No Lean verification or new pricing result is claimed.
