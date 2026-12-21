# R154h. Explicit bounded-height cutoff for six sites with comparable longitude gaps

Six distinct-page marks in a literal Euclidean book have heights h_i∈[h,H], with 0<h≤H, and total longitude span T>0. Suppose their consecutive longitude gaps are at least ηT, with 0<η≤1/5. The following explicit cutoff excludes their exact realization in curvature −1 H². It strengthens the [qualitative comparable-gap result](R153f-variable-height-longitude-obstructions.md), not the unrestricted bounded-height page bound.

Define positive constants
    K=4H+log 2,  C=6H/η+3,
    r₀=min{1,h²η²/(160H)},   r_c=η² r₀²/(3C),
    ε_* = min{η² r_c²/8, h²η/2}.
It suffices that
    T ≥ max{ (2K+3)/η,
             (2/η) log(192 e^(2K)/(η ε_*)),
             sqrt(32 H⁴/(η³ ε_*)) }.

## Quantitative signed-affine obstruction on normalized data

Write t_i=(x_i−x₁)/T, so t₁=0,t₆=1 and all gaps are at least η. Define W_ij=(h_i+h_j)²/(t_j−t_i) for i<j, and let ε be the maximum absolute defect W_ik+W_jl−W_il−W_jk over ordered i<j<k<l. We show ε>ε_*.

On the cross block {1,2,3}×{4,5,6} set u_i=W_i4, v_j=W_1j−W_14, and W_ij=u_i+v_j+e_ij. Its residuals satisfy |e_ij|≤ε by the ordered rectangles, with the first row and column exact. Thus
    (h_i+h_j)² = (t_j−t_i)(u_i+v_j) + E_ij,   |E_ij|≤ε.
Take a rectangular difference across one selected left pair and one selected right pair, then divide by both longitudinal gaps. If P,Q are the respective divided slopes of heights and U,V of u,v, this yields
    |2PQ−U+V| ≤4ε/η².
Taking differences between two choices of left pair and two of right pair gives |(P−P')(Q−Q')|≤8ε/η². In particular one set of height slopes has diameter at most r=√(8ε)/η; by reflecting longitude and reversing the order if needed, assume it is the left group. The rectangle defects are unchanged in absolute value by this relabeling, and the same cross approximation can be made in the reflected coordinates.

Let ℓ(t)=p t+b linearly interpolate h₁,h₂. Then |ℓ(t_i)−h_i|≤r at all three left nodes. Let u*(t) interpolate u₁,u₂ affinely. Compare the rectangular divided-slope identities for an arbitrary left pair and pair 1,2, with the same fixed right pair. Since its height slope has absolute value at most H/η, the respective left u slopes differ by at most 2Hr/η+8ε/η². Thus |u*(t_i)−u_i| is at most this bound at every left node.

For each right j the degree-at-most-two polynomial
    P_j(x) = (ℓ(x)+h_j)² − (t_j−x)(u*(x)+v_j)
has value at any left node of magnitude at most
    M = r(4H+r) + 2Hr/η + 8ε/η² + ε.
For r≤1 this is at most Cr, since ε=r²η²/8, η≤1, and C=6H/η+3 (giving slack). Lagrange interpolation at x=t_j uses products of longitudinal gaps of magnitude at least η² in the denominators and numerator products of magnitude at most one. At x=t_j the second term vanishes, so
    |ℓ(t_j)+h_j| ≤ √(3 M)/η ≤ √(3Cr)/η.

Suppose ε≤ε_*. Then r≤r_c≤r₀≤1, so these last errors and all left height errors are at most r₀. Replace heights by h_i*=ℓ(t_i) on the left and h_j*=−ℓ(t_j) on the right. They remain positive, at least h/2 since r₀≤h/2. If p denotes the slope of ℓ, cross W* entries equal p²(t_j−t_i). Within the left group, W*_ij=p²(t_j−t_i)+4h_i* h_j*/(t_j−t_i). The model ordered rectangle (1,2;3,4) thus satisfies, exactly,
    W*_13+W*_24−W*_14−W*_23
      =4(h₃*)²[1/(t₃−t₁)−1/(t₃−t₂)] ≤ −h²η.
The final bound uses h₃*≥h/2, t₂−t₁≥η and both denominators at most 1. Each W entry changes by at most (8H r₀+4r₀²)/η under replacement, because its height sum changes by at most 2r₀. The four-entry rectangle changes by at most 40H r₀/η≤h²η/4, using r₀≤H/2. The actual rectangle defect then has magnitude at least 3h²η/4>ε_*, a contradiction.

## Conversion to a physical span cutoff

The exact book distances have the uniform expansion (i<j)
    d_ij = T(t_j−t_i) + W_ij/(2T) + E'_ij,
    |E'_ij| ≤ 2H⁴/(T³η³).
Indeed for x≥0, 0≤1+x/2−√(1+x)≤x²/8 by the second derivative of sqrt, and use x=(h_i+h_j)²/[T²(t_j−t_i)²]. This bounds the four-entry expansion error without any limiting argument.

In a hypothetical H² realization, take Fermi coordinates about the line through the two extreme-longitude labels. As in [the equal-height proof](R153d-global-equal-height-book-page-cap.md), using the upper bound H for every height, each triangle excess to this line's endpoints is at most 4H. Altitudes are at most 2H+log 2, and the absolute projection distances to each endpoint differ from the corresponding longitude differences by at most K. The same two-endpoint estimates rule out exterior projections when all gaps are at least ηT≥2K+3. All projections then differ from the book longitudes by at most K and preserve strict order, and any positive projection difference is at least ηT−2K≥3. The exact Fermi-distance estimate in that proof gives
    d_ij = (s_j−s_i) + log cosh r_i + log cosh r_j + e'_ij,
    |e'_ij| ≤ 12 exp(2K−ηT).
Thus every ordered rectangle defect in the distances has magnitude at most 48 exp(2K−ηT), since the projections and the additive altitude terms cancel. Comparing with the book expansion gives
    ε ≤ 96 T exp(2K−ηT) + 16H⁴/(T²η³).

Finally y exp(−y/2)<1 for every y>0. Under the displayed cutoff the first term is strictly below ε_*/2 (use y=ηT), and the second is at most ε_*/2. This contradicts the quantitative signed-affine obstruction. The constants are conservative and quantify only the six-site comparable-gap condition.
