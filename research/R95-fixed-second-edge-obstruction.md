# R95 — One fixed second-controller edge cannot carry the fourth cross wire

Use the R90/R92 actual old two-cap geometry, and denote by \(P_2,P_3\) the two ellipse contacts in **the second controller** for the \(X_2\) and \(X_3\) routes to \(Y_3\). The claim is independent of how the third controller is retuned, but does keep this earlier geometric realization fixed.

Suppose a realization of the full four-level cross had the \(X_4\)-to-\(Y_4\) geodesic passing through \(z\in[P_3,P_2]\). For \(i=2,3\), two triangle inequalities give
\[
 h(i,4)\le d(X_i,z)+d(z,Y_4),\qquad
 h(4,i)\le d(X_4,z)+d(z,Y_i).
\]
Since the two pieces of the \(X_4\)-to-\(Y_4\) geodesic have sum \(h(4,4)\), this requires
\[
 D_i(z):=2h(i,4)-h(4,4)-d(X_i,z)-d(Y_i,z)\le0 .
\]
The two distances on the right are known Euclidean distances in the appropriate retained charts: \(X_2,X_3,Y_2\) are in the preceding chart of this controller; \(Y_3\) is in its following chart, folded to the registered position. Since the controllers share the edge, \(D_i\) is concave as a function of the linear edge parameter \(t\) from \(P_3\) at zero to \(P_2\) at one.

The [directed replay](../experiments/check-r95-fixed-second-edge.mjs) verifies that the affine interpolation of the two endpoint values of \(D_2\) is positive at both \(t=.2348\) (above \(10^{-7}\)) and \(t=1\); the affine interpolation for \(D_3\) is positive at \(t=0\) and \(t=.2348\) (above \(3.93\times10^{-8}\)). Concavity therefore gives \(D_3>0\) on the first closed subinterval and \(D_2>0\) on the second. Every edge point violates at least one necessary triangle condition.

The conclusion is scoped to this particular edge of the preserved earlier charts; it neither assumes an intrinsic detour formula for the new extension nor excludes adjoining on other edges, another old geometry, or a different spectral point. In particular it does not contradict [R94](R94-retuned-third-portal-exit.md), whose favorable exact test point lies inside \(K_2\), not on this edge. There is presently no general obstruction to 17 marks and no construction here of them.
