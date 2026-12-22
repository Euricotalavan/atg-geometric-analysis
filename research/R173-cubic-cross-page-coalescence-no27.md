# R173: critical cross-page longitude coalescence forces an impossible three-site cluster

**Scope.** Take the \(3+2+2+1\) literal-book slate with the only omitted wire between two labels p,q of the triple page. At a shrinking physical scale \(\varepsilon\), keep all rescaled positions bounded and both p,q strictly off the spine on that scale. All exterior depths are \(O(\varepsilon^3)\), with no cubic lower guard. One exterior double A has a distinct limiting chord, normalized to the anchors \(0,\varepsilon\). A mark B of the other exterior double and the exterior singleton S share limiting longitude \(r\ne0,1\), while B's mate J has limiting longitude \(t\notin\{0,1,r\}\). Then no such sequence realizes 27. Exterior coalescence into an anchor endpoint, three or more exterior longitude coincidences, and noncubic depth scales are not covered.

Use the rescaled and cubic coordinate conventions of the companion R173 same-page-double proof. In particular the limiting affine spine ordinate at cubic physical scale is \(\ell(x)=-a+mx\), \(\eta(x)=2\ell(x)+w(x)\) with \(w(x)=c x(x-1)\), \(c=v/6<0\) from guarded p. For all three exterior outsiders the leading site and pair factors are
\[
 \eta_i\chi_i=0,\quad \chi_i=2d_i+w_i,\qquad
 (\eta_i-\eta_j)(\chi_i-\chi_j)=4d_i d_j{\bf1}_{\rm different},
\tag{1}
\]
with \(d_i\ge0\) the limiting cubic depths. We also use the exact same-H-sign p/q comparison condition \(G_i=G_j\) from the companion, which holds with any zero cubic depths. It follows from the actual smooth direct-feed derivative via the two A anchors, and for type N \(\eta_i=0\) its value is
\[
 G_i=-\eta'(x_i)d_i/w_i+v(6x_i+1)/60 .
\tag{2}
\]

## Two zero-depth exterior labels, one positive-depth mate

Because B and S share x, their \(\eta\)'s agree. Their cross row in (1) forces at least one zero limiting depth. A zero d has \(\chi=w\ne0\) and \(\eta=0\); its exact other two rows then force every outside \(\eta=0\), as setting \(\chi_j=0\) with \(\eta_j\ne0\) would make the row nonzero. Thus r and t are the two distinct simple roots of the genuine quadratic \(\eta\); both anchor cubic depths are positive because neither anchor is a root and both anchor depths are nonnegative.

If q uses the opposite H sign in the actual two-anchor calibration, its exact leading feeds give \(Z_i+Y_i=-c_q x_i(x_i-1)\) with \(c_q=v_q/6\ne0\). But \(Z_i+Y_i=2d_i\) for type N, so no such d could be zero. Thus p,q have the same H orientation and use (2). Comparing B,S at their common x gives \(d_B=d_S=0\) since \(\eta'(r)\ne0\). Comparing with J gives \(d_J/w_t=3/5\) by \(\eta'(t)=c(t-r)\), \(v=6c\). Consequently \(d_J>0\), \(w_t>0\), \(0<t<1\). The three reflected cubic ordinates \(\ell_i-d_i\) are all nonzero: B,S have \(\ell_r=-w_r/2\ne0\) and J has \(-w_t/2-3w_t/5\ne0\). Their actual H branches relative to the reflected A inputs are all flipped, since they are type N.

## The third triple-page label must join the zero-depth cluster

Write T for the third triple-page label, whose p wire is exact. If T remains guarded off the spine, same-sign calibration and its exact p wire are contradictory, as in the guarded-T argument of the companion: the exterior exact feeds make its limiting ordinate equal to p's, the relative comparison makes their chord asymptotically horizontal, and the exact same-page anchor defect (2) of that proof has nonzero coefficient. The leading same-page p–T square also forbids opposite H signs for those two guarded ordinates. Thus T approaches the spine. Its ordinary direct A and p feeds imply that its scaled raw ordinate is \(O(\varepsilon^2)\), so T has limiting cubic ordinate Y and H ordinate Z with \(Z^2=Y^2\), \(Z-Y=w(x_T)\), and zero cubic-order longitudinal correction. The boundedness proof is exactly the shallow-T argument in the companion: if its rescaled ordinate is much larger than \(\varepsilon^2\), the p feed requires the unflipped sign and \(w(x_T)=0\), but an exact outsider feed then has leading normalized discrepancy \(-2\operatorname{sgn}(y_T)w_i\ne0\) at order \(\varepsilon^2|y_T|\).

If \(x_T=0\) or 1, its exact direct wire to B with \(d_B=0\) gives \(Y=Z=0\) (the signed transverse difference is \(w_r\ne0\) and the normalized longitudinal correction of B is zero). But then its exact direct wire to J has rescaled squared defect coefficient \(-4\ell(x_T)d_J\ne0\), since both A cubic depths are positive. If \(x_T\notin\{0,1\}\), its H sign relative to its raw input is flipped and \(Y=-w(x_T)/2\). Its direct J row gives \(\eta(x_T)=0\) as J is type N with positive depth. Thus \(x_T=r\) or t, and its limiting cubic depth is zero: \(h_T/\varepsilon^2\to0\), where h denotes the **rescaled** physical page depth, i.e. actual physical depth divided by \(\varepsilon\).

The option \(x_T=t\) is impossible. View T's raw input and J's reflected input in the same anchor plane; both have flipped H signs. Their common limiting longitude is \(0<t<1\), and their cubic normalized ordinate difference has limiting magnitude \(d_J>0\). In the anchored relative determinant expansion, the two determinants divided by \(\varepsilon^2\) tend to the ordinate difference times t and \(t-1\), respectively. Thus the H squared gap minus the ordinary input square is strictly negative for small \(\varepsilon\). But its exact book gap exceeds that ordinary square by \(4h_T h_J>0\), since both anchor inputs are below the spine and the corresponding labels are in different pages. Contradiction. Hence T shares r with B,S. All three input ordinates divided by \(\varepsilon^2\) tend to \(\ell(r)\ne0\), all three use the flipped H branch, and all three have positive rescaled depths h_i which are \(o(\varepsilon^2)\).

## Relative metric and p-feed control inside the cluster

Use reflected inputs \(R_B,R_S\) and raw input \(R_T\). These three points now all lie on the below-spine side of the ordinary A chart. For a point \(R=(x,u)\) in that chart let h(R) be its signed depth counted positive below the spine (this is an affine function). The spine slope is \(O(\varepsilon^2)\). Write \(E(R_1,R_2)\) for rescaled squared H distance in the common flipped transfer, minus ordinary squared Euclidean input distance. It equals the unflipped common-sign defect. If
\[
 \Gamma=|\Delta u|+\varepsilon^2|\Delta x|
\]
for two inputs within this cluster, then the anchored expansion gives
\[
 |E|\le C\varepsilon^2\Gamma^2,\qquad
 |\partial_{x_2}E|\le C\varepsilon^4\Gamma,\qquad
 |\partial_{u_2}E|\le C\varepsilon^2\Gamma .
\tag{3}
\]
For the derivative bounds, the leading determinant factors have size \(O(\Gamma)\), horizontal derivatives \(O(\varepsilon^2)\) and vertical derivatives \(O(1)\). The remainder after removing that leading \(\varepsilon^2/3\) product is \(\varepsilon^4\) times an analytic combination of \((\Delta x)^2,\Delta x\Delta u,(\Delta u)^2\). Its respective coefficients are \(O(\varepsilon^4),O(\varepsilon^2),O(1)\) as in the diagonal-quadratic lemma; horizontal derivatives preserve these orders and vertical derivatives reduce the vanishing-in-ordinate order by at most one. This gives remainder derivatives \(O(\varepsilon^6\Gamma)\), \(O(\varepsilon^4\Gamma)\). For instance \(\Gamma^2=O(\varepsilon^2\Gamma)\) uniformly in this cluster, and \(|\Delta x|\) is bounded. This proves (3), including on straight interpolation between cluster points. Exact book wires of these three labels require
\[
 E(R_i,R_j)=4h_i h_j,
\tag{4}
\]
because they represent different literal pages and both inputs are on the same (below-spine) side.

In the same chart define the smooth corrected p-feed residual
\[
 \Xi(R)=d_H(P,\Phi_-(R))^2/\varepsilon^2-|p-R|^2-4h_p h(R).
\]
Here p is the normalized folded reference, \(h_p>0\) its depth, and \(\Phi_-\) is the exact signed H transfer, in physical H metric. The subtraction makes \(\Xi\) the p-to-**outside page** residual for the reflected image of R in the raw p chart: the actual reflection adds \(4h_p h(R)\). Therefore
\[
 \Xi(R_B)=\Xi(R_S)=0,\qquad \Xi(R_T)=-4h_p h_T .
\tag{5}
\]
In the variables \((x,U=u/\varepsilon^2)\), the leading factor is \(\Xi/\varepsilon^2\to2 v\eta(x)\) in C¹, as in the flipped case of the relative slope calculation. Thus \(\partial_x\Xi/\varepsilon^2\to2v\eta'(r)\ne0\) uniformly near the cluster. We need the sharper bound \(\partial_u\Xi=O(\varepsilon^2)\), not merely convergence of the U derivative. Indeed the actual reflected-raw derivative with respect to u is \((O(\varepsilon^2),-1+O(\varepsilon^4))\), since the spine slope is \(O(\varepsilon^2)\). The flipped H input derivative is \((O(\varepsilon^2|u|),-1+O(\varepsilon^2))\), its rescaled position differs from the reflected raw comparison by \(O(\varepsilon^2)\) on this cubic patch, and H exact squared distance has gradient differing from Euclidean squared distance by \(O(\varepsilon^2)\). The reference P differs from p by \(O(\varepsilon^2)\). The two direct squared-feed derivatives therefore cancel at leading order, proving the bound even when some scaled depths vanish faster.

By (5) and integration along B–S, \(|\Delta x_{BS}|=O(|\Delta u_{BS}|)\). The exact signed normal relation \(h_i-h_j=-n_x\Delta x-n_y\Delta u\), \(n_x=O(\varepsilon^2),n_y\to1\), now gives \(\Delta u_{BS}=-(h_B-h_S)(1+o(1))\) and \(|\Delta x_{BS}|+|\Delta u_{BS}|=O(|h_B-h_S|)\). Equal depths would imply coincident inputs and zero H gap, forbidden by (4) with positive finite depths. The leading determinant compares to \(\Delta u^2\) with coefficient \(K=r(r-1)/3\) because the common ordinate is \(O(\varepsilon^2)\) and \(\Delta x=O(\Delta u)\). By (4), K must be positive, so r lies outside \([0,1]\). Put \(h_>=\max(h_B,h_S)\), \(h_<=\min(h_B,h_S)\). The exact B–S equation gives
\[
 \frac{h_<}{h_>}\sim \frac{K}{4}\varepsilon^2 .
\tag{6}
\]

For a T–i cluster pair, integrate (5) instead to get \(|\Delta x_{Ti}|\le C(h_T/\varepsilon^2+|\Delta u_{Ti}|)\). Its normal relation then gives
\[
 \Gamma_{Ti}\le C(h_T+h_i).
\tag{7}
\]
Apply (3) to \(E(R_T,R_B)-E(R_T,R_S)\), integrating the second argument along B–S. The right side in (4) gives \(4h_T(h_B-h_S)\), and (3),(7) bound its magnitude above by \(C\varepsilon^2(h_T+h_B+h_S)|h_B-h_S|\). Divide the nonzero depth difference: \(h_T=O(\varepsilon^2 h_>)\). For T versus the larger-depth exterior, the refined coordinate comparison gives \(|\Delta x|=O(h_>)\), \(\Delta u^2\sim h_>^2\). Its exact determinant then gives \(h_T/h_>\sim(K/4)\varepsilon^2\), so \(h_T/h_<\to1\) by (6). Finally the T-to-smaller exterior exact product in (4) is comparable to \(h_<^2\), whereas (3),(7) bound its defect by \(C\varepsilon^2(h_T+h_<)^2=o(h_<^2)\). This contradiction excludes the three-site cluster and finishes the stated subtype.
