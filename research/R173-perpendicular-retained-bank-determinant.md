# Exact perpendicular-bank Lorentz obstruction

A fully retained \(4\mid4\) cross cut of eight Euclidean-book sites cannot agree with one hyperbolic plane if the two folded banks lie on perpendicular affine lines and their four distances to the two lines' intersection are distinct within each bank. Fold the two banks to opposite sides of the common spine as usual, so all sixteen cut lengths are the Euclidean chords in this one chart. The conclusion uses no within-bank matches and no convexity or prescribed page incidences. For a 27-mask in the balanced four-double slate at least one such fully retained whole-page cut always exists, by placing both omission endpoints in one bank. The hypothesis here is that such a cut has the stated perpendicular geometry; an arbitrary 27-mask need not satisfy it.

## A quantitative kernel lemma

For \(m\ge1\) and
\[
 0\le x_1<\cdots<x_m,\qquad 0\le y_1<\cdots<y_m,
\]
let \(K_{ij}=\cosh\sqrt{x_i+y_j}\). Write \(N=m(m-1)/2\) and \(\Delta(x)=\prod_{i<j}(x_j-x_i)\). Then
\[
 (-1)^N\det K \ \ge\ C_m\,\Delta(x)\Delta(y)>0,
 \qquad
 C_m=\frac{\pi^{m/2}4^{-m(m-1)}}
 {\displaystyle\prod_{j=1}^{m-1}j!\,
  \prod_{j=0}^{m-1}\Gamma(j+m-\tfrac12)}.
\tag{1}
\]
A factor with no indices is one. The constant is positive (and in fact rational by the half-integer gamma formula).

Expand the kernel in two nonnegative coordinate powers:
\[
 \cosh\sqrt{x+y}=\sum_{k,l\ge0}
    B_{kl}x^k y^l,\qquad
 B_{kl}=\frac{\sqrt\pi}{4^{k+l}k!l!\,\Gamma(k+l+\tfrac12)}.
\tag{2}
\]
This follows by binomial expansion of \(\sum (x+y)^n/(2n)!\) and the half-integer gamma identity. We show that every square minor of \(B\) of order \(m\), with row and column indices increasing, has strict sign \((-1)^N\).

To see this, discard positive factors and set \(\alpha=\tfrac12\). For chosen rows \(k_i\) put \(M=\max_i k_i\). Multiply the column at \(l\) by \(\Gamma(l+M+\alpha)\). The new entries are
\[
 \prod_{q=k_i}^{M-1}(l+\alpha+q)=P_{M-k_i}(l+\alpha),
 \quad P_d(X)=\prod_{q=M-d}^{M-1}(X+q).
\]
Reverse the row order; the degrees \(d\) are now strictly increasing, and the column arguments \(X=l+\alpha\) are strictly positive and increasing. Every such determinant of \(P_d(X)\) is strictly positive. The following elementary coefficient argument verifies this last point, including nonconsecutive degrees.

Let \(A_{d,h}\) be the coefficient of \(X^h\) in \(P_d(X)\). It is a path matrix on the lattice from source \((-d,0)\) to sink \((0,h)\): one step to the right from column \(\xi\) either preserves height with weight \(M+\xi\) or increases height by one with weight \(1\). For \(d\le M\) all weights are nonnegative and path enumeration is exactly the product \(P_d\). In a minor, sources with increasing \(d\) are ordered right to left, and sinks with increasing \(h\) bottom to top. A permutation with an inversion cannot be represented by vertex-disjoint paths: at the later source's column, the path from the farther-left source is at least as high, but at their inverted sinks it is lower, so they share a vertex. Expanding the determinant, all intersecting path families cancel by the usual involution that interchanges the two tails at their first common vertex. Thus all ordered coefficient minors are nonnegative. For the columns \(h_i=d_i\) the minor is triangular with diagonal one.

The monomial evaluation minors \(\det(X_j^{h_i})\) for strictly increasing exponents are positive at strictly positive increasing arguments and nonnegative at increasing nonnegative arguments. For completeness, a nontrivial sum of \(m\) distinct powers has at most \(m-1\) distinct positive zeros, by dividing by its lowest present power and using Rolle inductively. The determinant therefore never vanishes on the connected ordered positive domain. Its sign is positive by bringing the arguments toward a common positive point: its Taylor leading determinant is the Vandermonde of the exponents times positive powers, factorials and the point Vandermonde. Continuity gives nonnegativity when the first argument is zero; consecutive exponents \(0,\ldots,m-1\) still give the usual strict Vandermonde. Cauchy–Binet applied to \(P_d(X)=\sum_h A_{d,h}X^h\) now proves the strict positivity claimed above, using the positive term \(h_i=d_i\). Reversing the original coefficient rows back gives their sign \((-1)^N\).

For (1), truncate both indices in (2) at a finite cutoff and apply Cauchy–Binet twice to the evaluation matrix. After the common sign \((-1)^N\) is factored out, every term is nonnegative. The term with row and column exponents both \(0,\ldots,m-1\) is \(\Delta(x)\Delta(y)\) times the absolute coefficient determinant of that contiguous block. In that block the degree-reversal argument reduces to the ordinary Vandermonde at \(0,1,\ldots,m-1\); restoring the positive factors gives precisely \(C_m\). The truncated entries converge to \(K_{ij}\), so their determinants converge as well. The same lower bound holds in the limit.

## Apply to the retained book cut

Translate the two perpendicular lines' intersection to the origin, with signed along-line coordinates \(t_i,s_j\). The retained book cross lengths are \(\sqrt{t_i^2+s_j^2}\), so after independent row and column ordering by \(x_i=t_i^2,y_j=s_j^2\), (1) with \(m=4\) gives a strictly positive determinant. In a genuine common hyperbolic realization the same matrix has entries \(\cosh d_H(i,j)\), each a signed Lorentz product of a vector from one bank and a vector from the other in a three-dimensional space. Its rank is at most three, a contradiction.

The conclusion persists in an open neighborhood of each such finite cross configuration, by the explicit strict determinant margin and continuity. Distinct **absolute** distances within each bank matter: equal opposite signed coordinates give repeated kernel rows or columns and the perpendicular test then need not detect a contradiction. This is a nonparallel, non-asymptotic family, not a theorem for all affine-bank angles or for unrestricted four-page realizations.

## A control where local whole-block incidence passes

Take the spine to be horizontal. Two pages in the first bank have common longitude zero and height pairs \(\{1,4\}\) and \(\{2,3\}\), respectively. The other two pages have height one and longitude pairs \(\{-1,2\}\) and \(\{-3,4\}\). Designate an omitted wire inside the latter bank. In each intact cross pair of pages, the same-height pair straddles longitude zero. After unfolding that pair with the vertical page, the nearer of the vertical page's two sites is strictly inside the triangle formed by its farther mate and the straddling pair. The intact vertical-bank quartet is collinear. Thus no intact whole-page-pair quartet is strictly convex in its Euclidean unfolding, and the vertical bank's height intervals also pass the strict nesting test. Nevertheless the two banks in the retained cross chart lie on perpendicular lines \(x=0\) and \(y=-1\), with distinct absolute distances \(2,3,4,5\) and \(1,2,3,4\) from their intersection, respectively. The cut determinant in (1) rules out the full 27 matching. This is a book control passing these local incidence screens, not a claim that their remaining individual constraints or the designated missing edge have hyperbolic realizations.

## An explicit near-perpendicular aperture

For lines making angle \(\theta\), keep signed along-line coordinates \(t_i,s_j\) with absolute values at most \(R>0\), and retain distinct \(x_i=t_i^2,y_j=s_j^2\). Their squared cross chords differ from the perpendicular chords by at most \(2R^2|\cos\theta|\). On squared chord arguments in \([0,4R^2]\) the derivative of \(z\mapsto\cosh\sqrt z\) is at most \(\sinh(2R)/(4R)\), so each kernel entry changes by at most \((R/2)\sinh(2R)|\cos\theta|\). Both matrices have entries bounded by \(C=\cosh(2R)\). Telescoping each product in the determinant expansion bounds the determinant change by \(m\,m!\,C^{m-1}(R/2)\sinh(2R)|\cos\theta|\). Hence the same retained-cut obstruction is certified whenever
\[
 |\cos\theta|
  <\frac{C_m\Delta(x)\Delta(y)}
          {m\,m!\,C^{m-1}(R/2)\sinh(2R)}.
\]
This conservative explicit aperture needs no assumption that an interpolating rotation itself gives book tables.