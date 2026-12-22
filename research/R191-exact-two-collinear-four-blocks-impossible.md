# Two collinear four-point blocks cannot form an exact four-page H² table

**Theorem.** Eight distinct points of H² in two disjoint collinear blocks of four, on distinct supporting geodesics, do not have their complete metric table in a Euclidean book on at most four pages. Neither symmetry nor a size, width, or separation assumption is needed. This rules out the two-line branch of the four-page problem; it does **not** rule out general-position eight-point tables, or tables with only one collinear block.

First apply the [collinear-page segregation theorem](R191-collinear-page-segregation-in-exact-hyperbolic-books.md) to each entire true line roster. Each uses exactly two exclusive open pages and at most one spine point, and there are off-line labels for each distinct line. No one of its open pages can contain three line marks: those three and an off-line mark would use at most two pages, impossible by the strict chord obstruction. If it had one named spine point, the same obstruction forbids even two of its line marks in either one open page (use these two, the spine point, and an off-line mark). This would give at most three marks on the line, not four. Thus each true line has exactly four labels, no shared intersection label or spine label, and exactly two per page. Exclusivity makes their two open page pairs disjoint, and the four marks on each line split consecutively in its actual two-page geodesic unfolding.

The [distinct native cuts and aperture lemma](R191-two-line-charts-distinct-spine-cuts-and-aperture-depths.md) applies to this chart: the two virtual native spine crossing longitudes have \(W=a-b\ne0\); the longitudinal-over-height slopes have \(|\ell_A|\ne|\ell_B|\); and the support-line intersection in each of the four A–B unfoldings lies strictly inside one actual marked segment. These conclusions follow from strict hyperbolic chord comparison: a planar four-point table can have neither a collinear triple plus an off-line mark, nor crossing Euclidean diagonals at interior fractions. Thus every such noncollinear planar two-page quartet has a strictly interior mark and the cited support-line incidence.

## 1. The simultaneous two-unfolding inequality

Exchange the blocks so that \(|\ell_A|>|\ell_B|\); fix the shared spine orientation so \(W>0\); orient the signed arclength parameter \(t\) on A so \(\ell_A>0\). These choices impose no condition on how the true signed arclength \(u\) on B is oriented. The increasing A and B parameters split at their own true virtual native cut parameters \(t_0,u_0\), with the lower pair marked by minus and the upper by plus. Write \(m_A,m_B>0\) for the actual transverse unit direction magnitudes from the [bilinear registration](R191-two-collinear-four-blocks-intrinsic-bilinear-book-chart.md). Define
\[
    d=\frac{W}{\ell_A-\ell_B}>0,\qquad
    t_* = t_0-\frac{d}{m_A},\qquad
    u_* = u_0-\frac{d}{m_B}.
\]

In the actual unfolding placing A above and B below the common Euclidean spine:

* For A-minus and B-plus the extended support lines are \(x=a-\ell_A y\) and \(x=b-\ell_B y\). Their intersection is \(y=d>0\), so it lies strictly inside the A-minus marked segment. Its exact arclength here is \(t_*\), and its parameter on the *extension* of the B-plus line is \(u_*\).
* For A-plus and B-minus the extended support lines are \(x=a+\ell_A y\) and \(x=b+\ell_B y\). Their intersection is \(y=-d<0\), strictly inside the B-minus marked segment. Its parameter on the *extension* of the A-plus line is \(t_*\), and its exact arclength on the B-minus segment is \(u_*\).

These are two separate real unfoldings. The intersections need not be identified in the native book: the proof only uses the equal numerical arclength parameters, which refer to actual **true** H² points on A-minus and B-minus respectively.

Take any named B-plus point with \(u=v>u_0\). Strict H² chord comparison along the actual A-minus geodesic segment, with B(v) off its supporting line, and the exact three marked endpoint distances in the first unfolding, give
\[
                  D(t_*,v)<v-u_* .
                  \tag{1}
\]
Its Euclidean comparison length is exactly \(v-u_*\), since the chord point in the unfolding lies on the extended unit-speed B-plus line. Similarly, applying strict H² chord comparison along the actual B-minus geodesic segment to any named A-plus point with \(t=s>t_0\), in the second unfolding, gives
\[
                  D(s,u_*)<s-t_* . \tag{2}
\]
As a result the table is impossible whenever we can choose corresponding arclength gauges with \(D(t,u)\ge |t-u|\) for these two specific comparison rows. Indeed (1) then implies \(v-u_*>v-t_*\), or \(u_*<t_*\), whereas (2) implies \(s-t_*>s-u_*\), or \(t_*<u_*\).

## 2. The true supporting lines provide the required comparison

* **Ultraparallel axes, all placements.** Start \(t,u\) at the feet of the common perpendicular, choosing the B orientation via parallel transport of the already chosen A orientation along the perpendicular. For true separation \(\Delta>0\) the hyperboloid cosine law gives
\[
 \cosh D(t,u)=\cosh(t-u)+(\cosh\Delta-1)\cosh t\cosh u>\cosh(t-u).
\]
This holds for every signed \(t,u\), in particular through either perpendicular foot and through any strict straddling. Thus (1)–(2) contradict each other.

* **Asymptotic axes, all placements.** Put the common ideal endpoint at infinity in the upper half-plane, so the two true lines are vertical at nonzero horizontal separation. Start both parameters at height 1 and choose the B orientation in the same height direction as A. Then \(\cosh D(t,u)=\cosh(t-u)+a e^{\pm(t+u)}\), \(a>0\), with the same sign for both coordinates. Again \(D(t,u)>|t-u|\) globally.

* **Intersecting axes.** By §1 of the [intersection-extrapolation proof](R191-two-line-four-blocks-intersecting-target-axes-impossible.md), their actual intersection O lies strictly outside both marked spans. That step uses only strict chord and squared-distance comparison, independently of any mixed-Hessian argument. Start both true arclength parameters at O. The A orientation was chosen in §1 above; choose the B orientation so that the two spans have the same strict sign (either both positive or both negative). In these orientations the true tangents at O meet at an angle \(0<\theta<\pi\). Hence
\[
 \cosh D(t,u)=\cosh(t-u)+(1-\cos\theta)\sinh t\sinh u>\cosh(t-u)
\]
whenever the two signed parameters are in their respective marked spans. Both comparison rows (1) and (2) have that property because \(t_*,u_*\) are actual interior points of the minus marked segments. Thus this final case also fails.

All relative orientations are permitted: only the A direction was fixed by the native slopes, and in each true-geometric case the B direction was selected freely before using the two mirrored unfoldings. The proof does not rely on the previously derived closed-ray, monotonicity, or defect-band conditions.

## 3. Roster consequence in at most four pages

For a noncollinear exact eight-point H² table in at most four pages, the [exact specialization of the R167 occupancy argument](R167-27-wire-routing-and-metric-recognition.md) is \(2+2+2+2\) with no spine mark. Indeed, R167 permits another occupancy only when a genuine within-triple wire can be omitted; in the exact case the full two-page unions meet the planar noncollinear four-point bound (and no five true collinear marks are possible), forcing equal doubles. Alternatively, designate any pair in an exact table as omitted; in the \(3+2+2+1\) occupancy a pair not contained in its triple violates the R167 test.

Each true geodesic containing at least three marked labels then occupies two exclusive open pages, and both full doubles belong to its line. Thus it contains exactly four labels. Two distinct such lines cannot share an open page, because its two marks would lie on both. They would give precisely two disjoint collinear four-blocks, now impossible. Therefore any noncollinear exact eight-point table must be in general position (no three collinear) or have just one true geodesic containing three or more marks, in which case that line contains four. Neither residual branch is excluded here.
