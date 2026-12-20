# R18 · High-noise results reverse under a shared footprint cap

The [R14](R14-matched-bounded-noise.md) high-noise comparison gave the degree-five jet a much wider projected neighborhood than the ATG price method. On the same 54 inputs, cap both estimators at the same observed radius. At high noise, this particular ATG estimator beats the constrained jet in 19 of 24 trials; the jet remains better in all 30 noiseless or low-noise trials.

## Protocol and checks

Reuse the three graphs, two spacings, exact marked center, deterministic height-only perturbations and reference curvatures from R14. Run unchanged ATG once to determine its realized maximum coarse-chart projected radius \(R_A\). Pass both methods the same input disk, consisting of all observed points with projected radius at most \(R_A\). Rerun ATG inside it and require bit-identical estimates, identical distinct sample counts, and unchanged realized footprint. These checks passed on all rows. R14's 54 old baseline rows also replayed exactly in the same V8 runtime.

For the degree-five nearest-site jet use \(h=(R_A-\varepsilon)/5\), not a bandwidth picked on error. Its degree-five triangular targets lie within \(R_A-\varepsilon\); require the matching observed sample for each to lie within \(\varepsilon\) and use 21 distinct observed sites. Check the actual selected radii against the cap. The cap is set by the ATG policy; it is not an externally specified or independently optimized neighborhood. Both methods get the same allowed disk, not the same selected points or number of selected points. \(R_A\) is an observed-point footprint, not an operation count. Normal estimation, two-scale price, matching and original ATG parameters are unchanged. Cap selection has one extra ATG pilot; no speed claim.

| Height noise | Rows | Capped jet median error | ATG median error | Jet wins | Median common cap | Median jet used radius |
|---|---:|---:|---:|---:|---:|---:|
| 0 | 6 | 0.00000444 | 0.4794 | 6/6 | 0.08292 | 0.07713 |
| \(\varepsilon^4\) | 24 | 0.00003029 | 0.4794 | 24/24 | 0.08292 | 0.07713 |
| \(\varepsilon^2\) | 24 | 1.21509 | 0.37833 | 5/24 | 0.09073 | 0.08508 |

The high-noise flip is from 17/24 jet wins at R14's wider adaptive radius to 5/24 with this cap. Per graph those five high-noise jet wins are 2/8 sphere, 1/8 inner torus, 2/8 tilted polynomial. High-noise maxima are 8.48705 for the constrained jet and 1.03817 for ATG, not worst-case bounds. At high noise the median selected point counts are 21 vs 36, and scaled monomial Vandermonde condition numbers for the jet are about \(1.99\times 10^5\)–\(2.11\times10^5\). No random population inference is warranted by the scripted perturbations.

A useful hypothesis, not an established mechanism, is that using only 21 sites in an exactly interpolating small-radius jet magnifies this height noise. A capped and overdetermined least-squares jet is untested here. Do not generalize to equal point budgets, arbitrary point clouds, ambient corruption, other cap choices, or overall superiority. This completes the requested footprint control; it does not bear on three-manifold recognition.

Executed in V8. Replay with Node from the repo root:

```sh
node experiments/check_local_curvature.mjs --equal-footprint | sed -n '/^shape,spacing,epsilon/,$p'
```

[All 54 rows](../experiments/equal-footprint.csv). This is a numerical experiment, not a Lean claim.
