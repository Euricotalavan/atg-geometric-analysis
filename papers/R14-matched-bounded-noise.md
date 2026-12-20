# R14 · Same clouds with bounded height noise

[R13](R13-noisy-cloud-minimax.md) predicts that a jet needs a wider fitting neighborhood as noise grows. We tested that practical distinction against the unchanged ATG marking procedure, with all bandwidth prescriptions fixed before seeing the errors. This is a finite benchmark, not a minimax simulation or an ambient-noise experiment.

## Protocol

Use the three R11 graphs (sphere, inner torus, tilted polynomial), two of its grid spacings \(d=1/256,1/512\), and \(\varepsilon=2d\). Perturb only the reported coarse-chart heights by \(\pm\delta\) on unchanged projected coordinates. Both methods see exactly the same corrupted heights. At each nonzero noise amplitude use three deterministic pseudorandom sign sequences and one alternating-grid sign pattern. These are four scripted perturbations, not inference about a noise population or optimization over worst-case signs. The marked center remains exact.

Compare the old 21-point jet step \(3\varepsilon\), the noise-adapted step \(\max(3\varepsilon,0.24\delta^{1/6})\), and price marking with normal radius \(0.5(\varepsilon^2+\delta)^{1/3}\) and curvature radius \(0.34(\varepsilon^2+\delta)^{1/6}\). The ATG anchors remain at distance \(4\varepsilon\) from each target. The footprint is the maximum coarse projected radius of the observed points selected by a method; sample count means distinct points selected, not search work. The methods are matched on input and target, not on footprint or point budget.

## Measurements

Median absolute curvature errors:

| Height noise | Rows | Fixed jet | Adapted jet | Adapted ATG | Adapted jet wins vs ATG |
|---|---:|---:|---:|---:|---:|
| 0 | 6 | \(7.35\cdot10^{-6}\) | \(7.35\cdot10^{-6}\) | 0.4794 | 6/6 |
| \(\varepsilon^4\) | 24 | \(2.93\cdot10^{-5}\) | \(2.93\cdot10^{-5}\) | 0.4794 | 24/24 |
| \(\varepsilon^2\) | 24 | 0.9332 | 0.1737 | 0.3783 | 17/24 |

The fixed-radius jet wins only 10/24 at the highest noise, which would make the comparison misleading if used alone. The adapted jet uses 21 points for each row vs a median of 36 for ATG at high noise, but its median footprint there is 0.214 vs 0.091. Across those 24 rows, the worst observed errors were 1.164 for the adapted jet and 1.038 for ATG; these sample maxima are not worst-case guarantees. The adapted jet did not improve every row. The data leave open a smaller-footprint advantage, not a case for preferring this ATG pipeline on error alone.

Executed in V8. Run `node experiments/check_local_curvature.mjs --matched-noise`. All 54 rows, including footprints and point counts, are in [matched-noise.csv](../experiments/matched-noise.csv). A fair next test would match footprint and point budget separately or change research lanes; no evidence here warrants declaring superiority for either method on arbitrary clouds.
