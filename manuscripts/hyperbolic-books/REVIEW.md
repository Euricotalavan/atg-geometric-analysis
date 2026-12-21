# Internal adversarial review

**Manuscript** [Hyperbolic configurations in Euclidean books](hyperbolic-books.pdf)

Six AI assistants divided the work among proof reconstruction, a literature check, numerical checks and two separate critical readings of the combined manuscript. The reviews were internal. This record documents the objections tested and the resulting revisions. It carries no external peer-review decision or formal certification.

## Revisions prompted by review

1. **Which side is longest?** In the scalar equation, $z$ is the offset opposite the distinguished longest side. Applying the equation in an arbitrary labelling could reject a valid triangle. Theorems 1.2 and 3.1 now explicitly put the longest side in the $c$ position before using that equation or specifying the order along the spine.
2. **Can a short pair straddle the spine?** An earlier count assumed that each prescribed pair occupied one page. Lemma 4.3 removes this hypothesis for three pages. Two straddling pairs would approach two distinct spine points while the third pair stays off the spine. The incidence lemma applies to any pairing in an unfolding. It forces one displacement to become horizontal, with the sum of the two heights negligible relative to that pair's own length. First variation would then equate a hyperbolic angle to its strictly larger Euclidean comparison angle. Theorem 6.1 now allows arbitrary page assignments.
3. **Which limits are controlled?** Theorem 4.2 fixes the number of pages and pairs and takes the angle at the moving center before passing to the limit. The four-page discussion in Section 7 conditions its conclusion about the singleton on a finite limit. A general reduction of the seven-point problem to a collapsing family remains open.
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

The anonymous draft has been compiled and visually inspected. Its 85 internal PDF links resolve to pages in the document. The original research notes and earlier manuscript remain separate. AI assistance included mathematical derivations, drafting, editing, checking and code. Before submission, the authors should verify the proofs and attribution, decide on authorship, and adapt the manuscript and disclosure to the selected journal. The literature check does not establish priority.
