# R99 — Both axes reach the explicit fourth radius 3.2

The 17-point perpendicular cross with signed radii \(1,2,3,3.2\) on each axis has all 136 distances in one scaled tensor spectral point, under the same geometric price inputs and admitted finite prime fields as [R98](R98-both-axis-seventeen-marks.md). This is a new finite instance; the small-radius theorem of R98 alone does not imply it.

Use the same first and second registered old geometry as in R98, including the retuned \(P_3\). Enlarge the tangent edge to \(P_3\pm .115e\), where \(e\) is the old unit tangent of R98. All required old support signs still hold. The old \(X_3,Y_3\) folded positions and all relevant new contact positions remain on the intended side, and the reflected crossings remain in the relative interior of this enlarged edge.

Set \(\varepsilon=.2\). In the same outgoing-axis frames as R98, use the following exact rational degree parameters:
\[
\begin{array}{c|rrrr}
 & w&d_1&d_2&d_3\\\hline
 X&13.70798452&10.11419159&8.85696379&8.88512960\\
 Y&13.64612265&10.01180526&8.99328998&\theta
\end{array}
\]
The final phase \(\theta\) varies over \([8.682940,8.682970]\). The exact ellipse-ray formulas of R98 determine the contacts at every value in this interval. In particular no asymptotic estimate determines their actual lengths.

## Directed certificate

The [standalone BigInt calculation](../experiments/check-r99-explicit-3p2.mjs) verifies the 64 closed cells covering the phase interval. The scaled \(X,Y\) and added cross-guard support minima are above \(2.97398\times10^{-6}\), \(6.94476\times10^{-6}\) and \(2.70445\times10^{-6}\), respectively. The older extra route supports exceed \(3.69212\times10^{-5}\). The moving folded points remain strictly on the exterior side (at least .005 away), the reflected crossings stay within tangent coordinate .112, strictly inside the actual \(\pm .115\) edge. Thus the reflected paths are physically attainable via the retained controller. Choose the actual local probes of length .001, smaller than the certified old and new arm lengths and exterior heights.

At the two slider endpoints the new cross-distance residual is respectively below \(-5.20768\times10^{-10}\) and above \(3.18672\times10^{-10}\), with outward interval signs. The intermediate value theorem gives an exact common parameter. The same finite prepared lists and staged guards as R98 certify both axial continuations and all mixed distances at that parameter. Their proofs keep both original folded charts and the jointly selected old mixed routes; auxiliary crossings are included as shared finite labels. Two one-endpoint copies restore both negative arms.

This proves the stated instance, not one simultaneous price point for multiple choices of the fourth radius and not a maximum viable radius. The certificate is not a full Lean proof; [the independently verified rectangle cancellation and IVT](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50771537776/job/156675193390) covers the abstract last equality given its guard and endpoint-sign hypotheses, not the certificate or the spectral gluing.
