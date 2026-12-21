# Hyperbolic configurations in Euclidean books

[Read the paper (PDF)](hyperbolic-books.pdf) · [LaTeX source](hyperbolic-books.tex) · [Numerical example](check_splittings.py) · [Internal review](REVIEW.md)

An anonymous, 15-page manuscript in metric geometry. A Euclidean book consists of half-planes glued along a common boundary line. We ask how many points of the hyperbolic plane can be placed in such a book while preserving every pairwise distance.

## Results

- **Size.** A noncollinear hyperbolic set realized in an $m$-page book has at most $2m$ points. Three pages accommodate six with no three collinear. If the same metric also embeds in a real Hilbert space, the bound drops to $m+1$ for $m\ge 3$.
- **Triangle calibration.** Fix strict side ratios. A book with at least three pages can match both the sides and the angles of the hyperbolic triangle at some scale exactly when one side is uniquely longest. The positive scale is unique, simple and real analytic in the ratios.
- **Local classification.** Split each vertex into a labelled center and companion. Fix the ratios above with a unique longest side, and allow the center scale to vary in a fixed compact subinterval of $(0,\infty)$ containing the calibration scale in its interior. Every sufficiently small positive triple of independently prescribed pair lengths gives precisely **128 labelled distance matrices** realized in both spaces for three pages. The page assignment follows from the distances. The count retains all six labels.

Section 7 gives a numerical illustration and records the four-page question as it stood when this version was written. The later [R147 certificate](../../research/R147-seven-hyperbolic-points-in-four-euclidean-pages.md) realizes seven points in general position in four pages, matching all 21 distances. Whether eight points fit remains open. The PDF and TeX are unchanged; this status note concerns the usual book metric, not simultaneous spectral pricing.

## Reproduction

The source contains both figures and the bibliography. Run the following in this directory with a standard TeX Live installation including AMS classes, Latin Modern, TikZ, microtype, hyperref and bookmark.

~~~sh
latexmk -pdf -interaction=nonstopmode -halt-on-error hyperbolic-books.tex
~~~

Alternatively, run `pdflatex hyperbolic-books.tex` until the cross-references stabilize. The computations are optional. With Python 3 and mpmath 1.3.0, run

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
