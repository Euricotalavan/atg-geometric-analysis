# The two-bank feeder bound at radius \(4.06\)

This is a necessary support test for varying the [4.06 construction](R110-fifth-radius-4p06.md), not a global bound on hyperbolic spectral realizations.

Fix \(T=Y_4\), old bank contacts \(p_3,p_4\), the incoming \(X_3\) unit germ \(u\) pointing toward \(p_3\), and the partition of each wire into its earlier route and the last arm. Let \(\ell_i=|T-p_i|\). To reach a proposed outer \(Y\) radius \(R>4\), choose cap length \(0<\alpha\le R-4\) and tail \(R-4-\alpha\). The reflected tip \(V\) must have
\[
 |V-p_i|=D_i:=\ell_i+\alpha+h(i,R)-h(i,4)-(R-4)
 \quad(i=3,4).
\]
Set \(\Delta=p_4-p_3\) and \(\Lambda=D_4-D_3\). The feeder at \(p_3\) must support the controller toward \(p_4\). Its dot product is exactly
\[
 S=u\cdot\Delta+\frac{(p_3-V)\cdot\Delta}{D_3}
 =u\cdot\Delta+\Lambda+\frac{\Lambda^2-|\Delta|^2}{2D_3}.
\]
The equality follows by subtracting the two squared length constraints. It is independent of the physical reflector heading and even of which of the two possible virtual tips is used. In particular \(|\Lambda|\le|\Delta|\) by the triangle inequality; \(\Lambda\) is independent of \(\alpha\), so \(S\) is nondecreasing in \(\alpha\). The upper bound over all cap lengths for this one row is therefore the value at the no-tail choice \(\alpha=R-4\), whether or not that choice satisfies other rows.

The [frozen-bank Q54 replay](../experiments/check-r110-frozen-feeder-upper.mjs) verifies the actual positive row at \(4.06\) and the negative upper bounds at several larger radii. At \(4.08\) the upper bound is below \(-9.8390\cdot10^{-8}\), even though the two circle lengths themselves pass the pair feasibility test. Thus optimizing the final heading, the branch of \(V\), or the cap length alone cannot fix the row at that radius.

The [one-bank replay](../experiments/check-r110-one-bank-gate.mjs) moves \(p_4\) along its old ellipse while holding the other banks and old tip fixed. A clockwise \(3\cdot10^{-7}\)-radian change makes the one-row upper bound positive at \(4.0605\), with the old routes still supported; it does not certify all new rows. At \(4.08\), 200 directed derivative cells cover the local signed-angle interval \([-10^{-4},10^{-4}]\). The old \(X_5\) support toward \(p_4\) is increasing in that angle, while the new \(X_3\) upper bound is decreasing. Both are negative at angle \(-3.6\cdot10^{-7}\). On one side the old support therefore fails, and on the other side the new support fails. Changing \(p_4\) alone within this interval is insufficient. Joint earlier retuning or a different family of feeder routes remains possible.
