# R112 — Radius \(4.09\) by rotating an earlier supporting line

The 21-point cross now has an exact joint spectral realization with X radii \(1,2,3,4,5\) and Y radii \(1,2,3,4,4.09\), under the same finite-prime-field and geometric price hypotheses as [R111](R111-moving-real-relay-4p07.md). This is a new selection of all 210 distances, not a deformation that fixes arbitrary old prices.

The old active \(K_3\) line is rotated about \(r_3\) by \(-.00008501066951201405\) radians; separately rotate the physical relay \(P_{54}\) about \(X_5\) by \(-.000007514438531937941\) radians, preserving their arm length. Keep the old tangent endpoint length, placing the replacement endpoint on the new line. The old non-line vertices lie on the required inward side, and the previous actual \(Y_3\) support at \(r_3\) is checked against the replacement endpoint separately. The nominal discarded \(Y_4\) wire is not a required constraint.

Use the rotated \(K_3\) line to recompute the reflected foci for \(X_4\) and \(P_{54}\) and the two new, genuinely interior bounce points. Their actual prior paths through K2 are declared before K3 selects their short guards. All old \(X_5\) feeder rows and its new relay row are checked on the changed K5 controller. The final common reflector is still selected jointly in one plane, as in R108, with the same physical segment-intersection formula.

The [directed Q54 replay](../experiments/check-r112-rotated-k3-4p09.mjs) verifies the old \(K_3\) inward margin \(>.00083172\), the retained \(Y_3\) support \(>1.54908\cdot10^{-6}\), the new tangent endpoint slack \(>.00187094\), and positive exact-branch guards through \(K_6\). The new shortest arm exceeds \(.02190698\). The cap length \(.068558790805896\) and genuine [single-point tail](R109-short-cap-point-tail.md) \(.021441209194104\) sum to \(.09\). First attach the tail at the priced core tip, then carry out the two unequal signed copies at the actual final endpoint. This is a fixed \(4.09\) witness, not a maximality claim or a proof of radius \(5\) on both axes.


## Stronger explicit radius: \(4.10\)

The same reselected route works at \(Y=4.10\). Use real \(K_3\) rotation \(-.00011713049857928818\) radians, relay rotation \(-.000009806006203875694\) radians, and physical final heading \(.02655\) radians, with the other retuned phase constants in the [4.10 checker](../experiments/check-r112-rotated-k3-4p10.mjs). The cap step is \(.08276232501932032\) and the positive tail \(.01723767498067968\), summing to \(.10\). The actual K3 crossings have clearance \(>.00041595\), earlier \(Y_3\) support \(>1.44010\cdot10^{-6}\), real feeder support \(>3.46202\cdot10^{-9}\), and shortest checked arm \(>.01951093\). The same signed ellipse/reflection identities, joint planar pricing, point tail and unequal copies give all 210 distances. This is another explicit tuple, not a certified continuation of a fixed spectrum.

## Scope of the Lean checks

An isolated pinned Lean/Mathlib workflow [checked the aligned-tip scalar square-root equivalence and the earlier iterated-rectangle FTC identity](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50777727881/job/156695971927). Each printed precisely the axioms \(\texttt{propext}\), \(\texttt{Classical.choice}\), and \(\texttt{Quot.sound}\). These are abstract lemmas under their stated hypotheses. They do not formalize the coordinate replay, joint spectral selection, or the whole construction above.
