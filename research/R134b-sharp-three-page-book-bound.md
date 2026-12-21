# R134b. Six is sharp for the unmodified three-page book

[The six-mark construction R134](R134-six-hyperbolic-marks-direct-priced-book.md) cannot be improved to seven while staying in a direct single Euclidean three-page book. This is an isometric metric obstruction, with no assumed reflection, axial constraints, chosen earlier labels, gate order, tensor conditions, or radii.

**Lemma (strict chord comparison).** Let \(\gamma\) be a unit-speed hyperbolic geodesic and let \(P\) lie off its complete line. Then \(t\mapsto d_{\mathbb H}(P,\gamma(t))^2-t^2\) is strictly convex. Indeed put the line and the point in hyperbolic Fermi coordinates. For a signed shift \(u\) and \(C>1\), their distance is \(H(t)=\operatorname{arcosh}(C\cosh(t-u))>0\). Differentiating gives
\[
1-H'(t)^2=\frac{C^2-1}{\sinh^2 H(t)},\qquad
H''(t)=(1-H'(t)^2)\coth H(t).
\]
Consequently
\[
(H(t)^2-t^2)''=2(1-H'(t)^2)\bigl(H(t)\coth H(t)-1\bigr)>0
\]
since \(x\cosh x>\sinh x\) for \(x>0\). In particular, on a nontrivial segment, the squared distances from an external \(P\) to a strict geodesic division point are strictly below the Euclidean squared-distance interpolation formula with the same side lengths.

**Lemma (five in a plane).** If a set of at least five distinct hyperbolic-plane marks embeds isometrically in a Euclidean plane, it is collinear in the hyperbolic plane.

If three Euclidean images are collinear, triangle equality forces the same ordered hyperbolic triple on its geodesic. Any off-line fourth mark would violate the strict chord comparison at the middle point, since the Euclidean comparison is equality. Hence all marks are on that hyperbolic geodesic.

Otherwise take any five Euclidean images. They contain four in convex position. The elementary planar fact follows as follows. If the convex hull has at least four vertices, use four of them. If the hull is a triangle, draw the line through the two interior points, and choose the two hull vertices on the same side of that line. Both hull vertices remain extreme, and the two interior points are the endpoints of an exposed side of the four-point hull; all four are extreme because no three are collinear.

Now let \(A,B,C,D\) be those four images in cyclic order and \(Q\) the strictly interior intersection of their diagonals. In the hyperbolic target take \(Q'\) on the diagonal corresponding to \(AC\) at the same fraction as \(Q\). Neither \(B\) nor \(D\) is collinear with the hyperbolic \(A,C\), since their distances do not saturate triangle equality. Strict chord comparison therefore yields
\[
d_{\mathbb H}(B,Q')<|B-Q|,
\qquad
d_{\mathbb H}(D,Q')<|D-Q|.
\]
The right hand sides sum to \(|B-D|\), contradicting the hyperbolic triangle inequality and exact equality of the \(B,D\) wire. This proves the planar lemma.

**Theorem (three-page sharpness).** Consider any isometric embedding of a finite subset of \(\mathbb H^2\) into the standard \(m\)-page Euclidean book, \(m\ge2\). If the subset is not collinear, it has at most \(2m\) marks. In particular, the [R134 six-site example](R134-six-hyperbolic-marks-direct-priced-book.md) attains the bound when \(m=3\).

If at most two pages contain any marks off the spine, the entire configuration unfolds into one Euclidean plane (or is on the spine); the planar lemma gives at most four marks in the noncollinear case. Otherwise discard unused pages and apply the following count with the occupied pages. Assign each mark on the spine to one of those pages for counting. If there are at least \(2m+1\) marks, the two most populated pages contain at least five in total. Their actual union unfolds to a Euclidean plane, so the corresponding hyperbolic marks all lie on a geodesic. The more populated page contains at least three of those marks. Take three distinct such marks: their exact triangle equality makes their actual images collinear within that page. For any remaining mark in any other page, unfold its page with this populated page. If its hyperbolic counterpart were off the old geodesic, the three true physical collinear reference stations would contradict the same strict chord comparison. Thus the entire hyperbolic set is collinear.

This upper bound is for the **unmodified** Euclidean book metric, even with arbitrary spine locations and page assignments. It does not apply after additional ruled planar folds, point tails, or into arbitrary spectral realizations. Sharpness is established here for three pages, not for general \(m\).
