# A six-mark diagonal partial: 14 of the 15 distances exactly

Retain the hyperbolic center, the four signed unit axis marks, and a diagonal mark at radius \(r\) and angle \(\pi/4\) to the positive axes. At each of \(r=.01\) and \(r=.25\), **one** tensor spectral point realizes 14 of the 15 target distances exactly. The remaining diagonal-to-\(Y_-\) distance is strictly too short. This is a positive partial realization, not a solution of the six-mark problem.

## The planar gates and five point tails

In one priced right-angled plane put the old gates at \(\pm t_x e_x,\pm t_y e_y\). Write \(L=h(1,1)\) and \(k=2-L\), and set
\[
 t_y=\frac{k(t_x-k/2)}{t_x-k}.
\]
Attach positive point tails of lengths \(1-t_x\) at both X gates and \(1-t_y\) at both Y gates. The mixed axis wires then cost \(L\) and all other old distances are exact.

Write \(H_\pm\) for the hyperbolic diagonal distances to the signed unit ends and \(b_\pm=r+1-H_\pm\). Put \(B=b_++b_-\), \(C=b_+^2+b_-^2\) and let
\[
 \rho=\frac{t_x B-C/2}{2t_x-B},\qquad
 A(b,t)=1-b/\rho-b/t+\frac{b^2}{2t\rho}.
\]
Choose \(v_x=A(b_-,t_x)\), \(v_y=-A(b_+,t_y)\). For the two stated radii the [directed Q54 checker](../experiments/check-r118-fourteen-of-fifteen.mjs) brackets a root of \(v_x^2+v_y^2=1\) by opposite signs, with \(t_x,t_y\in(0,1)\), \(0<\rho<r\), and all required unsquared lengths positive throughout the root brackets. Make the diagonal gate \(Q=\rho(v_x,v_y)\) and attach a fifth point tail of length \(r-\rho\) at \(Q\).

Indeed \(A(b_+,t_x)+A(b_-,t_x)=0\) by the defining equation for \(\rho\). For \(X_+,X_-,Y_+\), squaring the desired planar lengths \(t_x+\rho-b_+,\ t_x+\rho-b_-,\ t_y+\rho-b_+\) gives precisely the three stated coordinate equations. Positivity allows unsquaring. The five point attachments use [Grenfell's point-gluing theorem](https://hexagonmath.org/pdf/2612.03435v1#page=21) on the same genuine Euclidean price system. Each attachment preserves previously selected prices and adds its length to any wire crossing that endpoint; the statement is therefore about one spectrum, not a collection of independent pair estimates.

The center-to-diagonal distance is exact since \(|Q|=\rho\). The only failed target is \(Y_-\): the replay bounds the shortfall between \(4.5810\cdot10^{-6}\) and \(4.5821\cdot10^{-6}\) at \(r=.01\), and between \(.0031830910\) and \(.0031830930\) at \(r=.25\).

## A one-portal repair cannot save the same planar coordinates

At \(r=.25\), the root bracket gives \(0<Q_x<t_x\) and \(Q_y>0\). Suppose we retained these gate coordinates and tail lengths and tried to fix only \(Y_-\) by a convex portal through \(O\). The outward supporting half-plane of the inflated \(Y_-\) ellipse strictly excludes \(Q\). Since the \(X_+\) wire must stay exactly direct, its chord from \(Q\) to \(t_xe_x\) must meet the portal, so that half-plane must contain \(t_x e_x\) as well as \(O\). It therefore contains their connecting segment. Yet the \(Q\)-to-\(Y_-\) gate chord crosses this connecting segment at \(x=Q_x t_y/(Q_y+t_y)\in(0,t_x)\), in the strict interior of the inflated ellipse. Contradiction. This excludes that isolated repair, not a fresh six-mark construction.
