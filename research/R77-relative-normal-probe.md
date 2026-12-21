# R77: A normal probe extends the opposite \(Y\) ray, but misses both seam endpoints

Use the finite-prime-field spectrum underlying [R75](R75-offspine-six-mark-realization.md), with \(O\), the old \(X\) axis, and positive \(Y\) ray, including its existing end tail. A relative free-copy construction preserves this entire old finite price system and adds a new \(Y_-\) of radius \(1\) with distances \(2,3\) to \(Y_+,\widehat Y_+\), respectively. In this same construction, however, the distances to \(X_-,\widehat X_+\) are strictly too short for the desired seven-mark hyperbolic table. Thus the normal-probe technique solves the local opposite-ray requirement, not the intrinsic short-seam gluing of [R76](R76-seven-mark-positive-length-seam.md).

## A free normal copy while retaining the old full prices

Keep the actual finite R75 price system (not an arbitrary spectral point with the same six-site wires), built in a sufficiently large copy of its book so there is room for the following auxiliary sites. Let \(P\) be the Euclidean plane obtained by unfolding the page of \(O\) with the page entered by positive \(X\). Here and below only a bounded planar part is used. Let \(x,y\) be the respective unit initial directions of \(X_+\) and \(Y_+\) at \(O\), using the Euclidean chart in which \(O\) is an interior point. They have inner product \(k>0\) from R75. Set \(n=(y-kx)/\sqrt{1-k^2}\). Use the **uncapped** straight line through \(O\) in direction \(x\) in \(P\); past an old gate this line is not the old terminal tail. For \(R=2\), take controller endpoints \(A=O-Rx,\ B=O+Rx\), and the probe \(N=O+Rn\) in \(P\). The core can be scaled to include these finitely many sites without changing physical prices of their local coordinates.

We use [Chessa, Theorem 1, Proposition 7, and Lemma 11](https://hexagonmath.org/pdf/2612.04680v1) on this augmented finite old price system and controller \(\{A,B\}\). In this application the canonical controller hull is the geodesic \([A,B]\), and the probe is distance \(R\) from it. These results yield one genuine point retaining the old price system, with a formal copy \(N'\) whose distances to \(A,B\) are the same as those of \(N\), and with \(d(N,N')=2R\) in the same physical units. The hypotheses do not require the old system to be planar: only the controller hull and the indicated probe distance are used. The scale of the selected point need not be the old list's normalized scale; the comparison uses physical prices.

The CAT(0) midpoint inequality on \([A,B]\) gives \(d(O,N')\le R\), and \(d(N,N')=2R\) forces equality and makes \(O\) the midpoint of \(NN'\). In fact \(A,B,N,N'\) span a flat square. For example at \(O\) each angle between a direction of \(AB\) and a direction of \(NN'\) is bounded above by \(\pi/2\) by comparison; opposite ray directions and the angle triangle inequality force equality. Applying the flat triangle lemma on each side gives the square, as in [R58](R58-five-site-test-for-three-page-book.md). Its old triangle is the same old filled triangle by uniqueness of geodesics and hull identification. In particular, a sufficiently short positive \(Y\) segment at \(O\) is inside it and points in the old direction \(y=kx+\sqrt{1-k^2}\,n\).

## The new ray and its unwanted shortcuts

Put \(Z=O-ty\) in the opposite triangle of the square; in this expression the perpendicular direction is the new normal, opposite the old \(n\). Here \(t\) is the R75 negative \(X\) cap parameter. The square contains this point: \(t(k+\sqrt{1-k^2})<\sqrt2<R\). The ray to \(Z\) begins opposite to the old \(Y_+\) germ, so its concatenation through \(O\) with either old positive \(Y\) segment is a local geodesic and hence a geodesic. Attach one true point tail of length \(1-t\) to \(Z\), with endpoint designated \(Y_-\). This preserves all the old prices and makes the distances from \(Y_-\) to \(O,Y_+,\widehat Y_+\) equal \(1,2,3\).

In fact \(d(Y_-,X_+)=1-t+\sqrt{1+t^2+2kt}=L\) is also exact in the square. But all of the old **uncapped** axis gates \(-t,x\) from R75 belong to the square diagonal \(AB\), since \(0<t<1<x<2=R\). The old shorter routes through those coordinates give
\[
 \begin{aligned}
 d(Y_-,X_-)&\le 2-2t+\sqrt{2t^2-2kt^2},\\
 d(Y_-,\widehat X_+)&\le 3-t-x+\sqrt{t^2+x^2+2ktx}.
 \end{aligned}
\]
The first is strictly below \(L\): in R76 the exact distance is attained with the negative seam endpoint at cap \(z<t\), and \(2-t-s+\sqrt{t^2+s^2-2kts}\) strictly decreases in \(s\ge0\). To see \(z<t\) without relying on its decimal value, the R75 certified ranges \(t\in(0.9592,0.9608)\), \(k\in(0.1295,0.1301)\) give \(2-2t+t\sqrt{2-2k}<1.36<L\). The second upper bound is strictly below \(J\) because its value at \(x=y_{\rm cap}\), the positive \(Y\) gate radius in R75, is exactly \(J\), the expression strictly decreases in \(x\), and the R75 certificate gives \(x>y_{\rm cap}\).

Exactly 19 of the 21 target wires are matched: the 15 old wires and four of the six distances from the new mark. The defect is therefore structural for this long-square probe: it makes a shortcut available through each old gate which the shorter intrinsic seam of R76 deliberately excludes. Matching the whole short-seam price system and protecting the two corresponding endpoint lower bounds remain separate problems. This is a positive partial extension, not a realization of the exact seven or nine marks.

## A short asymmetric controller avoids the two forced shortcuts

There is also an actual spectrum joining the old chart to the **specific short-seam triangle** of R76, with the two required endpoint lengths as upper bounds. This is weaker than intrinsic gluing. Take controllers \(A=O-zx,\ B=O+y_{\rm cap}x\) directly from the R76 seam. Use the actual folded triangle apex
\[
 V=O-tk\,x+t\sqrt{1-k^2}\,n
\]
as the single physical probe in the old unfolded plane \(P\). Its projection \(Q=O-tk\,x\) belongs to the interior of the seam: \(z>tk\) follows from the R76 monotone equation for \(z\), whose left side at \(z=tk\) is \(2-t(1+k)+t\sqrt{1-k^2}>L\). Here the published interval checks give \(k<0.131\), \(t<1\), and \(L<1.514\). The endpoints really are in the old **uncapped** core: \(y_{\rm cap}<x_{\rm cap}\) follows from R75's gate brackets, and \(z<t\) from the same monotone equation evaluated at \(z=t\).

Use Chessa with \(\{A,B\}\) and one formal copy \(V'\). It gives the matched distances to \(A,B\) and \(d(V,V')=2h_0\), with \(h_0=t\sqrt{1-k^2}\), preserving the old price system. The squared-distance inequality along \(AB\) gives \(d(Q,V')\le h_0\), hence equality and the midpoint relation from \(d(V,V')=2h_0\). Each of the four comparison angles at \(Q\), between a direction to \(A,B\) and one to \(V,V'\), equals \(\pi/2\). Their actual angles are bounded above by these values, and opposite ray directions force equality. The four triangles at \(Q\) are flat. The two triangles with diagonals \(AB\) and \(VV'\) as bases are also flat by the same altitude equality; in particular the angle sum of the quadrilateral \(A,V,B,V'\) is \(2\pi\). The flat quadrilateral theorem ([Bridson–Haefliger II.2.11](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=204)) identifies its entire convex hull with the reflected Euclidean kite. This identifies the new full triangle prices with the old reflected chart (which is the R76 triangle's prescribed physical prices). The full Euclidean triangle used as a stand-alone piece in R76 may, for this comparison, be priced by that actual inherited Euclidean restriction.

The new altitude position is exactly \(V'=O-ty\) in the reflected planar coordinates, where \(y\) is the positive \(Y\) unit direction at \(O\). As \(O\) is internal to the seam, the same local antipodal-germ argument applies without any assumption about prices outside the kite. After adding one tail of length \(1-t\) at \(V'\), the 19 exact wires survive. The two seam endpoints now give the correct target **upper** bounds to \(X_-\) and \(\widehat X_+\), respectively \(L,J\). The long-square shortcuts are no longer furnished by the guaranteed kite.

This is actual joint pricing of the old system and the intended short triangle plus its tail, but not an isometric convex-segment amalgam: the common point can still have shorter routes to old marks *outside* the controller. The two endpoint lower bounds remain open. No full Lean formalization is claimed.

There are rigorous lower bounds even without an endpoint theorem. On the old full line segment, \(F(s)=d(V',X_s)^2-s^2\) is convex by the CAT(0) squared-distance inequality. On the short flat seam its exact value is \(t^2+2kts\). Extending that affine supporting bound outside the seam and then adding the new tail gives
\[
 1-t+\sqrt{1+t^2-2kt}\ \le\ d(Y_-,X_-)\ \le L,
 \qquad
 1-t+\sqrt{4+t^2+4kt}\ \le\ d(Y_-,\widehat X_+)\ \le J.
\]
These bounds do not collapse to equality. A future finite sufficient test is to mark two points at the same small distance \(\varepsilon\) from each seam endpoint, one on the attached gate's segment and one on the old exterior \(X\) segment. A single lower bound \(4\varepsilon\) on the sum of the two resulting cross wires forces both to equal their upper bound \(2\varepsilon\). Then the two local continuations through each endpoint would be geodesic, hence so would the two long ones. This is a geometric reduction, not an available spectral lower bound.
