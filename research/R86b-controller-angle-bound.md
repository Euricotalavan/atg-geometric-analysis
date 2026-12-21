# R86b — A positive angle is not necessarily large enough

This note limits the symmetric folded two-plane registration in [R86](R86-polygon-controller-seed.md), even allowing an arbitrary convex controller containing the seam \(AB\). It does not rule out other full price points or establish that a third radius is impossible in general.

Retain the exact radii \(1,2\) distances and both axial gate equalities of R86. Write \(L=h(1,1), H=h(2,2), J=h(1,2)\), use \(A=(0,0)\), \(B=(tL,0)\), and retain R86's symmetric folded coordinates for the \(Y_1\) point \(P\) and the \(X_2\) point \(U\). The route through \(A\) is always available; since it strictly decreases with \(t\) and equals \(J\) at \(t_J\), any exact fit requires \(t\le t_J\).

Put \(x=L/2,\ b=\sqrt{1-x^2},\lambda=2-t,\ q=(H-tL)/(2\lambda)\). The unrestricted flat \(U\)–\(P\) distance \(\sigma\) is a lower bound on the detour, and satisfies
\[
 \sigma(t)^2=((H+L)/2)^2+\left((t-1)b+\lambda\sqrt{1-q^2}\right)^2.
\]
The vertical term is positive and has derivative \(b-(1-xq)/\sqrt{1-q^2}<0\), since the difference of the squares of the compared positive terms after clearing the denominator is \((q-x)^2>0\). Thus \(\sigma\) decreases. Outward interval evaluation gives \(\sigma(1.339)>2.4445>J\) and \(\sigma(t_J)>2.44417\). Hence the exact geometry has \(1.339<t\le t_J\).

The geometry holds the axial gate \(A\) as a minimizer. By convexity of the controller, each portal \(p\) lies in the supporting half-plane \(\nabla F_O(A)\cdot(p-A)\ge0\), with \(F_O(p)=|O-p|+|p-U|\). Its Euclidean distance from \(U\) is at least the distance to that half-plane, \(\lambda\sin((\beta-u)/2)>.19\); here \(\beta=\arccos x>.71,\ u=\arccos q<.1,\ \lambda>.659\) on the stated \(t\) interval. A portal achieving the mixed distance \(J\) forms an ellipse with foci \(U,P\). Writing \(r=|U-p|\) and \(\gamma=\angle_U(P,p)\), the Euclidean cosine law gives
\[
 1-\cos\gamma=\frac{J-\sigma}{\sigma}\left(\frac{J+\sigma}{2r}-1\right)<.00138 .
\]
For the last inequality one can replace \(r\) by .19 and \(\sigma\) by 2.44417 (the expression is decreasing in \(\sigma\) while \(J>2r\); after replacing \(r\) this holds). Thus \(\gamma<.054\). The direction of the straight \(U\)–\(P\) chord is between the angles \(u,\delta\) of the two legs when \(u\le\delta\), and between them in the other order otherwise. Direct outward interval placement of these folded directions gives a difference from the axial bearing less than .034 throughout \(1.339<t\le t_J\). In total the angle \(\alpha\) between the two realized germs at \(U\) is less than .088.

If an outer point at radius \(R>2\) extends that axis, the opposite-ray angle triangle inequality and CAT(0) hinge comparison require
\[
 \cos\alpha\le
 \frac{h(1,R)^2-J^2-(R-2)^2}{2J(R-2)}
 <\frac{2+\log\cosh1}{J}<.996 .
\]
Indeed \(F(s)=h(1,s)^2-s^2\) is strictly convex and \(F(s)/s\to2\log\cosh1\), so its secant from 2 is below this limiting slope. On the other hand \(\alpha<.088\) gives \(\cos\alpha>1-.088^2/2>.996\), a contradiction.

The numerical thresholds are outward enclosures of the explicit hyperbolic distances and folded formulas above; two independent directed-interval calculations checked them. This obstruction uses the stated symmetric two-plane coordinates and exact axial gates, not merely the nine terminal distances. No Lean formalization is asserted.
