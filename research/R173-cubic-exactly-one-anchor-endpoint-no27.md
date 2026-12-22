# R173: exactly one exterior outsider at an anchor endpoint, cubic scale

**Theorem (scoped).** Consider a shrinking sequence of eight distinct marks in the literal Euclidean book and in the curvature \(-1\) hyperbolic plane. Occupancy is \(3+2+2+1\) on open pages; all 27 distances except the p–q wire in the triple are exact. Assume bounded rescaled coordinates at physical scale \(\varepsilon\to0\), and both p,q are guarded off the spine at that scale. All five exterior physical depths are \(O(\varepsilon^3)\). Use the exact chord of one exterior double A to normalize its limiting longitudes to \(0,1\) (its physical length is comparable to the shrinking scale, now denoted \(\varepsilon\)). Exactly one of the three other exterior labels K tends to an A endpoint. The other two tend to two distinct longitudes outside \(\{0,1\}\). Then this sequence is impossible. No implication for multiple endpoint coincidences, a coalescing chord of A, or noncubic scales is asserted. The third triple-page label need not be used. Reflecting the signed axis along its longitude allows the endpoint of K to be 0.

## Cubic input and reduction

Use the conventions of the independently checked cubic exterior-double comparison. In physical lengths divided by \(\varepsilon\), the A chord is horizontal \((0,0),(1,0)\); the other two exterior pages have raw ordinate positive relative to the spine. Their physical depths divided by \(\varepsilon^3\) limit to \(d_i\ge0\), with corresponding A endpoint limits \(a,b\ge0\). Set
\[
 \ell(x)=-a+mx,\quad m=a-b,\quad c=v/6<0,\quad
 w(x)=c x(x-1),\quad \eta=2\ell+w,\quad \chi_i=2d_i+w_i .
\]
Here \(v<0\) is the limiting raw normalized ordinate of guarded p and its H sign is chosen to agree. The cubic raw and H ordinates \(Y_i,Z_i\) satisfy \(Y_i=d_i+\ell_i,\ Z_i-Y_i=w_i\), and
\[
 \eta_i\chi_i=0,\qquad
 (\eta_i-\eta_j)(\chi_i-\chi_j)=4d_id_j\mathbf1_{\rm different}.
 \tag{1}
\]
Type N has \(\eta_i=0,\ Z_i=d_i-\ell_i\); type D has \(\chi_i=0,\ Z_i=\ell_i-d_i\). The above expressions do not require \(x_i\ne0,1\). For nonzero \(w_i\) and same H orientation for p and q, their exact direct rows imply the common value
\[
 G_i=-\frac{2m d_i+w_i'Z_i}{w_i}+\frac{v(4x_i-1)}{15}, \qquad
 G_N=-\eta'(x_i)d_i/w_i+v(6x_i+1)/60.
 \tag{2}
\]
The exact guarded derivative proof is in the companion exterior-double note, section “The second omitted sibling”; it uses first derivatives of the signed anchor chart and the axial Dirichlet ODE, not division of an absolute error by the sibling distance.

At x_K=0 equation (1) gives \(a d_K=0\). If \(a>0\), then \(\chi_K=d_K=0,\eta_K=-2a\ne0\) forces both regular outsiders D positive by their K rows, and K must be the singleton since a positive D–D cross is impossible. If \(d_K>0\), \(a=0\). A zero regular outsider depth would force all outside \(\eta\)'s zero (from its two zero-product rows and nonzero \(w\)), impossible at three distinct x. Any K cross then forces its regular partner D with \(\ell=0\), hence \(b=0\); the same-page row would be impossible if K were in the double, so K is again the singleton. Opposite H orientation of q would force \(Z_K+Y_K=0\) at x_K=0, contrary to the actual \(-2a\) or \(2d_K\). Same H orientation gives \(\Delta v/\Delta u=O(\varepsilon^2)\) from any regular comparator as in the companion. At fixed actual K, the horizontal p–q direct squared-feed derivative divided by \(\varepsilon^4\) tends to \(-va/3\) or \(vd_K/3\), while the vertical derivative divided by \(\varepsilon^2\) tends to zero (the surviving horizontal term is \(v(1-2x_K)Z_K/3\)). Integration along the actual sibling chord contradicts its exact K feeds. Thus \(a=d_K=0\), and by the same three-root argument both regular outsiders have strictly positive cubic depths. In particular \(\ell=-bx,\ \eta=x[c(x-1)-2b]\).

## Opposite H orientation of q

Put \(c_q=v_q/6<0\). At every regular x, the opposite signed H feed additionally gives \(Z+Y=-c_q x(x-1)\). Thus the two values \(d,\ell\) are \(-c f/2,-c_qf/2\) in one of the two orders, where \(f=x(x-1)\); they are strictly positive and \(f>0\). In particular \(b>0,x<0\). If K is in the double, the two regular outsiders are on different pages. For a positive cross they would have to be opposite pure types, but the left side of (1) would then be \(-(c-c_q)^2f_i f_j\le0\). If K is the singleton, the regular pair is in the same double. Mixed types give \(c=c_q\) by (1), which would force both regular points to be N and hence three distinct roots of \(\eta\); two N points are impossible for the same reason. Both must therefore be D. Their common equation \(-bx=-c_qx(x-1)/2\) determines a unique nonzero longitude, contrary to their distinction. This excludes the opposite H orientation.

## Same H orientation, simple root at 0

Write \(e=\eta'(0)=2m-c\). We first prove a local sign gate when \(e\ne0\) and \(D_0:=2c(G-c/10)\ne0\), where G is the common value (2). Let \(a_\varepsilon>0\) be the *actual* A0 physical depth divided by \(\varepsilon^3\); it tends to zero and can do so arbitrarily fast. Write a reflected ordinary A input as \(R=(x,\varepsilon^2 U)\) in physical-rescaled coordinates. Set \(h(R)\) to be signed normal depth in these rescaled coordinates, positive below the spine, so \(h(0,0)=-\varepsilon^2a_\varepsilon\) exactly. Candidate h positive means an outside label when unfolded toward A. For \(\sigma=-1,+1\) take the flipped/unflipped signed two-anchor H transfer \(\Phi_\sigma(R)\) and let
\[
 \Xi_p^\sigma(R) =
 d_H(P,\Phi_\sigma(R))^2/\varepsilon^2-|p-R|^2-4h_p h(R),
 \qquad
 J^\sigma_\varepsilon(x,U)=
 (\Xi_q^\sigma(R)-\Xi_p^\sigma(R))/(\varepsilon^4\Delta u).
\]
Here \(h_p\) is the rescaled depth of p. The \(4h_p h(R)\) term is the exact unfolding correction from the ordinary chord in the reflected chart into the actual p–outside-page distance. Both functions \(\Xi_p^\sigma,J^\sigma\) vanish at K on its actual signed branch. Both branches coincide at the exact anchor \(R=0\). Thus the two coordinates of \((\Xi_p^\sigma/\varepsilon^2,J_\varepsilon^\sigma)\) at \(R=0\), divided by \(a_\varepsilon\), tend to
\[
 ( -4v,\ 4(m-\kappa)), \qquad
 \kappa=\lim\frac{\Delta v}{\varepsilon^2\Delta u}.
 \tag{3}
\]
Indeed exact matches at A0 leave only the depth subtraction, \(h_p\to-v\), and \((h_q-h_p)/(\varepsilon^2\Delta u)\to m-\kappa\) by the signed affine normal. The exact guarded heading bound from any regular outside row supplies finite \(\kappa\) on a subsequence and \(\Delta u\ne0\). Thus (3) has no \(O(\varepsilon^2)\) error independent of \(a_\varepsilon\).

The limiting spine slope in these rescaled coordinates is \(\varepsilon^2(m+o(1))\). The limiting first map is \(2v[\eta-(1+\sigma)U]\). For the second use the actual reference derivative formula from the cubic comparison, valid in \(C^1(x,U)\) on a fixed small neighborhood through the analyticity of the signed anchor chart. Its limiting function before evaluation at 0 is
\[
 -4m(\ell-U)-2\sigma w' U
 +\frac{v^2 x(x-1)(-2\bar u+4x-1)}{45}
 +\kappa[4\ell+4w-2(1+\sigma)U],
\]
where \(\bar u\) is the limiting mean sibling longitude. One may obtain this directly by integrating the horizontal/vertical reference derivatives: the longitudinal correction is \(2m(\ell-U)\) at fourth order, the signed H ordinate is \(\sigma U\) at second order, and the axial Taylor coefficient is the Dirichlet-ODE coefficient of the companion. The integrations are taken before dividing by \(\Delta u\), so the derivatives are uniform even when p,q coalesce. Therefore the second map's Jacobian row at 0 is
\[
 J_x=-4m^2+v^2(2\bar u+1)/45+4\kappa(m-c),\qquad
 J_U=4m+2\sigma c-2\kappa(1+\sigma).
\]
Equation (2) gives \(G=-\kappa+2v\bar u/15\). Algebra yields
\[
 D_0=-e^2+(4m-2\kappa)e+J_x
    =J_x+(e/2) J_U\big|_{\sigma=+1}
    =2c(G-c/10).
\]
The Jacobians are invertible: in the flipped branch the second diagonal factor is \(2e\) and in the unflipped branch the reduced factor is \(D_0\). The segment from \(0\) to actual \((x_K,U_K)\) lies in the small neighborhood for large sequence index (both coordinates tend to 0). The integrated Jacobian tends to the corresponding invertible matrix. Solving the exact two linearized rows using (3) thus permits division by \(a_\varepsilon\). If \(X=\lim x_K/a_\varepsilon,\ B=\lim U_K/a_\varepsilon\), then
\[
 eX-(1+\sigma)B=2,\qquad J_x X+J_U B+4(m-\kappa)=0 .
\]
The actual cubic depth ratio \(h(R_K)/(\varepsilon^2 a_\varepsilon)\) tends to \(-1+m X-B\) by the exact affine normal. This equals \(D_0/e^2\) in the flipped branch and \(c^2/D_0\) in the unflipped branch. In particular if \(G-c/10>0\), then \(D_0<0\), and both branches would have negative physical depth. This exact-offset argument remains valid without a lower bound on \(a_\varepsilon/\varepsilon^2\).

It remains to check that strict sign in both placements. For a type D regular label,
\[
 G_D-c/10=\frac{b x}{x-1}+\frac{3c}{5}x.
 \tag{4}
\]
If K is singleton, both regular B labels are D. Indeed two N would make three roots of \(\eta\). If one is both types, it and a pure N also make three roots; with a pure D both can be treated as D. A mixed pair of pure types fails (1). Equality of (4) at their two longitudes gives \(b/[(x_1-1)(x_2-1)]=3c/5\), implying \(b>0\) and opposite intervals \(x_1<0,\ x_2>1\), or conversely (D depth requires \(x(x-1)>0\)). Hence \(G-c/10=(3c/5)x_1x_2>0\).

If K is in B, the two regular outsiders are on different pages, so must be pure opposite types. Write \(r=1+2b/c\notin\{0,1\}\) for the N longitude and t for the D longitude; necessarily \(b>0\) and \(e\ne0\). If \(r<0\), formula (2) gives \(G_N-c/10=d_N/(1-r)+(3c/5)r>0\). Otherwise \(0<r<1\). Equation (1) reduces to \((t-r)(2d_N+w_r)=2d_N(t-1)\), so \(w_r(t-r)=2d_N(r-1)<0\); thus \(t<r\), and the D depth requires \(t<0\). Formula (4) with \(b=c(r-1)/2\) then gives
\[
 G_D-c/10=ct\left(\frac{r-1}{2(t-1)}+\frac35\right)>0 .
\]
Both placements contradict the local sign gate.

## Same H orientation, double root at 0

Here \(e=0,\ m=c/2,\ b=-c/2>0,\ \eta(x)=c x^2\). No regular outsider can be N, so both are D and in the same B page; K must be singleton. Their limiting reflected ordinates equal \(U_i=\eta(x_i)/2=c x_i^2/2\ne0\); the actual H transfer for both is unflipped. Equation (4) again gives \((x_1-1)(x_2-1)=b/(3c/5)=-5/6\). But the anchored same-page comparison gives
\[
 (x_1U_2-x_2U_1)\big((x_1-1)U_2-(x_2-1)U_1\big)=0.
\]
To see this, the defect is \(\varepsilon^2/3\) times the two signed determinants of the ordinary inputs anchored at 0 and 1, plus \(O(\varepsilon^8)\), by their analytic relative quadratic bound at transverse ordinates \(O(\varepsilon^2)\). The exact same-page gap vanishes; divide by \(\varepsilon^6\). The first limiting determinant is \((c/2)x_1x_2(x_2-x_1)\ne0\), so the second, \((c/2)(x_2-x_1)(x_1x_2-x_1-x_2)\), must be zero. This requires \((x_1-1)(x_2-1)=1\), the contradiction. All exactly-one endpoint cases are exhausted.
