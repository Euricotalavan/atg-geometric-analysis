# A genuine priced three-page block matches the full positive first jet at any noncollapsed hyperbolic cap

Fix \(A,B>0\), without requiring \(A=B\) or a small-curvature rescaling. Let
\[
 h(a,t)=\operatorname{arcosh}(\cosh a\cosh t),\qquad
 J=h(A,B),\quad u=h_a(A,B),\quad v=h_t(A,B).
\]
In one genuine priced Euclidean three-page book there are two actual unit-speed positive rays \(X_a,Y_t\) from a common O and a neighborhood of \((A,B)\) on which
\[
 d(X_A,Y_B)=J,\qquad
 \partial_a d(X_a,Y_t)\big|_{(A,B)}=u,\qquad
 \partial_t d(X_a,Y_t)\big|_{(A,B)}=v .
\]
All positive on-axis wires and distances to O are exact; in particular the three physical anchors \(O,X_A,Y_B\) have the exact hyperbolic cap wires. The whole local rectangular mesh is in one full spectral price in the field regime of R132. The wire error on that local box is \(O((|a-A|+|t-B|)^2)\), not zero in general. This is a local noncollapsed construction, not agreement of the full cap character with an arbitrary earlier witness or a procedure for assembling separate boxed charts into a cross.

## 1. A positive gradient configuration

Let \(\Delta(a,t)=h(a,t)^2-a^2-t^2\). The strict inequalities needed below follow directly from hyperbolic differentiation. At \(a,t>0\),
\[
 h_a=\frac{\sinh a\,\cosh t}{\sinh h}\in(0,1),\quad
 h_a^2=1-\frac{\sinh^2t}{\sinh^2h},\quad
 h_{aa}=\frac{\cosh h\,\sinh^2t}{\sinh^3h}.
\]
Hence
\[
 \Delta_{aa}=2\frac{\sinh^2t}{\sinh^2h}(h\coth h-1)>0
\]
and analogously \(\Delta_{tt}>0\). Since \(\Delta(0,t)=\Delta(a,0)=0\), strict convexity gives \(A\Delta_a>\Delta,\ B\Delta_t>\Delta\), with derivatives at the prescribed cap and \(\Delta=\Delta(A,B)\). In particular
\[
 S:=Au+Bv-J=(A\Delta_a+B\Delta_t-2\Delta)/(2J)>0.
\]
Let \(u_\perp=\sqrt{1-u^2},\ v_\perp=\sqrt{1-v^2}\) and \(T:=A u_\perp+Bv_\perp>0\). Set
\[
 \theta=\arctan(S/T),\quad
 \alpha=\theta+\arccos u,\quad \beta=\theta+\arccos v,\quad
 H=\tfrac12\sqrt{S^2+T^2}>0.
\]
Here \(\alpha,\beta\in(0,\pi/2)\). For example, \(\tan\theta<u/u_\perp\) is equivalent to \(B(v-u v_\perp/u_\perp)<J\), which follows from \(v<1\) and \(J>B\). The same calculation for \(v\) uses \(J>A\).

## 2. Coordinates and true book metric

Use spine position \(x\) and nonnegative height \(y\) in each page. Put the common origin O at \((0,H)\) in page 0. Write \(P=\cos\alpha,\ U=\sin\alpha,\ Q=\cos\beta,\ V=\sin\beta\), all positive. Along the X ray its longitudinal coordinate is \(Pa\), and it first has height \(H-Ua\) in page 0, then height \(Ua-H\) in page 1 after crossing the spine. Along Y the coordinate is \(-Qt\), and its heights are \(H-Vt\) in page 0 then \(Vt-H\) in the distinct page 2. Each is a true arclength geodesic by unfolding its own pair of pages into opposite Euclidean halfplanes.

Initially compute the formal unfolded after-crossing separation vector
\[
 D(a,t)=(Pa+Qt,\,Ua+Vt-2H).
\]
The definitions of \(\theta,H\) ensure \(D(A,B)=J(\cos\theta,\sin\theta)\): the horizontal identity is \(\cos\theta(Au+Bv)-\sin\theta\,T=J\cos\theta\), and the vertical identity follows from \(2H=\sin\theta\,S+\cos\theta\,T\). The **formal** distance \(\|D\|\) at the cap consequently has derivatives \(\cos(\alpha-\theta)=u,\ \cos(\beta-\theta)=v\), before any claim that the endpoints really occupy pages 1 and 2.

To check that they do, expand
\[
 \|D(a,t)\|^2=a^2+t^2+c\,at-p\,a-q\,t+d,\quad
 c=2(PQ+UV),\quad p=4HU,\quad q=4HV,\quad d=4H^2 .
\]
Its matched value and derivatives imply \(\Delta=cAB-pA-qB+d,\ \Delta_a=cB-p,\ \Delta_t=cA-q\). Then
\[
 4H(UA-H)=pA-d=B\Delta_t-\Delta>0,\qquad
 4H(VB-H)=qB-d=A\Delta_a-\Delta>0.
\]
Thus both cap endpoints are truly beyond the spine on their distinct pages. This remains true on a neighborhood of the cap. In that neighborhood the actual book distance is exactly \(\|D\|\), because opposite-page unfolding uses the sum of their positive heights. This verifies the desired first jets without assuming the page signs in advance.

By [R132's genuine compatible three-page book theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R132-compatible-three-page-price-tangent.md), over the fixed finite prime fields admitted there the whole three-page book carries one compatible system of all physical tensor prices. Restrict that single system to the actual O and ray labels and all local stations at once. No page-spectrum matching, arbitrary interval amalgamation, or scalar averaging of independently chosen characters is used. The model can be realized inside a sufficiently large finite priced book chart as well by uniform geometric dilation of that chart, not by rescaling the hyperbolic target.

## 3. Approximation scope and the diagonal simplification

Both mixed functions are smooth near the cap and agree to first order, giving the quadratic local error by Taylor's theorem; the interval size and constant can be taken uniform for \((A,B)\) in a fixed compact subset of \((0,\infty)^2\) by continuity and the strictly positive crossing reserves. This block does not even match the second derivative in its own open page phase: the book's mixed squared function has \(\partial_{aa}=2\), while the target has \(2+\Delta_{aa}>2\) (and likewise in t). Along either one-coordinate variation the nonzero squared-distance second-order deficit is therefore genuine. Nothing about opposite signed rays or preservation of a preselected full anchor character follows from these positive cap wires. Different choices of cap generally give different book anchor characters.

For \(A=B\) set \(J(A)=h(A,A)=2\operatorname{arsinh}(\sinh A/\sqrt2)\). Differentiation gives
\[
 J''(A)=\frac{\sinh A/\sqrt2}{(1+\sinh^2A/2)^{3/2}}>0,\quad A J'(A)>J(A)
\]
since \(J(0)=0\). Then \(u=v=J'(A)/2,\ P=Q,\ U=V\), and the above formula reduces to
\[
 d(X_a,Y_t)^2=(a+t)^2-4HU(a+t)+4H^2
\]
near the symmetric cap. Its dependence only on \(a+t\) is a feature of this symmetric orientation, not an assumption needed for the nonsymmetric construction. The direct angle formula above works for every \(A,B>0\), including large asymmetries.

## 4. Why translating/rescaling the collapsing crosses is not an alternative

An isometry of the hyperbolic plane moving the common origin along one rail moves the perpendicular companion rail too. It does not change the X span measured from the intersection. An isometry preserving both full rails has to preserve their unique intersection. Thus a shift alone cannot enlarge the collapsing cap while retaining a common perpendicular cross.

If a common physical dilation \(\lambda_n\) makes shrinking original X lengths nonzero in a bounded displayed window, necessarily \(\lambda_n\to\infty\). The mixed distance at bounded displayed coordinates \(x,y\) then has squared value
\[
 \big[\lambda_n h(x/\lambda_n,y/\lambda_n)\big]^2
 =x^2+y^2+\frac{x^2y^2}{3\lambda_n^2}+O(\lambda_n^{-4})
\]
uniformly on compact \(x,y\) ranges, by the analytic even inverse of \(q\mapsto\cosh\sqrt q\). It tends to the flat Euclidean right-cross distance, strictly smaller than the curvature-\(-1\) target when both displayed coordinates are nonzero. The same applies after translating the common origin by hyperbolic isometry, since the formula is intrinsic. A bounded dilation instead leaves the X span collapsed. This explains why this cap's genuine local book model is built directly at the real \(A,B\) rather than obtained by a curvature-changing blow-up.
