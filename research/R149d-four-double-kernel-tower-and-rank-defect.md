# R149d: squared-distance kernel in a possible four-double book realization

**Scope.** The eight distinct labels are simultaneously isometric to sites of `H²` (curvature −1) and to exactly two positive-height sites on each of four pages of a literal Euclidean book. This is a necessary diagnostic, not an existence or nonexistence theorem for eight sites. Part I (a sparse kernel) and Part II (ambient rank defect) are distinct tests.

## I. A two-page-supported kernel forces a four-site tower and a unique foot at any altitude

Write `D=(d(i,j)^2)` and let `L` have columns `l_j=(1,x_j,H_j,Q_j)`, where `H_j=h_j e_{p(j)}∈R⁴` is the positive height in its page, `Q_j=x_j²+h_j²`, and `x_j` is the spine coordinate. The explicit factorization in Part II shows that if `rank D=7`, then `ker D=ker L` is a line. Its generator `λ` has zero coordinate sum and, on each page, either both weights zero or opposite nonzero weights, by `h_-λ_-+h_+λ_+=0`. A single active page is impossible: the row at one of its two labels would contain a single nonzero term of order `d²>0`. Assume exactly two active pages.

Unfold them in one plane. The four affected marks have `Σλ=Σλp=Σλ|p|²=0`. If their affine span were two-dimensional, the row `|p|²` would be an affine function of the two unfolded coordinates on these four points (the annihilator of a nonzero λ is three-dimensional). Thus they would lie on a common circle, and, being distinct, would make a convex Euclidean quadrilateral. This is not a hyperbolic four-point table: identify one Euclidean diagonal with its H² counterpart and use strict H² comparison along that diagonal from each vertex of the other diagonal; the sum at their planar crossing is strictly less than the Euclidean length of the other diagonal. Thus all four points are collinear in the unfold and their H² versions are collinear by triangle equality. Order their geodesic positions `t_1<t_2<t_3<t_4`, with the first two on one page and the last on the other.

The kernel equations on the four marks now say that the moments of order 0, 1, 2 vanish. Their solution line is
`λ_i=Π_{j≠i}(t_i−t_j)⁻¹`
after scalar normalization. The signs are `−,+,−,+`. The affine line across the four crosses the book spine between the middle two labels; call that geodesic parameter `t_0`. The pagewise vanishing height moments allow the two weight pairs (each normalized to sum one) to extrapolate to `t_0`. Each square moment is `t_0²−(t_0−t_i)(t_0−t_j)`; since the full square moment vanishes, this gives
`(t_0−t_1)(t_0−t_2)=(t_3−t_0)(t_4−t_0)` and hence
`t_0=(t_3t_4−t_1t_2)/(t_3+t_4−t_1−t_2)`.
Each other mark is off this H² axis: a site on a third open page cannot form a triangle-equality triple with the two pages of the tower. Indeed for positive heights in three distinct pages the triangle inequality is strict, by adding the two planar displacement vectors with vertical components `h_i+h_j` and `h_j+h_k`.

Let `s` and `r>0` be the foot and absolute Fermi altitude of another H² label. The squared-distance function on the tower is
`F_{r,s}(t)=R(t)^2`, `R(t)=acosh(cosh r cosh(t−s))`.
The row at this mark requires `Σλ_i F_{r,s}(t_i)=0`. We will show this equation has exactly one foot `s=s(r)`, for each fixed r (even if a corresponding point is not otherwise feasible in the book). Direct differentiation gives
`(R′)²=1−sinh²r/sinh²R`, `R″=sinh²r cosh R/sinh³R`, and
`F″=2+2 sinh²r A(R)` with `A(R)=(R coth R−1)/sinh²R`.
The sign of `A′(R)` is that of `3 coth R+R−3R coth²R<0`. In fact `R(3+2 sinh²R)−3 sinh R cosh R` vanishes at zero and has positive derivative `4 sinh R (R cosh R−sinh R)` for R>0. Consequently `K_r(u)=−F_{r,0}'''(u)` is continuous and odd, and strictly positive for `u>0`.

For a C³ function F, Taylor's integral formula, summed against λ whose first three moments vanish, yields
`Σ λ_i F(t_i) = (1/2) ∫ B(t) F'''(t) dt`, `B(t)=Σ λ_i (t_i−t)_+²`.
The kernel B vanishes off [t₁,t₄]. Its first and last pieces are the positive multiples `−λ₁(t−t₁)²` and `λ₄(t₄−t)²`. Its middle piece is `λ₃(t₃−t)²+λ₄(t₄−t)²`, a strictly concave quadratic because `|λ₃|>λ₄`; its endpoint values are positive. Thus B is positive on (t₁,t₄). It is C¹ across the inner knots and each piece is strictly log-concave, hence its logarithmic derivative is strictly decreasing on its open support.

The row equation is equivalent to `I(s)=∫ B(s+u)K_r(u)du=0`. It cannot hold outside the open tower interval, by the strict sign of `K_r` and positive support of B. At `s=t_1`, I is positive; at `s=t_4`, I is negative, so a zero exists by continuity. For two interior parameters `s_1<s_2`, on common support the ratio `B(s_2+u)/B(s_1+u)` is strictly decreasing in u, and equals `b=B(s_2)/B(s_1)` at u=0. Since `K_r` has the sign of u, the integrand in `I(s_2)−bI(s_1)` is strictly negative on common support aside from u=0. The support moves left as s increases; gained points therefore have u<0, and lost points have u>0, and both make nonpositive contributions. Hence `I(s_2)<b I(s_1)`, and the zero is unique. In particular there are at most two other sites with any given absolute altitude, and two necessarily constitute a Fermi mirror pair (same foot on opposite sides). This is not a claim that their joint placement in the book exists.

The root is simple. Since `B` is compactly supported and `C¹`, differentiate the convolution. At an interior root, subtract `(log B)'(s)I(s)=0` from `I'(s)`. On the support the remaining integrand is `B(s+u)[(log B)'(s+u)−(log B)'(s)]K_r(u)`, strictly negative for nonzero `u` there. Thus `I'(s)<0`. The original finite row equation is real-analytic for `r>0` and strictly ordered knots, so its unique root depends locally real-analytically on these variables.

## II. Exact degeneracy types of the four-page algebraic lift

Use coordinates `(u,x,H,q)` on R⁷. The form
`B(l,l′)=uq′+qu′−2xx′+Hᵀ(−4I+2J)H′`
has signature (2 positive, 5 negative), and `D=Lᵀ B L` since in the same page the squared height contribution is `(h_i−h_j)^2`, and in distinct pages it is `(h_i+h_j)^2`.

The four independent height directions occur in the lifted columns. Their kernel on the functional span of the columns is generated by one height-canceling combination per page, as follows. A nonhorizontal pair, written `x=a+k h` with heights `0<h_-<h_+`, contributes the vector `(1,a,0,b)`, where
`b=a²−(1+k²)h_-h_+=a²−μ(1+μ)ℓ²`; here `μ=h_-/(h_+−h_-)`, `ℓ` is its pair distance. A horizontal pair contributes a nonzero multiple of `(0,1,0,x_-+x_+)`. At most one pair is horizontal, because any two unfold to a forbidden convex quadrilateral. At least two of the nonhorizontal intercepts are distinct: if all coincided, any two differently directed unfolded supporting lines would yield a convex planar quadrilateral on two rays. Otherwise `k_i+k_j=0` for each two of the at least three nonhorizontal pages, making all slopes zero and each cross-page pair of pairs collinear, incompatible with the strict triangle inequality between three open pages.

It follows that `rank L∈{6,7}`, and it equals six exactly when the nonhorizontal lift pairs `(a,b)` lie on one affine line `b=2o a+R_0²−o²` for real parameters o and `R_0²` (the latter may be negative). If a horizontal pair exists, also require `x_-+x_+=2o`. Equivalently there are shared o and `R_0²` with
`(a_i−o)²−R_0²=(1+k_i²)h^-_i h^+_i`.
This is a complete description of rank-six L, not a proof that such book layouts are realizable by H².

An equivalent formulation: each page's two points lie on the locus
`(x−o)^2+h^2−R_0²=β_i h`.
The page-specific β is the same at the two points by the lift condition. For each pair of pages one must have `β_i+β_j≠0`; otherwise their two unfoldings put all four points on one Euclidean circle, again forbidden.

If `rank L=7`, the restriction form is nonsingular, so `rank D=7`. If `rank L=6`, the span is the hyperplane with equation `q−2o x−(R_0²−o²)u−Σ β_i H_i=0`. The B-normal N to this hyperplane has squared norm
`B(N,N)=−2R_0²−(1/4)Σβ_i²+(1/8)(Σβ_i)^2`,
using `(−4I+2J)⁻¹=−I/4+J/8`. Consequently `rank D=6` unless the normal is null, in which case `rank D=5` (the radical is exactly the normal line). No rank at most four occurs in this exact eight-site class. The rank-seven two-active-pair proof above only uses `λ∈ker L∩ker D` and therefore also applies to any such λ in the rank-six-lift stratum, but no sparse kernel is assumed to exist there.


## III. Symmetric knots: no exact eight with a two-active kernel, even for an oblique book tower

If the tower knots are `−b,−a,a,b`, `0<a<b`, Part I gives the physical spine crossing `t_0=0`. The Peano kernel is even: reflecting t negates and reverses the λ ordering, and `Σλ_i(t_i−t)^2=0` converts the positive-part sum to its reflection. Hence the unique foot is `s(r)=0` at every altitude. In the book write the tower as `(m t,w|t|)`, `m²+w²=1`, `w>0`, and an off-tower site as `(U,H)` on one of the other two pages. Its exact tower distances give the function values
`W(t_i)=d(t_i,site)²−t_i²=U²+H²−2mU t_i+2wH|t_i|`.
But the H² function `W(t)=acosh(cosh r cosh t)^2−t²` is even with `W''(t)>0` by Part I. Equality at `±a` forces `mU=0`, so both book secants have intercept `U²+H²`. Therefore either straight secant, extrapolated across the gap to 0, gives `U²+H²<W(0)=r²`. This is the squared distance to the physical book crossing; two extra H² sites on opposite sides of the perpendicular would be strictly too close in the book via that crossing. All extras thus lie on the same H² perpendicular ray.

With `R_j(r)=acosh(cosh j cosh r)` their book heights are
`H(r)=[R_b(r)²−R_a(r)²−(b²−a²)]/[2w(b−a)]`,
by taking the secant between the two positive knots, now that `mU=0`. The derivative is strictly positive: `∂_r R_j(r)²=2 tanh r R_j(r)coth R_j(r)`, and `z coth z` is strictly increasing for `z>0`. The four extra H² points, if present, lie on a geodesic, in order of r. In the book they are two on each remaining page. Their actual geodesic unfolds to a straight line through the spine, with signed height affine in r. The first two must lie on the same open page; since their absolute heights strictly increase, their affine progression cannot subsequently cross zero. This is a contradiction. No assumption `m=0` was made. This extends the perpendicular-only symmetric tower subsection of R144 under the explicit two-active-kernel hypothesis, not to arbitrary symmetric towers with a different book crossing.


## IV. The fixed-altitude foot is between the two pair midpoints

Write `m_{14}=(t_1+t_4)/2` and `m_{23}=(t_2+t_3)/2`. The unique root `s(r)` is strictly between these numbers if they differ, and is their common value otherwise. This strengthens the tower-endpoint interval in Part I and does not depend on book tilt.

To see this, the probability density `3B` is that of `T=Σ θ_i t_i` with θ uniform on the three-dimensional simplex of nonnegative weights summing to one. Here the constant follows directly from the divided-difference integral: the third divided difference equals the integral of `F'''(Σ θ_i t_i)` on the coordinate simplex of volume 1/6, and also equals the Peano integral with factor 1/2 in Part I. For completeness, the simplex formula follows by induction using the recursion for divided differences: retain the weights of the shared middle knots in the two lower-order integrals, and use the fundamental theorem of calculus to split their residual weight between the two exterior knots. This applies to every continuous integrand of the form `F'''`.

Conditioning on `S=θ_1+θ_4∈(0,1)`, the two relative allocations inside the pairs `{1,4}` and `{2,3}` are independent uniforms. This follows by the substitution `(θ_1,θ_4,θ_2,θ_3)=(Su,S(1−u),(1−S)v,(1−S)(1−v))`, with Jacobian `S(1−S)`. Thus the conditional density of T is the convolution of two uniform interval densities, symmetric and nonincreasing from its center `S m_{14}+(1−S)m_{23}` on either side. At a candidate s to the left of this center the density at `s+u` is at least that at `s-u` for all `u>0`, with strict inequality on an interval (otherwise the nonzero compactly supported density would have two symmetry centers). Consequently its integral against the odd `K_r(u)>0` for u>0 is positive. To the right it is negative. Average over S to conclude `I(s)>0` for `s≤min(m_{14},m_{23})` when the midpoints differ, and `I(s)<0` for `s≥max(m_{14},m_{23})`; the equal case is immediate by symmetry.