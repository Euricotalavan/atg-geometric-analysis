# R448 — Framed foliation excludes the marked native trace-three branch

**Status: independently reviewed analytic proofs, with explicit hypotheses.** This is a conditional branch exclusion in the Heegaard-splitting program, not a proof of the Poincaré conjecture.

## The actual trace-three genus-two accessory

[Two framed cap comparisons](poincare-r03-native-genus-two-accessory-framed-b-single-push-and-fdtc-obstruction.md) establish the following for the actual hyperbolic trace-three figure-eight six-hit chart, with page norm $p=|f|>5$, marked accessory $E$, and original filling slope $\mu=\lambda+k\ell$, $q=|k|\ge2$.

The actual genus-two punctured return is pseudo-Anosov, and its capped return is reducible. The punctured boundary therefore has one prong and its fractional Dehn twist coefficient is integral. The two actual cap references have coefficients $+1/2$ and $-1/2$. Comparing the genuine peripheral frames and bounding the two rounded-corner discrepancies gives at most one whole turn of framing correction in each comparison. The defect-one estimate for the coefficient implies $-3/2\le c_\lambda\le3/2$, hence $|c_\lambda|\le1$. Thus $|c_\mu|\ge q-1\ge1$. The actual filling admits a taut foliation by Honda–Kazez–Matić II, Theorem 4.1 (with reversed orientation if needed), and Novikov rules out finite fundamental group.

In particular the original simply connected filling is impossible **in this named actual chart**. This does not force that chart in an arbitrary Heegaard splitting, address other traces or low windings, or conclude any general recognition theorem. The independently reviewed proof represents an analytic argument, not a complete Lean formalization.

## Sharp actual mixed toral filling alternative

[The characteristic toral enclosure and two-stage filling proof](poincare-r03-marked-toral-powers-enclose-to-actual-primitive-mixed-annuli.md) upgrades a mapped annular power from a named rank-two cusp to a genuine embedded primitive mixed slope. Such a direction is unique at its marked old torus. For the stated fixed selective geometry and actual exterior star, it upgrades the earlier bounded determinant corridor to an actual distance-at-most-one choice for some mixed exterior meridian, unless a finite good witness or a compact-good mixed annulus occurs. It handles several compressible toral exteriors using disjoint characteristic shaves and actual normal-form injection.

These are independent advances. The remaining global task is to force a suitable marked chart, actual weak reduction, or a genuine genus reduction for an arbitrary least-genus strongly irreducible splitting. The [R447 index](R447-marked-recuts-and-native-fibred-surgery-family.md) contains the bundle and comparison tools. No prior manuscript is modified.
