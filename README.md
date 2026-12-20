# Arithmetic Tensor Geometry and Geometric Analysis

A research series on what actually transfers from arithmetic tensor geometry to geometric analysis. The first benchmark is classical three-dimensional Poincaré, already proved by Perelman. This project does not claim another proof.

- R01: [Discretization and topological certificates](papers/R01-pachner-barriers.md).
- R02: [Shared diagonals and total mean curvature](papers/R02-convex-curvature.md), a finite-sampling bound for convex surfaces; nonconvex comparison and prior art included.
- R03: certificate extraction. Open: preserve marked gluing and demonstrate a topologically legal, nontrivial operation.
- `experiments/check_pachner.py`: finite certificate checked with Python 3.
- `lean/PachnerToy.lean`: Lean candidate for the finite certificate; see R01 for exact verification status. This is not a formalization of Poincaré.

Separate sourced results, deductions, executable tests, and conjectures. No candidate is marked formalized unless Lean actually accepts it and its assumptions are audited. Code for finite instances is not a substitute for a global theorem.
