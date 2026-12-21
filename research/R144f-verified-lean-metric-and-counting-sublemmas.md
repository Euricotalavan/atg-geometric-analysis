# Lean audit: elementary metric and counting sublemmas

[Lean 4.19.0 / Mathlib v4.19.0 CI](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50853453726/job/156956231306) successfully checked the files below. The full `#print axioms` output for all six theorems is exactly `[propext, Classical.choice, Quot.sound]`, with no `sorryAx`, custom axiom, or native decision axiom.

| Verified scope | Source |
|---|---|
| Three labeled distances transfer ordered betweenness and the exact affine fraction to a strictly convex normed affine target | [Mathlib sublemmas](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4326bdada1f7715679333ae32cd2224e350a3501/formal-r144/R144MetricSublemmas.lean) |
| The two-page cap implies the numerical total bound and excludes spine marks plus triple pages above the stated threshold | [Mathlib sublemmas](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4326bdada1f7715679333ae32cd2224e350a3501/formal-r144/R144MetricSublemmas.lean) |
| With all six two-page count inequalities, seven labels force spine count zero and page counts a permutation of 2,2,2,1 | [Native Lean sublemma](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4326bdada1f7715679333ae32cd2224e350a3501/formal-r144/R144Counts.lean) |
| The actual square-root gap order follows from the given analytic height bounds | [Mathlib sublemmas](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4326bdada1f7715679333ae32cd2224e350a3501/formal-r144/R144MetricSublemmas.lean) |

These theorems **do not** formalize the hyperbolic strict-chord proof, the geometric cap on two-page unfoldings, the analytic height estimates, any pricing selector, or a full R143/R144 geometry theorem. The conditions on the relevant inputs are explicit in the Lean statements. Source files live on the pinned audit branch; this note is only an index.
