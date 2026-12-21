# R136 bounded obstruction to a third perpendicular station

Let four tower marks on a common hyperbolic geodesic have its signed unit-speed parameters \(-2,-1,1,2\). Let three station marks have distinct signed parameters \(d_i\in[-1,1]\) on the perpendicular geodesic through the tower midpoint. The resulting seven-site table does not embed in a Euclidean book with at most four pages. This is a restricted family, not a claim about arbitrary seven-site hyperbolic metrics, arbitrary radii, or arbitrary spectral realizations.

## The tower placement need not be fixed in advance

In any isometric realization, the four tower marks lie on one geodesic in the book because their ordered distances saturate triangle equality. Adjacent book pages unfold to one Euclidean plane, so this geodesic either lies wholly in one page or crosses the spine exactly once between two pages. In the latter case its perpendicular-to-spine speed is \(w>0\); after translation and choice of horizontal orientation, a tower mark of parameter \(j\) has horizontal position and height
\[
 x_j=c(j-t_0),\qquad y_j=w|j-t_0|,\qquad c^2+w^2=1.
\]
Here \(t_0\) is its signed crossing parameter.

A genuine off-tower station cannot share one of the tower pages or lie on the spine: unfolding the station and tower to one Euclidean plane would make distance squared minus \(j^2\) affine in \(j\). This is impossible for three distinct tower marks. Indeed, if \(C=\cosh d>1\) for an off-tower station and the tower-coordinate foot is \(\eta\), its hyperbolic distances are \(H(t)=\operatorname{arcosh}(C\cosh(t-\eta))\). Differentiating gives
\[
 (H^2-t^2)''=2(1-H'^2)(H\coth H-1)>0 .
\]
The same strict convexity argument rules out a tower staying on one page, or any crossing outside \((-1,1)\): at least three tower points then lie in one closed same-side planar arm, into which the station can be unfolded. Therefore an off-tower station lies on another page, has strictly positive height \(h\), and \(t_0\in(-1,1)\).

Each perpendicular station is equidistant from the \(+j\) and \(-j\) tower marks for both \(j=1,2\). For a station with horizontal coordinate \(x\) and height \(h\) on a different page,
\[
 D_j^2=(x-c(j-t_0))^2+(h+w|j-t_0|)^2.
\]
Subtract the negative-\(j\) equation from the positive-\(j\) one to get \(j(t_0+cx)+wh\,t_0=0\). The two different \(j\)'s force \(t_0=0\) and \(cx=0\). Consequently all the real station squared norms relative to the spine midpoint are forced:
\[
 x^2+h^2=a(d):=2W_1(d)-W_2(d),\qquad
 W_j(d)=\operatorname{arcosh}(\cosh j\cosh d)^2-j^2 .
\]
This identity is independent of the book tower's angle. If one selected station is itself the origin \(d=0\), it is the midpoint on the tower geodesic and the same identity holds.

## Why the third station fails

There are at most two pages unused by the tower. Unfold these two pages into a plane. The three stations would have Euclidean distances \(|d_i-d_j|\); hence they lie on a single unit-speed Euclidean line, with coordinates \(P_i=P_*+d_i u\), \(|u|=1\). This remains true for a station on the spine. In particular \(d_i^2-|P_i|^2\) would have to be an affine function of \(d_i\) on all three station parameters.

But the forced radial defect \(\delta(d)=d^2-2W_1(d)+W_2(d)\) is strictly convex on this interval. The outward certificate covers \([0,1]\) with 128 interval cells, and proves \(\delta''>.3860461\); evenness supplies the other half. Specifically \(W_j''-2=2E_j\), with
\[
 E_j=\frac{\cosh^2j-1}{U_j^2-1}(H_j\coth H_j-1),\qquad
 U_j=\cosh j\cosh d,\quad H_j=\operatorname{arcosh}U_j .
\]
The scalar factor \(H\coth H-1\) is increasing for \(H>0\), so its interval range is enclosed by outward endpoint evaluations. The exact arithmetic shows \(\delta''=2(E_2-2E_1)>0\). Three distinct points of \(\delta\)'s graph cannot lie on an affine line, contradicting the required embedding.

This excludes extending the R134 tower-and-station pattern by a third perpendicular station at \(|d|\le1\), even with genuine reselected tower placements and two station pages. It does not exclude stations farther away: the radial defect curvature changes sign farther out, so this argument cannot be extended to all radii without different ideas. Nor does it exclude seven-mark sets with a different incidence pattern.


## Reproduce the certificate

Run `node experiments/r136-bounded-perpendicular-stations-q54.mjs` from the repository root. The first output is the R134 positive control; the second certifies the R136 curvature bound over 128 closed cells with outward BigInt arithmetic. The lower bound `0.3860461` is an exact assertion, not inferred from displayed floating-point output. This checker is not a Lean formalization.
