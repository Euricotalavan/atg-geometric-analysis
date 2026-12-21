# An explicit convex Euclidean seam for one hyperbolic distance profile

Fix \(C>1\). Set \(H(t)=\operatorname{arcosh}(C\cosh t)\) for \(t\ge0\). There is one explicitly parametrized strictly convex seam curve in a Euclidean plane with the following property: for any finite set of target marks \(Y_t=(t,0)\), glue two Euclidean planes along the convex hull of the corresponding seam points. The distance from the fixed point \(F=(-\log C,0)\) in the first plane to each \(Y_t\) in the second is exactly \(H(t)\). All the marked \(Y_t\) retain their Euclidean axial distances. This is a metric construction for **one** off-axis source, not a joint spectral price result.

## Contact formula

For \(t\ge0\), write \(L=t+\log C,\ A=H-L,\ a=H',\ s=\sqrt{1-a^2}\) and set
\[
 R=\frac{A(2L+A)}{2(A+L(1-a))},\qquad
 p(t)=(t-Ra,Rs).
\]
We have \(A>0\). To see this, with \(E=e^{-2t}\), \(B=e^A\), the hyperbolic cosine equation gives
\[
 B+\frac{E}{C^2B}=1+E .
\]
Here \(B\) is the larger root of the quadratic and is larger than \(1\). The formula for \(R\) gives \(|p(t)-Y_t|=R\) and \(|p(t)-F|=H-R\). For the second equality, squaring gives the formula for \(R\); the needed sign follows from
\[
 2(A+L(1-a))(L+A)-A(2L+A)=A^2+2L(L+A)(1-a)>0 .
\]
Also \(0<R<A/(1-a)<\tanh H\): the first upper bound is obtained directly from the formula, and the second follows from
\[
 (1-a)\tanh H=\frac{2(B-1)}{1+E}\ \ge B-1>\log B=A .
\]

## Convexity and metric verification

Write \(p=(x,y)\). The gradient at \(p\) of the sum of the distances to \(F\) and \(Y_t\) is
\[
 \frac{1}{H-R}\bigl(L-Ha,\ Hs\bigr).
\]
The ratio of its first to its second coordinate is \(m=(L-Ha)/(Hs)\). Differentiating the exact sum \(H(t)\), whose derivative already equals the \(t\)-partial derivative \(a\) from the \(Y_t\) arm, gives \(y'=-mx'\). Put \(k=\sqrt{C^2-1}\); then \(s=k/\sinh H\) and
\[
 km=\frac{L\sinh H}{H}-C\sinh t,\qquad
 km'=-(1-aL/H)\bigl(\cosh H-\sinh H/H\bigr)<0 .
\]
Differentiating \(a=(t-x)/R\) gives \(a'=s^2/R-(s/R)(s-a m)x'\). On the other hand \(a'=s^2/\tanh H\), and \(s-a m=(1-aL/H)/s\). Thus
\[
 x'=\frac{s^2(1-R/\tanh H)}{1-aL/H}>0 .
\]
So \(p\) traces a graph of strictly positive second derivative \(-m'/x'\). These formulas apply from the right at \(t=0\).

For a finite list of marks let \(K\) be the convex hull of their contacts \(p(t)\). The tangent to the graph at each \(p(t)\) supports \(K\); the gradient displayed above points into the supporting half-plane. By convexity of the sum of norms it is minimized on \(K\) at \(p(t)\), with value \(H(t)\). Cross-page distance is the infimum of this sum over \(K\). Any path must meet the seam, and additional crossings cannot improve the infimum since projecting both planes to the same Euclidean plane preserves the lengths of their pieces. The within-page distances likewise remain Euclidean. In particular, the construction is an exact comparison metric and does not assert any further distances involving several off-axis sources.

## The whole radial profile in one metric example

The same argument uses the closed convex hull of all contacts \(p(t)\), \(t\ge0\), instead of a finite hull. Each supporting half-plane is closed and therefore still contains the hull. The source \(F\) is outside the hull since \(x(0)=0\) and \(x'>0\). The point \(Y_t\) is outside it as well: its tangent at abscissa \(t\) lies strictly above the horizontal ray, since \(y-m(t-x)=R(s-a m)>0\). Thus one fixed two-page comparison metric gives every value of this one-source radial profile, even on the full ray. The seam here is not assumed semialgebraic, and this statement gives neither a full two-dimensional hyperbolic metric nor a spectral realization.

Compare the [three-point exact fit and four-point obstruction for one fixed portal](fixed-portal-three-radius-fit.md). Here the individual contacts vary on one convex seam; this is why that obstruction does not apply.
