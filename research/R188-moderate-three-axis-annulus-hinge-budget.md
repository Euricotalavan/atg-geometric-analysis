# A fixed moderate common annulus on all three orthogonal hyperbolic axes

There is one \(\varepsilon>0\) such that the three perpendicular geodesics through \(O\) in curvature −1 \(\mathbb H^3\), with **all six signed radial intervals** \([0.9-\varepsilon,0.9+\varepsilon]\) and with \(O\), admit their entire joint hyperbolic metric under one compatible rescaled price over each admitted finite field. This is a fixed positive physical radius annulus, not a sequence of crosses collapsing to zero. It includes any finite number of radial levels per axis inside that common annulus; it does not include all intermediate radii down to zero or a full hyperbolic neighborhood.

## 1. Reciprocal hinge and actual finite products

For a perpendicular pair the hyperbolic mixed excess is
\[
 D(r,s)=\frac{\operatorname{arcosh}(\cosh r\cosh s)^2-r^2-s^2}{2},
 \qquad k(t,u)=tu\,D(1/t,1/u).
\]
By the real-tree product and hinge theorems (R187), a positive reciprocal hinge
\[
 w(\lambda-t)_+(\mu-u)_+
\]
can be realized by two actual mirrored trees sharing the center. For completeness, set \(c_w=\sqrt{w/2}\) and give the two respective axes constant tree speeds \(c_w\lambda,c_w\mu\). In the first tree let like signs share a stem of length \(c_w\); in the second let unlike signs do so. Thus precisely one tree of the two has common length \(\min(c_w,c_w\lambda r,c_w\mu s)\) for any mixed sign choice. Expanding the two squared distances gives the displayed normalized excess after dividing by \(2rs\). The sum of squared speeds spent on the two axes is respectively \(w\lambda^2,w\mu^2\). Terms for each unordered pair among the three axes use their own two tree factors, with the remaining axis constant at their root. Independent orthogonal Euclidean coordinates supply any leftover individual squared speed so that each axis has exact total speed one. This ensures all same-axis signed distances and the center distances, not merely the transverse comparisons.

Thus it is enough to obtain a positive hinge measure for k on one fixed reciprocal square, whose two speed moments are each strictly less than \(1/2\), and exact finite positive quadrature for each requested finite menu.

## 2. A corner measure using the actual moderate-radius derivative values

Let \(\tau=10/9\) be the reciprocal of \(0.9\). On a small square near \((\tau,\tau)\) the analytic kernel has the following strict signs at the center and hence in a neighborhood:
\[
 k>0,\quad a=-k_t>0,\quad m=k_{tu}>0,\quad
 k_{tt}>0,\quad k_{ttu}<0,\quad k_{ttuu}>0,
 \qquad a^2-km>0.
\]
The symmetric derivatives have the same signs by \(k(t,u)=k(u,t)\). In the following formulas \(k_0,a,m\) denote \(k,-k_t,k_{tu}\) at an upper square corner \((T,T)\), where T is close enough to \(\tau\).

For \(t,u\le T\), the bilinear corner block is
\[
 k_0+a[(T-t)+(T-u)]+m(T-t)(T-u).
\]
This is exactly two equally weighted hinges (weight \(m/2\) each). Their shifted breakpoint pairs are
\[
 (\lambda-T,\mu-T)=(q+\sigma,q-\sigma),\ (q-\sigma,q+\sigma),\quad
 q=\frac{a}{m},\quad \sigma=\sqrt{q^2-k_0/m}.
\]
Here \(0<\sigma<q\) by the strict covariance sign and \(k_0>0\), so all breakpoints lie above T. The product of shifted breakpoints is \(q^2-\sigma^2=k_0/m\), giving the exact constant term. Its per-axis squared speed budget is
\[
 B(T)=m[(T+q)^2+\sigma^2]
     =T^2 m+2Ta+2a^2/m-k_0.
\tag{1}
\]
At \(T=\tau\) this lies in \((.434,.436)\), below \(1/2\) with room to spare.

The exact arithmetic replay ../experiments/check-r188-moderate-three-axis-annulus-hinge-budget.mjs verifies the preceding assertions, for example \(k_0\in(.1207,.1208)\), \(a\in(.0963,.0964)\), \(m\in(.0742,.0744)\), \(a^2-k_0m\in(.00030,.00040)\), \(k_{tt}\in(.143,.145)\), \(k_{ttu}\in(-.106,-.104)\), and \(k_{ttuu}\in(.133,.136)\). It uses rational Taylor arithmetic through bidegree \((2,2)\), with \(\cosh(0.9)\), \(\sinh(0.9)\) and the center h bracketed by monotone series comparisons with explicit geometric tails. The fourth arcosh derivative and all square-root brackets are directed; the decimal displays are not used as approximate signs.

## 3. Exact positive measure for all nearby radii, not a jet approximation

Use \([S,T]\) a shrinking symmetric interval about \(\tau\). Twice applying one-variable Taylor's theorem with integral remainder, first in t and then in u, gives the exact sum of the above corner block, the two one-sided integrals
\[
 \int_S^T (\lambda-t)_+
       [k_{tt}(\lambda,T)+(T-u)(-k_{ttu}(\lambda,T))]\,d\lambda,
\quad
 \int_S^T (\mu-u)_+
       [k_{uu}(T,\mu)+(T-t)(-k_{tuu}(T,\mu))]\,d\mu,
\]
and the two-sided integral
\[
 \int_S^T\int_S^T (\lambda-t)_+(\mu-u)_+
       k_{ttuu}(\lambda,\mu)\,d\lambda\,d\mu.
\]
For the first integrand let \(b(\lambda)=-k_{ttu}(\lambda,T)>0\); its second bracket is \(b(\lambda)\big(T+k_{tt}(\lambda,T)/b(\lambda)-u\big)_+\). This is a true positive hinge with \(\mu=T+k_{tt}/b>T\). The second integral is symmetric. The third has positive density on its nearby square. In particular the one-sided breakpoints and weights are uniformly bounded for all sufficiently small windows, because every required derivative is continuous and each positive denominator stays bounded away from zero. The additional speed moment from the one-sided terms is \(O(T-S)\) and that from the two-sided density is \(O((T-S)^2)\). By (1) and its strict margin, fix one nonzero window small enough that **each total speed moment** is less than \(1/2\) throughout this window construction. No neglected Taylor remainder changes any wire; all remainders were included as the displayed positive integrals.

## 4. Finite quadrature and one price for the whole cross

For each finite menu of reciprocal radii, form the vector of all requested hinge evaluations together with \(\lambda^2,\mu^2\). The positive measure above is finite with compact breakpoint support (two corner atoms, two compact graphs, and the compact square). The vector is continuous there. Its integral divided by total mass lies in the convex hull of its compact image, and Carathéodory's theorem gives a finite convex combination equal to it. Multiplying the weights by the mass gives an **exact positive quadrature** simultaneously for every requested kernel value and both squared-speed moments; zero weights may be dropped.

For any finite menu on the three axes use a separate such finite quadrature for each unordered pair, all with the same per-axis bound below \(1/2\); then each axis total is below 1. The exact product construction of §1 gives one full real-tree/Euclidean product with the exact requested distances for every sign, and the product admits one compatible price by the established R187 real-tree theorem. All menus use the same fixed ground field and physical scale. Fixed-field cofinal compactness now gives the entire signed annular cross plus center with exact joint distances and one price. A symmetric reciprocal interval around \(10/9\) contains the image of a nonzero symmetric physical interval around .9 after shrinking, so it gives the stated form \([0.9-\varepsilon,0.9+\varepsilon]\).

The compactness assertion need not yield one literal finite product for the whole interval. It does not let the annulus advance to the origin on two distinct populated axes; the pure product moment obstruction is separate. No claim is made about any off-axis mark, full hyperbolic space, or the large integer triple \((1,2,3)\).
