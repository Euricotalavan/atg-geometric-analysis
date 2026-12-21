# R109 — A short planar cap and a genuine point tail

The 21-point [R108 cross](R108-twenty-one-hyperbolic-marks.md) can be realized with \(X\)-radii \(1,2,3,4,5\) and \(Y\)-radii \(1,2,3,4,4.001\), in the same finite prime field scope. All 210 distances are exact at one scale in one point. This is a new selection, not a claim that the old point moves while its prices are fixed.

Let \(D=.001\), let the physical planar cap step have length \(\alpha=.00099900066633346\), and set \(\tau=D-\alpha=.00000099933366654>0\). In R108's ellipse and reflection formulas replace the displacement \(\epsilon\) by \(\alpha\), and replace the five requested increments by
\[
 \delta_i=h(i,4+D)-h(i,4)-\tau.
\]
They are positive. Choose the same \(Y_4\) rotation and outgoing heading as in R108, and make the reflected displacement vector of length .999611 at clockwise angle .0025898880790260655 radians. The [Q54 replay](../experiments/check-r109-tail-scaled-4p001.mjs) certifies the true reflection segments, prior five guards and final axial support. The minimum real arm exceeds .0005890658, the prior physical feeder support exceeds \(2.79769\cdot10^{-8}\), and the final physical axial support exceeds \(8.3473\cdot10^{-9}\). The equalities are the unsquared ellipse and reflection identities of R108, not approximate residuals.

At the cap tip attach a two-site space of length \(\tau\) by [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21). Its compatible point gluing preserves the selected cap prices and adds \(\tau\) to each wire from an old mark to the new endpoint. Thus the total axial advance is \(\alpha+\tau=D\) and the five new cross distances equal \(h(i,4+D)\). This gluing step needs only the shared-label wire formula, not an unrestricted mixed tensor statement. Copy \(X_5\) over the positive \(Y\) segment through the actual tail endpoint, then copy that endpoint over the full \(X\) diameter. The same origin and symmetry argument as in R108 preserves all inner marks. The temporary cap tip need not be one of the 21 target labels.

This construction does not give the symmetric fifth radius \(5\), an interval of possible \(D\), or a whole hyperbolic plane. The added distance comes from a genuine relative pricing result about attaching at one point, not from replacing the spectral question with CAT(0) metric gluing.


## Longer exact instance: \(Y\) reaches \(4.03\)

Retune the old \(Y_4\) clockwise by .0032581376665817424 radians relative to the base departure, and use outgoing heading .023756754423727898 radians in the folded plane. Use cap length \(\alpha=.02767074370290968\), reflected direction of magnitude \(.9995928386687235\) at clockwise heading \(.002912242878761872\), and point-tail length \(\tau=.00232925629709032\). These are exact parameter values. The [4.03 checker](../experiments/check-r109-tail-scaled-4p03.mjs) verifies all true route arms, the same relative selection signs and the corrected common reflector intersection. The minimum real arm exceeds \(2.31392\cdot10^{-6}\), prior feeder support exceeds \(1.37938\cdot10^{-8}\), and axial support exceeds \(3.64890\cdot10^{-7}\). The same point-gluing theorem and two copies give the 21 marks with all 210 distances.

A second [4.03 tape with a better-separated crossing](../experiments/check-r109-tail-scaled-4p03-safe-heading.mjs) changes only the physical heading to .024 radians, leaving the virtual reflected tip and the upstream contacts fixed. Its shortest real arm exceeds .01642. This is a second certificate for the same radii, not an extra radius.

A positive terminal tail is not a way to append another exact hyperbolic radius to that **fixed** priced hull. At the tail endpoint all five old off-axis geodesics arrive along the tail. Every further axial continuation would therefore increase those distances with slope \(1\), while \(\partial_2 h(i,s)<1\). Further enlargement here means reselecting the core and choosing a new terminal tail, not adding new points after the present tail. The \(4.03\) instance is not a maximality result or a proof that any intermediate \(D\) in a large interval works.
