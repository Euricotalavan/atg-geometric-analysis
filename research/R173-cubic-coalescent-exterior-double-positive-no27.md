# R173: cubic coalescence of one exterior double

**Scope.** Consider the \(3+2+2+1\) slate, with the only omitted wire between two labels p,q of the triple page. Suppose a sequence shrinks on physical scale \(\varepsilon\), folded coordinates are bounded after rescaling by \(1/\varepsilon\), and both p and q are strictly off the spine on the \(\varepsilon\) scale. A first exterior double A has distinct limiting longitudes; use its exact within wire to normalize their physical chord as the points \(0,\varepsilon\). All five exterior depths are \(O(\varepsilon^3)\). The other exterior double B coalesces at one normalized longitude \(r\ne0,1\), and the exterior singleton S has limiting longitude \(t\notin\{0,1,r\}\). Then no such 27-wire sequence exists. No normalized depth, including any of the B,B,S depths, needs a positive lower bound on the cubic scale. The third triple-page label T has only a bounded rescaled location, and may coalesce with any other limit. This is not a classification of the remaining coalescent or other scale regimes.

## Cubic equations and the two signed types

Use the actual folded Euclidean A chord as x-axis, with positive y toward the exterior side. The scaled logarithm coordinates of H are taken at A's first endpoint along its second endpoint. The three outsider raw coordinates are \((x_i,\varepsilon^2 Y_i)\) after division of physical lengths by \(\varepsilon\); along subsequences all displayed variables have limits. Let \(d_i\) be the limiting physical depth divided by \(\varepsilon^3\), and let \(a,b\ge0\) be those of the A endpoints. The limiting spine ordinate at the cubic physical scale is \(\ell(x)=-a+mx\), \(m=a-b\), so \(Y_i=\ell_i+d_i\). The true H logarithm coordinates of an outsider on the rescaled chart are \((x_i+\varepsilon^4 U_i,\varepsilon^2 Z_i)\) with bounded coefficients.

First consider the case where the three outsider depths all have positive limits. The final section below supplies the zero-depth cases. Apply the cubic-depth anchor calculation (R172): the exact two A feeds yield \(U_i=2m d_i,\ Z_i^2=(d_i-\ell_i)^2\) at the limit. Let p have limiting raw rescaled position \((u_p,v)\), \(v<0\), and orient its H sign to agree. Its two-anchor chart is smooth in the raw coordinates away from ordinate zero, and its direct outsider feeds give
\[
 Z_i-Y_i=w_i,\qquad w(x)=c x(x-1),\quad c=v/6<0 .
\]
These formulas did not use pairwise exterior longitude distinctions: each A feed is separated from the raw anchor, and the comparison is a uniform squared expansion. Set
\[
 \eta(x)=2\ell(x)+w(x),\qquad \chi_i=2d_i+w_i .
\]
Each outsider obeys \(\eta_i\chi_i=0\). Its true reflected ordinate divided by the cubic physical scale is \(R_i=\ell_i-d_i\). Call the branch \(\eta_i=0\) type N: then \(Z_i=-R_i\) and \(Z_i+Y_i=2d_i\). Call the branch \(\chi_i=0\) type D: then \(Z_i=R_i\), \(d_i=-w_i/2\) and \(Z_i+Y_i=2\ell_i\). At both B–S crosses the right-hand side of the exact cubic mutual formula
\[
 (\eta_i-\eta_j)(\chi_i-\chi_j)=4d_i d_j\,\mathbf 1_{\text{different exterior pages}}
\tag{1}
\]
is positive. Therefore none of the three can have both factors zero; B's two labels have the same type and S the opposite type. In particular \(R_i\ne0\) for all three, because in either type a zero reflected ordinate would give both factors zero. The limiting B depths are equal: in type D this follows directly from equal w; in type N the two cross equations with S force equal \(\chi_i/d_i=2+w(r)/d_i\), and \(w(r)\ne0\). Write their common limiting depth as \(d_B>0\) and reflected ordinate as \(R_B\ne0\).

## Relative slope of the collapsing B pair

The actual B positions have the same global H sign after reflecting into the A page: both reflect their raw coordinates, then use the same sign \(\sigma\) in the analytic two-anchor chart, \(\sigma=-1\) for type N and \(+1\) for type D. For two unflipped reflected inputs \(P_1=(x_1,y_1),P_2=(x_2,y_2)\), the rescaled squared H-minus-ordinary-E gap has leading term
\[
 \frac{\varepsilon^2}{3}
 \det(P_1,P_2)\det(P_1-(1,0),P_2-(1,0)).
\tag{2}
\]
Simultaneously flipping both signs does not change that gap. The remainder divided by \(\varepsilon^4\) is analytic, vanishes to second order in the diagonal difference, and has the bound
\[
 C\big((\Delta y)^2+\bar y^{\,2}(\Delta x)^2\big).
\tag{3}
\]
For this bound use midpoint \((\bar x,\bar y)\) and differences \((\Delta x,\Delta y)\). Analyticity in \(\varepsilon^2\) follows from the exact signed anchor map and the analytic squared hyperbolic metric. For each \(\varepsilon\) the remainder and its first difference derivatives vanish on the diagonal since squared distances do, as does the leading term (2). The Taylor coefficients of \((\Delta x)^2,\Delta x\Delta y,(\Delta y)^2\), obtained by integrating the difference Hessian, are respectively \(O((|\bar y|+|\Delta y|)^2)\), \(O(|\bar y|+|\Delta y|)\), and \(O(1)\). The first two bounds use simultaneous transverse sign symmetry, and the first also uses exact axial agreement. Bounded inputs and the elementary quadratic inequality give (3). This relative estimate matters even when the B marks approach each other arbitrarily fast.

For B the determinants in (2) are \(\bar x\Delta y-\bar y\Delta x\) and \((\bar x-1)\Delta y-\bar y\Delta x\). Their gap is exactly zero, since the same-page book distance equals the ordinary reflected gap. As \(\bar x\to r\ne0,1\), (3) first excludes \(\Delta x=0\) for distinct points. It then gives \(|\Delta y/\Delta x|=O(|\bar y|)=O(\varepsilon^2)\): if the ratio were unbounded relative to \(|\bar y|\), both determinant factors after division by \(\Delta y\) tend to \(r,r-1\), while the normalized remainder vanishes. Thus along a subsequence
\[
 T_B=\lim\frac{\Delta y}{\varepsilon^2\Delta x},\qquad
 (rT_B-R_B)((r-1)T_B-R_B)=0 .
\tag{4}
\]

For fixed p, the normalized squared direct p-feed residual as a smooth function of reflected input \((x,\varepsilon^2 U)\), divided again by \(\varepsilon^2\), converges in \(C^1\) to \(-2v[(\sigma+1)U-\eta(x)]\). This is the same direct anchor curvature expansion: raw ordinate after reflecting back is \(2\ell(x)-U\) in cubic units, H ordinate is \(\sigma U\), and the axial term contributes \(2v w(x)\). The reflected-to-raw longitudinal change is \(O(\varepsilon^4)\) on this scaled chart. Both B p-feeds vanish. Integrate derivatives along their reflected chord and normalize by its nonzero horizontal difference to get
\[
 (\sigma+1)T_B=\eta'(r).
\tag{5}
\]
Thus in type N, \(\eta(r)=\eta'(r)=0\), a double root. In type D, \(R_B=\eta(r)/2\) and (4),(5) give \(\eta'(r)=\eta(r)/r\) or \(\eta(r)/(r-1)\). Equivalently \(a=-c r^2/2\) or \(b=-c(r-1)^2/2\), by expanding the quadratic.

## The third triple-page label forces a cubic zero at an anchor

First suppose T stays off the spine with a positive rescaled depth. Its H sign must agree with p's sign convention: p–T is an exact within-page wire, and the leading Euclidean positions of both sites are recovered from A up to transverse reflection; switching one sign at their nonzero raw ordinates would change that matched leading gap. For any outsider exact feed, the shared ordinate difference implies T and p have the same limiting raw ordinate v. In the guarded same-sign reference chart, for a fixed outsider with \(x_i\ne0,1\), the rescaled squared direct feed gradient has horizontal component \(O(\varepsilon^4)\) and vertical component asymptotic to \(2\varepsilon^2 w_i\ne0\), uniformly along the p–T chord. This follows from the first-order reference formula in the next section (or the displayed cubic coordinate expansions and signed transfer). The exact differences thus force the p–T chord asymptotically horizontal, even if it collapses. But p and T both have exact direct A anchors, so their same-page gap also has the anchored defect (2), now applied to their raw normalized inputs. For a horizontal chord tending to nonzero ordinate v, each determinant divided by its horizontal chord difference tends to \(-v\), contradicting the exact gap and the analytic diagonal-quadratic remainder. Hence after subsequence T must approach the spine in rescaled units.

Write T's normalized raw ordinate as \(y_T=o(1)\) and limiting longitude as \(x_T\). From its direct A feeds, its H horizontal shift is \(O(\varepsilon^2y_T^2)\) and its H ordinate is \(y_T+O(\varepsilon^2|y_T|)\) or \(-y_T+O(\varepsilon^2|y_T|)\). Its exact p-feed gives \(\Delta Y_T/\varepsilon^2\to w(x_T)\), as before. In fact \(y_T=O(\varepsilon^2)\): if \(|y_T|/\varepsilon^2\to\infty\), T must use the unflipped sign and \(\Delta Y_T=o(\varepsilon^2)\). Comparing its exact direct distance to any regular outsider i at scale \(\varepsilon^2 |y_T|\) in rescaled squared units then leaves only \(-2\operatorname{sgn}(y_T) w_i\ne0\), since the outsider's longitudinal shift is \(O(\varepsilon^4)\), its signed ordinate shift is \(\varepsilon^2 w_i+o(\varepsilon^2)\), and the axial curvature error is \(O(\varepsilon^2(y_T^2+\varepsilon^4))\). This contradicts exactness. Thus T has a limiting raw ordinate Y in cubic units, H ordinate Z with \(Z^2=Y^2\), and zero normalized longitudinal correction at order \(\varepsilon^4\).

If \(x_T\notin\{0,1\}\), then \(w_T\ne0\) and \(Z=-Y=w_T/2\). For every outsider i its exact T feed at rescaled squared order \(\varepsilon^4\) then gives
\[
 4\ell(x_T)d_i+w_T(Z_i+Y_i)=0 .
\tag{6}
\]
Indeed its squared radial correction is \(Z_i^2-Y_i^2=-4\ell_i d_i\), its longitudinal correction is \(2m d_i\) and T has none, and the remaining signed vertical contribution is \(-w_T(Z_i+Y_i)\). Comparing to a type N outsider in (6) gives \(\eta(x_T)=0\). Comparing to a type D outsider then gives \(w_T\eta_i=0\), impossible. Thus \(x_T=0\) or 1, so \(w_T=0\) and \(Z=Y\). Its type D comparator now gives \(Y=\ell(x_T)\), by the row \(2w_i(\ell(x_T)-Y)=0\). Substituting into the type N row makes it \(-2\ell(x_T)\chi_j=0\). Hence the A endpoint at \(x_T\) has zero cubic depth.

If B is type N, its forced \(\eta\) double root at r gives \(\eta(x)=c(x-r)^2\), which makes both A endpoint depths strictly positive. This is incompatible with T. Only B type D remains. By (4),(5) the *other* A endpoint must have its depth tuned to the positive square associated with r. Orient the chart so T is at longitude 1, with \(b=0,\ a=-c r^2/2>0\). Then
\[
 \ell(x)=\frac{c r^2(1-x)}2,\qquad
 \eta(x)=c(x-1)(x-r^2),\qquad t=r^2 .
\]
The type D depth is \(d_B=-c\,r(r-1)/2>0\). The exact B–S cross (1) gives
\[
 d_S=-\frac c2\,r(r-1)^2(r+1)>0 .
\tag{7}
\]
In particular \(|r|>1\). It remains to check the two H sign possibilities for q.

## The second omitted sibling, either H orientation

If q uses the opposite H sign to its raw folded sign, let \(c_q=v_q/6<0\) be its limiting raw ordinate divided by six. Its exact higher-normal feed comparison is \(Z_i+Y_i=-c_q x_i(x_i-1)\). For type D this forces \(\ell_i=-c_q x_i(x_i-1)/2\). At r, \(\ell(r)>0\) and \(r(r-1)>0\) because \(d_B>0\); thus \(r>1\) and \(c_q=cr\). For type N S the opposite-sign q equation gives \(d_S=-c_q f(t)/2\) with \(f(t)=t(t-1)\), \(t=r^2\). Comparing with (7) yields \(r-1=r^2\), impossible. This covers the opposite orientation.

Now assume q uses the same sign. Its exact leading feeds force the same limiting raw ordinate v as p. For exterior i fixed in the A chart let \(F_i(u,v')\) denote its rescaled squared H-minus-raw direct feed at a guarded raw site \((u,v')\) in this same H branch. Write \(f_i=x_i(x_i-1)\) and let \(w_i=c f_i\). Uniformly on the p–q chord,
\[
 \frac{\partial_{v'}F_i}{\varepsilon^2}\to 2w_i,\qquad
 \frac{\partial_u F_i}{\varepsilon^4}
   =-4m d_i+\frac v3(1-2x_i) Z_i+
       \frac{v^2 f_i(-2u+4x_i-1)}{45}+o(1).
\tag{8}
\]
The first identity follows from the same first-order exact reference-feed expansion: its axial polynomial is \(v'^2 f_i/3\) and the signed exterior ordinate correction is \(-2v'(Z_i-Y_i)\), with the latter fixed by the exact p row. For the second, the raw-vs-H longitudinal correction gives \(-2U_i=-4m d_i\). The order-\(\varepsilon^2\) curvature/coordinate polynomial for an outsider with H coordinates \((X,Z)\) is
\(\big[v'^2 X(X-1)+uv'(1-2X)Z+u^2 Z^2\big]/3\).
Its u derivative at \(Z=\varepsilon^2 Z_i\) gives the middle term. It remains only to verify the fourth-order axial derivative in (8).

For that derivative, hold \(v'\) fixed and write \(z=\varepsilon^2\), \(R(x)^2=(x-u)^2+v'^2\). The cosh of the H distance from the anchor-calibrated site to axial position x satisfies the exact ODE \(C_H''=z C_H\) in x, with endpoint values equal to \(C_B(x)=\cosh(\varepsilon R(x))\) at x=0,1. Thus \(C_H-C_B=z^2 B_2+z^3 B_3+\cdots\), with zero endpoint coefficients, and
\[
 B_2''=v'^2/3,\qquad
 B_3''=B_2+v'^2 R(x)^2/30 .
\]
These follow by differentiating the power series for \(C_B\) (its \(C_B''-zC_B\) has terms \(-z^2v'^2/3-z^3v'^2R(x)^2/30\)). Consequently \(B_2=v'^2 f/6\) and
\(\partial_u B_3=v'^2 f[u/30-(x+1)/90]\).
The rescaled squared-distance correction of order \(z^2\) is \(2B_3-R(x)^2 B_2/3\). Its u derivative is exactly \(v'^2 f(-2u+4x-1)/45\). Analyticity of the anchor chart and the squared distance gives uniform derivative remainders, so this axial coefficient may be evaluated at the limiting ordinary longitude when \(Z=O(\varepsilon^2)\). This proves (8).

Integrate (8) along the p–q chord, without assuming a lower bound on the sibling gap. Since \(w_i\ne0\), \(\Delta u\ne0\) for distinct siblings, and \(\Delta v/\Delta u=O(\varepsilon^2)\). The two exact feeds imply that each exterior has the same limiting value of
\[
 G_i=-\frac{2m d_i+w_i' Z_i}{w_i} + \frac{v(4x_i-1)}{15}.
\tag{9}
\]
In fact both the common vertical slope divided by \(\varepsilon^2\) and the average horizontal u term cancel after division by \(2w_i\), because \(w_i=v f_i/6\). Thus (9) is necessary even when the omitted siblings coalesce at arbitrarily small relative rate.

In the remaining case \(m=-cr^2/2,\ x_B=r,\ x_S=r^2\), substitute the type values and (7). For type D B, \(Z_B=\eta_r/2\), \(\eta_r/w_r=-(r-1)\), so \(G_B/c=(5r^2+r+1)/10\). For type N S, \(G_S=-\eta_t'd_S/w_S+v(6t+1)/60\); here \(d_S/w_S=-(r-1)/(2r)\) and \(\eta'_t/c=r^2-1\), giving
\[
 (5r^2+r+1)/10
 = (r-1)^2(r+1)/(2r)+(6r^2+1)/10
\]
from (9). This simplifies to \(r^2=5/6\), contradicting (7). Both sibling H orientations have now been excluded in this specific positive-depth coalescent subtype.


## Zero outsider depth: no third-label argument is needed

Allow at least one of the three limiting outsider depths d_j to vanish. Since \(w_j\ne0\), its \(\chi_j=w_j\) is nonzero and its \(\eta_j=0\). For every other outsider i, the exact row (1) has right side zero because the zero-depth site is an endpoint. If \(\eta_i\ne0\), its site equation gives \(\chi_i=0\), making that row nonzero. Thus all three outsiders are type N, allowing a site with both factors zero; the two distinct longitudes r,t are the two simple roots of \(\eta\). Also all B–S cubic depth products vanish.

If both B labels have nonzero limiting reflected ordinates, both are actually flipped, since their \(\eta=0\) relation gives \(Z=-R\). The relative slope estimate (2)–(3) still applies without assuming the two limiting reflected ordinates equal: their average is \(O(\varepsilon^2)\) on the physical-rescaled chart, so \(|\Delta y|\le C\varepsilon^2 |\Delta x|\). Because the two longitudes coalesce, this forces the two cubic ordinates to have the same limit. Now (5), whose derivation works with either value of that common ordinate, forces \(\eta'(r)=0\), contradicting its distinct second root t.

Otherwise select a B label i with \(R_i=0\). Since \(\ell_r=-w_r/2\), it has \(d_i=-w_r/2>0\), and the exact B–S cubic row therefore implies \(d_S=0\). If q uses the opposite H branch, its exact normal equation would give \(2d_j=-c_q f_j\) at every type N outsider j, with \(f_j\ne0\) and \(c_q\ne0\). That contradicts \(d_S=0\). If q uses the same H branch, the gradient derivation (8)–(9) did not require any \(d_j>0\), nor a nonzero reflected ordinate for evaluating an existing calibrated exterior label. It gives \(G_i=G_S\). For type N this reads
\[
 -\eta'(r)d_i/w_r+v(6r+1)/60=v(6t+1)/60 .
\]
Since \(\eta'(r)=c(r-t)\), \(v=6c\) and \(r\ne t\), this forces \(d_i/w_r=3/5\), contradicting \(d_i/w_r=-1/2\). These alternatives exhaust all zero outsider limits, including the possibility both B cubic reflected ordinates vanish. No sign branch at an exactly zero finite reflected ordinate had to be differentiated for this latter argument: the gradient is taken in the guarded p/q reference coordinates, with each actual exterior H site fixed.
