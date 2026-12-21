# A nonlocal 25-wire eight-site fixture on the fixed exact seven

**Result.** The [R147 exact seven-site table](R147-seven-hyperbolic-points-in-four-euclidean-pages.md) in the four-page Euclidean book admits an eighth label \(E\), on the fourth page with \(D\), for which 25 of the 28 distances agree with those of eight distinct hyperbolic points. The four new exact wires are \(AE,BE,DE,P_-E\). The three remaining new wires \(P_+E,Q_-E,Q_+E\) are each strictly too long in the book. Each of the three new two-double unfoldings has a strict interior point. This is neither an exact eighth point nor an obstruction to existence elsewhere.

## Exact three-anchor lift

Use the fixed raw Euclidean coordinates of the R147 anchor chart: \(A=(0,0)\), \(B=(L,0)\), with \(D\) the raw coordinate of the fourth-page singleton. Let \(S\) be reflection across the actual book spine. The negative half-plane of this spine contains the raw coordinates of \(P,Q,D,E\), but they are separately registered on pages: \(P_\pm\) on the second, \(Q_\pm\) on the third, and \(D,E\) on the fourth. \(A,B\) belong to the first page. In the unfolding from the fourth page, \(A,B,D\) have their raw positions and \(P_\pm,Q_\pm\) have their \(S\)-reflected coordinates.

For a variable raw planar position \(e\), set \(a=|e|\), \(b=|e-(L,0)|\), and \(d=|e-D|\). Use the Lorentz form \(\langle u,v\rangle=-u_0v_0+u_1v_1+u_2v_2\). The old hyperboloid anchors are \(A_H=(1,0,0)\), \(B_H=(\cosh L,\sinh L,0)\), and \(D_H=(D_0,D_1,D_2)\), with \(D_2>0\) by the checker. The unique Lorentz vector satisfying all three anchor-cosh equations is
\[
 U_0=\cosh a,\qquad
 U_1=(\cosh L\,U_0-\cosh b)/\sinh L,\qquad
 U_2=(D_0U_0-D_1U_1-\cosh d)/D_2.
\]
Since \(U_0>0\), \(U\) represents the required point \(E_H\) precisely when \(f_0=U_0^2-U_1^2-U_2^2-1=0\). The fourth wire \(P_-E\) requires
\[
 f_1=\cosh|e-S(P_-)|+\langle P_{-,H},U\rangle=0.
\]
These are two scalar equations in the two raw coordinates of \(e\). The 21 old wires remain unchanged; the three anchor wires and the \(P_-\) wire add four. The construction uses a single book metric on all labels.

## Exact nested contraction and geometry

The standalone checker first reproduces the fixed R147 root with all 11 old variables in a radius-\(10^{-27}\) sup-norm box. It tests the old contraction, strict page occupancies, and absence of collinear triples. All old quantities in the new test are intervals from that same old enclosure. The proposed two-dimensional center is constructed by four rational midpoint steps with a rational preconditioner \(M\) proposed numerically at the initial literal seed; no proof bound relies on the proposal steps. The checker verifies \(\|I-MDf\|_\infty<7.48\cdot10^{-9}\) throughout the final radius-\(10^{-12}\) box and \(\|Mf(\mathrm{center})\|_\infty<5.1\cdot10^{-14}\). The derivative bound at the center also implies \(M\) is invertible. Therefore \(e\mapsto e-Mf(e)\) contracts the box into itself and produces the exact root.

The root lies in the box centered at \((3.89598283821031391125\ldots,-0.25320085406918943685\ldots)\). Its fourth-page depth exceeds \(2.38\), and its same-page arm satisfies \(DE>2.42\). The Lorentz determinants of all 21 triples involving \(E\) have absolute value greater than \(0.2827\). Together with the R147 controls, all eight labels are distinct and no three are hyperbolically collinear. The three unmatched positive cosh residuals exceed \(0.8587,\ 10.2637,\ 4.2296\), in order \(P_+,Q_-,Q_+\); monotonicity gives the error direction.

For each old double segment \(ab\), unfold it against \(DE\) in the fourth-page view. The orientation determinants \(\operatorname{orient}(a,b,D)\) and \(\operatorname{orient}(a,b,E)\) have strictly opposite signs, while \(\operatorname{orient}(D,E,a)\) and \(\operatorname{orient}(D,E,b)\) have the same strict sign. Thus the supporting line of \(ab\) cuts the open segment \(DE\) outside \(ab\), and the line of \(DE\) misses \(ab\). Equivalently, one endpoint of \(ab\) is strictly interior to the triangle formed by its other endpoint and \(D,E\). This verifies the strict concave alternative in all three new unfolded quartets. It does not close another wire.

Replay the [exact interval checker](../experiments/check-r149b-fixed-seven-25wires-q54.mjs) with `node experiments/check-r149b-fixed-seven-25wires-q54.mjs` from the repository root.
