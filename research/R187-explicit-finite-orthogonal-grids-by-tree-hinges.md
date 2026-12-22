# Exact finite hyperbolic orthogonal grids by products of real-tree hinges

The explicit embeddings below give **one compatible spectral price** for each finite marked grid by the independently checked R187 real-tree product theorem: for each admitted finite field, the actual finite product of real trees and a Euclidean space has a compatible price. The finite joint wire table then transfers to every field by R181, without transferring an arbitrary prescribed character. Different grids may have different prices. The result complements the one-tree finite obstruction and the arbitrary-many-tree cofinal moment obstruction.

## 1. One positive double hinge by two mirrored trees

Choose \(\lambda,\mu,w>0\), put \(c=\sqrt{w/2}\), \(\alpha=c\lambda,\ \beta=c\mu\). Use two trees with common root in each. Both A antipodal branches have depth \(\alpha r\) at parameter radius r, and both B branches have depth \(\beta s\) at radius s. In the first tree pair the same signs: the A+ and B+ rays share a stem of length c and then branch, and the minus rays share a different stem of length c. In the second tree pair opposite signs instead. Extend all required rays only as far as the finite menu and stems require. For any mixed pair, one tree has zero shared stem, the other has common length \(\min(c,\alpha r,\beta s)\). On dividing the cross squared distance minus the two squared pure depths by \(2rs\), their combined contribution is exactly
\[
 w(\lambda-1/r)_+(\mu-1/s)_+ .
\]
This follows by expanding the squared tree distance \((\alpha r+\beta s-2\min(c,\alpha r,\beta s))^2\); if either depth is fully swallowed the two contributions cancel. The two trees spend a total squared speed \(w\lambda^2\) on the A axis and \(w\mu^2\) on B.

Thus any finite sum of such hinges with \(\sum w\lambda^2\le1,\ \sum w\mu^2\le1\) realizes the corresponding mixed normalized squared excess, with exact arclength on both whole signed axes. Put the leftover speeds on orthogonal Euclidean directions, which do not change the normalized mixed excess. The signs all have the same mixed distances.

## 2. Uniformly small A menus and one B radius

Fix \(0<s\le R\), any finite positive A radii \(r_i\le R\), and include both signs and the center. There is one absolute \(R>0\) small enough that these exact hyperbolic distances embed in a product of finitely many real trees and \(\mathbb R^2\), with no dependence of R on the number or the aspect ratios of the radii.

Write \(t=1/r\), \(k(t)=D(1/t,s)/(s/t)\) with \(D(r,s)=[\operatorname{arcosh}(\cosh r\cosh s)^2-r^2-s^2]/2\). The function is positive, strictly decreasing and strictly convex in t. Analyticity and divisibility by \(r^2s^2\) give \(D_{rr}\le C s^2\) for \(r,s\le R\), with uniform absolute C. Since \(D(0,s)=D_r(0,s)=0\), the exact integral bounds give \(k(t)\le Cs/(2t)\) and \(-k'(t)=(rD_r-D)/s\le Cs/(2t^2)\).

Interpolate the values of k at the sorted finite test reciprocals by linear segments and extend the last negative slope until it hits zero, remaining zero thereafter. For one reciprocal use the tangent's negative slope for that continuation. The interpolant on and to the right of the first test reciprocal \(t_0\) is \(\sum_i W_i(\lambda_i-t)_+\) with positive hinge weights W given by the successive slope jumps. Its mass is the absolute initial slope, hence at most \(Cs/(2t_0^2)\). Its first moment is \(k(t_0)+t_0\sum W_i\le Cs/t_0\).

For each **single** hinge \(W_i(\lambda_i-t)_+\) at the fixed \(u=1/s\), use the same mirrored construction, now choose an arbitrary \(c_i>0\), set \(\alpha_i=c_i\lambda_i,\ \beta_i=c_i/s+W_i/(2c_i)\). The cap \(c_i\le \beta_i s\) holds, and the construction gives the desired single hinge on this radius. Set \(g_i=\sqrt{\lambda_i^2+s^{-2}}\) and \(c_i^2=W_i/(2g_i)\). The sum of the A and B squared speeds of the two tree factors is exactly \(2W_i(g_i+s^{-1})\le2W_i(\lambda_i+2/s)\). Summing and using the two moment bounds gives a total squared speed at most \(2C(s/t_0+t_0^{-2})\le4CR^2\). Choose R small enough that this is at most one; then each separate axis budget is valid and the leftover Euclidean speeds complete the exact embedding.

## 3. Two finite signed radius lists in a small annulus

There are absolute constants \(R_0,C_0>0\) such that any two finite radius lists contained in \([r_{\min},R]\) with \(0<r_{\min}\le R\le R_0\) fit this construction whenever
\[
 C_0R^2(1+\log(R/r_{\min}))\le1 .
\]
This bound is independent of the two list sizes.

The signed hyperbolic kernel is \(k(t,u)=D(1/t,1/u)/((1/t)(1/u))\). By its small-radius analytic expansion \(D(r,s)=r^2s^2(1/6+O(r^2+s^2))\), the density \(\rho(t,u)=\partial_{ttuu}k=t^{-3}u^{-3}D_{rrss}(1/t,1/u)\) is bounded above and below by positive constants times \(t^{-3}u^{-3}\) for \(t,u\ge1/R\). Integrating first in one variable twice from infinity and then the other gives
\[
 k(t,u)=\int(\lambda-t)_+(\mu-u)_+\rho(\lambda,\mu)\,d\lambda\,d\mu.
\]
All integration constants vanish: analyticity gives \(k=O(1/(tu))\), \(k_t=O(1/(t^2u))\) and the corresponding bounds for \(k_{tt}\) and its u-derivative. All integrals converge absolutely.

To make a finite exact quadrature, partition each reciprocal coordinate starting at \(1/R\) at every tested reciprocal, adding knots until consecutive finite knots have ratio at most two. For the final unbounded interval of each partition choose a finite artificial top \(K\) times its bottom, with \(K-1>4C/c\) where \(c,C\) are the density comparison constants. On each product cell replace its positive density by the four tensor-product affine endpoint weights, integrated over the real cell; for a tail use the artificial top in the affine weights. This is exact for every bilinear function on that cell, in particular for each product hinge at the requested reciprocals. The integrated weights are nonnegative even for tails: in a single tail the normalized endpoint coordinate \(x\ge0\) has canonical mean \(1/(K-1)\) against the \(t^{-3}\) density, so under any additional nonnegative endpoint weight in the other bounded coordinate, its weighted mean is at most \(C/[c(K-1)]<1\). If both coordinates are tails, \(\int xy\rho\ge0\), and \(\int xy\rho\le C/[c(K-1)]\min(\int x\rho,\int y\rho)\) by coordinate product comparisons. Also \(\int(x+y)\rho\le2C/[c(K-1)]\int\rho<\int\rho\). These certify the other three weights \(x(1-y),(1-x)y,(1-x)(1-y)\) after integration.

The resulting positive atoms have first coordinate moment \(\sum w\lambda^2\) at most the integral of \(4\lambda^2\rho\) over the bounded part (nodes are at most twice the actual coordinate there), and over the unbounded tail at most its mass times \(K^2\lambda_{\max}^2\). This is \(O(R^2(1+\log(R/r_{\min})))\) from the density upper bound; likewise for \(\sum w\mu^2\). The budgets of §1 now finish the exact metric construction. The bound expressly does not allow sending \(r_{\min}\) to zero at fixed R; the logarithmic moment obstruction explains why unbounded factor count cannot remove that cofinal limitation.
## 4. Three or more axes and one actually complete marked line

The construction combines pairwise for any fixed finite number \(d\) of perpendicular axes in \(H^d\). For a hinge assigned to axes \(i,j\), all other axes have zero speed in its two tree factors and use their common root there. Thus those other cross excesses are unchanged: a factor with only one involved endpoint contributes just that endpoint's squared pure depth. For each axis sum the pairwise squared-speed budgets; its remaining speed is realized on its own orthogonal direction of a single \(\mathbb R^d\) factor. Consequently the small-annulus finite construction works if \(C_0(d-1)R^2(1+\log(R/r_{\min}))\le1\). If only one axis has more than one radius, its pairs use §2, the other pairs also use §2 with a singleton list, and \(4C(d-1)R^2\le1\) suffices with **no** lower-radius cutoff on the populated axis.

In particular, for each fixed \(d\) and sufficiently small radius cap \(R>0\), the entire signed interval \([-R,R]\) on one axis, with both signs at one chosen nonzero radius at most R on each of the remaining \(d-1\) axes, has one compatible spectral price by fixed-field cofinal compactness. Use finite menus on that single populated interval, not a separate price per mixed row. The limiting price need not be a literal finite product price, and no passage to two unrestricted perpendicular intervals is implied. The double-hinge moment theorem forbids obtaining both complete intervals cofinally by these product metrics, even with unbounded factor count.