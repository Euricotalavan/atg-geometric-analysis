# A local feed-coordinate proof at a cubic cross-page collision

**Scope.** Use the literal \(3+2+2+1\) slate with only the \(p q\) wire unrequired, where \(p,q\) belong to the triple page and each stays a positive depth of order \(\varepsilon\). All normalized folded coordinates stay bounded, and all exterior physical depths are \(O(\varepsilon^3)\), with no individual lower depth guard. The first exterior double supplies an exact chord, normalized to \(0,\varepsilon\). A mark B in the second exterior double and the exterior singleton S have the same limiting longitude \(r\ne0,1\), and B's mate J has limiting longitude \(t\notin\{0,1,r\}\). Then the slate is impossible. This proof does not use the third triple-page mark, any lower bound on the omitted sibling gap, or any exact price. A collision at an anchor longitude or a common longitude of all three outsiders is not addressed.

## The limiting signs and depths are forced first

Use the same cubic coordinates as the anchored calculations in R172 and R173. Coordinates \(x,y\) are divided by \(\varepsilon\); exterior raw ordinates are \(y=\varepsilon^2Y\) with bounded \(Y\). Let \(a,b\ge0\) be the limiting cubic depths of the two anchors, \(\ell(x)=-a+mx,\ m=a-b\), and \(d_i\ge0\) the limiting cubic depth of an outsider. Thus \(Y_i=\ell_i+d_i\). The leading H logarithm coordinates are \((x_i+\varepsilon^4 U_i,\varepsilon^2 Z_i)\) with limiting coefficients \(U_i=2md_i\) and \(Z_i^2=(d_i-\ell_i)^2\). Orient the H sign to agree with the guarded reference \(p\); write \(v<0\) for the limit of its normalized ordinate. Its known direct feeds give \(Z_i-Y_i=w_i\), where \(w(x)=v x(x-1)/6\). Put
\[
 \eta(x)=2\ell(x)+w(x),\qquad \chi_i=2d_i+w_i.
\]
The exact exterior site and pair equations give
\[
 \eta_i\chi_i=0,\qquad
 (\eta_i-\eta_j)(\chi_i-\chi_j)=4d_id_j\,{\bf1}_{\rm different\ pages}.
\tag{1}
\]
Here the second identity follows by expanding the squared transverse gaps: \(Y_i=d_i+\ell_i,\ Z_i=Y_i+w_i\), and the longitudinal term is \(4(\ell_i-\ell_j)(d_i-d_j)\). These identities are valid when two longitudes have the same limit.

The B–S cross forces \(d_Bd_S=0\) because their limiting \(\eta\)'s agree. Any zero \(d_i\) has \(\chi_i=w_i\ne0\), so \(\eta_i=0\); its pair equations (1) then force all three outsider \(\eta\)'s to vanish. Thus \(\eta\) is a genuine quadratic with the two distinct roots \(r,t\), in particular \(\eta'(r)\ne0\). All three have \(Z_i=d_i-\ell_i\) and \(Z_i+Y_i=2d_i\), including any that also have \(\chi_i=0\).

If \(q\) used the opposite H sign, its guarded direct-feed calculation would give \(Z_i+Y_i=-v_q x_i(x_i-1)/6\), nonzero at every outsider. At the zero-depth label this is impossible. Hence \(q\) uses the same guarded signed chart as \(p\). Applying its same-branch leading feed formula \(Z_i-Y_i=v_q x_i(x_i-1)/6\) shows \(v_q\to v\) as well. No assertion about a common *exterior* sign has been used up to this point.

## The relative reference-feed derivative

Let \(F_\varepsilon(u,v';i)\) be the squared H distance to a fixed outsider \(i\), divided by \(\varepsilon^2\), minus the rescaled ordinary folded squared distance from the raw guarded reference \((u,v')\). Its H coordinates are given by its two actual A chord feeds in the signed chart of \(p,q\). The same expansions hold when \(i\) varies smoothly in a compact exterior-input patch with bounded coefficients \(U,Z,Y\). At a limit where \(U_i=2md_i,\ Z_i-Y_i=-2\ell_i\) one obtains, uniformly along the p–q segment,
\[
 \frac{\partial_{v'}F_\varepsilon}{\varepsilon^2}
       \longrightarrow 4\ell_i+\frac{2v f_i}{3},
 \qquad
 \frac{\partial_uF_\varepsilon}{\varepsilon^4}
       =-4m d_i+\frac{v}{3}(1-2x_i)Z_i+
           \frac{v^2 f_i(-2u+4x_i-1)}{45}+o(1),
 \qquad f_i=x_i(x_i-1).
\tag{2}
\]
These statements also hold with one derivative in the outsider's patch coordinates when its actual signed chart has been fixed. For clarity, the perturbation of the reference logarithm coordinate at order \(\varepsilon^2\) is \((v'^2/6,-uv'/6)\). The first curvature polynomial in the squared residual is
\([v'^2X(X-1)+uv'(1-2X)Z_{\rm actual}+u^2 Z_{\rm actual}^2]/3\), with \(Z_{\rm actual}=\varepsilon^2Z_i\). This yields the vertical derivative and the middle term of the horizontal derivative. The fourth-order axial coefficient can be computed without a nonzero-ordinate assumption on the outsider. Set \(z=\varepsilon^2,\ R(x)^2=(x-u)^2+v'^2\), and compare the two axial cosines. The H one solves \(C''=z C\) with book endpoint values. Writing its difference from \(\cosh(\varepsilon R)\) as \(z^2 B_2+z^3 B_3+\cdots\) gives zero boundary conditions and \(B_2''=v'^2/3,\ B_3''=B_2+v'^2R^2/30\). Consequently \(B_2=v'^2 x(x-1)/6\) and \(\partial_u B_3=v'^2 x(x-1)[u/30-(x+1)/90]\). The squared-distance correction at order \(z^2\) is \(2B_3-R^2B_2/3\); its u derivative is the last term in (2). The exact signed anchor map in the guarded reference variables and the scaled H squared distance are analytic, so the Taylor remainders and the stated first outsider derivatives are uniform. No divisor is a pair separation.

At an actual outsider root \(\eta_i=0\), the first limit in (2) is \(2w_i\ne0\). Exact reference differences and a two-point mean derivative therefore force \(\Delta u\ne0\) and \(\Delta v/\Delta u=O(\varepsilon^2)\) for the two distinct siblings: if \(\Delta u=0\), the exact feed equality to one outsider and the nonzero mean vertical derivative force \(\Delta v=0\). Take a subsequence on which \(\lambda_\varepsilon=(\Delta v/\Delta u)/\varepsilon^2\) and the two normalized reference positions converge. Their common ordinate limit is \(v\). The exact feed difference divided by \(\varepsilon^4\Delta u\) is the integral along the reference segment of
\[
 \frac{\partial_uF_\varepsilon}{\varepsilon^4}
       +\lambda_\varepsilon\frac{\partial_{v'}F_\varepsilon}{\varepsilon^2}.
\tag{3}
\]
At B and S the limiting x and \(\ell\) are identical, so in the difference of their two limiting equations (3) all terms cancel except \(-2\eta'(r)(d_B-d_S)\); here \(Z_i=d_i-\ell_i\) was already forced from the cubic rows. Therefore \(d_B=d_S=0\). Their reflected cubic ordinates are now both \(\ell(r)=-w(r)/2\ne0\). Since \(Z=-\ell(r)\) there, they have the same actual flipped H sign relative to the reflected A inputs for all sufficiently small \(\varepsilon\). This is where the branch is fixed; no claim about the sign at a zero limiting reflected ordinate is needed.

## A single locally injective map for both exterior pages

Parametrize a common small closed convex rectangle of candidate outsiders by raw longitude x and cubic depth d around \((r,0)\). Allow d of either sign just as a smooth continuation for the formulas. Write the normalized spine in signed-normal form, so the raw y-coordinate is \(\varepsilon^2(d+\ell_\varepsilon(x))/n_y\), with \(n_y=1+O(\varepsilon^4)\) and \(\ell_\varepsilon\to\ell\) affinely. Reflect through the actual spine to compute the two ordinary A feeds. The reflected normalized horizontal coordinate is \(x+\varepsilon^4(2m d+o(1))\) and the reflected transverse ordinate is \(\varepsilon^2(\ell(x)-d+o(1))\), all in smooth coefficient norms. Use the common flipped sign in the exact A-anchor transfer. Its normalized H ordinates then have \(U=2m d+o(1)\), \(Z=d-\ell(x)+o(1)\) in the same coefficient norms. One may shrink the patch so that the limiting reflected ordinate never vanishes, but the signed analytic transfer is well-defined there in either case. The actual B and S positions lie in this patch, and their p,q feed formulas are identical as functions of \((x,d)\): both are outside the A page and on the opposite unfolded side from p,q.

Consider on this patch the two-component map
\[
 \left(\frac{F_p}{\varepsilon^2},
       \frac{F_q-F_p}{\varepsilon^4\Delta u}\right).
\]
The first component tends in \(C^1\) to \(2v\eta(x)\), since \(Z-Y\to-2\ell(x)\). The second has the \(C^1\) limit given by (2),(3); the limiting vertical-reference derivative in (2) is independent of d, while the limiting horizontal-reference derivative has d-derivative
\[
 -4m+v(1-2x)/3=-2\eta'(x).
\]
Thus at \((r,0)\) the limiting Jacobian has first row \((2v\eta'(r),0)\) and second entry in the d-column \(-2\eta'(r)\). It is nonsingular. Fix a smaller convex rectangle so that its limiting Jacobian stays sufficiently close to this nonsingular matrix; for small \(\varepsilon\) the same holds uniformly for the exact maps. Integrating the matrix along any chord of the rectangle then gives an invertible mean derivative, so the exact map is injective there.

Both B and S are zeros of this same map. They would have identical raw coordinates and, by the common calibrated signed transfer, identical H coordinates. Their positive finite depths and distinct exterior pages make their exact book cross distance strictly positive, contradiction. This proof does not use a third label T, a depth ratio inside the cluster, or the sign of \(r(r-1)\).