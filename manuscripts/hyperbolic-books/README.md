# Hyperbolic configurations in Euclidean books

[Read the paper (PDF)](hyperbolic-books.pdf) · [LaTeX source](hyperbolic-books.tex) · [Seven-point certificate](check_seven.py) · [Six-point example](check_splittings.py) · [Internal review](REVIEW.md)

**Revision 1.1** · 19 pages · Anonymous manuscript in metric geometry. A Euclidean book consists of half-planes glued along a common boundary line. We ask how many points of the hyperbolic plane can be placed in such a book while preserving every pairwise distance.

## Results

- **Size.** A noncollinear hyperbolic set realized in an $m$-page book has at most $2m$ points. Three pages accommodate six with no three collinear. If the same metric also embeds in a real Hilbert space, the bound drops to $m+1$ for $m\ge 3$.
- **Triangle calibration.** Fix strict side ratios. A book with at least three pages can match both the sides and the angles of the hyperbolic triangle at some scale exactly when one side is uniquely longest. The positive scale is unique, simple and real analytic in the ratios.
- **Three-page classification.** Split each vertex into a labelled center and companion. Fix the ratios above with a unique longest side, and allow the center scale to vary in a fixed compact subinterval of $(0,\infty)$ containing the calibration scale in its interior. Every sufficiently small positive triple of independently prescribed pair lengths gives precisely **128 labelled distance matrices** realized in both spaces for three pages. The page assignment follows from the distances. The count retains all six labels.
- **Four pages.** Theorems 1.4 and 8.1 give $7\le N_{\mathrm{gp}}(4)\le N(4)\le8$. A relatively open subset of the labelled seven-point metrics common to the hyperbolic plane and the four-page book is a three-dimensional real analytic manifold. Its metrics are in general position and determine both realizations up to isometry. Each has three pairs and a singleton on separate open pages. Whether eight points fit remains open.

## What changed in revision 1.1

The [original version](https://github.com/Euricotalavan/atg-geometric-analysis/tree/0bff707719b765440ec000fc07960a4632893d3e/manuscripts/hyperbolic-books) asked whether four pages admit seven points. The [R147 construction](../../research/R147-seven-hyperbolic-points-in-four-euclidean-pages.md) answered that question. The new Section 8 starts from the geometry of that example and supplies a separate certificate using 13 book coordinates and ten bordered minors of the hyperbolic Gram matrix. The new proof recovers the page partition and the spine from distances, giving uniqueness and local exhaustiveness. The original notes and [R147 checker](../../scripts/r147-exact-seven-four-page-q54.mjs) remain intact.

The three independent parameters are the cosine of the hyperbolic angle $\angle BAP$ for the midpoint $P$ of $P_-P_+$, the length ratio $d(Q_-,Q_+)/d(P_-,P_+)$, and the singleton height $h_D$. Each can vary by less than $10^{-13}$ about the corresponding entry of $(0.9,1,0.044)$. The coordinate box of radius $10^{-10}$ in equation (8.5) encloses the solutions. Its center is only the starting point of the certificate. The theorem makes a local assertion in the space of admissible distance matrices.

## Reproduction

The source contains all three figures and the bibliography. Run the following in this directory with a standard TeX Live installation including AMS classes, Latin Modern, TikZ, microtype, hyperref and bookmark.

~~~sh
latexmk -pdf -interaction=nonstopmode -halt-on-error hyperbolic-books.tex
~~~

Alternatively, run `pdflatex hyperbolic-books.tex` until the cross-references stabilize.

### Four-page proof

Run the interval certificate from this directory with Python 3. It uses only the standard library and takes no input.

~~~sh
python check_seven.py
~~~

The program checks the uniform contraction in Lemma 8.3, all 35 triple determinants, the 32 excluded quartets and the reflection tests. Every inequality is decided with integers and rational numbers. The geometric implications are proved in Section 8.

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
