# Hyperbolic configurations in Euclidean books

[Read the paper (PDF)](hyperbolic-books.pdf) · [LaTeX source](hyperbolic-books.tex) · [Seven-point certificate](check_seven.py) · [Nonextension certificate](check_nonextension.py) · [Six-point example](check_splittings.py) · [Internal review](REVIEW.md)

**Revision 1.2** · 21 pages · Anonymous manuscript in metric geometry. A Euclidean book consists of half-planes glued along a common boundary line. We ask how many points of the hyperbolic plane can be placed in such a book while preserving every pairwise distance.

## Results

- **Size.** A noncollinear hyperbolic set realized in an $m$-page book has at most $2m$ points. Three pages accommodate six with no three collinear. If the same metric also embeds in a real Hilbert space, the bound drops to $m+1$ for $m\ge 3$.
- **Triangle calibration.** Fix strict side ratios. A book with at least three pages can match both the sides and the angles of the hyperbolic triangle at some scale exactly when one side is uniquely longest. The positive scale is unique, simple and real analytic in the ratios.
- **Three-page classification.** Split each vertex into a labelled center and companion. Fix the ratios above with a unique longest side, and allow the center scale to vary in a fixed compact subinterval of $(0,\infty)$ containing the calibration scale in its interior. Every sufficiently small positive triple of independently prescribed pair lengths gives precisely **128 labelled distance matrices** realized in both spaces for three pages. The page assignment follows from the distances. The count retains all six labels.
- **Four pages.** Theorems 1.4 and 8.1 give $7\le N_{\mathrm{gp}}(4)\le N(4)\le8$. A relatively open subset of the labelled seven-point metrics common to the hyperbolic plane and the four-page book is a three-dimensional real analytic manifold. Its metrics are in general position and determine both realizations up to isometry. Each has three pairs and a singleton on separate open pages. Whether eight points fit remains open.
- **Nonextension.** Theorem 9.1 gives one positive lower bound on the sup-norm distance between this entire family and every seven-point restriction of an eight-point metric common to the two spaces. It permits all placements of the old points. The theorem gives no numerical value for this separation.

## What changed in revision 1.2

Section 9 rules out an eighth point on the singleton page, even in the limits where it collides with the singleton or escapes to infinity. Four linear consequences of the hyperbolic Gram equations suffice. This version combines the uniform coordinate test with reconstruction from Section 8 to obtain separation in distance coordinates. Section 8 now writes out the analytic inverse on a neighborhood of the data. The disk distance formula in Section 7 matches the numerical program.

The [fixed-configuration argument](../../research/R151e-fixed-seven-all-ABD-no-go.md) and the [family exclusion](../../research/R188-r147-family-no-exact-eighth-any-book-layout-proof.md) are antecedents. The paper uses its own coordinate box and a separate integer certificate. It does not require a comparison of the sizes of the two parameter domains.

## What changed in revision 1.1

The [original version](https://github.com/Euricotalavan/atg-geometric-analysis/tree/0bff707719b765440ec000fc07960a4632893d3e/manuscripts/hyperbolic-books) asked whether four pages admit seven points. The [R147 construction](../../research/R147-seven-hyperbolic-points-in-four-euclidean-pages.md) answered that question. The new Section 8 starts from the geometry of that example and supplies a separate certificate using 13 book coordinates and ten bordered minors of the hyperbolic Gram matrix. The new proof recovers the page partition and the spine from distances, giving uniqueness and local exhaustiveness. The original notes and [R147 checker](../../scripts/r147-exact-seven-four-page-q54.mjs) remain intact.

The three independent parameters are the cosine of the hyperbolic angle $\angle BAP$ for the midpoint $P$ of $P_-P_+$, the length ratio $d(Q_-,Q_+)/d(P_-,P_+)$, and the singleton height $h_D$. Each can vary by less than $10^{-13}$ about the corresponding entry of $(0.9,1,0.044)$. The coordinate box of radius $10^{-10}$ in equation (8.5) encloses the solutions. Its center is only the starting point of the certificate. The theorem makes a local assertion in the space of admissible distance matrices.

## Reproduction

The source contains all three figures and the bibliography. Run the following in this directory with a standard TeX Live installation including AMS classes, Latin Modern, TikZ, booktabs, microtype, hyperref and bookmark.

~~~sh
latexmk -pdf -interaction=nonstopmode -halt-on-error hyperbolic-books.tex
~~~

Alternatively, run `pdflatex hyperbolic-books.tex` until the cross-references stabilize.

### Four-page proof

Run both interval certificates with Python 3.9 or later. They use only the standard library and take no input.

~~~sh
python3 check_seven.py
python3 check_nonextension.py
~~~

The first program checks the uniform contraction in Lemma 8.3, all 35 triple determinants, the 32 excluded quartets and the reflection tests. Every inequality is decided with integers and rational numbers. Section 8 proves the geometric implications. The second program verifies the exclusion in Section 9. It discards 71 terminal rectangles near the singleton and 8,751 in the reciprocal distance coordinate, with none undecided.

### Three-page illustration

The following optional numerical checks use Python 3 and mpmath 1.3.0.

~~~sh
python -m pip install mpmath==1.3.0
python check_splittings.py
python check_splittings.py --all
~~~

The default run prints the coordinates and all fifteen distance comparisons from Section 7. The second run compares all 128 branches for the same input. See the [review record](REVIEW.md) for the numerical results and their limitations.

## Research notes

The original notes remain available for provenance.

| Topic | Notes |
| --- | --- |
| Upper bound and general position | [R134b](../../research/R134b-sharp-three-page-book-bound.md), [R143](../../research/R143-general-position-and-triangle-calibration-classification.md) |
| Calibration and cyclic splitting | [R138b](../../research/R138b-angle-compatible-book-triangle.md), [R139](../../research/R139-regular-cyclic-splitting-three-page-book.md), [R141](../../research/R141-all-shape-angle-calibration.md), [R141b](../../research/R141b-all-shape-cyclic-six-corollary.md) |
| Ties for the longest side | [R143d](../../research/R143d-every-root-asymptotics-near-longest-side-ties.md), [R143k](../../research/R143k-unique-simple-calibration-near-longest-ties.md) |

The manuscript gives complete arguments, including the global scale theorem in Section 3, forced pairing in Section 4 and the local classification in Section 6. It can be read independently of the [earlier working draft](../six-hyperbolic-points-in-a-priced-euclidean-book-v0.1.md).
