# Spread weak lenses in a genuine common-core chain

This gives arbitrary **fixed-order** hyperbolic cap jets in one actual compatible price while avoiding the coalescing first-next and last-previous arms in the disjoint two-cluster construction. It also gives uniform physical lower-jet and common-core margins, and an exponential (not two-point-cluster) bound for the normalized interpolation step. It does not give an order-uniform actual contact chart or a fixed-window grid.

## 1. Fixed outer and end-adjacent arms with a uniform exact ABCD solve

Fix \(A,B>0\) and put \(J=h(A,B)\), \(L=\tanh(J/2)\). Begin with the R176 exact two-lens positive transfer, with \(l,r\in(0,L)\), \(m=J-l-r>0\), old positive strengths \(k_1,k_2\), and \(r\) chosen sufficiently small for its real strict O triangle and outer inward reserves. Keep \(r\) fixed. For any even \(K\ge4\), put \(N=K-2\). In the middle travel, add \(N\) weak positive lenses of strength \(\tau/N\) at relative fractions
\[
 s_j=\frac14+\frac{j-1}{2(N-1)},\qquad j=1,\ldots,N .
\]
The \(K-1=N+1\) intergate arm lengths are then \(m/4\), followed by \(N-1\) arms of length \(m/[2(N-1)]\), followed by \(m/4\). The total middle length remains \(m\). In particular the first-next and last-previous mixed arms stay at a fixed positive fraction, even as the middle lenses grow dense.

The weak middle product is \(U_K(\tau,m)=T(d_N)Q(\tau/N)\cdots Q(\tau/N)T(d_0)\) with \(T(d)=I+dE_{12},Q(k)=I+kE_{21}\). All \(d_i=m\lambda_i\) for fixed nonnegative fractions summing to 1 and \(U_K(0,m)=T(m)\). On a fixed compact interval of positive \(m\), the Euclidean operator norm gives the uniform bounds
\[
 \begin{aligned}
 \|U_K(\tau,m)-T(m)\|&\le \tau e^{m+\tau},\\
 \|\partial_m U_K(\tau,m)-\partial_m T(m)\|&\le \tau e^{m+\tau}.
 \end{aligned} \tag{1}
\]
For the first inequality, telescope each \(Q(\tau/N)\) into \(I\) with change of norm \(\tau/N\); bound all retained product factors by \(e^{m+\tau}\). For the derivative, differentiating a travel slot replaces it by \(\lambda_i E_{12}\); the same telescoping estimate has factor \(\lambda_i\), then sum these fractions. Derivatives in the two outer strengths introduce only bounded linear factors.

Strip \(T(r),T(l)\) from the prescribed hyperbolic transfer and compare its \(12,11,22\) entries with \(Q(k_2)U_K(\tau,m)Q(k_1)\), viewing \(m=J-r-l\) and the variables as \((l,k_1,k_2)\). At \(\tau=0\) the map is exactly the old three-row system, independent of \(K\). Its \(12\) residual has \(l\)-derivative \(\sinh J(r-L)\ne0\) and zero stiffness derivatives. The 11 and 22 rows have independent stiffness entries of size \(m>0\). Fix the inverse of this reference Jacobian and a small positive-radius parameter ball about the old root, in which the derivative preconditioned by that inverse differs from the identity by at most \(1/4\). Bound (1) keeps the additional error \(O(\tau)\) in \(C^1\) uniformly in \(K\). One may choose a single sufficiently small fixed \(\tau>0\) so the preconditioned error is at most \(1/2\) and the preconditioned residual at the center is less than half the ball radius. The inverse-preconditioned fixed point map is a contraction into this ball. Thus exact \(12,11,22\) matching holds for every \(K\), with \(l,k_1,k_2,m\) in the fixed ball. All matrices have determinant one and the matched stripped \(12\) is positive by proximity to \(m>0\), so the fourth entry is exact. The physical first and last caps stay near their original strict parameters and strengths, with positive margins independent of \(K\).

## 2. Real geometric and common-price realization

Let the \(K-1\) intergate Euclidean travel directions decrease strictly from angle \(+\theta\) to \(-\theta\), evenly spaced for definiteness, with a fixed sufficiently small \(\theta>0\). Draw the \(K\) mixed contacts in registered coordinates using these directions and the lengths in §1, with \(P_1=0\). The outer chord \(P_K-P_1\) remains within \(O(J\theta)\) of \(m e_1\), uniformly in \(K\), and all contacts are within \(O(J\theta)\) of the baseline horizontal interval. The genuine R176 O triangle at the outer contacts still exists strictly, with the same two Euclidean prescribed radii
\[
 |P_1-O|^2=A^2+l^2-2l A h_a(A,B),\qquad
 |P_K-O|^2=B^2+r^2-2r B h_b(A,B).
\]
Use the side giving O above the almost-horizontal intergate array, choose the same two folded outer directional signs as in R176, and keep their real terminal arm lengths \(l,r\). The R176 non-grazing and inward O reserves at the two outer gates persist uniformly. At every interior gate the **unit** inward normal of its two arriving/leaving directions points within angle \(\theta\) of vertically up: the normal direction is the unit vector perpendicular to the direction at the mean angle, with up sign because the sequence decreases. Hence O's signed distance to every interior tangent plane is bounded below by a common positive constant for small enough \(\theta\), independent of \(K\). The same holds at both outer gates by continuity. We can therefore choose a registered ball \(B(O,\rho)\), with \(\rho>0\) independent of \(K\), strictly inside every cap supporting halfplane.

Take \(K_i\) as the hull of that real ball and a sufficiently short genuine local convex cap at \(P_i\). Give it the standard curvature \(k_i^{\rm geom}=\kappa_i c_i/2>0\), where \(\kappa_i=k_1,\tau/N,\ldots,\tau/N,k_2\) and \(c_i\) is normal incidence. Any later finite chosen Taylor coefficients are permitted after shortening the cap arc, since base curvature is positive at fixed \(K\). The core ball lies on the strict inner side of all these nearby cap tangents, so convex-hulling does not erase any local Taylor coefficients. These are actual positive-diameter convex controllers. They overlap; no use of the disjoint-Seam intrinsic-chain theorem is made.

Price them by the R178 common-core supported-triple theorem: recursively append whole same-price planar copies via R145b adjacent Lemma 1, retaining the old price, and price each non-grazing supported row by its actual adjacent two-arm minimizers and their positive common pure relay legs. The CAT(0) local-to-global theorem gives its actual mixed distance in **one** price. O is one true point through the common ball shared across all controllers. Thus the rays from O in the two end planes are actual pure straight arclengths, without ordered guard crossings. Positive pure lengths and strict inward support persist for small parameter variation at each fixed \(K\); the internal Hessian is positive by the lens-energy calculation, so the local stationary branch is real. This construction does not claim exact unguarded distances of the overlap quotient.

At the cap the actual route has length \(J\). Its first derivatives are the prescribed \(h_a,h_b\); its exact normalized Hessian is the hyperbolic one by §1 and the same transverse energy proof as R176. Even \(K\) preserves the common endpoint transverse signs after all flips. This yields a physical second-jet block with controlled outer arm, end-adjacent arm and core-ball margins, independent of the number of weak lenses, although the internal local phase neighborhood is not yet controlled.

## 3. Higher finite jets and a nonclustered normalized inverse

Write the transverse solution at the \(i\)-th gate as \(z_i=A_i z_0+B_i z_{K+1}\). The positive, piecewise-linear-travel solution \(A\) with endpoints \(1,0\) is continuous and convex along path length: each positive lens jumps its derivative by \(+\kappa_i A_i\), and positivity follows by the discrete maximum principle. Its derivative at the final endpoint is \(-\operatorname{csch}J\) by the exact total transfer. Since every gate lies at remaining distance at least the fixed \(r\) from the right endpoint, the endpoint tangent lower bound gives
\[
 1\ge A_i\ge r\,\operatorname{csch}J>0.
\]
Also \(0<B_i\le1\) by the same positivity and convexity argument for endpoints \(0,1\). The discrete Wronskian is \(\operatorname{csch}J\) because the first-arm \(B_1=l\operatorname{csch}J\). Thus the contact ratios \(R_i=B_i/A_i\) satisfy
\[
 0<R_i\le R_*=\frac{\sinh J}{r},\qquad
 R_{i+1}-R_i=d_i\,\operatorname{csch}J/(A_iA_{i+1}).
 \tag{2}
\]
All \(d_i\ge c/K\) for a fixed \(c>0\), unlike the coalescing endpoint ratios of the old two-cluster design. For every \(n+1\le K\) with \(n\ge1\), choosing \(n+1\) indices evenly in the full index range gives ratios \(u_0<\cdots<u_n\) with \(u_j-u_i\ge c_0(j-i)/n\), with fixed \(c_0>0\) independent of \(n,K\). For example use integer indices \(1+\lfloor j(K-1)/n\rfloor\); each difference in indices is at least half its unrounded scaled difference.

With the degree-\(n\) binomial normalization, the homogeneous response to normal coefficients has columns \((1,R_i,\ldots,R_i^n)\), weighted by \(2c_i\,\Delta f_i^{(n)}(0)(A_i/\gamma_i)^n\), where \(\gamma_i\) is the signed seam-tangent-to-transverse conversion of magnitude \(c_i\). The calculation of this response is the same stationary high-order calculation already verified in the arbitrary finite R177 jet proof: changing only the nth graph derivative adds its normal dot product evaluated on the linear stationary contact, with re-minimization affecting order \(2n-2\ge n+1\) for \(n\ge3\). The exact same lower jets are retained. The selected \(n+1\) distinct ratios give all binary homogeneous degree-\(n\) corrections. Tune successively \(n=3,\ldots,q\) for fixed \(q\) by any even \(K\ge q+1\) and realize the final finite jets as short convex caps with the same core. This proves all fixed finite jets with **nonshrinking end-adjacent arm lengths**, not only the clustered version.

Moreover the normalized correction can be inverted with a bound \(D^n\), \(D\) independent of \(K,n\). Indeed the coefficient \(\ell^1\) norm of the cardinal polynomial \(L_i(z)=\prod_{j\ne i}(z-u_j)/(u_i-u_j)\) is bounded by
\[
 \frac{(1+R_*)^n(n/c_0)^n}{i!(n-i)!}
 \le \bigl(2e(1+R_*)/c_0\bigr)^n
\]
using \(n!\ge(n/e)^n\) and \(\binom ni\le2^n\). These coefficient vectors are the inverse rows of the normalized sensitivity matrix. Converting the weights to each actual normal derivative costs \(c_i^{n-1}/(2A_i^n)\), apart from the fixed endpoint diagonal scales. No superexponential ill-conditioning is forced by a two-point ratio cluster here. This estimate only controls the inverse at a given tuning stage, **not** the residual from preceding stages or an analytic remainder. It does not imply that the actual higher shape coefficients are bounded uniformly in order.

Finally, at evenly spaced inner angles \(c_i=\sin(\theta/(K-2))\asymp K^{-1}\), and \(\kappa_i=\tau/N\) gives base physical graph curvatures of order \(K^{-2}\). The first derivative of each such tangential contact with respect to the first axial radius has magnitude \(\alpha A_i/c_i\), so is at least a cap-dependent positive multiple of \(K\), despite the well-conditioned transverse ratio spacing. This separates the true residual obstruction from the finite linear solve: uniform control of actual contact motion, positive support over a fixed window and the nonlinear profile remainders are still missing. The R178 endpoint-aperture gap does not apply here (the endpoint-neighbor sequences do not collapse, and the physical core makes ordered axial crossings unnecessary). No global common-price cross or arbitrarily dense fixed-window grid is claimed.


## 4. Any positive common ball forces a finite total angular budget

This statement does not require the evenly spaced or monotone horizontal direction choice. Suppose any actual folded Euclidean reflecting cap route from F to G has a registered common ball \(B(O,\rho)\) in all its supported convex controllers, with inward unit normals \(n_i\) at the contacts \(P_i\). Write its incoming and outgoing directions \(E_i^-,E_i^+\), incidence \(c_i=E_i^-\cdot n_i>0\), and reflection \(E_i^+=E_i^--2c_i n_i\). The ball containment forces \(n_i\cdot(O-P_i)\ge\rho\). For the Euclidean radial function \(R(X)=|X-O|\), its directed derivative increases weakly along each straight arm (convexity; crossing O can only add an upward jump). Its jump at reflection \(i\) is exactly
\[
 \frac{P_i-O}{|P_i-O|}\cdot(E_i^+-E_i^-)
  = 2c_i\frac{n_i\cdot(O-P_i)}{|P_i-O|}\ge 2c_i\rho/R_{\max},
\]
where \(R_{\max}=\max_i|P_i-O|\le A+J\) for the cap geometry. The radial derivative lies between \(-1\) and \(1\). Summing gives the universal cap inequality
\[
 \sum_i c_i\le R_{\max}/\rho. \tag{3}
\]
In any positive-lens chain with the exact same normalized target transfer and final arm at least \(r_0>0\), the bound \(A_i\ge r_0\operatorname{csch}J\) used above also holds. Therefore the largest magnitude of its real cap-contact tangential derivative in the first radial endpoint direction is at least
\[
  \frac{\alpha r_0\,\operatorname{csch}J\,\rho}{R_{\max}}\,K .
\]
Indeed at least one \(c_i\le R_{\max}/(\rho K)\), and that contact derivative is exactly \(\alpha A_i/c_i\) in physical tangent units. In particular no fixed-radius, fixed-\(J\) common-ball family with uniformly noncollapsed outer right arm can have ordinary physical \(C^1\) contact bounds uniform in \(K\), irrespective of alternating or unsymmetric bend angles. This is an optical conditioning obstruction, not a spectral-distance or fixed-window approximation no-go: it does not rule out rapidly changing contacts or differently normalized controlling coordinates.
