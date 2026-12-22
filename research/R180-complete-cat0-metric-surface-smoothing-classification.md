# Complete CAT(0) metric surfaces via smooth approximation

**Statement.** Fix an admitted field and the pure-plane relative adjacent pricing hypotheses used in the Fermi epigraph theorem. Let \((X,d)\) be a connected complete length metric space homeomorphic to a topological \(2\)-manifold **without boundary**. Then \(d\) admits an exact compatible spectral price system in the stipulated field if and only if \((X,d)\) is globally CAT(0).

This upgrades the smooth classification to the full class of complete CAT(0) topological surfaces, not to every two-dimensional CAT(0) complex. The extra external input is the precise published upper-curvature smoothing theorem below. No preservation of prescribed old tensor prices is asserted.

## 1. Exact approximation source and its applicability

Saajid Chowdhury, Hechen Hu, Matthew Romney and Adam Tsou, [*On CAT(\(\kappa\)) surfaces*, Theorem 1.4](https://arxiv.org/pdf/2309.13533v3#page=2), published in *Differential Geometry and its Applications* **101** (2025), article 102307, [DOI](https://doi.org/10.1016/j.difgeo.2025.102307), supplies smooth Riemannian distance metrics on the same \(X\), with Gaussian curvature \(\le\kappa\), converging uniformly to the original metric. Their background §2.2 explicitly uses topological surfaces without boundary, and §3.1 calls length surfaces satisfying the upper curvature bound locally CAT(\(\kappa\)) surfaces. Our globally CAT(0) target therefore meets their hypotheses with \(\kappa=0\).

The convergence used here is **global additive distance convergence**, not merely convergence of area, local tensors, compact-only convergence, or smooth approximation with uncontrolled curvature sign. Their [proof in §7, p.18 in arXiv v3](https://arxiv.org/pdf/2309.13533v3#page=18) in the case \(\kappa\ge0\), which includes exactly \(\kappa=0\), uses homeomorphic \(\epsilon_n\)-isometries to model polyhedral surfaces, and smooths the locally finite vertex disks with summable radii. Their definition of an \(\epsilon\)-isometry in §2.2 bounds distortion for **every pair**. On identifying the same \(X\) by those homeomorphisms, the result provides smooth intrinsic metrics \(d_n\) inducing its original topology and
\[
  \sup_{x,y\in X}|d_n(x,y)-d(x,y)|\le e_n,\qquad e_n\longrightarrow0,\qquad K_{d_n}\le0. \tag{1}
\]
Equivalently use the homeomorphisms without asserting that their pullback smooth structures are the same for all \(n\); a single common smooth atlas is not needed.

## 2. Why the approximants are complete Hadamard surfaces

A complete locally compact length space is proper by metric Hopf–Rinow. Local compactness holds because \(X\) is homeomorphic to a topological surface with its length-metric topology. The actual metric \(d_n\)-ball of radius \(R\) about \(p\) lies inside the compact \(d\)-ball of radius \(R+e_n\) by (1). The former closed ball is closed also in the common topology, hence compact. This proves each approximant proper, in particular complete. This step matters: smooth local upper-curvature control alone would not imply completeness.

Globally CAT(0) \(X\) is contractible by unique-geodesic contraction. Thus each \(d_n\)'s underlying topological surface is simply connected. Together with metric completeness and \(K_{d_n}\le0\), every approximating smooth surface is genuinely Hadamard, without needing any pointed cutoff or any boundary smoothing of a finite region.

## 3. Spectral transfer and converse

The audited Fermi separated-epigraph theorem prices each smooth \((X,d_n)\) exactly in the same admitted field and physical units. On any prescribed finite subset, use those same labels in one such price; (1) bounds all wire errors simultaneously by \(e_n\). Apply the R143b fixed-field finite-approximation completion lemma with scale 1. This yields one compatible price for \(d\) itself, without joining pieces of unrelated price characters. In particular the classification includes locally finite Euclidean cone surfaces that are genuine complete CAT(0) manifolds topologically, and also CAT(0) surfaces not presented by locally finite cone vertices. The theorem does not require curvature measure information or the area part of the smoothing theorem.

Conversely, if such \(d\) is an exact compatible wire metric, [EGT Corollary 3.4 and Theorem 4.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=22) place it isometrically in a complete CAT(0) price space with its prices unchanged. Since complete locally compact length \(X\) is geodesic (metric Hopf–Rinow), the entire isometric image of every intrinsic minimizing geodesic is the unique corresponding ambient geodesic. The image is therefore convex (and closed, by completeness) and inherits CAT(0). This converse needs no special planar-attachment input. A metric surface with boundary, an arbitrary two-dimensional CAT(0) complex with branching, or a mere abstract subset given an ambient metric is not included in the constructive direction.
