# Exact six distances in the thin dominant-double hierarchy

**Theorem.** For every sufficiently small positive \(\varepsilon\) there are six distinct marks in four open pages of a Euclidean book, of occupancies \(2+2+1+1\), whose 15 distances all match six distinct points of a curvature \(-1\) hyperbolic plane. One singleton is at depth \(\asymp\varepsilon\), the first double is at depth \(\asymp\varepsilon^2\), and the other double and remaining singleton are at depth \(\asymp\varepsilon^3\). The five exterior normalized longitudes tend to \(0,1,2,3,3/2\), all distinct. The construction uses one guarded off-spine mark only. It is not an eight-site or 27-wire realization.

## Literal book coordinates

In this proof coordinate lengths are divided by \(\varepsilon\) unless explicitly called physical. Put the first exterior double at \(a=(0,0)\), \(b=(1,0)\), and put the off-spine singleton at \(P=(0,v)\), \(v=-1\), in its separate page. Put \(c=v/6=-1/6\). Let \(A>0\) be a parameter, and set the exterior signed normal and affine offset to
\[
 n_x=-\varepsilon A/2,\quad n_y=\sqrt{1-\varepsilon^2 A^2/4},\quad h=-\varepsilon A.
\]
The spine is \(n_x x+n_y y=h\). The signed depths of \(a,b\) are \(\varepsilon A,\varepsilon A/2\); \(P\) is on the opposite side. The normalized spine ordinate is \(\ell(x)=\varepsilon A(x/2-1)/n_y\).

Let the second exterior double contain \(F,I\), and the remaining exterior singleton be \(S\). Assign their normalized positive depths \(d_j=\varepsilon^2 D_j\) for \(j=F,I,S\), with \(D_j\) to be solved. Set the raw longitudes \(x_I=3\), \(x_S=t\), with \(t\) to be solved. At each raw longitude its raw ordinate is \(\ell(x_j)+d_j/n_y\). Write \(R_j=(r_j,U_j)\) for its actual Euclidean reflection through the spine, i.e. subtract \(2d_j(n_x,n_y)\) from its raw position. Choose the remaining longitude \(x_F\) by the exact equation \(U_F=\varepsilon^3 u\):
\[
 x_F=2+\frac{2\varepsilon^2n_y u}{A}
        -\frac{2\varepsilon D_F(1-2n_y^2)}{A}.
\]
The expression is analytic at \(\varepsilon=0\) for \(A>0\) and gives \(x_F\to2\). It implements the thin reflected ordinate exactly, not just to leading order.

## Exact hyperbolic anchor chart, including \(U_F\to0\)

Put the H anchor points on a geodesic, at physical separation \(\varepsilon\). Use logarithm coordinates at the first, oriented toward the second, again divided by \(\varepsilon\). The two prescribed distances of a point to the anchors are the ordinary Euclidean distances from one specified input \((r,U)\) to \((0,0),(1,0)\), multiplied by \(\varepsilon\). This input is the raw \(P\) for the off-spine singleton, and \(R_j\) for each exterior outsider. The latter prescription is exactly the literal book distance: in unfolding its page against the anchor page one reflects it through the actual spine.

Write the H logarithm coordinate as \((X,Y)\). Its exact first radius is \(X^2+Y^2=r^2+U^2\). Substitute \(Y^2=r^2+U^2-X^2\) into the analytic squared-distance equation to the second H anchor. At \(\varepsilon=0\) it reads \(r^2+U^2+1-2X=(r-1)^2+U^2\), with derivative \(-2\) in \(X\). The analytic H squared distance in normalized logarithm variables follows by applying the analytic inverse of \(z\mapsto\cosh\sqrt z\) near \(z=0\) to the exact polar cosine law, and dividing by \(\varepsilon^2\). Hence solve analytically for \(X\) in \((\varepsilon^2,r,U^2)\). At \(U=0\), the solution is exactly \(X=r\), since all three points are axial, even if \(r\) is outside \([0,1]\). At \(\varepsilon=0\) it is also exactly \(r\). Thus \(X-r\) is divisible by \(\varepsilon^2 U^2\) in this analytic chart. The curvature expansion gives
\[
 X=r+\varepsilon^2 U^2/6+O(\varepsilon^4 U^2).
\]
It follows that \(Y^2=U^2 Q\) with \(Q=1+O(\varepsilon^2)>0\) analytic. Define \(Y=\sigma U\sqrt Q\) for the chosen sign \(\sigma\); this is analytic even as \(U\) tends to zero and implements the exact distances to both anchors. In particular,
\[
 Y=\sigma\bigl(U-\varepsilon^2rU/6+O(\varepsilon^4|U|)\bigr).
\]
Use \(\sigma=+1\) for \(P,I,S\), and \(\sigma=-1\) for \(F\). No division by \(U_F\) or selection of a discontinuous square-root sign occurs. All nine distances between one of the anchors and another label are now exact by construction.

## Solve the three reference feeds

For \(j=F,I,S\), define its normalized squared residual to \(P\) as the H squared distance divided by \(\varepsilon^2\) minus the raw planar squared distance to \(P\). The latter is the book target since \(P\) occupies its separate page in this unfolding. The residual is analytic and divisible by \(\varepsilon^2\). Indeed the outsider's longitudinal coordinate differs from its raw longitude by \(O(\varepsilon^3)\); its rescaled H ordinate differs from its raw ordinate by \(-2\varepsilon^2D_j+O(\varepsilon^3)\), also for \(F\), since \(U_F=\varepsilon^3u\). The outsider's exact first-anchor norm differs from its raw squared norm by \(4\varepsilon A d_j=O(\varepsilon^3)\). For \(P=(0,v)\) the normalized H logarithm coordinate has horizontal correction \(\varepsilon^2v^2/6\), while the polar curvature term in its squared feed is \(\varepsilon^2v^2 x_j^2/3\) at leading order. Therefore the divided residual at \(\varepsilon=0\) is
\[
 v^2 x_j(x_j-1)/3+4v D_j.
\]
Here \(x_F=2,x_I=3,x_S=t\) at the limit; \(x_F\)'s parameter-dependent drift does not enter the coefficient. The derivative in the three depth variables is the diagonal \(4v\) matrix. The implicit function theorem solves those exact three feeds by smooth \(D_j(\varepsilon,A,u,t)\) near the solution below, with limits
\[
 D_j(0,A,u,t)=-c\,x_j(x_j-1)/2 .
\]
They are all strictly positive near the limiting longitudes.

## Solve the remaining outsider triangle

For the three pairs of outsiders, take the normalized squared H-minus-book residuals and divide by \(\varepsilon^4\). The relative anchored expansion for two reflected inputs \(R_i=(r_i,U_i)\), \(R_j=(r_j,U_j)\) after choosing transverse signs is
\[
 \frac{\varepsilon^2}{3}\det(\bar R_i,\bar R_j)
       \det(\bar R_i-(1,0),\bar R_j-(1,0))
       +O(\varepsilon^4)(U_i^2+U_j^2),
\]
relative to the ordinary gap of \(\bar R_j=(r_j,\sigma_j U_j)\). This follows by substituting the signed anchor chart into the polar squared-distance expansion. The error is smooth and quadratic in the two transverse ordinates, since it vanishes for axial inputs and is invariant under simultaneous sign reversal. The ordinary gap of the original reflected inputs equals the raw planar gap. Flipping one sign changes its square exactly by \(4U_iU_j\), and the book adds \(4d_i d_j\) precisely for different exterior pages. Here \(U_F=\varepsilon^3u\), all other \(U_j=O(\varepsilon)\), and \(d_j=\varepsilon^2D_j\), so the three divided residuals are analytic at zero. The two determinants contributing to the leading curvature term see the ordinates \(\varepsilon A(x/2-1)\), including its zero at \(x_F=2\), so their product contributes \(A^2(x_i-x_j)^2/6\) to the divided residual.

Write \(f(t)=t(t-1)\). In the order \(FI,IS,FS\), their limiting equations are
\[
 P_1=2Au+A^2/6,\qquad
 P_2=(A^2/6)(3-t)^2-6c^2 f(t),\qquad
 P_3=2Au(t-2)+(A^2/6)(t-2)^2-2c^2 f(t).
\]
Here the mixed \(FI\) pair is within one page, while the other two pairs are crosses. Eliminate \(u\) by \(P_1=0\), giving \(u=-A/12\). Then
\[
 3P_3-P_2=(A^2/6)(t-3)(2t-3).
\]
At \(t=3/2\) its t-derivative is \(-A^2/2\ne0\), and \(P_2=0\) fixes \(A=A_0=\sqrt{12}|c|=1/\sqrt3>0\) with nonzero A-derivative. As \(\partial_u P_1=2A_0\ne0\), the full three-variable derivative is nonsingular. The implicit function theorem therefore produces exact zeros of these three residuals for all sufficiently small positive \(\varepsilon\), preserving the other solved feeds. All \(D_j\) remain positive (\(D_F,D_I,D_S\) tend respectively to \(1/6,1/2,1/16\)). The marks are distinct in both metrics by their normalized limiting longitudes and the off-axis location of \(P\). Thus \(9+3+3=15\) exact distances hold.

The lift is local and analytic; it does not give a numerical lower cutoff for the interval of \(\varepsilon\), a second off-spine reference, or a seven- or eight-site extension.