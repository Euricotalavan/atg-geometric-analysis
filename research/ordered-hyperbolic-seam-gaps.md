# Distinct shortest-path crossings forced by ordered hyperbolic distances

Let \(0<x_1<\cdots <x_n\) and \(0<y_1<\cdots<y_n\) be radii on perpendicular axes. With
\[
 H(x,y)=\operatorname{arcosh}(\cosh x\cosh y),\quad
 \delta_{ij}=H(x_i,y_j)+H(x_j,y_i)-H(x_i,y_i)-H(x_j,y_j)
\]
for \(i<j\), one has \(\delta_{ij}>0\). In fact
\[
 H_{xy}=-\frac{\sinh x\,\sinh y}{(\cosh^2x\cosh^2y-1)^{3/2}}<0,
\]
and \(\delta_{ij}\) is the integral of \(-H_{xy}\) over \([x_i,x_j]\times[y_i,y_j]\). The minimum occurs among adjacent indices.

Suppose all the mixed distances in a metric space are \(H(x_i,y_j)\). Pick any point \(p_i\) on a minimizing route from \(X_i\) to \(Y_i\), for example where the route meets a prescribed seam. The triangle inequalities for the two crossed routes through \(p_i,p_j\) imply
\[
 d(X_i,Y_j)+d(X_j,Y_i)
 \le d(X_i,Y_i)+d(X_j,Y_j)+2d(p_i,p_j).
\]
Thus \(d(p_i,p_j)\ge\delta_{ij}/2\). In particular one seam can serve all \(n\) matched wires, but not if it forces two minimizing crossings to coincide. This compares actual crossing locations, not the number of labels used to control a seam.

More generally, suppose a model uses at most \(m<n\) fixed additive portal terms: its \(i,j\) distance is \(\min_k(a_{ik}+b_{kj})\). Two matched entries then share a minimizing portal. The modeled crossed sum for that pair is at most its matched sum, using that shared term on both crossed wires. Consequently the largest absolute error over mixed entries is at least \(\min_{i<j}\delta_{ij}/4\).

The [directed interval checker](../experiments/check-ordered-seam-gap.mjs) verifies a minimum gap between \(3.36033514\cdot10^{-7}\) and \(3.36033515\cdot10^{-7}\) on the two balanced radius lists \(1,\ldots,5\). For \(X=(1,2,3,4,5)\), \(Y=(1,2,3,4,4.20)\) the minimum is between \(1.28077159\cdot10^{-7}\) and \(1.28077160\cdot10^{-7}\). The bounds are necessary metrics-only checks; they do not predict typical guard clearance or rule out a common continuous reflector, and they are not a spectral nonexistence result.
