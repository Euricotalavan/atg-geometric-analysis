# A shallow second reference cannot extend the dominant-double roster

This is a literal metric obstruction. Five exterior labels occupy three book pages of sizes \(2,2,1\), with all their mutual wires exact in curvature \(-1\). A mark \(P\) in another page has every exterior feed exact and positive depth at scale \(\varepsilon\), while the exterior depths are \(o(\varepsilon)\). Normalized coordinates stay bounded and the five exterior limits along their spine are distinct. Suppose \(Q\) lies in \(P\)'s page, stays bounded in normalized coordinates, and also has all five exterior feeds exact. The \(P Q\) wire is not used.

The previous regular-thin proof with two guarded references covers a subsequence where \(Q\)'s normalized depth stays bounded below. This note handles the case where \(Q\) approaches the spine in normalized coordinates. The critical-cubic theorem, the two-page comparable leading-depth argument, and the dominant-singleton obstruction use only \(P\). The dominant-double reduction then leaves only the roster below. In this roster we prove that a shallow \(Q\) is impossible, with no lower bound on its depth or on its distance to any limiting label.

## The necessary dominant-double roster

Use the dominant double \(A\) as the normalized folded chord with anchor positions \(0,L_\varepsilon\), \(L_\varepsilon\to L>0\). All lengths here are normalized by \(\varepsilon\); squared residuals are divided by \(\varepsilon^2\) from the physical squared lengths. The greatest depth \(s\) is in \(A\), the mate's depth divided by \(s\) tends to \(k\in(0,1)\), and \(s/\varepsilon\to\rho\in(0,\infty)\). The normalized spine ordinate satisfies
\[
 \ell_\varepsilon(x)/s\to\ell_0(x)=m_0(x-x_F),
 \qquad m_0=(1-k)/L\ne0.
\]
Write \(F,I\) for the outside double, with \(F\) flipped and \(I\) unflipped in the actual signed A-anchor chart applied to their true spine reflections; the singleton \(S\) is unflipped. The notation \(x_F,x_I,x_S\) in limiting formulas denotes their distinct limiting longitudes. Write the reflected inputs as \(R_j=(r_j,U_j)\). The necessary roster gives
\[
 U_F=O(\varepsilon^2s),\quad
 U_j/s\to\ell_0(x_j)\ne0\ \ (j=I,S),\quad
 d_j/\varepsilon^2\to c_j>0\ \ (j=F,I,S).
\]
Put \(K=k\rho^2/3>0\), and take a subsequential limit \(\zeta=U_Fs/\varepsilon^4\). The exact leading outside rows are
\[
 4\zeta\ell_0(x_I)+K(x_I-x_F)^2=0,\qquad
 K(x_I-x_S)^2=4c_Ic_S,\qquad
 4\zeta\ell_0(x_S)+K(x_S-x_F)^2=4c_Fc_S.
\tag{1}
\]
In particular \(4\zeta m_0=-K(x_I-x_F)\), and subtraction/division of the remaining two gives
\[
 \frac{x_S-x_F}{x_S-x_I}=\frac{c_F}{c_I}.
\tag{2}
\]

## The exact \(Q\)-feed formula

Let the current raw folded \(Q\) coordinates be \((u,v)\), and let \(d_Q=n_y(v-\ell_\varepsilon(u))\) be its signed spine depth, with \(n_y=1+O(s^2)\). It is nonpositive on \(P\)'s side. Shallow \(Q\) means \(v\to0\). Its exact A-anchor feeds are the uncrossed Euclidean lengths from its raw coordinates, as it lies on the opposite folded side. Two-anchor reconstruction gives either sign for its H transverse coordinate. Index the sign of that chart by \(\sigma_Q=+\) if its signed input is \((u,v)\), and \(\sigma_Q=-\) if its signed input is \((u,-v)\), including the zero case. The outsider signs \(\sigma_j\) refer to the signed inputs \((r_j,\sigma_j U_j)\), with \(\sigma_F=-\), \(\sigma_I=\sigma_S=+\).

For two signed anchor inputs \(R,T\) let \(E_\varepsilon(R,T)\) be the exact H squared distance minus ordinary squared distance in the normalized units. The already-proved relative anchored expansion is
\[
 E_\varepsilon(R,T)=
 \frac{\varepsilon^2}{3}\det(R,T)\det(R-(L_\varepsilon,0),T-(L_\varepsilon,0))
       +O(\varepsilon^4)(R_y^2+T_y^2).
\tag{3}
\]
In particular \(E_\varepsilon=O(\varepsilon^2(R_y^2+T_y^2))\), uniformly also at zero ordinate. The difference between the raw Euclidean \(Q\)-feed to outsider \(j\) and the comparison to its reflected point has exact signed contribution \(4d_j d_Q\) upon taking reflected minus raw squared length: write \(R_j=v_j-2d_j n\) and expand the square. Flipping one of the two transverse signs adds \(4vU_j\), while flipping both changes no ordinary distance. Therefore the exact retained \(Q\)-to-\(j\) wire is the equation
\[
 0=4d_j d_Q+4vU_j\,\mathbf1_{\sigma_Q\ne\sigma_j}
      +E_\varepsilon\bigl((u,\sigma_Q v),(r_j,\sigma_j U_j)\bigr).
\tag{4}
\]

## Same sign for \(Q\)

Take \(\sigma_Q=+\). From the \(I\) equation and (3), \(|d_Q|\le C(v^2+s^2)\), because \(d_I\asymp\varepsilon^2\). Since \(v\to0\) and \(\ell_\varepsilon(u)=O(s)=O(\varepsilon)\) on bounded longitudes, this yields \(v=O(\varepsilon)\), \(d_Q=O(\varepsilon^2)\). Along a subsequence write \(u\) also for its limiting value and \(D_Q\) for the limit of \(d_Q/\varepsilon^2\). Then \(v/s\to\ell_0(u)\). For \(I,S\) the determinant product in (3), multiplied by \(\varepsilon^2/3\) and divided by \(\varepsilon^4\), tends to \(K(u-x_j)^2\), since the anisotropically rescaled ordinates lie on the affine line \(\ell_0\), whose values at the endpoints are \(-1,-k\). The same holds for \(F\), whose limiting ordinate divided by \(s\) vanishes at \(x_F\). The mixed term for \(F\) gives \(4\zeta\ell_0(u)=-K(x_I-x_F)(u-x_F)\). Equation (4) therefore forces
\[
 \begin{split}
 4c_I D_Q&=-K(u-x_I)^2,\\
 4c_S D_Q&=-K(u-x_S)^2,\\
 4c_F D_Q&=-K(u-x_F)(u-x_I).
 \end{split}
\]
If \(u=x_I\), the \(S\) row gives a contradiction. Otherwise the \(I\) and \(F\) rows require \((u-x_F)/(u-x_I)=c_F/c_I\). By (2) and injectivity of this fractional-linear function, \(u=x_S\), again contradicted by the \(I,S\) rows.

## Opposite sign for \(Q\)

Now \(\sigma_Q=-\). Its \(F\) row has no mixed term. From (3) it implies
\[
 |d_Q|\le C(v^2+U_F^2)=C(v^2+O(\varepsilon^6)).
\]
Thus \(v=O(\varepsilon)\), \(d_Q=O(\varepsilon^2)\) as before. In the \(I\) row the curvature term and \(4d_I d_Q\) are now both \(O(\varepsilon^4)\), and \(U_I\asymp\varepsilon\), so the mixed term forces \(v=O(\varepsilon^3)\). The \(F\) row sharpens this to \(d_Q=O(\varepsilon^6)\). It follows that the limiting \(u\) is \(x_F\), since \(\ell_\varepsilon(u)/s\to0\). Put \(V=\lim v s/\varepsilon^4\) after a subsequence. The limits of the \(I,S\) rows divided by \(\varepsilon^4\) are
\[
 4V\ell_0(x_j)+K(x_j-x_F)^2=0,\qquad j=I,S .
\]
Both \(x_j-x_F\) are nonzero, so these equations demand \(4Vm_0=-K(x_j-x_F)\) at two distinct \(x_j\). This is impossible.

The proof uses neither \(PQ\) nor any further mark in their page. Combined with the earlier thin-scale cases, it removes the second off-spine-depth guard in the \(2+2+1\) exterior setting: one guarded \(P\) and any bounded second mark \(Q\) of its page with all five exact exterior feeds are incompatible. No conclusion is claimed for a non-thin exterior, longitudinal collapse, or absence of a guarded reference.