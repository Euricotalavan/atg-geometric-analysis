# R153f. Two variable-height longitude obstructions

## Six at comparable longitude gaps: a bounded-height large-span obstruction

Fix 0<h≤H and a normalized gap floor η>0. In any literal Euclidean book that agrees on the marked distances with curvature −1 H², six marks on six distinct open pages, each of height in [h,H], cannot have arbitrarily large total longitude span T while each consecutive longitude gap is at least ηT. More precisely there exists a finite span cutoff depending only on (h,H,η), above which no such six marks exist. The result is qualitative, not an explicit estimate. It neither treats lacunary/unbalanced longitude patterns nor yields an unrestricted variable-height bound on the number of represented pages.

### Leading mixed relations required by H²

Suppose a sequence of such matches has T→∞. Translate and normalize each longitude, writing t_i=(x_i−x_1)/T for i=1,…,6, so t_1=0,t_6=1 and t_{i+1}−t_i≥η. By compactness pass to a subsequence whose normalized t's and heights have limits, still strictly ordered and with heights in [h,H].

For the finite book tables, uniformly in these bounds,

    d(i,j) = T(t_j−t_i) + (h_i+h_j)²/[2T(t_j−t_i)] + O(T^−3),  i<j,

using the distinct-page distance formula and the positive normalized gap. In the hypothetical H² realization, use Fermi coordinates about marks 1 and 6. The [equal-height proof](R153d-global-equal-height-book-page-cap.md)'s altitude and projection estimates apply verbatim with H replacing h in the upper bounds: the book triangle excess is at most 4H; altitudes are at most 2H+log 2; and for sufficiently large T all projections lie interior (except the anchors) and within K=4H+log 2 of their book longitudes. Indeed every middle longitude is at least ηT from both endpoints, so an exterior projection would give the same contradiction ηT≤K. Thus the projection order is the longitude order for T sufficiently large. The exponential Fermi approximation gives, for all i<j<k<l,

    d(i,k)+d(j,l)−d(i,l)−d(j,k) = O(exp(2K−ηT)),

because the additive projection and log-cosh altitude pieces cancel. Multiplication by 2T and passage to limits therefore give the exact rectangle equations

    W_ik + W_jl − W_il − W_jk = 0,
    W_ij=(h_i+h_j)²/(t_j−t_i),    i<j.

The variables in these equations denote the limiting parameters.

### Exact algebraic obstruction for the limit

On the 3×3 block with left indices i in {1,2,3} and right indices j in {4,5,6}, the rectangle equations imply additive separation W_ij=u_i+v_j (choose a fixed row and column, then use the rectangles to fill the block). Hence

    (h_i+h_j)²=(t_j−t_i)(u_i+v_j)  for these cross pairs.

Take differences across one left pair and one right pair and divide by their two positive longitudinal gaps. If P is the selected left height slope and Q the selected right height slope, and U,V are the divided slopes of u,v on the same respective pairs, this gives

    2 P Q = U − V.

Taking the difference across two choices of left pair and two of right pair gives 2(P−P')(Q−Q')=0. Thus one of the two groups has affine heights at its three abscissas. By reflecting longitude and swapping the groups if needed, take that group on the left and write h_i=p t_i+b. Then U must be a common constant a (fix one right pair), and V=a−2pQ for all right pairs. Hence u_i=a t_i+e and v_j=a t_j−2p h_j+f. For each fixed j the displayed cross-pair equation is now a polynomial identity in t_i of degree at most two, since it holds at three distinct left t_i. The quadratic and linear coefficients force a=−p² and e+f=−2pb. The constant coefficient then gives

    (p t_j+b+h_j)²=0.

Thus a single affine function ℓ(t)=p t+b is equal to h_i>0 for all left marks and −h_j<0 for all right marks. If originally the right group was affine, reversing the reflection gives the same sign convention for a corresponding ℓ. In particular p<0.

All cross-block entries are then p²(t_j−t_i). Inside the left group,

    W_ik=p²(t_k−t_i)+4h_i h_k/(t_k−t_i),

because h_i−h_k=p(t_i−t_k). The ordered rectangle (1,2;3,4) has difference

    W_13+W_24−W_14−W_23
    =4h_3 [ h_1/(t_3−t_1) − h_2/(t_3−t_2) ]
    =4h_3² [1/(t_3−t_1) − 1/(t_3−t_2)] < 0.

Here h_i=h_3−p(t_3−t_i) for the left three. This contradicts the exact rectangle equation for 1,2,3,4 and completes the compactness proof.

## Global page cap under a bounded concave height profile

Restrict to one chosen representative per distinct open book page, and assume their heights are in [h,H] with h>0. Assume their heights, as a function of the ordered longitude data, interpolate to a concave piecewise-affine graph (successive divided slopes nonincreasing). Marks at one tied longitude may be used in the page-count partition, but a separated rejecting quadruple has four strictly ordered longitudes and must have this same concavity property. No arbitrary variable-height profile is claimed.

Put K=4H+log 2 and L=max{2K+3,2H,3,4K+2log(384/h²)}. Then no four such concave data from distinct pages can have all three successive longitude gaps at least L and be simultaneously exact in H². Thus the same greedy/narrow-strip bound 12 max{1,ceil(L/δ_0)} holds for these represented pages, or 9× with the [tall strip gate](R152d-robust-longitude-strip-page-caps.md). This is independent of the total longitude span and number of pages available.

The four-mark Fermi upper bound from the [equal-height proof](R153d-global-equal-height-book-page-cap.md) uses only H: for each pair, its distance is between its longitude gap and that gap plus 2H; hence the two middle altitudes are bounded by 2H+log 2, their projections are inside the endpoint geodesic within K of their original longitudinal positions by the same argument, and the hyperbolic mixed excess has magnitude at most 48 exp(2K−b), where b is the middle gap.

For the book's lower bound, interpolate height linearly on the left endpoint pair and on the right endpoint pair. At coordinates x in the left interval and y in the right interval, let u=y−x>0, v=h_L(x)+h_R(y)>0, and let p,q be the left and right interpolating slopes. Concavity of the joined piecewise-affine profile gives

    p ≥ (h_R(y)−h_L(x))/u ≥ q.

The actual cross distance function D(x,y)=√(u²+v²) has mixed derivative

    ∂_x∂_y D=(v+u p)(−v+u q)/(u²+v²)^(3/2)
             ≤ −4 h_L(x) h_R(y)/(u²+v²)^(3/2).

The derivative formula follows from the Hessian of the Euclidean norm, the rank-one projector perpendicular to (u,v), applied to (-1,p) and (1,q); the inequality follows since the first factor is ≥2h_R(y) and the second ≤−2h_L(x). Integrate over the two endpoint intervals to recover the ordered four-distance excess, and restrict the nonpositive integrand to the rectangle of width L next to each side of the middle gap. There u≤b+2L≤3b, v≤2H≤b, and both interpolated heights are at least h. Its magnitude is therefore greater than h²L²/(8b³), just as in the equal-height proof. The same comparison with the Fermi upper bound for all b≥L is a contradiction.

Every subset of a concave ordered height profile remains concave in this sense (new secants are weighted averages of nonincreasing slopes). Thus the exact same greedy selection of one starting representative per longitude cluster gives at most three intervals of width L. Other marks or pages without a representative satisfying the stipulated profile are not counted.
