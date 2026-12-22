# Exact compatible price on every nonnegatively surplus circular cone

Fix an admitted field and planar input under the smooth Hadamard-surface result and the R143b fixed-field closure theorem. For every finite \(\alpha\ge2\pi\), the complete Euclidean circular cone of total angle \(\alpha\) has a compatible spectral price. This treats a genuine circular link, not merely a finite-page book whose link has a long locally geodesic circuit.

Let \(\kappa=\alpha/(2\pi)\ge1\), and write the cone away from its apex using \(\theta\in\mathbb R/(2\pi\mathbb Z)\):
\[
 ds_{\rm cone}^2=dr^2+(\kappa r)^2\,d\theta^2 .
\]
Choose a smooth nondecreasing \(\beta:[0,\infty)\to[0,1]\) equal to zero up to 1 and to one from 2 onward. For \(\epsilon>0\) put
\[
 f_\epsilon(r)=\int_0^r(1+(\kappa-1)\beta(s/\epsilon))\,ds.
\]
The rotational metric \(ds_\epsilon^2=dr^2+f_\epsilon(r)^2d\theta^2\) is smooth across the origin, since \(f_\epsilon(r)=r\) on \([0,\epsilon]\), and is complete (radial distance controls \(r\), so closed bounded metric sets lie in a compact radial disk). It is a simply connected smooth surface of curvature \(-f_\epsilon''/f_\epsilon\le0\) away from the origin, and flat near it. Hence it carries an actual compatible price over the chosen field. Pointwise,
\[
 0\le \kappa r-f_\epsilon(r)
 =(\kappa-1)\int_0^r(1-\beta(s/\epsilon))\,ds
 \le2(\kappa-1)\epsilon.
\]
It follows immediately that \(d_\epsilon\le d_{\rm cone}\), by comparing path lengths with the identical polar labels.

For the other bound use a minimizing \(ds_\epsilon\) geodesic. If it meets the apex, its distance is the endpoint-radius sum; the cone route through the apex has this cost too, so equality follows from the previous inequality. Otherwise the path lifts to a continuously chosen angle and has conserved angular momentum \(f_\epsilon(r)^2\theta'\). Thus its angle is monotone (or constant). Its total angular travel is at most \(\pi\): if the total absolute angular change exceeded \(\pi\), replace its lifted angle variation by a constant multiple giving the short signed representative of the same endpoint angular difference modulo \(2\pi\), leaving the radial function fixed. This strictly decreases length, because \(f_\epsilon>0\) along the path and the original angular derivative is nonzero, a contradiction. Evaluating this same geodesic in the cone and using the norm Lipschitz bound gives
\[
 d_{\rm cone}\le d_\epsilon+
 2(\kappa-1)\epsilon\int|\theta'|
 \le d_\epsilon+2\pi(\kappa-1)\epsilon .
\]
The comparison is uniform, even for apex labels and unbounded radial ranges. Any finite menu is therefore jointly approximated by this one actual smooth price for each \(\epsilon\), in fixed field and physical units. R143b supplies the compatible price on the complete cone. The zero-surplus case is just the Euclidean plane; no nonsmooth multi-cone gluing theorem is invoked.
