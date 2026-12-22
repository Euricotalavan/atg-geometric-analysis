# Every open hyperbolic axis-tube generator needs infinitely many Hilbert dimensions

Fix curvature \(-1\), a complete geodesic L and a positive transverse radius \(a>0\). Hold one true normal direction fixed and vary the foot arclength \(t\) on L. Every nonempty open longitudinal arc of this generator, with its **ambient** hyperbolic distances, requires infinite Hilbert dimension. The full tube is already a real Hilbert metric by the [axis-tube theorem](R190-complete-hyperbolic-axis-tubes-are-hilbert.md); the assertion is about exact embedding dimension only. No analogous bound is claimed for finite rosters, finite approximation error, tensor ranks, or other compatible prices. At \(a=0\) the generator is simply a genuine real line, so positivity is necessary.

Write \(B=\sinh^2 a\), \(C=\cosh^2 a=1+B\), and put \(c=\log\cosh a>0\). The squared ambient wire between two generator labels at separation t is
\[
     f(t)=\operatorname{arcosh}(C\cosh t-B)^2 .
\]
The hyperboloid cosine formula gives this exactly, with the same fixed normal direction at both feet. The function is globally real analytic: at t=0 the map \(z\mapsto\cosh\sqrt z\) has analytic power series with derivative \(1/2\) at zero, so its local analytic inverse gives the continuous branch of the squared inverse cosine there. Everywhere else the argument is \(>1\). From the same formula as \(|t|\to\infty\),
\[
 f(t)=t^2+4c|t|+4c^2+O((1+|t|)e^{-|t|}).
 \tag{1}
\]
Indeed \(\operatorname{arcosh}(C\cosh t-B)=|t|+\log C+O(e^{-|t|})\).

Use any real Hilbert realization \(v(t)\) of the full generator. Fix a sufficiently large finite \(h>0\) and form the second stencil
\[
                    w(t)=v(t-h)-2v(t)+v(t+h).
\]
By polarization using the zero-sum stencil coefficients,
\(\|w(t)\|^2=4f(h)-f(2h)=8ch+12c^2+o(1)>0\) for large h, independently of t. Similarly the \(w(t)\)-\(w(s)\) inner product is \(-1/2\) times the double second centered difference (with step h in each of its two arguments) of \(f(t-s)\). As \(|t-s|\to\infty\) with fixed h, all its arguments are on one sign of zero. The double stencil kills the quadratic, linear and constant terms of (1), and its finite terms in the remainder tend to zero. For each positive integer N choose N hypothetical stencil centers spaced so far apart that the absolute off-diagonal inner products are smaller than \(\|w(0)\|^2/N\). Their actual Gram is strictly diagonally dominant with positive diagonal, hence positive definite, giving rank at least N in the full generator's affine Hilbert span. This argument works in any realization.

If an open interval \(I\) of longitudinal labels fitted into \(\mathbb R^m\), fix \(p\in I\). For arbitrary \(t_1,\ldots,t_{m+1}\) form the anchored Gram
\[
 G_{ij}=\tfrac12\bigl[f(t_i-p)+f(t_j-p)-f(t_i-t_j)\bigr].
\]
Its determinant is real analytic on the connected \(\mathbb R^{m+1}\) and vanishes on \(I^{m+1}\) by the alleged finite-dimensional representation. The real analytic identity theorem forces it to vanish globally. But this Gram is exactly the one for the full generator's actual differences \(v(t_i)-v(p)\), and the arbitrarily high-rank stencils lie in the span of those differences. One can therefore choose \(m+1\) independent differences, for which the same determinant is positive. Contradiction.


**Review status.** Independent analytic review passed on the explicit construction or obstruction and its scope; not Lean-formalized.
