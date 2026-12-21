# Two fixed bank directions determine a common reflected tip

A second way to enlarge the [R108 cross](R108-twenty-one-hyperbolic-marks.md) is to choose the reflected tip from two old bank directions, rather than prescribing it and letting all five banks move. This gives an exact no-tail example with \(X\)-radii \(1,\ldots,5\) and \(Y\)-radii \(1,2,3,4,4.012\). It complements the [short cap plus tail](R109-short-cap-point-tail.md) construction.

## Algebraic selector

Use R108 notation: \(T\) is the retuned \(Y_4\), \(p_i=T-\ell_i u_i\) is an old bank, and \(\delta_i=h(i,4+\epsilon)-h(i,4)\). A reflected tip \(T+\epsilon v\) must satisfy \(|T+\epsilon v-p_i|=\ell_i+\delta_i\). For two distinct predetermined bank directions and their old lengths, this is equivalent, on the positive branch, to
\[
 u_i\cdot v=\frac{\delta_i}{\epsilon}
       +\frac{\delta_i^2}{2\epsilon\ell_i}
       -\frac{\epsilon z}{2\ell_i},\qquad z=|v|^2.
\]
Invert the two-row linear system to write \(v=a+bz\). With \(A=|a|^2,\ B=1-2a\cdot b,\ C=|b|^2\), solve \(Cz^2-Bz+A=0\). The smaller root is evaluated as \(z=2A/(B+\sqrt{B^2-4AC})\), with the nonzero denominator and positive discriminant checked. This determines the reflected tip and fixes the exact mixed distances at both banks. The other three directions are then solved by the ordinary R108 selector. The physical heading is chosen only after the virtual tip, so moving the physical reflector does not change the incoming direction at any old bank on the genuine path.

## Witness and scope

Use banks 1 and 5 from the R108 reference rule in the retuned chart. Rotate the old \(Y_4\) by .00249 radians clockwise and take physical outgoing heading .026 radians. The [standalone Q54 replay](../experiments/check-r109-two-fixed-banks-4p012.mjs) certifies an invertible two-row system, \(0<z<1\), strictly positive real guard arms (minimum \(>.00702635\)), prior physical support \(>4.95468\cdot10^{-9}\), and the final axial and common reflector support. As before, the exact reflection path is the broken line through the intersection of the **actual** segment to the virtual tip. The same staged selection and two unequal copies give all 210 distances in one reselected spectral point in the finite prime field scope of R108.

There is no positive terminal point tail in this example. It does not give the larger \(4.03\) result by this method, or a symmetric fifth radius.
