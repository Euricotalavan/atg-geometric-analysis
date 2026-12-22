# Independent R167 audit: balanced cuts and the parallel-bank obstruction

**PASS, with explicit dimension and height scope.**

For \(D=\mathrm{diag}(t,-t)\) and \(B\) the off-diagonal \(s\)-matrix,
Duhamel's expansion of \(\tfrac12\mathrm{tr}\exp(D+B)\) has vanishing
odd switch terms. A \(2k\)-switch term contributes the positive
pushforward of its time-simplex measure (weight \(s^{2k}/2\)
for each starting state) under the signed alternating sum of holding
times, whose absolute value is at most 1. The total measure has mass
\(\cosh s\). More explicitly at two switches, if \(v\) is the middle
holding time, its density on \([0,1]\) is \(1-v\) before weighting.
The two trace states push via \(t_{\mathrm{Lap}}=\pm(1-2v)\), giving
densities \(s^2(1+t_{\mathrm{Lap}})/8\) and
\(s^2(1-t_{\mathrm{Lap}})/8\). Their sum is
\((s^2/4)\,dt_{\mathrm{Lap}}\) on \([-1,1]\).
Thus for \(s>0\) the full measure dominates a strictly positive
Lebesgue density on the interior.

Expanding the determinant and symmetrizing over four independent
variables gives the asserted Andréief identity, with \(1/4!\).
For distinct ray coordinates, a nonzero combination of four real
exponentials has at most three distinct real zeros by dividing out
the first exponential and applying Rolle inductively; this includes
a missing first coefficient by reduction to fewer nonzero terms.
Hence the exponential determinant has no zero on the connected
ordered chamber. Evaluating equally spaced integration nodes
there gives a Vandermonde with positive points and positive row
factors. The descending list of the negatives of the four sorted
second coordinates uses reversal parity \((-1)^6=+1\).
The product's sign is unchanged by a common node permutation and
vanishes at repeated nodes. Four disjoint interior intervals have a
strictly positive contribution. The kernel determinant is therefore
strictly positive on the sorted lists.

This use of positivity needs distinct parallel affine lines
with perpendicular separation \(s>0\) and distinct folded
coordinates of the four points *within* each bank. It is not
positivity for arbitrary heights. On the same affine line
\(F_0(u-v)=\cosh u\cosh v-\sinh u\sinh v\) has rank at most
two. Fixed-entry tolerance follows by telescoping each product:
\(4!\cdot4\delta(B+\delta)^3\) is valid.

Whole-page balanced cuts with all sixteen wires retained exist for
both eligible page occupancies. They must have rank at most three
for a target in curvature \(-1\) **H²** (the 3-dimensional
Lorentz ambient, not a general hyperbolic dimension). In the
general height or arbitrary bipartition test use the actual literal
book distances, including same-original-page crossings of a cut;
one common sign-opposite bank fold is only justified for disjoint
sets of original pages. The split- vs unsplit-omission counts are
20 and 15, respectively. Each split determinant is affine in the
one unknown entry and all affine equations must share a common
\(z>1\) meeting retained triangle bounds. If every cofactor vanishes
and every intercept is zero, these cuts impose no value on \(z\).
When using full provisional book entries, every split cut with
nonzero cofactor participates in consistency, even one with
\(D_{\mathrm{book}}=0\), which then forces the entry to stay
unchanged. Nonzero unsplit determinants reject immediately;
complementary side-bit strings encode the necessary splitting of all
nonzero determinants. No inter-bank rank screen alone supplies a
global positive-norm Lorentz realization, a 27-wire construction,
or a global impossibility at arbitrary heights. No repo edits.