# R02. A geometric-analysis transfer: shared diagonals and total mean curvature

**Proposition, with an elementary proof; not Lean-verified and not a novelty claim.** This is a finite-sampling reading of the flat diagonal law combined with classical convex geometry. It is not an alternate proof of three-dimensional Poincaré.

Use the ambient Euclidean spectral structure from the [Euclidean pricing theorem](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex#L39-L55). Let K be a compact convex body with C² boundary in R³, use outward normal with nonnegative convex principal curvatures, and assume both principal curvatures are at most κ. Let S be a finite ε-net on ∂K in its induced length metric. Write A(S) for the ATG value of the binary shared diagonal D_S(2). Then, with H=(κ₁+κ₂)/2,

    0 ≤ ∫_(∂K) H dA − π A(S) ≤ 2π κ ε².

If each sample is moved by at most η in Euclidean distance, its estimator π A(S) can change by at most 4πη; the perturbation can destroy the one-sided bound.

## Proof

For h_S(u)=max_(s∈S) u·s and uniform U∈S², [ATG Theorem 4.2](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf), with standard Gaussian in R³ in polar coordinates, gives A(S)=4 E h_S(U). Indeed the radial Gaussian mean multiplied by √(2π) is 4. The coefficient of t² in Vol(K+tB), obtained by integrating the exterior normal Jacobian (1+sκ₁)(1+sκ₂), is ∫H dA. It also equals ∫_(S²) h_K dσ: translate K to contain the origin and put δ=1/t. The radial function of B+δK satisfies 1+δh_K(u)+O(δ²) uniformly. The upper bound is by its support function; the lower bound comes by using the translated ball B+δx for any support point x in direction u. The radial formula for volume and rescaling yield the coefficient identity. No strictly positive Gauss curvature is required.

For fixed u, choose its boundary support point x and a closest sample s in the intrinsic distance. Along a length ≤ε unit-speed minimizing boundary geodesic from x to s, the initial tangential velocity has dot product zero with u and the normal acceleration has norm at most κ. For a C² boundary the induced metric is C¹: a constant-speed energy minimizer satisfies the weak geodesic equation and is C² by continuity of its coefficients. No uniqueness is needed. Integrating twice gives 0≤h_K(u)−h_S(u)≤κε²/2. Integrate over the unit sphere. The perturbation estimate follows since the support function changes by at most η pointwise.

## Controls and prior art

- For a unit sphere sampled at the eight normalized cube vertices, h_S(u)=(|u₁|+|u₂|+|u₃|)/√3, so A(S)=2√3, versus the continuum total mean curvature 4π after multiplying by π in the limit.
- Nonconvex counterexample: take a ring torus with major radius R>r and minor radius r. Its convex hull is the radius-R planar disk plus the radius-r ball. The shared diagonal's continuum estimate is π²R+4πr by support additivity; the signed total averaged mean curvature of the actual torus is 2π²R. They differ e.g. at R=2,r=1. The shared diagonal senses the convex hull, not the local nonconvex geometry.
- Do not claim an area–curvature inequality here. Classical Minkowski already gives (∫H)²≥4π Area for smooth convex surfaces using averaged H. Separate comparison targets are [Li–Li](https://arxiv.org/abs/2612.06212) and [Luo–Wei v2](https://arxiv.org/abs/2612.11337v2); this proposition instead bounds sampling error with intrinsic fill distance. Prior-art and formal analytic review remain open.

Next test: ask whether there is a local, boundary-marked aggregation with a low-error limit sensitive to nonconvex geometry. The global support-function statistic cannot pass that test by itself.

The constants, geodesic argument, and torus integral were independently read by a second research seat. This is a manuscript review, not a Lean formalization.

Closest approximation prior art: [Glasauer–Gruber, Forum Math. 9 (1997), Theorem 2](https://www.tha.de/~glasauer/publ/glasgrub.pdf#page=4) already gives a quadratic deterministic mean-width deficit in fill distance measured using the second fundamental form, under positive Gaussian curvature. This note's narrower distinction is an elementary explicit bound in the induced length metric, also allowing zero principal curvature; it does not discover the quadratic order. [R03](R03-local-signed-curvature.md) changes the target to a local oriented estimator, with additional controlled samples and independent numerical checks.
