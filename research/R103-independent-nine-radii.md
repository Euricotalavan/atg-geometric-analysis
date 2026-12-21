# R103 — Nine independently variable radii

**Theorem.** Put \(x_i=i+\delta_i\) for \(1\le i\le5\), and \(y_j=j+\eta_j\) for \(1\le j\le4\), with all nine perturbations chosen independently in \([-3\cdot10^{-26},3\cdot10^{-26}]\). The origin and the signed marks \(\pm x_i,\pm y_j\) on perpendicular hyperbolic geodesics of curvature \(-1\) have all 171 distances in a common scaled tensor spectral point, in the same finite prime field and geometric input scope as [R102](R102-one-axis-fifth-radius.md). The spectral point may depend on the tuple. Opposite signs on each axis still have matching absolute radii.

## The varying construction

Write \(h(a,b)=\operatorname{arcosh}(\cosh a\cosh b)\). In the old flat charts replace each mixed length by its own \(h(x_i,y_j)\), without treating a pair and its transpose as equal. Keep the angular and gate parameters of R102. Use the two variable first radii in the initial shared-edge height, and use \(x_3-x_2\) and \(y_3-y_2\) for the next two axial legs.

In the third, fourth and fifth charts the axial legs have lengths \(x_4-x_3,\ y_4-y_3,\ x_5-x_4\), respectively. The two-tangent selection and the signed hyperbola used for the shared fourth-level wire remain valid. In the notation of R102, its signed distance difference is now
\[
 h(x_4,y_4)-h(x_3,y_4)-\lambda_X .
\]
The same branch defines the last Y contact. Intersect the two circles with radii \(y_4-y_3\) and \(h(x_3,y_4)-|\mathcal R(X_3)-s|\) to obtain the Y tip. Each fifth-cap contact uses the exact ellipse-ray formula of R102 with the new \(h(x_5,y_j)\); the Y3 prefix varies as \(h(x_4,y_3)-\lambda_X\). The tangent zero rows follow identically by projection onto the old support tangents. The other signs and positive branch conditions are checked uniformly, so none of these equalities depends on accepting a small residual as zero.

## Verification and scope

The [Q54 checker](../experiments/check-r103-nine-radius-box.mjs) evaluates the whole Cartesian box by outward integer intervals. It is not a sample at the center or at the vertices. The final cap's support margin is above \(1.13\cdot10^{-8}\) uniformly; a physical-arm audit also clears \(0.0008893\) for the new guard arms. An [independently assembled checker](../experiments/check-r103-nine-radius-independent.mjs) certifies the smaller box of half-width \(10^{-30}\), including direct physical-arm checks. Run each with Node.js. No Lean claim or claim that either width is optimal is made.

For each tuple, predeclare the finite labels and probes, then perform the relative price selections in the R102 order. The retained germs, including the two copies, depend on convexity and axial ordering rather than equality of the two diameters. Their lengths after copying are \(2x_5\) and \(2y_4\). This proves that the 19-point example persists on an open parameter set; it does not give one common realization for a continuum of parameter choices, or add a fifth Y radius.
