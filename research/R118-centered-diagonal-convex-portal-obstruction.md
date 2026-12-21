# A centered diagonal cannot be added by one convex portal to the equal-tail cross

Take four equal gates \(\pm t e_x,\pm t e_y\) in a right-angled Euclidean plane and add a point tail of length \(1-t\) at each gate. Choosing
\[
 t=\frac{2-\operatorname{arcosh}(\cosh^2 1)}{2-\sqrt2}
\]
makes their ends, together with the center \(O\), an exact hyperbolic radius-one cross. Try to add a diagonal point of radius \(r\) by folding it to \(Z=(a,a)\), \(a=r/\sqrt2\), and using a single convex portal \(K\ni O\). Its distance to an old gate \(F\) would be
\[
 \inf_{p\in K}(|p-Z|+|p-F|).
\]
This construction fails at \(r=1/4\) and for all sufficiently small \(r>0\). The obstruction uses the genuinely convex portal assumption, not a limit that assumes the minimizing hits remain close to \(Z\).

Let \(H_+(r),H_-(r)\) be the curvature-\(-1\) hyperbolic values from the diagonal to the positive and negative unit ends. Set \(d_\pm=|Z\mp te_x|\) and \(e_\pm=H_\pm(r)-(1-t)-d_\pm\). Suppose both excesses are positive, as they are in the asserted cases. None of the four direct segments from \(Z\) to the gates can meet \(K\). If \(p=(x,y)\in K\) with \(x\ge a\) and \(x\ge y\), then the radial segment \([O,p]\) meets the forbidden segment from \(Z\) to \(-te_y\): choose the point \(\lambda p\) with
\[
 \lambda=\frac{ta}{(t+a)x-ay}.
\]
Here \(0<\lambda\le1\), \(0\le\lambda x\le a\), and the line equation is \((t+a)x-ay=ta\). This contradicts convexity. The same argument with \(x,y\) exchanged gives \(p-Z=(-m,-n)\) with \(m,n>0\) throughout \(K\).

Pick a minimizing \(p\) for the positive \(X\) wire and write \(d=|p-Z|\). The supporting linear lower bound for the Euclidean norm at \(Z-te_x\) gives, provided \(t\ge a\),
\[
 e_+\ \ge\ d+\frac{(t-a)m-an}{d_+}\ \ge\ d(1-a/d_+).
\]
Thus \(d\le D:=e_+/(1-a/d_+)\) whenever \(a<d_+\). For each negative wire its optimal excess is no larger than the route through this same \(p\). Applying the tangent upper bound for the square root to the two squared distances from \(p\) to the negative gates gives
\[
 2e_- \ \le\ 2d-\frac{t+2a}{d_-}(m+n)+\frac{d^2}{d_-}
 \ \le\ \left(2-\frac{t+2a}{d_-}\right)D+\frac{D^2}{d_-}.
\]
The last step uses \(m+n\ge d\) and a nonnegative coefficient of \(d\). The same proof works along a minimizing sequence if a minimum is not attained.

At \(r=1/4\) the [exact interval checker](../experiments/check-r118-centered-diagonal-portal.mjs) verifies the signs above and bounds the right side by \(0.001505494\), while \(2e_->0.003452456\). For small \(r\), the hyperbolic law gives \(H_\pm=1\mp r/\sqrt2+\frac14\coth(1)r^2+O(r^3)\), and the flat gate law gives \(d_\pm=t\mp r/\sqrt2+\frac{r^2}{4t}+O(r^3)\). Both excesses are \(cr^2+O(r^3)\), where \(c=(\coth1-1/t)/4>0\) because \(t>\tanh1\). The last displayed upper bound is then \(cr^2+O(r^3)\), but its left side is \(2cr^2+O(r^3)\).

This rules out the fixed equal-tail geometry, a centered folded diagonal, and a single convex portal through the origin. It does not rule out asymmetrically located gates, a different folded direction, multiple pricing steps, or a different spectral construction.
