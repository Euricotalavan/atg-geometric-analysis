# R152a: complete H² classification of one literal book fiber

A longitude fiber of a literal Euclidean book consists of sites with one fixed spine coordinate. Each open page contributes one perpendicular ray with coordinate h>0; at this longitude there is at most one spine site, at h=0. Distinct sites in the same ray have distance |h−k|. In distinct rays they have distance h+k. The following classification concerns exact labeled distance tables in curvature −1, not spectral realization or book configurations at differing longitudes.

## 1. Number of pages and possible spine site

With at most two active open pages, the table unfolds into a straight line (including the possible spine site), hence is realized collinearly on any H² geodesic. Two sites on one page and a site on a different page are allowed in this exception.

With three or more active open pages, neither a marked spine site nor a doubled page is possible:

* If the spine site is marked, then for each two open pages its two chosen sites satisfy triangle equality through this marked site. In any exact H² realization, they must lie on opposite geodesic rays at that site. A third page site cannot be simultaneously opposite to both of these rays.
* If two marks in page i have heights h<h', and two other pages j,k contain marks of heights t,u>0, then the distance h'+t equals (h'−h)+(h+t), and likewise for u. By strict uniqueness of H² geodesics, the two other marks are both on the very same continuation ray from the larger-height mark through the smaller-height mark. They are at distances h+t and h+u from the latter. Their H² distance would be |t−u|, whereas the book distance is t+u. This contradiction includes equal t,u: equality would force two distinct labels to coincide. The argument uses labeled distances only; it does not assume that the underlying spine or any nonmarked ray already exists in the H realization.

It remains to classify one site per open page, no marked spine, at positive heights h_i.

## 2. Cosh Gram, inertia and exact fiber classification

The cosh Gram for a putative H² table C is C_ii=1, C_ij=cosh(h_i+h_j) for i≠j. Write c_i=cosh h_i, s_i=sinh h_i and a_i=c_i/s_i=coth h_i>1. Then exactly

    C = ccᵀ + ssᵀ − 2 diag(s_i²),
    diag(s_i⁻¹) C diag(s_i⁻¹) = a aᵀ + 11ᵀ − 2I.

The nonzero eigenvalues of the rank-at-most-two update a aᵀ+11ᵀ equal those of its 2×2 Gram

    G = [[ Σ a_i², Σ a_i ], [ Σ a_i, m ]],

ignoring extra zero eigenvalues. Its top eigenvalue is at least m. For m≥3 the top is strictly greater than 2, so the full congruent matrix always has at least one positive direction, at least m−2 negative directions, and nullity at most one. In particular no m≥5 can have rank at most three.

For m=3, det(G−2I)=−2(1+Σ_{i<j}a_i a_j)<0, so the cosh matrix has inertia (one positive, two negative); any three positive heights give an exact H² triangle.

For m=4, the only allowed rank and inertia occur exactly when the second eigenvalue of G equals 2. Equivalently

    2 Σ a_i² − (Σ a_i)² = 4.

Under equality the inertia of C is (one positive, two negative, one zero). To see sufficiency in both m=3 and m=4, factor the real symmetric C as the Gram of vectors in the ambient quadratic form diag(1,−1,−1); its positive diagonal 1 makes them all unit timelike, and its off-diagonal entries cosh(h_i+h_j)>1 force them into a single time sheet. Indeed a Lorentz isometry takes one unit timelike vector to (1,0,0), after possibly reversing time, and positive products with it give all other vectors positive first coordinate. These are genuine hyperboloid points, and acosh of their products is the requested table. Necessity is the rank and inertia of any hyperboloid Gram. Thus the theorem is an if and only if, not just a matrix obstruction.

## 3. Constructive dominant inverse height and sharp scale law

For m=4 let M be a largest a_i, let S be the sum of the other three, and let P be the sum of their three pair products. The equality above implies M²−S²≥4, using Σ_other a_i²≤MS, so M>S. Solving the exact equation on this branch gives

    M = S + 2√(1+P).

In particular there is one strictly smallest height. Any three positive heights on three pages extend (with a fourth page available) by setting h_new=arccoth(S+2√(1+P)). This added height is strictly smaller than all three old heights, and it is the unique such smaller-height extension. If the new mark is allowed to be larger than an existing shortest mark, the complete list of possible inverse heights is x_±=S±2√(1+P), retaining values strictly greater than 1 (x=1 would be infinite height, and x<1 is not the coth of a positive finite height). These are the two roots of the same cosh-Gram condition with the new inverse height unknown; inertia then guarantees sufficiency. The lower branch x_- is strictly below the old maximum A: if the other two old inverse heights are B,C, then 4(1+A(B+C)+BC)>(B+C)² using A≥(B+C)/2. Thus a second, larger-height extension exists exactly when x_->1. Since the other three a_i>1 give S>3 and P>3, every exact four-fiber configuration has M>7 and h_min<(1/2) log(4/3). The inequality is sharp as the other three heights go to infinity.

More generally fix four positive ratios ρ_i and ask whether the four heights h_i=λρ_i are exact for some λ>0. Choose an index attaining ρ_min and set b_i^0=ρ_min/ρ_i for the other three indices. There is exactly one such scale if and only if

    Σ b_i^0 + 2√(Σ_{i<j} b_i^0 b_j^0) < 1;

otherwise there is none. Indeed, write M=coth(λρ_min) and b_i(λ)=coth(λρ_i)/M. Divide the dominant equation by M to make its right-hand side

    Σ b_i(λ) + 2√(M⁻² + Σ_{i<j} b_i(λ)b_j(λ)).

This is strictly increasing: each b_i is nondecreasing by
d/dλ log b_i = 2ρ_min/sinh(2λρ_min)−2ρ_i/sinh(2λρ_i) ≥ 0 (t/sinh t decreases), while M⁻² is strictly increasing. Its limits are the displayed threshold at zero and 7 at infinity. In particular a tied smallest ρ already has a b_i^0=1, hence cannot admit a positive scale. Nothing about arbitrary longitudes follows from this fiber classification.
