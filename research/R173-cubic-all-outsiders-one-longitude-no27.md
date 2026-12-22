# R173: the cubic triple exterior-longitude cluster

**Statement.** In the \(3+2+2+1\) slate with only the p–q wire unrequired, let p,q be two labels of the triple page, both at positive depth of order \(\varepsilon\) in a shrinking configuration with bounded \(\varepsilon\)-rescaled folded coordinates. Normalize a separated exterior double A to the exact chord \(0,\varepsilon\), and assume all five exterior depths are \(O(\varepsilon^3)\). Suppose the other exterior double and exterior singleton all converge to a single rescaled longitude \(r\ne0,1\). Then the exact 27 slate is impossible. No lower bound is assumed on their cubic depths or on any cluster or sibling gap. The claim is for this cluster geometry only; particularly an exterior cluster on an anchor longitude is excluded from the assumptions.

We use the exact anchored expansions and compared p,q feed map in the two other R173 cubic notes. Coordinates \(x,y\) below are divided by \(\varepsilon\); exteriors have ordinates \(O(\varepsilon^2)\) in these coordinates. The raw-view limiting spine ordinate in cubic units is \(\ell(x)=-a+mx\), \(m=a-b\), where a,b are the anchor cubic depths. With \(v<0\) the limiting normalized ordinate of the guarded p, let \(c=v/6\), \(w(x)=cx(x-1)\), \(\eta(x)=2\ell(x)+w(x)\). For each outsider i define \(d_i\) as its limiting cubic depth, with raw and H cubic ordinates \(Y_i,Z_i\), and \(\chi_i=2d_i+w_i\). The exact site and exterior pair equations are
\[
 \eta_i\chi_i=0,\quad Z_i-Y_i=w_i,\qquad
 (\eta_i-\eta_j)(\chi_i-\chi_j)=4d_i d_j{\bf1}_{\rm different}.
\tag{1}
\]
These are the R172/R173 cubic equations, valid also for equal x limits. The reflected input in the A page has limiting cubic ordinate \(U_i=\ell_i-d_i\).

## Simple roots, signs and the comparison map at a double root

At the common x limit r a different-page cross forces at least one limiting depth to be zero. Since \(w_r\ne0\), that site forces \(\eta(r)=0\). Thus all outsiders have type N \(Z_i=-U_i\), allowing type D simultaneously if \(U_i=0\). Opposite H sign for guarded q is impossible at the zero-depth site, since it would give \(Z_i+Y_i=-c_q x_i(x_i-1)\ne0\), while \(Z_i+Y_i=2d_i=0\). Thus p and q have the same signed H transfer and the same limiting ordinate v. Define the actual rescaled squared direct reference-feed residual \(F_i\) and its \(G_i\) comparison as in R173. For a type N site the latter is
\[
 G_i=-\eta'(x_i)d_i/w_i+v(6x_i+1)/60,
\]
and exact p,q feeds force equality of all G_i. If \(\eta'(r)\ne0\), all limiting d_i agree and so all are zero. Both B sites then have the same nonzero reflected ordinate \(\ell(r)=-w_r/2\), and both use the same actual flipped sign. Their common p-feed level has horizontal derivative bounded below at order \(\varepsilon^2\) and transverse derivative \(O(\varepsilon^2)\) in ordinary rescaled coordinates: its normalized leading function is \(2v\eta(x)\) in the cubic ordinate chart with \(\partial_U\) zero to leading order analytically. Thus \(|\Delta x|=O(|\Delta u|)\) along their reflected B chord, where u is the rescaled (not cubic) ordinate. The anchored comparison of their same-page gap is then asymptotic to \(\varepsilon^2 r(r-1)(\Delta u)^2/3\), by the relative diagonal-quadratic bound; since the exact gap has zero defect and \(\Delta u=0\) would imply coincident inputs, this is impossible. Equivalently the common local p,q feed map is injective at the simple root, as in the cross-page coalescence proof.

Hence \(\eta(x)=c(x-r)^2\), and in particular \(a,b>0\). Let \(R=(x,\varepsilon^2 U)\) denote a reflected A input, with U bounded, either actual outside page or smooth continued below-spine candidate. For a guarded reference p, define
\[
 \Xi_p^\sigma(R)=d_H(P,\Phi_\sigma(R))^2/\varepsilon^2
                  -|p-R|^2-4h_p h(R),
\]
where \(\Phi_\sigma\) is the exact physical signed H A-anchor chart, \(p,R\) in the Euclidean terms are normalized raw coordinates below the spine, and \(h\) is below-spine depth in normalized units. Thus for an actual outsider \(\Xi_p^\sigma=0\). For a raw T in p's page with exact p–T wire, the same expression with \(R=T\) equals \(-4h_p h_T\), because its actual target is the ordinary raw chord rather than the reflected comparison. Define the exact comparison function
\[
 J_\varepsilon^\sigma(x,U)=
     \big(\Xi_q^\sigma(x,\varepsilon^2U)-\Xi_p^\sigma(x,\varepsilon^2U)\big)/
                          (\varepsilon^4\Delta u_0),
\qquad
 \Delta u_0=u_q-u_p
\]
in the guarded reference coordinates. The exact feeds to any outsider with \(w_r\ne0\) give \(\Delta u_0\ne0\) and \(\Delta v_0/\Delta u_0=O(\varepsilon^2)\), by their nonzero mean vertical-reference derivative at order \(\varepsilon^2\). This remains valid for arbitrarily small sibling gaps. At a raw exact T, \(J_\varepsilon^\sigma(T)=O(h_T/\varepsilon^2)\) because \((h_q-h_p)/\Delta u_0=O(\varepsilon^2)\) by the small spine slope and that heading bound.

We need a slightly more precise analytic form of these maps. Let \(\ell_\varepsilon\) be the current spine in signed-normal cubic units, \(v_p\) the current raw reference ordinate, \(w_\varepsilon(x)=v_p x(x-1)/6\), \(\eta_\varepsilon=2\ell_\varepsilon+w_\varepsilon\), and \(r_\varepsilon\) its exact quadratic center. For the flipped chart, uniformly in bounded cubic U near the cluster, in first spatial derivatives as well,
\[
 \Xi_p^-/\varepsilon^2=2v_p\eta_\varepsilon(x)+O(\varepsilon^2),
 \qquad J_\varepsilon^-(x,U)
 =A_\varepsilon(x)+2\eta_\varepsilon'(x)U+O(\varepsilon^2)
\tag{2}
\]
for a one-variable function \(A_\varepsilon\). To verify the second identity, use the actual reference derivative formula in the other R173 note. Parametrizing the outsider by reflected ordinate U gives cubic depth \(d=\ell_\varepsilon(x)-U+O(\varepsilon^4)\), and H cubic ordinate \(Z=-U+O(\varepsilon^2)\). The coefficient of U in the normalized horizontal reference derivative is therefore \(4m_\varepsilon+2w_\varepsilon'\), while the normalized vertical reference derivative is independent of U up to \(O(\varepsilon^2)\). Integrate over the actual p–q reference segment; its v differs from \(v_p\) by \(O(\varepsilon^2)\). The guarded transfers and squared residuals are analytic, giving precisely the stated C¹ remainders. No division of a raw remainder by the sibling gap is made.

For later use at limiting \(x=r\),
\[
 \partial_x J^-(r,U)=4c(U+4w_r/5),\qquad
 \partial_U J^-(r,U)=0 .
\tag{3}
\]
Indeed put \(\kappa=\lim(\Delta v_0/\Delta u_0)/\varepsilon^2\) on a subsequence and \(\bar u_0\) the limiting mean reference longitude. The actual limiting comparison polynomial is
\[
 J^-(x,U)=2\eta'(x)U-4m\ell(x)+
 \frac{v^2x(x-1)(-2\bar u_0+4x-1)}{45}
 +4\kappa[\ell(x)+w(x)] .
\]
The axial coefficient is the exact Dirichlet-ODE coefficient verified in the same-page R173 proof. At r an actual outside zero gives
\(\kappa=-m-v(-2\bar u_0+4r-1)/15\). In differentiation the contributions involving \(\bar u_0,\kappa\) cancel because \(w'_r=-2m\), leaving (3). In the unflipped chart the same \(x\) derivative holds at \(U=0\): only the coefficients multiplied by U change. Its p residual has limiting derivatives \((\partial_x,\partial_U)(\Xi_p^+/\varepsilon^2)=(0,-4v)\) at \((r,0)\).

## Which actual branches can survive?

If \(0<r<1\), then \(w_r>0,\ \ell(r)=-w_r/2<0\), and all reflected ordinates \(U_i=\ell(r)-d_i\) are nonzero and all outsiders are actually flipped. A cross with unequal limiting d_i,d_j has a negative leading anchored defect at rescaled squared order \(\varepsilon^6\) (physical squared order \(\varepsilon^8\)), namely \(r(r-1)(U_i-U_j)^2/3<0\), because their longitudes coalesce. Its true exact book correction is positive at finite scale, impossible. All limiting depths therefore agree, hence all zero. Then (3) gives \(\partial_x J^-(r,-w_r/2)\ne0,\partial_U J^-=0\). Since B's two inputs solve the same exact J level, their relative differences satisfy \(|\Delta x|=o(|\Delta U|)\). Their exact same-page gap gives \(|\Delta U|=O(|\Delta x|)\) by the diagonal-quadratic anchored slope bound. They coincide, impossible. Thus \(r\notin[0,1]\).

Now \(w_r<0,\ell(r)>0\). For flipped inputs in the feasible range \(U\le\ell(r)=-w_r/2\), the derivative (3) is strictly positive, uniformly bounded below on the bounded intervals involved. In particular if both B labels are flipped, their common J level again forces \(|\Delta x|=o(|\Delta U|)\), incompatible with their within slope bound. If both are unflipped, both limiting ordinates are zero (the site relation is \(Z=-U\), so an unflipped site has U=0). Their common p level, using the limiting p derivatives for \(\sigma=+\) at \((r,0)\), gives \(|\Delta U|=o(|\Delta x|)\). Their common \(J^+\) level instead gives \(|\Delta x|=O(|\Delta U|)\), since its limiting horizontal derivative at U=0 is nonzero. Thus B must contain one unflipped label F with \(U_F=0\), \(d_F=\ell(r)>0\), and one flipped label I. The B–S cross then forces \(d_S=0\), and S is flipped with \(U_S=\ell(r)\).

T cannot be guarded off the spine, by the same exact within-page anchored comparison used in the other cubic R173 note. Briefly, its exact p wire forces the same H orientation as p if both raw ordinates are nonzero. Its outside feeds force the same limiting raw ordinate v. Reference differential comparison makes the p–T chord horizontal asymptotically (horizontal derivative \(O(\varepsilon^4)\), vertical derivative asymptotic to \(2\varepsilon^2w_r\)). The exact anchored same-page p–T defect then has two nonzero determinant factors after division by the horizontal gap, including at coalescence, a contradiction. Thus T is shallow, its raw and H cubic ordinates Y,Z exist with \(Z^2=Y^2,\ Z-Y=w(x_T)\); boundedness on the cubic scale follows by the direct comparison to any exterior if its normalized raw ordinate were much larger than \(\varepsilon^2\), as in the preceding R173 proofs.

If \(x_T\) is axial \(0\) or 1, its limiting cubic Z=Y. The direct S comparison (d_S=0, w_r nonzero) gives \(Y=0\), and its direct F comparison at cubic order then requires \(4\ell(x_T)d_F=0\), impossible with a,b>0. If \(x_T\) is nonaxial, its exact p wire forces its raw T input to flip and \(Y=-w(x_T)/2\). Its direct F (type N, positive depth) comparison now gives \(\eta(x_T)=0\). Hence \(x_T=r\) and T has zero limiting cubic depth with raw input cubic ordinate \(\ell(r)\). Thus T and S both use the flipped sign with input ordinates tending to a common \(\ell(r)\).

## Exact cluster contradiction when I has zero cubic depth

In this subcase I,S,T have common limiting input \((r,\ell(r))\) on the longitude/cubic-ordinate chart. Let \(h_i>0\) be their actual below-spine input depths in rescaled units; each is \(o(\varepsilon^2)\). They represent three different literal pages despite being folded into a common side. All use the same flipped anchor transfer. Thus their exact gap defect relative to squared ordinary input distance is \(E(R_i,R_j)=4h_i h_j\). The derivative and magnitude bounds (3) of the cross-page coalescence note apply, with \(\Gamma=|\Delta u|+\varepsilon^2|\Delta x|\):
\[
 |E|\le C\varepsilon^2\Gamma^2,\quad
 |\partial_x E|\le C\varepsilon^4\Gamma,\quad
 |\partial_u E|\le C\varepsilon^2\Gamma.
\tag{4}
\]
Between I and S, equal J levels and (3) here give \(|\Delta x|=o(|\Delta U|)\). Therefore \(\varepsilon^2|\Delta x|=o(|\Delta u|)\), and the signed affine normal relation gives \(\Delta u=-(h_I-h_S)(1+o(1))\). Exactness and the leading determinants imply, writing \(h_>,h_<\) for their larger and smaller depths,
\[
 h_</h_>\sim K\varepsilon^2/4,\qquad K=r(r-1)/3>0.
\tag{5}
\]
Equal depths would force coincident inputs and violate the positive cross distance.

For a T–i pair, (2),(3) and \(J(T)=O(h_T/\varepsilon^2)\), \(J(i)=0\) give \(|\Delta x|\le C h_T/\varepsilon^2+o(|\Delta U|)\). By the actual affine normal relation, this implies \(\Gamma=O(h_T+h_i)\). Compare the two exact gap values \(E(T,I)-E(T,S)=4h_T(h_I-h_S)\). Integrating (4) along the I–S input chord and using \(\varepsilon^2|\Delta x_{IS}|=o(|\Delta u_{IS}|)\) bounds its magnitude by \(C\varepsilon^2(h_T+h_I+h_S)|h_I-h_S|\). Thus \(h_T=O(\varepsilon^2 h_>)\). For the T-to-larger pair the previous J bound and affine normal relation now give \(\varepsilon^2|\Delta x|=o(h_>)\), \(|\Delta u|\sim h_>\), so its exact anchored determinant yields \(h_T/h_>\sim K\varepsilon^2/4\). Then \(h_T\sim h_<\) by (5). The exact smaller–T defect is comparable to \(h_<^2\), contradicting its bound \(C\varepsilon^2(h_T+h_<)^2\) in (4).

## Exact cluster contradiction when I has positive cubic depth

Now \(d_I>0\), so \(U_I=\ell(r)-d_I\ne U_S=\ell(r)\). The limiting reflected ordinates of T,S remain \(\ell(r)\). At leading rescaled squared order \(\varepsilon^6\), the anchored same-sign determinant correction for I versus either T or S is \(K d_I^2>0\), since the common longitude is r. The exact book correction is \(4h_I h_T\) or \(4h_I h_S\), with \(h_I\sim\varepsilon^2d_I\). Thus
\[
 h_T/\varepsilon^4\to Kd_I/4,\qquad h_S/\varepsilon^4\to Kd_I/4 .
\tag{6}
\]

The two exact outside sites I,S satisfy \(J=0\). By (2) and a mean derivative in x based at \(r_\varepsilon\), their offsets \(\delta_i=x_i-r_\varepsilon\) obey
\[
 0=A_\varepsilon(r_\varepsilon)+D_i^{(\varepsilon)}\delta_i+O(\varepsilon^2),
\qquad D_i^{(\varepsilon)}\to 4c(U_i+4w_r/5)>0 .
\]
The two derivative limits are different since \(U_I\ne U_S\). If \(|A_\varepsilon(r_\varepsilon)|/\varepsilon\) were unbounded, the two squared offsets would then differ by a nonzero asymptotic multiple of \(A_\varepsilon(r_\varepsilon)^2\), not \(O(\varepsilon^2)\). But their exact \(\Xi_p=0\) equations in (2) give \(\eta_\varepsilon(x_I)-\eta_\varepsilon(x_S)=O(\varepsilon^2)\); a genuine quadratic about its center makes the squared offsets differ by \(O(\varepsilon^2)\). Hence \(x_I,x_S=r_\varepsilon+O(\varepsilon)\).

For T,S, (6) and exact \(E(T,S)=4h_T h_S=O(\varepsilon^8)\) give
\[
 |\Delta U|\le C(|\Delta x|+\varepsilon).
\tag{7}
\]
Indeed if \(|\Delta u|\) were large relative to \(\varepsilon^2|\Delta x|+\varepsilon^3\), the two anchored determinant factors would be asymptotic to \(r\Delta u,(r-1)\Delta u\), and their error relative to the defect would vanish; the gap would exceed \(O(\varepsilon^8)\). The T feed difference gives \(J(T)=O(\varepsilon^2)\) while \(J(S)=0\). Using (3) at their common U limit and (7) gives \(|\Delta x|\le C\varepsilon^2+o(|\Delta U|)\), so \(\Delta x=o(\varepsilon)\), \(\Delta U=O(\varepsilon)\). In particular their connecting segment is within \(O(\varepsilon)\) of \(r_\varepsilon\). By (2), \(\partial_x\Xi_p=O(\varepsilon^3)\), \(\partial_U\Xi_p=O(\varepsilon^4)\) on this segment. Thus \(\Xi_p(T)-\Xi_p(S)=o(\varepsilon^4)\), contradicting the exact \(-4h_p h_T\) and (6). This exhausts the last mixed-branch cluster case.
