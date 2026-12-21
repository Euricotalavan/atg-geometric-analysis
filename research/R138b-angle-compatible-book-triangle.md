# R138: global double-page incidence and an angle-compatible seed

## 1. All three-vertex tournaments occur in a genuine book

For three double pages with varying heights, write the line through page \(i\)'s two marks as \(x=a_i+b_i h\), relative to the common spine, and use \(i\to j\) if the first line in the unfolded two-page plane meets the open finite segment in page \(j\). In the absence of collinear four-mark unions, exact hyperbolic matching requires exactly one direction for each pair (R137). When \(b_i+b_j\ne0\), the test is
\[
 i\to j\quad\Longleftrightarrow\quad
 \frac{a_i-a_j}{b_i+b_j}\in(l_j,u_j).
\]
When the denominator vanishes, the two lines are either parallel or identical and cannot give a single strict intersection.

Conversely this necessary finite incidence condition alone forces neither transitivity nor a large height spread. Given any tournament on the three double pages, take distinct real intercepts \(a_i\) and \(h_0>\epsilon>0\). For each arrow \(i\to j\), set a symmetric number \(S_{ij}=S_{ji}=(a_i-a_j)/h_0\), and set
\(b_i=(S_{ij}+S_{ik}-S_{jk})/2\), with \(\{i,j,k\}=\{1,2,3\}\).
Take the two marks in page \(i\) at heights \(h_0-\epsilon,h_0+\epsilon\) on its line. Every intended intersection is at \(h_0\); the reverse ratio is \(-h_0\) and is inadmissible. A positive-height singleton in a fourth page may be arbitrary. For a directed 3-cycle one explicit choice is intercepts \((0,1,2)\), slopes \((-1,2,-1)\), heights \((.9,1.1)\) in each page. For a transitive tournament use slopes \((1,0,1)\) with the same intercepts and heights. These are exact rational book-only controls, not hyperbolic seven-site tables.

There can be at most one all-collinear double-page union in a true six- or seven-site matching: two such unions share a distinct pair and hence would place all six corresponding hyperbolic labels on one geodesic. The six book labels cannot lie on one geodesic because they occupy three pages at positive heights. An individual collinear double-page union can geometrically occur in both noncollinear-side branches: for instance set \(a_1=a_2=0\), \(b_1=.1,b_2=-.1\), \(a_3=b_3=1\), and all height intervals \((.8,1.2)\). The first two page lines coincide after unfolding and the third has arrows to both, at heights \(10/11,10/9\).

## 2. A genuine curvature constraint on regular doubling limits

Consider a family of exact matches whose two marks in each double page approach a distinct center, on actual pages at positive limiting heights. Assume the three hyperbolic centers are noncollinear, and the separating displacement of each double pair divided by a common \(\epsilon\to0^+\) has a nonzero limit, in both spaces. No bound is asserted for other degenerations.

Fix an edge of the center triangle, with limiting length \(L>0\), and unfold its two book pages. First differences of its four marked distances identify the longitudinal components of the two limiting displacement vectors, through the first variation of distance. The within-pair distances give the same total magnitudes in each geometry. Thus the absolute transverse components at both endpoints match. The mixed finite difference of the four marked distances, divided by \(\epsilon^2\), converges to the mixed endpoint Hessian evaluated on the two displacements. In constant curvature \(0\) or \(-1\) this is, with local signed transverse coordinates appropriately parallel transported,
\[
 -\frac{v_\perp w_\perp}{L}\quad\text{or}\quad
 -\frac{v_\perp w_\perp}{\sinh L}.
\]
One way to derive that coefficient is to solve the transverse Jacobi boundary problem \(J''+\kappa J=0\), with \(J(0)=0,J(L)=w_\perp\), then differentiate its normalized first variation at the initial endpoint. The denominators are the respective values of the sine-type curvature function at \(L\). The finite-difference assertion follows by integrating this continuous mixed differential along both short endpoint segments in fixed local charts; no rate is required for the drifting centers themselves beyond convergence.

Exact matching and \(\sinh L>L\) force one transverse component to vanish on every edge. Each center can supply such a tangent direction to at most one edge, by noncollinearity. There are three centers and three edges, so the direction is tangent to exactly one outgoing edge at every center, with one tangent endpoint per edge. Those three tangent arrows form a 3-cycle. This is an infinitesimal tangent condition; it is not an identification of the arrows in Section 1 at finite scale.

At each center, compare the first variations toward the other center not selected by the tangent. Since the velocity is along its chosen inter-center geodesic and has equal signed longitudinal component in the two geometries, these first variations force the actual local book angle to equal the hyperbolic angle there. This holds at all three centers of a regular doubling limit.

## 3. A book and hyperbolic triangle can share all sides and angles

Here is an exact compatibility control for those necessary limit conditions. Let \(a,b,c\) be the hyperbolic triangle sides opposite \(A,B,C\). With their opposite angles \(\theta_A,\theta_B,\theta_C\), put
\[
 \Delta_A=a^2-b^2-c^2+2bc\cos\theta_A,\qquad\text{cyclically}.
\]
In a book with one center in each of three distinct pages, looking from \(A\) at the other two centers in its unfolded chart subtracts \(4h_Bh_C\) from their true squared book distance. Consequently the local angle at \(A\) is \(\theta_A\) exactly when \(\Delta_A=4h_Bh_C\). A common solution of all three product constraints is the unique positive height triple
\[
 h_A=\tfrac12\sqrt{\Delta_B\Delta_C/\Delta_A},\qquad\text{cyclically}.
\]
The desired horizontal gaps are \(g_a=\sqrt{a^2-(h_B+h_C)^2}\), cyclically, and must have one equal to the sum of the other two.

Take \((a,b,c)=t(2,3,4)\). With semiperimeter \(s\), write \(x=s-a,y=s-b,z=s-c\) and
\[
 R_A=1-\frac{\operatorname{sinhc}(y)\operatorname{sinhc}(z)}
                  {\operatorname{sinhc}(x+y)\operatorname{sinhc}(x+z)},
 \qquad \operatorname{sinhc}(u)=\sinh(u)/u .
\]
The hyperbolic half-angle formula yields \(\Delta_A=4yzR_A\), cyclically. So \(h_A=x\sqrt{R_BR_C/R_A}\) and similarly. The exact Q54 checker verifies over all \(t\in[1,1.25]\) that every height and horizontal radicand is positive; the signed residual \(g_a+g_b-g_c\) is \(>.0289\) at \(1\) and \(<-.0442\) at \(1.25\). By the intermediate value theorem choose one exact zero, place \(A,C,B\) in three different pages at spine coordinates \(0,g_b,g_c\) and the displayed heights. The three book distances and all actual local incident angles are the prescribed hyperbolic data. In both geometries choose each center displacement in the direction of its outgoing edge in cyclic order. This gives consistent first variations and vanishing mixed second-order difference on each edge. It is a positive exact seed for the necessary limit geometry, not a finite six-point splitting or a seven-point realization.

To reproduce the exact interval certificate, run `node experiments/r138-angle-compatible-three-page-triangle-q54.mjs` from the repository root. Strict signs come from outward arithmetic on closed intervals, not sample interpolation.

