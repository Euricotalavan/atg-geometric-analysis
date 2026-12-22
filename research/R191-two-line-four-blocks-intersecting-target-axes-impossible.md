# Intersecting target axes are impossible in the two-collinear-block branch

**Theorem.** An exact curvature-\(-1\) H² eight-point table in four open Euclidean book double pages, made of two distinct true collinear blocks of four, cannot have intersecting supporting geodesics for its two blocks. Thus the residual two-line case of the [intrinsic bilinear chart theorem](R191-two-collinear-four-blocks-intrinsic-bilinear-book-chart.md) requires disjoint target lines (ultraparallel or asymptotic). This is an all-scale restriction; no exact existence or general no-eight is claimed for the disjoint case.

The [collinear-page segregation theorem](R191-collinear-page-segregation-in-exact-hyperbolic-books.md) identifies two exclusive open pages for each block. In each block its ordered four true signed arclength positions split into the two consecutive page pairs. Its virtual native spine cut lies strictly in the middle gap. We use such coordinates \(t,u\) with the native virtual cuts initially chosen at zero, and use the exact notation \(q=m_A m_B>0\), \(p=-k_Ak_B\) from the bilinear chart.

## 1. Extrapolation forces the intersection outside both marked spans

Assume that the two true lines meet at O, with signed arclength coordinates \(t_*,u_*\). O is not a named label: otherwise one of the two distinct blocks would have four marks on its own line plus this fifth mark from the other block, contrary to the at-most-two-native-pages segregation and the double-page counts.

First O cannot lie strictly between the two labels of any one active native page pair on either line. If one A page pair straddled O, at least one of the two opposite B page pairs lies on one true ray from O (their two active intervals on the B line are disjoint). The nearer B site of that pair is then strictly inside the true hyperbolic triangle formed by the A pair and the farther B site: in the actual Klein model, the ray from that triangle vertex meets the interior of its opposite side at O, and the nearer site is interior to that radius. The required union of these two page pairs would give a forbidden Euclidean planar interior-mark quartet by the [strict comparison test](R191-interior-hyperbolic-marks-obstruct-hilbert-and-book-masks.md).

Fix a named B site \(B(u)\ne O\). Along the true A line, the function
\[
       t\longmapsto d_H(A(t),B(u))^2-t^2
\]
is strictly convex: its true Fermi distance satisfies \(D''=(1-D'^2)\coth D\), \(1-D'^2>0\) because the point is outside the line. Hence the second derivative after subtracting \(t^2\) is \(2(1-D'^2)(D\coth D-1)>0\). In the native book, extend the true folded A line rays along their full pure pages, with the same signed parameter t and virtual cut zero. The function \(d_{\rm book}(A_{\rm native}(t),B_{\rm native}(u))^2-t^2\) is affine on each sign halfline, by the exact native squared-distance formula in the bilinear theorem. At the two marked endpoints of the A page containing \(t_*\) on its native **sign side**, this affine function equals the hyperbolic function by the exact rows. The point \(t_*\) is outside their closed active interval by the preceding paragraph and absence of named O; if \(t_*=0\), use either side. Strict convexity therefore gives the strict extrapolation
\[
         (u-u_*)^2=d_H(O,B(u))^2
                   >d_{\rm book}(A_{\rm native}(t_*),B_{\rm native}(u))^2
        \tag{1}
\]
for every named B site, regardless of the sign choices or width of each active pair.

After subtracting \(u^2\), the left side is affine in u. At fixed \(t_*\), the right side minus \(u^2\) is convex in u: (1) of the chart theorem makes it affine plus \(2q|t_*|\,|u|\) (if \(t_*=0\) this is just affine). If \(u_*\) lay in the marked B span, interpolate the strict inequalities from two actual B labels on either side to \(u_*\); convexity on the native side yields \(0>d_{\rm book}(A_{\rm native}(t_*),B_{\rm native}(u_*))^2\), impossible. So O lies outside the marked B span. Interchange A and B for the same conclusion on A.

## 2. Mixed Hessian excludes the remaining intersecting-rays case

Now reorient the two true lines from O so that all named coordinates \(t,u\) measured from O are positive (unlike the temporary cut-based coordinates of §1). Their rays meet at angle \(0<\phi<\pi\). For \(D=d_H(A(t),B(u))>0\), the genuine cosine law gives
\[
 \cosh D=\cosh t\cosh u-\cos\phi\,\sinh t\sinh u,\qquad
 1-D_t^2=\frac{\sin^2\phi\,\sinh^2u}{\sinh^2D}.
\]
Consequently
\[
 \partial_{tt}D^2-2=2\sin^2\phi\,\sinh^2u\,G(D),\qquad
 G(x)=\frac{x\cosh x-\sinh x}{\sinh^3x}>0 .
\]
For all \(x>0\), \(-2<G'(x)/G(x)<0\). For the upper sign, the numerator of \(G'\) has the sign of \(3\sinh x\cosh x-x(3+2\sinh^2x)\), whose negative has positive derivative \(4\sinh x(x\cosh x-\sinh x)\) and is zero at zero. For the lower sign, the derivative of \(e^{2x}G(x)\) has the sign of
\[
 P(x)=e^{4x}+(4-8x)e^{2x}-(4x+5).
\]
For example this follows by writing \(G=4z[x-1+(x+1)z]/(1-z)^3\), \(z=e^{-2x}\). Since \(P(0)=P'(0)=0\) and \(P''(x)=16e^{2x}(e^{2x}-1-2x)>0\), the lower sign is strict. With \(|D_u|\le1\), the actual derivative in u of the positive \(\partial_{tt}D^2-2\) is strictly positive: its logarithmic derivative is \(2\coth u+(G'(D)/G(D))D_u>0\). Therefore \(\partial_{ttu}D^2>0\) for \(t,u>0\), and symmetrically \(\partial_{tuu}D^2>0\). The mixed Hessian \(\partial_{tu}D^2\) is strictly increasing in both true ray coordinates.

Now the native lower/lower and upper/upper signed rectangles (two named endpoints in each page) have the **same** mixed bilinear coefficient \(2(p+q)\) in the exact squared cross rows. Translating the true origins from the native cuts to O leaves mixed divided differences invariant; choose the native positive sides as the larger coordinate pairs in the now oriented true lines. For each rectangle the mixed two-point divided difference of the true \(D^2\) equals the average of its smooth \(\partial_{tu}D^2\) over that actual rectangle, by iterated integration. Every location of the upper/upper rectangle has both coordinates strictly larger than every location of the lower/lower rectangle, since the four labels on each line are distinct and pair intervals disjoint. Strict monotonicity makes their averages different, contradicting the common native coefficient. This proves the exclusion of intersecting target geodesics.


## 3. Upgrade: asymptotic target lines are also impossible

A simpler bound used here and below is
\[
        0>G'(x)/G(x)>-2\tanh x>-2,\qquad x>0.
\]
Indeed, with \(z=\tanh x\), the function \(G(x)\cosh^2x=(\operatorname{artanh}z-z)/z^3=1/3+z^2/5+z^4/7+\cdots\) is strictly increasing; take its logarithmic derivative. This and the already checked \(G'<0\) give the stated bounds.

For two distinct asymptotic target lines put their shared ideal endpoint at infinity in upper-half-plane coordinates. They are two vertical lines at finite horizontal separation \(d_0>0\). On both take true signed arclength increasing **away** from the shared ideal endpoint, with heights \(e^{-t},e^{-u}\) (origins chosen at equal height 1). Write \(a=d_0^2/2>0\). The exact cosine is
\[
 C=\cosh D=\cosh(t-u)+a e^{t+u},\qquad C^2-C_t^2-1=2a e^{2u}.
\]
It follows that
\[
                  \partial_{tt}D^2-2=4a e^{2u}G(D).
\]
This is positive, with u-logarithmic derivative \(2+(G'/G)D_u>0\) at **every** real \(t,u\), since \(|D_u|\le1\) and \(-2<G'/G<0\). The same calculation with t,u interchanged gives the other mixed partial. Therefore the mixed Hessian again strictly increases in both ordered arclength coordinates on the whole product of the two lines. Choose the native sign ordering with each larger coordinate pair positive. The lower/lower and upper/upper rectangular mixed divided differences would have to be equal by the native bilinear formula, but their averages of this strict mixed Hessian are strictly ordered. Contradiction. This handles arbitrary signed origins, orientations, and placements relative to a chosen height; no finite intersection argument is used for these axes.

## 4. A separate ultraparallel same-corresponding-ray gate

If the true lines are ultraparallel, let their positive separation be \(\Delta\), and start each arclength coordinate at its true common-perpendicular foot. Orient their tangents correspondingly, meaning that the true parallel transport along the common perpendicular sends one positive tangent to the other. The statement here has the additional restriction that **both whole marked blocks lie on corresponding closed rays**: in these related orientations all t,u are nonnegative, or all are nonpositive. In the latter case reverse both. This branch is impossible as well.

In hyperboloid coordinates take the two feet \(O=(1,0,0)\), \(O'=(\cosh\Delta,\sinh\Delta,0)\), and their shared parallel tangent \((0,0,1)\). Then
\[
 C=\cosh D=\cosh\Delta\cosh t\cosh u-\sinh t\sinh u,\qquad
 \partial_{tt}D^2-2=2\sinh^2\Delta\,\cosh^2u\,G(D).
\]
Its u-logarithmic derivative is \(2\tanh u+(G'/G)D_u\). If \(D_u<0\), this is positive for \(u\ge0\). If \(D_u\ge0\) and \(u>0\), use
\[
 \tanh D\,D_u=C_u/C
      =\tanh u-\frac{\sinh t}{C\cosh u}\le\tanh u
\]
and the strict lower bound \(G'/G>-2\tanh D\) to obtain positivity (when \(D_u=0\), \(2\tanh u>0\) suffices). The same argument for t shows both strict mixed partials on the positive quadrant. Points at foot coordinates zero only lie on its boundary, and comparing the averages over the two genuine marked rectangles is still strict: each has positive side lengths and the inequalities are strict between positive interior coordinates. So the usual mismatch with the equal native same-side mixed coefficients applies.

The remaining two-line branch has genuinely ultraparallel axes and does **not** lie on such two corresponding closed rays: opposite-ray placements or one/both marked spans straddling their respective perpendicular feet have not been excluded. No blanket nonexistence is claimed for those layouts.
