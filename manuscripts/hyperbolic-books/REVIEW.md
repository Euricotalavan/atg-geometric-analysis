# Internal adversarial review

**Manuscript** [Hyperbolic configurations in Euclidean books](hyperbolic-books.pdf)

For the original version, six AI assistants divided the work among proof reconstruction, a literature check, numerical checks and two separate critical readings of the combined manuscript. The reviews were internal. This record documents the objections tested and the resulting revisions. It carries no external peer-review decision or formal certification.

## Revision 1.2 — nonextension and uniform separation

**What if the old points move?** The proof starts with a fixed normalized realization anywhere in the Section 8 coordinate box. For hypothetical extendible matrices converging to the family, a subsequence of the old coordinates on the family converges inside that box, even at the edge of the parameter domain. The strict reconstruction tests force the same normalized chart for the competing realizations. This yields a uniform separation for the family. Relative openness alone would give separation only on compact subfamilies.

**What if the eighth point approaches the singleton or goes arbitrarily far away?** The near test subtracts the equations at the singleton and divides by the positive radius before taking intervals. The far test uses reciprocal radius and removes the exponential growth. Both closed domains include the limiting faces. Four rational circle charts cover every direction.

**Replay.** We matched all coordinate intervals and page labels in [check_seven.py](check_seven.py) and [check_nonextension.py](check_nonextension.py) by rational comparison after moving the singleton to the third position. An independent reading checked the coefficients from Cramer's rule, signed division, the two series tails, and the exponential decay at the endpoint. The ordinary and optimized Python runs agree.

| Radial coordinate | $(-,-)$ | $(-,+)$ | $(+,-)$ | $(+,+)$ | Undecided |
| --- | ---: | ---: | ---: | ---: | ---: |
| Distance | 27 | 9 | 8 | 27 | 0 |
| Reciprocal distance | 2,392 | 2,986 | 508 | 2,865 | 0 |

The 128 numerical branches and all 8,128 pair comparisons below were rerun. The proof of Theorem 9.1 concerns exact extension of the stated family. The capacity question for other seven-point metrics stays open.

## Revision 1.1 — seven points in four pages

Three AI assistants independently checked geometric reconstruction, interval arithmetic and a separate numerical model. Two read the integrated theorem and proof against [check_seven.py](check_seven.py). The revision specifies that one of the seven labels must be alone on its page. No particular label must be the singleton in an arbitrary example. The angle definition now excludes a midpoint coinciding with its vertex.

**Certificate.** The [R147 proof](../../research/R147-seven-hyperbolic-points-in-four-euclidean-pages.md) solves eleven equations for one parameter triple. Section 8 supplies a second proof from the book coordinates. We checked that the anchor block has inertia $(1,2)$, the ten bordered minors annihilate the entire symmetric Schur complement and the positive pairings put the vectors on one hyperboloid sheet. The two signs lost by squaring the angle and the length ratio are fixed by strict positivity. The proof needs no identity between roots computed in different coordinate systems.

**Arithmetic.** We checked the outward rounding for signed products, division by positive integers, the value and derivative tails after degree 40 in $s$, and the use of a single fixed rational inverse of the midpoint Jacobian at the center. The Jacobian test uses the full product of the coordinate and parameter boxes. The residual test fixes the coordinate center and leaves the parameters free. Normal and optimized Python runs both passed. The bounds below are strict and use the matrix infinity norm.

| Check on the indicated boxes | Certified bound |
| --- | ---: |
| Maximum absolute row sum of the derivative of the contraction | < 0.107 |
| Displacement at the center | < 6.5e−12 |
| 35 principal hyperbolic triple determinants | > 1/25000 |
| 32 absolute doubled Euclidean Gram determinants | > 1/4000 |
| Absolute determinant of the three unfolded positions used for the spine | > 1/2 |
| Singleton reflection test | < −2 |
| Two-pair reflection determinant | < −1/125 |

**Could the same distances hide a different book?** The only three planar quartets force the doubletons by their pairwise intersections. After fixing the orientation of the first pair, reversing one endpoint breaks its within-pair distance. Reversing the singleton violates a positive height product. Reversing the other pair violates a rank-one condition. The reconstructed affine signed distance determines the spine. These tests act on the distance data, so even a putative distant realization of a nearby table must give the same normalized chart. The analytic inverse proves rank three and rules out additional nearby branches.

**Independent numerical check.** A 100-digit Poincaré disk solve used all 21 distance equations and three parameter constraints, including eight perturbations of the central parameters. The largest observed distance discrepancy was below $4\times10^{-100}$. This diagnostic is separate from the interval proof. Neither the computation nor the theorem classifies all seven-point metrics or settles the eight-point problem.

## Original three-page review

1. **Which side is longest?** In the scalar equation, $z$ is the offset opposite the distinguished longest side. Applying the equation in an arbitrary labelling could reject a valid triangle. Theorems 1.2 and 3.1 now explicitly put the longest side in the $c$ position before using that equation or specifying the order along the spine.
2. **Can a short pair straddle the spine?** An earlier count assumed that each prescribed pair occupied one page. Lemma 4.3 removes this hypothesis for three pages. Two straddling pairs would approach two distinct spine points while the third pair stays off the spine. The incidence lemma applies to any pairing in an unfolding. It forces one displacement to become horizontal, with the sum of the two heights negligible relative to that pair's own length. First variation would then equate a hyperbolic angle to its strictly larger Euclidean comparison angle. Theorem 6.1 now allows arbitrary page assignments.
3. **Which limits are controlled?** Theorem 4.2 fixes the number of pages and pairs and takes the angle at the moving center before passing to the limit. The new four-page construction in Section 8 does not require any collapsing limit.
4. **What exactly is counted?** The abstract and Theorems 1.3 and 6.1 distinguish the fixed ratios and pair lengths from the moving scale. All six labels, including the distinction between center and companion, are retained.

## Attempts to break the proofs

### Two-page bounds and Hilbert space

We checked configurations with spine marks, a page containing three or more marks, and collinear triples. The planar obstruction is applied first to the union of two closed pages. A triple in a single closed page propagates collinearity to the other pages. For the Hilbert bound, both signs of the unfolded height occur among the extreme points of the planar triangle. At its strict interior point the absolute height violates affine interpolation of the squared-distance difference to a third page. The argument needs a third occupied open page, and the proof handles the remaining cases separately.

### Calibration

The sign choices of the three inclinations were checked before recovering positive heights. The monotonicity argument in Lemma 3.2 still gives a strictly negative derivative when the two shorter sides are equal. The integration intervals then share just an endpoint. Strict decrease of the logarithmic derivative follows from a positive variance in a power series with positive coefficients. The zero and infinite scale limits bracket a single transverse crossing. Proposition 3.4 treats a varying gap ratio at an equilateral limit, including ratios tending to zero.

### Shrinking pairs and the implicit equations

The first variation divides by one pair length at a time. This avoids a lower bound on the ratio of any two shrinking lengths. For the mixed companion equations both coordinate-axis vanishings hold before imposing horizontal closure. Reflection in the unfolded page reverses the receiving transverse component. For either cycle and all angle choices, the diagonal tilt derivative on an edge of length $D>0$ is

$$
2\left(\kappa_i\sigma_i\sigma_j+\frac{D}{\sinh D}\right)\sin\theta_j.
$$

It cannot vanish because $0<D/\sinh D<1$ and $0<\theta_j<\pi$. At zero radii with trial tilts one has $\phi_i=\theta_i+(\kappa_i-1)\beta_i$. Substituting $\phi_i=\theta_i$ too early would lose the negative angular choices. The tilt equations first give $\beta_i(t,\mathbf 0)=0$ for every nearby scale. Only then does the scalar derivative reduce to the derivative of the calibration equation.

### Exhaustion and distinctness

Two cycles, eight tangent sign triples and eight angular sign triples give 128 local choices. A compactness argument puts every putative omitted sequence in one of the local charts. Recovering the labelled hyperbolic points from the three noncollinear centers fixes the cycle and tangent signs. Flipping the remaining outgoing angle sign changes a squared distance by $4r_i r_j|\sin b_i\sin\delta_j|>0$, even when other signs are also varied. The proof uses general position to exclude $b_i=0$.

The count assumes a fixed compact interval of positive center scales containing the calibration scale in its interior. It does not count unlabelled configurations, require the perturbed scale to stay fixed, or handle escape to zero or infinity. No explicit universal smallness threshold is claimed.

## Numerical cross-check

The [companion program](check_splittings.py) uses mpmath 1.3.0 at 100 decimal digits. For center ratios $2:3:4$ and pair lengths $(0.01,0.02,0.03)$, it reconstructs disk and book coordinates and compares all 15 distances and all 20 triangle slacks on each branch. The slack is the sum of the two shorter distances minus the longest.

| Quantity | Section 7 branch | All branches |
| --- | ---: | ---: |
| Branches computed | 1 | 128 |
| Scale | 1.08048917096842 | 1.06317121773924 to 1.10686330488886 |
| Largest absolute distance discrepancy | 2.57e−100 | 2.37e−99 |
| Smallest triangle slack | 2.33e−10 | 1.11e−10 |
| Distinct pairs of matrices compared | — | 8,128 |
| Minimum entrywise sup-norm separation | — | 0.00147734768672 |

The limiting scale is approximately 1.08510262535494. These are floating-point diagnostics for one input. They provide neither rigorous error bounds nor an exhaustive search for other solutions. The mathematical count depends on Sections 4–6.

## Editorial status

The anonymous draft has been compiled and visually inspected. The internal PDF links resolve to pages in the document. The original research notes and earlier manuscript remain separate. AI assistance included mathematical derivations, drafting, editing, checking and code. Before submission, the authors should verify the proofs and attribution, decide on authorship, and adapt the manuscript and disclosure to the selected journal. The literature check does not establish priority.
