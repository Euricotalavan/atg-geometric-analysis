# Allowing the folded angle to vary does not rescue the equal-tail small diagonal

This strengthens the [centered convex-portal obstruction](R118-centered-diagonal-convex-portal-obstruction.md) for small radii in the same equal-tail host. Keep the four old gates at \(\pm te_x,\pm te_y\) and all old tails \(1-t\), with \(t=(2-h(1,1))/(2-\sqrt2)\). Require one convex portal \(K\ni O\). Now allow the diagonal tip to fold to **any** vector \(V=r u\), \(|u|=1\), not necessarily the centered in-plane direction. No such portal realizes the six marks for every sufficiently small choice of \(r\); more precisely there is an \(r_0>0\) such that no \(0<r<r_0\) works. The [directed check](../experiments/check-r118-any-folded-direction-equal-tail.mjs) verifies failure at \(r=.01\) as a separate explicit case.

Write \(D_\pm=H_\pm(r)-(1-t)\) for the two target distances after subtracting the equal tails, and set
\[
 a=\frac{t^2+r^2-D_+^2}{2tr},\qquad
 b=\frac{D_-^2-t^2-r^2}{2tr}.
\]
Direct Euclidean distance is a lower bound for a route through \(K\), so \(a\le u_x,u_y\le b\). With \(c=\coth1\), \(u_0=1/\sqrt2\), \(B=(c-1/t)/4\) and \(C=1/12-c^2/4+c/(4t)\), expansion of the hyperbolic law gives
\[
 a=u_0-Br+u_0 C r^2+O(r^3),\qquad
 b=u_0+Br+u_0 C r^2+O(r^3).
\]
Here \(B>0\) and \(C>0\), so \(a^2+b^2>1\) for small \(r\). Also \(a>0\). Consequently both coordinates of \(u\) are strictly less than \(b\), and both negative-gate routes require strictly positive excess over direct distance.

Let \(\delta_{\min,+},\delta_{\min,-}\) be the smaller plus and minus excesses, respectively. By symmetry of the target pair, the smaller plus excess corresponds to coordinate \(u_{\min}\), and the smaller minus excess to \(u_{\max}=\sqrt{1-u_{\min}^2}\). Subtracting squares and bounding the denominators between \(2(t-r)\) and \(2(t+r)\) gives, when \(\delta_{\min,+}>0\),
\[
 \frac{\delta_{\min,-}}{\delta_{\min,+}}
 \ \ge\ \frac{b-\sqrt{1-u_{\min}^2}}{u_{\min}-a}\frac{t-r}{t+r}
 \ \ge\ \frac{a}{\sqrt{1-a^2}}\frac{t-r}{t+r}\ \longrightarrow\ 1.
\]
For the last inequality, use \(b>\sqrt{1-a^2}\) and the derivative of \(-\sqrt{1-z^2}\). The minimizer for the smaller plus excess lies in the triangle with vertices \(V,-te_x,-te_y\). Indeed, \(O\) is in its interior, the two negative chords are forbidden to \(K\), and a plus minimizer on or past the opposite side would have its first distance at least \(\sqrt2\,t>D_+\) for small \(r\). Convexity then prevents the segment from \(O\) to the minimizer from leaving through that side or the two forbidden sides. The same argument applies to a minimizing sequence.

Put \(s=|p-V|\) for such a plus contact. The vector \(p-V\) points into the negative wedge from \(V\), where the two negative directions have separation less than \(\pi/2\). Its cosine with at least one of them is at least \(1/\sqrt2\). The supporting norm inequality on the chosen plus wire gives \(\delta_{\min,+}\ge(1-r/(t-r))s\), so \(s=O(r)\). The negative wire closest in direction, tested at the same point \(p\), gives
\[
 \delta_{\min,-}\le (1-1/\sqrt2)s+\frac{s^2}{2(t-s)}.
\]
This follows by taking the second derivative of the Euclidean distance along the segment of length \(s\), which is bounded above by \(1/(t-s)\). If \(\delta_{\min,+}=0\), then a limiting plus contact must have \(s=0\) and the same bound contradicts the strictly positive minus excess. Otherwise the geometric upper ratio tends to at most \(1-1/\sqrt2<1\), contradicting the target lower bound. At \(r=.01\) the replay certifies the upper ratio below .303 and the lower above .975, without committing to any virtual angle.

The equal-tail requirement is essential to this argument. The calculation is not an obstruction to an asymmetric old chart or to a more complex genuine spectral selection.
