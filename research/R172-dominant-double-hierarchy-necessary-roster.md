# One dominant exterior double: the remaining thin hierarchy has a rigid leading roster

This is a necessary asymptotic reduction, not a finite witness and not an exclusion of the final roster. Use one mark \(P\) with normalized limiting depth strictly positive in its own Euclidean-book page, and five exterior labels in other pages with occupancies \(2+2+1\). All \(P\)-feeds and all exterior mutual distances are exact hyperbolic matches. After division by \(\varepsilon\to0\), coordinates stay bounded and the five exterior limiting positions have distinct longitudes on the limiting spine. Write \(d_i\) for physical exterior depth divided by \(\varepsilon\) and \(s=\max_i d_i\to0\). Assume \(s/\varepsilon^2\to\infty\) and that only one exterior page, which is a double \(A\), carries depths comparable to \(s\). In particular the three other exterior depths are \(o(s)\). This note does not treat a dominant singleton page, or a second page carrying comparable depth.

## Exact chord and two transverse choices

Use the normalized folded chord of \(A\) as the horizontal axis, with the greatest-depth endpoint at \(0\) and the other at \(L_\varepsilon\to L>0\). Their depths are \(a=s,b\le s\). Orient ordinate toward the exterior half-plane; the reference \(P\)'s limiting ordinate \(v\) is negative. Put \(c=v/6<0\). Write the current normalized spine as \(y=\ell(x)\), with slope \(O(s)\) and \(\ell(0)=-a/n_y,\ell(L_\varepsilon)=-b/n_y\), where \(n_y=1+O(s^2)\) is the vertical component of its inward exterior unit normal.

For each label \(i\) outside \(A\) let \(R_i=(r_i,u_i)\) be its Euclidean reflection through that spine. If its raw folded coordinate is \((x_i,y_i)\), then
\[
 r_i-x_i=O(s d_i),\qquad
 u_i=\ell(x_i)-d_i+O(s^2d_i),\qquad
 y_i=\ell(x_i)+d_i+O(s^2d_i)
\]
by reflection through a line of slope \(O(s)\). All current values may move, and the limiting \(x_i\)'s are distinct, including from \(0,L\). The exact feeds to the anchored double are the ordinary Euclidean lengths from \(R_i\) to its endpoints. Signed inverse reconstruction in the H logarithm chart at the first endpoint obtains either the transverse sign of \(u_i\) (“unflipped”) or its reverse (“flipped”). For any ordinary point \((r,u)\) with those two exact Euclidean anchor lengths, the unflipped H logarithm coordinates, divided by \(\varepsilon\), are
\[
 X=r+\varepsilon^2L_\varepsilon u^2/6+O(\varepsilon^4u^2),
 \qquad
 Y=u-\varepsilon^2L_\varepsilon r u/6+O(\varepsilon^4|u|).
\tag{1}
\]
These are uniform relative expansions even at \(u=0\). The inverse anchor equation for \(X\) is analytic in \(\varepsilon^2,r,u^2\) with nonvanishing horizontal derivative, and \(X-r\) vanishes identically at \(u=0\). Dividing its remainder by \(u^2\) is thus analytic. The exact first radius gives \(Y^2=u^2[1+O(\varepsilon^2)]\), which gives the signed \(Y\) expansion. The order-\(\varepsilon^2\) coefficient is the usual two-feed curvature correction. Signs at \(u_i=0\) may be chosen either way.

Write \(f(x)=x(x-L)\), evaluated at limits when used in limiting coefficients. The exact \(P\)-feed determines, uniformly for each of the three outsiders,
\[
 Y_i-y_i=\varepsilon^2[c f(x_i)+o(1)]+O(s d_i).
\tag{2}
\]
Indeed the squared radial norm changes by \(4a d_i\) in normalized units, the outsider's horizontal difference from its raw folded position is \(O(s d_i+\varepsilon^2s^2)\), and the calibrated \(P\) adds the curvature difference \(\varepsilon^2 v^2 x_i(x_i-L)/3\) to the normalized squared feed before the \(-2v(Y_i-y_i)\) term. Reflect the H chart to align \(P\)'s transverse sign, and divide by its bounded-away-from-zero \(2v\). All remaining curvature and calibrated-coordinate differences are \(o(\varepsilon^2)\). No division by an exterior depth is used.

If \(i\) is unflipped, (1),(2) give
\[
 d_i/\varepsilon^2\longrightarrow c_i=-c f(x_i)/2>0.
\]
Indeed \(Y_i-y_i=-2d_i+O(s^2d_i+\varepsilon^2s)\); first absorb its \(O(s d_i)\) discrepancy, then take the limit. Since \(f(x_i)\ne0\) and \(d_i\ge0\), an unflipped label has \(x_i\notin[0,L]\) and positive coefficient \(c_i\). If \(i\) flips, then \(Y_i-y_i=-2\ell(x_i)+O(s^2d_i+\varepsilon^2s)\), so \(\ell(x_i)/s\to0\). After taking a subsequence \(b/s\to k\in[0,1]\), the limiting affine function is
\[
 \ell_0(x)=-1+(1-k)x/L .
\]
It has at most one root, and at \(k=0\) that root is the excluded anchor longitude \(L\). Thus at most one outsider can flip; a flip requires \(0<k<1\) and has \(x_F=L/(1-k)>L\).

## The other double must contain the only flip

For book-plane inputs \(V_i=(r_i,u_i)\), \(V_j=(r_j,u_j)\) with these two exact A anchor feeds and unflipped signs, the H squared gap minus its Euclidean squared gap, divided by \(\varepsilon^2\), is
\[
 \frac{\varepsilon^2}{3}\det(V_i,V_j)
          \det(V_i-(L_\varepsilon,0),V_j-(L_\varepsilon,0))
     +O(\varepsilon^4)(u_i^2+u_j^2).
\tag{3}
\]
This follows by substituting (1) into the hyperbolic cosine-law Taylor formula; the smooth remainder is quadratic in the transverse ordinates by simultaneous sign symmetry and exact axial agreement. For a flipped point replace its \(u_i\) by \(-u_i\) in (3). When comparing to the ordinary reflected-plane gap with exactly one flip, also add \(4u_i u_j\) to (3) with the original reflected ordinates. The actual exterior cross targets exceed that ordinary gap by \(4d_i d_j\) because reflecting all outsiders through the same physical line preserves their ordinary planar distances.

If both labels of the other double \(B\) are unflipped, their reflected coordinates are within \(O(\varepsilon^2)\) of the affine spine. The two determinants in (3) are the spine values at \(0,L_\varepsilon\) times their nonzero longitudinal difference, up to \(O(\varepsilon^2)\). If \(b/\varepsilon^2\) were unbounded, the product would have magnitude comparable to \(s b\); the relative \(O(\varepsilon^4s^2)\) error cannot cancel its leading term. This contradicts the exact \(B\) within wire. Thus \(b=O(\varepsilon^2)\), which makes \(k=0\) and precludes any flip. All three exterior outsiders then have depths asymptotic to positive multiples of \(\varepsilon^2\). For a cross from \(B\) to the singleton, (3) is \(O(\varepsilon^4s)=o(\varepsilon^4)\), since the second determinant is \(O(\varepsilon^2)\), but the actual depth product is a positive multiple of \(\varepsilon^4\). Therefore the unique flip \(F\) is in \(B\). Its mate \(I\) and the singleton \(S\) are unflipped, and \(0<k<1\).

## Remaining leading equations and an exact formal control

For the \(I,S\) cross the determinants in (3), divided by \(s\), tend to the determinants of their points on the affine line \(\ell_0\). The product has limit \(k(x_I-x_S)^2>0\) after division by \(s^2\). The cross target is asymptotic to \(4\varepsilon^4c_Ic_S\). Hence \(s/\varepsilon\) tends to a positive finite \(\rho\) along the subsequence. The \(F,I\) within wire, with opposite signs and \(u_I/s\to\ell_0(x_I)\ne0\), forces \(u_F=O(\varepsilon^2s)\) by (3). Together with (2), this gives \(d_F=O(\varepsilon^2)\) and \(d_F/\varepsilon^2\to c_F=-c f(x_F)/2>0\): the flip has \(\ell(x_F)=O(\varepsilon^2+s d_F)\), and the reflected ordinate \(u_F\) is negligible at order \(\varepsilon^2\).

Put \(K=k\rho^2/3>0\) and take a further limit \(\zeta=u_F s/\varepsilon^4\), which is bounded because \(s\asymp\varepsilon\). All three remaining exterior equations at the indicated leading order are
\[
\begin{aligned}
 4\zeta\ell_0(x_I)+K(x_F-x_I)^2 &=0,\\
 K(x_I-x_S)^2 &=4c_Ic_S,\\
 4\zeta\ell_0(x_S)+K(x_F-x_S)^2 &=4c_Fc_S.
\end{aligned}
\]
In (3) the flipped \(F\) has vanishing ordinate after division by \(s\), so sign reversal does not change either leading determinant. The formulas give the further necessary equality
\[
 x_S(x_I+x_F-L)=x_Ix_F.
\]

These leading equations have a concrete consistent tuple:
\[
 L=1,\quad k=\tfrac12,\quad
 (x_F,x_I,x_S)=(2,3,\tfrac32),\quad
 \rho=\sqrt{12}|c|,\quad K=2c^2,\quad \zeta=-c^2.
\]
All \(c_i=-c f(x_i)/2\) are strictly positive. In this tuple the deepest page has physical depths of order \(\varepsilon^2\), the other depths are of order \(\varepsilon^3\), and the reflected ordinate of \(F\) is of smaller order. The reflected ordinate can be set at the indicated order by moving its actual normalized \(x_F\) by \(O(\varepsilon)\) from the limiting zero of the spine ordinate. This tuple satisfies the displayed **limiting** equations only. It neither proves that they lift at finite scale nor imposes the additional two triple-page marks from the 27-wire problem.