# An exact noncollapsing positive 2-by-2 cross in one curved two-plane bank

Let \(A,B>0\) be any fixed prescribed nonzero center magnitudes. There is a neighborhood of \((e,f)=(0,0)\) such that for every \(e,f>0\) in it, the five hyperbolic points consisting of the center and the two positive axis pairs \(X_{A-e},X_{A+e}\), \(Y_{B-f},Y_{B+f}\) have all ten distances exactly in **one** compatible physical price over a fixed finite prime field in the established planar-input scope. The chart is two Euclidean copies with one common **curved convex controller**, reselected for each pair of widths. It is not a pure spine book, serial bank cascade, a full signed cross, or a construction for unboundedly many grid rows in a fixed window. The result allows independent and arbitrarily unequal small widths \(e,f\).

## 1. Opposite transverse turns, exact cap value and first derivatives

Set
\[
 h(a,t)=\operatorname{acosh}(\cosh a\cosh t),\quad
 J=h(A,B),\quad u=h_a(A,B),\quad v=h_t(A,B),\quad
 \Delta(a,t)=h(a,t)^2-a^2-t^2.
\]
Use trial values \((j,p,q)\) near \((J,u,v)\), with \(0<p,q<1\). Write \(p_\perp=\sqrt{1-p^2},q_\perp=\sqrt{1-q^2}\) and
\[
 S=Ap+Bq-j,\quad T=A p_\perp-Bq_\perp,\quad
 \theta=\frac\pi2-\arctan(T/S),\quad
 \alpha=\theta+\arccos p,\quad \beta=\theta-\arccos q,\quad
 H=\sqrt{S^2+T^2}/2 .
\]
At the center of parameters, \(S>0\) since \(A\Delta_a>\Delta\) and \(B\Delta_t>\Delta\) by strict convexity of each one-coordinate \(\Delta\) from its zero endpoint. Here and below derivatives without written arguments are at \((A,B)\). Also
\[
 T=\frac{A\sinh B-B\sinh A}{\sinh J},
\]
where the equality to this expression, rather than a sign, is the relevant identity. The branch \(\theta=\pi/2-\arctan(T/S)\) is analytic through \(T=0\), since \(S>0\), and yields \(0<\theta<\pi\) and \(H>0\) for nearby trials. Unlike the same-turn first-jet book, no positivity of \(\cos\theta\) or requirement that both ray horizontal velocities point away from a common vertical line is imposed.

Choose rays in the two folded coordinate copies with a common origin \(O=(x_0,-H)\):
\[
 X_a=O+a(\cos\alpha,\sin\alpha),\qquad
 Y_t=O+t(-\cos\beta,\sin\beta).
\]
The identities
\[
 A\cos\alpha+B\cos\beta=j\cos\theta,\qquad
 A\sin\alpha+B\sin\beta-2H=j\sin\theta
\]
give the following real arm construction. Define
\[
 R=\frac{A\sin\alpha-H}{\sin\theta},\qquad
 R'=\frac{B\sin\beta-H}{\sin\theta},\qquad
 x_0=R\cos\theta-A\cos\alpha.
\]
Then \(R+R'=j\) and the cap endpoints are precisely
\(X_A=R(\cos\theta,\sin\theta)\), \(Y_B=R'(-\cos\theta,\sin\theta)\).
Before assuming their signs, the two algebraic expressions for \(|O|^2\) give
\[
 2SR=A^2-B^2-j^2+2Bjq,\qquad
 2SR'=B^2-A^2-j^2+2Ajp.
\]
At the desired jet these right sides are \(B\Delta_t-\Delta\) and \(A\Delta_a-\Delta\), strictly positive by the same one-coordinate convexity. Thus both cap endpoints are strictly above the tangent through the physical contact 0, and both true cap arms are nonzero. All these inequalities persist locally. The cap gradients with that contact are indeed \(p,q\), since \(\cos(\alpha-\theta)=p,\cos(\beta-\theta)=q\). 

For completeness, \(\Delta_{aa}=2(\sinh^2t/\sinh^2 h)(h\coth h-1)>0\) for \(t>0\), and likewise \(\Delta_{tt}>0\) for \(a>0\). The derivatives \(u,v\) are in \((0,1)\), and \(u_\perp=\sinh B/\sinh J,\ v_\perp=\sinh A/\sinh J\).

## 2. One actual convex curved seam tunes the mixed second derivative

Near the contact use the boundary \(y=g_\kappa(x)=-\kappa x^2/2\), with \(\kappa\ge0\). Extend it by its two tangent rays at small fixed \(\pm d\) to obtain a globally concave graph. Restrict its hypograph to a large fixed closed horizontal interval and to a sufficiently low bottom, giving a compact convex \(K_\kappa\) with positive diameter. For parameters in a small compact neighborhood of the chosen parameters below, \(x_0\) is bounded and \(H\) stays positive. Choose \(d\) small so that \(g_\kappa(x_0)>-H\) throughout; the tangent-line continuation tends uniformly to zero on each bounded interval as \(d\downarrow0\). Thus \(O\) lies strictly inside this **same shared physical controller**, not outside an extrapolated parabola.

For a folded coordinate point \(z=(x,y)\) set
\[
 F(a,t,z)=|X_a-z|+|Y_t-z|,\qquad
 \ell(a,t)=\min_{z\in K_\kappa}F(a,t,z).
\]
At \(a=A,t=B,z=0\), \(F_x=0,\ F_y=-2\sin\theta<0,\ F_{xx}=\sin^2\theta(1/R+1/R')>0\). The \(x\)-second derivative of the boundary objective equals \(F_{xx}-\kappa F_y>0\). The implicit function theorem yields a real smooth/analytic boundary minimizer on \(|x|<d\) for nearby parameters and \(a,t\). Indeed gradient stationarity means \(\nabla_zF=F_y(-g_\kappa'(x),1)\) with \(F_y<0\); the second vector is an outward supporting normal of \(K_\kappa\). Thus the gradient inequality for convex \(F\) makes that point a global minimizer over this actual compact controller. No virtual interface path or prior pricing is used. The minimized distance is analytic locally, \(\ell(A,B)=j,\ell_a=p,\ell_t=q\), independent of \(\kappa\).

At the cap, the usual scalar stationary-value derivative gives
\[
 \ell_{at}(A,B)=-\frac{F_{ax}F_{tx}}{F_{xx}-\kappa F_y}.
 \tag{1}
\]
Here \(F_{at}=0\) before minimization, because the two arms each depend only on one radius. At \(\kappa=0\) the boundary is locally horizontal, so reflect \(Y_t\) across its tangent line; the real chord crosses inside the horizontal boundary interval for small perturbations. In this unfolding the two derivatives of the separation vector have transverse components \(p_\perp\) and \(-q_\perp\) relative to the cap separation direction. It follows that
\[
 \ell_{at}^{\rm flat}(A,B)=-p_\perp q_\perp/j.
\]
This checks the sign in (1), in particular \(F_{ax}F_{tx}>0\). The target mixed derivative is
\[
 h_{at}(A,B)=-\frac{\sinh A\,\sinh B}{\sinh^3 J}
            =-u_\perp v_\perp/\sinh J.
\]
Since \(\sinh J>J>0\), it lies strictly between the flat mixed derivative and zero. At the target jet choose the strictly positive finite
\[
 \kappa_*=\frac{F_{xx}}{-F_y}\left(\frac{\sinh J}{J}-1\right).
\]
Then (1) is the exact target mixed derivative and its derivative with respect to \(\kappa\) is strictly positive. All folded cap reserves and actual mixed signs used above hold for this value and nearby. The pure second derivatives of the distance are not asserted to match the target. The opposite transverse turns are essential for this mixed rank; the same-turn symmetric cap instead has positive flat mixed derivative.

There is a sharp limitation on the full cap jet within this one-interface geometry. Once the mixed derivative is matched, the fraction of the flat Schur subtraction retained is \(Q=J/\sinh J\). The fixed-contact pure derivatives are \((1-u^2)/R,(1-v^2)/R'\), and the flat pure derivatives are \((1-u^2)/J,(1-v^2)/J\). Therefore
\[
 \ell_{aa}=(1-u^2)\left(\frac{1-Q}{R}+\frac QJ\right),\qquad
 \ell_{tt}=(1-v^2)\left(\frac{1-Q}{R'}+\frac QJ\right).
\]
The target pure derivatives are \((1-u^2)\coth J,(1-v^2)\coth J\). To match both would require
\(R=R'=(\sinh J-J)/(\cosh J-1)\); their sum \(J\) would give \(J=2\tanh(J/2)\), false for \(J>0\). In particular a regular \(C^2\)-convergent continuation on this exact cap geometry cannot simultaneously interpolate three nearby X and three nearby Y radii: univariate second divided differences and the mixed first divided difference would force the full Hessian in the limit, even with unequal shrinking widths. This condition is not a no-go for differently supported or degenerating interfaces.

## 3. Exact finite rectangle by normalized rows

Let \(E(a,t;j,p,q,\kappa)=\ell(a,t)-h(a,t)\), and evaluate at the four points \((A+\sigma e,B+\tau f)\), \(\sigma,\tau=\pm1\). Form the four signed sums divided respectively by \(4,4e,4f,4ef\), with sign weights \(1,\sigma,\tau,\sigma\tau\). They extend analytically across each of \(e=0,f=0\), e.g. by the integral of the relevant partial derivative over the corresponding centered interval(s); no comparability assumption on \(e,f\). At zero widths the four rows are \(E,E_a,E_t,E_{at}\), respectively. At \((J,u,v,\kappa_*)\) all vanish. In variables \((j,p,q,\kappa)\) the first three derivative rows are the respective coordinate rows, because \(\ell,\ell_a,\ell_t\) at the cap are exactly those coordinates. The last diagonal entry is the strictly positive \(\partial_\kappa\ell_{at}\) from (1). The analytic implicit function theorem therefore gives a nearby parameter tuple making the four normalized rows zero for every sufficiently small \(e,f\), on **one actual parabola per tuple**. At positive widths the signed transform is invertible, so the four genuine detour lengths equal the four target hyperbolic mixed distances.

## 4. Finite pricing and scope

Use one genuine compatible planar geometric price \(J_{\rm pl}\) over the chosen fixed finite prime field, with the previously checked planar reflection inputs. For any such tuple register \(O\), at least one other point of \(K_\kappa\), and the four actual minimizing contacts as shared planar labels in one finite controller \(S_0\subset K_\kappa\) of positive diameter. Each folded terminal is strictly outside \(K_\kappa\). The hull of \(S_0\) is contained in \(K_\kappa\) and contains the four minima, so minimizing through that finite hull gives the same four exact detours. The two finite planar pages have this controller and respectively the two \(X\)- and the two \(Y\)-terminals. Apply [Chessa v4 Thm. 23, §6, and Cor. 28](https://hexagonmath.org/pdf/2612.02196v4#page=26) with this single common finite controller and the same genuine \(J_{\rm pl}\) on both folded pages. These are simultaneous mixed-wire prescriptions; one selected physical price preserves both pure-page restrictions and realizes all four mixed distances. The four O-wires and two axial intra-page wires were Euclidean by the true unit-speed rays, hence remain exact. All ten distances use the target physical units, not a renormalization between rows. One may include any other finite test labels on the two actual sheets by including their mixed minimizers if one wants the same glued metric; production of the ten stated wires does not need an arbitrary compact-controller pricing axiom or gluing independently selected characters.

This is an exact small but genuinely noncollapsed positive grid, with independent X and Y widths near any \(A,B>0\), including equal cap magnitudes. At equality the two ray coordinates coincide after folding but they live in genuinely distinct page copies outside the controller. Their same-radius diagonal contacts generally move along the curved interface, so they are not the fixed-contact symmetric mirror case. It does not realize a prescribed arbitrary cap character, arbitrary-width or larger grids, opposite signed rays, a whole fixed-width hyperbolic subrectangle, or the complete cross. The proof requires only one convex planar-bank selection, not a serial chain. The literal same-turn symmetric even-interface version has a different obstruction: if the two diagonal profiles both use the same contact, their mean detour bounds the offdiagonal route from above, whereas \(h_{at}<0\) makes the hyperbolic offdiagonal strictly larger than that mean.