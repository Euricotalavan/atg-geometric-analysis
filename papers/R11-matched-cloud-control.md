# R11 · Matched noiseless cloud: local polynomial vs shared-diagonal estimator

## Protocol

Both estimators saw the exact same known-center noiseless clouds on three oriented graphs: a unit sphere, the saddle at the inner equator of the ring torus \(R=2,r=3/4\), and a tilted manufactured polynomial with mixed Hessian and sixth-order terms. A deterministic jittered projected grid uses spacings \(d=1/128,1/256,1/512\); the nominal fill bound used by both methods is \(\varepsilon=2d\) in the interior queried subpatch. To see the ambient bound, round each coarse projected coordinate to the unjittered grid: the coordinate error is bounded by \((1/2+0.09+0.03)d\). The graph gradient norm is less than 2 on the square used for these clouds, so this round-and-jitter procedure gives an ambient error below \(2d\). Orthogonal projection preserves the upper bound in the marked frames where the graph remains single-sheeted. The code separately checks that every anchor/jet target actually finds a projected sample within the chosen bound.

R09 uses anchor radius \(4\varepsilon\), normal radius \(k=0.5\varepsilon^{2/3}\), curvature radius \(h=0.34\varepsilon^{1/3}\). R10 fits a complete degree-five polynomial to 21 points, selected near a triangular grid with step \(3\varepsilon\); the experiment solves the scaled monomial system with pivoting. No true normals were provided. Counted samples are **distinct input points selected by the method**, not all points searched, queries, runtime, or memory cost. The infinity-norm condition estimate of the scaled monomial jet system was approximately \(2.06\times10^5\), not a noise guarantee.

## Results

At the finest cloud spacing:

| Graph | True signed \(H\) | Jet absolute error | R09 absolute error | Distinct samples, Jet / R09 |
|---|---:|---:|---:|---:|
| Sphere | 1 | \(6.55\times10^{-7}\) | 0.427 | 21 / 36 |
| Inner torus | 0.266667 | \(1.33\times10^{-6}\) | 0.122 | 21 / 36 |
| Tilted polynomial | 1.273062 | \(3.85\times10^{-6}\) | 0.531 | 21 / 34 |

The jet was more accurate in all nine rows, using fewer distinct samples. Its errors fell by about 16–20 on halving the grid spacing, consistent with the noiseless fourth-order guarantee. R09's errors fell by about 2–3; these finite runs do not establish its asymptotic rate. They identify a negative result for **this** anchor-interpolation and scale prescription. In particular the chosen anchor radius is large relative to the sampling spacing; the next useful diagnostic is to separate height-interpolation error from the price-stencil bias on each scale, then compare robust variants under the same noise inputs. No inference about real point clouds or superiority under noise follows.

The benchmark was actually executed in V8. Reproduce with `node experiments/check_local_curvature.mjs --matched-cloud`. Full table: [matched-cloud.csv](../experiments/matched-cloud.csv). This is numerical evidence, not a Lean certificate.
