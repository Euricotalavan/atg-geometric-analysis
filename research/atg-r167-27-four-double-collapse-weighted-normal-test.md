# R167: weighted edge-normal obstruction for a four-double 27 collapse

Consider a sequence of literal Euclidean books with two marks in each of four distinct pages, no spine marks, and eight matching hyperbolic labels in each member. A fixed unique wire is allowed to disagree; all others agree. Let \(\ell_i>0\) be the within-page book length, tending to zero for every page \(i\). Assume, after fixing book spine coordinates and passing to a subsequence, the four book double centers tend to finite points in their respective **open** pages. In the tangent chart at each limiting book center, unfold each other page to the opposite half-plane when computing the line to that center. Assume the three resulting unoriented incident edge lines at each center are pairwise distinct. There is no common-rate assumption on the \(\ell_i\)'s.

- If the uniquely omitted edge joins **different** pages, such a limit is impossible.
- If it is **within** page \(0\), write \(L_j=d_{\rm book}(0,j)>0\) for the three limiting center lengths from page \(0\), \(j=1,2,3\). In the page \(0\) chart let \(n_j\) be any unit normal to its incident line \(0j\). Put
\[
 b_j=\sqrt{\frac{\sinh^2 L_j}{L_j^2}-1}\ n_j .
\]
A necessary condition is that at least one of the four exact area expressions
\[
 \det(b_1-\sigma_2 b_2,\ b_1-\sigma_3 b_3),\qquad
    (\sigma_2,\sigma_3)\in\{-1,+1\}^2
\]
vanish. Thus any bounded positive-center configuration with separated incident lines and all four determinants nonzero is excluded as a simultaneous four-double collapse of either 27 mask. This is a limiting restriction, not a bound on nonshrinking layouts.

## 1. First and mixed endpoint variations

In each page orient the displacement from one endpoint to its mate, divide by its own \(\ell_i\), and pass to a subsequence of the book unit tangent directions. Call the limits \(v_i^B\). Normalize the hyperbolic endpoint displacement by the **same book** length \(\ell_i\), not by its possibly unretained hyperbolic length, and call the limit \(v_i^H\). Hyperbolic positions can be taken in a compact set by fixing one ordinary point with an isometry and using bounded matched radii; every other point has a bounded matched distance to a suitable ordinary anchor. At pages with a retained within-page wire, \(\|v_i^H\|=\|v_i^B\|=1\).

When page \(0\)'s within-page wire is omitted, the normalization of its actual displacement is still bounded. The other three pages have ordinary centers whose limiting pairwise distances agree. Three centers in distinct positive-depth pages have strict triangle inequalities: a book geodesic between two open pages stays in their unfolding and cannot pass through a third open page. Thus the three ordinary hyperbolic centers are noncollinear. Their three hyperboloid vectors form an invertible basis, and the first selected marks on those pages give bases whose inverses remain bounded along the sequence. Both page-0 endpoints have all three feeds to these anchors. Their differences in book distances to each anchor are \(O(\ell_0)\) by the triangle inequality, hence differences of the corresponding hyperbolic coshes are \(O(\ell_0)\) on the bounded range. Solving the three Lorentz equations for the difference of the two hyperboloid endpoint vectors gives \(O(\ell_0)\) in ambient coordinates. On the compact hyperbolic patch this is also an \(O(\ell_0)\) displacement. Both endpoints therefore have one common center and, after subselection, the claimed finite normalized direction \(v_0^H\). No equality of its norm with 1 has been used.

Call an inter-page block intact if its four cross wires are all retained. On each intact block \(ij\), first variation in either endpoint yields equality of the **signed longitudinal components** of \(v_i^B,v_i^H\), relative respectively to their outgoing unit directions toward center \(j\), and likewise at \(j\). For the mixed variation, the four endpoint distance difference divided by \(\ell_i\ell_j\) is the average mixed distance derivative along the two short segments with those normalized velocities. It depends only on the four matched endpoints, not on intermediate wires. In the true two-page Euclidean unfolding its limit is the signed transverse product times \(-1/L\); in the hyperbolic plane it is the corresponding product times \(-1/\sinh L\), where \(L\) is the common positive limiting length. These are the usual mixed derivatives from the scalar transverse Jacobi equation \(J''+\kappa J=0\); signs can be set by parallel transport across each edge and we only need their absolute values. The limiting formula remains valid with different shrinking rates since the denominator is the product of the two respective book widths.

On a block with **both** within-page lengths retained, the first variation and equal norms make each individual absolute transverse component equal between the two geometries. Equality of mixed variations and \(L<\sinh L\) then force tangency at one book endpoint. An endpoint with nonzero book direction can be tangent to at most one incident line under the strict aperture premise.

## 2. The two masks

With a cross-page omission the five other blocks are intact and both own lengths are retained at every endpoint. Five tangencies cannot be covered by four page directions. This proves the first assertion.

With an inside-page-0 omission, all six cross blocks are intact. The triangle of ordinary pages \(1,2,3\) has three intact blocks with equal own norms. All three ordinary directions must be used to cover those three edges; each is tangent to exactly one ordinary outgoing edge, giving a directed triangle. By the aperture premise none of the ordinary pages is tangent to its edge to page 0. Thus on \(0j\) we may cancel the nonzero and equal **absolute** transverse factors at \(j\) in the mixed equation, to obtain
\[
 |(v_0^H)_{\perp j}|=\frac{\sinh L_j}{L_j}|v_0^B\cdot n_j|.
\]
The signed longitudinal components at 0 already match. Consequently the same norm defect for every \(j\) satisfies
\[
 D:=\|v_0^H\|^2-\|v_0^B\|^2
 =\left(\frac{\sinh^2 L_j}{L_j^2}-1\right)(v_0^B\cdot n_j)^2.
\]
If \(D=0\), \(v_0^B\) would be parallel to all three distinct incident lines, impossible for a unit vector. Thus \(D>0\) and the three nonzero numbers \(b_j\cdot v_0^B\) have the same magnitude. Choose \(\sigma_2,\sigma_3\) so they equal the first after changing signs. Both indicated vector differences are perpendicular to \(v_0^B\), so their planar determinant vanishes. Reorienting any normal just permutes the sign tests.

An additional independent first-variation requirement in this same-page omission limit is that at each ordinary center the book angle between its outgoing ordinary tangent edge and its edge to page \(0\) agrees with the actual hyperbolic angle. Indeed its signed unit velocity is along the same outgoing direction in both geometries (sign agreement follows from its first variation toward that neighbor), and its first variation toward 0 is exact. The same observation gives the existing angular compatibilities between the ordinary centers. Neither these angle tests nor the weighted determinant condition implies existence of a limit or a positive-width continuation.


## 3. A simple exact book-only fixture for the weighted determinant

Let page 0's limiting center be \((0,2)\) and the three ordinary centers be \((-a,1),(0,1),(a,1)\) on three other pages, for any \(a>0\). All incident lines at all centers are distinct: for example at the left ordinary center the three relative unfolded chords have directions \((a,-2),(2a,-2),(a,-3)\), and the other checks are symmetric or immediate. At page 0 the weighted normals can be chosen as
\[
 b(x)=\big(F(x),\,xF(x)/3\big),\quad x=-a,0,a,\qquad
 F(x)=3\frac{\sqrt{\sinh^2 L-L^2}}{L^2},\quad L=\sqrt{x^2+9}.
\]
Here \(F(a)>F(0)>0\): the series of \((\sinh^2 L-L^2)/L^4\) has a positive constant and positive coefficients of \(L^2,L^4,\ldots\). Any allowed sign choices would require the three signed points \(\pm b(-a),\pm b(0),\pm b(a)\) to be collinear. If the outer signs agree, the line through the outer points is \(x=F(a)\) or \(x=-F(a)\), missing either signed middle point. If the outer signs differ, their line is horizontal at the same nonzero second coordinate, again missing either signed middle point. Thus every weighted determinant alternative fails for this class. This is a fixture that the necessary determinant rejects, not an assertion that the other ordinary-center angular requirements already hold there.
