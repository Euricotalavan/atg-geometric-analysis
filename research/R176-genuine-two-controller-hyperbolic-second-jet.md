# Two genuinely priced planar controllers match the hyperbolic mixed Hessian at any positive cap

**Theorem.** In the field and admissible pure-plane price regime of R145b, for every \(A,B>0\), one positively oriented pair of genuine unit-speed axial segments from O, in a compatible price space built from three planar banks with two disjoint consecutive convex seams, matches
\[
 h(a,t)=\operatorname{arcosh}(\cosh a\cosh t)
\]
to second order at \((a,t)=(A,B)\). That means the exact physical mixed distance, both first derivatives, and the entire \(2\times2\) Hessian of the mixed distance, in the actual O-based arclength coordinates. All actual X and Y distances along their local segments and their feeds from O are exact. The mixed metric is smooth in a neighborhood and has error \(O((|a-A|+|t-B|)^3)\) there. No signed copies, preservation of a prescribed unrelated anchor character, or ability to glue such boxes into a global cross are asserted. The cap is noncollapsed and no curvature-changing target rescaling is used.

## 1. Metric jet and two positive optical lenses

Put \(J=h(A,B)\), \(u=h_a(A,B)\), \(v=h_t(A,B)\), and
\(\alpha=\sqrt{1-u^2}=\sinh B/\sinh J,\ \beta=\sqrt{1-v^2}=\sinh A/\sinh J\).
The cap Hessian is
\[
 \begin{pmatrix}\alpha&0\\0&\beta\end{pmatrix}
 \begin{pmatrix}\coth J&-\operatorname{csch}J\\-\operatorname{csch}J&\coth J\end{pmatrix}
 \begin{pmatrix}\alpha&0\\0&\beta\end{pmatrix}.
 \tag{1}
\]
This follows from \(h_{aa}=\cosh J\,\sinh^2B/\sinh^3J\), its analogous t version, and \(h_{at}=-\sinh A\sinh B/\sinh^3J\) by differentiating \(\cosh h=\cosh a\cosh t\).

To synthesize the middle matrix, put \(L=\tanh(J/2)\), \(D=(J-2L)/\sinh J\); then \(0<D<L^2\) from \(2L<J<\sinh J\) and \((1-L^2)\sinh J=2L\). Choose outer arm lengths \(l,r\in(0,L)\) satisfying
\[
 (L-l)(L-r)=D,\qquad m=J-l-r>0.
 \tag{2}
\]
We will take r positive sufficiently small, so \(l\to l_0=L-D/L\in(0,L)\). Define positive stiffnesses
\[
 \kappa_1=(\cosh J-r\sinh J-1)/m,\qquad
 \kappa_2=(\cosh J-l\sinh J-1)/m.
\]
For transverse endpoint data \(z_0,z_3\), eliminate two internal transverse variables in the energy
\[
 \frac{(z_1-z_0)^2}{l}+\frac{(z_2-z_1)^2}{m}+
 \frac{(z_3-z_2)^2}{r}+\kappa_1z_1^2+\kappa_2z_2^2.
 \tag{3}
\]
The resulting quadratic form has exactly the middle matrix in (1). To check, travel by \(d\) has transfer \(T(d)=\left(\begin{smallmatrix}1&d\\0&1\end{smallmatrix}\right)\) in (position, derivative), and an internal weight \(\kappa\) gives derivative jump \(\kappa z\), hence transfer \(S(\kappa)=\left(\begin{smallmatrix}1&0\\\kappa&1\end{smallmatrix}\right)\). The product \(T(r)S(\kappa_2)T(m)S(\kappa_1)T(l)\) is \(\left(\begin{smallmatrix}\cosh J&\sinh J\\\sinh J&\cosh J\end{smallmatrix}\right)\). Indeed the latter matrix after left multiplication by \(T(-r)\) and right multiplication by \(T(-l)\) has top-right entry \(\sinh J-\cosh J(l+r)+lr\sinh J=m\) by (2); its two diagonal entries are \(1+m\kappa_1,1+m\kappa_2\). Both have determinant one, so the remaining entry agrees. Outward derivatives of the minimizing path give the stated quadratic form (integration by parts in the three linear arms).

## 2. Actual folded geometry with the common arclength origin

Without loss suppose \(A\ge B\) (otherwise exchange the two rails). Denote \(U=A u,\ V=B v\), and put
\[
 U_E=\frac{A^2+J^2-B^2}{2J},\quad V_E=\frac{B^2+J^2-A^2}{2J},\quad
 d_U=U-U_E,\quad d_V=V-V_E,\quad S=d_U+d_V .
\]
Both differences are strictly positive. Indeed \(\Delta=h^2-a^2-t^2\) is separately strictly convex for positive radii, since \(\Delta_{aa}=2(\sinh t/\sinh h)^2(h\coth h-1)>0\) and likewise for t, and \(\Delta(0,t)=\Delta(a,0)=0\). Thus \(A\Delta_a>\Delta\), \(B\Delta_t>\Delta\), which are precisely \(d_U,d_V>0\). Also \(d_V\ge d_U\) for \(A\ge B\). For strict \(A>B\),
\[
 \frac{Au-Bv}{A^2-B^2}
 =\frac{\frac12[\sinh(A+B)/(A+B)+\sinh(A-B)/(A-B)]}{\sinh J}\le \frac1J .
\]
The inequality is Jensen's for the concave function of \(z=\cosh s\) given by \(\sinh s/s=\int_0^1\cosh(qs)\,dq\). Each integrand as a function of z is concave: its derivative \(q\sinh(qs)/\sinh s\) is nonincreasing since \(x\coth x\) increases. The arguments average to \(\cosh J\) since \(\cosh A\cosh B=(\cosh(A+B)+\cosh(A-B))/2\). Equality of the d's at \(A=B\) is symmetry.

In the middle registered plane put \(P_1=(0,0)\), \(P_2=m e\), \(e=(1,0)\). Choose O on one fixed side of their line so that \(\mathbf d_1=P_1-O,\ \mathbf d_2=P_2-O\) have lengths
\[
 |\mathbf d_1|=\sqrt{A^2+l^2-2lU},\qquad
 |\mathbf d_2|=\sqrt{B^2+r^2-2rV}.
\]
The required triangle is strict for r sufficiently small. At r=0 let \(R_F=\sqrt{A^2+l_0^2-2l_0U}\), \(m_0=J-l_0\), and the other length is B. Then \(m_0<R_F+B\) follows from \(R_F\ge A-l_0,\ J<A+B\), while \(B-R_F\le B-A+l_0\le l_0<m_0\). Finally \(R_F-B<m_0\), because \(2l_0<J\) and
\[
 (J+B-l_0)^2-R_F^2
 =(J+B)^2-A^2-2l_0(J+B-U)
 >\frac{(J+B)^2-A^2}{2}>0
\]
by \(J U>(A^2+J^2-B^2)/2\). Continuity supplies the strict triangle at small positive r.

Choose unit vectors f,g with \(f\cdot\mathbf d_1=U-l,\ g\cdot\mathbf d_2=V-r\). Each has two choices since \(|\mathbf d_1|^2-(U-l)^2=A^2(1-u^2)>0\), and analogously. Put the folded outer labels \(F=P_1+lf,\ G=P_2+rg\); the actual F is in the first outside page, G in the other. Their folded O-vectors have lengths exactly A,B. Their outward unit axis tangents are then \(U_F=(F-O)/A,\ U_G=(G-O)/B\), with \(f\cdot U_F=u,\ g\cdot U_G=v\).

For the middle direction e, the candidate inward normals at the two gates are parallel to \(n_1=-f-e,\ n_2=e-g\). The *unnormalized* inward reserves of O in these halfplanes are
\[
 n_1\cdot(O-P_1)=\frac{Jd_U-rS}{m},\qquad
 n_2\cdot(O-P_2)=\frac{Jd_V-lS}{m}.
 \tag{4}
\]
To derive the first, write \(X=e\cdot\mathbf d_1=(|\mathbf d_2|^2-|\mathbf d_1|^2-m^2)/(2m)\), and substitute in \(U-l+X\); the second follows by summing the reserves to \(S\). Both are strictly positive by small r, \(d_V\ge S/2\), and \(l<L<J/2\). In particular neither n vanishes, regardless of the choices of f and g; both incidences are non-grazing. The mixed arms have directions \(-f,e,g\), so their true specular normals are exactly the orientations in (4).

Choose the two choices of f and g so that the respective transverse scalar components \(U_F\cdot J_0(-f)\) and \(U_G\cdot J_0 g\) have the same sign, where \(J_0\) is positive quarter-turn (not the distance J). Each sign is freely selectable by reflection about its \(\mathbf d_i\) axis, and the magnitudes are \(\alpha,\beta\). The reserves (4) are unaffected.

## 3. Constructing the convex seams and proving the priced jets

Choose an actual axial intersection point \(S_1\) strictly between O and folded F and strictly in the first inward halfplane. This is possible by (4); choose it continuously for small r and not on the line \(P_1P_2\) since O is off that line. For the other seam choose \(S_2\) strictly between O and G, at distance \(O(r)\) from G, with positive inward reserve. This is possible because the G-side forbidden reserve is \(O(r)\) and the O-side inward reserve has a strictly positive limit. Consequently \(S_2=P_2+O(r)\).

For each i let \(\widehat n_i=n_i/|n_i|\), and let \(c_i>0\) be the incoming direction's dot with \(\widehat n_i\) (equal to half the unnormalized normal's length). Start from a small neighborhood of \(P_i\) in a disk tangent there, inward normal \(\widehat n_i\), boundary curvature \(k_i=\kappa_i c_i/2>0\); intersect the disk with a small ball centered at \(P_i\) if needed. Take its convex hull with \(S_i\). This creates a closed convex seam of positive diameter, smooth with that exact curvature near \(P_i\). Indeed \(S_i\) lies strictly inside \(P_i\)'s tangent halfplane, hence also inside the corresponding halfplanes for a short arc near \(P_i\); taking the hull does not modify that arc. For small positive r the seams can be made disjoint in the middle plane: at r=0 the segment \(P_1S_1\) does not contain \(P_2\), so use a small neighborhood of that segment for the first seam and a tiny neighborhood of \(P_2\), including the \(O(r)\)-close \(S_2\), for the second. Each tangent line at \(P_i\) touches its seam only at \(P_i\). The folded axes \(OF,OG\) pass through their respective seams at the strict interior arclength locations \(S_i\), so they give true geodesics with exact O feeds, including for small moves of F and G along their pure outside-page axes.

Now use [the R145b separated-chain theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R145b-recursive-priced-planar-banks-and-separated-seams.md) with the same admissible pure planar price on the two outer pages and the middle page. This is exactly its disjoint-consecutive-seam hypothesis. The one resulting compatible price induces the actual min of sums of three Euclidean legs along the seams; it is not an assumed gluing theorem for independently priced convex pieces. At this cap the route \(F,P_1,P_2,G\) is its true minimizer: the jointly convex sum of lengths has positive inward normal gradients at each \(P_i\). The supporting planes show minimality against the entire product of seams, and the unique contact on each support plane shows uniqueness at the cap. For nearby endpoints the same two smooth gate arcs furnish a regular minimizer by the implicit equations in their tangent parameters. The strictly positive tangential Hessian follows directly from (3) as derived next; the positive inward signs and the same global convexity argument preserve the physical minimizing branch. Pure arclength wires stay actual as their adjacent O segments still meet the same fixed \(S_i\).

Parametrize each seam arc by arclength at the cap. The Euclidean second variation of a leg with unit direction \(E\) contains the square of the relative transverse endpoint velocity divided by the leg length, plus the tangential acceleration term. Specular reflection reverses the projection of each seam tangent onto \(J_0 E\) between incoming and outgoing legs. Thus transport the transverse sign by a flip at each reflection; the common scalar \(z_i\) at an internal gate is its tangent-parameter velocity times a coefficient of magnitude \(c_i\). The tangential acceleration contribution summed over the two adjacent legs equals \(2c_i k_i\) times the square of that tangent-parameter velocity (the arc bends inward, and the norm-sum gradient is \(2c_i\widehat n_i\)). In z coordinates it is \(2k_i/c_i\,z_i^2=\kappa_i z_i^2\). Endpoint axes are straight and have no acceleration. Thus the exact second variation after stationary elimination is (3). The positive \(\kappa_i\) and positive arms give a positive definite internal Hessian, as needed above. Because there are two sign flips the signed endpoint components have the same sign by our f,g choice. Substituting their magnitudes \(\alpha,\beta\) in the minimized form proves (1). First derivatives are \(f\cdot U_F=u,\ g\cdot U_G=v\) by stationarity. Smoothness and agreement of the first two derivatives give the asserted local cubic error.

This construction does not compare the full anchor characters of different caps: it gives joint local rows in each genuine three-bank price, with its own physical anchors. Neither diagonal symmetry nor a curvature-changing dilation is used. The same argument is valid at noncollapsed, highly asymmetric positive caps, with r chosen small according to that actual cap.

## 4. Uniform local use on compact caps, and why one regular controller is insufficient

On every compact set of positive caps \((A,B)\), one can choose a common positive local block radius and a common cubic-error constant (with the cap's actual chart freshly selected for each block). To see this, split into \(A\ge B\) and its swap. On the compact half, at \(r=0\) all of the exact triangle and halfplane margins used above are continuous and strictly positive. The same sufficiently small positive r can be used throughout that half. Choose the side of O and the endpoint transverse signs continuously, possible by the strict triangle and strictly positive \(\alpha,\beta\). Choose \(S_1\) with a common interpolation fraction along its axis near O so that it remains off the middle line and strictly inside the gate halfplane. Choose \(S_2\) a common sufficiently large constant times r from G along its axis to obtain the required reserve. The limiting separation between \(P_1S_1\) and \(P_2\) on the compact half is positive, so the rounded gate truncations, arcs remaining in their true support, the positive-arm and inward reserves, and positive internal Hessian all have uniform local neighborhoods. Smooth implicit-function continuity on this compact family then gives a uniform \(C^3\) bound for the near-cap route, hence the stated common cubic local estimate. This gives a reusable collection of **separately reselected** quadratic-jet local blocks; exact coincidence of their three anchor wire values, or any local Taylor agreement, still does not compare their full physical character values.

For comparison, no **single regular smooth convex reflecting seam with exactly two non-grazing Euclidean arms** can give this hyperbolic mixed Hessian for straight endpoint motions. Indeed the same transverse variation with one internal variable and nonnegative stiffness \(\kappa\) gives, after choosing consistent endpoint signs, normalized Hessian entries
\[
 d_a=p-\frac{p^2}{p+q+\kappa},\quad
 d_t=q-\frac{q^2}{p+q+\kappa},\quad
 c=-\frac{pq}{p+q+\kappa},\qquad
 p=\ell_a^{-1},\ q=\ell_t^{-1},\ \ell_a+\ell_t=J.
\]
Opposite transverse signs give the wrong positive off-diagonal. Since the hyperbolic normalized diagonals are equal, \((p-q)\kappa=0\) is necessary. When \(\kappa=0\) the result is rank one and cannot be (1). Otherwise \(\ell_a=\ell_t=J/2\), and \(d_a+|c|=2/J\), strictly less than \(\coth J+\operatorname{csch}J=\coth(J/2)\). The two-controller construction is therefore minimal among such regular reflecting models.
