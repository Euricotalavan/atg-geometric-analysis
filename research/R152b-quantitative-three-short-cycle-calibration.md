# R152b. Quantitative cyclic classification of three short double pages

This is a metric stability result for the literal Euclidean book, in any number of pages. It uses [R151a](R151a-quantitative-four-short-double-page-obstruction.md) on edges of pairs and the global unique-simple calibration of [R149c](R149c-global-unique-simple-three-center-calibration.md). It does not assert a sharp value of the unrestricted capacity \(N(m)\).

Fix \(h>0\) and \(D\ge2h\). Consider six distinct marks forming three ordered pairs in three different book pages, all six at book height at least \(h\), with mutual diameter at most \(D\), exactly matching hyperbolic distances. Let each pair width be at most \(\epsilon\), with no lower bound on any width or their ratios. Take the three first endpoints as the **centers**. In each geometry the unit split direction at a center is the direction towards that pair's second endpoint, using the chart appropriate to the comparison.

**Theorem.** For all sufficiently small \(\epsilon>0\), depending only on \(h,D\):

1. The three split directions are, up to individual sign choices, \(O_{h,D}(\sqrt{\epsilon})\)-close in **both** geometries to their outgoing center-edge directions in one directed 3-cycle. The three local center-angle cosines in the book and in the hyperbolic plane differ by \(O_{h,D}(\sqrt{\epsilon})\).
2. The normalized center shape lies in a compact subset of the unique-longest region, depending only on \(h,D\). Let \(\lambda\) be the actual center semiperimeter and \(\lambda_*\) the unique legal calibration scale of that normalized shape. Then \(|\lambda-\lambda_*|=O_{h,D}(\sqrt{\epsilon})\). The three actual book centers, up to a translation and a reflection of the spine, differ by \(O_{h,D}(\sqrt{\epsilon})\) in their spine coordinates and heights from this exactly calibrated triple.
3. For every further matched mark on the spine or on any page different from the three selected center pages, all three outgoing cyclic cosine rows of [R140b](R140b-fixed-seed-global-singleton-obstruction.md), evaluated against that mark's book coordinates and the **exactly** calibrated center data, have absolute value \(O_{h,D}(\sqrt{\epsilon})\). The error is uniform in the further mark's location and number, even if it lies outside the six-center diameter bound.

The centered argument below improves the displayed error estimates to \(O_{h,D}(\epsilon)\). All conclusions apply to each triple of sufficiently short pairs in a larger collection. The directed tangent cycle is a comparison of split directions, not a claim about the exact finite supporting-line incidence tournament.

## 1. From short edges to an oriented cycle

Use the constants \(m,C,\kappa>0\) of R151a, depending only on \(h,D\), and let
\[
\Pi=\frac{6C\epsilon/h+\sqrt{2C\epsilon}/h}{\kappa}.
\]
R151a's proof applies edge by edge: the product of the two *hyperbolic* absolute transverse components towards the opposite ends of any center edge is at most \(\Pi\). Signed first variations between the two geometries agree on each such edge to error at most \(C\epsilon\).

Take \(\epsilon\) small enough that \(\sqrt{\Pi}<\sqrt m/3\). Each edge must have an endpoint where the hyperbolic absolute transverse component is at most \(\sqrt{\Pi}\). Each vertex can be such an endpoint for at most one edge: if both rays had this small transverse component in the unit split frame, their mutual sine would be at most \(2\sqrt{\Pi}<\sqrt m\), contrary to the uniform angle aperture of R151a for three distinct pages. Thus there is exactly one such endpoint per edge and one outgoing edge per vertex. The arrows form a directed 3-cycle.

There is a stronger quantitative estimate than the initial threshold. At the incoming endpoint of a given arrow its chosen outgoing edge is different, so the absolute transverse component towards the incoming edge is at least \(\sqrt m-\sqrt{\Pi}>2\sqrt m/3\). Indeed, the determinant of these two outgoing rays in its split frame is bounded by the sum of their absolute transverse components and is at least \(\sqrt m\). Thus the absolute transverse component at the arrow's *outgoing* endpoint is at most \(a=3\Pi/(2\sqrt m)=O_{h,D}(\sqrt\epsilon)\).

Orient the split tangent, jointly in both geometries, towards the chosen hyperbolic outgoing ray: replace it by its negative when needed, without moving the basepoint. Its hyperbolic distance as a unit vector from that ray is at most \(\sqrt2 a\), because \(1-\sqrt{1-a^2}\le a^2\). In the Euclidean unfolding its longitudinal cosine with the outgoing ray differs by at most \(C\epsilon\) from the now-positive hyperbolic one. So its Euclidean distance as a unit vector from the outgoing ray is at most \(\sqrt{2(a^2+C\epsilon)}\). These are comparisons in their respective tangent planes.

At a given center, unfold both other book pages to its opposite half-plane, so both ray directions live in the same plane with the same split tangent. First-variation matching toward the predecessor and the preceding vector estimates show that the error between the two local center-angle cosines is at most
\[
\sqrt2 a+\sqrt{2(a^2+C\epsilon)}+C\epsilon .
\tag{1}
\]
This proves the first assertion with explicit bounds.

## 2. Exact center calibration is uniformly nearby

Write the three matched sides as \((a_1,a_2,a_3)\), their actual semiperimeter as \(\lambda=(a_1+a_2+a_3)/2\), and the physical semiperimeter offsets as \(X_i=\lambda-a_i\). Let \(\Delta_i=a_i^2-a_j^2-a_k^2+2a_ja_k\cos\theta_i^H\), with \(\theta_i^H\) the actual hyperbolic angle. By [R143d](R143d-every-root-asymptotics-near-longest-side-ties.md), the three model height products for matching those angles at these sides are \(p_i^\#=\Delta_i/4=X_jX_k R_i>0\).

In the actual book, folding the other two pages into the same opposite half-plane reduces their squared separation by \(4h_jh_k\). The planar cosine law therefore gives
\[
4h_jh_k=a_i^2-a_j^2-a_k^2+2a_ja_k\cos\theta_i^E.
\]
Consequently \(|h_jh_k-p_i^\#|=O_{h,D}(\sqrt{\epsilon})\) by (1). Actual products are in \([h^2,D^2]\); for small \(\epsilon\) the model products lie in a slightly larger fixed positive compact box. The reconstruction \(h_i^\#=\sqrt{p_j^\#p_k^\#/p_i^\#}\) is smooth there, so \(h_i^\#-h_i=O_{h,D}(\sqrt{\epsilon})\).

Let \(g_i^\#=\sqrt{a_i^2-(h_j^\#+h_k^\#)^2}\) denote the model horizontal gap and \(\bar g_i\) the actual absolute difference of the two corresponding book spine coordinates. Squared gaps differ by \(O_{h,D}(\sqrt\epsilon)\). The R143d height-sum estimate gives \(g_i^\#\ge a_i\sqrt{Q_i}\ge 2h e^{-3D/2}\): use \(-\log Q_i\le 2 X_i\le 3D\). Hence division by the sum of the square roots loses no order and \(g_i^\#-\bar g_i=O_{h,D}(\sqrt\epsilon)\). In particular the actual spine coordinates are distinct for small \(\epsilon\).

The center sides have \(\lambda\in[3h,3D/2]\), and each physical \(X_i\ge 2h^2/D\) by R151a's triangle excess. Thus every normalized offset \(X_i/\lambda\) is bounded uniformly below. The normalized shape must also stay uniformly away from a longest-side tie: otherwise a sequence \(\epsilon\downarrow0\) with shapes approaching such a tie has a subsequence of shapes and semiperimeters converging in the compact positive domain. The actual horizontal gaps satisfy a closure equality with one strictly largest gap, and along a further subsequence its index is fixed. The modeled gaps converge to positive gaps with the same closure equality. This contradicts the R143/R143d impossibility of closure at a tied longest side. Therefore some uniform shape margin exists. Moreover the index of the actual largest horizontal gap agrees with the index of the modeled largest gap for small \(\epsilon\): the model gaps have side order, the maximum side is uniformly separated, and continuity on the compact shape/scale region gives a uniform positive gap between the two largest model gaps.

With the latter sorted labels, the normalized model residual at the actual \(\lambda\) is now \(O_{h,D}(\sqrt\epsilon)\) by comparison to the exact actual horizontal closure. To see that this implies the same order of scale error, use the globally unique simple model zero \(\lambda_*(\text{shape})\) of R149c. It is continuous in this compact shape set. Work in one compact positive scale interval containing the actual and exact scales. The model derivative is uniformly positive at its zeros there, by continuity and compactness or the explicit [R150b](R150b-explicit-calibration-scale-and-condition-bounds.md) bound. Uniform continuity makes it still uniformly positive in a common radius of each exact scale. Outside this radius the residual is uniformly bounded away from zero by uniqueness and compactness. Thus for small \(\epsilon\) the actual \(\lambda\) is in the radius, and the mean value theorem gives \(|\lambda-\lambda_*|=O_{h,D}(\sqrt\epsilon)\). Model heights and gaps vary smoothly with \(\lambda\) on this compact domain. The actual book positions then have the same error from the exactly calibrated model after aligning the same ordered horizontal endpoints by translation and reflection (choose either orientation and align the leftmost point; the two gaps determine all three positions). This proves the second assertion.

## 3. Uniform necessary rows for every mark in other pages

Let an extra mark have book coordinates \((X,H)\) in another page or on the spine (\(H=0\)). At each actual center the distance to it is at least \(h\), irrespective of its position. Along the short split segment this distance is at least \(h/2\), provided \(\epsilon\le h/2\), by triangle inequality in both geometries. The same normalized first differences from the two endpoints therefore give first-variation error at most \(\epsilon\coth(h/2)\). Compare the actual split tangent to the outgoing cyclic edge as in (1). The resulting cosine mismatch between that edge and the ray to the extra mark is \(O_{h,D}(\sqrt\epsilon)\) in each of the three rows, with an error independent of the remote mark. Here the local book cosines use the actual plane from folding the other page opposite the center (or the spine itself), so the outgoing edge and extra ray are compared in the same chart.

It remains valid to replace the actual center coordinates and sides by the exactly calibrated model of Section 2. Book vector differences change by \(O_{h,D}(\sqrt\epsilon)\), even for remote points, and all involved norms are bounded below. Their unit directions and distances therefore change by the same order. The hyperbolic outgoing cosine row at center \(i\), with successor \(j\), has exact law
\[
\mathcal C(L_i,U_i,U_j)
 =\frac{\cosh L_i(1+e^{-2U_i})-e^{U_j-U_i}(1+e^{-2U_j})}
 {\sinh L_i(1-e^{-2U_i})}.
\]
Here \(L_i\) is the center edge length and \(U_i,U_j\) are the folded distances to the candidate point. This is the usual cosine law in the variables of R140b, with the large factors canceled before taking derivatives. In actual or calibrated variables \(L_i\) stays in a fixed compact positive interval, \(U_i,U_j\ge h/2\) for small \(\epsilon\), and \(|U_j-U_i|\) is uniformly bounded by the reverse triangle inequality in the common folded chart (or by the same bound plus the controlled center perturbation). The straight interpolation between the actual and model arguments stays in such a domain. All first derivatives of \(\mathcal C\) are therefore uniformly bounded, including at arbitrarily large \(U_i,U_j\). Substitution into the rows preserves the \(O_{h,D}(\sqrt\epsilon)\) error uniformly for every extra label that occurs.

This theorem classifies tightly narrowed three-pair clusters and provides a quantitative test for all additional pages from the calibrated shape. It neither excludes those remote marks for arbitrary calibrated shapes nor controls wide pairs, heights tending to zero, or center diameters tending to infinity.

## 4. Centered improvement of the short-pair stability estimate

In the setting of the preceding three-short-cycle stability theorem, all its \(O_{h,D}(\sqrt\epsilon)\) conclusions improve to \(O_{h,D}(\epsilon)\). The bound is uniform in the ratios of the three pair widths. This is an order improvement, not an explicit numerical constant or an assertion about wide pairs, spine collisions, or unrestricted book capacity.

### Centered Hadamard estimates for an edge

First use the actual geodesic midpoint of each same-page pair in the book, and the geodesic midpoint of its hyperbolic pair, as its center. For each selected inter-page edge use the true two-page Euclidean unfolding. Let \(\ell_i,\ell_j\in(0,\epsilon]\) be the matched within-pair widths. In geometry \(M\in\{E,H\}\) let \(f_M(s,t)\) denote the distance between the two corresponding unit-speed segments, where \(s\in[-\ell_i/2,\ell_i/2]\) and \(t\in[-\ell_j/2,\ell_j/2]\). Their four corner distances are exactly matched; the midpoint distances \(L_M=f_M(0,0)\) need not initially be matched.

All partial derivatives of \(f_M\) through order four needed below are uniformly bounded in terms of \(h,D\). In each geometry normalize the first midpoint to a fixed reference point by an isometry. The other midpoint is then in a fixed closed ball (its distance differs from a literal matched endpoint distance by at most \(\epsilon\)), and both unit tangents lie in the compact unit tangent bundle over that ball. On the segment rectangle all separations are at least \(h\) for small \(\epsilon\), by the endpoint lower bound \(2h\) and the two short arm lengths. The distance function and both geodesic flows are smooth off the diagonal. Compactness bounds their partial derivatives uniformly, independently of the widths.

The common mean of the four corners differs from each \(L_M\) by \(O_{h,D}(\ell_i^2+\ell_j^2)\) by Taylor with cancellation of the first terms; hence \(L_E-L_H=O_{h,D}(\epsilon^2)\). The first Hadamard difference in the first segment variable, normalized by \(\ell_i\) and averaged over the two other endpoints, equals
\[
\frac{1}{2\ell_i}\sum_{\tau=\pm1}\int_{-\ell_i/2}^{\ell_i/2}
\partial_s f_M(s,\tau\ell_j/2)\,ds .
\]
Taylor-expand \(\partial_s f_M\) about \((0,0)\): the linear terms cancel, giving its value at the midpoint up to \(O_{h,D}(\ell_i^2+\ell_j^2)\). The analogous estimate holds at the other center. The normalized mixed Hadamard difference equals the rectangle average of \(\partial_s\partial_t f_M\); its linear Taylor terms cancel as well, giving the same order. These are normalized integral identities before estimating the errors, so division by a small width never harms the bound.

The midpoint signed longitudinal components in the two geometries therefore differ by \(O_{h,D}(\epsilon^2)\). Absolute transverse components differ by \(O_{h,D}(\epsilon)\) by \(|\sqrt u-\sqrt v|\le\sqrt{|u-v|}\). For their signed products \(A_M\), the mixed Hessian gives
\[
\left|A_E/L_E-A_H/\sinh L_H\right|=O_{h,D}(\epsilon^2).
\]
With \(L_E\in[2h,D]\) (midpoint-to-midpoint displacement is the mean of the four Euclidean corner displacements), \(L_H-L_E=O(\epsilon^2)\) preserves a strictly positive uniform lower bound for \(1/L_E-1/\sinh L_H\). Taking absolute products and inserting their \(O(\epsilon)\) difference therefore gives \(|A_H|=O_{h,D}(\epsilon)\) on every center edge.

### Cycle, correction, and transfer to the labeled first endpoints

The midpoint aperture stays uniformly positive. For example, the three Euclidean midpoint sides still satisfy R151a's excess bound by their positive book heights and diameter; the hyperbolic midpoint sides differ by \(O(\epsilon^2)\) and hence preserve every such strict bound up to a fixed positive factor. Apply the cycle argument above to the edge product estimate \(O(\epsilon)\): first cover every edge at threshold \(O(\sqrt\epsilon)\), then use the aperture at the incoming endpoint to bound the other, outgoing absolute transverse component by \(O(\epsilon)\). After orienting the split tangent toward that ray, its hyperbolic Euclidean-vector deviation is \(O(\epsilon)\); the \(O(\epsilon^2)\) longitudinal matching makes the unfolded Euclidean deviation \(O(\epsilon)\) as well. The local center-angle cosine errors are \(O(\epsilon)\).

The same cycle and angular conclusion holds at the three **labeled first endpoints**. Moving a midpoint to its labeled first endpoint costs at most \(\ell_i/2\), leaves its own split direction parallel, and changes each outgoing direction (after endpoint transport) by \(O_{h,D}(\epsilon)\), by the off-diagonal distance Hessian/mixed Hessian bounds or smoothness on the compact endpoint domains above. Thus the labeled endpoint center angles differ by \(O(\epsilon)\) between the book and H. Now use the calibration argument above directly at these labeled centers, whose side table is matched exactly: the height-product errors, the forced normalized closure error and the exact unique scale correction are all \(O_{h,D}(\epsilon)\), with the same compact shape separation and uniform positive derivative from R149c/R150b. This also avoids identifying the H and E midpoint side shapes.

For a mark on the spine or any different page, comparing first variations at the labeled first endpoints uses only the \(O_{h,D}(\epsilon)\) one-sided Hessian bound already above, not higher derivatives at large distance. The improved split direction and exact center correction then give all its outgoing cyclic rows to \(O_{h,D}(\epsilon)\) uniformly, by the same bounded-derivative formula for the hyperbolic cosine law written in terms of \(e^{-2U}\) and \(e^{V-U}\).

In particular, the finite geometric site values and the scope of the theorem are unchanged; the stronger order comes solely from centering the derivative extraction before returning to the labeled centers.
