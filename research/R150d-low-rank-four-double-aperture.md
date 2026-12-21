# R150d: positive-height aperture cuts for the low-rank four-double lift

Scope: four pages, two positive-height sites on each, and an exact simultaneous H² distance table. Assume the lifted rank is six. [R149d](R149d-four-double-kernel-tower-and-rank-defect.md) gives common parameters o,R² (R² is a real symbol, not necessarily nonnegative) and per-page β_i with (x−o)²+h²−R²=β_i h at both of the page's sites. In the usual folding, this is a circle with center (o,β_i/2) and squared radius R²+β_i²/4. Then rank D is five or six, with rank five exactly at the null-normal identity 16R²=(Σβ_i)²−2Σβ_i².

## Cross-page coefficient signs (all real R²)

One must have β_i+β_j>0 for every pair of distinct pages. Unfold them with a signed height coordinate h positive on page i. The strictly convex quadratic F_i(x,h)=(x−o)²+h²−R²−β_i h vanishes on page i's two marks. On a page j mark with unsigned height h_j it equals (β_i+β_j)h_j. If β_i+β_j≤0, an i mark cannot be strictly inside the triangle of the other three: the three vertex F_i values are nonpositive, so strict convexity would make the interior F_i value negative, not zero. Applying the same argument to the quadratic for page j excludes a j interior mark as well. Thus four noncollinear endpoints with no collinear triple would form a strict convex Euclidean quadrilateral, forbidden by the H² requirement. Three collinear endpoints and an endpoint off their line are independently forbidden by strict H² comparison along the collinear segment. If all four endpoints are collinear in the unfolding, the common line crosses the spine and has slope parameters k and −k for the two unsigned heights. The two pagewise Vieta sums then give β_i+β_j=(1+k²) times the sum of all four positive heights, strictly positive after canceling the opposite linear terms 2k(a−o). This proves the sign in every case.

Hence there is at most one nonpositive β, whose magnitude is smaller than each positive β. For rank-five D with R²>0 and one negative coefficient −d, write the other three as p,q,r and S=p+q+r. The null identity gives 2Sd+d²<4(pq+pr+qr)−S², equivalently d<2√(pq+pr+qr)−S≤(2/√3−1)S, in addition to d<min(p,q,r).

## Positive aperture (R²>0)

Put R=√(R²) and call the closed interval [o−R,o+R] the spine aperture. Every nonhorizontal supporting line x=a_i+k_i h has a_i strictly outside the aperture, by (a_i−o)²−R²=(1+k_i²)h_i^- h_i^+>0. If both endpoints of a page are in the aperture in their x coordinate, its slope therefore points strictly inward from that intercept. The extrapolation to the opposite half-plane lies strictly outside the aperture.

There is at most one such page, allowing even a horizontal page. Otherwise unfold two such pages to opposite half-planes. The extrapolated supporting line from either nonhorizontal page cannot meet the other segment or its endpoints: at opposite heights the line stays outside the aperture, while the other segment stays inside. A horizontal supporting line also cannot meet opposite heights. If one of the four points were interior to the triangle of the others, the line from its same-page partner through it would necessarily meet the opposite pair's segment. No three points are collinear by the same strict separation from other endpoints. The four unfolded points are therefore a strict convex Euclidean quadrilateral, forbidden for an exact H² table by strict comparison along diagonals.

In particular at most one β_i is nonpositive: if β_i≤0 then (x−o)²≤R²−h²<R² for both its sites. More directly, three pages must have an endpoint with |x−o|>R, at which h<β_i. For a rank-five D and R²>0 this forces Σβ_i>√(2Σβ_i²): the null equation gives the absolute-value bound, and with at most one nonpositive β a nonpositive sum would have magnitude smaller than that one absolute coefficient.

## Nonpositive R² in the null case

Let A=2√(−R²). At every site β_i h=(x−o)²+h²+A²/4>0. All β_i are positive, and each β_i>A since the site's circle contains two distinct points and so has squared radius (β_i²−A²)/4>0. This also covers R²=0 with A=0.

For rank-five D let M be a largest β and S the sum of the three others. The null identity becomes 2(M²+Σ_other β_i²)−(M+S)²=4A². As Σ_other β_i²≤MS, this gives M²−S²≥4A². If A>0 then M>S; if A=0 and equality M=S held, equality in the previous bound would force every other positive β to equal M, impossible with S=M. Solving the exact quadratic for M−S gives the strict branch

    M = S + 2√(A² + Σ_{other i<j} β_i β_j) > S.

The maximizing page is unique. If A>0, each β_i>A additionally gives M>7A. Thus the null stratum with R²≤0 has an explicit dominant page. In its common positive folding the smaller β disks are nested inside the largest, since their disk inequalities are (x−o)²+h²−R²≤β_i h on h≥0.

## Strict-incidence rank-five control is not an H² solution

The new cuts do not rule out low rank and strict pair incidences in the book itself. Take R²=o=0, β=(1,1,1,3+2√3), a_i=i/100 for i=1,2,3,4, and put each pair on the line x=a_i+h at the two roots of P_i(h)=2h²+(2a_i−β_i)h+a_i². Here P_i(0)>0, P_i(.003)<0, and P_i(.45)<0: for the latter estimates one can substitute a_i=.04, β_i=1 to get strict negatives. Thus the lower root lies in (0,.003) and the upper exceeds .45. For i<j, unfold i above the spine and j below. Their supporting lines intersect at positive height (a_j−a_i)/2∈[.005,.015], strictly inside the i segment, while the actual j segment is below the spine. Equivalently the lower unsigned-height endpoint of j is strictly interior to the triangle of the other three. All six pair incidences are strict. The distinct a_i and common lifted b=0 give lift rank six; the β equation makes its D rank five exactly.

Scaling this literal book by a sufficiently small positive λ gives a definite non-H² control while preserving rank five, strict pair incidences and positivity. The affine span of the physical signed-quadratic points (x,H)∈R⁵ has dimension five: the four height directions are independent, and different virtual spine intercepts provide a pure longitudinal direction. On a fixed five-dimensional section of the mean-zero site weights mapping bijectively onto that span, D is nondegenerate by the signature-(4,1) book form and the centered squared-distance identity. The relative Gram of a possible H² table,

    C(λ) = (cosh(λ d_ij)) = 11ᵀ + (λ²/2)D + O(λ⁴),

therefore restricts to rank five on this section for all sufficiently small λ. An exact H² cosh Gram has ambient rank at most three, a contradiction. No claim is made about all scales of the unscaled fixture, nor about arbitrary rank-seven tables.


## Rank-seven sparse transfer

Suppose instead rank D=rank L=7 and the unique kernel uses exactly three page pairs. The same coaxial geometry applies to that active triple alone. Height cancellation gives a nonzero dependence among its three virtual vectors, with nonzero coefficient on each. For three nonhorizontal pairs, two distinct intercepts exist by the three-open-page strict-triangle argument; dependence then forces their three lifted points onto a nonvertical line. If one pair is horizontal, the other two intercepts must be distinct, since otherwise the first and second coordinates of the dependence would force the horizontal coefficient to vanish. Thus the two nonhorizontal lifts give a line and the horizontal vector is parallel to it. In both cases the fourth page must violate the active triple's common line because the total lift has rank seven. The strict β_i+β_j sign and the at-most-one aperture-contained pair conclusions therefore also apply inside any exactly-three-active rank-seven kernel. In fact none of the three active page pairs can unfold to a single collinear tower. Two such nonhorizontal pages would share their intercept a and hence b on the common line, producing a two-active kernel vector incompatible with the unique three-active kernel. An unfolded line containing a horizontal pair cannot contain another page's marks. Thus all three active pair unions have the strict interior-point incidence. No coaxial claim is made when four pages are active.
